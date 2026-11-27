import { useState } from "react";
import { useCart } from "react-use-cart";
import { notifyError, notifySuccess } from "@utils/toast";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const getPrice = (product) => {
  if (product?.variants?.length > 0) {
    return product?.variants?.[0]?.price || 0;
  }
  return product?.prices?.price || product?.price || 0;
};

const getStock = (product) => {
  if (product?.variants?.length > 0) {
    return product?.variants?.[0]?.quantity || 0;
  }
  return product?.stock || 0;
};

const getTitle = (product) => {
  return (
    product?.title?.en ||
    product?.title?.th ||
    product?.title ||
    product?.name?.en ||
    product?.name?.th ||
    product?.name ||
    product?.productName ||
    "No name"
  );
};

const useAddToCart = () => {
  const [item, setItem] = useState(1);
  const { addItem, items, updateItemQuantity, totalItems } = useCart();
  const { data: session } = useSession();
  const router = useRouter();

  // returns true when the item was added, false otherwise
  const handleAddItem = (product, quantity = 1) => {
    if (!session) {
      router.push(`/auth/login?from=${window.location.pathname}`);
      return false;
    }
    const qty = Number(quantity) || 1;
    const productId = product?.id || product?._id;

    const stock = product?.stock ?? getStock(product);
    const price = product?.price ?? getPrice(product);
    const title = getTitle(product);

    const normalizedProduct = {
      id: productId,
      price,
      title,
      slug: typeof product?.slug === "object" ? product.slug?.en : product.slug,
      image: Array.isArray(product?.image) ? product.image[0] : product.image,
      // digital products need no shipping address (checkout decides from this flag)
      isDigital: Boolean(product?.isDigital),
      // keep the chosen combination ({ attributeId: valueId }) so the API can decrement its QUANTITY
      ...(product?.variant && Object.keys(product.variant).length > 0
        ? { variant: product.variant }
        : {}),
    };

    const existing = items.find((i) => i.id === productId);

    if (existing) {
      const newQty = existing.quantity + qty;

      if (newQty <= stock) {
        updateItemQuantity(productId, newQty);
        notifySuccess(`${qty} ${title} added to cart!`);
        return true;
      }
      notifyError("Insufficient stock!");
      return false;
    }

    if (qty <= stock) {
      addItem(normalizedProduct, qty);
      notifySuccess(`${qty} ${title} added to cart!`);
      return true;
    }
    notifyError("Insufficient stock!");
    return false;
  };

  const handleIncreaseQuantity = (item) => {
    const productId = item?.id;
    const existing = items.find((i) => i.id === productId);

    if (!existing) return;

    updateItemQuantity(productId, existing.quantity + 1);
  };

  const handleDecreaseQuantity = (item) => {
    const productId = item?.id;
    const existing = items.find((i) => i.id === productId);

    if (!existing) return;

    const newQty = existing.quantity - 1;

    if (newQty <= 0) {
      updateItemQuantity(productId, 0);
    } else {
      updateItemQuantity(productId, newQty);
    }
  };

  return {
    item,
    setItem,
    totalItems,
    handleAddItem,
    handleIncreaseQuantity,
    handleDecreaseQuantity,
  };
};

export default useAddToCart;
