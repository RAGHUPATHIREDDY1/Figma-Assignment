function DataTable() {
  return (
    <div className="bg-white rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-6">
        Order Summary
      </h2>

      <div className="border rounded-lg p-5 mb-5">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold">
              ₹4,999
            </h1>

            <p className="text-gray-500 text-sm">
              /month
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-blue-600 font-semibold">
              SELECTED PLAN
            </p>

            <h3 className="font-bold">
              Startup
            </h3>
          </div>
        </div>

        <p className="text-sm text-gray-500 mt-4">
          Includes 5,000 credits/mo.
        </p>
      </div>

      <button className="w-full border border-blue-500 text-blue-600 py-2 rounded-full text-sm mb-6">
        Upgrade to Growth Plan
      </button>

      <div className="border rounded-lg p-4 mb-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-semibold text-sm">
              Wallet Balance
            </h3>

            <p className="text-xs text-gray-500">
              ₹500 available
            </p>
          </div>

          <button className="border px-4 py-1 rounded text-sm">
            Apply
          </button>
        </div>
      </div>

      <div className="border rounded-lg p-4 mb-5">
        <div className="flex justify-between mb-4">
          <h3 className="font-semibold text-sm">
            Apply Coupon
          </h3>

          <span>⌄</span>
        </div>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter coupon code"
            className="border rounded px-3 py-2 text-sm w-full"
          />

          <button className="border px-4 rounded text-sm">
            Apply
          </button>
        </div>

        <div className="border border-blue-500 rounded p-3 flex justify-between items-center mb-3">
          <div>
            <h3 className="font-semibold text-sm">
              WELCOME20
            </h3>

            <p className="text-xs text-gray-500">
              20% off on your first month
            </p>
          </div>

          <input type="radio" checked readOnly />
        </div>

        <div className="border rounded p-3 flex justify-between items-center">
          <div>
            <h3 className="font-semibold text-sm">
              ANNUAL50
            </h3>

            <p className="text-xs text-gray-500">
              50% off on annual plans
            </p>
          </div>

          <input type="radio" />
        </div>
      </div>

      <div className="space-y-3 mb-6 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹14,999.00</span>
        </div>

        <div className="flex justify-between">
          <span>Tax (18% GST)</span>
          <span>₹1,079.64</span>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="font-bold text-lg">
          Total due today
        </h2>

        <h1 className="text-3xl font-bold text-blue-600">
          16,078.64
        </h1>
      </div>

      <button className="w-full bg-blue-600 text-white py-3 rounded font-medium">
        Proceed to Payment
      </button>
    </div>
  )
}

export default DataTable