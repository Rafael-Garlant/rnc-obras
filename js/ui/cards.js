export function renderCards(lista, dados) {

    lista.innerHTML = "";

    dados.forEach(item => {

        const classe =
            item.status === "Resolvido"
                ? "resolvido"
                : "pendente";

        lista.innerHTML += `
            <div class="card">

                <h3>${item.local}</h3>

                <p>${item.descricao}</p>

                <p class="status ${classe}">
                    ${item.status}
                </p>

                <div class="acoes">

                    ${item.status === "Pendente"
                        ? `
                        <button
                            class="btn-resolver"
                            data-id="${item.id}">
                            Resolver
                        </button>
                        `
                        : ""
                    }

                    <button
                        class="btn-excluir"
                        data-id="${item.id}">
                        Excluir
                    </button>

                </div>

            </div>
        `;
    });
}