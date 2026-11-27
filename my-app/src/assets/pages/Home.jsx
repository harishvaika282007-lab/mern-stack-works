function Home() {

  return (
    <div>

      {/* Header */}
      <div className="mb-8">

        <h1 className="text-3xl font-bold text-slate-800">
          Welcome to TaskFlow 👋
        </h1>

        <p className="text-slate-500 mt-2">
          Manage your daily tasks efficiently.
        </p>

      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">

          <p className="text-slate-500 text-sm">
            Workspace
          </p>

          <h2 className="text-2xl font-bold mt-3 text-blue-600">
            My Dashboard
          </h2>

        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">

          <p className="text-slate-500 text-sm">
            Task Management
          </p>

          <h2 className="text-2xl font-bold mt-3 text-green-600">
            Organized
          </h2>

        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">

          <p className="text-slate-500 text-sm">
            Productivity
          </p>

          <h2 className="text-2xl font-bold mt-3 text-purple-600">
            Stay Focused
          </h2>

        </div>

      </div>

      {/* Welcome Card */}
      <div className="mt-8 bg-white p-8 rounded-xl shadow-sm border border-slate-200">

        <h2 className="text-xl font-bold text-slate-800">
          Your Workspace
        </h2>

        <p className="text-slate-500 mt-3 leading-7">
          Welcome to your personal Task Management Workspace.
          You can navigate to the Tasks section to view all tasks,
          check their completion status and manage your daily activities.
        </p>

      </div>

    </div>
  );
}

export default Home;