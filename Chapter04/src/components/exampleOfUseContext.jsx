import React from 'react'
import { UserContext } from '../userContext'
import { useContext } from 'react'
const exampleOfUseContext = () => {

    const name = useContext(UserContext)
  return (
    <div>exampleOfUseContext {name[0].firstname}</div>
  )
}

export default exampleOfUseContext