document.getElementById("Cadastroturma").addEventListener("submit", async function(e) {
    e.preventDefault(); // evita reload da página
    
    // Pega os valores do form
    const formData = new FormData(this);
    

    // Monta o objeto que o backend espera
    const turma = {
        nome_turma: formData.get("nome_turma"),
        capacidade: formData.get("capacidade"),
        turno: formData.get("horario"),
        
    };

    try {
        const response = await fetch("http://localhost:8080/turmas/cadastro", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(turma)
        });

        if (response.ok) {
            alert("Turma cadastrada com sucesso!");
        } else {
            alert("Erro ao cadastrar Turma!");
        }
    } catch (error) {
        alert("Falha na conexão com o servidor.");
    }
});