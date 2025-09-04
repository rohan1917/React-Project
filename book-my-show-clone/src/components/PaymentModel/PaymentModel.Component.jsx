import React from 'react'
import { Button, Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useState } from 'react'

const PaymentModel = ({setIsOpen, isOpen, price, setPrice}) => {
   function close() {
    setIsOpen(false)
  }

  const launchRazorPay = () =>{
    let options = {
      key: "rzp_test_RDRvqnVAiXUxxX",
      amount: price * 100,
      name: "Rohan Kinnal's Book My Show",
      description: "Movie purchase or rental",
      image: "https://main--cine-library.netlify.app/cinema.png",
      handler: () =>{
        setIsOpen(false);
        alert("Payment Succesfull!")
      },
      theme: {color: "#c4242d"},
    };

    let razorPay = window.Razorpay(options);
    razorPay.open();
  }

  return <>
       <Dialog open={isOpen} as="div" className="relative z-40 focus:outline-none" onClose={close}>
        <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="w-full max-w-md rounded-xl bg-white p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            >
              <DialogTitle as="h3" className="text-base/7 font-medium text-black">
                Please make a payment
              </DialogTitle>
              <p className="mt-2 text-sm/6 text-gray-700">
                Hello Please click the below button to make a payment
              </p>
              <div className="mt-4 flex gap-3">
                <Button
                  className="inline-flex items-center gap-2 rounded-md bg-red-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-red-900 data-open:bg-red-700"
                  onClick={launchRazorPay}
                >
                  Pay ₹{price}
                </Button>
                 <Button
                  className="inline-flex items-center gap-2 rounded-md bg-red-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-red-700 data-open:bg-red-700"
                  onClick={close}
                >
                  Cancel Payment
                </Button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
  </>
}

export default PaymentModel