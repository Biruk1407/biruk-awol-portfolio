/**
 * PROJECT CARDS COMPONENT
 * Handles project filtering, modal display, and interactions
 */

class ProjectCards {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.projectItems = document.querySelectorAll('.project-item');
        this.projects = window.projectsData || [];
        
        this.init();
    }
    
    init() {
        this.initFilters();
        this.initModals();
        this.initCardHover();
        this.initLazyLoading();
    }
    
    initFilters() {
        if (!this.filterButtons.length) return;
        
        this.filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filterValue = button.getAttribute('data-filter');
                
                // Update active button
                this.filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Filter projects with animation
                this.filterProjects(filterValue);
            });
        });
    }
    
    filterProjects(filterValue) {
        this.projectItems.forEach(item => {
            const category = item.getAttribute('data-category');
            
            if (filterValue === 'all' || category === filterValue) {
                // Show with animation
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 50);
            } else {
                // Hide with animation
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
        
        // Refresh AOS
        if (window.AOS) {
            AOS.refresh();
        }
    }
    
    initModals() {
        const modalTriggers = document.querySelectorAll('[data-bs-toggle="modal"]');
        
        modalTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const targetModal = trigger.getAttribute('data-bs-target');
                const projectId = targetModal.replace('#project', '').replace('Modal', '');
                
                this.loadProjectDetails(projectId, targetModal);
            });
        });
    }
    
    loadProjectDetails(projectId, modalId) {
        const project = this.projects.find(p => p.id === parseInt(projectId));
        
        if (!project) return;
        
        const modal = document.querySelector(modalId);
        if (!modal) return;
        
        const modalBody = modal.querySelector('.modal-body');
        
        const featuresList = project.features.map(f => 
            `<li><i class="fas fa-check-circle"></i> ${f}</li>`
        ).join('');
        
        const techTags = project.technologies.map(tech =>
            `<span class="modal-tech-tag">${tech}</span>`
        ).join('');
        
        modalBody.innerHTML = `
            <img src="${project.image}" alt="${project.name}" class="modal-project-image">
            <h3>${project.name}</h3>
            <p class="text-secondary">${project.description}</p>
            
            <h4>Technologies Used</h4>
            <div class="modal-tech-tags">
                ${techTags}
            </div>
            
            <h4>Key Features</h4>
            <ul class="modal-features-list">
                ${featuresList}
            </ul>
            
            <h4>Project Stats</h4>
            <div class="project-stats">
                <div class="stat">
                    <i class="far fa-star"></i>
                    <span>${project.stats.stars} stars</span>
                </div>
                <div class="stat">
                    <i class="fas fa-code-branch"></i>
                    <span>${project.stats.forks} forks</span>
                </div>
                <div class="stat">
                    <i class="fas fa-code"></i>
                    <span>${project.stats.linesOfCode} lines</span>
                </div>
            </div>
            
            <div class="modal-actions">
                ${project.github ? `<a href="${project.github}" target="_blank" class="cyber-button-small">View on GitHub</a>` : ''}
                ${project.liveDemo ? `<a href="${project.liveDemo}" target="_blank" class="cyber-button-small">Live Demo</a>` : ''}
            </div>
        `;
    }
    
    initCardHover() {
        this.projectItems.forEach(item => {
            const card = item.querySelector('.project-card');
            if (!card) return;
            
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                
                card.style.setProperty('--mouse-x', `${x}%`);
                card.style.setProperty('--mouse-y', `${y}%`);
            });
        });
    }
    
    initLazyLoading() {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('fade-in');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    getProjectById(id) {
        return this.projects.find(p => p.id === parseInt(id));
    }
    
    getProjectsByCategory(category) {
        return this.projects.filter(p => p.category === category);
    }
    
    getFeaturedProjects() {
        return this.projects.filter(p => p.featured);
    }
}

// Initialize project cards
document.addEventListener('DOMContentLoaded', () => {
    window.projectCards = new ProjectCards();
});