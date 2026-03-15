
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend API is running");
});

app.get("/api/test", (req, res) => {
  res.json({ message: "API working successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
