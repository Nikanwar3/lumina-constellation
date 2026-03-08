const mongoose = require("mongoose");
const Star = require("./models/Star");

mongoose
    .connect("mongodb://127.0.0.1:27017/lumina-constellation")
    .then(() => console.log("🌟 Connected to DB for Seeding..."))
    .catch((err) => console.log(err));

async function seedData() {
    await Star.deleteMany({}); // Clear existing

    console.log("Deleted old constellation...");

    const ada = new Star({
        name: "Ada Lovelace",
        photoUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg",
        story: "Wrote the first computer algorithm in the 1840s, recognizing that computers could do more than just pure calculation."
    });
    await ada.save();

    const grace = new Star({
        name: "Grace Hopper",
        photoUrl: "https://upload.wikimedia.org/wikipedia/commons/a/ad/Commodore_Grace_M._Hopper%2C_USN_%28covered%29.jpg",
        story: "Invented the first compiler and co-developed COBOL. Popularized the term 'debugging'.",
        inspiredBy: [ada._id]
    });
    await grace.save();

    const margaret = new Star({
        name: "Margaret Hamilton",
        photoUrl: "https://upload.wikimedia.org/wikipedia/commons/d/db/Margaret_Hamilton_in_action.jpg",
        story: "Lead the software engineering division that wrote the flight code for the Apollo 11 moon landing.",
        inspiredBy: [grace._id]
    });
    await margaret.save();

    const katherine = new Star({
        name: "Katherine Johnson",
        photoUrl: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Katherine_Johnson_1983.jpg",
        story: "NASA mathematician whose calculations of orbital mechanics were critical to the success of the first U.S. spaceflights.",
        inspiredBy: [ada._id]
    });
    await katherine.save();

    const hedy = new Star({
        name: "Hedy Lamarr",
        photoUrl: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Hedy_Lamarr_in_The_Heavenly_Body.jpg",
        story: "Invented frequency-hopping spread spectrum technology, the foundation for modern WiFi and Bluetooth.",
        inspiredBy: [] // Independent node
    });
    await hedy.save();

    const radia = new Star({
        name: "Radia Perlman",
        photoUrl: "https://upload.wikimedia.org/wikipedia/commons/1/18/Radia_Perlman_Interview.jpg",
        story: "Invented the Spanning Tree Protocol (STP), fundamental for the operation of network bridges. Often called the 'Mother of the Internet'.",
        inspiredBy: [grace._id]
    });
    await radia.save();

    console.log("🌌 Constellation seeded successfully!");
    process.exit();
}

seedData();
