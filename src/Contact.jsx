import banner6 from "./assets/banner6.jpg";

export default function Contact() {
  return (
    <div className="relative isolate px-6 py-24 sm:py-48 lg:px-8">
      {/* Full background image */}
      <img
        src={banner6}
        alt="Contact background"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />

      {/* Header */}
      <div className="mx-auto max-w-7xl relative z-10">

        {/* 2-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left column: contact info */}
          <div className="text-black space-y-4">
            <p>
              <strong>Contact Us</strong> <br />
              Need help regarding your order or have a question on a specific product?
            </p>
            <p>
              <strong>Call us:</strong> 210-6435944
            </p>
            <p>
              <strong>Email</strong> <br />
              E-shop: info@cloafers.gr <br />
            </p>
            <p>
              <strong>When</strong> <br />
              Monday till Friday | 08:00 - 16:00
            </p>
            <p>
              <strong>Where</strong> <br />
              Kalamaria 1, 55133, Thessaloniki, Greece
            </p>
          </div>

          {/* Right column: contact form */}
          <div className="relative">
            {/* Dark overlay behind form */}
            <div className="absolute inset-0 bg-white/50 rounded-xl -z-10" />

            <form className="relative space-y-6 p-8 rounded-xl">
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                {/* First Name */}
                <div>
                  <label htmlFor="first-name" className="block text-sm font-semibold text-black">
                    First name
                  </label>
                  <input
                    id="first-name"
                    type="text"
                    name="first-name"
                    autoComplete="given-name"
                    className="mt-2 block w-full rounded-md bg-white/10 px-3.5 py-2 text-black placeholder:text-gray-500 focus:outline-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    placeholder="John"
                  />
                </div>

                {/* Last Name */}
                <div>
                  <label htmlFor="last-name" className="block text-sm font-semibold text-black">
                    Last name
                  </label>
                  <input
                    id="last-name"
                    type="text"
                    name="last-name"
                    autoComplete="family-name"
                    className="mt-2 block w-full rounded-md bg-white/10 px-3.5 py-2 text-black placeholder:text-gray-500 focus:outline-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    placeholder="Doe"
                  />
                </div>

                {/* Email */}
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="block text-sm font-semibold text-black">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    className="mt-2 block w-full rounded-md bg-white/10 px-3.5 py-2 text-white placeholder:text-gray-500 focus:outline-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    placeholder="john.doe@example.com"
                  />
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="block text-sm font-semibold text-black">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    className="mt-2 block w-full rounded-md bg-white/10 px-3.5 py-2 text-white placeholder:text-gray-500 focus:outline-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    placeholder="Write your message here..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-3 py-2 bg-black text-white rounded-md shadow-md transition-transform duration-300 cursor-pointer"
              >
                Let's talk
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
