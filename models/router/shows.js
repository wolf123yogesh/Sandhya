const express = require("express");
const Show = require("../models/Show");
const Movie = require("../models/Movie");
const router = express.Router();

router.get("/", async (req, res) => {
    const shows = await Show.find().populate("movie");
    const movies = await Movie.find();
    res.render("shows", { shows, movies });
});

router.post("/add", async (req, res) => {
    const { movie, time, totalSeats } = req.body;
    await Show.create({
        movie,
        time,
        totalSeats,
        availableSeats: totalSeats
    });
    res.redirect("/shows");
});

module.exports = router;