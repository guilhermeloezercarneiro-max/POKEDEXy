document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const pokemonCards = document.querySelectorAll('.card');

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();

        pokemonCards.forEach(card => {

            const pokemonName = card.getAttribute('data-name');
            const pokemonType = card.getAttribute('data-type');


            if (pokemonName.includes(searchTerm) || pokemonType.includes(searchTerm)) {
                card.style.display = 'block'; 
            } else {
                card.style.display = 'none';  
            }
        });
    });
});