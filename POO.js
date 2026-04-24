class Pessoa {
    constructor(nome,idade){
        this.nome = nome;
        this.idade = idade;
    }
    mostrar(){
        return `Nome:${this.nome} - Idade: ${this.idade}`; 
        
    }
}

function criarPessoa() {
    let nome = document.getElementById ("nome"). value;
    let idade = document.getElementById ("idade"). value;

    let pessoa = new Pessoa(nome, idade);

    document.getElementById("resultado").innerHTML = pessoa.mostrar()
 }