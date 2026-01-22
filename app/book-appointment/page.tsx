"use client";

import { useState } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';

export default function DemoCalendar() {
  const [date, setDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState("");

  const times = [
    "09:00 AM", "10:00 AM", "11:00 AM",
    "01:00 PM", "02:00 PM", "03:00 PM"
  ];

  const handleBook = () => {
    alert(`Appointment booked on ${date.toDateString()} at ${selectedTime}`);
  };

  return (
    <main className="min-h-screen bg-[#1a264c] flex flex-col items-center justify-center px-6 py-12 text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">Silvermist Demo Booking</h1>

      <Calendar
        onChange={setDate}
        value={date}
        className="bg-white rounded-xl text-black mb-6 shadow-lg p-2"
      />

      <div className="flex flex-col gap-4 mb-6">
        <span className="font-semibold text-lg">Select a Time:</span>
        <div className="flex flex-wrap gap-2">
          {times.map((time) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`px-4 py-2 rounded-lg font-medium ${
                selectedTime === time ? "bg-green-500 text-white" : "bg-white text-black"
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleBook}
        className="bg-green-500 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:bg-green-600 transition"
      >
        Book Appointment
      </button>

      {selectedTime && (
        <p className="mt-4 text-center">
          Selected: {date.toDateString()} at {selectedTime}
        </p>
      )}
    </main>
  );
}
