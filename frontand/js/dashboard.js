// ======================================
// DASHBOARD - ORGANIZAÇÃO ESCOLAR
// ======================================


// ELEMENTOS PRINCIPAIS

const sidebar = document.getElementById("sidebar");

const menuToggle = document.getElementById("menuToggle");

const btnRelatorio = document.getElementById("btnRelatorio");

const menuItems = document.querySelectorAll(".menu-item");


// ======================================
// ABRIR E FECHAR MENU
// ======================================

menuToggle.addEventListener("click", function () {

    sidebar.classList.toggle("open");

});


// Fechar menu ao selecionar uma opção

menuItems.forEach(function (item) {

    item.addEventListener("click", function () {

        menuItems.forEach(function (menu) {
            menu.classList.remove("active");
        });

        item.classList.add("active");

        sidebar.classList.remove("open");

    });

});


// ======================================
// DADOS DO DASHBOARD
// ======================================

const dadosEscolares = {

    totalAtividades: 24,

    concluidas: 16,

    pendentes: 8,

    estudantes: 120

};


// ======================================
// ATUALIZAR INDICADORES
// ======================================

function atualizarDashboard() {

    document.getElementById("totalAtividades").textContent =
        dadosEscolares.totalAtividades;

    document.getElementById("atividadesConcluidas").textContent =
        dadosEscolares.concluidas;

    document.getElementById("atividadesPendentes").textContent =
        dadosEscolares.pendentes;

    document.getElementById("totalEstudantes").textContent =
        dadosEscolares.estudantes;


    // Calcular percentual de conclusão

    const percentual = dadosEscolares.totalAtividades > 0
        ? Math.round(
            (dadosEscolares.concluidas /
            dadosEscolares.totalAtividades) * 100
        )
        : 0;

    document.getElementById("percentual").textContent =
        percentual + "%";


    // Atualizar gráfico circular

    document.querySelector(".circle").style.background =
        `conic-gradient(
            #079cf5 0% ${percentual}%,
            #e8edf5 ${percentual}% 100%
        )`;

}


// ======================================
// BOTÃO RELATÓRIO
// ======================================

btnRelatorio.addEventListener("click", function () {

    const percentual = dadosEscolares.totalAtividades > 0
        ? Math.round(
            (dadosEscolares.concluidas /
            dadosEscolares.totalAtividades) * 100
        )
        : 0;

    alert(
        "RELATÓRIO ESCOLAR\n\n" +

        "Total de atividades: " +
        dadosEscolares.totalAtividades + "\n\n" +

        "Atividades concluídas: " +
        dadosEscolares.concluidas + "\n\n" +

        "Atividades pendentes: " +
        dadosEscolares.pendentes + "\n\n" +

        "Total de estudantes: " +
        dadosEscolares.estudantes + "\n\n" +

        "Progresso geral: " + percentual + "%"
    );

});


// ======================================
// INICIALIZAÇÃO
// ======================================

atualizarDashboard();

console.log("Dashboard carregado com sucesso!");