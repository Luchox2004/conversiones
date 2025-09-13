const express = require("express");
const app = express();
const PORT = 3000;

// Rutas de conversión
app.get("/convert/celsius-to-fahrenheit/:value", (req, res) => {
  const celsius = parseFloat(req.params.value);
  const fahrenheit = (celsius * 9) / 5 + 32;
  res.json({ celsius, fahrenheit });
    imagen: `http://localhost:${PORT}/celsius.png`
});
app.get("/convert/fahrenheit-to-celsius/:value", (req, res) => {
  const fahrenheit = parseFloat(req.params.value);
  const celsius = ((fahrenheit - 32) * 5) / 9;
  res.json({ fahrenheit, celsius });
  imagen: `http://localhost:${PORT}/fahrenheit.png`
});

app.get("/convert/km-to-miles/:value", (req, res) => {
  const km = parseFloat(req.params.value);
  const miles = km * 0.621371;
  res.json({ km, miles });
  
  imagen: `http://localhost:${PORT}/km.png`
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
