import React, { Children } from 'react'

function Container({className, children}) {
  return (
    <div className={`max-w-330 mx-auto ${className}`}>{children}</div>
  )
}

export default Container