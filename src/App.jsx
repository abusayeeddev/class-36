import React from 'react'
import Header from './componets/leyout/Header'
import { Routes, Route } from 'react-router-dom'
import RootLayout from './componets/leyout/RootLayout'
import Home from './componets/page/Home'
import About from './componets/page/About'

import Portfolis from './componets/page/Portfolis'
import Contace from './componets/page/Contace'
import Services from './componets/page/Services'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<RootLayout/>}>
          <Route index element={<Home/>} />
          <Route path="about" element={<About/>} />
          <Route path="services" element={<Services/>} />
          <Route path="portfolio" element={<Portfolis/>} />
          <Route path="contact" element={<Contace/>} />

        </Route>
      </Routes>
    </>
  )
}

export default App