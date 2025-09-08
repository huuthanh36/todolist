import { useState } from "react";

function App() {
  const [work, setWork] = useState("");
  console.log(work);

  return (
    <div className="text-3xl gap-8 font-bold flex items-center justify-center border border-red-500 h-screen">
      <input
        type="text"
        className="outline-none border border-blue-600 px-4 py-2 w-[400px] ]"
        value={work}
        onChange={(e) => setWork(e.target.value)}
      />
      <button
        type="button"
        className="outline-none px-4 py-2 border border-blue-200 bg-blue-500 rounded-md 
        text-white  "
      >
        Add
      </button>
    </div>
  );
}

export default App;
