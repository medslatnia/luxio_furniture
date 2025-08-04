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
            <li>
              <a href="/" className="hover:underline">
                Home
              </a>
            </li>
            <li>
              <a href="/shop" className="hover:underline">
                Shop
              </a>
            </li>
            <li>
              <a href="/about" className="hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:underline">
                Contact
              </a>
            </li>
            <li>
              <a href="/careers" className="hover:underline">
                Careers
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Customer Support */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-4">
            Customer Support
          </h3>
          <ul className="space-y-2">
            <li>
              <a href="/faq" className="hover:underline">
                FAQ
              </a>
            </li>
            <li>
              <a href="/track-order" className="hover:underline">
                Track Order
              </a>
            </li>
            <li>
              <a href="/returns" className="hover:underline">
                Returns & Exchanges
              </a>
            </li>
            <li>
              <a href="/shipping" className="hover:underline">
                Shipping Info
              </a>
            </li>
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
          <form className="flex flex-col sm:flex-row items-center gap-2">
            <input
              type="email"
              placeholder="Email address"
              className="w-full sm:w-auto flex-1 px-4 py-2 border border-gray-300 rounded-md"
            />
            <button className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800">
              Subscribe
            </button>
          </form>

          {/* Social Media Icons */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:opacity-70">
              Instagram
            </a>
            <a href="#" className="hover:opacity-70">
              TikTok
            </a>
            <a href="#" className="hover:opacity-70">
              Pinterest
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Luxio. All rights reserved.
      </div>
    </footer>
  );
}
