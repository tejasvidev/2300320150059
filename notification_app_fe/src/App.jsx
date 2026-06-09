import { useState } from "react";

import Navbar from "./components/Navbar";
import AllNotifications from "./pages/AllNotifications";
import PriorityInbox from "./pages/PriorityInbox";

function App() {
  const [page, setPage] =
    useState("all");

  return (
    <>
      <Navbar setPage={setPage} />

      {page === "all" ? (
        <AllNotifications />
      ) : (
        <PriorityInbox />
      )}
    </>
  );
}

export default App;