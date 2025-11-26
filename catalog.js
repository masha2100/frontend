document.addEventListener('DOMContentLoaded', function () {

  // ==========================
  // 1) Самодрукування "Новинка!"
  // ==========================

  const badge = document.querySelector('.product.new .new-badge');
  const text = 'Новинка!';

  console.log('badge знайдено:', badge);

  if (badge) {
    badge.textContent = '';
    let i = 0;

    function typeNext() {
      badge.textContent += text[i];
      i++;

      if (i < text.length) {
        setTimeout(typeNext, 300); // швидкість друку
      }
    }

    setTimeout(typeNext, 700); // затримка старту
  }

  // ==========================
  // 2) Пошук товарів
  // ==========================
  const searchInput = document.getElementById('search');
  const products = document.querySelectorAll('.product');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.trim().toLowerCase();

      products.forEach(product => {
        const titleEl =
          product.querySelector('.product-name') ||
          product.querySelector('h3');

        if (!titleEl) return;

        const title = titleEl.textContent.toLowerCase();

        product.style.display = title.includes(query) ? '' : 'none';
      });
    });
  }

});
