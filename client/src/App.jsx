import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

import { BrowserRouter,Routes,Route } from 'react-router-dom'

import Login from './components/Login/Login'
import Documents from './components/UI/Documents'
import DashboardLayout from './components/UI/DashboardLayout'


function App() {

  return (
    <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/dashboard' element={
            <DashboardLayout>
                <Documents />
            </DashboardLayout>
            
          } />
        </Routes>
    </BrowserRouter>
  )
}

export default App
