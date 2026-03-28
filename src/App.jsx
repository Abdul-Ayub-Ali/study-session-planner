import { useState } from "react";
import SessionForm from "./components/SessionForm";
import SessionList from "./components/SessionList";

function App() {
  const [openForm, setOpenForm] = useState(false);
  const [showSessions, setShowSessions] = useState(false);

  const handleAdd = () => {
    setOpenForm(false);
    setShowSessions(true);
  };

  return (
    <div className="bg-[#0b0f19] text-white h-screen overflow-hidden">

      {/* LANDING (NO SCROLL) */}
      {!showSessions && (
        <div className="h-full flex flex-col justify-center items-center text-center px-4">

          <h1 className="text-5xl font-bold mb-4">
            Study Planner
          </h1>

          <p className="text-gray-400 mb-8 max-w-md">
            Plan your study sessions and stay consistent 🚀
          </p>

          {/* BUTTONS */}
          <div className="flex gap-4">

            {/* CREATE */}
            <button
              onClick={() => setOpenForm(true)}
              className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 rounded-full hover:scale-105 transition"
            >
              Create Session
            </button>

            {/* VIEW TASKS */}
            <button
              onClick={() => setShowSessions(true)}
              className="bg-gray-700 px-6 py-3 rounded-full hover:bg-gray-600 transition"
            >
              View Tasks
            </button>

          </div>

        </div>
      )}

      {/* FORM MODAL */}
      {openForm && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <SessionForm
            onAdd={handleAdd}
            onClose={() => setOpenForm(false)}
          />
        </div>
      )}

      {/* SESSION PAGE */}
      {showSessions && (
        <div className="h-screen flex flex-col">

          {/* TOP BAR */}
          <div className="p-4 border-b border-gray-800 flex justify-between items-center">
            <h2 className="font-semibold">Your Sessions</h2>

            <button
              onClick={() => setShowSessions(false)}
              className="bg-gray-700 px-3 py-1 rounded"
            >
              Home
            </button>
          </div>

          {/* SCROLLABLE CARDS */}
          <div className="flex-1 overflow-y-auto p-4">
            <SessionList />
          </div>

        </div>
      )}

    </div>
  );
}

export default App;