
class Produto{
    constructor(nome, preco){
        this.nome = nome;
        parseFloat(this.preco = preco);
    }

    mostrarDetalhesDoProduto(){
        console.log(`Nome do produto: ${this.nome}\nPreço do produto: R$ ${this.preco}`);
        
    }
}

const produto = new Produto("Xiaomi 15T Pro", 3.999);

produto.mostrarDetalhesDoProduto();

class Eletronico extends Produto{
    constructor(nome, preco, garantia){
        super(nome, preco)
        this.garantia = garantia;
    }

    mostrarDetalhesDoEletronico(){
        console.log(`Nome do produto: ${this.nome}\nPreço do produto: R$ ${this.preco}\nGarantia do produto: ${this.garantia} anos.`);
        
    }
}

const eletronico = new Eletronico("TV LCD 3D 4K LG", 2.999, 4);

eletronico.mostrarDetalhesDoEletronico();