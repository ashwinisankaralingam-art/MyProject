import { useEffect, useState } from "react";
import io from "socket.io-client";
import SlotCard from "../components/SlotCard";
import PredictionChart from "../components/PredictionChart";

const socket = io("http://localhost:5000");

export default function Dashboard() {
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    socket.on("slotsUpdate", data => setSlots(data));
  }, []);

  return (
    <div className="p-6 bg-black min-h-screen text-white">
      <h2 className="text-3xl mb-4 neon-text">Live Parking Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {slots.map(slot => (
          <SlotCard key={slot._id} slot={slot} />
        ))}
      </div>

      <PredictionChart />
    </div>
  );
}
