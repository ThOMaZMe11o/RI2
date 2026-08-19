function TelefoneCelular(ddd, numero) {
    this.ddd = ddd
    this.numero = numero

    this.getDdd = function () {
        return this.ddd
    }
    this.setDdd = function (ddd) {
        this.ddd = ddd
    }
    this.getDddMaiusculo = function () {
        return this.ddd.toString().toUpperCase()
    }
    this.getDddMinusculo = function () {
        return this.ddd.toString().toLowerCase()
    }

    this.getNumero = function () {
        return this.numero
    }
    this.setNumero = function (numero) {
        this.numero = numero
    }
    this.getNumeroMaiusculo = function () {
        return this.numero.toString().toUpperCase()
    }
    this.getNumeroMinusculo = function () {
        return this.numero.toString().toLowerCase()
    }
}

function Endereco(estado, cidade, rua, numero) {
    this.estado = estado
    this.cidade = cidade
    this.rua = rua
    this.numero = numero

    this.getEstado = function () {
        return this.estado
    }
    this.setEstado = function (estado) {
        this.estado = estado
    }
    this.getEstadoMaiusculo = function () {
        return this.estado.toUpperCase()
    }
    this.getEstadoMinusculo = function () {
        return this.estado.toLowerCase()
    }

    this.getCidade = function () {
        return this.cidade
    }
    this.setCidade = function (cidade) {
        this.cidade = cidade
    }
    this.getCidadeMaiusculo = function () {
        return this.cidade.toUpperCase()
    }
    this.getCidadeMinusculo = function () {
        return this.cidade.toLowerCase()
    }

    this.getRua = function () {
        return this.rua
    }
    this.setRua = function (rua) {
        this.rua = rua
    }
    this.getRuaMaiusculo = function () {
        return this.rua.toUpperCase()
    }
    this.getRuaMinusculo = function () {
        return this.rua.toLowerCase()
    }

    this.getNumero = function () {
        return this.numero
    }
    this.setNumero = function (numero) {
        this.numero = numero
    }
    this.getNumeroMaiusculo = function () {
        return this.numero.toString().toUpperCase()
    }
    this.getNumeroMinusculo = function () {
        return this.numero.toString().toLowerCase()
    }
}

function Cliente(nome, telefoneCelular, email, endereco) {
    this.nome = nome
    this.telefoneCelular = telefoneCelular
    this.email = email
    this.endereco = endereco

    this.getNome = function () {
        return this.nome
    }
    this.setNome = function (nome) {
        this.nome = nome
    }
    this.getNomeMaiusculo = function () {
        return this.nome.toUpperCase()
    }
    this.getNomeMinusculo = function () {
        return this.nome.toLowerCase()
    }

    this.getTelefoneCelular = function () {
        return this.telefoneCelular
    }
    this.setTelefoneCelular = function (telefoneCelular) {
        this.telefoneCelular = telefoneCelular
    }

    this.getEmail = function () {
        return this.email
    }
    this.setEmail = function (email) {
        this.email = email
    }
    this.getEmailMaiusculo = function () {
        return this.email.toUpperCase()
    }
    this.getEmailMinusculo = function () {
        return this.email.toLowerCase()
    }

    this.getEndereco = function () {
        return this.endereco
    }
    this.setEndereco = function (endereco) {
        this.endereco = endereco
    }

    Object.defineProperty(this, "descricao", {
        get: function () {
            return "----------------\n"
                + "Informações do Cliente:\n"
                + this.nome + "\n"
                + "----------------\n"
                + "----------------\n"
                + "Telefone:\n"
                + "DDD: " + this.telefoneCelular.getDdd() + "\n"
                + "Número: " + this.telefoneCelular.getNumero() + "\n"
                + "----------------\n"
                + "Endereço:\n"
                + "Rua: " + this.endereco.getRua() + "\n"
                + "Número: " + this.endereco.getNumero() + "\n"
                + "Cidade: " + this.endereco.getCidade() + "\n"
                + "Estado: " + this.endereco.getEstado() + "\n"
                + "----------------"
        }
    })
}

function ordenarClientesPorNome(clientes) {
    const clientesOrdenados = clientes.slice()

    for (let i = 0; i < clientesOrdenados.length - 1; i++) {
        for (let j = 0; j < clientesOrdenados.length - 1 - i; j++) {
            if (clientesOrdenados[j].getNome() > clientesOrdenados[j + 1].getNome()) {
                const aux = clientesOrdenados[j]
                clientesOrdenados[j] = clientesOrdenados[j + 1]
                clientesOrdenados[j + 1] = aux
            }
        }
    }

    return clientesOrdenados
}

let telefone = new TelefoneCelular('11', '987654321')
let endereco = new Endereco('SP', 'São Paulo', 'Rua Augusta', '1200')
let cliente = new Cliente('Thomaz Feitosa', telefone, 'thomaz.feitosa@app.com', endereco)

console.log(cliente.descricao)

let telefone2 = new TelefoneCelular('21', '967123456')
let endereco2 = new Endereco('RJ', 'Rio de Janeiro', 'Rua Visconde de Pirajá', '330')
let cliente2 = new Cliente('Henrique Martins', telefone2, 'henrique.martins@app.com', endereco2)

let telefone3 = new TelefoneCelular('31', '998234567')
let endereco3 = new Endereco('MG', 'Belo Horizonte', 'Avenida Afonso Pena', '1500')
let cliente3 = new Cliente('Leonardo Ribeiro', telefone3, 'leonardo.ribeiro@app.com', endereco3)

const clientes = [cliente, cliente2, cliente3]

console.log(" ")
console.log("Lista de clientes sem ordenar:")
for (let i = 0; i < clientes.length; i++) {
    console.log(clientes[i].getNome())
}

const clientesOrdenados = ordenarClientesPorNome(clientes)

console.log(" ")
console.log("Lista de clientes ordenada por nome:")
for (let i = 0; i < clientesOrdenados.length; i++) {
    console.log(clientesOrdenados[i].getNome())
}
