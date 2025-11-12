import {
  ChevronDown,
  Eye,
  Languages,
  Palette,
  Settings,
  Type,
  X,
} from "lucide-react";

type SettingProps = {
  isSettingOpen: boolean;
  setIsSettingOpen: (value: boolean) => void;
};

export default function SettingDrawer({
  isSettingOpen,
  setIsSettingOpen,
}: SettingProps) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40  transition-opacity duration-300 z-40 ${
          isSettingOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsSettingOpen(false)}
      ></div>

      {/* Setting Drawer */}
      <div
        className={`fixed top-0 right-0 w-[400px] h-screen bg-accent text-black  shadow-lg z-50 transform transition-transform duration-300 ease-in-out rounded-l-3xl ${
          isSettingOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex justify-between items-center px-6 py-4 b ">
          <h2 className=" font-bold text-2xl flex items-center gap-3">
            {" "}
            <Settings className="mt-1" /> Settings
          </h2>
          <button
            onClick={() => setIsSettingOpen(false)}
            className="hover:opacity-70 transition"
          >
            <X size={24} className="text-primary" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="p-6">
          {/* Language Settings Section */}
          <div className="mb-8">
            <h3 className="text-lg font-medium text-black/70 mb-4 flex items-center gap-3">
              {" "}
              <Languages /> Language Settings
            </h3>

            {/* Selected Language Box */}
            <div className="bg-primary/10 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-primary">
                  Selected Language
                </span>
              </div>
              <div className="text-base font-semibold text-primary">
                English
              </div>
            </div>

            {/* Settings Options */}
            <div className="space-y-4">
              <div className="text-lg font-medium text-black/70 mb-4 flex items-center gap-3">
                <Type size={20} />
                <span>Font Setting</span>
                <ChevronDown className="mt-1 ml-auto" />
              </div>
              <div className="text-lg font-medium text-black/70 mb-4 flex items-center gap-3">
                <Eye size={20} />
                <span>View Setting</span>
                <ChevronDown className="mt-1 ml-auto" />
              </div>
              <div className="text-lg font-medium text-black/70 mb-4 flex items-center gap-3">
                <Palette size={20} />
                <span>Appearance Setting</span>
                <ChevronDown className="mt-1 ml-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
