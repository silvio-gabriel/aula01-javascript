function incrementar() {
    const conteudo = document.getElementById('conteudo');
    conteudo.textContent = parseInt(conteudo.textContent) + 1;


}

function decrementar() {
    const conteudo = document.getElementById('conteudo');
    conteudo.textContent = parseInt(conteudo.textContent) - 1;
}

function resetar() {
    const conteudo = document.getElementById('conteudo');
    conteudo.textContent = parseInt(conteudo.textContent) *0;
}