"use client";

import { useMemo, useState } from "react";

import AddCustomerForm, {
  Customer,
} from "@/components/customers/AddCustomerForm";

import CustomerTable from "@/components/customers/CustomerTable";
import EditCustomerForm from "@/components/customers/EditCustomerForm";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  function handleAddCustomer(customer: Customer) {
    setCustomers((prev) => [...prev, customer]);
  }

  function handleEditCustomer(customer: Customer) {
    setEditingCustomer(customer);
  }

  function handleSaveCustomer(updatedCustomer: Customer) {
    setCustomers((prev) =>
      prev.map((customer) =>
        customer.id === updatedCustomer.id
          ? updatedCustomer
          : customer
      )
    );

    setEditingCustomer(null);
  }

  function handleCancelEdit() {
    setEditingCustomer(null);
  }

  function handleDeleteCustomer(customer: Customer) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${customer.name}"?`
    );

    if (!confirmed) return;

    setCustomers((prev) =>
      prev.filter((item) => item.id !== customer.id)
    );

    if (
      editingCustomer &&
      editingCustomer.id === customer.id
    ) {
      setEditingCustomer(null);
    }
  }

  const filteredCustomers = useMemo(() => {
    const value = search.toLowerCase();

    return customers.filter((customer) => {
      return (
        customer.name.toLowerCase().includes(value) ||
        customer.phone.toLowerCase().includes(value) ||
        customer.packageName.toLowerCase().includes(value) ||
        customer.status.toLowerCase().includes(value)
      );
    });
  }, [customers, search]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-gray-900">
        Customers
      </h1>

      <p className="mt-3 text-gray-600">
        Manage all your Umrah customers from one place.
      </p>

      <div className="bg-white rounded-xl shadow p-6 mt-8">

        <input
          type="text"
          placeholder="Search customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg p-3"
        />

      </div>

      <AddCustomerForm
        onAddCustomer={handleAddCustomer}
      />

      {editingCustomer && (
        <EditCustomerForm
          customer={editingCustomer}
          onSave={handleSaveCustomer}
          onCancel={handleCancelEdit}
        />
      )}

      <CustomerTable
        customers={filteredCustomers}
        onEdit={handleEditCustomer}
        onDelete={handleDeleteCustomer}
      />

    </div>
  );
}