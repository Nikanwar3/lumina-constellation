require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Star = require("./models/Star");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
    .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/lumina-constellation")
    .then(() => console.log("🌟 Connected to MongoDB Constellation"))
    .catch((err) => console.error("❌ MongoDB connection error:", err));

// --- ROUTES ---

// 1. Get the entire constellation (Nodes and Edges for react-force-graph)
app.get("/api/stars", async (req, res) => {
    try {
        const stars = await Star.find();

        // We must format the data exactly how react-force-graph expects it:
        // { nodes: [...], links: [...] }
        const nodes = stars.map(star => ({
            id: star._id.toString(),
            name: star.name,
            story: star.story,
            photoUrl: star.photoUrl,
            val: 5 // Node size factor
        }));

        const links = [];
        stars.forEach(star => {
            // Create a link (edge) for every 'inspiredBy' connection
            if (star.inspiredBy && star.inspiredBy.length > 0) {
                star.inspiredBy.forEach(targetId => {
                    links.push({
                        source: star._id.toString(), // The person who was inspired
                        target: targetId.toString()  // The person who inspired them
                    });
                });
            }
        });

        res.json({ nodes, links });
    } catch (error) {
        console.error("Error fetching stars:", error);
        res.status(500).json({ message: "Server error fetching constellation" });
    }
});

// 2. Add a new Star to the Constellation
app.post("/api/stars", async (req, res) => {
    try {
        const { name, story, photoUrl, inspiredBy } = req.body;

        const newStar = new Star({
            name,
            story,
            photoUrl,
            inspiredBy: inspiredBy ? [inspiredBy] : [] // Start by linking to 1 person
        });

        const savedStar = await newStar.save();
        res.status(201).json(savedStar);
    } catch (error) {
        console.error("Error creating star:", error);
        res.status(500).json({ message: "Server error creating new star" });
    }
});

// START SERVER
app.listen(PORT, () => {
    console.log(`🚀 Lumina API running on http://localhost:${PORT}`);
});
