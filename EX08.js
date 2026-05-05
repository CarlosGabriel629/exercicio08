//crie um for que mostrea tabuada de um numero , 
// onde o usuario informe qualnumerro sera usado,
//  o valor inicial e o valor final da tabuada
const readline = require('readline-sync')

let numero = readline.questionInt('Digite o numero da tabuada: ')
let valorInicial = readline.questionInt('Digite o valor inicial da tabuada: ')
let valorFinal = readline.questionInt('Digite o valor final da tabuada: ')

for (let i = valorInicial; i <= valorFinal; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`)
}

