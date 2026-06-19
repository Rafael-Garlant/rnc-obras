export function atualizarKPIs(dados) {

    const total = dados.length;

    const pendentes =
        dados.filter(
            item => item.status === "Pendente"
        ).length;

    const resolvidos =
        dados.filter(
            item => item.status === "Resolvido"
        ).length;

    document.getElementById("total-rnc")
        .innerText = total;

    document.getElementById("total-pendentes")
        .innerText = pendentes;

    document.getElementById("total-resolvidos")
        .innerText = resolvidos;
}