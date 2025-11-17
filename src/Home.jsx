import { useNavigate } from "react-router-dom";
import banner6 from "./assets/banner6.jpg";
import EcommerceCard from "./EcommerceCard";
import LookBook from "./LookBook";
import products from "./Products";
import photos from "./Products"

export default function Home({ addToCart }) {
  const navigate = useNavigate();

  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div>
      {/* BANNER */}
      <section className="relative h-screen bg-cover bg-center">
        <img src={banner6} alt="Banner" className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 text-white p-6">
          <h2 className="text-3xl md:text-4xl font-italic mb-4">Welcome to Cloafers</h2>
          <p className="max-w-2xl text-center">
            Step into comfort and style with our latest collection.
          </p>
        </div>
      </section>
      <br />

      {/* LOOKBOOK */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full cursor-pointer">
        {photos.map((photo, index) => (
          <LookBook key={index} image={photo.image} title={photo.title} buttonText={photo.title} />
        ))}
      </div>

      {/* PRODUCTS */}
      <section className="dark:bg-stone-950 p-6 flex flex-col items-center">
        <h2 className="text-2xl md:text-2xl mb-8 text-center">New Arrivals</h2>
        <div className="flex flex-wrap gap-6 justify-center">
          {products.map((product) => (
            <EcommerceCard
              key={product.id}
              image={product.image}
              title={product.title}
              price={"€" + product.price.toFixed(2)}
              onClick={() => handleProductClick(product.id)} // click card to navigate
              addToCart={(selectedSize) =>
                addToCart(
                  {
                    id: product.id,
                    image: product.image,
                    title: product.title,
                    price: product.price,
                    description: product.description,
                  },
                  selectedSize
                )
              }
            />
          ))}
        </div>
      </section>

      {/* NEWSLETTER SUBSCRIBE */}
      <section className="relative bg-[url('./assets/banner34.jpg')] bg-cover bg-center text-stone-900 dark:text-white py-16 mb-1">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h4 className="text-xl font-bold mb-2">Subscribe to our Newsletter</h4>
          <p className="text-sm mb-6">Get the latest updates, promotions, and offers.</p>
          <form className="flex flex-col gap-4 sm:gap-6">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-stone-700"
            />
            <div className="flex items-start">
              <input
                type="checkbox"
                id="privacy"
                className="form-checkbox h-5 w-5 text-stone-800 dark:text-stone-200"
              />
              <label htmlFor="privacy" className="ml-2 text-sm text-left">
                I have read and understood the{' '}
                <a
                  href="/privacy-policy"
                  className="text-stone-800 dark:text-stone-200 underline hover:text-stone-600"
                >
                  Privacy Policy
                </a>
              </label>
            </div>
          </form>
          <button
            type="submit"
            className="bg-stone-800 text-white px-6 py-2 rounded-md hover:bg-stone-700 cursor-pointer transition"
          >
            Subscribe
          </button>
        </div>
      </section>
    </div>
  );
}
