// 1. Efecto Sticky Navbar (Cambia de color al bajar)
window.addEventListener("scroll", function(){
    const header = document.querySelector("nav");
    header.classList.toggle("sticky", window.scrollY > 0);
});

// 2. Menú Hamburguesa para Móviles
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 3. Cerrar menú al hacer clic en un enlace (Móvil)
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 4. Animación suave al hacer scroll (Opcional, efecto visual extra)
const sr = ScrollReveal({
    distance: '60px',
    duration: 2500,
    delay: 400,
    reset: true
});

// Nota: Para que ScrollReveal funcione, deberías importar la librería en el HTML
// o usar este código simple nativo en su lugar:

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } 
    });
});

const hiddenElements = document.querySelectorAll('.card');
hiddenElements.forEach((el) => observer.observe(el));