"use client";

import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const FaqContent = ({ faq }) => {
  const [openFaq, setOpenFaq] = useState(false);

  return (
    <div key={faq.question} className="py-6">
      <button
        onClick={() => setOpenFaq(!openFaq)}
        className="flex w-full items-start justify-between text-left text-gray-100 transition-colors hover:text-[#8BBB92]"
      >
        <span className="text-base font-semibold leading-7">
          {faq.question}
        </span>
        <span className="ml-6 flex h-7 items-center text-[#8BBB92]">
          {openFaq ? (
            <FiMinus className="h-5 w-5" aria-hidden="true" />
          ) : (
            <FiPlus className="h-5 w-5" aria-hidden="true" />
          )}
        </span>
      </button>

      {/* content */}

      <div
        style={{
          height: openFaq ? "auto" : 0,
          transition: "opacity .35s cubic-bezier(0.22, 1, 0.36, 1)",
          visibility: !openFaq ? "hidden" : "visible",
          opacity: !openFaq ? "0" : "1",
        }}
        // className={`${openFaq ? "mb-8" : ""}`}
      >
        <p className="pt-3 text-base leading-7 text-gray-400">
          {faq.answer}
        </p>
      </div>
    </div>
  );
};

export default FaqContent;
