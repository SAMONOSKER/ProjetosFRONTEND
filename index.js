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


const btnDoar = document.getElementById('doar');
const modal = document.getElementById('manutencao');
const btnFechar = document.getElementById('btnfechar');


btnDoar.addEventListener('click', () => {
     modal.classList.add('ativo');
});

btnFechar.addEventListener('click', () => {
    modal.classList.remove('ativo');
});

modal.addEventListener('click', (evento) => {
    if (evento.target === modal) {
        modal.classList.remove('ativo');
    }
});


const inputNome = document.getElementById('nome');
const inputEmail = document.getElementById('email');
const inputMensagem = document.getElementById('mensage');
const btnEnviar = document.getElementById('enviar');
    
const modalIpab = document.getElementById('ipab');
const textoConfirmacao = document.getElementById('confirmacao');
const btnConfirmar = document.getElementById('confirmar');

    
function mostrarErro(input, mensagemErro) {
    input.value = '';
    input.placeholder = mensagemErro;
    input.classList.add('erro-input');
}

   
[inputNome, inputEmail].forEach(campo => {
    campo.addEventListener('focus', () => {
        if (campo.classList.contains('erro-input')) {
            campo.classList.remove('erro-input');
            campo.placeholder = campo.id === 'nome' ? 'Digite seu nome' : 'seu.email@gmail.com';
        }
    });
});

btnEnviar.addEventListener('click', () => {
    let formularioValido = true;
    const nomeValor = inputNome.value.trim();
    const emailValor = inputEmail.value.trim();

    if (nomeValor.length <= 3) {
        mostrarErro(inputNome, 'O nome precisa ter mais de 3 caracteres');
        formularioValido = false;
    }

        
    if (!emailValor.toLowerCase().endsWith('@gmail.com') || emailValor.length <= 10) {
         mostrarErro(inputEmail, 'O e-mail precisa conter @gmail.com');
        formularioValido = false;
    }

        
    if (formularioValido) {
        textoConfirmacao.innerHTML = `Sua mensagem foi recebida com sucesso. Todas as atualizações e informações serão notificadas no e-mail <strong>${emailValor}</strong>.`;
         modalIpab.classList.add('ativo');
    }
});

    
btnConfirmar.addEventListener('click', () => {
    modalIpab.classList.remove('ativo');
    inputNome.value = '';
    inputEmail.value = '';
    inputMensagem.value = '';
});


const inputBoletim = document.getElementById('boletimemail');
const btnInscrever = document.getElementById('inscrever');
const modalBoletim = document.getElementById('boletim');
const textoBoletimConfirmacao = document.getElementById('boletimconfirmacao');
const btnConfirmarBoletim = document.getElementById('confirmarboletim');

inputBoletim.addEventListener('focus', () => {
    if (inputBoletim.classList.contains('erro-boletim')) {
        inputBoletim.classList.remove('erro-boletim');
        inputBoletim.placeholder = 'Seu melhor e-mail';
    }
});

btnInscrever.addEventListener('click', () => {
    const emailDigitado = inputBoletim.value.trim();
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailDigitado);

    if (!emailValido) {
        inputBoletim.value = '';
        inputBoletim.placeholder = 'Digite um e-mail válido';
        inputBoletim.classList.add('erro-boletim');
        return;
    }

    textoBoletimConfirmacao.innerHTML = `Obrigado por nos acompanhar! Você será notificado pelo e-mail <strong>${emailDigitado}</strong> quando houver um novo boletim no site IPAB.`;
    modalBoletim.classList.add('ativo');
});

btnConfirmarBoletim.addEventListener('click', () => {
    modalBoletim.classList.remove('ativo');
    inputBoletim.value = '';
});

modalBoletim.addEventListener('click', (evento) => {
    if (evento.target === modalBoletim) {
         modalBoletim.classList.remove('ativo');
    }
});