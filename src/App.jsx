import React from 'react'
import { Routes, Route, Outlet } from 'react-router-dom'
import HomePage from './page/HomePage/HomePage'
import Layout from './component/Layout'
import ProFile from './page/HomePage/ProFile'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path='profile' element={<ProFile />} />
      </Route>
    </Routes>
  )
}

export default App

