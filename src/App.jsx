import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import Dashboard from './components/Dashboard'
import WorkflowEditor from './components/WorkflowEditor'
import Header from './components/Header'

function App() {
  const [user, setUser] = useState(null)

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<LandingPage setUser={setUser} />} />
        <Route path="/dashboard" element={<Dashboard user={user} />} />
        <Route path="/editor/:workflowId?" element={<WorkflowEditor user={user} />} />
      </Routes>
    </div>
  )
}

export default App