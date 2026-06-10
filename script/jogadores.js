jogadores = [
    ["Hugo Souza", "Goleiro", "1", "img/hugo.png"],
    ["Matheuzinho", "Lateral", "2", "img/matheuzinho.png"],
    ["Breno Bidon", "Meia", "7", "img/breno.png"],
    ["Rodrigo Garro", "Meia", "8", "img/garro.png"],
    ["Yuri Alberto", "Atacante", "9", "img/yuri.png"],
    ["Memphis Depay", "Atacante", "10", "img/memphis.png"],
    ["Gustavo Henrique", "Zagueiro", "13", "img/gustavo.png"],
    ["Raniele", "Meia", "14", "img/raniele.png"],
    ["Matheus Bidu", "Lateral", "21", "img/bidu.png"],
    ["Jesse Lingard", "Atacante", "77", "img/lingard.png"]
]

atual = 0

function exibir(){
    document.title = "Card Jogador | " + jogadores[atual][0];

    document.getElementById("nome").innerHTML = jogadores[atual][0]
    document.getElementById("posicao").innerHTML = jogadores[atual][1]
    document.getElementById("numero").innerHTML = jogadores[atual][2]
    document.getElementById("foto").style.backgroundImage = `url("${jogadores[atual][3]}")`
}

function proximo(){
    if(atual == (jogadores.length - 1)){
        atual = 0;
    }else{
        atual ++;
    }

    exibir()
}

function anterior(){
    if(atual == 0){
        atual = (jogadores.length - 1);
    }else{
        atual --;
    }

    exibir()
}

exibir()

async function baixarImagem() {
    const card = document.getElementById("card");

    // Clona o card
    const clone = card.cloneNode(true);

    // Descobre o tamanho atual do card
    const rect = card.getBoundingClientRect();

    // Calcula o fator para chegar em 450x600
    const scaleX = 450 / rect.width;
    const scaleY = 600 / rect.height;

    clone.style.position = "fixed";
    clone.style.left = "-99999px";
    clone.style.top = "0";

    // Mantém o tamanho original
    clone.style.width = rect.width + "px";
    clone.style.height = rect.height + "px";

    // Aplica escala
    clone.style.transformOrigin = "top left";
    clone.style.transform = `scale(${scaleX}, ${scaleY})`;

    document.body.appendChild(clone);

    // Aguarda renderizar
    await new Promise(resolve => requestAnimationFrame(resolve));

    // Captura exatamente 450x600 escalados para 900x1200
    const canvas = await html2canvas(clone, {
        useCORS: true,
        backgroundColor: null,
        width: 450,
        height: 600,
        scale: 2
    });

    document.body.removeChild(clone);

    // Download
    const link = document.createElement("a");
    link.download = `card-${jogadores[atual][0]}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
}