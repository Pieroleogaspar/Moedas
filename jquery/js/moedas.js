$(document).ready(function(){

    const listaMoedas = $("#lista-moedas")
    const carregando = $("#loading")
    const apiUrl = "https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/Moedas?$top=100&$format=json"
    const dataHoje = "09-03-2025"

    function buscarMoedas(){
        carregando.show()

       // chamar a API
        $.getJSON(apiUrl)
        .done(data => {
            

            //Iterar sobre o array de objetos 
            data.value.forEach(objetoMoeda => {
               //console.log(objetoMoeda.simbolo)

               //obter a cotação da moeda
               const apiCotacao = `https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoMoedaDia(moeda=@moeda,dataCotacao=@dataCotacao)?@moeda='${objetoMoeda.simbolo}'&@dataCotacao='${dataHoje}'&$top=100&$format=json`
                $.getJSON(apiCotacao)
                  .done(listaDeCotacoes => {

                    //const cotacao = listaDeCotacoes.value.find()
                    let compra = listaDeCotacoes.value[4].cotacaoCompra
                    let venda = listaDeCotacoes.value[4].cotacaoVenda
                       
                // fixar duas casas decimais 
                compra = compra.toFixed(2)
               

                // Subtituir o ponto pela virgula
                compra = compra.replace('.',',')    
               


                const item = `<li class='moeda-item'>
                <span class='simbolo'>${objetoMoeda.simbolo}</span>     
                ${objetoMoeda.nomeFormatado} | 
                Compra: ${compra} |
                Venda: ${venda.toFixed(2).replace('.',',')}
               </li>`

               // Adiociona na lista do HTML
               listaMoedas.append(item)



                  })


            })
        })

        carregando.hide()
    }


    buscarMoedas()

})