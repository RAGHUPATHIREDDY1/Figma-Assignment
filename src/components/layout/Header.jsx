import { User, Menu } from "lucide-react"
import SearchBar from "../common/SearchBar"

function Header() {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="flex items-center justify-between">
        <SearchBar />

        <div className="flex items-center gap-4">
          <button className="bg-yellow-400 text-white text-xs px-3 py-1 rounded">
            Upgrade
          </button>

          <button className="bg-blue-600 text-white text-xs px-4 py-1 rounded">
            + Create Campaign
          </button>

          <User size={20} className="text-gray-600" />

          <Menu size={20} className="text-gray-600" />
        </div>
      </div>
    </div>
  )
}

export default Header