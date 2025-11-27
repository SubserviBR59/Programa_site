
document.getElementById("cadastro_user").addEventListener("submit", async function(e) {
    e.preventDefault(); // evita reload da página

    
    // Pega os valores do form
    const formData = new FormData(this);
    
    // Converter a foto para Base64
    const file = formData.get("foto_de_perfil");
    let fotoBase64 = null;
    if (file && file.size > 0) {
        const reader = new FileReader();
        fotoBase64 = await new Promise((resolve, reject) => {
            reader.onload = () => resolve(reader.result.split(",")[1]);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    // Montar o objeto do usuário
    const tipo = formData.get("tipo_perfil");

    const usuario = {
        nome: formData.get("nome_de_perfil"),
        e_mail: formData.get("email_de_perfil"),
        senha: formData.get("senha_de_perfil"),
        ano_nascimento: formData.get("nascimento_de_perfil"),
        tipo: tipo,
        foto: fotoBase64
    };

    // Adicionar campos específicos conforme o tipo
    if (tipo === "ALUNO") {
        usuario.matricula = formData.get("aluno_matricula");
        usuario.telefone_aluno = formData.get("telefone_aluno");
        usuario.telefone_responsavel = formData.get("telefone_responsavel");
    } else if (tipo === "PROFESSOR") {
        usuario.numero_contrato = formData.get("numero_contrato");
        usuario.telefone = formData.get("telefone_professor");
        usuario.formacao = formData.get("formacao_professor");
        usuario.salario = formData.get("salario_professor");
        usuario.categoria = formData.get("categoria_professor");
    } else if (tipo === "ADMIN") {
        usuario.setor = formData.get("setor_admin");
    }


    try {
        const response = await fetch("http://localhost:8080/usuarios/cadastro", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(usuario)
        });

        if (response.ok) {
            alert("Usuário cadastrado com sucesso!");
            this.reset(); // limpa o formulário
            
            atualizarCampos();
        } else {
            alert("Erro ao cadastrar usuário!");
        }
    } catch (error) {
        alert("Falha na conexão com o servidor.");
    }
});
