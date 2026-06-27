// Time zones configuration
const timeZones = {
    'ny-time': 'America/New_York',
    'london-time': 'Europe/London',
    'paris-time': 'Europe/Paris',
    'dubai-time': 'Asia/Dubai',
    'tokyo-time': 'Asia/Tokyo',
    'sydney-time': 'Australia/Sydney',
    'la-time': 'America/Los_Angeles',
    'singapore-time': 'Asia/Singapore'
};

/**
 * Format time with leading zeros
 */
function padZero(num) {
    return num.toString().padStart(2, '0');
}

/**
 * Update a single time zone clock
 */
function updateClock(elementId, timezone) {
    const element = document.getElementById(elementId);
    if (!element) return;

    try {
        const now = new Date();
        const timeString = now.toLocaleString('en-US', {
            timeZone: timezone,
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        element.textContent = timeString;
    } catch (error) {
        console.error(`Error updating ${elementId}:`, error);
        element.textContent = 'Error';
    }
}

/**
 * Update all time zone clocks
 */
function updateAllClocks() {
    Object.entries(timeZones).forEach(([elementId, timezone]) => {
        updateClock(elementId, timezone);
    });
    updateLocalTime();
}

/**
 * Update local time display
 */
function updateLocalTime() {
    const localTimeElement = document.getElementById('local-time');
    const localDateElement = document.getElementById('local-date');
    
    if (!localTimeElement || !localDateElement) return;

    const now = new Date();
    
    // Format time
    const hours = padZero(now.getHours());
    const minutes = padZero(now.getMinutes());
    const seconds = padZero(now.getSeconds());
    localTimeElement.textContent = `${hours}:${minutes}:${seconds}`;
    
    // Format date
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    };
    const dateString = now.toLocaleDateString('en-US', options);
    localDateElement.textContent = dateString;
}

/**
 * Initialize clocks
 */
function initClocks() {
    updateAllClocks();
    
    // Update every second
    setInterval(updateAllClocks, 1000);
}

// Start the clock when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initClocks);
} else {
    initClocks();
}

// Also update on page visibility change (in case tab was in background)
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        updateAllClocks();
    }
});
