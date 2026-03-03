document.addEventListener('DOMContentLoaded', () => {
    // Selecciona todas las tarjetas flip
    const flipCards = document.querySelectorAll('.flip-card');

    flipCards.forEach(card => {
        // Añade un evento de clic a cada tarjeta
        card.addEventListener('click', () => {
            // Alterna la clase 'is-flipped' en la tarjeta
            card.classList.toggle('is-flipped');
        });

        // Opcional: Si quieres que se volteen al pasar el ratón en lugar de hacer clic
        /*
        card.addEventListener('mouseenter', () => {
            card.classList.add('is-flipped');
        });
        card.addEventListener('mouseleave', () => {
            card.classList.remove('is-flipped');
        });
        */
    });
});