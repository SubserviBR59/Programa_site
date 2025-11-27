
const turmaSelect = document.getElementById("turmaSelect");
const verTurmaBtn = document.getElementById("verTurmaBtn");
const turmaInfo = document.getElementById("turmaInfo");

// 🔹 Carrega todas as turmas quando a página abre
async function carregarTurmas() {
    try {
        const response = await fetch("http://localhost:8080/turmas");
        if (!response.ok) throw new Error("Erro ao buscar turmas");

        const turmas = await response.json();

        turmaSelect.innerHTML = '<option value="">Selecione...</option>';
        turmas.forEach(t => {
            const option = document.createElement("option");
            option.value = t.turma_id;
            option.textContent = `${t.nome_turma} (${t.turno})`;
            turmaSelect.appendChild(option);
        });

    } catch (error) {
        console.error(error);
        turmaSelect.innerHTML = '<option value="">Erro ao carregar turmas</option>';
    }
}

// 🔹 Mostra os detalhes da turma selecionada
verTurmaBtn.addEventListener("click", async () => {
    const turma_Id = turmaSelect.value;

    if (!turma_Id) {
        alert("Selecione uma turma primeiro!");
        return;
    }

    try {
        const response = await fetch(`http://localhost:8080/turmas/${turma_Id}`);
        if (!response.ok) throw new Error("Erro ao buscar turma");

        const turma = await response.json();

        // 🔸 Professores
        const professoresHTML = turma.professores?.length
          ? turma.professores
              .slice()
              .sort((a, b) => a.nome.localeCompare(b.nome))
              .map(p => `
                <li style="margin-bottom: 10px;" data-user-id="${p.userId}">
                  <a href="#" style="text-decoration:none; color:inherit; display:flex; align-items:center; gap:10px;">
                    ${p.foto 
                        ? `<img src="data:image/jpeg;base64,${p.foto}" alt="${p.nome}" width="60" height="60" style="border-radius:50%; object-fit:cover;">`
                        : ""
                    }
                    <span><strong>${p.nome}</strong> (${p.email})</span>
                  </a>
                </li>
              `).join("")
          : "<li>Nenhum professor atribuído</li>";

        // 🔸 Alunos
        const alunosHTML = turma.alunos?.length
          ? turma.alunos
              .slice()
              .sort((a, b) => a.nome.localeCompare(b.nome))
              .map(a => `
                <li style="margin-bottom: 10px;" data-user-id="${a.userId}">
                  <a href="#" style="text-decoration:none; color:inherit; display:flex; align-items:center; gap:10px;">
                    ${a.foto 
                        ? `<img src="data:image/jpeg;base64,${a.foto}" alt="${a.nome}" width="60" height="60" style="border-radius:50%; object-fit:cover;">`
                        : ""
                    }
                    <span><strong>${a.nome}</strong> (${a.email})</span>
                  </a>
                </li>
              `).join("")
          : "<li>Nenhum aluno atribuído</li>";

        // 🔸 Renderiza tudo
        turmaInfo.innerHTML = `
            <h2>${turma.nomeTurma}</h2>
            <p><strong>Turno:</strong> ${turma.turno}</p>
            <p><strong>Capacidade:</strong> ${turma.capacidade}</p>

            <h3>Professores</h3>
            <ul>${professoresHTML}</ul>

            <h3>Alunos</h3>
            <ul>${alunosHTML}</ul>
        `;
    } catch (error) {
        console.error(error);
        alert("Não foi possível carregar os detalhes da turma.");
    }
});

// 🔹 Event delegation para abrir perfil
turmaInfo.addEventListener('click', function(e) {
    const listItem = e.target.closest('[data-user-id]');
    if (listItem) {
        e.preventDefault();
        const userId = listItem.getAttribute('data-user-id');
        window.location.href = `/paginas/Perfil.html?id=${userId}`;
    }
});

// 🔹 Carrega as turmas automaticamente ao abrir a página
carregarTurmas();
