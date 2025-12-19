import React from "react";

export default function Enquiry(){
  return (
    <main className="max-w-3xl mx-auto px-6 py-12 pt-32">
      <div className="bg-white rounded-xl p-8 shadow">
        <h1 className="text-2xl font-bold">Start Your Journey</h1>
        <p className="text-gray-600 mt-2">Fill the form and we'll get back to you shortly.</p>
        <form className="mt-6 space-y-4">
          <input placeholder="Name" className="w-full border px-3 py-2 rounded" />
          <input placeholder="Email" className="w-full border px-3 py-2 rounded" />
          <input placeholder="Phone" className="w-full border px-3 py-2 rounded" />
          <select className="w-full border px-3 py-2 rounded">
            <option>Destination interest</option>
            <option>Swiss Alps</option>
          </select>
          <textarea placeholder="Message" className="w-full border px-3 py-2 rounded h-28" />
          <div>
            <button className="bg-yellow-500 text-blue-900 px-4 py-2 rounded font-semibold">Submit Enquiry</button>
          </div>
        </form>
      </div>
    </main>
  )
}
