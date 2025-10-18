import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/success" element={<div>Success</div>} />
        <Route path="/cancel" element={<div>Fail</div>} />
      </Routes>
    </Router>
  )
}

export default App
