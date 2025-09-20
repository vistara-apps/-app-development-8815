import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import Experiments from './pages/Experiments'
import CustomerArchetypes from './pages/CustomerArchetypes'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="experiments" element={<Experiments />} />
        <Route path="archetypes" element={<CustomerArchetypes />} />
      </Route>
    </Routes>
  )
}

export default App