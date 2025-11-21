// إضافة ظل للنافبار عند التمرير
const header = document.querySelector('.navbar-wrap');

window.addEventListener('scroll', () => {
  if (window.scrollY > 8) {
    header.style.boxShadow = '0 6px 26px rgba(2,6,23,0.08)';
  } else {
    header.style.boxShadow = '0 2px 8px rgba(15,23,42,0.06)';
  }
});

// يمكن إضافة أية وظائف إضافية لاحقًا هنا
console.log("script.js Loaded ✔️");
// تشغيل منيو الهاتف
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
});
