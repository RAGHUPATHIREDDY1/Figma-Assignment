import Button from "../common/Button"

function AnalyticsCard() {
  return (
    <div className="bg-white rounded-lg p-8">
      <p className="text-sm text-gray-500 mb-5">
        ← Back to plans
      </p>

      <h1 className="text-3xl font-bold mb-2">
        Review your details
      </h1>

      <h2 className="text-lg font-semibold mb-8">
        Billing Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <input
          type="text"
          placeholder="Company Name"
          className="border border-gray-200 rounded px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="Email"
          className="border border-gray-200 rounded px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="GST Number"
          className="border border-gray-200 rounded px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="PAN Number"
          className="border border-gray-200 rounded px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="Premise/House no."
          className="border border-gray-200 rounded px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="Street"
          className="border border-gray-200 rounded px-3 py-2 text-sm"
        />

        <select className="border border-gray-200 rounded px-3 py-2 text-sm text-gray-500">
          <option>Select state</option>
        </select>

        <select className="border border-gray-200 rounded px-3 py-2 text-sm text-gray-500">
          <option>Select city</option>
        </select>

        <input
          type="text"
          placeholder="India"
          className="border border-gray-200 rounded px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="Pincode"
          className="border border-gray-200 rounded px-3 py-2 text-sm"
        />
      </div>

      <div className="flex justify-end gap-4 mt-10">
        <button className="px-6 py-2 border rounded text-sm">
          Cancel
        </button>

        <Button text="Save Details" bg="bg-blue-600" />
      </div>
    </div>
  )
}

export default AnalyticsCard