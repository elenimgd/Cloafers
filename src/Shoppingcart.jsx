import { useState } from "react";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";

export default function ShoppingCart({ cart, setCart }) {
  const [step, setStep] = useState(2); // Start at LOGIN
  const [billingType, setBillingType] = useState("receipt");
  const [useSameAddress, setUseSameAddress] = useState(true);
  const [giftOption, setGiftOption] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isEmpty = (val) => !val || val.trim() === "";

  // CART TOTALS 
  const subtotal = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const tax = subtotal * 0.2;
  const total = subtotal + tax;

  // CART ACTIONS
  const increaseQty = (id, size) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.selectedSize === size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };
  const decreaseQty = (id, size) => {
    setCart(
      cart.map((item) => {
        if (item.id === id && item.selectedSize === size) {
          const qty = item.quantity - 1;
          return { ...item, quantity: qty > 0 ? qty : 1 };
        }
        return item;
      })
    );
  };
  const removeItem = (id, size) => {
    setCart(cart.filter((item) => !(item.id === id && item.selectedSize === size)));
  };

  // FORM 
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    city: "",
    country: "Greece",
    address: "",
    postalCode: "",
    phone: "",
    email: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // validation
    const missing = Object.keys(formData).some((key) => isEmpty(formData[key]));
    if (!missing) {
      alert("Continue to payment");
    }
  };

  return (
    <div className="pt-32 mb-20 px-6 md:px-16 flex flex-col md:flex-row justify-between items-start gap-12">
      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2">
        {/* Steps */}
        <ol className="flex justify-start space-x-10 text-sm font-medium mb-16">
          {["CART", "LOGIN", "PERSONAL DETAILS", "PAYMENT"].map((label, i) => {
            const stepNumber = i + 1;
            return (
              <li
                key={label}
                className={`${
                  step === stepNumber ? "text-black font-semibold" : "text-gray-400"
                }`}
              >
                {stepNumber}. {label}
              </li>
            );
          })}
        </ol>

        {/* Step 1 - Cart placeholder */}
        {step === 1 && <p>Cart placeholder</p>}

        {/* Step 2 - LOGIN */}
        {step === 2 && (
          <>
            <input
              type="email"
              placeholder="email@example.com"
              className="w-full max-w-md border-b border-gray-400 bg-transparent py-3 text-sm focus:outline-none focus:border-black"
            />
            <button
              onClick={() => setStep(3)} // Go to Personal Details after login
              className="w-full max-w-md mt-8 bg-black text-white text-sm py-4 tracking-wide hover:bg-gray-800 transition-colors"
            >
              CONTINUE TO SHIPPING DETAILS
            </button>
            <p className="text-center text-gray-500 text-sm mt-8">OR CONNECT WITH</p>
          </>
        )}

        {/* Step 3 - Billing + Personal Details */}
        {step === 3 && (
          <div className="mt-6">
            {/* Billing Type */}
            <div className="flex gap-6 mb-6 text-xs uppercase tracking-wide">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={billingType === "receipt"}
                  onChange={() => setBillingType("receipt")}
                />
                Receipt
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={billingType === "invoice"}
                  onChange={() => setBillingType("invoice")}
                />
                Invoice
              </label>
            </div>

            {/* Billing Form */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* Name */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <input
                    name="firstName"
                    placeholder="First name*"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="border-b border-gray-300 focus:outline-none py-1 w-full"
                  />
                  {submitted && isEmpty(formData.firstName) && (
                    <p className="text-xs text-red-600 mt-1">
                      First name is required.
                    </p>
                  )}
                </div>
                <div>
                  <input
                    name="lastName"
                    placeholder="Last name*"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="border-b border-gray-300 focus:outline-none py-1 w-full"
                  />
                  {submitted && isEmpty(formData.lastName) && (
                    <p className="text-xs text-red-600 mt-1">
                      Last name is required.
                    </p>
                  )}
                </div>
              </div>

              {/* City */}
              <div>
                <input
                  name="city"
                  placeholder="City*"
                  value={formData.city}
                  onChange={handleChange}
                  className="border-b border-gray-300 focus:outline-none py-1 w-full"
                />
                {submitted && isEmpty(formData.city) && (
                  <p className="text-xs text-red-600 mt-1">City is required.</p>
                )}
              </div>

              <div>
                <input
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="border-b border-gray-300 focus:outline-none py-1 w-full"
                  disabled
                />
              </div>

              <div>
                <input
                  name="address"
                  placeholder="Address*"
                  value={formData.address}
                  onChange={handleChange}
                  className="border-b border-gray-300 focus:outline-none py-1 w-full"
                />
                {submitted && isEmpty(formData.address) && (
                  <p className="text-xs text-red-600 mt-1">
                    Street address is required.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <input
                    name="postalCode"
                    placeholder="Postal Code*"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className="border-b border-gray-300 focus:outline-none py-1 w-full"
                  />
                  {submitted && isEmpty(formData.postalCode) && (
                    <p className="text-xs text-red-600 mt-1">
                      Zip / postal code is required.
                    </p>
                  )}
                </div>
                <div>
                  <input
                    name="phone"
                    placeholder="Phone*"
                    value={formData.phone}
                    onChange={handleChange}
                    className="border-b border-gray-300 focus:outline-none py-1 w-full"
                  />
                  {submitted && isEmpty(formData.phone) && (
                    <p className="text-xs text-red-600 mt-1">
                      Phone is required.
                    </p>
                  )}
                </div>
              </div>

              <div>
                <input
                  name="email"
                  placeholder="Email*"
                  value={formData.email}
                  onChange={handleChange}
                  className="border-b border-gray-300 focus:outline-none py-1 w-full"
                />
                {submitted && isEmpty(formData.email) && (
                  <p className="text-xs text-red-600 mt-1">Email is required.</p>
                )}
              </div>

              <button
                type="button"
                className="border border-gray-300 text-xs py-2 mt-2 w-full"
              >
                SAVE
              </button>

              <div className="mt-8 border-t border-gray-300 pt-6">
                <h4 className="uppercase text-xs font-medium mb-2">
                  Shipping Details
                </h4>
                <label className="flex items-center gap-2 text-xs mb-4">
                  <input
                    type="checkbox"
                    checked={useSameAddress}
                    onChange={() => setUseSameAddress(!useSameAddress)}
                  />
                  Use billing address as shipping address
                </label>

                <div className="space-y-2 text-xs">
                  {["SPEEDEX", "ACS", "BOX NOW"].map((service) => (
                    <label
                      key={service}
                      className="flex justify-between items-center border border-gray-300 p-2 rounded"
                    >
                      <div className="flex items-center gap-2">
                        <input type="radio" name="shipping" defaultChecked={service === "SPEEDEX"} />
                        {service}
                      </div>
                      <span>FREE</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-gray-300 pt-6">
                <label className="flex items-start gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={giftOption}
                    onChange={() => setGiftOption(!giftOption)}
                  />
                  <span>
                    Buying a gift? <br />
                    All orders are delivered in a branded box. Selecting this option includes a gift
                    receipt and allows a personalized message.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="h-[43px] w-full border-0 px-6 text-[12px] cursor-pointer bg-black text-white mt-10"
              >
                CONTINUE TO PAYMENT
              </button>
            </form>
          </div>
        )}
      </div>

      {/* ORDER SUMMARY */}
      <div className="w-full md:w-2/5 bg-[#fcf8f5] border border-gray-200 p-8 space-y-8">
        <h5 className="text-sm font-semibold mb-4">ORDER SUMMARY</h5>

        {cart.length === 0 ? (
          <p className="text-sm text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.selectedSize || "nosize"}`}
                className="flex items-start justify-between gap-3 border-b border-gray-200 pb-4"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-24 object-cover border border-gray-200"
                />
                <div className="flex-1">
                  <h3 className="text-sm font-medium uppercase">{item.title}</h3>
                  <p className="text-xs text-gray-500">
                    Size: {item.selectedSize || item.size}
                  </p>

                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => decreaseQty(item.id, item.selectedSize)}
                      className="p-1 border border-gray-300 hover:bg-gray-200 flex items-center justify-center"
                    >
                      <FaMinus size={12} />
                    </button>
                    <span className="text-sm min-w-[22px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => increaseQty(item.id, item.selectedSize)}
                      className="p-1 border border-gray-300 hover:bg-gray-200 flex items-center justify-center"
                    >
                      <FaPlus size={12} />
                    </button>

                    <button
                      onClick={() => removeItem(item.id, item.selectedSize)}
                      className="ml-4 text-gray-600 hover:text-red-700"
                    >
                      <FaTrash size={13} />
                    </button>
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-800">
                  €{(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Totals */}
        {cart.length > 0 && (
          <div className="mt-6 border-t border-gray-300 pt-4 text-sm space-y-1">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500 text-xs">
              <span>VAT included</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Calculated at the next stage</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>€{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg mt-3">
              <span>Total</span>
              <span>€{total.toFixed(2)}</span>
            </div>

            <button className="h-11 w-full mt-8 bg-black text-white font-medium text-xs tracking-wide">
              CHECKOUT
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
