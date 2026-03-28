import { useContext } from "react";
import { SessionContext } from "../context/SessionContext";
import SessionCard from "./SessionCard";

const SessionList = () => {
  const { sessions } = useContext(SessionContext);

  const total = sessions.reduce((acc, curr) => {
    return acc + parseInt(curr.duration || 0, 10); // 🔥 SAFE FIX
  }, 0);

  return (
    <div className="h-full flex flex-col">

      <div className="pb-4 border-b border-gray-800">
        <h2 className="text-2xl font-bold mb-1">
          Your Sessions
        </h2>

        <p className="text-sm text-gray-400">
          Total Time: {total} mins
        </p>
      </div>

      <div className="flex-1 overflow-y-auto mt-4 pr-1 custom-scroll">

        {sessions.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">
            No sessions yet
          </p>
        ) : (
          <div className="space-y-4">
            {sessions.map((s) => (
              <SessionCard key={s.id} session={s} />
            ))}
          </div>
        )}

      </div>

    </div>
  );
};

export default SessionList;