import Navbar from "../shared/navbar";
import Sidebar from "../shared/sidebar";
import CategoryLayout from "./main/category";
import ContentLayout from "./main/content";

export default function Layout() {
  return (
    <div className="flex ">
      <Sidebar />
      <section className="w-full flex-1 ml-[100px] bg-background">
        <Navbar />

        {/* category + content */}
        <div className="flex min-h-screen">
          <CategoryLayout />
          <ContentLayout />
        </div>
      </section>
    </div>
  );
}
