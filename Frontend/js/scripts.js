document.getElementById("form").addEventListener("submit", async function (e) {

    e.preventDefault();

    let nome = document.querySelector('input[type="text"]').value;
    let plano = document.querySelectorAll("select")[0].value;
    let treino = document.querySelectorAll("select")[1].value;
    let professor = document.querySelectorAll("select")[2].value;

    try {

        // 1️⃣ cria aluno
        let resAluno = await fetch("http://localhost:3000/alunos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome })
        });

        let alunoData = await resAluno.json();
        let aluno_id = alunoData.id;

        // 2️⃣ cria matrícula
        await fetch("http://localhost:3000/matriculas", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                aluno_id: aluno_id,
                plano_id: plano,
                professor_id: professor,
                tipo_treino: treino
            })
        });

        alert("Matrícula salva no banco com sucesso 🚀");

    } catch (err) {
        console.error(err);
        alert("Erro ao salvar no banco");
    }

});