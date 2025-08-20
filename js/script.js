document.getElementById('searchInput').addEventListener('keyup', function() {
  let filter = this.value.toLowerCase();
  let cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    let title = card.querySelector('h3').textContent.toLowerCase();
    card.style.display = title.includes(filter) ? '' : 'none';
  });
});
