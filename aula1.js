










class Veiculo{
    constructor(fabricante,modelo,ano,tipo,qtdPortas){
        this.fabricante = fabricante;//propriedade da classe
        this.modelo = modelo;//propriedade da classe
        this.ano = ano;//propriedade da classe
        this.tipo = tipo;//propriedade da classe
        this.qtdPortas = qtdPortas;//propriedade da classe
    }

    mostrarDadosDoVeiculo(){
        console.log(`${this.fabricante} ${this.modelo} ${this.ano} ${this.tipo} ${this.qtdPortas} portas`);
        
    }



}



class Moto extends Veiculo{

     constructor(fabricante,modelo,ano,tipo,cilindradas){
        super(fabricante,modelo,ano,tipo);
        this.cilindradas = cilindradas;
     }
            
    

     mostrarDadosDoVeiculo(){
        console.log(`${this.fabricante} ${this.modelo} ${this.ano} ${this.tipo} ${this.cilindradas}cc`);
        
    }

     mostrarModelo(){
        console.log(`O modelo da moto é: ${this.modelo}`);
        
    }

    acelerar(){
        console.log("Acelerando a moto vrumm, vrummm...");
        
    }
}



class Carro extends Veiculo{
    constructor(fabricante,modelo,ano,tipo,qtdPortas){
       super(fabricante,modelo,ano,tipo,qtdPortas)
    }

    mostrarDadosDoVeiculo(){
        console.log(`${this.fabricante} ${this.modelo} ${this.ano} ${this.tipo} ${this.qtdPortas} portas`);
        
    }

    mostrarModelo(){
        console.log(`O modelo do carro é: ${this.modelo}`);
        
    }

    acelerar(){
        console.log("Acelerando...");
        
    }
}


const meuCarro = new Carro("Ford","Ka",2026,"Hatch", 4);
const minhaMoto = new Moto("Honda", "ML", 1983, "Urbana", 125)

meuCarro.mostrarDadosDoVeiculo()
meuCarro.acelerar();
meuCarro.mostrarModelo();

minhaMoto.mostrarDadosDoVeiculo();
minhaMoto.acelerar();

