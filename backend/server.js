const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

// ✅ IMPORTA ROTAS
const rotas = require("./routes")

// ✅ USA ROTAS
app.use("/", rotas)

/* SERVIDOR */

app.listen(3000, () => {
  console.log("🔥 SERVER RODANDO NA 3000")
})