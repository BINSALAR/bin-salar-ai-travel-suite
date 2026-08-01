export type Customer = {
  id: number;
  name: string;
  phone: string;
  passport: string;
  nationality: string;
  packageName: string;
  travelDate: string;
  status: string;
  paymentStatus: string;
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  notes: string;
};

export const customers: Customer[] = [
  {
    id: 1,
    name: "Ahmed Ali",
    phone: "+92 300 1234567",
    passport: "AB1234567",
    nationality: "Pakistan",
    packageName: "Premium",
    travelDate: "2026-10-15",
    status: "Confirmed",
    paymentStatus: "Paid",
    totalAmount: 6500,
    paidAmount: 6500,
    remainingAmount: 0,
    notes: "VIP Customer",
  },

  {
    id: 2,
    name: "Muhammad Usman",
    phone: "+92 301 7654321",
    passport: "CD9876543",
    nationality: "Pakistan",
    packageName: "Economy",
    travelDate: "2026-11-02",
    status: "Pending",
    paymentStatus: "Partial",
    totalAmount: 3200,
    paidAmount: 1500,
    remainingAmount: 1700,
    notes: "Waiting for remaining payment",
  },

  {
    id: 3,
    name: "Abdullah Khan",
    phone: "+92 333 5556677",
    passport: "EF4567891",
    nationality: "Pakistan",
    packageName: "VIP",
    travelDate: "2026-12-20",
    status: "Confirmed",
    paymentStatus: "Paid",
    totalAmount: 9500,
    paidAmount: 9500,
    remainingAmount: 0,
    notes: "Family Package",
  },
];