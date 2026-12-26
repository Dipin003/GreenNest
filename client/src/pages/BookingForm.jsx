import { useState } from "react";
import { X, CalendarDays } from "lucide-react";
import useBookingStore from "../../stores/bookingStore";

const BookingForm = ({ service, onClose }) => {
    const addBooking = useBookingStore((state) => state.addBooking);

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: "",
        date: "",
        time: "",
        notes: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        addBooking({
            ...formData,
            service: service.title,
            price: service.amount,
        });

        alert("Your gardening service has been booked successfully!");

        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">

                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            Book a Service
                        </h2>
                        <p className="mt-1 text-sm text-green-600">
                            {service.title}
                        </p>
                    </div>

                    <button onClick={onClose} type="button">
                        <X size={24} />
                    </button>
                </div>

                <div className="mb-5 rounded-xl bg-green-50 p-4">
                    <p className="text-sm text-gray-600">Starting Price</p>
                    <p className="text-xl font-bold text-green-700">
                        ₹{service.amount}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <input
                        type="text"
                        name="name"
                        placeholder="Your Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
                    />

                    <input
                        type="tel"
                        name="phone"
                        placeholder="10-digit Mobile Number"
                        value={formData.phone}
                        onChange={handleChange}
                        pattern="[0-9]{10}"
                        maxLength={10}
                        required
                        className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
                    />

                    <textarea
                        name="address"
                        placeholder="Enter your complete address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        rows={3}
                        className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
                    />

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Preferred Date
                        </label>

                        <input
                            type="date"
                            name="date"
                            min={new Date().toISOString().split("T")[0]}
                            value={formData.date}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
                        />
                    </div>

                    <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
                    >
                        <option value="">Select Time Slot</option>
                        <option value="09:00 AM - 11:00 AM">09:00 AM - 11:00 AM</option>
                        <option value="11:00 AM - 01:00 PM">11:00 AM - 01:00 PM</option>
                        <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM</option>
                        <option value="04:00 PM - 06:00 PM">04:00 PM - 06:00 PM</option>
                    </select>

                    <textarea
                        name="notes"
                        placeholder="Additional instructions (optional)"
                        value={formData.notes}
                        onChange={handleChange}
                        rows={2}
                        className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
                    />

                    <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
                    >
                        <CalendarDays size={18} />
                        Confirm Booking
                    </button>

                </form>
            </div>
        </div>
    );
};

export default BookingForm;