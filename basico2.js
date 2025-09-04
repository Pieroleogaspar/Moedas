
const parImpar = () => {

    for (let contador = 1; contador < 100; contador++) {
        const resto = contador % 2

        if (resto == 0) {
            console.log("O número " + contador + " é par")
        } else {
            console.log("O número " + contador + " é ímpar")
        }

        // resto == 0
        // ? console.log("O número " + contador + " é par")
        // : console.log("O número " + contador + " é ímpar")
    }

}
parImpar()

function saudacao(hora){
    let saudacao = ""
    if (hora >= 0 && hora < 12) {
        saudacao = "Bom dia"
    } else if (hora >= 12 && hora < 18) {
        saudacao = "Boa tarde"
    } else {
        saudacao = "Boa noite"
    }
    //console.log(saudacao)
}
saudacao(19)


// Função para calcular a tabuada do 1 ao 10
function tabuada(){

    for (let a = 1; a <= 10; a++){  // Primeira repetição

        for (let b = 1; b <= 10; b++){

            let resultado = a * b

            console.log(`${a} x ${b} = ${resultado}`)

        }
    }
}

tabuada()


const maiorNumero = function(n1, n2, n3){
    let maiorValor = n1
    if (n2 > maiorValor){
        maiorValor = n2
    }
    if (n3 > maiorValor){
        maiorValor = n3
    }
    return maiorValor
}
console.log(maiorNumero(34, 21, 10))


// Função para retornar o dia da semana
function diaDaSemana(numero){
    let dia = ""
    switch(numero){
        case 1:
            dia = "domingo"
            break
        case 2:
            dia = "segunda-feira"
            break
        case 3:
            dia = "terça-feira"
            break
        case 4:
            dia = "quarta-feira"
            break
        case 5:
            dia = "quinta-feira"
            break
        case 6:
            dia = "sexta-feira"
            break
        case 7:
            dia = "sábado"
            break            
        default:
            dia = "Não é um dia da semana"
            break            
    }
    return dia
}

console.log(diaDaSemana(13))
