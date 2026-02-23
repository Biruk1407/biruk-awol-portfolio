/**
 * TERMINAL COMPONENT
 * Interactive terminal emulator for portfolio
 * Accepts commands like: help, projects, skills, contact, about, clear
 */

class Terminal {
    constructor() {
        this.input = document.getElementById('terminal-input');
        this.output = document.getElementById('terminal-output');
        this.terminalBody = document.querySelector('.terminal-interactive');
        this.commandHistory = [];
        this.historyIndex = -1;
        this.currentDir = '~';
        this.username = 'biruk';
        this.hostname = 'system';
        this.commands = {
            help: this.showHelp.bind(this),
            ls: this.listContents.bind(this),
            projects: this.showProjects.bind(this),
            skills: this.showSkills.bind(this),
            about: this.showAbout.bind(this),
            contact: this.showContact.bind(this),
            clear: this.clearTerminal.bind(this),
            whoami: this.whoami.bind(this),
            date: this.showDate.bind(this),
            echo: this.echo.bind(this),
            github: this.openGithub.bind(this),
            resume: this.downloadResume.bind(this),
            matrix: this.toggleMatrix.bind(this),
            theme: this.toggleTheme.bind(this),
            pwd: this.pwd.bind(this),
            'cat': this.catFile.bind(this)
        };
        
        this.filesystem = {
            'about.txt': 'System-focused developer building modern web applications. CS student at Debrebrhan University.',
            'skills.txt': 'Languages: JavaScript, C++, Python, Java\nFrontend: HTML, CSS, React, Tailwind\nSystem: Memory Management, Algorithms, Data Structures',
            'projects.txt': '1. Student Management System\n2. Lucy Hotel Management System\n3. Smart Car Rental System',
            'contact.txt': 'Email: biruk.awol@example.com\nLocation: Debre Brhan, Ethiopia\nGitHub: @birukawol',
            'bio.md': '# Biruk Awol\n\nComputer Science Student & System Developer\n\n> I combine structured thinking with practical development.'
        };
    }

    init() {
        if (!this.input) return;
        
        this.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                this.processCommand();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.navigateHistory('up');
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.navigateHistory('down');
            } else if (e.key === 'Tab') {
                e.preventDefault();
                this.autoComplete();
            }
        });

        // Focus input when clicking on terminal
        this.terminalBody.addEventListener('click', () => {
            this.input.focus();
        });

        // Initial welcome message
        this.showWelcome();
    }

    showWelcome() {
        const welcome = [
            '╔══════════════════════════════════════════════════════════╗',
            '║     WELCOME TO BIRUK AWOL\'S INTERACTIVE TERMINAL        ║',
            '║                  System Developer & CS Student          ║',
            '╠══════════════════════════════════════════════════════════╣',
            '║  Type "help" for available commands                     ║',
            '║  Type "projects" to see my work                         ║',
            '║  Type "skills" for technical stack                      ║',
            '║  Type "contact" to get in touch                         ║',
            '╚══════════════════════════════════════════════════════════╝',
            '',
            `Welcome back, ${this.username}! Last login: ${new Date().toLocaleString()}`,
            ''
        ];

        welcome.forEach(line => {
            this.addOutput(line, 'system');
        });

        this.addOutput(`${this.username}@${this.hostname}:${this.currentDir}$ `, 'prompt');
    }

    processCommand() {
        const commandLine = this.input.value.trim();
        if (!commandLine) {
            this.addPrompt();
            return;
        }

        // Add to history
        this.commandHistory.push(commandLine);
        this.historyIndex = this.commandHistory.length;

        // Display the command
        this.addOutput(`${this.username}@${this.hostname}:${this.currentDir}$ ${commandLine}`, 'input');

        // Parse command and arguments
        const parts = commandLine.split(' ');
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);

        // Execute command
        if (this.commands[cmd]) {
            this.commands[cmd](args);
        } else {
            this.addOutput(`Command not found: ${cmd}. Type 'help' for available commands.`, 'error');
        }

        // Add new prompt
        this.addPrompt();

        // Clear input
        this.input.value = '';

        // Scroll to bottom
        this.scrollToBottom();
    }

    addOutput(text, type = 'normal') {
        const line = document.createElement('div');
        line.className = `terminal-line terminal-${type}`;
        
        if (type === 'prompt') {
            line.innerHTML = `<span class="prompt">${text}</span>`;
        } else if (type === 'input') {
            line.innerHTML = `<span class="input-line">${text}</span>`;
        } else if (type === 'error') {
            line.innerHTML = `<span class="error-message">${text}</span>`;
        } else if (type === 'success') {
            line.innerHTML = `<span class="success-message">${text}</span>`;
        } else if (type === 'system') {
            line.innerHTML = `<span class="system-message">${text}</span>`;
        } else {
            line.textContent = text;
        }

        this.output.appendChild(line);
    }

    addPrompt() {
        this.addOutput(`${this.username}@${this.hostname}:${this.currentDir}$ `, 'prompt');
    }

    scrollToBottom() {
        this.output.scrollTop = this.output.scrollHeight;
    }

    navigateHistory(direction) {
        if (this.commandHistory.length === 0) return;

        if (direction === 'up') {
            this.historyIndex = Math.max(0, this.historyIndex - 1);
        } else {
            this.historyIndex = Math.min(this.commandHistory.length, this.historyIndex + 1);
        }

        if (this.historyIndex >= 0 && this.historyIndex < this.commandHistory.length) {
            this.input.value = this.commandHistory[this.historyIndex];
        } else {
            this.input.value = '';
        }
    }

    autoComplete() {
        const currentInput = this.input.value.trim();
        if (!currentInput) return;

        const commands = Object.keys(this.commands);
        const matches = commands.filter(cmd => cmd.startsWith(currentInput));

        if (matches.length === 1) {
            this.input.value = matches[0];
        } else if (matches.length > 1) {
            this.addOutput(matches.join('  '), 'system');
            this.addPrompt();
        }
    }

    // Command implementations
    showHelp() {
        const help = [
            'Available commands:',
            '',
            '  General:',
            '    help                  - Show this help message',
            '    clear                 - Clear the terminal',
            '    whoami                - Display current user',
            '    date                  - Show current date and time',
            '    echo [text]           - Display text',
            '    pwd                   - Print working directory',
            '',
            '  Information:',
            '    about                 - About Biruk Awol',
            '    skills                - List technical skills',
            '    projects              - Show featured projects',
            '    contact               - Display contact information',
            '    cat [file]            - View file contents',
            '    ls                    - List files',
            '',
            '  Actions:',
            '    github                - Open GitHub profile',
            '    resume                - Download resume',
            '    matrix [on/off]        - Toggle matrix rain',
            '    theme [dark/light]     - Switch theme',
            '',
            '  Examples:',
            '    $ cat about.txt',
            '    $ echo Hello World',
            '    $ matrix on',
            ''
        ];

        help.forEach(line => this.addOutput(line));
    }

    listContents() {
        const files = [
            'about.txt',
            'skills.txt',
            'projects.txt',
            'contact.txt',
            'bio.md',
            'projects/',
            'blog/',
            'config/'
        ];

        files.forEach(file => {
            if (file.endsWith('/')) {
                this.addOutput(`📁 ${file}`, 'directory');
            } else {
                this.addOutput(`📄 ${file}`, 'file');
            }
        });
    }

    showProjects() {
        const projects = [
            '',
            '📌 FEATURED PROJECTS',
            '',
            '1. Student Management System',
            '   ├── Tech: HTML, CSS, JavaScript',
            '   ├── Features: CRUD operations, search, local storage',
            '   └── Status: Completed',
            '',
            '2. Lucy Hotel Management System',
            '   ├── Tech: React, Node.js (planned)',
            '   ├── Features: Room booking, availability calendar',
            '   └── Status: In Development',
            '',
            '3. Smart Car Rental System',
            '   ├── Tech: React, Tailwind',
            '   ├── Features: Car listings, dynamic pricing',
            '   └── Status: Planning',
            '',
            'Type "cat projects.txt" for more details.',
            ''
        ];

        projects.forEach(line => this.addOutput(line));
    }

    showSkills() {
        const skills = [
            '',
            '⚡ TECHNICAL SKILLS',
            '',
            '  Languages:',
            '    ├── JavaScript/TypeScript  ████████░░ 80%',
            '    ├── C++                     ███████░░░ 70%',
            '    ├── Python                  ██████░░░░ 60%',
            '    └── Java                    █████░░░░░ 50%',
            '',
            '  Frontend:',
            '    ├── HTML5/CSS3              █████████░ 90%',
            '    ├── React                   ███████░░░ 70%',
            '    ├── Tailwind                 ████████░░ 80%',
            '    └── Bootstrap                ████████░░ 80%',
            '',
            '  System Programming:',
            '    ├── Memory Management        ███████░░░ 70%',
            '    ├── Data Structures          ████████░░ 80%',
            '    ├── Algorithms               ███████░░░ 75%',
            '    └── Operating Systems        ██████░░░░ 60%',
            '',
            '  Tools:',
            '    ├── Git/GitHub',
            '    ├── VS Code',
            '    ├── Linux/Bash',
            '    └── MongoDB',
            '',
            'Type "cat skills.txt" for raw format.',
            ''
        ];

        skills.forEach(line => this.addOutput(line));
    }

    showAbout() {
        const about = [
            '',
            '👤 ABOUT BIRUK AWOL',
            '',
            '  Role: Computer Science Student & System Developer',
            '  University: Debrebrhan University (3rd Year)',
            '  Location: Debre Brhan, Ethiopia',
            '',
            '  "I am a system-focused developer who believes in understanding',
            '   technology from the ground up. While I build modern web',
            '   applications, my true passion lies in system programming —',
            '   working with memory management, algorithms, and understanding',
            '   how computers really work."',
            '',
            '  Current Focus:',
            '    ├── Mastering C++ and system programming concepts',
            '    ├── Building full-stack web applications',
            '    └── Preparing for internships',
            '',
            '  Interests:',
            '    ├── System Architecture',
            '    ├── Performance Optimization',
            '    ├── Embedded Systems',
            '    └── Developer Tools',
            '',
            'Type "cat about.txt" for brief description.',
            ''
        ];

        about.forEach(line => this.addOutput(line));
    }

    
  /**
 * Show contact information in terminal
 * Located in js/components/Terminal.js - Lines ~160-190
 */
showContact() {
    const contact = [
        '',
        '📫 CONTACT INFORMATION',
        '',
        '  Email:    brukeawo@gmail.com',
        '  GitHub:   github.com/Biruk1407',
        '  LinkedIn: linkedin.com/in/birukawol',
        '  Telegram: t.me/bu3232',
        '  Instagram: instagram.com/lumibir',
        '  Twitter:  twitter.com/birukawol',
        '',
        '  Location: Debre Brhan, Ethiopia',
        '  Timezone: EAT (UTC+3)',
        '',
        '  Availability: Open to internships and collaborations',
        '',
        '  Quick actions:',
        '    - Type "github" to open GitHub profile',
        '    - Type "resume" to download CV',
        '',
        '  Or use the contact form below!',
        ''
    ];

    contact.forEach(line => this.addOutput(line));
}
    clearTerminal() {
        this.output.innerHTML = '';
    }

    whoami() {
        this.addOutput(this.username);
    }

    showDate() {
        this.addOutput(new Date().toString());
    }

    echo(args) {
        this.addOutput(args.join(' '));
    }

    openGithub() {
        window.open('https://github.com/Biruk1407', '_blank');
        this.addOutput('Opening GitHub profile...', 'success');
    }

    downloadResume() {
        // Create a temporary link and trigger download
        const link = document.createElement('a');
        link.href = 'assets/docs/Biruk_Awol_Resume.pdf';
        link.download = 'Biruk_Awol_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        this.addOutput('Downloading resume...', 'success');
    }

    toggleMatrix(args) {
        const canvas = document.getElementById('matrix-canvas');
        if (!canvas) return;

        if (args[0] === 'on') {
            canvas.style.opacity = '0.3';
            this.addOutput('Matrix rain activated', 'success');
        } else if (args[0] === 'off') {
            canvas.style.opacity = '0';
            this.addOutput('Matrix rain deactivated', 'success');
        } else {
            const currentOpacity = canvas.style.opacity;
            if (currentOpacity === '0' || !currentOpacity) {
                canvas.style.opacity = '0.3';
                this.addOutput('Matrix rain activated', 'success');
            } else {
                canvas.style.opacity = '0';
                this.addOutput('Matrix rain deactivated', 'success');
            }
        }
    }

    toggleTheme(args) {
        const html = document.documentElement;
        const currentTheme = html.getAttribute('data-theme');

        if (args[0] === 'dark') {
            html.setAttribute('data-theme', 'neon-dark');
            this.addOutput('Theme switched to NEON DARK', 'success');
        } else if (args[0] === 'light') {
            html.setAttribute('data-theme', 'light');
            this.addOutput('Theme switched to LIGHT', 'success');
        } else {
            const newTheme = currentTheme === 'neon-dark' ? 'light' : 'neon-dark';
            html.setAttribute('data-theme', newTheme);
            this.addOutput(`Theme switched to ${newTheme.toUpperCase()}`, 'success');
        }

        // Update localStorage
        localStorage.setItem('theme', html.getAttribute('data-theme'));
        
        // Trigger theme toggle button update
        const themeSwitcher = document.getElementById('theme-switcher');
        if (themeSwitcher) {
            const event = new Event('click');
            themeSwitcher.dispatchEvent(event);
        }
    }

    pwd() {
        this.addOutput(`/${this.currentDir}`);
    }

    catFile(args) {
        if (!args.length) {
            this.addOutput('Usage: cat [filename]', 'error');
            return;
        }

        const filename = args[0];
        if (this.filesystem[filename]) {
            this.addOutput('');
            this.filesystem[filename].split('\n').forEach(line => {
                this.addOutput(line);
            });
            this.addOutput('');
        } else {
            this.addOutput(`cat: ${filename}: No such file`, 'error');
        }
    }
}

// Export for use in main.js
window.Terminal = Terminal;