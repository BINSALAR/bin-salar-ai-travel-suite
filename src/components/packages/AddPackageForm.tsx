"use client";

import { useState } from "react";

export type Package = {
  id: number;
  name: string;
  duration: string;
  price: number;
  status: string;
};

type AddPackageFormProps = {
  onAddPackage: (pkg: Package) => void;
};

export default function AddPackageForm({
  onAddPackage,
}: AddPackageFormProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("7 Days");

  function handleSave() {
    if (!name || !price) {
      alert("Please fill all fields.");
      return;
    }

    const newPackage: Package = {
      id: Date.now(),
      name,
      duration,
      price: Number(price),
      status: "Active",
    };

    onAddPackage(newPackage);

    setName("");
    setPrice("");
    setDuration("7 Days");
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        📦 Add New Umrah Package
      </h2>

      <div className="space-y-5">

        <div>
          <label className="block font-medium mb-2">
            Package Name
          </label>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Economy Gold"
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Price (SAR)
          </label>

          <input
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            type="number"
            placeholder="4200"
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Duration
          </label>

          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option>7 Days</option>
            <option>10 Days</option>
            <option>14 Days</option>
            <option>21 Days</option>
          </select>
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-blue-950 text-white py-3 rounded-lg hover:bg-blue-800"
        >
          💾 Save Package
        </button>

      </div>

    </div>
  );
}