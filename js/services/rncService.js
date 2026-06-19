import { supabaseClient } from "../config/supabase.js";

export async function listarRNCs() {

    const { data, error } =
        await supabaseClient
            .from("rnc")
            .select("*")
            .order("id", { ascending: false });

    if (error) throw error;

    return data;
}

export async function cadastrarRNC(dados) {

    const { error } =
        await supabaseClient
            .from("rnc")
            .insert([dados]);

    if (error) throw error;
}

export async function verificarDuplicidade(local, descricao) {

    const { data, error } =
        await supabaseClient
            .from("rnc")
            .select("*")
            .eq("local", local)
            .eq("descricao", descricao);

    if (error) throw error;

    return data;
}

export async function resolverRNC(id) {

    const { error } =
        await supabaseClient
            .from("rnc")
            .update({
                status: "Resolvido"
            })
            .eq("id", id);

    if (error) throw error;
}

export async function excluirRNC(id) {

    const { error } =
        await supabaseClient
            .from("rnc")
            .delete()
            .eq("id", id);

    if (error) throw error;
}