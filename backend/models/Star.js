const mongoose = require('mongoose');

const starSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    story: {
        type: String,
        required: true
    },
    photoUrl: {
        type: String,
        default: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' // Default avatar 
    },
    // This creates the Network Graph Edges (Lines between stars)
    inspiredBy: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Star'
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Star', starSchema);
