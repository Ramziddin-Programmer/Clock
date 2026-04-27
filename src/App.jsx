import { useEffect, useState } from "react";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
  }, []);

  const hour = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const seconds = time.getSeconds().toString().padStart(2, "0");
  const fullYear = time.getFullYear().toString().padStart(4, "0");
  const day = time.getDay().toString().padStart(2, "0");
  const month = (time.getMonth() + 1).toString().padStart(2, "0");
  const date = time.getDate().toString().padStart(2, "0");
  return (
    <>
      <div className="my-10 border-4 border-indigo-500/100 ... rounded-lg p-8">
        <div className="border-4 border-slate-800 rounded-lg w-21 ...">
          <div className="flex items-center justify-center text-4xl font-bold bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            <h3 className="">{date}</h3>.<h3 className="">{month}</h3>.
            <h3 className="">{fullYear}</h3>
          </div>
          <div className="flex items-center justify-center gap-10 py-10 text-white text-4xl">
            {/* 1-card */}
            <div className="w-24 h-24 p-[1.5px] rounded-lg bg-gradient-to-tr from-purple-600 to-blue-600">
              <div className="w-full h-full bg-black rounded-md flex flex-col justify-center items-center text-white">
                <span className="text-4xl font-semibold">{hour}</span>
                <span className="text-xs lowercase">hour</span>
              </div>
            </div>
            :{/* 2-card */}
            <div className="w-24 h-24 p-[1.5px] rounded-lg bg-gradient-to-tr from-purple-600 to-blue-600">
              <div className="w-full h-full bg-black rounded-md flex flex-col justify-center items-center text-white">
                <span className="text-4xl font-semibold">{minutes}</span>
                <span className="text-xs lowercase">minutes</span>
              </div>
            </div>
            :{/* 3-card */}
            <div className="w-24 h-24 p-[1.5px] rounded-lg bg-gradient-to-tr from-purple-600 to-blue-600">
              <div className="w-full h-full bg-black rounded-md flex flex-col justify-center items-center text-white">
                <span className="text-4xl font-semibold">{seconds}</span>
                <span className="text-xs lowercase">seconds</span>
              </div>
            </div>
          </div>
        </div>
        <h1 className="text-3xl text-center text-white font-medium">
          DIGITAL CLOCKS
        </h1>
      </div>
    </>
  );
}

export default App;

// bg-gradient-to-r from-[#00CBDE] via-[#0000D4] to-[#CC00FF] bg-clip-text text-transparent
