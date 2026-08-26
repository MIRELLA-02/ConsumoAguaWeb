function adicionarAgua() {

    let data = document.querySelector("#data").value;
    let quantidade = document.querySelector("#quantidade").value;
    let peso = document.querySelector("#peso").value;

    let agua = {
        "data": data,
        "quantidade_em_ml": quantidade,
        "peso_atual_kg": peso
    };

    let aguas = localStorage.getItem("aguas");

    if(aguas == null) {
        aguas = [];
    }else {
        aguas = JSON.parse(aguas);
    }

    aguas.push(agua);

    localStorage.setItem("aguas", JSON.stringify(aguas));

    listarAgua();

    document.querySelector("#formAgua").reset();
}


function listarAgua() {

    let aguas = localStorage.getItem("aguas");

    let lista = document.querySelector("#listaAgua");

    lista.innerHTML = "";

    if(aguas == null) {

        document.querySelector("#totalAgua").innerHTML = "0 ml";
        document.querySelector("#metaAgua").innerHTML = "0 ml";
        document.querySelector("#porcentagem").innerHTML = "0%";

        lista.innerHTML = "<p class='vazio'>Nenhum consumo registrado.</p>";

        return;
    }

    aguas = JSON.parse(aguas);

    let totalAgua = 0;
    let peso = 0;

    aguas.forEach((agua, indice) => {

        totalAgua = totalAgua + Number(agua.quantidade_em_ml);

        peso = Number(agua.peso_atual_kg);

        let meta = peso * 35;

        let porcentagem = (agua.quantidade_em_ml / meta) * 100;

        let div = document.createElement("div");

        div.className = "registro";

        div.innerHTML =
            "<h3>" + agua.data + "</h3>" +
            "<p><strong>Quantidade:</strong> " + agua.quantidade_em_ml + " ml</p>" +
            "<p><strong>Peso:</strong> " + agua.peso_atual_kg + " kg</p>" +
            "<p><strong>Meta diária:</strong> " + meta.toFixed(0) + " ml</p>" +
            "<p><strong>Meta atingida neste registro:</strong> " + porcentagem.toFixed(2) + "%</p>";

        div.appendChild(removerAgua(indice));

        lista.appendChild(div);
    });

    let metaDiaria = peso * 35;

    let porcentagemTotal = (totalAgua / metaDiaria) * 100;

    document.querySelector("#totalAgua").innerHTML = totalAgua.toFixed(0) + " ml";

    document.querySelector("#metaAgua").innerHTML = metaDiaria.toFixed(0) + " ml";

    document.querySelector("#porcentagem").innerHTML = porcentagemTotal.toFixed(2) + "%";
}


function removerAgua(indice) {

    let aguas = localStorage.getItem("aguas");

    aguas = JSON.parse(aguas);

    let btExcluir = document.createElement("button");

    btExcluir.innerHTML = "Excluir";

    btExcluir.addEventListener("click", () => {

        aguas.splice(indice, 1);

        localStorage.setItem("aguas", JSON.stringify(aguas));

        listarAgua();
    });

    return btExcluir;
}


listarAgua();