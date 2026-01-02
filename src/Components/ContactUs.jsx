import React from "react";

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-6xl w-full bg-white rounded-xl shadow-lg overflow-hidden grid md:grid-cols-2">

        {/* Left Section */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-10">
          <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-200 mb-8">
            Have questions or need help? Feel free to reach out to us.
          </p>

          <div className="space-y-4 text-sm">
            <p>
              📍 <span className="ml-2">Jaipur, Rajasthan, India</span>
            </p>
            <p>
              📧 <span className="ml-2">support@lumvescrm.com</span>
            </p>
            <p>
              📞 <span className="ml-2">+91 98765 43210</span>
            </p>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="p-10">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            Send us a message
          </h3>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Write your message"
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default ContactUs;
