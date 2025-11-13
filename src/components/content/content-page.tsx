"use client";

import { SelectedContent } from "@/types/category-props";
import Image from "next/image";

interface ContentPageProps {
  selectedContent: SelectedContent;
}

export default function ContentPage({ selectedContent }: ContentPageProps) {
  const { category, subCategory, dua } = selectedContent;

  // If nothing is selected, show a default state
  if (!category) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        <div className="text-center">
          <div className="text-6xl mb-4">📖</div>
          <h2 className="text-xl font-semibold mb-2">
            Welcome to Dua Collection
          </h2>
          <p>Select a category, subcategory, or dua to view content</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="">
        {/* Header Section */}
        <div className="mb-8 bg-accent">
          <div className="flex items-center gap-4 mb-4 px-6 py-8">
            
            <div>
              <h1 className="text-lg font-bold text-primary">
                Category: 
                <span className="font-normal ml-2">{category.title}</span>
              </h1>
              {/* {subCategory && (
                <p className="text-lg text-green-600 font-semibold mt-1">
                  {subCategory.name}
                </p>
              )} */}
            </div>
          </div>

          {/* Section Separator */}
          <div className=" px-6 pb-4">
            <div className="flex items-center gap-2 text-sm text-primary">
              <span className="font-bold">Section:</span>
              <span className="font-medium text-black/70">
                {subCategory?.name || "Select a section"}
              </span>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {dua ? (
            // Individual Dua View - Show specific dua content
            <div className="  ">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-primary mb-6 pb-2 border-b">
                  {dua.title}
                </h2>

                {/* Arabic Dua */}
                <div className="text-right mb-6">
                  <div className="text-2xl leading-loose font-arabic mb-4">
                    {dua.arabic}
                  </div>
                </div>

                {/* Translation */}
                <div className="border-l-4 border-green-500 pl-4 mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Translation
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    {dua.translation}
                  </p>
                </div>

                {/* Reference */}
                {dua.reference && (
                  <div className="text-sm pt-12">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Reference
                    </h4>
                    <p className="text-gray-700">{dua.reference}</p>
                  </div>
                )}
              </div>
            </div>
          ) : subCategory ? (
            // Subcategory View - Show all duas in this subcategory
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Duas in {subCategory.name}
              </h3>

              {subCategory.duas.length > 0 ? (
                <div className="space-y-4">
                  {subCategory.duas.map((duaItem) => (
                    <div
                      key={duaItem.id}
                      className="p-6 border border-gray-200 rounded-lg hover:border-green-500 transition-colors cursor-pointer bg-white"
                    >
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {duaItem.title}
                      </h4>
                      <div className="text-right mb-3">
                        <p className="text-lg font-arabic text-gray-700">
                          {duaItem.arabic}
                        </p>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {duaItem.translation}
                      </p>
                      {duaItem.reference && (
                        <p className="text-xs text-gray-500 mt-2">
                          Reference: {duaItem.reference}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No duas available in this subcategory</p>
                </div>
              )}
            </div>
          ) : (
            // Category View - Show all subcategories
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Subcategories in {category.title}
              </h3>

              {category.subCategories.length > 0 ? (
                <div className="grid gap-4">
                  {category.subCategories.map((subCat) => (
                    <div
                      key={subCat.id}
                      className="p-6 border border-gray-200 rounded-lg hover:border-green-500 transition-colors cursor-pointer bg-white"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">
                            {subCat.name}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {subCat.duas.length} Duas
                          </p>
                        </div>
                        <div className="text-green-600">
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      </div>

                      {/* Show first few duas as preview */}
                      {subCat.duas.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {subCat.duas.slice(0, 2).map((duaItem) => (
                            <div
                              key={duaItem.id}
                              className="text-sm text-gray-500 border-l-2 border-green-200 pl-2"
                            >
                              {duaItem.title}
                            </div>
                          ))}
                          {subCat.duas.length > 2 && (
                            <div className="text-xs text-gray-400">
                              +{subCat.duas.length - 2} more duas...
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No subcategories available</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
