async function carregarDados() {

    const response = await fetch("http://localhost:5000/consulta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            data_inicial: "03/03/2026",
            hora_inicial: "00:00:00",
            data_final: "03/03/2026",
            hora_final: "23:59:59"
        })
    });

    const dados = await response.json();

    // 🔹 Converter duração HH:MM:SS para segundos
    function duracaoParaSegundos(hhmmss) {
        if (!hhmmss) return 0;
        const partes = hhmmss.split(":");
        if (partes.length !== 3) return 0;
        const [h, m, s] = partes.map(Number);
        return h * 3600 + m * 60 + s;
    }

    const labels = dados.map(item => item.data);
    const valores = dados.map(item => duracaoParaSegundos(item.duracao));

    criarGrafico(labels, valores);
}

function criarGrafico(labels, valores) {

    const ctx = document.getElementById("graficoDuracao");

    new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Duração da chamada (segundos)",
                data: valores,
                borderWidth: 2,
                tension: 0.2
            }]
        },
        options: {
            responsive: true,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: "Data/Hora"
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: "Duração (segundos)"
                    }
                }
            }
        }
    });
}

carregarDados();