document.addEventListener('DOMContentLoaded', function() {
    console.log('Página cargada correctamente');
   
    const formularioSuscripcion = document.querySelector('.formulario-suscripcion');
    if (formularioSuscripcion) {
        formularioSuscripcion.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('.campo-email').value;
           
            if (!validarEmail(email)) {
                alert('Por favor, ingresa un correo electrónico válido.');
                return;
            }
           
            alert('¡Gracias por suscribirte! Te hemos enviado un correo de confirmación.');
            this.reset();
        });
    }
   
    function validarEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
   
    document.querySelectorAll('a[href^="#"]').forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            e.preventDefault();
            const objetivo = document.querySelector(this.getAttribute('href'));
            if (objetivo) {
                objetivo.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});