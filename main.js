document.addEventListener('DOMContentLoaded', () => {

  // ============================
  // 1) Функція отримання висоти шрифту заголовка
  // ============================
  function getTitleFontSize() {
    const title = document.querySelector('h1.title');
    if (!title) return 32; // запасний варіант, якщо заголовок не знайдено

    const styles = window.getComputedStyle(title);
    const fontSizePx = styles.fontSize;      // напр. "32px"
    const value = parseFloat(fontSizePx);    // 32
    return isNaN(value) ? 32 : value;
  }

  // ============================
  // 2) Масив зображень товарів (з каталогу)
  // ============================
  const items = [
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg",
    "5.jpg",
    "6.jpg",
    "7.jpg",
    "8.jpg",
    "9.jpg",
    "10.jpg"
  ];

  // ============================
  // 3) Створення одного падаючого елемента
  // ============================
  function createFallingItem() {
    const header = document.getElementById('header-block');
    if (!header) return;

    const img = document.createElement('img');
    img.classList.add('falling-item');

    // випадкове зображення товару з каталогу
    img.src = items[Math.floor(Math.random() * items.length)];

    // Шапка має бути відносною, щоб абсолютне позиціонування працювало
    header.style.position = 'relative';

    // Спочатку додаємо елемент у DOM, щоб він "існував"
    header.appendChild(img);

    // Обмежуємо висоту: не більше ніж 2 * висота великої літери (font-size заголовка)
    const fontSize = getTitleFontSize();          // напр. 32
    const maxHeight = 2 * fontSize;               // подвоєна висота
    img.style.height = maxHeight + 'px';
    img.style.width = 'auto';

    // Випадкова позиція по горизонталі в межах ширини шапки
    const headerWidth = header.clientWidth;
    const imgWidth = img.clientWidth || 50;       // якщо ще не порахувався
    const maxLeft = Math.max(headerWidth - imgWidth, 0);
    const randomLeft = Math.random() * maxLeft;

    img.style.left = randomLeft + 'px';
    img.style.top = '-100px';                     // старт трохи вище блоку

    // Прибрати елемент після завершення анімації (~5 секунд)
    setTimeout(() => {
      img.remove();
    }, 5000);
  }

  // ============================
  // 4) Періодичний виклик — "декілька зображень" падають з часом
  // ============================
  // перший запуск одразу
  createFallingItem();
  // далі — кожні 2 секунди з'являється нове падаюче зображення
  setInterval(createFallingItem, 2000);

});


document.addEventListener('DOMContentLoaded', () => {

  // =============================
  // 1) Адаптивне меню через DOM
  // =============================
  const nav = document.querySelector('nav');

  function updateNavLayout() {
    if (!nav) return;

    if (window.innerWidth <= 768) {
      // мобільний варіант — вертикальне меню праворуч
      nav.classList.remove('nav-horizontal');
      nav.classList.add('nav-vertical');
    } else {
      // десктоп — горизонтальне меню зверху
      nav.classList.remove('nav-vertical');
      nav.classList.add('nav-horizontal');
    }
  }

  // Викликаємо одразу при завантаженні
  updateNavLayout();

  // І ще раз при зміні розміру вікна
  window.addEventListener('resize', updateNavLayout);



  // ==================================
  // 2) Твої падаючі елементи в шапці
  // ==================================
  const items = [
    "1.png",
    "2.png",
    "3.png",
    "4.png",
    "5.png"
  ];

  function createFallingItem() {
    const header = document.getElementById("header-block");
    if (!header) return;

    const item = document.createElement("img");

    item.src = items[Math.floor(Math.random() * items.length)];
    item.classList.add("falling-item");
    item.style.position = "absolute";
    item.style.top = "-50px";
    item.style.left = Math.random() * header.clientWidth + "px";

    header.style.position = "relative";
    header.appendChild(item);

    // Анімація падіння через CSS transition або keyframes — як ти робила
    // тут просто видаляємо через 5 секунд
    setTimeout(() => item.remove(), 5000);
  }

  setInterval(createFallingItem, 2000);

});
