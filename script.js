const caixa = document.querySelector("#caixa-magica");

let largura = 300;
let altura = 300;

document.addEventListener("keydown", (event) => {

    // Extra: mostra a última tecla pressionada
    caixa.innerText = event.key;

    if(event.key.toLowerCase() === "r"){
        caixa.style.backgroundColor = "red";
    }
    else if(event.key.toLowerCase() === "b"){
        caixa.style.backgroundColor = "blue";
    }
    else if(event.key.toLowerCase() === "g"){
        caixa.style.backgroundColor = "green";
    }
    else if(event.key === "Enter"){
        largura += 50;
        altura += 50;

        caixa.style.width = largura + "px";
        caixa.style.height = altura + "px";
    }
    else if(event.key === "Backspace"){
        caixa.innerText = "";
    }
    else if(event.key === "Shift"){
        largura -= 50;
        altura -= 50;

        if(largura < 100) largura = 100;
        if(altura < 100) altura = 100;

        caixa.style.width = largura + "px";
        caixa.style.height = altura + "px";
    }
    else{
        // Desafio 100 pontos
        caixa.style.backgroundColor = "white";
    }
});