let idade = Number(prompt("Digite a sua idade:"));

if (idade>=18) {
    console.log('Você é maior de idade.');
} else {
    console.log('Você é menor de idade.');
}

const X = 2506
let senha = prompt('Digite uma senha');

if (senha==X) {
    console.log("Acesso Permitido!");
} else {
    console.log("Acesso Negado!");
}

let numero = Number (prompt('Digite um número:'));
 
if (numero % 2 == 0) {
    console.log(`O número ${numero} é par!`);
} else {
    console.log(`O número ${numero} é impar!`);
}

let numero1 = Number(prompt('Digite um número:'));
let numero2 = Number(prompt('Digite mais um número:'));

if (numero1 > numero2) {
    console.log(`O número ${numero1} é maior que o número 2 ${numero2} `);
} else if (numero2 > numero1) {
    console.log(`O número ${numero2} é maior que o número ${numero1}`);
} else {
    console.log(`Os números ${numero1} e ${numero2} são iguais!`);
}

let nota1 = Number (prompt('Digite sua nota:'))
let nota2 = Number (prompt('Digite a outra nota:'))

let media = (nota1 + nota2) / 2;

if (media >= 7) {
    console.log('Você foi APROVADO!');
} else if (media >=5 && media <7) {
    console.log('Você está de RECUPERAÇÃO!');
} else if (media < 5) {
    console.log('Você foi REPROVADO!');
} else {
    console.log('Digite uma nota válida!');
}

