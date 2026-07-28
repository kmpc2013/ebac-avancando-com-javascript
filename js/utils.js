export function validarCliente(cliente) {
    return cliente.nome.trim() !== "" &&
        cliente.sobrenome.trim() !== "" &&
        cliente.email.trim() !== "";
}

export function limparFormulario(formulario) {
    formulario.reset();
}

export function calcularTotalClientes(clientes) {
    return clientes.reduce(total => total + 1, 0);
}

export function buscarClientePorId(clientes, id) {
    return clientes.find(cliente => cliente.id === id);
}
