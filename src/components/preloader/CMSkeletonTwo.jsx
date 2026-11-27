import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const CMSkeletonTwo = ({
  count,
  height,
  width,
  color,
  highlightColor,
  textAlign,
}) => {
  return (
    <div className={textAlign ? "text-right" : "text-center"}>
      <Skeleton
        count={count || 6}
        height={height || 22}
        width={`${width}%` || "100%"}
        // className="bg-gray-200"
        baseColor={color || "#14141f"}
        // direction="left"
        highlightColor={highlightColor || "#232334"}
      />
    </div>
  );
};

export default CMSkeletonTwo;
