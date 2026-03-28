import { useContext } from "react";
import { SessionContext } from "../context/SessionContext";

const SessionCard = ({ session }) => {
  const { deleteSession } = useContext(SessionContext);

  const colors = {
    High: "text-red-400",
    Medium: "text-orange-400",
    Low: "text-green-400",
  };

  return (
    <div className="bg-[#111827] p-5 rounded-xl border border-gray-800 hover:border-gray-600 transition">

      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">
          {session.topic}
        </h3>

        <span className={`text-sm font-medium ${colors[session.priority]}`}>
          {session.priority}
        </span>
      </div>

      <p className="text-base text-gray-400 mt-1">
        {session.subject}
      </p>

      <div className="flex justify-between text-base mt-3 text-gray-300">
        <span>⏱ {session.duration} min</span>
        <span>📅 {session.date}</span>
      </div>

      <button
        onClick={() => deleteSession(session.id)}
        className="mt-4 w-full bg-red-500 hover:bg-red-600 p-2 rounded"
      >
        Delete
      </button>

    </div>
  );
};

export default SessionCard;