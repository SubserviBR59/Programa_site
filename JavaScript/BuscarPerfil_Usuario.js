// ==========================
// Função principal para buscar usuário
// ==========================
const params = new URLSearchParams(window.location.search);
const userId = params.get("id");

if (userId) buscarUsuario(userId);

function buscarUsuario(userId) {
    if (!userId) return alert("Digite um ID válido!");

    fetch(`http://localhost:8080/usuarios/${userId}`)
        .then(res => {
            if (!res.ok) throw new Error("Usuário não encontrado");
            return res.json();
        })
        .then(usuario => {
            console.log("JSON recebido:", usuario);

            // Informações básicas
            const fotoPerfil = document.getElementById("fotoPerfil");
            const nomeUsuario = document.getElementById("nome_Usuario");
            const idUsuario = document.getElementById("id_Usuario");
            const emailUsuario = document.getElementById("email_Usuario");
            const tipoUsuario = document.getElementById("tipo_Usuario");
            const idadeUsuario = document.getElementById("id_adeUsuario");

            if (fotoPerfil) fotoPerfil.src = usuario.foto ? `data:image/jpeg;base64,${usuario.foto}` : "img/sem-foto.png";
            if (nomeUsuario) nomeUsuario.textContent = usuario.nome || "Nome não disponível";
            if (idUsuario) idUsuario.textContent = usuario.user_id || "—";
            if (emailUsuario) emailUsuario.textContent = usuario.e_mail || "E-mail não informado";
            if (tipoUsuario) tipoUsuario.textContent = usuario.tipo || "—";
            if (idadeUsuario) idadeUsuario.textContent = usuario.idade ? usuario.idade + " anos" : "Não informada";

            // Atualiza campos específicos por tipo
            atualizarCampos(usuario.tipo, usuario);

            const listaMedias = document.getElementById("listaMedias");
            if (listaMedias) {
                listaMedias.innerHTML = ""; // Limpa caso já tenha algo
                if (usuario.mediasPorDisciplina) {
                    for (const [disciplina, media] of Object.entries(usuario.mediasPorDisciplina)) {
                        const li = document.createElement("li");
                        li.textContent = `${disciplina}: ${media.toFixed(2)}`;
                        listaMedias.appendChild(li);
                    }
                } else {
                    listaMedias.textContent = "Nenhuma média disponível";
                }
            }

            // ✅ Atualiza média geral
            const mediaGeralEl = document.getElementById("mediaGeral");
            if (mediaGeralEl) {
                mediaGeralEl.textContent = usuario.mediaGeral != null 
                    ? usuario.mediaGeral.toFixed(2)
                    : "N/A";
            }

            // ✅ Atualiza médias por disciplina
            if (usuario.mediasPorDisciplina) {
                for (const [disciplina, media] of Object.entries(usuario.mediasPorDisciplina)) {
                    const el = document.getElementById(`media_${disciplina}`);
                    if (el) el.textContent = media.toFixed(2);
                }
            }
        })
        .catch(err => {
            console.error(err);
            alert(err.message);
        });
}
