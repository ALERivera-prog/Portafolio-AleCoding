document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Menú Hamburguesa para Móviles ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        // Alternar la clase 'active' para mostrar/ocultar menú
        navLinks.classList.toggle('active');
    });

    // Cerrar el menú al hacer clic en un enlace (para mejor UX)
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // --- 2. Efecto de Scroll Suave al navegar ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- 3. Manejo del Formulario de Contacto ---
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Gracias por tu mensaje! Nos pondremos en contacto pronto.');
        contactForm.reset();
    });

    // --- 4. Navbar Cambia de color al hacer Scroll ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(59, 47, 47, 0.95)'; // Más transparente
        } else {
            navbar.style.background = '#3b2f2f'; // Color original
        }
    });
});

// Función para los botones de "Ordenar"
function pedirProducto(producto) {
    // Aquí podrías conectar con WhatsApp o un carrito real
    const confirmacion = confirm(`¿Te gustaría agregar ${producto} a tu pedido?`);
    if (confirmacion) {
        alert(`¡Excelente elección! Hemos añadido ${producto} a tu carrito imaginario.`);
    }
}