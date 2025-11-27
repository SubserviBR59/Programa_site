
// ==========================
// Enviar avaliação
// ==========================

const formAvaliacao = document.getElementById("formAvaliacao");

formAvaliacao.addEventListener("submit", async (e) => {
    e.preventDefault();

    const sociabilidade = document.querySelector('input[name="sociabilidade"]:checked')?.value;
    const participacao = document.querySelector('input[name="participacao"]:checked')?.value;
    const responsabilidade = document.querySelector('input[name="responsabilidade"]:checked')?.value;
    const assiduidade = document.querySelector('input[name="assiduidade"]:checked')?.value;
    const disciplina_id = document.getElementById("disciplinaSelect").value;
    const data_avaliacao = new Date().toISOString().split("T")[0];
    const aluno_id = document.getElementById("id_Usuario").textContent.trim();

    const payload = {
        disciplina_id,
        aluno_id,
        data_avaliacao,
        sociabilidade: parseInt(sociabilidade, 10),
        participacao: parseInt(participacao, 10),
        responsabilidade: parseInt(responsabilidade, 10),
        assiduidade: parseInt(assiduidade, 10)
    };

    console.log("JSON enviado:", JSON.stringify(payload, null, 2));

    try {
        const res = await fetch("http://localhost:8080/avaliacoes/lancar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error("Erro ao enviar avaliação");

        statusAvaliacao.textContent = "Avaliação enviada com sucesso!";
        statusAvaliacao.style.color = "green";

        formAvaliacao.reset();
    } catch (err) {
        console.error(err);
        statusAvaliacao.textContent = "Erro ao enviar avaliação. Tente novamente.";
        statusAvaliacao.style.color = "red";
    }
});
