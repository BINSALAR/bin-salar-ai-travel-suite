import { customers } from "@/data/customers";

type PageProps = {
  params: {
    id: string;
  };
};

export default function CustomerDetailsPage({
  params,
}: PageProps) {
  const customerId = Number(params.id);

  const customer = customers.find(
    (item) => item.id === customerId
  );

  if (!customer) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-red-600">
            Customer Not Found
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="bg-white rounded-xl shadow-lg p-8 max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          Customer Profile
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="border rounded-xl p-6">

            <h2 className="text-xl font-bold mb-5">
              Personal Information
            </h2>

            <p><strong>Name:</strong> {customer.name}</p>
            <p><strong>Phone:</strong> {customer.phone}</p>
            <p><strong>Passport:</strong> {customer.passport}</p>
            <p><strong>Nationality:</strong> {customer.nationality}</p>

          </div>

          <div className="border rounded-xl p-6">

            <h2 className="text-xl font-bold mb-5">
              Travel Information
            </h2>

            <p><strong>Package:</strong> {customer.packageName}</p>
            <p><strong>Travel Date:</strong> {customer.travelDate}</p>
            <p><strong>Status:</strong> {customer.status}</p>

          </div>

          <div className="border rounded-xl p-6">

            <h2 className="text-xl font-bold mb-5">
              Payment Summary
            </h2>

            <p><strong>Payment Status:</strong> {customer.paymentStatus}</p>
            <p><strong>Total Amount:</strong> SAR {customer.totalAmount}</p>
            <p><strong>Paid:</strong> SAR {customer.paidAmount}</p>
            <p><strong>Remaining:</strong> SAR {customer.remainingAmount}</p>

          </div>

          <div className="border rounded-xl p-6">

            <h2 className="text-xl font-bold mb-5">
              Notes
            </h2>

            <p>{customer.notes}</p>

          </div>

        </div>

      </div>

    </div>
  );
}