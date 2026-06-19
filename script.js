const Toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 2500,
    timerProgressBar: true
});

const SUPABASE_URL =
    "https://hhsyecxmoezghebubgjq.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_sr0BFRBTo_ReZ6hjPCmY3g_YuajUoF6";

const supabaseClient =
    supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );


async function carregarRNCs() {

    const busca =
        document
            .getElementById("busca")
            ?.value
            .toLowerCase() || "";

    const filtroStatus =
        document
            .getElementById("filtro-status")
            ?.value || "Todos";

    const { data, error } =
        await supabaseClient
            .from('rnc')
            .select('*')
            .order('id', { ascending: false });

    let dadosFiltrados = data;

    if (busca) {
        dadosFiltrados =
            dadosFiltrados.filter(item =>
                item.local
                    .toLowerCase()
                    .includes(busca)
            );
    }

    if (filtroStatus !== "Todos") {
        dadosFiltrados =
            dadosFiltrados.filter(item =>
                item.status === filtroStatus
            );
    }

    if (error) {
        console.error(error);
        return;
    }

    const lista =
        document.getElementById("lista-rnc");

    lista.innerHTML = "";

    dadosFiltrados.forEach(item => {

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
                ?
                `<button
                    class="btn-resolver"
                    onclick="resolverRNC(${item.id})">
                    Resolver
                </button>`
                :
                ''
            }

            <button
                class="btn-excluir"
                onclick="excluirRNC(${item.id})">
                Excluir
            </button>

        </div>

    </div>
`;
    });

    const total = data.length;

    const pendentes =
        data.filter(
            item => item.status === "Pendente"
        ).length;

    const resolvidos =
        data.filter(
            item => item.status === "Resolvido"
        ).length;

    document.getElementById("total-rnc")
        .innerText = total;

    document.getElementById("total-pendentes")
        .innerText = pendentes;

    document.getElementById("total-resolvidos")
        .innerText = resolvidos;

    if (error) {
        console.error(error);
        return;
    }

}

async function cadastrarRNC() {

    const local =
        document.getElementById("local").value.trim();

    const descricao =
        document.getElementById("descricao").value.trim();

    const status =
        document.getElementById("status").value;

    // ==========================
    // VALIDAÇÕES
    // ==========================

    if (local === "") {
        Swal.fire({
            icon: 'warning',
            title: 'Campo obrigatório',
            text: 'Informe o local da ocorrência.'
        });
        return;
    }

    if (descricao === "") {
        Swal.fire({
            icon: 'warning',
            title: 'Campo obrigatório',
            text: 'Informe a descrição do problema.'
        });
        return;
    }

    if (local.length < 3) {
        Swal.fire({
            icon: 'warning',
            title: 'Quantidade insuficiente',
            text: 'O local deve possuir pelo menos 3 caracteres..'
        });
        return;
    }

    if (descricao.length < 5) {
        Swal.fire({
            icon: 'warning',
            title: 'Quantidade insuficiente',
            text: 'A descrição deve possuir pelo menos 5 caracteres.'
        });
        return;
    }

    // ==========================
    // VERIFICA DUPLICIDADE
    // ==========================

    const { data: existentes, error: erroBusca } =
        await supabaseClient
            .from('rnc')
            .select('*')
            .eq('local', local)
            .eq('descricao', descricao);

    if (erroBusca) {
        alert("Erro ao verificar registros existentes.");
        Swal.fire({
            icon: 'warning',
            title: 'Erro',
            text: 'Erro ao verificar registros existentes.'
        });
        return;
    }

    if (existentes.length > 0) {
        Swal.fire({
    icon: 'info',
    title: 'Registro duplicado',
    text: 'Esta não conformidade já foi cadastrada.'
});
        return;
    }

    // ==========================
    // INSERT
    // ==========================

    const { error } =
        await supabaseClient
            .from('rnc')
            .insert([
                {
                    local,
                    descricao,
                    status
                }
            ]);

    if (error) {
        alert(error.message);
        return;
    }

    Swal.fire({
        icon: 'success',
        title: 'Sucesso!',
        text: 'Não conformidade cadastrada com sucesso.',
        timer: 2000,
        showConfirmButton: false
    });

    document.getElementById("local").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("status").value = "Pendente";

    carregarRNCs();
}

async function resolverRNC(id) {

    const { error } =
        await supabaseClient
            .from('rnc')
            .update({
                status: 'Resolvido'
            })
            .eq('id', id);

    if (error) {
        Swal.fire({
    icon: 'success',
    title: 'Problema resolvido',
    text: 'Status atualizado com sucesso.',
    timer: 1800,
    showConfirmButton: false
});
        return;
    }

    carregarRNCs();
}

async function excluirRNC(id){

    const resultado = await Swal.fire({
        title: 'Excluir RNC?',
        text: 'Esta ação não poderá ser desfeita.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sim, excluir',
        cancelButtonText: 'Cancelar'
    });

    if(!resultado.isConfirmed){
        return;
    }

    const { error } =
    await supabaseClient
        .from('rnc')
        .delete()
        .eq('id', id);

    if(error){

        Swal.fire({
            icon: 'error',
            title: 'Erro',
            text: error.message
        });

        return;
    }

    Swal.fire({
        icon: 'success',
        title: 'Excluído!',
        text: 'Registro removido com sucesso.',
        timer: 1800,
        showConfirmButton: false
    });

    carregarRNCs();
}

carregarRNCs();