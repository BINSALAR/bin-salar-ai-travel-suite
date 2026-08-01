"use client";

import { useState } from "react";

export default function AIQuotes() {
  const [quoteGenerated, setQuoteGenerated] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [pilgrims, setPilgrims] = useState(1);
  const [packageType, setPackageType] = useState("Economy");
  const [duration, setDuration] = useState("7 Days");
  const [makkahHotel, setMakkahHotel] = useState("");
  const [madinahHotel, setMadinahHotel] = useState("");
  const [transport, setTransport] = useState("Private Car");
  const [totalPrice, setTotalPrice] = useState(0);

  const generateQuote = () => {
    let pricePerPerson = 0;

    switch (packageType) {
      case "Economy":
        pricePerPerson = 2500;
        break;
      case "Standard":
        pricePerPerson = 4000;
        break;
      case "Premium":
        pricePerPerson = 6000;
        break;
      case "VIP":
        pricePerPerson = 9000;
        break;
      default:
        pricePerPerson = 2500;
    }

    setTotalPrice(pricePerPerson * pilgrims);
    setQuoteGenerated(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-gray-900">
        🕋 AI Umrah Quote Generator
      </h1>

      <p className="mt-3 text-gray-600">
        Create smart Umrah packages for your customers.
      </p>

      <div className="bg-white rounded-xl shadow p-6 mt-8 max-w-xl">

        <label className="block font-medium mb-2">
          Customer Name
        </label>

        <input
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5"
          placeholder="Enter customer name"
        />

        <label className="block font-medium mb-2">
          Number of Pilgrims
        </label>

        <input
          type="number"
          value={pilgrims}
          onChange={(e) => setPilgrims(Number(e.target.value))}
          className="w-full border rounded-lg p-3 mb-5"
        />

        <label className="block font-medium mb-2">
          Package Type
        </label>

        <select
          value={packageType}
          onChange={(e) => setPackageType(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5"
        >
          <option>Economy</option>
          <option>Standard</option>
          <option>Premium</option>
          <option>VIP</option>
        </select>

        <label className="block font-medium mb-2">
          Duration
        </label>

        <select
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5"
        >
          <option>7 Days</option>
          <option>10 Days</option>
          <option>14 Days</option>
          <option>21 Days</option>
        </select>

        <label className="block font-medium mb-2">
          Makkah Hotel
        </label>

        <input
          value={makkahHotel}
          onChange={(e) => setMakkahHotel(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5"
          placeholder="Makkah hotel name"
        />

        <label className="block font-medium mb-2">
          Madinah Hotel
        </label>

        <input
          value={madinahHotel}
          onChange={(e) => setMadinahHotel(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5"
          placeholder="Madinah hotel name"
        />

        <label className="block font-medium mb-2">
          Transport
        </label>

        <select
          value={transport}
          onChange={(e) => setTransport(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5"
        >
          <option>Private Car</option>
          <option>Bus</option>
          <option>Shared Transport</option>
        </select>

        <button
          onClick={generateQuote}
          className="w-full bg-blue-950 text-white py-3 rounded-lg hover:bg-blue-800"
        >
          Generate Umrah Quote 🕋
        </button>

        {quoteGenerated && (
          <div className="bg-blue-50 rounded-xl p-6 mt-8">

            <h2 className="text-xl font-bold">
              🕋 BIN SALAR AI UMRAH QUOTE
            </h2>

            <div className="mt-4 space-y-2 text-gray-700">
              <p><strong>Customer:</strong> {customerName || "N/A"}</p>
              <p><strong>Pilgrims:</strong> {pilgrims}</p>
              <p><strong>Package:</strong> {packageType}</p>
              <p><strong>Duration:</strong> {duration}</p>
              <p><strong>Makkah Hotel:</strong> {makkahHotel || "Not Selected"}</p>
              <p><strong>Madinah Hotel:</strong> {madinahHotel || "Not Selected"}</p>
              <p><strong>Transport:</strong> {transport}</p>
            </div>

            <h3 className="mt-6 text-2xl font-bold text-green-700">
              Total Price: SAR {totalPrice.toLocaleString()}
            </h3>

          </div>
        )}

      </div>

    </div>
  );
}