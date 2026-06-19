import {
    listarRNCs,
    cadastrarRNC,
    verificarDuplicidade,
    resolverRNC,
    excluirRNC
} from "../services/rncService.js";

import {
    sucesso,
    erro,
    confirmarExclusao
} from "../ui/alerts.js";

import { renderCards } from "../ui/cards.js";
import { atualizarKPIs } from "../ui/kpis.js";

let dadosOriginais = [];

export async function carregarDashboard() {

    try {

        dadosOriginais =
            await listarRNCs();

        aplicarFiltros();

    } catch (e) {
        erro(e.message);
    }
}

export function aplicarFiltros() {

    const busca =
        document
            .getElementById("busca")
            ?.value
            .toLowerCase() || "";

    const filtroStatus =
        document
            .getElementById("filtro-status")
            ?.value || "Todos";

    let dados = [...dadosOriginais];

    if (busca) {
        dados = dados.filter(item =>
            item.local
                .toLowerCase()
                .includes(busca)
        );
    }

    if (filtroStatus !== "Todos") {
        dados = dados.filter(item =>
            item.status === filtroStatus
        );
    }

    renderCards(
        document.getElementById("lista-rnc"),
        dados
    );

    atualizarKPIs(dadosOriginais);

    configurarEventosCards();
}

async function configurarEventosCards() {

    document
        .querySelectorAll(".btn-resolver")
        .forEach(btn => {

            btn.onclick = async () => {

                const id = btn.dataset.id;

                await resolverRNC(id);

                sucesso(
                    "Problema resolvido",
                    "Status atualizado com sucesso."
                );

                carregarDashboard();
            };
        });

    document
        .querySelectorAll(".btn-excluir")
        .forEach(btn => {

            btn.onclick = async () => {

                const id = btn.dataset.id;

                const confirmacao =
                    await confirmarExclusao();

                if (!confirmacao.isConfirmed)
                    return;

                await excluirRNC(id);

                sucesso(
                    "Excluído!",
                    "Registro removido com sucesso."
                );

                carregarDashboard();
            };
        });
}

export async function salvarFormulario() {

    const local =
        document.getElementById("local")
            .value.trim();

    const descricao =
        document.getElementById("descricao")
            .value.trim();

    const status =
        document.getElementById("status")
            .value;

    if (!local)
        return erro(
            "Informe o local da ocorrência."
        );

    if (!descricao)
        return erro(
            "Informe a descrição do problema."
        );

    if (local.length < 3)
        return erro(
            "O local deve possuir pelo menos 3 caracteres."
        );

    if (descricao.length < 5)
        return erro(
            "A descrição deve possuir pelo menos 5 caracteres."
        );

    const existente =
        await verificarDuplicidade(
            local,
            descricao
        );

    if (existente.length) {

        Swal.fire({
            icon: "info",
            title: "Registro duplicado",
            text:
                "Esta não conformidade já foi cadastrada."
        });

        return;
    }

    await cadastrarRNC({
        local,
        descricao,
        status
    });

    sucesso(
        "Sucesso!",
        "Não conformidade cadastrada com sucesso."
    );

    document.getElementById("local").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("status").value = "Pendente";

    carregarDashboard();
}