async function carregarDisciplinas() {
    const select = document.getElementById('disciplinaSelect');

    try {
        const response = await fetch('http://localhost:8080/disciplinas');
        if (!response.ok) throw new Error('Erro ao buscar disciplinas');

        const disciplinas = await response.json();

        // Limpa opções existentes (exceto o "Selecione")
        select.innerHTML = '<option value="">Selecione uma disciplina</option>';

        disciplinas.forEach(d => {
            const option = document.createElement('option');
            option.value = d.disciplina_id;
            option.textContent = d.nome;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('Erro:', error);
        alert('Não foi possível carregar as disciplinas.');
    }
}

// Chama a função ao carregar a página
window.addEventListener('DOMContentLoaded', carregarDisciplinas);