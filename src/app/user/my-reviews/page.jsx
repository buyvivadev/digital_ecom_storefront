import { redirect } from 'next/navigation';
import { getUserPurchasedProducts } from "@services/ReviewServices";
import MyReviewsScreen from "./MyReviews";

const MyReviews = async ({ searchParams }) => {
  // Reviews are turned off for now: remove this line to bring the page back
  redirect('/user/dashboard');

  const { page } = await searchParams;

  const { reviews, error } = await getUserPurchasedProducts({
    page: Number(page || 1),
    limit: 30,
  });

  // console.log("reviews", reviews, "error", error);

  return (
    <div className="overflow-hidden">
      <MyReviewsScreen error={error} reviews={reviews} />
    </div>
  );
};

export default MyReviews;
