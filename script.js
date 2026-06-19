const SUPABASE_URL =
"https://hhsyecxmoezghebubgjq.supabase.co";

const SUPABASE_KEY =
"sb_publishable_sr0BFRBTo_ReZ6hjPCmY3g_YuajUoF6";

const supabaseClient =
supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log(SUPABASE_URL);
console.log(SUPABASE_KEY);

async function carregarRNCs(){

    const { data, error } =
    await supabaseClient
        .from('rnc')
        .select('*')
        .order('id', { ascending:false });

    if(error){
        console.error(error);
        return;
    }

    const lista =
    document.getElementById("lista-rnc");

    lista.innerHTML = "";

    data.forEach(item => {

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
            </div>
        `;
    });

}

async function cadastrarRNC(){

    const local =
    document.getElementById("local").value.trim();

    const descricao =
    document.getElementById("descricao").value.trim();

    const status =
    document.getElementById("status").value;

    // ==========================
    // VALIDAÇÕES
    // ==========================

    if(local === ""){
        alert("Informe o local da ocorrência.");
        return;
    }

    if(descricao === ""){
        alert("Informe a descrição do problema.");
        return;
    }

    if(local.length < 3){
        alert("O local deve possuir pelo menos 3 caracteres.");
        return;
    }

    if(descricao.length < 5){
        alert("A descrição deve possuir pelo menos 5 caracteres.");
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

    if(erroBusca){
        alert("Erro ao verificar registros existentes.");
        return;
    }

    if(existentes.length > 0){
        alert("Esta não conformidade já foi cadastrada.");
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

    if(error){
        alert(error.message);
        return;
    }

    alert("Não conformidade cadastrada com sucesso!");

    document.getElementById("local").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("status").value = "Pendente";

    carregarRNCs();
}

carregarRNCs();