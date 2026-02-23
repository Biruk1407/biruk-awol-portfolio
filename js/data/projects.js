/**
 * PROJECTS DATA
 * Contains all project information for the portfolio
 */

const projectsData = [
    {
        id: 1,
        name: 'Student Management System',
        shortName: 'Student Management',
        category: 'frontend',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        image: 'assets/images/projects/student-management.jpg',
        description: 'A comprehensive system for managing student records with add, delete, and search features. Features dynamic DOM manipulation and efficient data handling with local storage.',
        longDescription: `
            <p>The Student Management System is a complete solution for educational institutions to manage student records efficiently. Built with vanilla JavaScript, it demonstrates my understanding of core web technologies and data management.</p>
            
            <h4>Key Features:</h4>
            <ul>
                <li>CRUD operations for student records</li>
                <li>Real-time search and filtering</li>
                <li>Local storage persistence</li>
                <li>Responsive design for all devices</li>
                <li>Data validation and error handling</li>
                <li>Export/Import functionality</li>
            </ul>
            
            <h4>Technical Highlights:</h4>
            <ul>
                <li>Pure JavaScript DOM manipulation</li>
                <li>LocalStorage API for data persistence</li>
                <li>Modular code architecture</li>
                <li>Event delegation for performance</li>
                <li>CSS Grid and Flexbox layouts</li>
            </ul>
            
            <h4>Challenges Solved:</h4>
            <p>One of the main challenges was implementing efficient search functionality without causing performance issues. I solved this by using debouncing techniques and indexing the student data for faster lookups.</p>
        `,
        features: [
            'CRUD Operations',
            'Search & Filter',
            'Local Storage',
            'Data Validation'
        ],
        stats: {
            stars: 12,
            forks: 4,
            linesOfCode: 850,
            completionDate: '2023-12-15'
        },
        github: 'https://github.com/Biruk1407/student-management',
        liveDemo: 'https://birukawol.github.io/student-management',
        featured: true
    },
    {
        id: 2,
        name: 'Lucy Hotel Management System',
        shortName: 'Lucy Hotel',
        category: 'fullstack',
        technologies: ['React', 'Node.js', 'MongoDB'],
        image: 'assets/images/projects/lucy-hotel.jpg',
        description: 'A web-based system for managing hotel bookings, room availability, and customer information. Features real-time availability updates and booking validation.',
        longDescription: `
            <p>The Lucy Hotel Management System streamlines hotel operations with a modern, intuitive interface. It handles everything from room bookings to customer management, ensuring smooth hotel operations.</p>
            
            <h4>Key Features:</h4>
            <ul>
                <li>Real-time room availability checking</li>
                <li>Interactive booking calendar</li>
                <li>Customer profile management</li>
                <li>Automated pricing calculations</li>
                <li>Booking confirmation emails</li>
                <li>Admin dashboard with analytics</li>
            </ul>
            
            <h4>Technical Highlights:</h4>
            <ul>
                <li>React with Hooks for state management</li>
                <li>Node.js/Express RESTful API</li>
                <li>MongoDB with Mongoose ODM</li>
                <li>JWT authentication</li>
                <li>Real-time updates with Socket.io</li>
            </ul>
            
            <h4>Challenges Solved:</h4>
            <p>The biggest challenge was preventing double bookings while maintaining performance. I implemented a transaction-based booking system with optimistic locking to ensure data consistency.</p>
        `,
        features: [
            'Room Booking',
            'Availability Calendar',
            'Customer Management',
            'Payment Integration'
        ],
        stats: {
            stars: 8,
            forks: 3,
            linesOfCode: 1200,
            completionDate: '2024-01-20'
        },
        github: 'https://github.com/Biruk1407/lucy-hotel',
        liveDemo: null,
        featured: true
    },
    {
        id: 3,
        name: 'Smart Car Rental System',
        shortName: 'Car Rental',
        category: 'fullstack',
        technologies: ['React', 'Tailwind', 'Express'],
        image: 'assets/images/projects/car-rental.jpg',
        description: 'A car rental platform where users can browse cars, check availability, and make reservations. Features dynamic pricing and prevention of double bookings.',
        longDescription: `
            <p>The Smart Car Rental System provides a seamless experience for renting vehicles online. It includes intelligent pricing algorithms and availability management to optimize rental operations.</p>
            
            <h4>Key Features:</h4>
            <ul>
                <li>Advanced car search and filtering</li>
                <li>Dynamic pricing based on demand</li>
                <li>Booking calendar with availability</li>
                <li>Customer reviews and ratings</li>
                <li>Insurance and extra options</li>
                <li>Email notifications</li>
            </ul>
            
            <h4>Technical Highlights:</h4>
            <ul>
                <li>React with Context API for state</li>
                <li>Tailwind CSS for styling</li>
                <li>Express.js backend</li>
                <li>MongoDB for data storage</li>
                <li>Stripe integration for payments</li>
            </ul>
            
            <h4>Challenges Solved:</h4>
            <p>Implementing dynamic pricing required complex algorithms considering seasonality, demand, and customer loyalty. I created a flexible pricing engine that can be easily adjusted for different business rules.</p>
        `,
        features: [
            'Car Listings',
            'Booking System',
            'Dynamic Pricing',
            'Payment Gateway'
        ],
        stats: {
            stars: 15,
            forks: 5,
            linesOfCode: 1500,
            completionDate: '2024-02-10'
        },
        github: 'https://github.com/Biruk1407/car-rental',
        liveDemo: null,
        featured: true
    },
    {
        id: 4,
        name: 'Memory Pool Allocator',
        shortName: 'Memory Pool',
        category: 'system',
        technologies: ['C++'],
        image: 'assets/images/projects/memory-pool.jpg',
        description: 'A custom memory pool allocator in C++ for efficient memory management in performance-critical applications.',
        longDescription: `
            <p>This custom memory pool allocator demonstrates my understanding of low-level memory management. It provides faster allocations and deallocations compared to general-purpose allocators.</p>
            
            <h4>Key Features:</h4>
            <ul>
                <li>Fixed-size block allocation</li>
                <li>O(1) allocation and deallocation</li>
                <li>Memory pooling for reduced fragmentation</li>
                <li>Thread-safe implementation</li>
                <li>RAII-compliant design</li>
            </ul>
        `,
        features: [
            'Memory Pool',
            'RAII',
            'Thread Safety',
            'Performance'
        ],
        stats: {
            stars: 5,
            forks: 2,
            linesOfCode: 450,
            completionDate: '2024-01-05'
        },
        github: 'https://github.com/Biruk1407/memory-pool',
        liveDemo: null,
        featured: false
    },
    {
        id: 5,
        name: 'Thread Pool Library',
        shortName: 'Thread Pool',
        category: 'system',
        technologies: ['C++', 'POSIX Threads'],
        image: 'assets/images/projects/thread-pool.jpg',
        description: 'A reusable thread pool implementation for concurrent task processing in C++ applications.',
        longDescription: `
            <p>This thread pool library provides an efficient way to manage concurrent tasks. It handles thread creation, task queuing, and load balancing automatically.</p>
            
            <h4>Key Features:</h4>
            <ul>
                <li>Dynamic thread management</li>
                <li>Work stealing algorithm</li>
                <li>Task priority support</li>
                <li>Graceful shutdown</li>
                <li>Performance monitoring</li>
            </ul>
        `,
        features: [
            'Thread Pool',
            'Task Queue',
            'Load Balancing',
            'Concurrency'
        ],
        stats: {
            stars: 7,
            forks: 3,
            linesOfCode: 600,
            completionDate: '2024-02-01'
        },
        github: 'https://github.com/Biruk1407/thread-pool',
        liveDemo: null,
        featured: false
    }
];

// Export for use in other files
window.projectsData = projectsData;