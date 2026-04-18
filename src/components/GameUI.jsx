// ===============================
// 🎮 GameUI.jsx
// ===============================
export default function GameUI({ progress }) {
  return (
    <div className="fixed top-4 left-4 w-64">
      <div className="mb-2">XP</div>
      <div className="h-2 bg-gray-700">
        <div className="h-2 bg-cyan-400" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-4">Health</div>
      <div className="h-2 bg-gray-700">
        <div className="h-2 bg-red-500 w-full" />
      </div>
    </div>
  );
}
