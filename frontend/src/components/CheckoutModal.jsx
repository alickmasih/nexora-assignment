const CheckoutModal = ({ receipt, onClose }) => {
  if (!receipt) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Order Confirmed!</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
            >
              ×
            </button>
          </div>

          <div className="border-b pb-4 mb-4">
            <p className="text-gray-600">Order ID: <span className="font-semibold">{receipt.orderId}</span></p>
            <p className="text-gray-600">
              Date: <span className="font-semibold">{new Date(receipt.timestamp).toLocaleString()}</span>
            </p>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold text-gray-800 mb-2">Customer Details:</h3>
            <p className="text-gray-600">Name: {receipt.customerName}</p>
            <p className="text-gray-600">Email: {receipt.customerEmail}</p>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold text-gray-800 mb-2">Items:</h3>
            <div className="space-y-2">
              {receipt.items.map((item, index) => (
                <div key={index} className="flex justify-between text-gray-600">
                  <span>{item.productId.name} × {item.quantity}</span>
                  <span>${(item.productId.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-xl font-semibold text-gray-800">Total:</span>
              <span className="text-2xl font-bold text-blue-600">${receipt.total}</span>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-4">
            <p className="text-green-800 text-sm">
              <span className="font-semibold">Status:</span> {receipt.status}
            </p>
            <p className="text-green-800 text-sm">
              <span className="font-semibold">Payment:</span> {receipt.paymentMethod}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;

