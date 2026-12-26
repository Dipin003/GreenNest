import mongoose from "mongoose";


const userSchema = new mongoose.Schema(
    {
        clerkId: {
            type: String,
            required: true,
            unique: true
        },

        name: {
            type: String,
            required: true,
            trime: true
        },

        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
        },

        profileImage: {
            type: String,
            default: "",
        },

        role: {
            type: String,
            enum: ["user", "seller", "admin"],
            default: "user",
        }
        },
        {
            timestamps: true,
        }  
);

const User = mongoose.model("User" , userSchema);

export default User;