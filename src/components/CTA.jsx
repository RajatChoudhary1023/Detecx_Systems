import { FaXTwitter, FaDiscord, FaTelegram, FaGithub, FaYoutube } from "react-icons/fa6";
import Logo from '../logo/White_LM.svg'
export default function CTA() {
  return (
    <div className="bg-gray-900 text-white py-5">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-10">
          {/* Left Content */}
          <div>
            <div className="mb-4">
              <img
                src={Logo} // Replace with your actual icon
                alt="Solayer Icon"
                className="w-6 h-6"
              />
            </div>
            <h2 className="text-3xl lg:text-4xl font-semibold mb-2">DETECX</h2>
            <p className="text-sm text-white max-w-md">
              Break ground with high performance, low-latency blockchain
              technology, now available at your fingertips.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <IconButton icon={<FaXTwitter />} />
            <IconButton icon={<FaDiscord />} />
            <IconButton icon={<FaTelegram />} />
            <IconButton icon={<FaGithub />} />
            <IconButton icon={<FaYoutube />} />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bg-gray-800 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-1">Stay Updated</h3>
            <p className="text-sm text-white">
              Be the first to get updates from DETECX.
            </p>
          </div>

          {/* Email Input */}
          <form className="flex w-full max-w-md">
            <input
              type="email"
              placeholder="accelerate@youremail.com"
              className="flex-grow px-4 py-2 rounded-l-full bg-gray-900 text-white placeholder:text-white opacity-60 border border-transparent focus:outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2 bg-white text-[#014437] font-semibold rounded-r-full hover:bg-gray-200 transition cursor-pointer"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
      {/* Bottom Section: Copyright */}
      <div className="mt-6 border-t border-gray-700 pt-4 max-w-screen-xl mx-auto px-4">
        <div className="max-w-screen-xl mx-auto px-4 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Detecx Systems. All rights reserved.
        </div>
      </div>
    </div>
  );
}

// Reusable icon button
function IconButton({ icon }) {
  return (
    <button className="w-10 h-10 flex items-center justify-center rounded-md bg-gray-800 hover:bg-gray-500 transition cursor-pointer">
      {icon}
    </button>
  );
}
