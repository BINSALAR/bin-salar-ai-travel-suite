"use client";

import { useEffect, useState } from "react";
import { Customer } from "./AddCustomerForm";

type EditCustomerFormProps = {
  customer: Customer | null;
  onSave: (customer: Customer) => void;
  onCancel: () => void;
};

export default function EditCustomerForm({
  customer,
  onSave,
  onCancel,
}: EditCustomerFormProps) {
  const [formData, setFormData] = useState<Customer | null>(customer);

  useEffect(() => {
    setFormData(customer);
  }, [customer]);

  if (!formData) return null;

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setFormData((prev) =>
      prev
        ? {
            ...prev,
            [name]: value,
          }
        : prev
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!formData) return;

    onSave(formData);
  }

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Edit Customer
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-5"
      >

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="border rounded-lg p-3"
          placeholder="Customer Name"
        />

        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="border rounded-lg p-3"
          placeholder="Phone Number"
        />

        <input
          name="passport"
          value={formData.passport}
          onChange={handleChange}
          className="border rounded-lg p-3"
          placeholder="Passport Number"
        />

        <input
          name="nationality"
          value={formData.nationality}
          onChange={handleChange}
          className="border rounded-lg p-3"
          placeholder="Nationality"
        />

        <select
          name="packageName"
          value={formData.packageName}
          onChange={handleChange}
          className="border rounded-lg p-3"
        >
          <option>Economy</option>
          <option>Standard</option>
          <option>Premium</option>
          <option>VIP</option>
        </select>

        <input
          type="date"
          name="travelDate"
          value={formData.travelDate}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border rounded-lg p-3"
        >
          <option>Pending</option>
          <option>Confirmed</option>
          <option>Completed</option>
        </select>

        <div className="flex gap-3">

          <button
            type="submit"
            className="bg-blue-900 text-white px-6 py-3 rounded-lg"
          >
            Save Changes
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-500 text-white px-6 py-3 rounded-lg"
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}