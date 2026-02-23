/**
 * TERMINAL COMMANDS DATA
 * Available commands for the interactive terminal
 */

const terminalCommands = {
    help: {
        description: 'Show available commands',
        usage: 'help [command]',
        category: 'general'
    },
    ls: {
        description: 'List directory contents',
        usage: 'ls',
        category: 'filesystem'
    },
    cd: {
        description: 'Change directory',
        usage: 'cd [directory]',
        category: 'filesystem'
    },
    pwd: {
        description: 'Print working directory',
        usage: 'pwd',
        category: 'filesystem'
    },
    cat: {
        description: 'Display file contents',
        usage: 'cat [filename]',
        category: 'filesystem'
    },
    clear: {
        description: 'Clear the terminal',
        usage: 'clear',
        category: 'general'
    },
    whoami: {
        description: 'Display current user',
        usage: 'whoami',
        category: 'system'
    },
    date: {
        description: 'Show current date and time',
        usage: 'date',
        category: 'system'
    },
    echo: {
        description: 'Display text',
        usage: 'echo [text]',
        category: 'general'
    },
    projects: {
        description: 'List featured projects',
        usage: 'projects',
        category: 'info'
    },
    skills: {
        description: 'Show technical skills',
        usage: 'skills',
        category: 'info'
    },
    about: {
        description: 'About Biruk Awol',
        usage: 'about',
        category: 'info'
    },
    contact: {
        description: 'Show contact information',
        usage: 'contact',
        category: 'info'
    },
    github: {
        description: 'Open GitHub profile',
        usage: 'github',
        category: 'action'
    },
    resume: {
        description: 'Download resume',
        usage: 'resume',
        category: 'action'
    },
    matrix: {
        description: 'Toggle matrix rain effect',
        usage: 'matrix [on/off]',
        category: 'fun'
    },
    theme: {
        description: 'Switch theme (dark/light)',
        usage: 'theme [dark/light]',
        category: 'fun'
    },
    banner: {
        description: 'Display welcome banner',
        usage: 'banner',
        category: 'fun'
    }
};

const terminalResponses = {
    welcome: [
        '╔══════════════════════════════════════════════════════════╗',
        '║     WELCOME TO BIRUK AWOL\'S INTERACTIVE TERMINAL        ║',
        '║                  System Developer & CS Student          ║',
        '╠══════════════════════════════════════════════════════════╣',
        '║  Type "help" for available commands                     ║',
        '║  Type "projects" to see my work                         ║',
        '║  Type "skills" for technical stack                      ║',
        '║  Type "contact" to get in touch                         ║',
        '╚══════════════════════════════════════════════════════════╝'
    ],
    
    error: {
        commandNotFound: 'Command not found. Type "help" for available commands.',
        invalidArgument: 'Invalid argument. Check "help [command]" for usage.',
        fileNotFound: 'File not found.',
        permissionDenied: 'Permission denied.'
    },
    
    success: {
        matrixOn: 'Matrix rain activated',
        matrixOff: 'Matrix rain deactivated',
        themeChanged: 'Theme changed successfully',
        githubOpened: 'Opening GitHub profile...',
        resumeDownload: 'Downloading resume...'
    },
    
    easterEggs: {
        sudo: "Nice try! But you don't have sudo access here 😉",
        hack: "Hacking in progress... Just kidding!",
        rm: "rm: refusing to remove anything in demo mode",
        exit: "You can't exit that easily! Try 'clear' instead"
    }
};

const filesystem = {
    'about.txt': 'System-focused developer building modern web applications. CS student at Debrebrhan University specializing in C/C++ and full-stack development.',
    'skills.txt': 'Languages: JavaScript, C++, Python, Java\nFrontend: HTML, CSS, React, Tailwind\nSystem: Memory Management, Algorithms, Data Structures\nTools: Git, VS Code, Linux, MongoDB',
    'projects.txt': '1. Student Management System (HTML/CSS/JS)\n2. Lucy Hotel Management System (React/Node.js)\n3. Smart Car Rental System (React/Tailwind)\n4. Memory Pool Allocator (C++)\n5. Thread Pool Library (C++)',
    'contact.txt': 'Email: brukeawo@gmail.com\nGitHub: github.com/Biruk1407\nLinkedIn: linkedin.com/in/birukawol\nTelegram: t.me/bu3232\nInstagram: instagram.com/lumibir\nLocation: Debre Brhan, Ethiopia',  // ← FULLY UPDATED
    'bio.md': '# Biruk Awol\n\nComputer Science Student at Debrebrhan University\n\n## Focus Areas\n- System Programming\n- Web Development\n- Algorithms & Data Structures\n\n## Current Goals\n- Master C++ and system concepts\n- Build full-stack applications\n- Secure internship opportunity',
    'education.txt': 'Degree: Bachelor of Science in Computer Science\nUniversity: Debrebrhan University\nYear: 3rd Year\nExpected Graduation: 2026\nCurrent GPA: 3.6/4.0'
};
// Export for use
window.terminalCommands = terminalCommands;
window.terminalResponses = terminalResponses;
window.filesystem = filesystem;