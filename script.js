const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Saindo da escola, você encontra um portal mágico no seu celular. Ele te leva para um chat que sabe de TUDO e ainda cria artes e sons super realistas. Qual sua primeira reação?",
        alternativas: [
            {
                texto: "Caramba, que bruxaria é essa? 😨",
                afirmacao: "No começo, você ficou com um friozinho na barriga, achando que era coisa de outro mundo. "
            },
            {
                texto: "Que irado! Já quero testar todas as magias! ✨",
                afirmacao: "Você quis logo saber como usar essa nova tecnologia no seu dia a dia. "
            }
        ]
    },
    {
        enunciado: "Sua professora de Magia e Tecnologia decide fazer uma aula sobre essa Inteligência Artificial. Para o trabalho final, ela pede para você escrever sobre o uso de IA na sala de aula. O que você faz?",
        alternativas: [
            {
                texto: "Pega seu pergaminho digital e pede pro chat de IA te ajudar a encontrar as melhores poções de informação.",
                afirmacao: "Você usou a IA como um mapa do tesouro para encontrar informações incríveis. "
            },
            {
                texto: "Escreve o trabalho à moda antiga: com a sabedoria dos seus amigos e as anotações do seu diário mágico.",
                afirmacao: "Você preferiu confiar na sua própria intuição e nos feitiços que já conhecia. "
            }
        ]
    },
    {
        enunciado: "Durante o grande Conselho da Turma sobre a IA, surge uma dúvida: essa magia vai roubar nossos empregos no futuro? Qual o seu argumento?",
        alternativas: [
            {
                texto: "Acredito que a IA vai criar novos empregos e nos transformar em super-heróis do trabalho!",
                afirmacao: "Você se tornou um defensor da IA, mostrando que ela pode nos dar superpoderes e abrir novos caminhos profissionais. "
            },
            {
                texto: "Estou preocupado com os amigos que podem perder seus empregos para os robôs. Precisamos protegê-los!",
                afirmacao: "Sua preocupação com os colegas fez com que você criasse um clube secreto para discutir o uso ético da IA. "
            }
        ]
    },
    {
        enunciado: "No fim da discussão, você precisa criar um amuleto visual que represente sua visão da IA. O que você faz?",
        alternativas: [
            {
                texto: "Desenha um amuleto mágico com seu lápis encantado e uma tábua de desenho como o Paint.",
                afirmacao: "Você percebeu que muitos ainda não sabem como usar os amuletos tradicionais e decidiu se tornar um mestre do desenho digital para ajudar os novatos. "
            },
            {
                texto: "Pede para a IA criar um amuleto super detalhado com uma magia visual de outro mundo.",
                afirmacao: "Você usou a IA para acelerar a criação de seus amuletos, e agora é o mestre que ensina a usar essa magia para quem não tem talento com o lápis! "
            }
        ]
    },
    {
        enunciado: "Seu grupo de biologia tem um trabalho atrasado sobre monstros e criaturas mágicas. Um amigo do seu grupo usou a IA e o trabalho ficou exatamente igual ao que o chat escreveu. O que você faz?",
        alternativas: [
            {
                texto: "Poxa, pedir para o chat escrever é uma forma de participar do trabalho. Não vejo problema em usar o texto inteiro.",
                afirmacao: "Infelizmente, você começou a usar a IA para todas as suas tarefas e agora se sente preso a essa magia, sem conseguir fazer nada sem ela. "
            },
            {
                texto: "A IA é poderosa, mas até os robôs erram! É essencial revisar e colocar nossa própria alma no trabalho. ",
                afirmacao: "Você percebeu que o chat repete o que aprendeu, e que suas ideias pessoais são únicas e valem mais. Por isso, você sabe que a IA deve ser só uma ajudante, e não a dona do seu trabalho. "
            }
        ]
    },
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Seu destino foi traçado... E em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();