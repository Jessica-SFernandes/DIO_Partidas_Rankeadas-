function calcularRank(vitorias, derrotas) {

    let saldoVitorias = vitorias - derrotas;
    let nivel = "";

    if (saldoVitorias < 10) {
        nivel = "Ferro";
    } else if (saldoVitorias >= 11 && saldoVitorias <= 20) {
        nivel = "Bronze";
    } else if (saldoVitorias >= 21 && saldoVitorias <= 50) {
        nivel = "Prata";
    } else if (saldoVitorias >= 51 && saldoVitorias <= 80) {
        nivel = "Ouro";
    } else if (saldoVitorias >= 81 && saldoVitorias <= 90) {
        nivel = "Diamante";
    } else if (saldoVitorias >= 91 && saldoVitorias <= 100) {
        nivel = "Lendário";
    } else if (saldoVitorias >= 101) {
        nivel = "Imortal";
    } else {
        nivel = "Ferro (ou indefinido)"; 
    }

    return { saldoVitorias, nivel };
}


let jogadores = [
    [5, 2],     
    [30, 5],    
    [120, 10],  
    [95, 3]    
];

for (let i = 0; i < jogadores.length; i++) {
    let vitorias = jogadores[i][0];
    let derrotas = jogadores[i][1];

    let resultado = calcularRank(vitorias, derrotas);

    console.log(`O Herói tem de saldo de **${resultado.saldoVitorias}** está no nível de **${resultado.nivel}**`);
}