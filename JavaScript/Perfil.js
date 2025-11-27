const params = new URLSearchParams(window.location.search);
const userId = params.get("id");

if (!userId) {
    alert("Usuário não encontrado!");
} else {
    fetch(`http://localhost:8080/usuarios/${userId}`)
        .then(res => {
            if (!res.ok) throw new Error("Erro ao buscar usuário");
            return res.json();
        })
        .then(usuario => {
            // Informações básicas
            document.getElementById("nomeUsuario").textContent = usuario.nome || "Nome não disponível";
            document.getElementById("idUsuario").textContent = usuario.user_id || "—";
            document.getElementById("emailUsuario").textContent = usuario.e_mail || "E-mail não informado";
            document.getElementById("telefoneUsuario").textContent = usuario.telefone || "Não informado";
            document.getElementById("tipoUsuario").textContent = usuario.tipo || "—";
            document.getElementById("idadeUsuario").textContent = usuario.idade
                ? usuario.idade + " anos"
                : "Não informada";

            // 🖼️ Foto
            const img = document.getElementById("fotoPerfil");
            img.src = usuario.foto ? `data:image/jpeg;base64,${usuario.foto}` : "img/sem-foto.png";

            // Avaliação geral
            document.getElementById("notaGeral").innerText = usuario.avaliacaoGeral || "Sem avaliação";

            // Subavaliações por disciplina
            const tbody = document.querySelector("#tabelaDisciplinas tbody");
            tbody.innerHTML = "";
            if (usuario.subavaliacoes && usuario.subavaliacoes.length > 0) {
                usuario.subavaliacoes.forEach(d => {
                    const tr = document.createElement("tr");
                    tr.innerHTML = `
                        <td>${d.disciplina}</td>
                        <td>${d.nota}</td>
                        <td>${d.observacao || "-"}</td>
                    `;
                    tbody.appendChild(tr);
                });
            } else {
                tbody.innerHTML = `<tr><td colspan="3">Nenhuma avaliação por disciplina</td></tr>`;
            }
            console.log(usuario);

            // Mural de observações
            const obsContainer = document.getElementById("observacoesContainer");
            obsContainer.innerHTML = "";
            if (usuario.observacoes && usuario.observacoes.length > 0) {
                usuario.observacoes.forEach(o => {
                    const li = document.createElement("li");
                    li.innerText = `${o.professor}: ${o.texto}`;
                    obsContainer.appendChild(li);
                });
            }
        })
        .catch(err => {
            console.error("Erro ao carregar usuário:", err);
            alert("Ocorreu um erro ao carregar os dados do usuário.");
        });
}

// Enviar nova observação
document.getElementById("formObservacao").addEventListener("submit", (e) => {
    e.preventDefault();
    const texto = document.getElementById("novaObservacao").value;
    if (!texto) return;

    fetch(`http://localhost:8080/usuarios/${userId}/observacoes`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({texto})
    })
    .then(res => res.json())
    .then(obs => {
        const li = document.createElement("li");
        li.innerText = `${obs.professor}: ${obs.texto}`;
        document.getElementById("observacoesContainer").appendChild(li);
        document.getElementById("novaObservacao").value = "";
    });

    const disciplinasContainer = document.getElementById("disciplinasContainer");
if (usuario.tipo === "professor") {
    disciplinasContainer.style.display = "block";
    disciplinasContainer.querySelector("ul").innerHTML = 
        usuario.disciplinas.map(d => `<li>${d.nome_disciplina}</li>`).join("");
} else {
    disciplinasContainer.style.display = "none";
}

// Avaliação geral
document.getElementById("notaGeral").textContent = usuario.avaliacaoGeral || "Sem avaliação";

// Subavaliações
const tbody = document.querySelector("#tabelaDisciplinas tbody");
tbody.innerHTML = usuario.subavaliacoes?.length
    ? usuario.subavaliacoes.map(s => `<tr>
        <td>${s.disciplina}</td>
        <td>${s.nota}</td>
        <td>${s.observacao || "-"}</td>
      </tr>`).join("")
    : `<tr><td colspan="3">Nenhuma avaliação por disciplina</td></tr>`;

// Observações
const obsContainer = document.getElementById("observacoesContainer");
obsContainer.innerHTML = usuario.observacoes?.length
    ? usuario.observacoes.map(o => `<li>${o.professor}: ${o.texto}</li>`).join("")
    : `<li>Nenhuma observação registrada</li>`;

});
if (usuario.tipo === "professor") {
    document.getElementById("disciplinasContainer").style.display = "block";
    document.getElementById("formObservacao").style.display = "block";
    document.querySelector("#disciplinasContainer ul").innerHTML = 
        usuario.disciplinas.map(d => `<li>${d.nome_disciplina}</li>`).join("");
}