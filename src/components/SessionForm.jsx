import { useForm } from "react-hook-form";
import { useContext } from "react";
import { SessionContext } from "../context/SessionContext";

const SessionForm = ({ onAdd, onClose }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { addSession } = useContext(SessionContext);

  const onSubmit = (data) => {
    const fixedData = {
      ...data,
      duration: parseInt(data.duration, 10), // 🔥 FINAL FIX (NO STRING ISSUE)
    };

    addSession(fixedData);
    reset();
    onAdd();
  };

  return (
    <div className="bg-[#111827] p-8 rounded-2xl w-[500px] shadow-2xl">

      <h2 className="text-xl font-semibold mb-6 text-center">
        Create Study Session
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Topic */}
        <div>
          <label className="block text-sm mb-1">Topic</label>
          <input
            className="w-full p-3 rounded bg-[#1f2937]"
            placeholder="e.g. Graphs"
            {...register("topic", { required: true })}
          />
        </div>

        {/* Subject */}
        <div>
          <label className="block text-sm mb-1">Subject</label>
          <select
            className="w-full p-3 rounded bg-[#1f2937]"
            {...register("subject", { required: true })}
          >
            <option value="">Select Subject</option>
            <option>DSA</option>
            <option>Web Dev</option>
            <option>DBMS</option>
            <option>OS</option>
            <option>Other</option>
          </select>
        </div>

        {/* Duration */}
        <div>
          <label className="block text-sm mb-1">Duration (minutes)</label>
          <input
            type="number"
            className="w-full p-3 rounded bg-[#1f2937]"
            placeholder="Minimum 10"
            {...register("duration", {
              required: true,
              min: 10,
            })}
          />
        </div>

        {/* Priority */}
        <div>
          <label className="block text-sm mb-1">Priority</label>
          <select
            className="w-full p-3 rounded bg-[#1f2937]"
            {...register("priority", { required: true })}
          >
            <option value="">Select Priority</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        {/* Date */}
<div>
  <label className="block text-sm mb-1">Date</label>
  <input
    type="date"
    className="w-full p-3 rounded bg-[#1f2937]"
    {...register("date", { required: true })}
  />
</div>

        <div className="flex gap-3 pt-2">
          <button className="flex-1 bg-blue-500 p-3 rounded">
            Add Session
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-gray-600 p-3 rounded"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
};

export default SessionForm;