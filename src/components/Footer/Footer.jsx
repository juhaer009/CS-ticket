import React from "react";

const Footer = () => {
  return (
    <div className="bg-black text-gray-400">
      {/* Footer */}
      <footer class="px-10 py-14 bg-black">
        <div class="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-6 gap-10">
          {/* Logo & About */}
          <div class="md:col-span-2">
                <h2 class="text-white font-bold text-lg mb-4">
                    CS — Ticket System
                </h2>
                <p class="text-sm leading-relaxed">
                    Lorem Ipsum is simply dummy text of the printing and typesetting
                    industry. Lorem Ipsum has been the industry's standard dummy text
                    ever since the 1500s, when an unknown printer took a galley of
                    type and scrambled it to make a type specimen book.
                </p>
          </div>

          {/* Company */}
          <div>
                <h3 class="text-white font-semibold mb-4">Company</h3>
                <ul class="space-y-2 text-sm">
                    <li>
                        <a href="#" class="hover:text-white">
                        About Us
                        </a>
                    </li>
                    <li>
                        <a href="#" class="hover:text-white">
                        Our Mission
                        </a>
                    </li>
                    <li>
                        <a href="#" class="hover:text-white">
                        Contact Saled
                        </a>
                    </li>
                </ul>
          </div>

            {/* Services */}
            <div>
                <h3 class="text-white font-semibold mb-4">Services</h3>
                <ul class="space-y-2 text-sm">
                    <li>
                        <a href="#" class="hover:text-white">
                        Products & Services
                        </a>
                    </li>
                    <li>
                        <a href="#" class="hover:text-white">
                        Customer Stories
                        </a>
                    </li>
                    <li>
                        <a href="#" class="hover:text-white">
                        Download Apps
                        </a>
                    </li>
                </ul>
            </div>

            {/* Information */}
            <div>
                <h3 class="text-white font-semibold mb-4">Information</h3>
                <ul class="space-y-2 text-sm">
                    <li>
                        <a href="#" class="hover:text-white">
                        Privacy Policy
                        </a>
                    </li>
                    <li>
                        <a href="#" class="hover:text-white">
                        Terms & Conditions
                        </a>
                    </li>
                    <li>
                        <a href="#" class="hover:text-white">
                        Join Us
                        </a>
                    </li>
                </ul>
            </div>

            {/* Social Links */}
            <div>
                <h3 class="text-white font-semibold mb-4">Social Links</h3>
                <ul class="space-y-3 text-sm">
                    <li class="flex items-center space-x-2">
                        <span class="w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center text-xs text-white">
                        X
                        </span>
                        <a href="#" class="hover:text-white">
                        @CS — Ticket System
                        </a>
                    </li>
                    <li class="flex items-center space-x-2">
                        <span class="w-5 h-5 bg-gray-600 rounded flex items-center justify-center text-xs text-white">
                        in
                        </span>
                        <a href="#" class="hover:text-white">
                        @CS — Ticket System
                        </a>
                    </li>
                    <li class="flex items-center space-x-2">
                        <span class="w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center text-xs text-white">
                        f
                        </span>
                        <a href="#" class="hover:text-white">
                        @CS — Ticket System
                        </a>
                    </li>
                    <li class="flex items-center space-x-2">
                        <span class="w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center text-xs text-white">
                        @
                        </span>
                        <a href="mailto:support@cst.com" class="hover:text-white">
                        support@cst.com
                        </a>
                    </li>
                </ul>
            </div>
        </div>
        {/* Bottom Line */}
        <div class="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © 2025 CS — Ticket System. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Footer;
