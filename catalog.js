document.addEventListener('DOMContentLoaded', () => {

  // === 1. Самодрукування "Новинка!" для нових товарів ===
  const newBadges = document.querySelectorAll('.product.new .new-badge');
  const text = 'Новинка!';

  newBadges.forEach(span => {
    span.textContent = '';  // починаємо з пустого
    let i = 0;

    const intervalId = setInterval(() => {
      span.textContent += text[i];
      i++;

      if (i === text.length) {
        clearInterval(intervalId);
      }
    }, 150); // 150 мс між символами — швидкість друку
  });


  // === 2. Пошук товарів за назвою (по всіх .product) ===
  const searchInput = document.getElementById('search');
  const products = document.querySelectorAll('.product');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.trim().toLowerCase();

      products.forEach(product => {
        // шукаємо заголовок товару
        const titleEl = product.querySelector('.product-name') 
                     || product.querySelector('h3');

        if (!titleEl) return;

        const titleText = titleEl.textContent.toLowerCase();

        if (titleText.includes(query)) {
          product.style.display = '';    // показуємо
        } else {
          product.style.display = 'none'; // ховаємо
        }
      });
    });
  }

});
