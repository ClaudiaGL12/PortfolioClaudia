// ==== EFECTO FLIP IMAGEN ====
const flipContainer = document.getElementById('flip-container');
const flipper = flipContainer.querySelector('.flipper');

flipContainer.addEventListener('click', () => {
  flipper.classList.toggle('flip');
});

// ==== MODAL PROYECTOS ====
const modal = document.getElementById('modal');
const modalText = document.getElementById('modal-text');
const cerrar = document.querySelector('.cerrar');
const contenedores = document.querySelectorAll('.proyectos .contenedor');

// Abrir modal con contenido HTML del bloque .activado
contenedores.forEach(contenedor => {
  contenedor.addEventListener('click', () => {
    const contenido = contenedor.querySelector('.activado').innerHTML;
    modalText.innerHTML = contenido;
    modal.style.display = 'flex';
  });
});

// Cerrar modal
cerrar.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Cerrar modal al hacer clic fuera
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});
