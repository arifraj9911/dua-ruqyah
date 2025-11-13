"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { duaCategories } from "@/data/category-data";
import CategorySearch from "../ui/category-search";
import Image from "next/image";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Dua, DuaCategory, SubCategory } from "@/types/category-props";

interface CategoryPageProps {
  onContentChange: (content: any) => void;
}

export default function CategoryPage({ onContentChange }: CategoryPageProps) {
  const [expandedCategories, setExpandedCategories] = useState<
    Record<number, boolean>
  >({});
  const [expandedSubCategories, setExpandedSubCategories] = useState<
    Record<number, boolean>
  >({});

  const calculateTotalDuas = (category: any) => {
    return category.subCategories.reduce(
      (total: number, sub: { duas: any[] }) => total + sub.duas.length,
      0
    );
  };

  const toggleCategory = (categoryId: number) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const toggleSubCategory = (subCategoryId: number) => {
    setExpandedSubCategories((prev) => ({
      ...prev,
      [subCategoryId]: !prev[subCategoryId],
    }));
  };

  const handleCategoryClick = (category: DuaCategory) => {
    onContentChange({
      category: category,
    });
  };

  const handleSubCategoryClick = (
    category: DuaCategory,
    subCategory: SubCategory
  ) => {
    onContentChange({
      category: category,
      subCategory: subCategory,
    });
  };

  const handleDuaClick = (
    category: DuaCategory,
    subCategory: SubCategory,
    dua: Dua
  ) => {
    onContentChange({
      category: category,
      subCategory: subCategory,
      dua: dua,
    });
  };

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      <CategorySearch />

      <div className="flex-1 overflow-y-auto py-4">
        <div className="space-y-2">
          {duaCategories.map((category) => (
            <div key={category.id} className="">
              {/* Category Header */}
              <div
                onClick={() => {
                  toggleCategory(category.id);
                  handleCategoryClick(category);
                }}
                className="flex items-start gap-3 py-4 px-2 rounded-xl cursor-pointer hover:bg-accent transition-colors"
              >
                <div className="text-3xl shrink-0">
                  <Image
                    src={category.image}
                    alt={category.title}
                    width={40}
                    height={40}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-900 mb-1">
                    {category.title}
                  </h3>
                  <div className="text-xs text-gray-500 flex items-center gap-2">
                    <span>{category.subCategories.length} Subcategories</span>
                    <span>|</span>
                    <span>{calculateTotalDuas(category)} Duas</span>
                  </div>
                </div>
                <div className="shrink-0 text-gray-400">
                  {expandedCategories[category.id] ? (
                    <ChevronDown size={20} />
                  ) : (
                    <ChevronRight size={20} />
                  )}
                </div>
              </div>

              {/* Subcategories */}
              {expandedCategories[category.id] && (
                <div className="">
                  {category.subCategories.map((subCategory) => (
                    <div key={subCategory.id} className="">
                      {/* Subcategory Header */}
                      <div
                        onClick={() => {
                          toggleSubCategory(subCategory.id);
                          handleSubCategoryClick(category, subCategory);
                        }}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer hover:bg-accent transition-colors"
                      >
                        <div className="shrink-0 text-gray-400">
                          {expandedSubCategories[subCategory.id] ? (
                            <ChevronDown size={16} />
                          ) : (
                            <ChevronRight size={16} />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-primary font-semibold">
                            {subCategory.name}
                          </p>
                        </div>
                      </div>

                      {/* Duas List */}
                      {expandedSubCategories[subCategory.id] && (
                        <div className="pl-11 py-1">
                          {subCategory.duas.length > 0 ? (
                            subCategory.duas.map((dua) => (
                              <div
                                onClick={() =>
                                  handleDuaClick(category, subCategory, dua)
                                }
                                key={dua.id}
                                className="py-1 cursor-pointer"
                              >
                                <h4 className="text-sm font-medium text-black/75 hover:text-primary/70 mb-1">
                                  {dua.title}
                                </h4>
                              </div>
                            ))
                          ) : (
                            <p className="text-sm text-gray-500 py-2">
                              No duas available
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
