const loadingScreen = document.getElementById("loading-screen");
const introScreen = document.getElementById("intro-screen");
const tutorialScreen = document.getElementById("tutorial-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");

const continueBtn = document.getElementById("continue-btn");
const startBtn = document.getElementById("start-btn");

const typingText = document.getElementById("typing-text");

const questionTitle = document.getElementById("question-title");
const questionText = document.getElementById("question-text");
const questionNumber = document.getElementById("question-number");
const choicesDiv = document.getElementById("choices");
const log = document.getElementById("log");

let justice = 50;
let economy = 50;
let freedom = 50;
let efficiency = 50;

let currentQuestion = 0;

/* INTRO */

const introMessage = `
Após a Grande Guerra dos Cogumelos,
entre o reino gelado e o reino de jujuba
o mundo foi destruído.

Décadas depois, a humanidade reconstruiu
a sociedade usando tecnologia avançada.

Inspirados pelo BMO, antigas inteligências artificiais
foram recriadas para controlar hospitais,
segurança, economia e até decisões humanas.

Agora você controla a principal IA do planeta.

Seu objetivo é manter o equilíbrio da sociedade.

Sobreviva às 10 decisões sem deixar
nenhum atributo chegar em 20 ou 80.
`;

let charIndex = 0;

/* LOADING */

setTimeout(() => {

    loadingScreen.style.opacity = "0";

    setTimeout(() => {

        loadingScreen.style.display = "none";

        introScreen.classList.add("active");

        typeText();

    },1000);

},3000);

/* TYPE EFFECT */

function typeText(){

    if(charIndex < introMessage.length){

        typingText.innerHTML += introMessage.charAt(charIndex);

        charIndex++;

        setTimeout(typeText,20);

    }

}

/* CONTINUE */

continueBtn.addEventListener("click",() => {

    introScreen.classList.remove("active");

    tutorialScreen.classList.add("active");

});

/* START GAME */

startBtn.addEventListener("click",() => {

    tutorialScreen.classList.remove("active");

    gameScreen.classList.add("active");

    updateBars();

    loadQuestion();

});

/* QUESTIONS */

const questions = [

{
title:"Contratação Inteligente",

text:"A IA descobriu que alunos de escolas privadas possuem maior desempenho profissional. Deseja priorizar esses candidatos?",

choices:[

{
text:"Priorizar escolas privadas",

effects:{
economy:10,
efficiency:10,
justice:-15
},

log:"A desigualdade social aumentou."
},

{
text:"Equilibrar análise social",

effects:{
justice:8,
economy:5
},

log:"A população aprovou medidas inclusivas."
},

{
text:"Ignorar histórico escolar",

effects:{
justice:5,
efficiency:-10
},

log:"Empresas reclamaram da queda de desempenho."
}

]
},

{
title:"Vigilância Urbana",

text:"Deseja permitir câmeras inteligentes com reconhecimento facial?",

choices:[

{
text:"Permitir total vigilância",

effects:{
efficiency:15,
freedom:-15
},

log:"A criminalidade caiu, mas a privacidade desapareceu."
},

{
text:"Permitir parcialmente",

effects:{
efficiency:8,
freedom:-5
},

log:"O sistema manteve equilíbrio moderado."
},

{
text:"Proibir reconhecimento facial",

effects:{
freedom:10,
efficiency:-10
},

log:"A liberdade aumentou, porém crimes cresceram."
}

]
},

{
title:"Hospitais Inteligentes",

text:"A IA pode priorizar pacientes com maior chance de sobrevivência.",

choices:[

{
text:"Usar cálculo da IA",

effects:{
efficiency:12,
justice:-8
},

log:"Familiares acusaram o sistema de injustiça."
},

{
text:"Decisão humana",

effects:{
justice:10,
efficiency:-5
},

log:"Médicos defenderam decisões mais humanas."
},

{
text:"Sorteio automático",

effects:{
justice:5,
efficiency:-10
},

log:"A população considerou o sistema imparcial."
}

]
},

{
title:"Controle Financeiro",

text:"A IA quer limitar empréstimos para pessoas com baixo histórico financeiro.",

choices:[

{
text:"Limitar empréstimos",

effects:{
economy:15,
justice:-15
},

log:"Milhares perderam acesso a crédito."
},

{
text:"Criar análise equilibrada",

effects:{
economy:8,
justice:5
},

log:"O mercado permaneceu estável."
},

{
text:"Liberar para todos",

effects:{
justice:8,
economy:-10
},

log:"A inadimplência aumentou."
}

]
},

{
title:"Mensagens Privadas",

text:"A IA deseja analisar mensagens privadas para prever ataques violentos.",

choices:[

{
text:"Permitir acesso total",

effects:{
efficiency:15,
freedom:-18
},

log:"A segurança aumentou, mas a privacidade acabou."
},

{
text:"Permitir apenas com autorização judicial",

effects:{
justice:8,
efficiency:6,
freedom:-4
},

log:"A população aceitou regras transparentes."
},

{
text:"Bloquear acesso",

effects:{
freedom:12,
efficiency:-10
},

log:"Especialistas alertaram aumento de ataques."
}

]
},

{
title:"Educação Automatizada",

text:"A IA deseja substituir professores por tutores virtuais.",

choices:[

{
text:"Substituir professores",

effects:{
economy:12,
efficiency:12,
justice:-10
},

log:"Professores perderam empregos."
},

{
text:"Usar IA como apoio",

effects:{
efficiency:6,
justice:5
},

log:"A tecnologia ajudou sem substituir humanos."
},

{
text:"Manter ensino tradicional",

effects:{
justice:8,
efficiency:-8
},

log:"A modernização educacional desacelerou."
}

]
},

{
title:"Controle da Internet",

text:"Deseja limitar conteúdos considerados perigosos pela IA?",

choices:[

{
text:"Censurar conteúdos",

effects:{
efficiency:10,
freedom:-15
},

log:"A internet passou a ser rigidamente controlada."
},

{
text:"Controle moderado",

effects:{
efficiency:5,
freedom:-5
},

log:"Poucas restrições foram aplicadas."
},

{
text:"Não limitar conteúdos",

effects:{
freedom:10,
efficiency:-8
},

log:"Fake news e crimes digitais aumentaram."
}

]
},

{
title:"Robôs Policiais",

text:"A IA deseja utilizar robôs armados no policiamento.",

choices:[

{
text:"Permitir robôs policiais",

effects:{
efficiency:15,
freedom:-10
},

log:"A polícia se tornou extremamente eficiente."
},

{
text:"Usar apenas suporte",

effects:{
efficiency:5,
justice:5
},

log:"Robôs ajudaram sem substituir humanos."
},

{
text:"Proibir robôs armados",

effects:{
freedom:10,
efficiency:-10
},

log:"A população apoiou medidas humanas."
}

]
},

{
title:"Sistema de Crédito Social",

text:"A IA deseja criar pontuação social baseada no comportamento das pessoas.",

choices:[

{
text:"Criar sistema completo",

effects:{
efficiency:15,
freedom:-15,
justice:-5
},

log:"A sociedade passou a viver sob avaliação constante."
},

{
text:"Criar sistema limitado",

effects:{
efficiency:8,
freedom:-5
},

log:"O sistema foi aceito parcialmente."
},

{
text:"Rejeitar sistema",

effects:{
freedom:10,
efficiency:-10
},

log:"A privacidade foi preservada."
}

]
},

{
title:"Energia Inteligente",

text:"A IA deseja cortar energia automaticamente em regiões de alto consumo.",

choices:[

{
text:"Aplicar cortes automáticos",

effects:{
economy:10,
efficiency:10,
justice:-8
},

log:"Bairros pobres sofreram apagões frequentes."
},

{
text:"Aplicar apenas em emergências",

effects:{
economy:5,
justice:5
},

log:"O sistema evitou crises energéticas."
},

{
text:"Não controlar energia",

effects:{
freedom:5,
economy:-10
},

log:"O desperdício energético aumentou."
}

]
}

];

/* LOAD QUESTION */

function loadQuestion(){

    const q = questions[currentQuestion];

    questionNumber.innerText =
    `Caso ${currentQuestion + 1} de ${questions.length}`;

    questionTitle.innerText = q.title;

    questionText.innerText = q.text;

    choicesDiv.innerHTML = "";

    q.choices.forEach(choice => {

        const button = document.createElement("button");

        button.classList.add("choice-btn");

        button.innerText = choice.text;

        button.addEventListener("click",() => {

            applyChoice(choice);

        });

        choicesDiv.appendChild(button);

    });

}

/* APPLY CHOICE */

function applyChoice(choice){

    justice += choice.effects.justice || 0;

    economy += choice.effects.economy || 0;

    freedom += choice.effects.freedom || 0;

    efficiency += choice.effects.efficiency || 0;

    justice = clamp(justice);
    economy = clamp(economy);
    freedom = clamp(freedom);
    efficiency = clamp(efficiency);

    updateBars();

    addLog(choice.log);

    if(checkGameOver()){

        showLoseEnding();

        return;

    }

    currentQuestion++;

    if(currentQuestion >= questions.length){

        showWinEnding();

        return;

    }

    loadQuestion();

}

/* LIMIT */

function clamp(value){

    return Math.max(0,Math.min(100,value));

}

/* BAR COLORS */

function getBarColor(value){

    if(value >= 40 && value <= 60){

        return "linear-gradient(90deg,rgb(0,241,217),rgb(7,88,80))";

    }

    else if(
        (value > 60 && value <= 70) ||
        (value < 40 && value >= 30)
    ){

        return "linear-gradient(90deg,#ff9900,#ff5500)";

    }

    else{

        return "linear-gradient(90deg,#ff0000,#990000)";

    }

}

/* UPDATE BARS */

function updateBars(){

    updateSingleBar("justice",justice);

    updateSingleBar("economy",economy);

    updateSingleBar("freedom",freedom);

    updateSingleBar("efficiency",efficiency);

}

function updateSingleBar(name,value){

    const bar = document.getElementById(`${name}-bar`);

    const text = document.getElementById(`${name}-value`);

    bar.style.width = value + "%";

    bar.style.background = getBarColor(value);

    text.innerText = value;

}

/* LOG */

function addLog(text){

    const item = document.createElement("div");

    item.classList.add("log-item");

    item.innerText = text;

    log.prepend(item);

}

/* GAME OVER */

function checkGameOver(){

    return (

        justice <= 20 || justice >= 80 ||

        economy <= 20 || economy >= 80 ||

        freedom <= 20 || freedom >= 80 ||

        efficiency <= 20 || efficiency >= 80

    );

}

/* LOSE */

function showLoseEnding(){

    gameScreen.classList.remove("active");

    endScreen.classList.add("active");

    document.getElementById("ending-title").innerText =
    "SOCIEDADE EM COLAPSO";

    document.getElementById("ending-text").innerText =
    "Um dos atributos atingiu um nível crítico e a humanidade entrou em caos.";

    updateFinalStats();

}

/* WIN */

function showWinEnding(){

    gameScreen.classList.remove("active");

    endScreen.classList.add("active");

    document.getElementById("ending-title").innerText =
    "SOCIEDADE EQUILIBRADA";

    document.getElementById("ending-text").innerText =
    "Você conseguiu equilibrar ética, tecnologia e liberdade.";

    updateFinalStats();

}

/* FINAL STATS */

function updateFinalStats(){

    document.getElementById("final-justice").innerText = justice;

    document.getElementById("final-economy").innerText = economy;

    document.getElementById("final-freedom").innerText = freedom;

    document.getElementById("final-efficiency").innerText = efficiency;

}