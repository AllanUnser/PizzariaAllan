const depoimentos = [
    {
        imagem: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
        texto: "Entrega super rápida, recomendo demais! A pizza de calabresa é a melhor que já comi.",
        autor: "João Silva"
    },
    {
        imagem: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
        texto: "Sabor incrível e ingredientes frescos. Viramos clientes fiéis aqui em casa!",
        autor: "Maria Oliveira"
    },
    {
        imagem: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
        texto: "O atendimento é excelente e a entrega sempre chega antes do previsto. A pizza vegetariana é fantástica.",
        autor: "Carlos Souza"
    }
];

// 2. Selecionar os elementos do HTML
const imgElemento = document.getElementById('depoimento-img');
const textoElemento = document.getElementById('depoimento-texto');
const autorElemento = document.getElementById('depoimento-autor');
const btnAnterior = document.getElementById('btn-anterior');
const btnProximo = document.getElementById('btn-proximo');

// 3. Lógica do carrossel
let indiceAtual = 0;

function mostrarDepoimento() {
    const depoimentoAtual = depoimentos[indiceAtual];
    imgElemento.src = depoimentoAtual.imagem;
    textoElemento.innerText = `"${depoimentoAtual.texto}"`;
    autorElemento.innerText = `- ${depoimentoAtual.autor}`;
}

// 4. Adicionar os eventos de clique
btnProximo.addEventListener('click', () => {
    indiceAtual++;
    if (indiceAtual >= depoimentos.length) {
        indiceAtual = 0; // Volta para o primeiro
    }
    mostrarDepoimento();
});

btnAnterior.addEventListener('click', () => {
    indiceAtual--;
    if (indiceAtual < 0) {
        indiceAtual = depoimentos.length - 1; // Vai para o último
    }
    mostrarDepoimento();
});

// 5. Mostrar o primeiro depoimento ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    mostrarDepoimento();
});

const formPedido = document.getElementById('form-pedido');

formPedido.addEventListener('submit', function(event) {
    // 1. Impede o envio padrão do formulário
    event.preventDefault();

    // 2. Seleciona os campos
    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const endereco = document.getElementById('endereco').value.trim();
    const sabor = document.getElementById('sabor').value;
    const pagamento = document.querySelector('input[name="pagamento"]:checked');

    // 3. Validações
    if (nome === '' || telefone === '' || endereco === '') {
        alert("Por favor, preencha todos os campos obrigatórios (Nome, Telefone, Endereço).");
        return;
    }

    // Validação simples de telefone (pelo menos 10 dígitos numéricos)
    if (!/^\d{10,11}$/.test(telefone.replace(/\D/g, ''))) {
        alert("Por favor, insira um número de telefone válido (com DDD, apenas números).");
        return;
    }

    if (sabor === '') {
        alert("Por favor, escolha um sabor para a sua pizza.");
        return;
    }

    if (!pagamento) {
        alert("Por favor, selecione uma forma de pagamento.");
        return;
    }

    // 4. Se tudo estiver correto, envia o formulário
    console.log("Formulário válido! Enviando...");
    // this.submit(); // Descomente esta linha para enviar de verdade
    window.location.href = this.action; // Redireciona para a página de obrigado
});