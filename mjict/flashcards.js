const searchBar = document.getElementById('search-bar');
const topicFilter = document.getElementById('topic-filter');
const flashcards = document.querySelectorAll('.flashcard');
let xp = parseInt(document.getElementById('xp-counter').textContent);
let streak = parseInt(document.getElementById('streak-counter').textContent);

// Search functionality
searchBar.addEventListener('input', () => {
    const query = searchBar.value.toLowerCase();
    flashcards.forEach(card => {
        const text = card.querySelector('.front').textContent.toLowerCase();
        card.style.display = text.includes(query) ? 'block' : 'none';
    });
});

// Filter functionality
topicFilter.addEventListener('change', () => {
    const value = topicFilter.value;
    flashcards.forEach(card => {
        card.style.display = (value === 'all' || card.dataset.topic === value) ? 'block' : 'none';
    });
});

// Card flipping + XP gain
flashcards.forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
        xp += 5;
        document.getElementById('xp-counter').textContent = xp;

        // Hidden ARG logs
        console.log(`[NODE-${card.dataset.node}] Knowledge absorbed.`);
        if (card.dataset.topic === 'cognitive-expansion') {
            console.log('%c[CORE LINK]', 'color: #ff0000; font-weight: bold;');
            console.log('Directive stream synchronizing...');
        }
    });
});

// Developer Easter egg
console.log("%cHint: Use `unlockExpansion()` in the console to reveal a hidden topic.", "color: #555;");

// Hidden console command to unlock expansion mode
window.unlockExpansion = function() {
    document.querySelector('option[value="cognitive-expansion"]').style.display = 'block';
    document.querySelectorAll('.hidden-card').forEach(card => {
        card.style.display = 'block';
    });
    console.log('%c[MEDIMIND CORE]', 'color: #0077ff; font-weight: bold;');
    console.log('Cognitive Expansion module activated.');
};
