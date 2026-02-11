document.addEventListener('DOMContentLoaded', function () {
    const lista = document.querySelector('.alta__lista');
    const btnEsquerda = document.querySelector('.arrow-left');
    const btnDireita = document.querySelector('.arrow-right');
    const scrollAmount = 400;
    const perguntas = document.querySelectorAll('[data-faq-question]');

    function atualizarBotoes() {
        const scrollLeft = lista.scrollLeft;
        const scrollWidth = lista.scrollWidth;
        const clientWidth = lista.clientWidth;

        if (scrollLeft === 0) {
            btnEsquerda.classList.add('hidden');
        } else {
            btnEsquerda.classList.remove('hidden');
        }

        if (Math.ceil(scrollLeft + clientWidth) >= scrollWidth) {
            btnDireita.classList.add('hidden');
        } else {
            btnDireita.classList.remove('hidden');
        }
    }

    function abreFechaRespostas(elemento) {
        const classe = 'faq__perguntas__item--is-open';
        const elementoPai = elemento.target.parentNode;
        elementoPai.classList.toggle(classe);
    }

    btnDireita.addEventListener('click', () => {
        lista.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    })

    btnEsquerda.addEventListener('click', () => {
        lista.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    })

    lista.addEventListener('scroll', atualizarBotoes);

    atualizarBotoes();

    for (let i = 0; i < perguntas.length; i++) {
        perguntas[i].addEventListener('click', abreFechaRespostas);
    }

})


