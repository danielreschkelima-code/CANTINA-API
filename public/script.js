const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');
const total = document.getElementById('total');
const mensagem = document.getElementById('mensagem');

async function carregarLanches() {
    lista.innerHTML = '<li>Carregando...</li>';
    try {
        const resposta = await fetch('/api/lanches');
        const lanches = await resposta.json();

        let html = '';
        for (const lanche of lanches) {
            html += `<li>${lanche.nome} (${lanche.categoria}) - R$ ${lanche.preco.toFixed(2)}</li>`;
        }
        lista.innerHTML = html;

        total.innerHTML = `Quantidade de lanches: <strong>${lanches.length}</strong>`; 
    } catch (erro) {
        lista.innerHTML = '<li>Erro ao carregar os lanches...</li>';
        total.innerHTML = '';
    }
}

formulario.addEventListener('submit', async(evento) =>{
    evento.preventDefault();
    mensagem.innerHTML = '';
    const nome = document.getElementById('nome').value;
    const categoria = document.getElementById('categoria').value;
    const preco = document.getElementById('preco').value;

    try {
        const resposta = await fetch('/api/lanches', {
            method: 'POST',
            headers: {'Content-Type':'application/json' },
            body: JSON.stringify({nome, categoria, preco})
        });

        if(!resposta.ok) {
            const dados = await resposta.json();
            mensagem.innerHTML = dados.erro;
            return;
        }

        formulario.reset();
        carregarLanches();

    } catch (erro) {
        mensagem.innerHTML = "Não foi possivel falar com o servidor";
        console.log(erro);

    }
});

carregarLanches();