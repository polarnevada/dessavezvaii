const perguntas = [
"Você aceita responder algumas perguntas?",
"Lembra do ano em que nos conhecemos?",
"Lembra de como nós superamos tantos desafios juntos?",
"Acredita em recomeços?",
"Você se ama?",
"Você me ama?",
"Lembra de quando você tava triste e eu dei meu jeito de te mandar uma dedicatória de música e salgados pela sua irmã pra te fazer sorrir e você ficou bobo igual um autista?",
"Lembra da nossa promessa de experimentar carne crua no Japão?",
"Lembra do sonho que teve com nosso filho sendo teimoso? KKKKKKK",
"Você está pronto pra próxima pergunta?",
"Aceita, pufavozinho, recomeçar comigo e continuar comigo, little ghost?"
];

let numero = 0;

const pergunta = document.getElementById("pergunta");
const botaoSim = document.getElementById("sim");
const botaoNao = document.getElementById("nao");

pergunta.innerText = perguntas[numero];

botaoSim.onclick = function(){
    numero++;

    if(numero < perguntas.length){
        pergunta.innerText = perguntas[numero];
    }else{
        document.querySelector(".caixa").style.display = "none";
        document.getElementById("final").style.display = "block";
    }
};

botaoNao.onmouseover = function(){
    let largura = window.innerWidth - 150;
    let altura = window.innerHeight - 100;

    let x = Math.random() * largura;
    let y = Math.random() * altura;

    botaoNao.style.left = x + "px";
    botaoNao.style.top = y + "px";
};