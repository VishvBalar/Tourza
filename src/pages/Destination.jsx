import React from "react";
import { useParams } from "react-router-dom";
const img = "https://picsum.photos/seed/destdetail/1200/600";

export default function Destination(){
  const { id } = useParams();

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 pt-32">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="rounded-xl overflow-hidden shadow">
            <img src={img} alt="hero" className="w-full h-64 object-cover" />
            <div className="p-6 bg-white">
              <h1 className="text-2xl font-bold">Swiss Alps Retreat — {id}</h1>
              <p className="mt-4 text-gray-600">Longer description of the trip, highlights and itinerary.</p>
            </div>
          </div>
        </div>

        <aside className="bg-white rounded-xl p-6 shadow">
          <h3 className="font-semibold">Send Enquiry</h3>
          <form className="mt-4 space-y-3">
            <input placeholder="Name" className="w-full border px-3 py-2 rounded" />
            <input placeholder="Email" className="w-full border px-3 py-2 rounded" />
            <input placeholder="Phone" className="w-full border px-3 py-2 rounded" />
            <textarea placeholder="Message" className="w-full border px-3 py-2 rounded h-24" />
            <button className="w-full bg-yellow-500 text-blue-900 px-4 py-2 rounded">Send Enquiry</button>
          </form>
        </aside>
      </div>
    </main>
  )
}
