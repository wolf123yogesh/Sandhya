const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const path = require("path");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/movieDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: "mongodb://127.0.0.1:27017/movieDB"
    })
}));

app.use((req, res, next) => {
    res.locals.user = req.session.user;
    next();
});

app.use("/", require("./routes/auth"));
app.use("/movies", require("./routes/movies"));
app.use("/shows", require("./routes/shows"));
app.use("/booking", require("./routes/booking"));

app.get("/", (req, res) => {
    res.render("index");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));