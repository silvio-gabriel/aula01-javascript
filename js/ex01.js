function changeText() {
    const nome = document.getElementById("answer");
    const text = document.getElementById("text");

    text.textContent = "Olá, " + nome.value;
}

