const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log(err));

// Default Route
app.get("/", (req, res) => {
  res.send("Hospital Management System Backend Running 🚑");
});


// ✅ Patient Routes (this comes BEFORE app.listen)
const patientRoutes = require("./routes/patientRoutes");
app.use("/patients", patientRoutes);

// Routes will be added here later
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
