let gastos = [];

document.getElementById("adicionar").onclick = adicionarGasto;

function adicionarGasto() {

    let descricao = document.getElementById('descricao').value;
    let valor = parseFloat(document.getElementById("valor").value);

    if (descricao === "" || isNaN(valor)) {
        alert("Preencha todos os campos!");
        return;
    }

    let gasto = {
        descricao: descricao,
        valor: valor
    };

    gastos.push(gasto);

    salvarGastos();

    renderizarGastos();

}

    function renderizarGastos() {
        let lista = document.getElementById("lista-gastos");
        lista.innerHTML = "";

        let total = 0;

        gastos.forEach(function(gasto, index) {

            let item = document.createElement("li");

            item.textContent = gasto.descricao + " - R$ " + gasto.valor;

            let botaoRemover = document.createElement("button");
            botaoRemover.textContent = "❌";

            botaoRemover.onclick = function() {
                removerGasto(index);
            };

            item.appendChild(botaoRemover);

            lista.appendChild(item);

            total += gasto.valor;
        });

        document.getElementById("total").textContent = total.toFixed(2);

    }

    function removerGasto(index) {

        gastos.splice(index, 1);

        salvarGastos();

        renderizarGastos();
    
    }

    function salvarGastos() {

        localStorage.setItem("gastos", JSON.stringify(gastos));

    }

    function carregarGastos() {

        let dados = localStorage.getItem("gastos");

        if (dados) {
            gastos = JSON.parse(dados);
        }

        renderizarGastos();
    }

    carregarGastos();
