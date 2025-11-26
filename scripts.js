$(document).ready(function() {
    let current = 0;
    const images = $('.banner img');

    function nextImage() {
        images.eq(current).removeClass('active');
        current = (current + 1) % images.length;
        images.eq(current).addClass('active');
    }

    setInterval(nextImage, 4000);

    const form = $('#form-reserva');
    const mensaje = $('#mensaje-reserva');
    const logo = $('.logo');
    const tituloReserva = $('#titulo-reserva');
    const tituloGracias = $('#titulo-gracias');

    form.on('submit', function (e) {
        e.preventDefault();

        form.hide();
        logo.hide();
        tituloReserva.hide();

        tituloGracias.fadeIn(800);

        mensaje.hide().text(
            "Gracias por hacer su reserva, con OSAKA disfrutará una gran experiencia."
        ).fadeIn(800);
    });
});

