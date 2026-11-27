import { formatPrice } from "@lib/formatPrice";
import useUtilsFunction from "@hooks/useUtilsFunction";
import { useSetting } from "@context/SettingContext";

const Price = ({ product, price, card, currency, originalPrice }) => {
  const { getNumberTwo } = useUtilsFunction();
  const { lang } = useSetting();

  const safePrice = Number(price);
  const safeOriginal = Number(originalPrice);

  return (
    <div className="product-price flex flex-col font-bold">
      {product?.isCombination ? (
        <>
          <span
            className={
              card
                ? "inline-block text-base text-gray-900"
                : "inline-block text-xl"
            }
          >
            {formatPrice(safePrice, currency)}
          </span>

          {safeOriginal > safePrice ? (
            <del
              className={
                card
                  ? "sm:text-sm font-normal text-base text-gray-400 ml-1"
                  : "text-lg font-normal text-gray-400 ml-1"
              }
            >
              {formatPrice(safeOriginal, currency)}
            </del>
          ) : null}
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className={card ? 'text-xl font-bold text-red-400' : 'text-2xl font-bold text-red-400'}>
              {formatPrice(safePrice, currency)}
            </span>
            {safeOriginal > safePrice ? (
              <del className="text-sm font-normal text-gray-400">
                {formatPrice(safeOriginal, currency)}
              </del>
            ) : null}
          </div>
          {safeOriginal > safePrice ? (
            <span className="mt-1.5 inline-flex w-fit items-center rounded-md bg-[#8BBB92]/25 px-2 py-0.5 text-xs font-medium text-[#8BBB92]">
              {lang === 'th' ? 'ประหยัด' : 'Save'} {formatPrice(safeOriginal - safePrice, currency)}
            </span>
          ) : null}
        </>
      )}
    </div>
  );
};

export default Price;
