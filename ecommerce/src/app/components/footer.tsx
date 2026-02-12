import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa";


export default function Footer() {
    return (
      <footer className="bg-green-500 text-white px-6 py-16 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {/* Menu Column */}
            <div className="space-y-6">
              <h3 className="text-base font-semibold">Menu</h3>
              <nav className="flex flex-col space-y-4">
                <a href="#" className="text-sm hover:underline">New arrivals</a>
                <a href="#" className="text-sm hover:underline">Best sellers</a>
                <a href="#" className="text-sm hover:underline">Recently viewed</a>
                <a href="#" className="text-sm hover:underline">Popular this week</a>
                <a href="#" className="text-sm hover:underline">All products</a>
              </nav>
            </div>
  
            {/* Categories Column */}
            <div className="space-y-6">
              <h3 className="text-base font-semibold">Categories</h3>
              <nav className="flex flex-col space-y-4">
                <a href="/mobiles" className="text-sm hover:underline">Mobiles</a>
                <a href="/clothing" className="text-sm hover:underline">Clothing</a>
                <a href="/grocery" className="text-sm hover:underline">Grocery</a>
                <a href="/laptops" className="text-sm hover:underline">Laptops </a>
                <a href="/footwear" className="text-sm hover:underline">Footwear</a>
                <a href="/medicines" className="text-sm hover:underline">Medicines</a>
                <a href="/jewellery" className="text-sm hover:underline">Jewellery</a>
                <a href="/kitchen" className="text-sm hover:underline">Kitchen</a>
                <a href="/automotive" className="text-sm hover:underline">Automotive</a>
                <a href="/watches" className="text-sm hover:underline">Watches</a>
                <a href="../authentication/login" className="text-sm hover:underline">signup</a>
              
              </nav>
            </div>
  
            {/* Our Company Column */}
            <div className="space-y-6">
              <h3 className="text-base font-semibold">Our company</h3>
              <nav className="flex flex-col space-y-4">
                <a href="/about" className="text-sm hover:underline">About us</a>
                <a href="#" className="text-sm hover:underline">Vacancies</a>
                <a href="#" className="text-sm hover:underline">Contact us</a>
                <a href="#" className="text-sm hover:underline">Privacy</a>
                <a href="#" className="text-sm hover:underline">Returns policy</a>
              </nav>
            </div>
  
            {/* Join Mailing List */}
            <div className="space-y-6">
              <h3 className="text-base font-semibold">Join our mailing list</h3>
              <div className="flex gap-2 w-full">
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  className="bg-green-600 border-none text-white placeholder:text-gray-300 h-12 px-4 w-full rounded-md"
                />
                <button 
                  className="bg-white text-black font-semibold hover:bg-gray-200 h-12 px-6 rounded-md"
                >
                  Sign up
                </button>
              </div>
            </div>
          </div>
  
          {/* Footer Bottom */}
          <div className="flex flex-col md:flex-row justify-between items-center mt-16 pt-8 border-t border-green-600">
            <p className="text-sm mb-6 md:mb-0">&copy; {new Date().getFullYear()} Your Company Name</p>
            <div className="flex space-x-6">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition-transform transform hover:scale-110"
          >
            <FaFacebookF size={24} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition-transform transform hover:scale-110"
          >
            <FaInstagram size={24} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition-transform transform hover:scale-110"
          >
            <FaTwitter size={24} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition-transform transform hover:scale-110"
          >
            <FaLinkedinIn size={24} />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition-transform transform hover:scale-110"
          >
            <FaYoutube size={24} />
          </a>
        </div>
          </div>
        </div>
      </footer>
    );
  }
  