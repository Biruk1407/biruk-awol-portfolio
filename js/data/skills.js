/**
 * SKILLS DATA
 * Technical skills with categories and proficiency levels
 */

const skillsData = {
    categories: [
        {
            name: 'Languages',
            icon: 'fa-terminal',
            skills: [
                { name: 'JavaScript/TypeScript', level: 85, category: 'language' },
                { name: 'C++', level: 75, category: 'language' },
                { name: 'Python', level: 70, category: 'language' },
                { name: 'Java', level: 60, category: 'language' },
                { name: 'HTML/CSS', level: 90, category: 'frontend' }
            ]
        },
        {
            name: 'Frontend',
            icon: 'fa-code',
            skills: [
                { name: 'React', level: 70, category: 'frontend' },
                { name: 'Next.js', level: 60, category: 'frontend' },
                { name: 'Tailwind CSS', level: 80, category: 'frontend' },
                { name: 'Bootstrap', level: 85, category: 'frontend' },
                { name: 'Vue.js', level: 50, category: 'frontend' }
            ]
        },
        {
            name: 'Backend & System',
            icon: 'fa-server',
            skills: [
                { name: 'Node.js', level: 65, category: 'backend' },
                { name: 'Express', level: 60, category: 'backend' },
                { name: 'System Programming', level: 70, category: 'system' },
                { name: 'Memory Management', level: 75, category: 'system' },
                { name: 'Multithreading', level: 65, category: 'system' }
            ]
        },
        {
            name: 'Databases',
            icon: 'fa-database',
            skills: [
                { name: 'MongoDB', level: 60, category: 'backend' },
                { name: 'MySQL', level: 55, category: 'backend' },
                { name: 'PostgreSQL', level: 50, category: 'backend' },
                { name: 'Redis', level: 40, category: 'backend' }
            ]
        }
    ],
    
    tools: [
        'Git',
        'GitHub',
        'VS Code',
        'Vim',
        'Linux/Bash',
        'Docker',
        'Kubernetes',
        'Jenkins',
        'AWS',
        'Nginx',
        'Postman',
        'Figma',
        'Jira',
        'Confluence',
        'Slack'
    ],
    
    concepts: [
        'Data Structures',
        'Algorithms',
        'OOP',
        'Functional Programming',
        'Design Patterns',
        'System Design',
        'Operating Systems',
        'Computer Networks',
        'Compiler Design',
        'Memory Management',
        'Concurrency',
        'Parallel Programming',
        'Database Design',
        'API Design',
        'Microservices',
        'Cloud Computing',
        'DevOps',
        'CI/CD',
        'Agile Methodologies',
        'Test-Driven Development'
    ],
    
    languages: [
        { name: 'English', level: 'Professional' },
        { name: 'Amharic', level: 'Native' }
    ],
    
    certifications: [
        {
            name: 'Meta Frontend Developer',
            issuer: 'Meta',
            year: '2023',
            link: '#'
        },
        {
            name: 'IBM Full Stack Developer',
            issuer: 'IBM',
            year: '2023',
            link: '#'
        },
        {
            name: 'Google IT Support',
            issuer: 'Google',
            year: '2022',
            link: '#'
        }
    ],
    
    interests: [
        'System Architecture',
        'Performance Optimization',
        'Embedded Systems',
        'Game Development',
        'Artificial Intelligence',
        'Blockchain',
        'IoT',
        'Robotics'
    ]
};

// Export for use
window.skillsData = skillsData;