


function buscaDadosDoServidor(){
    //Código que busca dados do servidor

    return new Promise((resolve, reject) => {
        console.log('Buscando dados do servidor');
        setTimeout(() => {
            let sucesso = Math.random() > 0.5;

            if(sucesso){
                resolve("Dados recebidos com sucesso!");
            }else{
                reject("Falha ao buscar dados do servidor!");
            }
        },2000);
    });
}

const minhaFuncaoAssincrona = async () => {
    try{
        const resultado = await buscaDadosDoServidor();
        console.log(resultado);
        
    }
    catch(erro){
        console.erro(erro);
        
    }
}
minhaFuncaoAssincrona();

/*
buscaDadosDoServidor()
    .then((mensagem) => {
    console.log(mensagem);
    
    }).catch((erro) => {
    console.error(erro);
    
});*/



/*
function alerta() {
    console.log('Alerta');
    
}
alerta();

setTimeout(() => {
    console.log("Alerta");    
}, 5000);

setInterval(() => {
    console.log("Alerta");    
}, 3000);*/