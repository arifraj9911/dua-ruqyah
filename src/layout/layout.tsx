import Navbar from "../components/shared/navbar";
import Sidebar from "../components/shared/sidebar";
import Main from "./main/main";

export default function Layout() {
  return (
    <div className="flex ">
      <Sidebar />
      <section className="w-full flex-1 ml-[100px] bg-background">
        <Navbar />

        {/* category + content */}
        <Main />
      </section>
    </div>
  );
}
