import Navbar from "../shared/navbar";
import Sidebar from "../shared/sidebar";

export default function Layout() {
  return (
    <div className="flex ">
      <Sidebar />
      <section className="w-full ">
        <Navbar />
      </section>
    </div>
  );
}
