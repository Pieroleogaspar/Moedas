
function buscarCep() {

  // campos de texto
  const cepDigitado = document.getElementById('cep')
  const rua = document.getElementById('rua');
  const cep = document.getElementById('cep');
  const bairro = document.getElementById('bairro');
  const cidade = document.getElementById('cidade');
  const uf = document.getElementById('uf');

  const buscaCep = document.getElementById('buscaCep'); // botão
  const mostraErro = document.getElementById('mostrar-erro'); // label
  const animacao = document.getElementById('animacao'); // carregado

  // Adiocionar um ouvinte ao botão
  buscaCep.addEventListener("click", async function () {
    const cepDigitado = cep.value
    const cepApenasNumeros = cepDigitado.replace("", "") // Remove os hifens

    //console.log(cepApenasNumeros)
    // limpar os campos de formulario
   mostraErro.innerHTML = ""
   rua.value = ""
   bairro.value = ""
   cidade.value = ""
   uf.value = "" 

    // Tratamento de erros
    try {
      // Faz a requisição a recebe a resposta
      //const resposta = await fetch("https://viacep.com.br/ws/" + cepApenasNumeros + "/json/")
      const resposta = await fetch(`https://viacep.com.br/ws/${cepApenasNumeros}/json/`)

      // Converte a resposta em um objeto Javascrpit
      const data = await resposta.json()

      // console.log(data.logradouro)
      if (data.erro) {
        mostraErro.innerHTML = "CEP inexistente"
      } else {
        
        rua.value = data.logradouro
        bairro.value = data.bairro
        cidade.value = data.localidade
        uf.value = data.uf
      }

    }
    catch (error) {
      mostraErro.innerHTML = 'Erro ao consultar o CEP:' + error
    }
  })

}

buscarCep()