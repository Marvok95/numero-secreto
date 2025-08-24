let listaNumerosSorteados = [];
let numeroLimite = 10;
let tentativas = 1;

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementosLista = listaNumerosSorteados.length;

    if (quantidadeElementosLista == numeroLimite){
        listaNumerosSorteados = [];
    }

    if (listaNumerosSorteados.includes(numeroEscolhido)){ //.includes verifica se o array contem a variavel procurada
        return gerarNumeroAleatorio();
    }else{
        listaNumerosSorteados.push(numeroEscolhido); //.push inclui novo item no array
        return numeroEscolhido;
    }
}

//.pop remove o ultimo elemento do array

let numeroSecreto = gerarNumeroAleatorio();

function colocarTextoNaTela(tag, texto){
    let colocaTexto = document.querySelector(tag);
    colocaTexto.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMsgInicial(){
    colocarTextoNaTela('h1', 'Jogo do número secreto');
    colocarTextoNaTela('p', 'Digite um número de 1 a 10');
}

exibirMsgInicial();

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function verificarChute(){
    let chute = document.querySelector('input').value;
    if(chute == numeroSecreto){
        colocarTextoNaTela('h1', 'Acertou');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativa = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
        colocarTextoNaTela('p', mensagemTentativa);
        document.getElementById('reiniciar').removeAttribute('disabled');
        document.getElementById('chute').setAttribute('disabled', true);
    }else{
        if(chute > numeroSecreto){
            colocarTextoNaTela('p', 'O número secreto é menor.');
        }else{
            colocarTextoNaTela('p', 'O número secreto é maior.');
        }
        tentativas++;
        limparCampo();
    }
}

function reiniciarGame(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMsgInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
    document.getElementById('chute').removeAttribute('disabled');
}