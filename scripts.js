$(document).ready(function() {
    // Slider
    let current = 0;
    const images = $('.banner img');

    function nextImage() {
        images.eq(current).removeClass('active');
        current = (current + 1) % images.length;
        images.eq(current).addClass('active');
    }

    setInterval(nextImage, 4000);

    // Formulario
    const form = $('#form-reserva');
    const mensaje = $('#mensaje-reserva');
    const logo = $('.logo');
    const tituloReserva = $('#titulo-reserva');
    const tituloGracias = $('#titulo-gracias');

    form.on('submit', function (e) {
        e.preventDefault();

        // Ocultar elementos
        form.hide();
        logo.hide();
        tituloReserva.hide();

        // Mostrar nuevo título
        tituloGracias.fadeIn(800);

        // Mostrar mensaje de agradecimiento con efecto fade
        mensaje.hide().text(
            "Gracias por hacer su reserva, con OSAKA disfrutará una gran experiencia."
        ).fadeIn(800);
    });
});
