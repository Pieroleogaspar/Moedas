
// Criar um objeto em Javascript
const pessoa = {
    nome: "João",
    cpf: "880.098.455-14",
    idade: 34,
    salario: 2450.89,
    status: true,
    habilidades: ["HTML", "CSS", "Jsvascript"],
    endereco: {
        rua: "Quadros Sobrinho",
        numero: "1",
        bairro: "Centro",
        cidade: "Limeira",
        uf: "SP",
        cep: "03482-100"
    }
}

// Criar um array
const carros = ["Fiesta", "Fit", "Civic", "BYD", "Corola"]

//console.log(carros[4])
//console.log(pessoa.endereco.cidade)

// Chamada assincrona de uma API
async function lerContato() {

    // Tratamento de erro
    try {
        // fetch é uma função para fazer requisição (request / response)
        const resposta = await fetch("https://limeiraweb.com.br/api/contato/5")

        //// Tratar a resposta.  Transforma o corpo da requisição em objeto Javascript
        const dados = await resposta.json()

        //console.log(dados.sexo)

        // Tratamento de correção do termo sexo
        dados.sexo = corrigirTextoSexo(dados.sexo)

        document.getElementById("nome").innerHTML = `Nome: <strong> ${dados.nome} </strong>`
        document.getElementById("celular").innerHTML = `Celular: <strong> ${dados.celular} </strong>`
        document.getElementById("email").innerHTML = `Email: <strong> ${dados.email} </strong>`
        document.getElementById("sexo").innerHTML = `Sexo: <strong> ${dados.sexo === "M" ? "Masculino" : "Feminino"} </strong>`
        document.getElementById("idade").innerHTML = `Idade: <strong> ${dados.idade} </strong>`

    }

    catch (error) {
        console.log("Não foi possivel obter os dados do contato :", error)
    }
}

lerContato()


async function lerContatos() {
    try {
        const resposta = await fetch("https://limeiraweb.com.br/api/contato")
        if (!resposta.ok) {
            throw new Error(`Não foi possível acessar a API`)

        }

        const dados = await resposta.json()
        //console.log(dados)

        // Identificar o atributo linhas e criar um objeto local chamado tabela
        let tabela = document.getElementById("linhas")

        dados.forEach(objeto => {
            //console.log(objeto.nome)

            objeto.sexo = corrigirTextoSexo(objeto.sexo)

            let novaLinha = tabela.insertRow()
            novaLinha.insertCell(0).innerHTML = objeto.nome
            novaLinha.insertCell(1).innerHTML = objeto.celular
            novaLinha.insertCell(2).innerHTML = objeto.email

            let capitalizeSexo = novaLinha.insertCell(3)
            capitalizeSexo.innerHTML = objeto.sexo
            capitalizeSexo.style.textTransform = "capitalize"

            if(objeto.sexo.toLowerCase() === "masculino") {
                capitalizeSexo.style.color = "blue"
            } 
            else if (objeto.sexo.toLowerCase() === "feminino") {
                capitalizeSexo.style.color = "red"
            }
            //novaLinha.insertCell(3).innerHTML = objeto.sexo
            novaLinha.insertCell(4).innerHTML = objeto.idade

        })

    }
    catch (error) {
        console.log("Erro: ", error)
    }
}
lerContatos()


// Função para corrigir o texto recebido na propiedade sexo
const corrigirTextoSexo = (texto) => {

    if (texto.toLowerCase() == "m") {
        texto = "Masculino"
    }
    else if (texto.toLowerCase() == "f") {
        texto = "feminino"
    }

    return texto

}