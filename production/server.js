const express = require("express");
const path = require("path");
const app = express();

const PUBLIC_DIR = path.join(__dirname, "dist");

// Serve static files
app.use(express.static(PUBLIC_DIR));

// Serve index.html for root path
app.get("/", (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});