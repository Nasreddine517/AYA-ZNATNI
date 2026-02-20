// JS pour filtrer les coachs par sport

document.addEventListener('DOMContentLoaded', function() {
    const chips = document.querySelectorAll('.chip');
    const coachCards = document.querySelectorAll('.carte-profil');

    chips.forEach(chip => {
        chip.addEventListener('click', function() {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const selected = chip.getAttribute('data-filter');
            coachCards.forEach(card => {
                if (selected === 'all' || card.getAttribute('data-sport') === selected) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});
