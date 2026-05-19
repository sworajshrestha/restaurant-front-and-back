"use client";
import { useState } from "react";

export default function ReservationPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="py-20 min-h-[60vh] flex items-center justify-center bg-zinc-50">
        <div className="bg-white p-8 rounded-xl shadow-sm text-center max-w-md w-full mx-4">
          <div className="text-5xl mb-4">✅</div>
          <h1 className="text-2xl font-bold mb-2">Request Received!</h1>
          <p className="text-zinc-600 mb-6">We have received your reservation request. Our team will review it and get back to you shortly.</p>
          <button onClick={() => setStatus("idle")} className="text-red-600 hover:underline font-medium">Make another reservation</button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 min-h-[80vh] bg-zinc-50">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white p-8 rounded-xl shadow-sm">
          <h1 className="text-3xl font-bold mb-2 text-center">Book a Table</h1>
          <p className="text-zinc-500 text-center mb-8">Submit a request and we'll confirm your booking soon.</p>

          {status === "error" && (
            <div className="bg-red-50 text-red-600 p-4 rounded mb-6 text-center">
              Failed to submit request. Please try again later.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Name *</label>
                <input required name="name" type="text" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Email *</label>
                <input required name="email" type="email" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none" />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Phone *</label>
                <input required name="phone" type="tel" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Date *</label>
                <input required name="date" type="date" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Time *</label>
                <input required name="time" type="time" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">Number of Guests *</label>
              <select required name="guests" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none bg-white">
                {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n===1 ? 'Guest' : 'Guests'}</option>)}
                <option value="11">More than 10 (Contact us)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">Special Requests (Optional)</label>
              <textarea name="notes" rows={3} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"></textarea>
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-medium text-lg py-3 rounded-lg transition disabled:opacity-50"
            >
              {status === "submitting" ? "Submitting..." : "Request Reservation"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
