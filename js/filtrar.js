// Sistema de Filtro Avançado
var campoFiltroNome = document.querySelector('#filtrar-nome');
var campoFiltroPesoMin = document.querySelector('#filtrar-peso-min');
var campoFiltroPesoMax = document.querySelector('#filtrar-peso-max');
var campoFiltroImcMin = document.querySelector('#filtrar-imc-min');
var campoFiltroImcMax = document.querySelector('#filtrar-imc-max');
var botaoLimparFiltro = document.querySelector('#limpar-filtro');
var contadorResultados = document.querySelector('#contador-resultados');

// Função principal de filtro
function aplicarFiltros() {
    var nomeFiltro = campoFiltroNome ? campoFiltroNome.value.trim().toLowerCase() : '';
    var pesoMin = campoFiltroPesoMin ? parseFloat(campoFiltroPesoMin.value) : '';
    var pesoMax = campoFiltroPesoMax ? parseFloat(campoFiltroPesoMax.value) : '';
    var imcMin = campoFiltroImcMin ? parseFloat(campoFiltroImcMin.value) : '';
    var imcMax = campoFiltroImcMax ? parseFloat(campoFiltroImcMax.value) : '';
    
    var tabela = document.querySelector('#tabela-pacientes');
    var pacientes = Array.from(document.querySelectorAll('.paciente'));
    var pacientesVisiveis = 0;
    
    pacientes.forEach(function(paciente) {
        var nome = paciente.querySelector('.info-nome').textContent.toLowerCase();
        var peso = parseFloat(paciente.querySelector('.info-peso').textContent);
        var imcTexto = paciente.querySelector('.info-imc').textContent;
        var imc = parseFloat(imcTexto.replace(',', '.'));
        
        var mostrar = true;
        
        // Filtro por nome
        if (nomeFiltro && !nome.includes(nomeFiltro)) {
            mostrar = false;
        }
        
        // Filtro por peso mínimo
        if (mostrar && pesoMin && !isNaN(pesoMin) && peso < pesoMin) {
            mostrar = false;
        }
        
        // Filtro por peso máximo
        if (mostrar && pesoMax && !isNaN(pesoMax) && peso > pesoMax) {
            mostrar = false;
        }
        
        // Filtro por IMC mínimo
        if (mostrar && imcMin && !isNaN(imcMin) && imc < imcMin) {
            mostrar = false;
        }
        
        // Filtro por IMC máximo
        if (mostrar && imcMax && !isNaN(imcMax) && imc > imcMax) {
            mostrar = false;
        }
        
        if (mostrar) {
            paciente.classList.remove('invisivel');
            pacientesVisiveis++;
        } else {
            paciente.classList.add('invisivel');
        }
    });
    
    // Atualiza contador
    if (contadorResultados) {
        var total = pacientes.length;
        contadorResultados.textContent = 'Mostrando ' + pacientesVisiveis + ' de ' + total + ' paciente(s)';
    }
}

// Limpar todos os filtros
function limparFiltros() {
    if (campoFiltroNome) campoFiltroNome.value = '';
    if (campoFiltroPesoMin) campoFiltroPesoMin.value = '';
    if (campoFiltroPesoMax) campoFiltroPesoMax.value = '';
    if (campoFiltroImcMin) campoFiltroImcMin.value = '';
    if (campoFiltroImcMax) campoFiltroImcMax.value = '';
    
    var pacientes = document.querySelectorAll('.paciente');
    pacientes.forEach(function(paciente) {
        paciente.classList.remove('invisivel');
    });
    
    if (contadorResultados) {
        var total = pacientes.length;
        contadorResultados.textContent = 'Mostrando ' + total + ' de ' + total + ' paciente(s)';
    }
}

// Adiciona eventos de filtro
if (campoFiltroNome) {
    campoFiltroNome.addEventListener('input', aplicarFiltros);
}
if (campoFiltroPesoMin) {
    campoFiltroPesoMin.addEventListener('input', aplicarFiltros);
}
if (campoFiltroPesoMax) {
    campoFiltroPesoMax.addEventListener('input', aplicarFiltros);
}
if (campoFiltroImcMin) {
    campoFiltroImcMin.addEventListener('input', aplicarFiltros);
}
if (campoFiltroImcMax) {
    campoFiltroImcMax.addEventListener('input', aplicarFiltros);
}
if (botaoLimparFiltro) {
    botaoLimparFiltro.addEventListener('click', limparFiltros);
}

// Inicializa contador
document.addEventListener('DOMContentLoaded', function() {
    var total = document.querySelectorAll('.paciente').length;
    if (contadorResultados) {
        contadorResultados.textContent = 'Mostrando ' + total + ' de ' + total + ' paciente(s)';
    }
});