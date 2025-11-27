function atualizarCampos() {
  const tipo = document.getElementById("tipo_perfil").value;

  // Referências
  const campoAluno = document.getElementById("campo_aluno");
  const campoProfessor = document.getElementById("campo_professor");
  const campoAdmin = document.getElementById("campo_admin");

  // Esconde todos
  campoAluno.style.display = "none";
  campoProfessor.style.display = "none";
  campoAdmin.style.display = "none";

  // Mostra com base no valor selecionado
  if (tipo === "ALUNO") campoAluno.style.display = "block";
  if (tipo === "PROFESSOR") campoProfessor.style.display = "block";
  if (tipo === "ADMIN") campoAdmin.style.display = "block";
}

document.getElementById("tipo_perfil").addEventListener("change", atualizarCampos);
window.addEventListener("DOMContentLoaded", atualizarCampos);
