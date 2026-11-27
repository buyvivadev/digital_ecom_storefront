import { Fragment } from "react";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";

//internal imports
import Cart from "@components/cart/Cart";

const CartDrawer = ({ open, setOpen, currency }) => {
  return (
    <Transition show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
        {/* Overlay with opacity transition */}
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/50" />
        </TransitionChild>
        <div className="drawer-content-wrapper">
          <div className="drawer-content">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full">
              <TransitionChild
                as={Fragment}
                enter="transform transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                enterFrom="translate-x-10 translate-y-10 scale-95 opacity-0"
                enterTo="translate-x-0 translate-y-0 scale-100 opacity-100"
                leave="transform transition duration-150 ease-in"
                leaveFrom="translate-x-0 translate-y-0 scale-100 opacity-100"
                leaveTo="translate-x-6 translate-y-6 scale-95 opacity-0"
              >
                <DialogPanel className="pointer-events-auto origin-bottom-right">
                  <Cart setOpen={setOpen} currency={currency} />
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default CartDrawer;
