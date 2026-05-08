// models/User.js

const mongoose = require("mongoose");

// User Schema
const userSchema = new mongoose.Schema(
    {
        // მომხმარებლის სახელი
        username: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 20,
        },

        // ელფოსტა
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        // პაროლი
        password: {
            type: String,
            required: true,
            minlength: 6,
        },

        // ასაკი
        age: {
            type: Number,
            min: 0,
            max: 120,
        },

        // მომხმარებლის როლი
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user",
        },

        // აქტიურია თუ არა
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {

        timestamps: true,
    }
);


const User = mongoose.model("User", userSchema);


module.exports = User;