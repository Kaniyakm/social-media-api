// Load environment variables
require("dotenv").config();

const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3001;

// Get URI from environment variables
const uri = process.env.MONGO_URI;

// Create MongoDB client
const client = new MongoClient(uri);

// Root Route
app.get("/", async (req, res) => {
  try {
    // Attempt connection
    await client.connect();

    res.json({
      message: "Successfully connected to the database!",
    });

  } catch (error) {
    console.error("Database connection error:", error);

    res.status(500).json({
      message: "Failed to connect to the database.",
    });
  } finally {
    // Close connection after request
    await client.close();
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
