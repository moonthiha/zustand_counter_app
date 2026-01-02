import { useCounterStore } from "./store"


function App() {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  return (
    <div className="max-w-5xl mx-auto h-screen flex flex-col items-center justify-center">
      <p className="text-xl font-bold text-gray-400">Zustand Counter</p>
      <h1 className="text-red-500 text-3xl font-bold">{count}</h1>
       <div className="flex gap-4 mt-4">
        <button onClick={increment} className="bg-blue-600 text-white rounded-md py-2 px-2 font-bold text-sm cursor-pointer">Increment</button>
         <button onClick={decrement} className="bg-red-600 text-white rounded-md py-2 px-2 font-bold text-sm cursor-pointer">Decrement</button>
       </div>
    </div>
  )
}

export default App