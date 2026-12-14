const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const roomsRoutes = require("./routes/rooms.routes");
const bookingsRoutes = require("./routes/bookings.routes");

const app = express();

app.use(
  helmet({
    // on sert en HTTP en local : sans ça, Safari tente de passer en HTTPS
    contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } },
  }),
);
app.use(cors({ origin: process.env.APP_ORIGIN || "http://localhost:3000" }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/api/rooms", roomsRoutes);
app.use("/api/bookings", bookingsRoutes);

app.use((err, req, res, _next) => {
  const status = err.status || 500; // ex. JSON invalide → 400 posé par express.json()
  if (status >= 500) console.error(err); // le détail reste dans les logs du serveur
  res
    .status(status)
    .json({ error: status >= 500 ? "Erreur interne" : err.message });
});

module.exports = app;
