import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='container'>
      <div className="header" ><h1>Header</h1></div>
      <div className="mainSection" >
      <div className='menusection'>
        <ul className='sidebar'>
          <li>Aboutus</li>
          <li>Dashboard</li>
          <li>Register</li>
          <li>Login</li>
          <li>Contact us</li>
        </ul>
      </div>
    
  <div className='aboutus' id='aboutus'>
    <h1>aboutus</h1>
    

    
  </div>
  
</div>
      <div className="footer"><h1>Footer</h1></div>
    </div>
    </>
  )
}

export default App













