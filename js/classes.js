export class Cliente {
    constructor({ _id, nome, sobrenome, email }) {
        this.id = _id;
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.email = email;
    }

    get nomeCompleto() {
        return `${this.nome} ${this.sobrenome}`;
    }
}

export class ClienteService {
    constructor(apiUrl) {
        this.apiUrl = apiUrl;
    }

    async listar() {
        const resposta = await fetch(this.apiUrl);

        if (!resposta.ok) {
            throw new Error("Erro ao listar clientes");
        }

        const clientes = await resposta.json();

        return clientes.map(cliente => new Cliente(cliente));
    }

    async cadastrar(cliente) {
        const resposta = await fetch(this.apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(cliente)
        });

        if (!resposta.ok) {
            throw new Error("Erro ao cadastrar cliente");
        }

        const clienteCriado = await resposta.json();

        return new Cliente(clienteCriado);
    }

    async remover(id) {
        const resposta = await fetch(`${this.apiUrl}/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error("Erro ao remover cliente");
        }
    }
}
