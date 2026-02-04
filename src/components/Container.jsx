import React, { Children } from 'react'

const Container = ({className , children}) => {
  return (
    <div className={`m-auto max-w-330 ${className}`}>
      {children}
    </div>
  )
}

export default Container
