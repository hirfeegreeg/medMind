// Floating background animation speed randomizer
document.querySelectorAll('.floating-bg span').forEach(shape => {
    shape.style.width = `${Math.random() * 30 + 10}px`;
    shape.style.height = shape.style.width;
    shape.style.animationDuration = `${Math.random() * 10 + 10}s`;
});

// Button click effect
document.getElementById('start-btn').addEventListener('click', () => {
    alert('🚀 Loading your learning adventure...');
});
