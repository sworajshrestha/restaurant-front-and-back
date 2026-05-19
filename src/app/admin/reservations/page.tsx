"use client";
import { useState, useEffect } from "react";

type Reservation = {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  status: string;
  notes: string | null;
};

export default function AdminReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);

  useEffect(() => {
    fetch("/api/reservations")
      .then((res) => res.json())
      .then((data) => setReservations(data));
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/reservations/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setReservations(reservations.map(r => r.id === id ? { ...r, status } : r));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Reservations</h1>
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Date & Time</th>
              <th className="p-4 text-left">Guests</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="p-4">
                  <div>{r.name}</div>
                  <div className="text-sm text-gray-500">{r.email}</div>
                  <div className="text-sm text-gray-500">{r.phone}</div>
                </td>
                <td className="p-4">
                  <div>{new Date(r.date).toLocaleDateString()}</div>
                  <div className="text-sm text-gray-500">{r.time}</div>
                </td>
                <td className="p-4">{r.guests}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-sm ${r.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : r.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {r.status}
                  </span>
                </td>
                <td className="p-4 space-x-2">
                  {r.status === 'pending' && (
                    <>
                      <button onClick={() => updateStatus(r.id, 'approved')} className="text-green-600 hover:underline">Approve</button>
                      <button onClick={() => updateStatus(r.id, 'rejected')} className="text-red-600 hover:underline">Reject</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {reservations.length === 0 && (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">No reservations found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
