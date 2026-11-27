import { IoClose } from "react-icons/io5";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import React from "react";

const MainModal = ({ children, modalOpen, handleCloseModal }) => {
  return (
    <Dialog as="div" open={modalOpen} onClose={handleCloseModal} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/60 transition duration-300 ease-out data-[closed]:opacity-0"
      />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel
          transition
          className="relative rounded-2xl border border-white/10 bg-[#0c0c16] shadow-2xl shadow-black/60 transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-[closed]:translate-y-3 data-[closed]:scale-95 data-[closed]:opacity-0"
        >
          <button
            type="button"
            aria-label="Close"
            onClick={handleCloseModal}
            className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0c0c16] text-lg text-gray-300 transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92]"
          >
            <IoClose />
          </button>
          {/* Modal Content */}
          <div className="overflow-y-auto max-h-[90vh] p-5 lg:p-8">{children}</div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default MainModal;
