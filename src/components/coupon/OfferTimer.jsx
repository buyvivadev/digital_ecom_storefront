"use client";

import dynamic from "next/dynamic";
import React from "react";
import { useTimer } from "react-timer-hook";

const pad = (n) => (n < 10 ? `0${n}` : `${n}`);

// Plain countdown text: 03d 12:40:05 (no boxes)
const OfferTimer = ({ expiryTimestamp }) => {
  const { seconds, minutes, hours, days } = useTimer({ expiryTimestamp });

  return (
    <span className="tabular-nums">
      {days > 0 && <span>{pad(days)}d </span>}
      {pad(hours)}:{pad(minutes)}:{pad(seconds)}
    </span>
  );
};

export default dynamic(() => Promise.resolve(OfferTimer), {
  ssr: false,
});
