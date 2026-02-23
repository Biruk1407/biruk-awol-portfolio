/**
 * BLOG POSTS DATA
 * Blog posts metadata for the blog section
 */

const blogPostsData = [
    {
        id: 1,
        title: 'My Journey Into System Programming',
        slug: 'system-programming-journey',
        date: '2024-01-15',
        author: 'Biruk Awol',
        category: 'Programming',
        tags: ['C++', 'Systems Programming', 'Learning'],
        excerpt: 'Exploring the depths of C++, memory management, and how systems really work. A personal journey into low-level programming.',
        content: 'blog/posts/system-programming-journey.md',
        image: 'assets/images/blog/system-programming.jpg',
        readingTime: 8,
        featured: true,
        published: true
    },
    {
        id: 2,
        title: 'Why Every CS Student Should Learn C',
        slug: 'why-c-matters',
        date: '2024-01-10',
        author: 'Biruk Awol',
        category: 'Education',
        tags: ['C Programming', 'Computer Science', 'Education'],
        excerpt: 'Understanding the foundation of modern computing through the lens of C programming. Why C remains relevant in 2024.',
        content: 'blog/posts/why-c-matters.md',
        image: 'assets/images/blog/c-programming.jpg',
        readingTime: 6,
        featured: true,
        published: true
    },
    {
        id: 3,
        title: 'Frontend vs System Programming – My Perspective',
        slug: 'frontend-vs-systems',
        date: '2024-01-05',
        author: 'Biruk Awol',
        category: 'Career',
        tags: ['Career', 'Frontend', 'Systems Programming'],
        excerpt: 'Bridging the gap between high-level web development and low-level systems. A balanced view from someone who does both.',
        content: 'blog/posts/frontend-vs-systems.md',
        image: 'assets/images/blog/career-path.jpg',
        readingTime: 7,
        featured: true,
        published: true
    },
    {
        id: 4,
        title: 'Building a Memory Pool Allocator in C++',
        slug: 'memory-pool-allocator',
        date: '2024-02-01',
        author: 'Biruk Awol',
        category: 'Programming',
        tags: ['C++', 'Memory Management', 'Performance'],
        excerpt: 'Step-by-step guide to building a custom memory pool allocator for performance-critical applications.',
        content: 'blog/posts/memory-pool.md',
        image: 'assets/images/blog/memory-pool.jpg',
        readingTime: 10,
        featured: false,
        published: false
    },
    {
        id: 5,
        title: 'Understanding Thread Pools in Modern C++',
        slug: 'thread-pools',
        date: '2024-02-10',
        author: 'Biruk Awol',
        category: 'Programming',
        tags: ['C++', 'Concurrency', 'Multithreading'],
        excerpt: 'Deep dive into thread pool implementation and concurrent programming in C++11 and beyond.',
        content: 'blog/posts/thread-pools.md',
        image: 'assets/images/blog/thread-pool.jpg',
        readingTime: 12,
        featured: false,
        published: false
    }
];

const blogCategories = [
    'All',
    'Programming',
    'Education',
    'Career',
    'System Programming',
    'Web Development'
];

const blogAuthors = {
    'Biruk Awol': {
        name: 'Biruk Awol',
        role: 'System Developer & CS Student',
        avatar: 'assets/images/profile/biruk-awol.jpg',
        bio: 'System-focused developer building modern web applications while mastering low-level programming concepts.'
    }
};

// Export for use
window.blogPostsData = blogPostsData;
window.blogCategories = blogCategories;
window.blogAuthors = blogAuthors;