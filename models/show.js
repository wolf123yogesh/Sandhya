const mongoose = require("mongoose");

const showSchema = new mongoose.Schema({
    movie: { type: mongoose.Schema.Types.ObjectId, ref: "Movie" },
    time: String,
    totalSeats: Number,
    availableSeats: Number
});

module.exports = mongoose.model("Show", showSchema);