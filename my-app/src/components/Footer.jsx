import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-bold mb-3">Company</h3>
          <ul>
            <li>About Us</li>
            <li>Team</li>
            <li>Careers</li>
            <li>Blog</li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-3">Contact</h3>
          <ul>
            <li>Help & Support</li>
            <li>Partner with us</li>
            <li>Ride with us</li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-3">Legal</h3>
          <ul>
            <li>Terms & Conditions</li>
            <li>Refund & Cancellation</li>
            <li>Privacy Policy</li>
            <li>Cookie Policy</li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-3">Subscribe</h3>
          <p className="mb-3">Receive exclusive offers in your mailbox</p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="p-2 rounded-l bg-gray-800 text-white"
            />
            <button className="bg-orange-500 text-white px-4 rounded-r">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-8">
        © 2025 FoodWagon. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
