import Header from "./Header"
import AnalyticsCard from "../dashboard/AnalyticsCard"
import DataTable from "../dashboard/DataTable"

function LayoutWrapper() {
  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AnalyticsCard />
        </div>

        <div>
          <DataTable />
        </div>
      </div>
    </div>
  )
}

export default LayoutWrapper