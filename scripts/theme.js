// Theme Manager - Handles dark/light theme switching
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.icon = this.themeToggle.querySelector('i');
        this.currentTheme = 'dark';
        
        // Theme colors
        this.themes = {
            dark: {
                name: 'dark',
                icon: 'fa-moon',
                next: 'light'
            },
            light: {
                name: 'light',
                icon: 'fa-sun',
                next: 'dark'
            }
        };
    }
    
    init() {
        // Load saved theme or detect system preference
        const savedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme) {
            this.currentTheme = savedTheme;
        } else if (!savedTheme && systemPrefersDark) {
            this.currentTheme = 'dark';
        } else {
            this.currentTheme = 'light';
        }
        
        // Apply theme
        this.applyTheme(this.currentTheme);
        
        // Set up event listener
        this.themeToggle.addEventListener('click', () => this.toggle());
        
        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                this.currentTheme = e.matches ? 'dark' : 'light';
                this.applyTheme(this.currentTheme);
            }
        });
    }
    
    toggle() {
        const nextTheme = this.themes[this.currentTheme].next;
        this.applyTheme(nextTheme);
        
        // Add animation to button
        this.themeToggle.classList.add('pulse');
        setTimeout(() => {
            this.themeToggle.classList.remove('pulse');
        }, 300);
    }
    
    applyTheme(theme) {
        this.currentTheme = theme;
        
        // Update body class
        if (theme === 'light') {
            document.body.classList.add('light-theme');
        } else {
            document.body.classList.remove('light-theme');
        }
        
        // Update icon
        this.icon.className = `fas ${this.themes[theme].icon}`;
        
        // Save preference
        localStorage.setItem('theme', theme);
        
        // Dispatch event for other components
        document.dispatchEvent(new CustomEvent('themeChange', {
            detail: { theme }
        }));
        
        // Update meta theme-color for mobile browsers
        this.updateMetaThemeColor(theme);
    }
    
    updateMetaThemeColor(theme) {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        
        // Set theme color based on current theme
        if (theme === 'light') {
            metaThemeColor.content = '#f8fafc'; // Light background color
        } else {
            metaThemeColor.content = '#1e293b'; // Dark background color
        }
    }
    
    getCurrentTheme() {
        return this.currentTheme;
    }
    
    setTheme(theme) {
        if (this.themes[theme]) {
            this.applyTheme(theme);
        }
    }
}