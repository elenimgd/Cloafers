import React, { useState } from "react";
import { useParams } from "react-router-dom";
import products from "./Products"


export default function ProductDetails({ cart, setCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const [selectedSize, setSelectedSize] = useState(null);
  const [hover, setHover] = useState(false);

  if (!product) return <p className="p-8 text-center">Product not found.</p>;

  const addToCart = (product, selectedSize) => {
    const existingItem = cart.find(
      (item) => item.id === product.id && item.selectedSize === selectedSize
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id && item.selectedSize === selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1, selectedSize }]);
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!selectedSize) {
      alert("Please select a size before adding to cart.");
      return;
    }
    addToCart(product, selectedSize);
  };

  return (
    <div className="pt-32 p-8 flex flex-col md:flex-row gap-8 bg-white dark:bg-stone-950 min-h-screen">
      {/* Product Image */}
      <div className="flex-1">
        <img
          src={product.image}
          alt={product.title}
          className="w-full rounded-2xl object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col gap-4">
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p className="text-2xl text-gray-800 dark:text-white">
          €{product.price.toFixed(2)}
        </p>
        <p className="text-gray-600 dark:text-gray-300">
          {product.description}
        </p>

        {/* Size Selection */}
        <div className="flex gap-2 mt-4">
          {["S", "M", "L"].map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-4 py-2 border rounded transition ${
                selectedSize === size
                  ? "bg-black text-white border-black"
                  : "border-gray-300 hover:bg-black hover:text-white"
              }`}
            >
              {size}
            </button>
          ))}
        </div>

        {/* Add to Cart */}
        <div className="px-4 pb-4 flex justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation(); // Prevent parent click
              if (selectedSize) {
                addToCart(product, selectedSize); // Only adds if size selected
              }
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
    </div>
  );
}
