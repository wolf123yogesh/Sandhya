const express = require("express");
const Show = require("../models/Show");
const Booking = require("../models/Booking");

const router = express.Router();

router.get("/", async (req, res) => {
    if(!req.session.user) return res.redirect("/login");

    const bookings = await Booking.find({ user: req.session.user._id })
        .populate({
            path: "show",
            populate: { path: "movie" }
        });

    res.render("bookings", { bookings });
});

router.get("/book/:id", async (req, res) => {
    if(!req.session.user) return res.redirect("/login");

    const show = await Show.findById(req.params.id);

    if (show.availableSeats <= 0)
        return res.send("No seats available");

    show.availableSeats -= 1;
    await show.save();

    await Booking.create({
        user: req.session.user._id,
        show: show._id,
        seats: 1
    });

    res.redirect("/booking");
});

module.exports = router;