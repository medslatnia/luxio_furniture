export default function Footer() {
  return (
    <footer className="bg-[#F9F1E7] px-6 sm:px-10 py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm text-gray-700">
        {/* Column 1: Logo & Address */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">Luxio.</h2>
          <p className="leading-relaxed">
            400 University Drive Suite 200
            <br />
            Coral Gables, FL 33134 USA
          </p>
        </div>

        {/* Column 2: Navigation */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-4">Quick Links</h3>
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
                About
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Help */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-4">Help</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline">
                Payment Options
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Returns
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Privacy Policies
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-4">Newsletter</h3>
          <p className="mb-4 text-gray-600">
            Subscribe to get updates & offers.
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
        </div>
      </div>

      <div className="mt-12 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Luxio. All rights reserved.
      </div>
    </footer>
  );
}
