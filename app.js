
require("dotenv").config();

const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
const PORT = 3000;

app.get("/", async (req, res) => {

    try {
        const connessione = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: Number(process.env.DB_PORT),
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const classe = req.query.classe;

        let studenti;

        if (classe) {

            const [risultato] = await connessione.query(
                "SELECT * FROM studenti WHERE classe = ?",
                [classe]
            );

            studenti = risultato;

        } else {

            const [risultato] = await connessione.query(
                "SELECT * FROM studenti"
            );

            studenti = risultato;
        }

        res.json(studenti);

        await connessione.end();

    } catch (errore) {

        console.log("Errore:", errore.message);

        res.status(500).json({
            errore: "Impossibile recuperare gli studenti"
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log("Server avviato sulla porta " + PORT);
});
