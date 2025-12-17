// Main Application
document.addEventListener('DOMContentLoaded', () => {
    console.log('FlowTimer - Minimal Modern Timer');
    
    try {
        // Initialize components
        const timer = new Timer();
        const ui = new TimerUI(timer);
        
        // Make available globally for debugging
        window.app = { timer, ui };
        
        // Display keyboard shortcuts
        console.log(`
        Keyboard Shortcuts:
        Space       - Start/Pause timer
        R           - Reset timer
        Escape      - Pause timer
        `);
        
        // Handle page visibility changes
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                console.log('Timer running in background');
            }
        });
        
        // Handle beforeunload
        window.addEventListener('beforeunload', (e) => {
            if (timer.getIsRunning()) {
                e.preventDefault();
                e.returnValue = 'You have an active timer. Are you sure you want to leave?';
            }
        });
        
        console.log('FlowTimer ready!');
        
    } catch (error) {
        console.error('Failed to initialize timer:', error);
        alert('Failed to initialize timer. Please refresh the page.');
    }
});