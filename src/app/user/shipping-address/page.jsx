import React from "react";

//internal imports
import { getShippingAddress } from "@services/CustomerServices";
import SessionExpiredRedirect from "@components/auth/SessionExpiredRedirect";
import { isSessionExpired } from "@lib/sessionExpired";
import UpdateShippingAddress from "./UpdateShippingAddress";

const Shipping = async ({ searchParams }) => {
  const { id } = await searchParams;
  const { shippingAddress, error } = await getShippingAddress({
    id: id || "",
  });

  // console.log("getShippingAddress", shippingAddress);
  // console.log("param::", id);
  const defaultAddress = Array.isArray(shippingAddress)
    ? shippingAddress[0]
    : shippingAddress;

  return (
    <>
      {isSessionExpired(error) && <SessionExpiredRedirect />}
      <UpdateShippingAddress shippingAddress={defaultAddress} error={error} />
    </>
  );
};

export default Shipping;
