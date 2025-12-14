function showSection(id) {
  // barcha bo‘limlarni yashirish
  document.querySelectorAll('.section').forEach(sec => sec.style.display = 'none');

  // tanlangan bo‘limni ko‘rsatish
  document.getElementById(id).style.display = 'block';

  // sahifani tanlangan bo‘limga scroll qilish
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Optional: togglega click qilganda light/dark mode
const toggle = document.querySelector('.toggle');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
});
