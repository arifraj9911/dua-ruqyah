"use client";

import { useState } from "react";
import CategoryPage from "@/components/category/category-page";
import ContentPage from "@/components/content/content-page";
import { SelectedContent } from "@/types/category-props";

export default function Main() {
  const [selectedContent, setSelectedContent] = useState<SelectedContent>({});

  const handleContentChange = (content: SelectedContent) => {
    setSelectedContent(content);
  };

  return (
    <div className="flex min-h-screen">
      <div className="max-w-[320px] w-full border-r p-6 border-[#e1e1e1]">
        <CategoryPage onContentChange={handleContentChange} />
      </div>

      <div className=" flex-1">
        <ContentPage selectedContent={selectedContent} />
      </div>
    </div>
  );
}
