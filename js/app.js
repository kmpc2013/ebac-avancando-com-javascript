import { ClienteService } from "./classes.js";
import {
    buscarClientePorId,
    calcularTotalClientes,
    limparFormulario,
    validarCliente
} from "./utils.js";

const API_URL = "https://crudcrud.com/api/07fecd5672404713aa5f3004b92a526f/clientes";

const clienteService = new ClienteService(API_URL);

const formulario = document.getElementById("endereco-form");
const listaClientes = document.getElementById("clientes");
const mensagem = document.getElementById("mensagem");

let clientes = [];

function exibirMensagem(texto) {
    mensagem.textContent = texto;
}

function criarItemCliente(cliente) {
    const item = document.createElement("li");
    const botaoRemover = document.createElement("button");

    item.classList.add("cliente-item");
    item.textContent = `${cliente.nomeCompleto} (${cliente.email})`;

    botaoRemover.classList.add("delete-button");
    botaoRemover.type = "button";
    botaoRemover.textContent = "X";
    botaoRemover.dataset.id = cliente.id;

    item.appendChild(botaoRemover);

    return item;
}

function renderizarClientes() {
    listaClientes.innerHTML = "";

    const itens = clientes.map(cliente => criarItemCliente(cliente));

    itens.forEach(item => listaClientes.appendChild(item));

    const total = calcularTotalClientes(clientes);
    exibirMensagem(`Total de clientes cadastrados: ${total}`);
}

async function carregarClientes() {
    try {
        clientes = await clienteService.listar();
        renderizarClientes();
    } catch (erro) {
        console.error("Erro:", erro);
        exibirMensagem("Erro ao carregar clientes. Verifique se a API do CrudCrud ainda esta ativa.");
    }
}

async function cadastrarCliente(event) {
    event.preventDefault();

    const novoCliente = {
        nome: document.getElementById("nome").value,
        sobrenome: document.getElementById("sobrenome").value,
        email: document.getElementById("email").value
    };

    if (!validarCliente(novoCliente)) {
        exibirMensagem("Preencha nome, sobrenome e e-mail antes de salvar.");
        return;
    }

    try {
        const clienteCriado = await clienteService.cadastrar(novoCliente);

        clientes.push(clienteCriado);
        limparFormulario(formulario);
        renderizarClientes();
        exibirMensagem("Cliente cadastrado com sucesso.");
    } catch (erro) {
        console.error("Erro:", erro);
        exibirMensagem("Erro ao cadastrar cliente. Tente novamente.");
    }
}

async function removerCliente(id) {
    const clienteEncontrado = buscarClientePorId(clientes, id);

    if (!clienteEncontrado) {
        exibirMensagem("Cliente nao encontrado na lista.");
        return;
    }

    try {
        await clienteService.remover(id);

        clientes = clientes.filter(cliente => cliente.id !== id);
        renderizarClientes();
        exibirMensagem("Cliente removido com sucesso.");
    } catch (erro) {
        console.error("Erro:", erro);
        exibirMensagem("Erro ao remover cliente. Tente novamente.");
    }
}

formulario.addEventListener("submit", cadastrarCliente);

listaClientes.addEventListener("click", event => {
    if (event.target.classList.contains("delete-button")) {
        removerCliente(event.target.dataset.id);
    }
});

carregarClientes();
