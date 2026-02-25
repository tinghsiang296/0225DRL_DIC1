document.addEventListener('DOMContentLoaded', () => {
    const clockElement = document.getElementById('clock');
    const dateElement = document.getElementById('date');

    /**
     * Updates the clock and date display
     */
    function updateClock() {
        const now = new Date();

        // Time formatting (HH:MM:SS)
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');

        clockElement.textContent = `${hours}:${minutes}:${seconds}`;

        // Date formatting (Weekday, Month Day, Year)
        const dateOptions = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        dateElement.textContent = now.toLocaleDateString('en-US', dateOptions);
    }

    // Initial call and set interval
    updateClock();
    setInterval(updateClock, 1000);

    // Subtle parallax effect on mouse move
    const card = document.querySelector('.glass-card');
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
        card.style.transform = `translateY(-5px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });

    // Reset transform on mouse leave
    document.addEventListener('mouseleave', () => {
        card.style.transform = `translateY(0) rotateY(0) rotateX(0)`;
    });
});
