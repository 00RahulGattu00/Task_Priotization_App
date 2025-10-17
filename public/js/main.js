// Batch Operations
document.addEventListener('DOMContentLoaded', function() {
    const checkboxes = document.querySelectorAll('.task-checkbox');
    const batchDeleteBtn = document.getElementById('batchDeleteBtn');
    const batchCompleteBtn = document.getElementById('batchCompleteBtn');
    
    // Toggle batch action buttons
    function updateBatchButtons() {
        const checkedBoxes = document.querySelectorAll('.task-checkbox:checked');
        if (checkedBoxes.length > 0) {
            batchDeleteBtn.style.display = 'inline-flex';
            batchCompleteBtn.style.display = 'inline-flex';
        } else {
            batchDeleteBtn.style.display = 'none';
            batchCompleteBtn.style.display = 'none';
        }
    }
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateBatchButtons);
    });
    
    // Batch Delete
    if (batchDeleteBtn) {
        batchDeleteBtn.addEventListener('click', async function() {
            const checkedBoxes = document.querySelectorAll('.task-checkbox:checked');
            const taskIds = Array.from(checkedBoxes).map(cb => cb.value);
            
            if (taskIds.length === 0) return;
            
            if (!confirm(`Delete ${taskIds.length} task(s)?`)) return;
            
            try {
                const response = await fetch('/tasks/batch-delete', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ taskIds })
                });
                
                if (response.ok) {
                    window.location.reload();
                } else {
                    alert('Error deleting tasks');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error deleting tasks');
            }
        });
    }
    
    // Batch Complete
    if (batchCompleteBtn) {
        batchCompleteBtn.addEventListener('click', async function() {
            const checkedBoxes = document.querySelectorAll('.task-checkbox:checked');
            const taskIds = Array.from(checkedBoxes).map(cb => cb.value);
            
            if (taskIds.length === 0) return;
            
            try {
                const response = await fetch('/tasks/batch-update', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ 
                        taskIds,
                        status: 'Completed'
                    })
                });
                
                if (response.ok) {
                    window.location.reload();
                } else {
                    alert('Error updating tasks');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error updating tasks');
            }
        });
    }
    
    // Toggle Complete for Individual Tasks
    const toggleButtons = document.querySelectorAll('.toggle-complete');
    toggleButtons.forEach(button => {
        button.addEventListener('click', async function() {
            const taskId = this.dataset.id;
            
            try {
                const response = await fetch(`/tasks/${taskId}/toggle`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });
                
                if (response.ok) {
                    // Reload page to show updated state
                    window.location.reload();
                } else {
                    alert('Error toggling task');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error toggling task');
            }
        });
    });
    
    // Real-time Updates (Poll for changes every 30 seconds)
    let lastUpdateTime = Date.now();
    
    async function checkForUpdates() {
        try {
            const response = await fetch('/api/tasks');
            if (response.ok) {
                const tasks = await response.json();
                // Simple check - if task count changed, reload
                const currentTaskCount = document.querySelectorAll('.task-card').length;
                if (tasks.length !== currentTaskCount) {
                    // Show notification
                    showNotification('Tasks updated. Refreshing...');
                    setTimeout(() => window.location.reload(), 1000);
                }
            }
        } catch (error) {
            console.error('Error checking for updates:', error);
        }
    }
    
    // Poll every 30 seconds
    setInterval(checkForUpdates, 30000);
    
    // Show notification
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #667eea;
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Form validation
    const taskForm = document.querySelector('.task-form');
    if (taskForm) {
        taskForm.addEventListener('submit', function(e) {
            const title = document.getElementById('title').value.trim();
            const dueDate = document.getElementById('dueDate').value;
            
            if (!title) {
                e.preventDefault();
                alert('Please enter a task title');
                return false;
            }
            
            if (!dueDate) {
                e.preventDefault();
                alert('Please select a due date');
                return false;
            }
            
            return true;
        });
    }
    
    // Auto-resize textarea
    const textarea = document.querySelector('textarea');
    if (textarea) {
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
    }
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + N: New task
        if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
            e.preventDefault();
            window.location.href = '/tasks/new';
        }
    });
    
    // Confirm delete for all delete buttons
    const deleteForms = document.querySelectorAll('.inline-form');
    deleteForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!confirm('Are you sure you want to delete this task?')) {
                e.preventDefault();
                return false;
            }
        });
    });
});

// Service Worker for offline support (optional enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Commented out - uncomment if you want to add offline support
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}
