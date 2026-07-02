// 1. Ação para o botão de CTA (Chamada para Ação)
// Selecionamos todos os botões que têm a classe 'btn-cta'
document.querySelectorAll('.btn-cta').forEach(button => {
    button.addEventListener('click', function() {
        // Ao clicar, se for o botão principal (Inscreva-se), podemos disparar um log ou uma função extra.
        // Como estamos usando âncoras (href="#contato"), ele já fará a rolagem suave pela página.
        if(this.classList.contains('btn-primary')) {
            console.log('O usuário interagiu com o botão principal de inscrição')
        }
    })
})

// 2. Consumo de API (ViaCep) de forma simples
const cepInput = document.getElementById('cep')
const ruaInput = document.getElementById('rua')
const bairroInput = document.getElementById('bairro')
const cidadeInput = document.getElementById('cidade')
const estadoInput = document.getElementById('estado')

// O evento 'blur' acontece quando o usuário sai do campo de CEP (tira o foco)
cepInput.addEventListener('blur', async () => {
    // Usamos regex para substituir qualquer coisa que não seja dígito por vazio (garante que teremos apenas números)
    const cepValor = cepInput.value.replace(/\D/g, '')

    // O CEP no Brasil tem 8 dígitos
    if (cepValor.length === 8) {
        try {
            // Utilizamos o fetch para fazer a requisição HTTP (buscar dados) na API do ViaCep
            const resposta = await fetch(`https://viacep.com.br/ws/${cepValor}/json/`)
            // Convertemos a resposta para JSON (formato legível no JavaScript)
            const dados = await resposta.json()

            if (!dados.erro) {
                // Se a API não retornar erro, preenchemos os campos automaticamente com os dados
                ruaInput.value = dados.logradouro
                bairroInput.value = dados.bairro
                cidadeInput.value = dados.localidade
                estadoInput.value = dados.uf
            } else {
                // Caso o CEP não exista
                alert('CEP não encontrado! Por favor, verifique se digitou corretamente.')
            }
        } catch (erro) {
            alert('Erro ao buscar o CEP. Tente novamente mais tarde.')
            console.error(erro)
        }
    }
})

// 3. Ação do formulário de contato (mensagem de agradecimento)
const formulario = document.getElementById('formulario-contato')

formulario.addEventListener('submit', (event) => {
    // O preventDefault evita que a página recarregue ao submeter o formulário (comportamento padrão)
    event.preventDefault()
    
    // Pegamos o valor digitado no campo "nome"
    const nome = document.getElementById('nome').value
    
    // Exibimos a mensagem de agradecimento solicitada na tarefa
    alert(`Obrigado pelo contato, ${nome}! Sua mensagem foi enviada com sucesso e em breve entraremos em contato.`)
    
    // Limpa todos os campos do formulário para o usuário
    formulario.reset()
})
