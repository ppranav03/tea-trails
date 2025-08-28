const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());

const PORT = process.env.PORT || 5000;

app.get("/api/places", async (req, res) => {
    
  try {
    const { query, ll } = req.query;

    const response = await fetch(
      `https://places-api.foursquare.com/places/search?query=${query}&ll=${ll}`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
          "X-Places-Api-Version": "2025-06-17",
          authorization: `Bearer ${process.env.FSQ_API_KEY}`,
        },
      }
    );

    const data = await response.json();
    res.json(data);
  }
  
  catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy running on http://localhost:${PORT}`);
});
