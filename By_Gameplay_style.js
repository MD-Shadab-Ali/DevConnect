document.addEventListener('DOMContentLoaded', () => {
    const genreItems = document.querySelectorAll('.genre-item');

    genreItems.forEach(item => {
        item.addEventListener('click', () => {
            genreItems.forEach(i => i.classList.remove('selected'));
            item.classList.add('selected');
        });
    });

    document.getElementById('submit').addEventListener('click', () => {
        const selected = document.querySelector('.genre-item.selected');
        if (selected) {
            alert(`You selected: ${selected.querySelector('strong').innerText}`);
        } else {
            alert('Please select a game genre.');
        }
    });
});
