export default function Footer() {
  return (
    <footer className="border-t bg-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-4 gap-10 text-center md:text-left">
          
          {/* Logo / About */}
          <div>
            <h2 className="text-xl font-bold mb-3">
            Blogify
            </h2>
            <p className="text-sm text-gray-500 leading-6">
              Inspiring stories, ideas, and insights for modern readers.
            </p>
          </div>

          {/* Address */}
          <div>
            <h3 className="font-semibold mb-3">
              Address
            </h3>
            <p className="text-sm text-gray-500 leading-6">
              123 Creative Street <br />
              Chennai, Tamil Nadu <br />
              India - 600001
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-3">
              Contact
            </h3>
            <p className="text-sm text-gray-500">
              Phone: +91 98765 43210
            </p>
            <p className="text-sm text-gray-500">
              Email: info@blogtemplate.com
            </p>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-3">
              Legal
            </h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="hover:text-black cursor-pointer transition">
                Privacy Policy
              </li>
              <li className="hover:text-black cursor-pointer transition">
                Cookies Settings
              </li>
              <li className="hover:text-black cursor-pointer transition">
                Terms & Conditions
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          
          <p>
            © {new Date().getFullYear()} BlogTemplate. All rights reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-black cursor-pointer transition">
              Privacy
            </span>
            <span className="hover:text-black cursor-pointer transition">
              Cookies
            </span>
            <span className="hover:text-black cursor-pointer transition">
              Terms
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}