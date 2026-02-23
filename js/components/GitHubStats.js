/**
 * GITHUB STATS COMPONENT
 * Fetches and displays real GitHub statistics
 * Shows contribution graph, repositories, and activity
 */

class GitHubStats {
    constructor(config) {
        this.username = config.username || 'Biruk1407';
        this.container = document.querySelector(config.container || '.github-container');
        this.stats = {
            repos: 0,
            commits: 0,
            stars: 0,
            followers: 0,
            following: 0,
            contributions: []
        };
        
        // Cache to avoid rate limiting
        this.cache = {
            data: null,
            timestamp: null,
            duration: 5 * 60 * 1000 // 5 minutes
        };
    }

    async fetchStats() {
        try {
            // Check cache first
            if (this.isCacheValid()) {
                this.renderStats(this.cache.data);
                return;
            }

            // Fetch from GitHub API
            const [userData, reposData] = await Promise.all([
                this.fetchUserData(),
                this.fetchReposData()
            ]);
            
            this.stats = {
                ...this.stats,
                repos: reposData.length,
                followers: userData.followers,
                following: userData.following,
                stars: reposData.reduce((acc, repo) => acc + repo.stargazers_count, 0)
            };
            
            // Update cache
            this.cache.data = this.stats;
            this.cache.timestamp = Date.now();
            
            this.renderStats(this.stats);
            
        } catch (error) {
            console.error('Error fetching GitHub stats:', error);
            this.renderFallback();
        }
    }

    async fetchUserData() {
        const response = await fetch(`https://api.github.com/users/${this.username}`);
        if (!response.ok) throw new Error('Failed to fetch user data');
        return response.json();
    }

    async fetchReposData() {
        const response = await fetch(`https://api.github.com/users/${this.username}/repos?per_page=100&sort=updated`);
        if (!response.ok) throw new Error('Failed to fetch repos data');
        return response.json();
    }

    async fetchActivity() {
        try {
            const response = await fetch(`https://api.github.com/users/${this.username}/events`);
            if (!response.ok) throw new Error('Failed to fetch activity');
            
            const events = await response.json();
            this.renderActivity(events.slice(0, 10));
            
        } catch (error) {
            console.error('Error fetching activity:', error);
            this.renderActivityFallback();
        }
    }

    isCacheValid() {
        return this.cache.data && 
               this.cache.timestamp && 
               (Date.now() - this.cache.timestamp) < this.cache.duration;
    }

    renderStats(stats) {
        const cards = document.querySelectorAll('.github-card');
        if (cards.length >= 3) {
            cards[0].querySelector('h3').textContent = stats.repos;
            cards[1].querySelector('h3').textContent = stats.stars;
            cards[2].querySelector('h3').textContent = stats.followers;
        }
        
        // Update mini stats in hero
        const repoStat = document.getElementById('github-repos');
        const starStat = document.getElementById('github-stars');
        
        if (repoStat) repoStat.textContent = stats.repos;
        if (starStat) starStat.textContent = stats.stars;
    }

    renderActivity(events) {
        const activityFeed = document.getElementById('github-activity');
        if (!activityFeed) return;
        
        const activityHtml = events.map(event => {
            const icon = this.getEventIcon(event.type);
            const message = this.formatEventMessage(event);
            const time = this.formatTimeAgo(new Date(event.created_at));
            
            return `
                <div class="activity-item">
                    <div class="activity-icon">
                        <i class="${icon}"></i>
                    </div>
                    <div class="activity-content">
                        <span class="activity-repo">${event.repo.name}</span>
                        <span class="activity-message">${message}</span>
                        <span class="activity-time">${time}</span>
                    </div>
                </div>
            `;
        }).join('');
        
        activityFeed.innerHTML = activityHtml;
    }

    getEventIcon(type) {
        const icons = {
            'PushEvent': 'fas fa-code-branch',
            'PullRequestEvent': 'fas fa-code-pull-request',
            'IssuesEvent': 'fas fa-exclamation-circle',
            'WatchEvent': 'fas fa-star',
            'ForkEvent': 'fas fa-code-fork',
            'CreateEvent': 'fas fa-plus-circle',
            'DeleteEvent': 'fas fa-trash',
            'ReleaseEvent': 'fas fa-tag'
        };
        
        return icons[type] || 'fas fa-git-alt';
    }

    formatEventMessage(event) {
        switch (event.type) {
            case 'PushEvent':
                const commits = event.payload.commits || [];
                return `Pushed ${commits.length} commit${commits.length !== 1 ? 's' : ''}`;
            case 'PullRequestEvent':
                return `${event.payload.action} pull request #${event.payload.pull_request.number}`;
            case 'IssuesEvent':
                return `${event.payload.action} issue #${event.payload.issue.number}`;
            case 'WatchEvent':
                return 'Starred repository';
            case 'ForkEvent':
                return 'Forked repository';
            case 'CreateEvent':
                return `Created ${event.payload.ref_type} ${event.payload.ref || ''}`;
            case 'DeleteEvent':
                return `Deleted ${event.payload.ref_type} ${event.payload.ref}`;
            default:
                return event.type.replace('Event', '');
        }
    }

    formatTimeAgo(date) {
        const seconds = Math.floor((new Date() - date) / 1000);
        
        const intervals = {
            year: 31536000,
            month: 2592000,
            week: 604800,
            day: 86400,
            hour: 3600,
            minute: 60
        };
        
        for (const [unit, secondsInUnit] of Object.entries(intervals)) {
            const interval = Math.floor(seconds / secondsInUnit);
            if (interval >= 1) {
                return `${interval} ${unit}${interval !== 1 ? 's' : ''} ago`;
            }
        }
        
        return 'just now';
    }

    renderFallback() {
        // Render sample data if API fails
        const fallbackStats = {
            repos: 8,
            stars: 3,
            followers: 5
        };
        
        this.renderStats(fallbackStats);
        
        const fallbackActivity = [
            { repo: 'birukawol/portfolio', type: 'PushEvent', time: '2 hours ago' },
            { repo: 'birukawol/student-management', type: 'CreateEvent', time: '1 day ago' },
            { repo: 'birukawol/lucy-hotel', type: 'WatchEvent', time: '3 days ago' },
            { repo: 'birukawol/car-rental', type: 'ForkEvent', time: '5 days ago' }
        ];
        
        this.renderActivityFallback(fallbackActivity);
    }

    renderActivityFallback(activities = null) {
        const activityFeed = document.getElementById('github-activity');
        if (!activityFeed) return;
        
        const sampleActivities = activities || [
            { repo: 'birukawol/portfolio', type: 'PushEvent', time: '2 hours ago' },
            { repo: 'birukawol/student-management', type: 'PushEvent', time: '1 day ago' },
            { repo: 'birukawol/lucy-hotel', type: 'CreateEvent', time: '3 days ago' }
        ];
        
        const activityHtml = sampleActivities.map(act => {
            const icon = this.getEventIcon(act.type);
            
            return `
                <div class="activity-item">
                    <div class="activity-icon">
                        <i class="${icon}"></i>
                    </div>
                    <div class="activity-content">
                        <span class="activity-repo">${act.repo}</span>
                        <span class="activity-message">${act.type.replace('Event', '')}</span>
                        <span class="activity-time">${act.time}</span>
                    </div>
                </div>
            `;
        }).join('');
        
        activityFeed.innerHTML = activityHtml;
    }

    // Generate contribution calendar (simplified version)
    renderContributionCalendar() {
        const calendar = document.getElementById('github-calendar');
        if (!calendar) return;
        
        const weeks = 52;
        const days = 7;
        const today = new Date();
        
        let calendarHtml = '<div class="contribution-grid">';
        
        for (let week = 0; week < weeks; week++) {
            calendarHtml += '<div class="contribution-week">';
            
            for (let day = 0; day < days; day++) {
                const date = new Date(today);
                date.setDate(date.getDate() - (weeks * 7) + (week * 7 + day));
                
                // Generate random contribution level for demo
                const level = Math.floor(Math.random() * 4);
                
                calendarHtml += `
                    <div class="contribution-day level-${level}" 
                         title="${date.toDateString()}: ${Math.floor(Math.random() * 10)} contributions">
                    </div>
                `;
            }
            
            calendarHtml += '</div>';
        }
        
        calendarHtml += '</div>';
        calendar.innerHTML = calendarHtml;
    }
}

// Export for use in main.js
window.GitHubStats = GitHubStats;