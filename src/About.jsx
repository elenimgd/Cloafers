import banner1 from "./assets/banner1.jpg";
import banner7 from "./assets/banner7.jpg";


export default function About() {
  return (
    <div className="w-full">
      {/* TOP IMAGE SECTION */}
      <section className="relative w-full h-screen">
        <img
          src={banner7}
          alt="About Cloafers"
          className="w-full h-full object-cover object-top block"
        />
      </section>

      {/* TEXT SECTION */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto text-center text-gray-800">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            About Cloafers
          </h2>
          <p className="text-md md:text-xl leading-relaxed">
            At Cloafers, we blend comfort and sophistication to bring you timeless footwear.
            Every pair is crafted with precision, ensuring you step with confidence and style
            wherever life takes you.
          </p>
        </div>
      </section>

      {/* BOTTOM IMAGE SECTION */}
      <section className="relative w-full h-screen">
        <img
          src={banner1}
          alt="Cloafers Collection"
          className="w-full h-full object-cover object-top block"
        />
      </section>

      {/* TEXT SECTION */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto text-center text-gray-800">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            The Story
          </h2>
          <p className="text-md md:text-xl leading-relaxed">
            At Cloafers, we blend comfort and sophistication to bring you timeless footwear.
            Every pair is crafted with precision, ensuring you step with confidence and style
            wherever life takes you.
          </p>
        </div>
      </section>
    </div>
  );
}
