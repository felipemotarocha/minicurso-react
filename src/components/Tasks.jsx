import React from "react";

function Tasks({ tasks, handleDeleteClick }) {
  return (
    <div className="w-[400px]">
      <ul className="space-y-2 max-h-[400px] overflow-auto px-4">
        {tasks.map((task) => (
          <li key={task.id} className="flex gap-4">
            <div className="bg-indigo-400 p-4 rounded-xl w-full">
              <p>{task.title}</p>
            </div>
            <button onClick={() => handleDeleteClick(task.id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Tasks;
