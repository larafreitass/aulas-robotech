document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('toggleProfessores');
  const maisProfessores = document.getElementById('maisProfessores');

  btn.addEventListener('click', () => {
    maisProfessores.classList.toggle('active');
    btn.textContent = maisProfessores.classList.contains('active') ? 'Ver menos' : 'Ver mais';
  });
});
