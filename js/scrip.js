document.addEventListener("DOMContentLoaded", function() {

    // Lightbox galería
    document.querySelectorAll('.gallery-img').forEach(img => {
        img.addEventListener('click', function() {
            document.getElementById('modalImage').src = this.src;
        });
    });

    // Formulario
    const form = document.getElementById('formContacto');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('✅ ¡Mensaje enviado correctamente! (Simulación - sin backend)');
        form.reset();
    });

    console.log('%c✅ Sitio web listo para entregar', 'color: green; font-size: 16px;');

});