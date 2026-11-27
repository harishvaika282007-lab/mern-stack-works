import { useState, useEffect } from "react";

function Tasks() {

  // Store API data
  const [tasks, setTasks] = useState([]);

  // Loading state
  const [loading, setLoading] = useState(true);

  // Error state
  const [error, setError] = useState("");

  // Fetch API
  useEffect(() => {

    const fetchTasks = async () => {

      try {

        setLoading(true);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch tasks");
        }

        const data = await response.json();

        setTasks(data);

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);

      }

    };

    fetchTasks();

  }, []);

  return (

    <div>

      {/* Page Header */}
      <div className="mb-8">

        <h1 className="text-3xl font-bold text-slate-800">
          My Tasks 📋
        </h1>

        <p className="text-slate-500 mt-2">
          View and track all your tasks.
        </p>

      </div>

      {/* Loading */}
      {loading && (

        <div className="bg-white p-8 rounded-xl text-center shadow-sm">

          <p className="text-blue-600 font-semibold">
            Loading tasks...
          </p>

        </div>

      )}

      {/* Error */}
      {error && (

        <div className="bg-red-100 text-red-700 p-4 rounded-lg">
          {error}
        </div>

      )}

      {/* Tasks Table */}
      {!loading && !error && (

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

          <div className="p-6 border-b border-slate-200">

            <h2 className="text-xl font-bold text-slate-800">
              Task List
            </h2>

            <p className="text-slate-500 text-sm mt-1">
              Total Tasks: {tasks.length}
            </p>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-slate-100">

                <tr>

                  <th className="px-6 py-4 text-slate-600">
                    ID
                  </th>

                  <th className="px-6 py-4 text-slate-600">
                    Task Title
                  </th>

                  <th className="px-6 py-4 text-slate-600">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {tasks.map((task) => (

                  <tr
                    key={task.id}
                    className="border-t border-slate-200 hover:bg-slate-50"
                  >

                    {/* Task ID */}
                    <td className="px-6 py-4 text-slate-500">
                      #{task.id}
                    </td>

                    {/* Task Title */}
                    <td className="px-6 py-4 text-slate-800 font-medium">
                      {task.title}
                    </td>

                    {/* Task Status */}
                    <td className="px-6 py-4">

                      {task.completed ? (

                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                          Completed
                        </span>

                      ) : (

                        <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold">
                          Pending
                        </span>

                      )}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      )}

    </div>

  );
}

export default Tasks;