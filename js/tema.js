// Tema Claro/Escuro
var botaoTema = document.querySelector('#botao-tema');
var body = document.body;

// Verifica se há tema salvo no localStorage
var temaSalvo = localStorage.getItem('tema');
if (temaSalvo) {
    body.classList.add(temaSalvo);
    atualizarTextoBotao(temaSalvo);
} else {
    body.classList.add('tema-claro');
}

function atualizarTextoBotao(tema) {
    if (tema === 'tema-escuro') {
        botaoTema.textContent = '☀️ Tema Claro';
    } else {
        botaoTema.textContent = '🌙 Tema Escuro';
    }
}

botaoTema.addEventListener('click', function() {
    if (body.classList.contains('tema-claro')) {
        body.classList.remove('tema-claro');
        body.classList.add('tema-escuro');
        localStorage.setItem('tema', 'tema-escuro');
        atualizarTextoBotao('tema-escuro');
    } else {
        body.classList.remove('tema-escuro');
        body.classList.add('tema-claro');
        localStorage.setItem('tema', 'tema-claro');
        atualizarTextoBotao('tema-claro');
    }
});