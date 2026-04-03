const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const session = require("express-session");
const bcrypt = require("bcrypt");

const User = require("./models/user");
const Transaction = require("./models/transaction");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.use(session({
    secret: "mysupersecretkey",
    resave: false,
    saveUninitialized: false
}));

// DB
mongoose.connect("mongodb://127.0.0.1:27017/expenseTracker")
    .then(() => console.log("DB Connected"))
    .catch(err => console.log(err));

// Middleware
function isLoggedIn(req, res, next) {
    if (!req.session.userId) {
        return res.redirect("/login");
    }
    next();
}

// HOME
app.get("/", (req, res) => {
    res.redirect("/login");
});

// ================= AUTH =================

// SIGNUP
app.get("/signup", (req, res) => {
    res.render("signup");
});

app.post("/signup", async (req, res) => {
    console.log("Signup route hit");

    let { email, password } = req.body;
    console.log("Data:", email, password);

    let hash = await bcrypt.hash(password, 10);

    let user = await User.create({ email, password: hash });

    console.log("Saved user:", user);

    res.redirect("/login");
});

// LOGIN
app.get("/login", (req, res) => {
    res.render("login");
});

app.post("/login", async (req, res) => {
    let { email, password } = req.body;

    

    let user = await User.findOne({ email });

    

    if (!user) return res.render("login");

    let match = await bcrypt.compare(password, user.password);

    

    if (match) {
        req.session.userId = user._id;
        res.redirect("/dashboard");
    } else {
        res.render("login");
    }
});

// LOGOUT
app.get("/logout", (req, res) => {
    req.session.destroy();
    res.redirect("/login");
});

// ================= DASHBOARD =================

// DASHBOARD
app.get("/dashboard", isLoggedIn, async (req, res) => {

    let transactions = await Transaction.find({
        userId: req.session.userId
    });

    let income = 0;
    let expense = 0;

    let monthlyIncome = {};
    let monthlyExpense = {};

    transactions.forEach(t => {

        let month = new Date(t.date).toLocaleString('default', { month: 'short' });

        if (t.type === "income") {
            income += t.amount;

            if (!monthlyIncome[month]) monthlyIncome[month] = 0;
            monthlyIncome[month] += t.amount;

        } else {
            expense += t.amount;

            if (!monthlyExpense[month]) monthlyExpense[month] = 0;
            monthlyExpense[month] += t.amount;
        }
    });

    let balance = income - expense;

    res.render("dashboard", {
        transactions,
        income,
        expense,
        balance,
        monthlyIncome,
        monthlyExpense
    });
});

// ADD
app.post("/transactions", isLoggedIn, async (req, res) => {
    let { title, amount, type, category, date } = req.body;

    await Transaction.create({
        title,
        amount,
        type,
        category,
        date,
        userId: req.session.userId
    });

    res.redirect("/dashboard");
});

// DELETE
app.delete("/transactions/:id", isLoggedIn, async (req, res) => {
    await Transaction.findByIdAndDelete(req.params.id);
    res.redirect("/dashboard");
});

// EDIT PAGE
app.get("/transactions/:id/edit", isLoggedIn, async (req, res) => {
    let transaction = await Transaction.findById(req.params.id);
    res.render("edit", { transaction });
});

// UPDATE
app.put("/transactions/:id", isLoggedIn, async (req, res) => {
    let { title, amount, type, category, date } = req.body;

    await Transaction.findByIdAndUpdate(req.params.id, {
        title,
        amount,
        type,
        category,
        date
    });

    res.redirect("/dashboard");
});

app.listen(8080, () => console.log("Server running on port 8080"));