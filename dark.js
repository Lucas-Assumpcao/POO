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

    let tema = new Tema();

    function change(){
        tema.alternar();
    }