const turmaSelect = document.getElementById("turmaSelect");
const alunoSelect = document.getElementById("alunoSelect");
const professorSelect = document.getElementById("professorSelect");
const adicionarAlunoBtn = document.getElementById("adicionarAlunoBtn");
const adicionarProfessorBtn = document.getElementById("adicionarProfessorBtn");
const mensagem = document.getElementById("mensagem");

// 🔹 Carrega todas as turmas, alunos e professores ao abrir
async function carregarDadosIniciais() {
    await Promise.all([carregarTurmas(), carregarAlunos(), carregarProfessores()]);
}

// 🔹 Carregar turmas
async function carregarTurmas() {
    try {
        const res = await fetch("http://localhost:8080/turmas");
        if (!res.ok) throw new Error("Erro ao buscar turmas");
        const turmas = await res.json();

        turmaSelect.innerHTML = '<option value="">Selecione...</option>';
        turmas.forEach(t => {
            const option = document.createElement("option");
            option.value = t.turma_id;
            option.textContent = `${t.nome_turma} (${t.turno})`;
            turmaSelect.appendChild(option);
        });
    } catch (error) {
        console.error(error);
        turmaSelect.innerHTML = '<option value="">Erro ao carregar</option>';
    }
}

// 🔹 Carregar alunos
async function carregarAlunos() {
    try {
        const res = await fetch("http://localhost:8080/usuarios/alunosDisponiveis");
        if (!res.ok) throw new Error("Erro ao buscar alunos");
        const alunos = await res.json();

        alunoSelect.innerHTML = '<option value="">Selecione...</option>';
    
        alunos.forEach(a => {
            const option = document.createElement("option");
            option.value = a.user_id; 
            option.textContent = `${a.nome} (${a.e_mail})`;
            alunoSelect.appendChild(option);
        });
    } catch (error) {
        console.error(error);
        alunoSelect.innerHTML = '<option value="">Erro ao carregar</option>';
    }
}

// 🔹 Carregar professores
async function carregarProfessores() {
    try {
        const res = await fetch("http://localhost:8080/usuarios?tipo=professor");
        if (!res.ok) throw new Error("Erro ao buscar professores");
        const professores = await res.json();

        professorSelect.innerHTML = '<option value="">Selecione...</option>';
        professores.forEach(p => {
            const option = document.createElement("option");
            option.value = p.user_id;
            option.textContent = `${p.nome} (${p.e_mail})`;
            professorSelect.appendChild(option);
        });
    } catch (error) {
        console.error(error);
        professorSelect.innerHTML = '<option value="">Erro ao carregar</option>';
    }
}

// 🔹 Adicionar aluno
adicionarAlunoBtn.addEventListener("click", async () => {
    const turma_Id = turmaSelect.value;
    const aluno_Id = alunoSelect.value;

    if (!turma_Id || !aluno_Id) {
        mostrarMensagem("Selecione a turma e o aluno.", true);
        return;
    }

    try {
        const res = await fetch(`http://localhost:8080/turmas/${turma_Id}/adicionarAluno/${aluno_Id}`, {
        method: 'POST'
    });
        if (!res.ok) throw new Error("Erro ao adicionar aluno");
        mostrarMensagem("Aluno adicionado com sucesso!");
    } catch (error) {
        console.error(error);
        mostrarMensagem("Falha ao adicionar aluno.", true);
    }
});

// 🔹 Adicionar professor
adicionarProfessorBtn.addEventListener("click", async () => {
    const turma_Id = turmaSelect.value;
    const professor_Id = professorSelect.value;

    if (!turma_Id || !professor_Id) {
        mostrarMensagem("Selecione a turma e o professor.", true);
        return;
    }

    try {
        const res = await fetch(`http://localhost:8080/turmas/${turma_Id}/adicionarProfessor/${professor_Id}`, {
        method: 'POST'
    });
        if (!res.ok) throw new Error("Erro ao adicionar professor");
        mostrarMensagem("Professor adicionado com sucesso!");
    } catch (error) {
        console.error(error);
        mostrarMensagem("Falha ao adicionar professor.", true);
    }
});

// 🔹 Mostrar mensagens
function mostrarMensagem(texto, erro = false) {
    mensagem.textContent = texto;
    mensagem.style.color = erro ? "red" : "green";
}

// 🚀 Inicializa
carregarDadosIniciais();
