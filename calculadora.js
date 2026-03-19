let n1 = 45
let op = "-"
let n2 = 5

if(op == "/"){
    const resultado= n1/n2
    console.log("O resultado de " + n1 + op + n2 +" é igual a " + resultado)
} else if(op == "*"){
    const resultado= n1*n2
    console.log("O resultado de " + n1 + op + n2 +" é igual a " + resultado)
} else if(op == "+"){
    const resultado = n1+n2
    console.log("O resultado de " + n1 + op + n2 +" é igual a " + resultado)
} else {
    const resultado = n1-n2
    console.log("O resultado de " + n1 + op + n2 +" é igual a " + resultado)
}