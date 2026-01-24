import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 flex items-center justify-center text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center glass p-10 rounded-2xl"
      >
        <h1 className="text-5xl font-bold neon-text">Smart Street Parking</h1>
        <p className="mt-4 text-gray-300">
          Real-time smart city parking powered by sensors
        </p>
        <Link to="/dashboard">
          <button className="mt-6 px-6 py-3 bg-neon rounded-xl">
            View Live Parking
          </button>
        </Link>
      </motion.div>
    </div>
  );
}
