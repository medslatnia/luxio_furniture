"use client";

export default function Footer() {
  return (
    <footer className="bg-[#F9F1E7] px-6 sm:px-10 py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm text-gray-700">
        {/* Column 1: Logo & About */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">Luxio.</h2>
          <p className="leading-relaxed">
            Elevate your living spaces with premium furniture designed for
            style, comfort, and durability.
          </p>
        </div>

        {/* Column 2: Shop & Info */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-4">Explore</h3>
          <ul className="space-y-2">
            {["Home", "Shop", "About Us", "Contact", "Careers"].map((item) => (
              <li key={item}>
                <button
                  onClick={(e) => e.preventDefault()}
                  className="hover:underline cursor-pointer text-left"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Customer Support */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-4">
            Customer Support
          </h3>
          <ul className="space-y-2">
            {["FAQ", "Track Order", "Returns & Exchanges", "Shipping Info"].map(
              (item) => (
                <li key={item}>
                  <button
                    onClick={(e) => e.preventDefault()}
                    className="hover:underline cursor-pointer text-left"
                  >
                    {item}
                  </button>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Column 4: Newsletter & Social */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-4">
            Stay Connected
          </h3>
          <p className="mb-4 text-gray-600">
            Join our community for exclusive deals and interior inspiration.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row items-center gap-2"
          >
            <input
              type="email"
              placeholder="Email address"
              className="w-full sm:w-auto flex-1 px-4 py-2 border border-gray-300 rounded-md"
            />
            <button
              type="button"
              className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-all"
            >
              Subscribe
            </button>
          </form>

          {/* Social Media */}
          <div className="flex gap-4 mt-4">
            {["Instagram", "TikTok", "Pinterest"].map((item) => (
              <button
                key={item}
                onClick={(e) => e.preventDefault()}
                className="hover:opacity-70 cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Luxio. All rights reserved.
      </div>
    </footer>
  );
}
