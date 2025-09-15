// Arrays para armazenar os dados
let amigos = [];
let jaForamSorteados = [];

// Função para adicionar amigo
function adicionarAmigo() {
    const nomeInput = document.getElementById('amigo');
    const nome = nomeInput.value.trim();
    
    // Validação de entrada
    if (nome === '') {
        alert('Por favor, digite um nome válido!');
        nomeInput.focus();
        return;
    }
    
    // Verifica se o nome já existe na lista
    if (amigos.includes(nome)) {
        alert('Este nome já foi adicionado!');
        nomeInput.value = '';
        nomeInput.focus();
        return;
    }
    
    // Adiciona à lista e atualiza a tela
    amigos.push(nome);
    atualizarListaAmigos();
    limparResultado();
    nomeInput.value = '';
    nomeInput.focus();
}

// Função para exibir a lista de amigos
function atualizarListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    
    amigos.forEach(amigo => {
        lista.innerHTML += `<li>${amigo}</li>`;
    });
}

// Função para sortear amigo
function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    
    // Verifica se há amigos na lista
    if (amigos.length === 0) {
        alert('Adicione pelo menos um amigo para sortear!');
        document.getElementById('amigo').focus();
        return;
    }
    
    // Verifica se todos já foram sorteados
    if (jaForamSorteados.length === amigos.length) {
        resultado.innerHTML = '<li>🎉 Todos os amigos já foram sorteados!</li>';
        setTimeout(() => {
            if (confirm('Deseja reiniciar o jogo?')) {
                reiniciarJogo();
            }
        }, 1000);
        return;
    }
    
    // Sorteia um amigo que ainda não foi escolhido
    let amigoSorteado;
    do {
        const indiceAleatorio = Math.floor(Math.random() * amigos.length);
        amigoSorteado = amigos[indiceAleatorio];
    } while (jaForamSorteados.includes(amigoSorteado));
    
    // Adiciona à lista de sorteados e exibe resultado
    jaForamSorteados.push(amigoSorteado);
    resultado.innerHTML = `<li>🎁 O amigo secreto sorteado é: <strong>${amigoSorteado}</strong></li>`;
}

// Função para limpar o resultado
function limparResultado() {
    document.getElementById('resultado').innerHTML = '';
}

// Função para reiniciar o jogo
function reiniciarJogo() {
    amigos = [];
    jaForamSorteados = [];
    document.getElementById('listaAmigos').innerHTML = '';
    document.getElementById('resultado').innerHTML = '';
    document.getElementById('amigo').focus();
}

// Adiciona funcionalidade de pressionar Enter para adicionar amigo
document.getElementById('amigo').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        adicionarAmigo();
    }
});

// Foca no input quando a página carrega
window.addEventListener('load', function() {
    document.getElementById('amigo').focus();
});