// ==========================
// Função para atualizar campos específicos
// ==========================
function atualizarCampos(tipo, usuario = {}) {
    const campoAluno = document.getElementById("informacoes_aluno");
    const campoProfessor = document.getElementById("informacoes_professor");
    const campoAdmin = document.getElementById("informacoes_administrador");

    // Esconde todos
    if (campoAluno) campoAluno.style.display = "none";
    if (campoProfessor) campoProfessor.style.display = "none";
    if (campoAdmin) campoAdmin.style.display = "none";

    const tipoLower = tipo.toLowerCase();

    // ==========================
    // ALUNO
    // ==========================
    if (tipoLower === "aluno" && campoAluno) {
        campoAluno.style.display = "block";
        document.getElementById("telefone_aluno").textContent = usuario.telefone_aluno || "Não informado";
        document.getElementById("telefone_responsavel").textContent = usuario.telefone_responsavel || "Não informado";
        document.getElementById("Matricula_aluno").textContent = usuario.matricula || "—";
        document.getElementById("mediaGeral").textContent = usuario.avaliacaoGeral || "Sem avaliação";

        // Se houver subavaliações (disciplinas)
        if (usuario.disciplinas && usuario.disciplinas.length > 0) {
            const tbody = document.querySelector("#tabelaDisciplinas tbody");
            tbody.innerHTML = ""; // limpa tabela
            usuario.disciplinas.forEach(d => {
                const tr = document.createElement("tr");
                tr.innerHTML = `<td>${d.nome}</td><td>${d.nota || "-"}</td><td>${d.observacao || "-"}</td>`;
                tbody.appendChild(tr);
            });
        }
    }

    // ==========================
    // PROFESSOR
    // ==========================
    if (tipoLower === "professor" && campoProfessor) {
        campoProfessor.style.display = "block";
        document.getElementById("telefone_prof").textContent = usuario.telefone || "Não informado";
        document.getElementById("categoria_prof").textContent = usuario.categoria || "—";
        document.getElementById("formacao_prof").textContent = usuario.formacao || "—";
        document.getElementById("Salario_prof").textContent = usuario.salario || "—";
        document.getElementById("Num_prof").textContent = usuario.numeroContrato || "—";
        document.getElementById("disciplinas_Container").textContent = (usuario.disciplinas && usuario.disciplinas.join(", ")) || "Nenhuma disciplina";
    }

    // ==========================
    // ADMIN
    // ==========================
    if (tipoLower === "admin" && campoAdmin) {
        campoAdmin.style.display = "block";
        document.getElementById("Setor_admin").textContent = usuario.setor || "—";
    }
}