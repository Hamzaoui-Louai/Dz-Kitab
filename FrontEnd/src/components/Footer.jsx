export function Footer() {
  return (
     <footer className="bg-[#3B61EB] text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="flex items-center gap-3 md:col-span-1">
            <img src="/logo.png" alt="DZ-Kitab Logo" className="w-10 h-10" />
            <span className="text-xl font-bold">DZ-kitab</span>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Shop</h3>
            <ul className="space-y-2 text-blue-100">
              <li>
                <a href="#" className="hover:text-white transition">
                  Bookstores
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  My purchases
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  My announcements
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Best Books
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Collections
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Categories
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-2 text-blue-100">
              <li>
                <a href="#" className="hover:text-white transition">
                  About us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Trust and Safety
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Ambassador
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Merch
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Help</h3>
            <ul className="space-y-2 text-blue-100">
              <li>
                <a href="#" className="hover:text-white transition">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Feature Request
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-400 pt-8 text-center text-blue-100">
          <p>&copy; 2025 DZ-Kitab. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}