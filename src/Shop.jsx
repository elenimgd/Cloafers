import React from "react";
import { useNavigate } from "react-router-dom";
import EcommerceCard from "./EcommerceCard";
import products from "./Products";

export default function Shop({ cart, setCart }) {
  const navigate = useNavigate();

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

  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <main className="pt-24 min-h-screen p-8 bg-white dark:bg-stone-950">
      <section className="flex flex-wrap gap-6 justify-center">
        {products.map((product) => (
          <div key={product.id} className="cursor-pointer" onClick={() => handleProductClick(product.id)}>
            <EcommerceCard
              image={product.image}
              title={product.title}
              price={"€" + product.price.toFixed(2)}
              addToCart={(size) => addToCart(product, size)}
            />
          </div>
        ))}
      </section>
    </main>
  );
}
