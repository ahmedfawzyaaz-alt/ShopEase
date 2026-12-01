import { useContext } from "react";
import {
  FaArrowRight,
  FaLock,
  FaRegListAlt,
  FaShippingFast,
} from "react-icons/fa";
import { IoCartOutline, IoCartSharp } from "react-icons/io5";
import { Authutication } from "../../context/AuthContext";

export default function CheckOut() {
  const { cart } = useContext(Authutication);
  const storage = cart?.reduce((acc, current) => {
    return acc + current.price * current.quantity;
  }, 0);
  console.log(cart);
  return (
    <>
      <div className="grid grid-cols-12 gap-3 mx-2">
        <div className="col-span-12 md:col-span-6 lg:col-span-8 rounded-2xl ">
          <div className="border p-3 rounded-2xl">
            <div className="flex justify-between md:mx-5 my-4 items-center">
              <div className="flex gap-3 items-center">
                <span className="py-2 px-3 rounded-full bg-pink-600 text-white font-semibold">
                  1
                </span>
                <span className="text-xl font-bold">Shipping Information</span>
              </div>
              <FaShippingFast size={30} />
            </div>

            <form action="">
              <div className="grid md:grid-cols-2 gap-3 md:mx-5">
                <input
                  type="text"
                  className="py-2.5 border outline-0 rounded-lg placeholder:px-3"
                  placeholder="Full Name"
                />
                <input
                  type="number"
                  className="py-2.5 border outline-0 rounded-lg placeholder:px-3"
                  placeholder="Phone Number"
                />
              </div>

              <div className="grid grid-cols-1 my-3 md:mx-5">
                <input
                  type="email"
                  className="py-2.5 outline-0 border rounded-lg placeholder:px-3"
                  placeholder="Email Address"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-3 md:mx-5">
                <input
                  type="text"
                  className="py-2.5 border outline-0 rounded-lg placeholder:px-3"
                  placeholder="City"
                />
                <select
                  name=""
                  id=""
                  className="py-2.5 border outline-0 rounded-lg invalid:text-gray-400"
                  required
                >
                  <option value="" disabled selected>
                    Country
                  </option>
                  <option value="egypt">Egypt</option>
                  <option value="USA">USA</option>
                  <option value="UK">UK</option>
                  <option value="Saudi Arabia">Saudi Arabia</option>
                  <option value="Qatar">Qatar</option>
                  <option value="Canada">Canada</option>
                  <option value="Germany">Germany</option>
                  <option value="Germany">France</option>
                  <option value="Italy">Italy</option>
                  <option value="Spain">Spain</option>
                  <option value="Turkey">Turkey</option>
                  <option value="Iraq">Iraq</option>
                </select>
              </div>
            </form>
          </div>

          {/* Review Your Orders */}

          <div className="border p-3 rounded-2xl my-4">
            <div className="flex justify-between md:mx-5  my-4 items-center">
              <div className="flex gap-3 items-center">
                <span className="py-2 px-3 rounded-full bg-pink-600 text-white font-semibold">
                  2
                </span>
                <span className="text-xl font-bold">Review Your Order</span>
              </div>
              <FaRegListAlt size={30} />
            </div>

            <div className="flex gap-3 bg-pink-200 md:mx-5 py-2 px-3 border-2 border-pink-400 rounded ">
              <input type="radio" className="scale-160 accent-pink-600" />
              <span>
                Please review your order details before placing the order
              </span>
            </div>

            <div className="flex gap-3 items-center mx-[65px] my-3">
              <input type="checkbox" className="scale-160 accent-pink-600" />
              <p className="m-0">
                I agree to the{" "}
                <span className="underline text-pink-600">
                  terms and conditions
                </span>
              </p>
            </div>

            <div className="w-full">
              <button className="flex gap-2 justify-center items-center bg-pink-600 w-full  text-white py-2 rounded">
                <IoCartOutline size={30} />
                <span className="font-bold text-xl">Place Order</span>
                <FaArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-4 md:h-screen h-[400px] overflow-y-auto">
          <div className="flex gap-3 bg-pink-200 items-center p-3 rounded ">
            <IoCartSharp size={25} className="text-pink-600" />
            <span className="text-xl font-bold">Order Summary</span>
          </div>

          {cart?.map((item) => (
            <>
              <div className="flex gap-3 my-3 mx-3 ">
                {/* image */}
                <div className="w-25 h-20 overflow-hidden bg-pink-200 rounded">
                  <img
                    src={item.image}
                    alt=""
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Text Body */}

                <div className="flex justify-between items-center w-full">
                  <div>
                    <p className="m-0 font-semibold my-2">{item.title}</p>
                    <span className="font-semibold py-1 px-3 bg-pink-100 rounded-full">
                      qty: {item.quantity}
                    </span>
                  </div>

                  <p className="m-0 font-bold">{item.price}$</p>
                </div>
              </div>

              <div className="border"></div>
            </>
          ))}

          <div className="mx-4 flex flex-col gap-2 my-2">
            <div className="flex justify-between">
              <span className="text-xl font-semibold">subtotal</span>
              <span className="font-bold">{storage}$</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xl font-semibold">Shipping</span>
              <span className="text-pink-600 font-bold">Free</span>
            </div>
          </div>

          <div className="border"></div>

          <div className="mx-2 my-3">
            <div className="flex justify-between mx-3">
              <span className="text-xl font-bold">Total</span>
              <span className="text-2xl text-pink-600 font-bold">
                {storage}$
              </span>
            </div>
          </div>

          <div className="bg-pink-200 flex p-2 items-center gap-3 md:mx-3 rounded">
            <span className="py-3 px-3 bg-pink-600 rounded-full">
              <FaLock size={25} className="text-white" />
            </span>
            <div>
              <div>
                <p className="m-0 text-lg font-bold">
                  Your information is safe and secure
                </p>
                <p className="m-0 text-gray-600">we use industry-standard encryption</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
