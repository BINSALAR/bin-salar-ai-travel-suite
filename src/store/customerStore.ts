import { Customer } from "@/components/customers/AddCustomerForm";

let customers: Customer[] = [];

export function getCustomers() {
  return customers;
}

export function addCustomer(customer: Customer) {
  customers.push(customer);
}

export function updateCustomer(updatedCustomer: Customer) {
  customers = customers.map((customer) =>
    customer.id === updatedCustomer.id
      ? updatedCustomer
      : customer
  );
}

export function deleteCustomer(id: number) {
  customers = customers.filter(
    (customer) => customer.id !== id
  );
}

export function getCustomerById(id: number) {
  return customers.find(
    (customer) => customer.id === id
  );
}