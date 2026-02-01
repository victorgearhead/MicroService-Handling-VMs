const express = require("express");
const { Client } = require("pg");

const app = express();
const port = 8000;

const client = new Client({
  host: "192.168.100.11",
  user: "appuser",
  password: "secret",
  database: "appdb"
});

client.connect()
  .then(() => console.log("Connected to DB"))
  .catch(err => console.error("DB connection error:", err));

app.get("/", (req, res) => {
  res.send("API OK");
});

app.listen(port, () => {
  console.log("API running on port", port);
});
