

function sortear() {
    // Referências dos elementos
    const entrada = document.getElementById('entrada');
    const tipo = document.getElementById('tipo');
    const resposta = document.getElementById('resposta');
    const resultadoContainer = document.getElementById('resultado');

    let valorEntrada = entrada.value;
    let tipoSorteio = tipo.value;

    let resultado;

    if (tipoSorteio === "nomes") {
        let lista = valorEntrada.split(",");
        lista = lista.map(nome => nome.trim());

        let indice = Math.floor(Math.random() * lista.length);
        resultado = lista[indice];

    } else if (tipoSorteio === "numeros") {
        let partes = valorEntrada.split("-");
        let min = parseInt(partes[0]);
        let max = parseInt(partes[1]);

        resultado = Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Criando resultado na tela
    const div = document.createElement("div");
    div.classList.add("resultado-item");
    div.innerHTML = ` Resultado: ${resultado}`;

    resultadoContainer.appendChild(div);

    // Verifica se quer continuar
    let continuar = resposta.value.charAt(0).toUpperCase();

    if (continuar === 'S') {
        entrada.value = "";
        resposta.value = "";
        entrada.focus();
    }
}