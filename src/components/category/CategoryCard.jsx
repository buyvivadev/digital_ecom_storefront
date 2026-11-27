import Image from "next/image";
import { IoChevronForwardOutline } from "react-icons/io5";

const CategoryCard = ({
  title,
  icon,
  nested,
  id,
  isHovered,
  onMouseEnter,
  onClose,
  onClick,
}) => {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      className={`flex items-center gap-3 px-2 py-3 rounded-md cursor-pointer transition-colors w-full 
        ${
          isHovered
            ? "bg-[#8BBB92]/15 text-[#8BBB92]"
            : "hover:bg-white/5 text-gray-300"
        }`}
    >
      {icon ? (
        <Image
          src={icon}
          width={16}
          height={16}
          alt="Category"
          className="shrink-0"
        />
      ) : (
        <Image
          src="https://res.cloudinary.com/ahossain/image/upload/v1655097002/placeholder_kvepfp.png"
          width={16}
          height={16}
          alt="category"
          className="shrink-0"
        />
      )}

      <span className="text-sm font-medium flex-1 truncate">{title}</span>

      {nested?.length > 0 && (
        <IoChevronForwardOutline
          className={`text-xs shrink-0 ${isHovered ? "text-[#8BBB92]" : "text-gray-400"}`}
        />
      )}
    </div>
  );
};

export default CategoryCard;
