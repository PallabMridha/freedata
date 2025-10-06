import React from 'react'
import Hader from './Hader'
import { Outlet } from 'react-router-dom'
import Fouter from './Fouter'

const Routlayouts = () => {
  return (
   <>
   <Hader/>
   <Outlet/>
   <Fouter/>
   </>
  )
}

export default Routlayouts
