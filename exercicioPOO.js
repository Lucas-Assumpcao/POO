class Animal {
    constructor(especie,raca,cor){
        this.especie = especie;
        this.raca = raca;
        this.cor = cor;
    }
    mostrar(){
        return `Especie:${this.especie} - Raca: ${this.raca} - Cor: ${this.cor}`; 
        
    }
}

function criarAnimal() {
    let especie = document.getElementById ("especie"). value;
    let raca = document.getElementById ("raca"). value;
    let cor = document.getElementById ("cor"). value;

    let animal = new Animal(especie,raca,cor);

    document.getElementById("resultado").innerHTML = animal.mostrar()
 }