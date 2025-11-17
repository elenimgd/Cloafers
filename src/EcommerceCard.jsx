import { useState } from "react";

export default function EcommerceCard({ image, title, price, description, sizes = ["S","M","L"], addToCart, onClick }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [hover, setHover] = useState(false);

  return (
    <div
      className="w-80 rounded-2xl overflow-hidden shadow-md bg-white border border-gray-200 cursor-pointer"
      onClick={onClick} // Click anywhere on card
    >
      {/* Image */}
      <div className="h-84 w-full overflow-hidden">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
          <p className="text-lg font-medium text-gray-900">{price}</p>
        </div>
        <p className="text-sm text-gray-600 mb-2">{description}</p>

        {/* Size Selection */}
        <div className="flex gap-2 mb-4 justify-center">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={(e) => {
                e.stopPropagation(); // Prevent card click
                setSelectedSize(size);
              }}
              className={`px-3 py-1 transition-transform duration-300 hover:scale-120 ${
                selectedSize === size ? "bg-black text-white" : "bg-white text-black"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 pb-4 flex justify-center">
        <button
          onClick={(e) => {
            e.stopPropagation(); // Prevent card click
            if (selectedSize) addToCart(selectedSize);
          }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className={`h-[43px] w-full border-0 px-6 text-[12px] font-syne-semibold cursor-pointer ${
            selectedSize ? "bg-black text-white" : "bg-black text-white cursor-not-allowed"
          }`}
        >
          {selectedSize ? "ADD TO CART" : hover ? "SELECT A SIZE" : "ADD TO CART"}
        </button>
      </div>
    </div>
  );
}
