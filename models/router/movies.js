const express = require("express");
const Movie = require("../models/Movie");
const router = express.Router();

router.get("/", async (req, res) => {
    const movies = await Movie.find();
    res.render("movies", { movies });
});

router.post("/add", async (req, res) => {
    await Movie.create(req.body);
    res.redirect("/movies");
});

router.get("/delete/:id", async (req, res) => {
    await Movie.findByIdAndDelete(req.params.id);
    res.redirect("/movies");
});

module.exports = router;