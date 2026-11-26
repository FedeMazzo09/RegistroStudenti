
require("dotenv").config();

const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
const PORT = 3000;

app.get("/", async (req, res) => {
    let connection;

    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: Number(process.env.DB_PORT),
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [studenti] = await connection.execute(
            "SELECT id, nome, cognome, classe FROM studenti ORDER BY id"
        );

        res.json(studenti);

    } catch (errore) {
        console.error(errore);
        res.status(500).json({
            errore: "Errore durante il recupero degli studenti"
        });

    } finally {
        if (connection) {
            await connection.end();
        }
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server attivo sulla porta ${PORT}`);
});
