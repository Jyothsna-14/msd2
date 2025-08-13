document.addEventListener('DOMContentLoaded', () => {
  const typeFilter = document.getElementById('typeFilter');
  const landCards = document.querySelectorAll('.card');
  const sizeSort = document.querySelector('select:nth-of-type(2)'); 

  function filterLands() {
    const selectedType = typeFilter.value.toLowerCase();

    landCards.forEach(card => {
      const cardType = card.getAttribute('data-type').toLowerCase();

      if (selectedType === 'all types' || selectedType === '' || cardType.includes(selectedType)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }

  function sortLands() {
    const container = document.querySelector('.cards');
    const cardsArray = Array.from(container.children);
    const sortOrder = sizeSort.value;

    cardsArray.sort((a, b) => {
      const sizeA = parseFloat(a.getAttribute('data-size'));
      const sizeB = parseFloat(b.getAttribute('data-size'));

      if (sortOrder === 'Small to Large') {
        return sizeA - sizeB;
      } else if (sortOrder === 'Large to Small') {
        return sizeB - sizeA;
      }
      return 0;
    });
    cardsArray.forEach(card => container.appendChild(card));
  }
  typeFilter.addEventListener('change', () => {
    filterLands();
    sortLands();
  });

  sizeSort.addEventListener('change', () => {
    sortLands();
  });
  filterLands();
});
