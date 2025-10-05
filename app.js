require('dotenv').config();
const express = require("express");
const expressLayout = require("express-ejs-layouts");
const methodOverride = require("method-override");
const flash = require("connect-flash");
const session = require("express-session");
const connectDB = require("./server/config/db");

// Connect to database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(methodOverride("_method"));


app.use(express.static("public"));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 100 * 60 * 60 * 24 } // 1 day
}));

app.use(flash());

// Global variables for flash messages  
app.use((req, res, next) => {
    res.locals.success_msg = req.flash('success_msg');
    res.locals.error_msg = req.flash('error_msg');
    res.locals.error = req.flash('error');
    next();
});

app.use(expressLayout);
app.set("layout", "./layouts/main");
app.set("view engine", "ejs");

app.use("/", require("./server/routes/customer"));




// app.get('*', (req, res) => {
//   res.status(404).render('404');
// });
// Place this **at the very end** of your routes in app.js

app.use((req, res, next) => {
    res.status(404).render('404');
});



app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});