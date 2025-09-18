const click_jogador = document.querySelectorAll(".j_pedra, .j_papel, .j_tesoura");


/* Função para determinar a escolha do jogador, usando da condicional para obter o retorno se foi selecionado pedra, papel ou tesoura*/

function escolha_jogador(botao) { 
    if (botao.classList.contains("j_pedra")) return "j_pedra";
    else if (botao.classList.contains("j_papel")) return "j_papel";
    else if (botao.classList.contains("j_tesoura")) return "j_tesoura";      
}

/* Função para sortear, numa array, alguma elemento, desde bot_pe até bot_te, pegando pela posição no array
Math random => RANDOMIZA Entre 0 - 1
opcoes.lenght => percorre todas as posições da lista
Math Random * opcoes.lenght => multiplica um número aleatório entre 0 - 1 com alguma posição da lista 0 - 2
Math.floor => arredonda o número pra baixo, tornando-o inteiro*/

function escolha_bot() {
    const opcoes = ["bot_pe", "bot_pa", "bot_te"];
    const sorteio = Math.floor(Math.random() * opcoes.length);
    return opcoes[sorteio];
    return console.log(sorteio);
}

/* Faz com que, para cada botão no click_jogador, um evento de click vai ser adicionado, acarretando o chamado da função escolha_bot*/ 

click_jogador.forEach(button => {button.addEventListener("click", () => {
    const bot_escolha = escolha_bot();
    const jogador_escolha = escolha_jogador(event.target);
    
    console.log(bot_escolha);
    console.log(jogador_escolha);

    document.querySelector(".bot_pe").style.backgroundColor = "#0D0221";
    document.querySelector(".bot_pa").style.backgroundColor = "#0D0221";
    document.querySelector(".bot_te").style.backgroundColor = "#0D0221";



    if (bot_escolha === "bot_pe") {
        document.querySelector(".bot_pe").style.backgroundColor = "#26408b";
    } else if (bot_escolha === "bot_pa") {
        document.querySelector(".bot_pa").style.backgroundColor = "#26408b";
    } else if (bot_escolha === "bot_te") {
        document.querySelector(".bot_te").style.backgroundColor = "#26408b";
    }


    document.querySelector(".j_pedra").style.backgroundColor = "#0D0221";
    document.querySelector(".j_papel").style.backgroundColor = "#0D0221";
    document.querySelector(".j_tesoura").style.backgroundColor = "#0D0221";

    if (jogador_escolha === "j_pedra") {
        document.querySelector(".j_pedra").style.backgroundColor = "#26408b";
    } else if (jogador_escolha === "j_papel") {
        document.querySelector(".j_papel").style.backgroundColor = "#26408b";
    } else if (jogador_escolha === "j_tesoura") {
        document.querySelector(".j_tesoura").style.backgroundColor = "#26408b";
    }
    

    
    
    document.querySelector(".botao_resultado_v").style.backgroundColor = "#0D0221";
    document.querySelector(".botao_resultado_p").style.backgroundColor = "#0D0221";
    document.querySelector(".botao_resultado_e").style.backgroundColor = "#0D0221";


    if (jogador_escolha === "j_pedra" && bot_escolha === "bot_pe") { 
    document.querySelector(".botao_resultado_e").style.backgroundColor = "#26408b";
} else if (jogador_escolha === "j_pedra" && bot_escolha === "bot_pa") {
    document.querySelector(".botao_resultado_p").style.backgroundColor = "#26408b";
} else if (jogador_escolha === "j_pedra" && bot_escolha === "bot_te") {
    document.querySelector(".botao_resultado_v").style.backgroundColor = "#26408b";
} else if (jogador_escolha === "j_papel" && bot_escolha === "bot_pe") {
    document.querySelector(".botao_resultado_v").style.backgroundColor = "#26408b";
} else if (jogador_escolha === "j_papel" && bot_escolha === "bot_pa") {
    document.querySelector(".botao_resultado_e").style.backgroundColor = "#26408b";
} else if (jogador_escolha === "j_papel" && bot_escolha === "bot_te") {
    document.querySelector(".botao_resultado_p").style.backgroundColor = "#26408b";
} else if (jogador_escolha === "j_tesoura" && bot_escolha === "bot_pe") {
    document.querySelector(".botao_resultado_p").style.backgroundColor = "#26408b";
} else if (jogador_escolha === "j_tesoura" && bot_escolha === "bot_pa") {
    document.querySelector(".botao_resultado_v").style.backgroundColor = "#26408b";
} else if (jogador_escolha === "j_tesoura" && bot_escolha === "bot_te") {
    document.querySelector(".botao_resultado_e").style.backgroundColor = "#26408b";
}
})});



