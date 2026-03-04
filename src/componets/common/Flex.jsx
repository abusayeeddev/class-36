import React from 'react'

function Flex({className, children}) {
  return (
    <div className={`flex items-center ${className}`}>{children}</div>
  )
}

export default Flex