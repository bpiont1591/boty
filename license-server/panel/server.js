const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("panel"));

function loadLicenses() {
  return JSON.parse(fs.readFileSync("licenses.json"));
}

app.get("/verify", (req, res) => {
  const key = req.query.key;
  const data = loadLicenses();

  if (!key) return res.json({ valid: false });

  const valid = data[key] === true;
  console.log(`🔑 Weryfikacja klucza: ${key} → ${valid}`);

  res.json({ valid });
});

app.listen(PORT, () => {
  console.log(`🚀 Serwer licencji działa → http://localhost:${PORT}`);
});
