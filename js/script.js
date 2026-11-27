function mostrarProblema() {
    var texto = document.querySelector('#texto_problema');

    if (texto.style.display =='block') {
        texto.style.display == 'none';
    } else {
        texto.style.display = 'block';
    }
}

function mostrarSolucao() {
    var texto = document.querySelector('#texto_solucao');

    if (texto.style.display == 'block') {
        texto.style.display = 'none';
    } else {
        texto.style.display = 'block';
    }
}