import { useState, useContext } from "react";
import ThemeContext from "../ThemeContext";
import { Send } from "lucide-react";

const Contact = () => {
  const { theme } = useContext(ThemeContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email, message });
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div
      className={`flex justify-center items-center min-h-screen px-4 transition-colors duration-500 ${theme ? "bg-gradient-to-b from-[#f0f7ff] to-white" : "bg-gradient-to-b from-gray-900 to-gray-800"
        }`}
    >
      <form
        onSubmit={handleSubmit}
        className={`w-full max-w-4xl p-8 rounded-xl shadow-2xl transition-colors duration-500 ${theme ? "bg-white text-gray-700" : "bg-gray-800 text-gray-300"
          }`}
      >

        <h2 className={`text-3xl font-bold mb-6 text-center ${theme ? "text-gray-900" : "text-gray-100"}`}>
          Get in Touch
        </h2>

        <label className="block mb-4">
          <span className="block mb-1 font-medium">Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            required
            className={`w-full px-4 py-2 rounded-md border focus:outline-none transition-colors duration-300 ${theme
                ? "border-gray-300 bg-white text-gray-800 focus:border-blue-500"
                : "border-gray-600 bg-gray-700 text-gray-300 focus:border-blue-400"
              }`}
          />
        </label>

        <label className="block mb-4">
          <span className="block mb-1 font-medium">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your Email"
            required
            className={`w-full px-4 py-2 rounded-md border focus:outline-none transition-colors duration-300 ${theme
                ? "border-gray-300 bg-white text-gray-800 focus:border-blue-500"
                : "border-gray-600 bg-gray-700 text-gray-300 focus:border-blue-400"
              }`}
          />
        </label>

        <label className="block mb-6">
          <span className="block mb-1 font-medium">Message</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your Message"
            rows={5}
            required
            className={`w-full px-4 py-2 rounded-md border focus:outline-none transition-colors duration-300 resize-none ${theme
                ? "border-gray-300 bg-white text-gray-800 focus:border-blue-500"
                : "border-gray-600 bg-gray-700 text-gray-300 focus:border-blue-400"
              }`}
          />
        </label>

        <button
          type="submit"
          className={`w-full flex items-center justify-center gap-2 py-2 px-4 rounded-md font-medium bg-blue-600 hover:bg-blue-600 text-white`}
        >
          <Send className="w-5 h-5" /> Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
