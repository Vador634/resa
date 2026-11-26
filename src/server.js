require("dotenv").config();

for (const name of ["PGHOST", "PGUSER", "PGPASSWORD", "PGDATABASE"]) {
  if (!process.env[name]) {
    console.error(`Variable manquante : ${name}`);
    process.exit(1);
  }
}

const app = require("./app");

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Résa démarré sur http://localhost:${port}`);
});
