export const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 2500,
    timerProgressBar: true
});

export function sucesso(titulo, texto) {
    Swal.fire({
        icon: "success",
        title: titulo,
        text: texto,
        timer: 2000,
        showConfirmButton: false
    });
}

export function erro(texto) {
    Swal.fire({
        icon: "error",
        title: "Erro",
        text: texto
    });
}

export function aviso(texto) {
    Swal.fire({
        icon: "warning",
        title: "Atenção",
        text: texto
    });
}

export async function confirmarExclusao() {

    return await Swal.fire({
        title: "Excluir RNC?",
        text: "Esta ação não poderá ser desfeita.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sim, excluir",
        cancelButtonText: "Cancelar"
    });
}