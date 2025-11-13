import Image from "next/image";
import sideLogo from "@/assets/icon/logo.svg";
import home from "@/assets/icon/dua cat.svg";
import category from "@/assets/icon/challange.svg";
import dua from "@/assets/icon/lamp-charge.svg";
import bookmark from "@/assets/icon/Bookmark.svg";
import ruqyah from "@/assets/icon/ruqyah.svg";
import book from "@/assets/icon/Books.svg";
import trophy from "@/assets/icon/challange (1).svg";
import menuBar from "@/assets/icon/challange (2).svg";

export default function Sidebar() {
  const topIcons = [
    { src: home, alt: "home" },
    { src: category, alt: "category" },
    { src: dua, alt: "dua" },
    { src: bookmark, alt: "bookmark" },
    { src: ruqyah, alt: "ruqyah" },
    { src: book, alt: "book" },
  ];

  const bottomIcons = [
    { src: trophy, alt: "trophy" },
    { src: menuBar, alt: "menu" },
  ];

  return (
    <nav className="fixed left-0 top-0 flex flex-col min-h-screen min-w-[100px] items-center py-4 px-3  bg-accent ">
      {/* Logo */}
      <Image src={sideLogo} alt="logo" width={48} height={48} />

      {/* Top Icons */}
      <ul className="mt-14">
        {topIcons.map((icon, index) => (
          <li key={index} className="mb-5">
            <Image src={icon.src} alt={icon.alt} width={40} height={40} />
          </li>
        ))}
      </ul>

      {/* Bottom Icons */}
      <ul className="absolute bottom-0">
        {bottomIcons.map((icon, index) => (
          <li key={index} className={index === 0 ? "mb-5" : ""}>
            <Image src={icon.src} alt={icon.alt} width={40} height={40} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
