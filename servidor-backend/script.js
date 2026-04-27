const API_URL = 'http://localhost:3000/produtos';

// Função para buscar dados do servidor e mostrar na tela (Read)
async function listarProdutos() {
    try {
        const response = await fetch(API_URL);
        const produtos = await response.json();
        const lista = document.getElementById('listaProdutos');
        lista.innerHTML = ''; 

        produtos.forEach(p => {
            lista.innerHTML += `
                <li>
                    ${p.nome} - R$ ${p.preco}
                    <button class="btn-delete" onclick="deletarProduto(${p.id})">Excluir</button>
                </li>
            `;
        });
    } catch (error) {
        console.error("Erro ao conectar com o servidor:", error);
    }
}

// Função para enviar dados para o servidor (Create)
async function adicionarProduto() {
    const nome = document.getElementById('nome').value;
    const preco = document.getElementById('preco').value;

    if (!nome || !preco) {
        alert("Preencha todos os campos!");
        return;
    }

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, preco: Number(preco) })
    });

    document.getElementById('nome').value = '';
    document.getElementById('preco').value = '';
    listarProdutos(); 
}

// Função para remover dados (Delete)
async function deletarProduto(id) {
    await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
    listarProdutos();
}

// Garante que a lista carregue assim que a página abrir
window.onload = listarProdutos;