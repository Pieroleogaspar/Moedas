// Executar quando o documento HTML estiver carregado
$(document).ready(function(){

    // Equivale ao AddEventListner
  $("#btnIncluir").click(function(){
    const nome = $("#nome").val() // Pega o testo digitado
    if (nome){                  // Se foi digitado algo
        $("#lista").append(`<li>${nome} <button class='remover'>X</button></li>`) // Append é para incluir
        $("#nome").val("").focus() // Limpa o campo e mudar o foco
    }

  })

// remover itens da lista
    $("#lista").on("click", ".remover", function(){  //delegação de evento

        // this é o proprio botão
        // .parent é o <li> (elemento pai do botão)
        // .remove é a ação que será executada
        $(this).parent().remove()  // Remove o item clicado
    }) // Remove o último item da lista
    })
