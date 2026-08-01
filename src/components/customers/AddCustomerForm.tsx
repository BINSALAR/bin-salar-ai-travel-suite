"use client";

import { useState } from "react";

export type Customer = {
  id: number;
  name: string;
  phone: string;
  passport: string;
  nationality: string;
  packageName: string;
  travelDate: string;
  status: string;
};

type AddCustomerFormProps = {
  onAddCustomer: (customer: Customer) => void;
};

export default function AddCustomerForm({
  onAddCustomer,
}: AddCustomerFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [passport, setPassport] = useState("");
  const [nationality, setNationality] = useState("");
  const [packageName, setPackageName] = useState("Economy");
  const [travelDate, setTravelDate] = useState("");
  const [status, setStatus] = useState("Pending");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!name || !phone || !passport) {
      alert("Please fill all required fields.");
      return;
    }

    const newCustomer: Customer = {
      id: Date.now(),
      name,
      phone,
      passport,
      nationality,
      packageName,
      travelDate,
      status,
    };

    onAddCustomer(newCustomer);

    setName("");
    setPhone("");
    setPassport("");
    setNationality("");
    setPackageName("Economy");
    setTravelDate("");
    setStatus("Pending");
  }

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        ➕ Add Customer
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-5"
      >

        <input
          type="text"
          placeholder="Customer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          placeholder="Passport Number"
          value={passport}
          onChange={(e) => setPassport(e.target.value)}
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          placeholder="Nationality"
          value={nationality}
          onChange={(e) => setNationality(e.target.value)}
          className="border rounded-lg p-3"
        />

        <select
          value={packageName}
          onChange={(e) => setPackageName(e.target.value)}
          className="border rounded-lg p-3"
        >
          <option>Economy</option>
          <option>Standard</option>
          <option>Premium</option>
          <option>VIP</option>
        </select>

        <input
          type="date"
          value={travelDate}
          onChange={(e) => setTravelDate(e.target.value)}
          className="border rounded-lg p-3"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border rounded-lg p-3"
        >
          <option>Pending</option>
          <option>Confirmed</option>
          <option>Completed</option>
        </select>

        <button
          type="submit"
          className="bg-blue-950 text-white rounded-lg p-3 hover:bg-blue-800"
        >
          Save Customer
        </button>

      </form>

    </div>
  );
}