
function atualizarCampos() {
  const tipo = document.getElementById("tipo_perfil").value;

  // Referências aos blocos de campos
  const campoAluno = document.getElementById("campo_aluno");
  const campoProfessor = document.getElementById("campo_professor");
  const campoAdmin = document.getElementById("campo_admin");

  // Esconde todos
  campoAluno.style.display = "none";
  campoProfessor.style.display = "none";
  campoAdmin.style.display = "none";

  // Mostra apenas o tipo selecionado
  if (tipo === "aluno") campoAluno.style.display = "block";
  if (tipo === "professor") campoProfessor.style.display = "block";
  if (tipo === "admin") campoAdmin.style.display = "block";
}

// Executa quando o select mudar
document.getElementById("tipo_perfil").addEventListener("change", atualizarCampos);

// Esconde tudo ao carregar a página
window.addEventListener("DOMContentLoaded", atualizarCampos);

