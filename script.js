document.querySelectorAll('.menu-principal a').forEach(link => {
    link.addEventListener('click', function(evento) {
        evento.preventDefault();

        const classeAlvo = this.getAttribute('data-target');

        const secao = document.querySelector(`.${classeAlvo}`);

        if (secao) {
            secao.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});