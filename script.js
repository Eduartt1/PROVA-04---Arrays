let listaCompras = []

while (true) {
    let opcoes = prompt(
        "Digite a opção desejada:\n1 - Adicionar \n2 - Remover\n3 - Exibir\n4 - Atualizar\n5 - Sair"
    )

    if (opcoes === "5") {
        alert("Programa encerrado!!!!")
        break
    }

    if (opcoes === "1") {
        let item = prompt("Digite o item:")
        listaCompras.push(item)
    }

    else if (opcoes === "2") {
        let indice = prompt("Digite o indice do item que deseja remover:")
        listaCompras.splice(indice, 1)
    }

    else if (opcoes === "3") {
        let texto = "Lista de compras:\n"
        let i = 0
        for (let item of listaCompras) {
        texto += i + " - " + item + "\n"
        i++
    }
        alert(texto)
    }

    else if (opcoes === "4") {
        let indice = prompt("Digite indice do item que deseja atualizar:")
        let novo = prompt("Digite o novo valor:")
        listaCompras[indice] = novo
    }

    else {
        alert("Opção inválida!")
    }

}

