class Tema {
    constructor(){

        this.escuro = false;

    }

    alternar(){

        this.escuro = !this.escuro;

        if(this.escuro){
            document.body.style.background = "Black";
            document.body.style.color = "White";
        } else {
            document.body.style.background = "White";
            document.body.style.color = "Black";
        }
    }
}

class Tema2 {
    constructor(){

        this.escuro2 = false;

    }

    alternar(){

        this.escuro2 = !this.escuro2;

        if(this.escuro2){
            document.body.style.background = "Red";
            document.body.style.color = "Green";
        } else {
            document.body.style.background = "Green";
            document.body.style.color = "Red";
        }
    }
}
    let tema = new Tema();

    let tema2 = new Tema2();

    function change(){
        tema.alternar();
    }

    function change2(){
        tema2.alternar();
    }