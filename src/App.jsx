import React from "react";

import ApiTasks from "./components/ApiTasks";

function App() {
  return (
    // JSX, PROPS
    <div className="bg-zinc-900 h-screen w-screen flex flex-col items-center justify-center">
      <ApiTasks>
        <p className="bg-white">pega seu ingresso agora!</p>
      </ApiTasks>
    </div>
  );
}

export default App;
