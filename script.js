document.addEventListener("DOMContentLoaded", () => {
    console.log("Huzaifa's Portfolio Successfully Loaded!");

    // Simple interaction: dynamic hover log effect on your featured projects
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-2px)';
            card.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
            card.style.transition = '0.2s ease-in-out';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = 'none';
        });
    });
});