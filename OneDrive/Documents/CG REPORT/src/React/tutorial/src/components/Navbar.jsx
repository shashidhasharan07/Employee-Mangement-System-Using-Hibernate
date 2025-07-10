import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <>
        <NavLink to = "/">Welcome</NavLink>
        <br></br>
        <NavLink to = "/java">JAVA</NavLink>
        <br></br>
        <NavLink to = "/python">PYTHON</NavLink>
        <br></br>
        <NavLink to = "/golang">GOLANG</NavLink>
    </>
  )
}