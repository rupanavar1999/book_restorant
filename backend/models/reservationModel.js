import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },   // FIXED: Number → String
    date: { type: Date, required: true },
    time: { type: String, required: true },    // FIXED: Number → String
    guests: { type: Number, required: true },
    specialRequests: { type: String, default: "" },
    status: {
        type: String,
        enum: ["pending", "confirmed", "cancelled", "completed"],
        default: "pending"
    }
}, { timestamps: true });

export default mongoose.model("Reservation", reservationSchema);
