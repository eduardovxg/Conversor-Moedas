const BotaoConverter = document.querySelector("button");
const Moeda = document.querySelector("select");
const ValorConvertidoTexto = document.getElementById("ValorConvertidoText");
const CotacaoTempoReal = document.getElementById("CotaçãoTempoReal");
const CotaçãoDataAtualizada = document.getElementById("CotaçãoDataAtt")
const ValorInput = document.querySelector("input");
const prefixoR = document.getElementById("prefixoR");

let Cotacoes = {};
let DatasAtualizacoes = {};

ValorInput.addEventListener("input", () => {
    if (ValorInput.value) {
        prefixoR.textContent = "R$";
    } else {
        prefixoR.textContent = "";
    }
});

function formatarData(stringData) {
    const data = new Date(stringData);
    return data.toLocaleString("pt-BR")
}

async function BuscarCotacao() {
    const resposta = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL,ARS-BRL");
    const dados = await resposta.json();
    Cotacoes = {
        Dolar: dados.USDBRL.bid,
        Euro: dados.EURBRL.bid,
        Libras: dados.GBPBRL.bid,
        'Peso(Arg)': dados.ARSBRL.bid
    };
    DatasAtualizacoes = {
        Dolar: formatarData(dados.USDBRL.create_date),
        Euro: formatarData(dados.EURBRL.create_date),
        Libras: formatarData(dados.GBPBRL.create_date),
        'Peso(Arg)': formatarData(dados.ARSBRL.create_date),
    };
    console.log(`Cotaçoes Atualizadas:`, Cotacoes);
}

function Converter() {
    const moedaSelecionada = Moeda.value;
    const ValorDigitado = ValorInput.value;
    const ValorCotacao = Cotacoes[moedaSelecionada];

    if (!ValorCotacao) {
        alert("Selecione uma moeda válida!");
        return;
    }

    if (!ValorDigitado) {
        alert("Digite um valor em reais!");
        return;
    }

    const ValorConvertido = (ValorDigitado / ValorCotacao).toFixed(2);
    
    ValorConvertidoTexto.textContent = `Valor Convertido: ${ValorConvertido}`;
    CotacaoTempoReal.textContent = `Cotação atual: R$ ${ValorCotacao}`;
    CotaçãoDataAtualizada.textContent=`Data Atualização: (${DatasAtualizacoes[moedaSelecionada]})`
}

function LimparCampos() {
    ValorInput.value = "";
    Moeda.value = "";
    ValorConvertidoTexto.textContent = "Valor Convertido:";
    CotacaoTempoReal.textContent = "Cotação atual:";
    CotaçãoDataAtualizada.textContent="Data Atualização:";
    console.log("Valores limpos");
}

BuscarCotacao();
setInterval(BuscarCotacao, 60000);