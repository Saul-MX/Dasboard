/*theme dark
const toggleBtn = document.getElementById('themeToggle');
const body = document.body;
const modeText = document.getElementById('modeText');

// Cargar preferencia guardada
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
  body.classList.remove('light-mode');
  body.classList.add('dark-mode');
  toggleBtn.classList.add('active');
  modeText.textContent = 'Modo Oscuro Activado';
}

// Función para cambiar el tema
toggleBtn.addEventListener('click', () => {
  toggleBtn.classList.toggle('active');
  
  if (body.classList.contains('light-mode')) {
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
    modeText.textContent = 'Modo Oscuro Activado';
    localStorage.setItem('theme', 'dark');
  } else {
    body.classList.remove('dark-mode');
    body.classList.add('light-mode');
    modeText.textContent = 'Modo Claro Activado';
    localStorage.setItem('theme', 'light');
  }
});*/

let list = document.querySelectorAll(".navigation li");

function activelink() {
  list.forEach((item) => {
    item.classList.remove("hovered");
  });
  this.classList.add("hovered");
}

function removeHovered() {
  list.forEach((item) => {
    item.classList.remove("hovered");
  });
}

list.forEach((item) => item.addEventListener("mouseover", activelink));
list.forEach((item) => item.addEventListener("mouseout", removeHovered));

// Menu Toggle
let toggle = document.querySelector(".toggle");
let navigation = document.querySelector(".navigation");
let main = document.querySelector(".main");

toggle.onclick = function() {
  navigation.classList.toggle("active");
  main.classList.toggle("active");
};
