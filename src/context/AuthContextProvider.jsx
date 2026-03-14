import React, { useState } from 'react'
import { AuthContext } from './AuthContext'
const AuthContextProvider = ({ children }) => {
  const [login, setLogin] = useState(false)

  return (
    <>
      <AuthContext.Provider value={{ login, setLogin }}>{children}</AuthContext.Provider>
    </>
  )
}

export default AuthContextProvider
