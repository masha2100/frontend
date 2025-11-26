document.addEventListener("DOMContentLoaded", function () {

  const details = document.getElementById("details");
  const tooltip = document.getElementById("tooltip");

  // --- Коли наводимо курсор ---
  details.addEventListener("mouseenter", () => {
    details.style.backgroundColor = "#fff3da";
    details.style.border = "1px solid #ffd28a";
    details.style.boxShadow = "0 0 10px rgba(0,0,0,0.45)";

    tooltip.style.opacity = "1";  // показуємо tooltip
  });

  // --- Коли йдемо з textarea ---
  details.addEventListener("mouseleave", () => {
    details.style.backgroundColor = "#f5e9d6";
    details.style.border = "1px solid #c8a97c";
    details.style.boxShadow = "none";

    tooltip.style.opacity = "0";  // ховаємо tooltip
  });

  // --- Якщо поле отримує фокус (клік) ---
  details.addEventListener("focus", () => {
    details.style.backgroundColor = "#fff3da";
    details.style.border = "1px solid #ffd28a";
    details.style.boxShadow = "0 0 10px rgba(0,0,0,0.45)";
    tooltip.style.opacity = "1";
  });

  // --- Якщо поле втрачає фокус ---
  details.addEventListener("blur", () => {
    details.style.backgroundColor = "#f5e9d6";
    details.style.border = "1px solid #c8a97c";
    details.style.boxShadow = "none";
    tooltip.style.opacity = "0";
  });

});
