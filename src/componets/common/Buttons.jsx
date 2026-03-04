import React, { Children } from 'react'

function Buttons({className,btntxt,children}) {
  return (
    <button className={`px-3.75 py-2.5 border-2 border-white duration-200 rounded-2xl  hover:border-blue-500 ${className}`}>{btntxt}{children}</button>
  )
}

export default Buttons