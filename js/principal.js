// 1. Atualização do Título da Página
var titulo = document.querySelector(".titulo");
titulo.textContent = "Aparecida Nutricionista";

// 2. Processamento dos Pacientes Existentes
var pacientes = document.querySelectorAll(".paciente");

for (var i = 0; i < pacientes.length; i++) {
    var paciente = pacientes[i];
    var tdPeso = paciente.querySelector(".info-peso");
    var peso = tdPeso.textContent;
    var tdAltura = paciente.querySelector(".info-altura");
    var altura = tdAltura.textContent;
    var tdImc = paciente.querySelector(".info-imc");
    
    var pesoEhValido = ValidaPeso(peso);
    var alturaEhValida = ValidaAltura(altura);
    
    if (!pesoEhValido) {
        tdImc.textContent = "Peso inválido";
        paciente.classList.add("paciente-invalido");
    }
    
    if (!alturaEhValida) {
        tdImc.textContent = "Altura inválida";
        paciente.classList.add("paciente-invalido");
    }
    
    if (pesoEhValido && alturaEhValida) {
        var imc = calculaImc(peso, altura);
        tdImc.textContent = imc.toFixed(2);
    }
}

// 3. Adição de Novo Paciente
var botaoAdicionar = document.querySelector("#adicionar-paciente");

botaoAdicionar.addEventListener("click", function(event) {
    event.preventDefault();
    
    var form = document.querySelector("#form-adiciona");
    var nome = form.nome.value;
    var peso = form.peso.value;
    var altura = form.altura.value;
    var gordura = form.gordura.value;
    
    var erros = ValidaPaciente({ nome: nome, peso: peso, altura: altura, gordura: gordura });
    
    if (erros.length > 0) {
        exibeMensagemDeErro(erros);
        return;
    }
    
    var paciente = { nome: nome, peso: peso, altura: altura, gordura: gordura };
    adicionaPacienteTabela(paciente);
    
    form.reset();
    document.querySelector("#mensagem-erro").innerHTML = "";
});

// 4. Funções Auxiliares

function montaTr(paciente) {
    var pacienteTr = document.createElement("tr");
    pacienteTr.classList.add("paciente");
    
    pacienteTr.appendChild(montaTd(paciente.nome, "info-nome"));
    pacienteTr.appendChild(montaTd(paciente.peso, "info-peso"));
    pacienteTr.appendChild(montaTd(paciente.altura, "info-altura"));
    pacienteTr.appendChild(montaTd(paciente.gordura, "info-gordura"));
    
    var imcCalculado = calculaImc(paciente.peso, paciente.altura);
    var imcArredondado = imcCalculado.toFixed(2);
    pacienteTr.appendChild(montaTd(imcArredondado, "info-imc"));
    
    // ✅ Adiciona o botão de remover
    adicionarBotaoRemover(pacienteTr);
    
    return pacienteTr;
}

function montaTd(dado, classe) {
    var td = document.createElement("td");
    td.textContent = dado;
    td.classList.add(classe);
    return td;
}

// ✅ Função para adicionar o botão de remover
function adicionarBotaoRemover(pacienteTr) {
    var tdAcao = document.createElement("td");
    var botaoRemover = document.createElement("button");
    botaoRemover.textContent = "🗑";
    botaoRemover.classList.add("botao-remover-individual");
    botaoRemover.title = "Remover paciente";
    
    // Adiciona evento de remover
    botaoRemover.addEventListener("click", function(event) {
        event.stopPropagation();
        pacienteTr.classList.add("fadeOut");
        setTimeout(function() {
            pacienteTr.remove();
        }, 500);
    });
    
    tdAcao.appendChild(botaoRemover);
    pacienteTr.appendChild(tdAcao);
}

function adicionaPacienteTabela(paciente) {
    var pacienteTr = montaTr(paciente);
    var tabela = document.querySelector("#tabela-pacientes");
    tabela.appendChild(pacienteTr);
}

function exibeMensagemDeErro(erros) {
    var ul = document.querySelector("#mensagem-erro");
    ul.innerHTML = "";
    
    erros.forEach(function(erro) {
        var li = document.createElement("li");
        li.textContent = erro;
        ul.appendChild(li);
    });
}

function ValidaPeso(peso) {
    return peso >= 0 && peso < 1000;
}

function ValidaAltura(altura) {
    return altura >= 0 && altura <= 3.0;
}

function ValidaPaciente(paciente) {
    var erros = [];
    
    if (paciente.nome.length == 0) erros.push("Nome é obrigatório");
    if (paciente.peso.length == 0) erros.push("Peso é obrigatório");
    if (paciente.altura.length == 0) erros.push("Altura é obrigatório");
    if (paciente.gordura.length == 0) erros.push("Gordura é obrigatória");
    
    if (!ValidaPeso(paciente.peso)) erros.push("Peso inválido");
    if (!ValidaAltura(paciente.altura)) erros.push("Altura inválida");
    
    return erros;
}

function calculaImc(peso, altura) {
    return peso / (altura * altura);
}