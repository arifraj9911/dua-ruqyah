import { Search } from "lucide-react";

export default function CategorySearch() {
  return (
    <div className="sticky top-0 z-10 py-3"> 
      <div className="relative">
        <Search className="text-black/50 absolute top-3 left-4" />
        <input
          type="text"
          placeholder="Search By Category"
          className="py-2.5 px-12 w-full font-semibold text-black/50 rounded-4xl border border-gray-200 bg-[#f7f7f7] focus:outline-none"
        />
      </div>
    </div>
  );
}