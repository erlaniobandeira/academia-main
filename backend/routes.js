const express = require("express")
const router = express.Router()
const db = require("./db")

/* ALUNOS */

router.post("/alunos", async (req, res) => {
  try {
    const { nome } = req.body

    const [result] = await db.query(
      "INSERT INTO alunos(nome) VALUES (?)",
      [nome]
    )

    res.json({ id: result.insertId })

  } catch (err) {
    console.error(err)
    res.status(500).json(err)
  }
})

router.get("/alunos", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM alunos")
  res.json(rows)
})

/* PLANOS */

router.get("/planos", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM planos")
  res.json(rows)
})

/* PROFESSORES */

router.get("/professores", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM professores")
  res.json(rows)
})

/* MATRICULAS */

router.post("/matriculas", async (req, res) => {
  try {
    const { aluno_id, plano_id, professor_id, tipo_treino } = req.body

    await db.query(
      "INSERT INTO matriculas (aluno_id, plano_id, professor_id, tipo_treino) VALUES (?,?,?,?)",
      [aluno_id, plano_id, professor_id, tipo_treino]
    )

    res.json({ msg: "Matrícula criada" })

  } catch (err) {
    console.error(err)
    res.status(500).json(err)
  }
})

router.get("/matriculas", async (req, res) => {
  const [rows] = await db.query(`
    SELECT 
      m.id,
      a.nome AS aluno,
      p.nome AS plano,
      pr.nome AS professor,
      m.tipo_treino
    FROM matriculas m
    JOIN alunos a ON m.aluno_id = a.id
    JOIN planos p ON m.plano_id = p.id
    JOIN professores pr ON m.professor_id = pr.id
  `)

  res.json(rows)
})

module.exports = router