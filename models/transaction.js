const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    title: String,
    amount: Number,
    type: String,
    category: String,
    date: Date,
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
});

module.exports = mongoose.model("Transaction", transactionSchema);