
function calcularDesconto() {
    const ValorDoProduto = document.getElementById("valor-produto").value
    const Desconto = document.getElementById("percentual-desconto").value

    if (isNaN(ValorDoProduto) || isNaN(Desconto)) {
        document.getElementById("percentual-desconto").innerText = "Por favor, insira valores válidos.";
        return;
    }
 
    calcular-btn.addEventListener("click", async function() {
        const desconto = parseFloat(this.value);
        if (isNaN(desconto) || desconto < 0 || desconto > 100) {
            document.getElementById("resultado").innerText = "Por favor, insira um valor de desconto válido entre 0 e 100.";
            return;
        }
    });
    const ValorComDesconto = ValorDoProduto - (ValorDoProduto * Desconto / 100)
    const resultado = `O valor com desconto é: R$ ${ValorComDesconto.toFixed(2)}`

    document.getElementById("resultado").innerText = resultado
    `Você economiza R$ ${Desconto.toFixed(2)}. Preço final: R$ ${precoFinal.toFixed(2)}.`;
}
calcularDesconto()


