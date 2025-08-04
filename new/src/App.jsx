import React from 'react'
import Navbar from './components/Navbar.jsx'
import Addcard from './components/Counter.jsx'
import Counter from './components/Counter.jsx'
import AnotherComponent from './components/AnotherComponent.jsx'

const App = () => {

  const [toggle, setToggle] = React.useState(true);

  const handleToggle = () => {
    setToggle(!toggle);
  }

  return (
    <div>
      <Navbar />

      <button onClick={handleToggle} className="text-bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 :focus:ring-red-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Toggle</button>
     {toggle== true ? <Counter /> : <AnotherComponent />}
     
    </div>
  )
}
  

export default App
