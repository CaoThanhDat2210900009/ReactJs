import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import CtdNavBar from './components/ctdNavBar'
import CtdHome from './pages/ctdHome'
import CtdAbout from './pages/ctdAbout'
import CtdContact from './pages/ctdContact'
import CtdProduct from './pages/ctdProduct'
import CtdProductDetail from './pages/ctdProductDetail'
import CtdNotFound from './pages/ctdNotFound'

export default function CtdApp() {
  return (
    <div className='container border'>
      <h1>React Route - Demo [Cao Thành Đạt]</h1>
      <hr />
      <BrowserRouter>
        <CtdNavBar />
        <Routes>
          <Route path='/' element={<CtdHome />} />
          <Route path='/about' element={<CtdAbout />} />
          <Route path='/contact' element={<CtdContact />} />

          {/* Nested route */}
          <Route path='/products' element={<CtdProduct />}>
            <Route path=":id" element={<CtdProductDetail />} />
          </Route>

          {/* 404 page */}
          <Route path='*' element={<CtdNotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
