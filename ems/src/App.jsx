import React from 'react'
import Login from './Components/Login'
import Events from './Components/Events'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import Attendees from './Components/Attendees';
import Navbar from './Components/Navbar';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Dashboard from './Components/Dashboard';
function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/Dashboard' element={<Dashboard/>}/>
          <Route path='/' element={<Login/>}/>
          <Route path='/Events' element={<Events/>}/>
          <Route path='/Attendees' element={<Attendees/>}/>
          <Route path='/Navbar' element={<Navbar/>}/>
        </Routes>
      </Router>
    
      {/* <Login/>
      <Events/>
      <Attendees/>   */}
    </div>
  )
}

export default App