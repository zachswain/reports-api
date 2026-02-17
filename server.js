const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const reports = require("./data/reports.json");

const app = express();
const PORT = 3001;

app.use(cors({ origin: true }));
app.use(morgan("dev"));
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// List reports with optional filters
app.get("/api/v1/reports", (req, res) => {
  const { type, region, search } = req.query;
  let filtered = reports;

  if (type) {
    filtered = filtered.filter(
      (r) => r.type.toLowerCase() === type.toLowerCase()
    );
  }

  if (region) {
    filtered = filtered.filter(
      (r) => r.region.toLowerCase() === region.toLowerCase()
    );
  }

  if (search) {
    const term = search.toLowerCase();
    filtered = filtered.filter(
      (r) =>
        r.title.toLowerCase().includes(term) ||
        r.report_text.toLowerCase().includes(term)
    );
  }

  res.json({ success: true, data: filtered });
});

// Single report by ID
app.get("/api/v1/reports/:id", (req, res) => {
  const report = reports.find((r) => r.id === req.params.id);

  if (!report) {
    return res.status(404).json({ success: false, error: "Report not found" });
  }

  res.json({ success: true, data: report });
});

app.listen(PORT, () => {
  console.log(`reports-api listening on http://localhost:${PORT}`);
});

module.exports = app;
