import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Layout from "./assets/components/Layout.jsx";

import Home from "./assets/pages/Home.jsx";

import Tasks from "./assets/pages/Tasks.jsx";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Layout />}>

          <Route index element={<Home />} />

          <Route path="tasks" element={<Tasks />} />

        </Route>

      </Routes>

    </BrowserRouter>

  );

}

export default App;