const button = document.getElementById('themeToggle');

button.addEventListener('click', () => {
  document.body.classList.toggle('night');
  const night = document.body.classList.contains('night');
  button.textContent = night ? 'Switch to daylight' : 'Switch palette';
});
