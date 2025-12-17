class NotificationSystem {
    constructor() {
        // Simple notification system
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        window.addEventListener('timerNotification', (e) => {
            const { message, type } = e.detail;
            this.showNotification(message, type);
        });
    }
    
    showNotification(message, type = 'info') {
        // Create simple notification
        const notification = document.createElement('div');
        notification.className = `simple-notification ${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--bg-surface);
            color: var(--text-primary);
            padding: var(--space-sm) var(--space-md);
            border-radius: var(--radius-sm);
            border-left: 4px solid var(--primary);
            box-shadow: var(--shadow-md);
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        `;
        
        // Type-specific colors
        switch(type) {
            case 'success':
                notification.style.borderLeftColor = 'var(--secondary)';
                break;
            case 'warning':
                notification.style.borderLeftColor = 'var(--warning)';
                break;
            case 'danger':
                notification.style.borderLeftColor = 'var(--danger)';
                break;
        }
        
        document.body.appendChild(notification);
        
        // Auto remove
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

window.NotificationSystem = NotificationSystem;