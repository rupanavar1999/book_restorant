import reservationModel from "../models/reservationModel.js";


// CREATE RESERVATION
const createReservation = async (req, res) => {
    try {
        const { name, email, phone, date, time, guests, specialRequests } = req.body;

        if (!name || !email || !phone || !date || !time || !guests) {
            return res.json({
                success: false,
                message: "All required fields must be filled"
            });
        }

        const reservation = new reservationModel({
            name,
            email,
            phone,
            date: new Date(date),
            time,
            guests: Number(guests),
            specialRequests,
            status: "pending"
        });

        await reservation.save();

        res.json({
            success: true,
            message: "Reservation created successfully",
            reservation
        });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};


// LIST ALL RESERVATIONS
const listReservations = async (req, res) => {
    try {
        const reservations = await reservationModel
            .find({})
            .sort({ date: -1, time: -1 });

        res.json({
            success: true,
            count: reservations.length,
            reservations
        });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};


// GET RESERVATIONS BY DATE
const getReservationsByDate = async (req, res) => {
    try {
        const { date } = req.params;

        const start = new Date(date);
        start.setHours(0, 0, 0, 0);

        const end = new Date(date);
        end.setHours(23, 59, 59, 999);

        const reservations = await reservationModel.find({
            date: { $gte: start, $lte: end }
        });

        res.json({
            success: true,
            reservations
        });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};


// GET SINGLE RESERVATION
const singleReservation = async (req, res) => {
    try {
        const reservation = await reservationModel.findById(req.params.id);

        if (!reservation) {
            return res.json({
                success: false,
                message: "Reservation not found"
            });
        }

        res.json({ success: true, reservation });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};


// UPDATE STATUS
const updateReservationStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const validStatuses = ["pending", "confirmed", "cancelled", "completed"];

        if (!validStatuses.includes(status)) {
            return res.json({
                success: false,
                message: "Invalid status"
            });
        }

        const updated = await reservationModel.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        if (!updated) {
            return res.json({
                success: false,
                message: "Reservation not found"
            });
        }

        res.json({
            success: true,
            message: "Status updated successfully",
            reservation: updated
        });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};


// DELETE RESERVATION
const deleteReservation = async (req, res) => {
    try {
        const deleted = await reservationModel.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.json({
                success: false,
                message: "Reservation not found"
            });
        }

        res.json({ success: true, message: "Reservation deleted" });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};


export {
    createReservation,
    listReservations,
    getReservationsByDate,
    singleReservation,
    updateReservationStatus,
    deleteReservation
};
