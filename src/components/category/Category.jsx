import { useState } from "react";
import CategoryCard from "@components/category/CategoryCard";
import useUtilsFunction from "@hooks/useUtilsFunction";
import { IoChevronForwardOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";

const Category = ({ categories, categoryError, onClose }) => {
  const router = useRouter();
  const { showingTranslateValue } = useUtilsFunction();
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [hoveredSub, setHoveredSub] = useState(null);

  const categoryList = categories[0]?.children ?? [];

  return (
    <div className="flex max-h-[65vh] bg-[#0c0c16] cursor-pointer overflow-hidden rounded-2xl border border-white/10">
      {/* COL 1 — main categories */}
      <div className="flex flex-col gap-1 p-4 w-56 shrink-0 max-h-[65vh] overflow-y-auto scrollbar-hide border-r border-white/10 bg-white/[0.03]">
        {categoryError ? (
          <p className="text-sm text-red-500 text-center mt-4">
            {categoryError}
          </p>
        ) : (
          categoryList.map((category) => (
            <CategoryCard
              key={category._id}
              id={category._id}
              icon={category.icon}
              onClose={onClose}
              nested={category.children}
              title={showingTranslateValue(category?.name)}
              isHovered={hoveredCategory?._id === category._id}
              onMouseEnter={() => {
                setHoveredCategory(category);
                setHoveredSub(null);
              }}
              onClick={() => {
                const name = showingTranslateValue(category?.name)
                  .toLowerCase()
                  .replace(/[^A-Z0-9]+/gi, "-");
                router.push(`/search?category=${name}&_id=${category._id}`);
                if (onClose) onClose();
              }}
            />
          ))
        )}
      </div>

      {/* COL 2 — sub categories */}
      {hoveredCategory?.children?.length > 0 && (
        <div className="flex flex-col gap-1 p-4 w-80 shrink-0 max-h-[65vh] overflow-y-auto scrollbar-hide border-r border-white/10 bg-[#0c0c16]">
          {hoveredCategory.children.map((sub) => (
            <div
              key={sub._id}
              onMouseEnter={() => setHoveredSub(sub)}
              onClick={() => {
                const name = showingTranslateValue(sub.name)
                  .toLowerCase()
                  .replace(/[^A-Z0-9]+/gi, "-");
                router.push(`/search?category=${name}&_id=${sub._id}`);
                if (onClose) onClose();
              }}
              className={`flex items-center justify-between px-3 py-2 rounded-md text-sm cursor-pointer transition-colors
                ${
                  hoveredSub?._id === sub._id
                    ? "bg-[#8BBB92]/15 text-[#8BBB92]"
                    : "text-gray-300 hover:bg-white/5 hover:text-[#8BBB92]"
                }`}
            >
              <span>{showingTranslateValue(sub.name)}</span>
              {/*Arrow Sub*/}
              {/*{sub.children?.length > 0 && (
                <IoChevronForwardOutline className="text-gray-400 text-xs shrink-0" />
              )}*/}
            </div>
          ))}
        </div>
      )}

      {/* COL 3 — sub-sub categories 
      {hoveredSub?.children?.length > 0 && (
        <div className="flex flex-col gap-1 p-4 flex-1 h-full overflow-y-auto scrollbar-hide bg-gray-50">
          {hoveredSub.children.map((leaf) => (
            <div
              key={leaf._id}
              onClick={() => {
                const name = showingTranslateValue(leaf.name)
                  .toLowerCase()
                  .replace(/[^A-Z0-9]+/gi, "-");
                router.push(`/search?category=${name}&_id=${leaf._id}`);
                if (onClose) onClose();
              }}
              className="px-3 py-2 rounded-md text-sm text-gray-600 hover:text-[#8BBB92] hover:bg-gray-50 cursor-pointer transition-colors"
            >
              {showingTranslateValue(leaf.name)}
            </div>
          ))}
        </div>
      )}*/}
    </div>
  );
};

export default Category;
