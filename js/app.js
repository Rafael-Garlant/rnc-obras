import {
    carregarDashboard,
    aplicarFiltros,
    salvarFormulario
} from "./pages/dashboard.js";
document
    .getElementById("btn-cadastrar")
    .addEventListener(
        "click",
        salvarFormulario
    );

document.addEventListener(
    "DOMContentLoaded",
    () => {

        carregarDashboard();

        document
            .getElementById("busca")
            ?.addEventListener(
                "input",
                aplicarFiltros
            );

        document
            .getElementById("filtro-status")
            ?.addEventListener(
                "change",
                aplicarFiltros
            );

        document
            .querySelector("form")
            ?.addEventListener(
                "submit",
                e => {

                    e.preventDefault();

                    salvarFormulario();
                }
            );
    }
);