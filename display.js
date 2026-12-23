class Display{
    constructor(displayValorAnterior, displayValorAtual){
        this.displayValorAtual = displayValorAtual; 
        this.displayValorAnterior = displayValorAnterior; 
        this.calculadora = new Calculadora(); 
        this.tipoOperacao = undefined; 
        this.valorAtual = ''; 
        this.valorAnterior = ''; 
        this.sinais = {
            somar: '+',
            dividir: '/',
            multiplicar: 'x', 
            subtrair: '-', 
        }
    }

    apagar(){
        this.valorAtual = this.valorAtual.toString().slice(0,-1); 
        this.exibirValor(); 
    }

    apagarTudo(){
        this.valorAtual = ''; 
        this.valorAnterior = ''; 
        this.tipoOperacao = undefined; 
        this.exibirValor(); 
    }

    computar(tipo){
        this.tipoOperacao !== 'igual' && this.calcular(); 
        this.tipoOperacao = tipo; 
        if(tipo === "igual"){
            this.exibirValor(); 
            return;
        }
        this.valorAnterior = this.valorAtual || this.valorAnterior; 
        this.valorAtual = ''; 
        this.exibirValor(); 
    }

    juntarNumeros(numero){

        if(this.tipoOperacao === 'igual'){
            this.valorAtual = ''; 
            this.valorAnterior = ''; 
            this.tipoOperacao = undefined;
        }
        if(numero === '.' && this.valorAtual.includes('.')) return;
        this.valorAtual = this.valorAtual.toString() + numero.toString(); 
        this.exibirValor();
    }

    exibirValor(){
        this.displayValorAtual.textContent = this.valorAtual; 
        this.displayValorAnterior.textContent = `${this.valorAnterior} ${this.sinais[this.tipoOperacao] || '' }`; 
    }

    calcular(){
        const valorAnterior = parseFloat(this.valorAnterior); 
        const valorAtual = parseFloat(this.valorAtual); 

        if(isNaN(valorAtual) || isNaN(valorAnterior ))return;
         this.valorAtual = this.calculadora[this.tipoOperacao](valorAnterior, valorAtual).toString(); 
    }
}