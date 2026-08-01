"use client";

import Link from "next/link";
import { Customer } from "./AddCustomerForm";

type CustomerTableProps = {
  customers: Customer[];
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
};

export default function CustomerTable({
  customers,
  onEdit,
  onDelete,
}: CustomerTableProps) {
  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Customer List
      </h2>

      {customers.length === 0 ? (

        <p className="text-gray-500">
          No customers found.
        </p>

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full border-collapse">

            <thead>

              <tr className="bg-gray-100 border-b">

                <th className="text-left p-3">
                  Name
                </th>

                <th className="text-left p-3">
                  Phone
                </th>

                <th className="text-left p-3">
                  Passport
                </th>

                <th className="text-left p-3">
                  Package
                </th>

                <th className="text-left p-3">
                  Travel Date
                </th>

                <th className="text-left p-3">
                  Status
                </th>

                <th className="text-center p-3">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {customers.map((customer) => (

                <tr
                  key={customer.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-3">
                    {customer.name}
                  </td>

                  <td className="p-3">
                    {customer.phone}
                  </td>

                  <td className="p-3">
                    {customer.passport}
                  </td>

                  <td className="p-3">
                    {customer.packageName}
                  </td>

                  <td className="p-3">
                    {customer.travelDate}
                  </td>

                  <td className="p-3">
                    {customer.status}
                  </td>

                  <td className="p-3">

                    <div className="flex justify-center gap-2">

                      <Link
                        href={`/customers/${customer.id}`}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                      >
                        View
                      </Link>

                      <button
                        onClick={() => onEdit(customer)}
                        className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => onDelete(customer)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}