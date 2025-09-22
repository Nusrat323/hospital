import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-800 pt-12">
      <div className="max-w-6xl mx-auto px-6 md:flex md:justify-between md:items-start">
        
        <div className="mb-8 md:mb-0">
          <h3 className="text-xl font-bold text-red-600 mb-3">Afroza Begum General Hospital</h3>
          <p className="text-gray-700 max-w-sm">
            Committed to providing compassionate, world-class healthcare services
            with modern facilities and experienced professionals.
          </p>
        </div>

        <div className="mb-8 md:mb-0">
          <h3 className="text-lg font-semibold text-red-600 mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-red-500 transition">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-red-500 transition">About Us</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-red-500 transition">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-red-600 mb-3">Contact</h3>
          <p>📍 0009-01, Habu Mia Road, Beutha Road, Manikganj 1800</p>
          <p>📞 01717122846, 01745779497</p>
          <p>✉️ afrozabegumhospital@gmail.com</p>
        </div>
      </div>

      <div className="border-t border-gray-300 mt-8 py-4 text-center text-gray-600 text-sm">
        &copy; 2025 Afroza Begum General Hospital. All rights reserved.
      </div>
    </footer>
  );
}
