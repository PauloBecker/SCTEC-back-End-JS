
var pessoa = require("./commons/Pessoa");
var soma = require("./commons/Soma");
var imposto = require("./commons/CalculoImposto");
var calculadora = require("./commons/Calculadora");

console.log(calculadora.soma(3,10));
console.log(calculadora.subtracao(10000,1200));
parseFloat(console.log(calculadora.multiplicacao(9,9)));
console.log(calculadora.divisao(5999,12));


/*
p = pessoa();

console.log(JSON.stringify(p));

console.log("A soma é: " + soma(2,2));

console.log("Valor do produto com imposto: " + imposto.adicionar(10));

console.log("Valor do imposto: " + imposto.valor(10));
console.log("Valor do taxa: " + imposto);


*/