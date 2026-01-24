export default function SlotCard({ slot }) {
  const colors = {
    available: "border-green-400",
    occupied: "border-red-400",
    reserved: "border-yellow-400"
  };

  return (
    <div className={`glass p-4 border-2 ${colors[slot.status]}`}>
      <h3 className="text-xl">Slot {slot.number}</h3>
      <p>Status: {slot.status}</p>
      <p>Distance: {slot.distance} cm</p>
    </div>
  );
}
