// Remover paciente individual (com clique no botão)
function adicionarEventosRemover() {
    var botoesRemover = document.querySelectorAll('.botao-remover-individual');
    
    botoesRemover.forEach(function(botao) {
        botao.removeEventListener('click', removerPaciente);
        botao.addEventListener('click', removerPaciente);
    });
}

function removerPaciente(event) {
    event.stopPropagation();
    var botao = event.target;
    var pacienteTr = botao.closest('.paciente');
    
    if (pacienteTr) {
        pacienteTr.classList.add('fadeOut');
        setTimeout(function() {
            pacienteTr.remove();
        }, 500);
    }
}

// Inicializar eventos ao carregar a página
document.addEventListener('DOMContentLoaded', function() {
    adicionarEventosRemover();
});

// Duplo clique na tabela também remove (mantendo funcionalidade original)
var tabela = document.querySelector("table");

if (tabela) {
    tabela.addEventListener("dblclick", function(event) {
        var paciente = event.target.closest('.paciente');
        if (paciente) {
            paciente.classList.add("fadeOut");
            setTimeout(function() {
                paciente.remove();
            }, 500);
        }
    });
}

// Função para atualizar os eventos após adicionar novos pacientes
function atualizarBotoesRemover() {
    adicionarEventosRemover();
}