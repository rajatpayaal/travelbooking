const Booking = require('../models/Booking');
const Trip = require('../models/Trip');
const { ApiError } = require('../utils/helpers');

const createBooking = async ({ userId, tripId, seatCodes }) => {
    const trip = await Trip.findById(tripId);
    if (!trip) throw new ApiError(404, 'Trip not found');
    const available = trip.getAvailableSeatCodes();
    const invalid = seatCodes.filter((s) => !available.includes(s));
    if (invalid.length) throw new ApiError(400, 'Some seats are not available', { invalid });

    trip.seats = trip.seats.map((s) => ({ ...s.toObject(), isBooked: s.isBooked || seatCodes.includes(s.code) }));
    await trip.save();
    const totalAmount = seatCodes.length * trip.pricePerSeat;
    const booking = new Booking({ user: userId, trip: trip._id, seatCodes, totalAmount, status: 'pending' });
    await booking.save();
    return booking;
};

const listAllBookings = async () => {
    return Booking.find().populate('user trip');
};

const getBookingById = async (id) => {
    const booking = await Booking.findById(id).populate('user trip');
    if (!booking) throw new ApiError(404, 'Booking not found');
    return booking;
};

const updateBooking = async (id, payload, actingUser) => {
    const booking = await Booking.findById(id).populate('trip');
    if (!booking) throw new ApiError(404, 'Booking not found');

    // Only allow cancelling pending booking (user or admin)
    if (payload.status && payload.status === 'cancelled') {
        if (booking.status !== 'pending') {
            throw new ApiError(400, 'Only pending bookings can be cancelled');
        }
        // Authorization: user can cancel own pending booking, admin can cancel any pending booking
        if (actingUser.role !== 'admin' && String(booking.user) !== actingUser.id) {
            throw new ApiError(403, 'Not authorized to cancel this booking');
        }
        // Revert seats to available
        if (booking.trip) {
            const trip = await Trip.findById(booking.trip._id);
            trip.seats = trip.seats.map(s => (
                booking.seatCodes.includes(s.code) ? { ...s.toObject(), isBooked: false } : s
            ));
            await trip.save();
        }
        booking.status = 'cancelled';
        booking.paymentStatus = booking.paymentStatus === 'paid' ? 'paid' : 'unpaid'; // keep payment status if already paid (refund logic not implemented)
        await booking.save();
        return booking;
    }

    // Prevent changing status to confirmed directly by user (should happen via payment)
    if (payload.status && payload.status === 'confirmed' && actingUser.role !== 'admin') {
        throw new ApiError(400, 'Status cannot be set to confirmed manually');
    }

    Object.assign(booking, payload);
    await booking.save();
    return booking;
};

const deleteBooking = async (id) => {
    const deleted = await Booking.findByIdAndDelete(id);
    if (!deleted) throw new ApiError(404, 'Booking not found');
    return true;
};

const getMyBookings = async (userId) => {
    const now = new Date();
    const bookings = await Booking.find({ user: userId }).populate('trip');
    const upcoming = bookings.filter((b) => b.trip && b.trip.departureTime > now);
    const past = bookings.filter((b) => b.trip && b.trip.departureTime <= now);
    return { upcoming, past };
};

const getAllBookings = async (user) => {
    let bookings;

    if (user.role === 'admin') {
        // If the user is an admin, fetch all bookings
        bookings = await Booking.find().populate('user trip');
    } else {
        // Otherwise, fetch bookings for the logged-in user
        bookings = await Booking.find({ user: user.id }).populate('trip');
    }

    return bookings;
};


const getTicketData = async (bookingId, userId) => {
    const booking = await Booking.findOne({ _id: bookingId, user: userId }).populate('trip user');
    if (!booking) throw new ApiError(404, 'Booking not found');
    const trip = booking.trip;
    return {
        bookingId: String(booking._id),
        status: booking.status,
        seatCodes: booking.seatCodes,
        totalAmount: booking.totalAmount,
        bookedAt: booking.createdAt,
        user: {
            id: String(booking.user._id),
            name: booking.user.name,
            email: booking.user.email,
        },
        trip: {
            id: String(trip._id),
            from: trip.from,
            to: trip.to,
            departureTime: trip.departureTime,
            arrivalTime: trip.arrivalTime,
            transportType: trip.transportType,
            pricePerSeat: trip.pricePerSeat,
        },
    };
};

module.exports = { createBooking, listAllBookings, getBookingById, updateBooking, deleteBooking, getMyBookings, getTicketData,getAllBookings};