import { Search } from "lucide-react"

function SearchBar() {
  return (
    <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 w-[350px] bg-white">
      <input
        type="text"
        placeholder="Find influencers to collaborate with"
        className="outline-none text-sm w-full"
      />

      <Search size={18} className="text-gray-500" />
    </div>
  )
}

export default SearchBar