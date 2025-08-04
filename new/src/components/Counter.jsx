import React , {useState} from 'react'

const Counter = () => {

  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState();

  const increment = () => {
    setCount(count + 1);
  }

  const decrement = () => {
    setCount(count - 1);
  }

  const reset = () => {
    setCount(0);
  }

  const customValue = (value) => {
    setCount(count + value);
  }


  return (
    <div className="flex flex-col justify-center items-center mt-20">
      <h1>Count: {count}</h1>

      <div className="mt-4 flex flex-col items-center">

      <input
        type="number"
        value={inputValue}
        onChange={(e) => setInputValue(Number(e.target.value))}
      />

      <button className="text-white bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-pink-300 dark:focus:ring-pink-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 m-4" onClick={() => customValue(inputValue)}>Custom Value</button>
     </div>
     <div className="flex justify-center mt-4 p-2">
     <button onClick={increment} type="button" className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-2 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">+</button>
     <button onClick={decrement} type="button" className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-2 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">-</button>
     <button onClick={reset} type="button" className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-2 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Reset</button>

    </div>
    </div>
  )
}

export default Counter
