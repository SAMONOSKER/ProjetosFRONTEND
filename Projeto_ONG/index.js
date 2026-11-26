const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');
const linksMenu = document.querySelectorAll('.menu a');

    
menuToggle.addEventListener('click', () => {
    menu.classList.toggle('ativo');
    menuToggle.classList.toggle('ativo');
});

    
linksMenu.forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('ativo');
        menuToggle.classList.remove('ativo');
    });
});


const botoesFiltro = document.querySelectorAll('.temasb2 button');
const cards = document.querySelectorAll('.cardb2');

botoesFiltro.forEach(botao => {
    botao.addEventListener('click', () => {
        botoesFiltro.forEach(btn => btn.classList.remove('ativo'));
        botao.classList.add('ativo');

            
        const biomaSelecionado = botao.getAttribute('data-bioma');

           
        cards.forEach(card => {
            const biomaCard = card.getAttribute('data-bioma');

            if (biomaSelecionado === 'todos' || biomaCard === biomaSelecionado) {
                card.classList.remove('escondido');
            } else {
                card.classList.add('escondido');
            }
        });
    });
});