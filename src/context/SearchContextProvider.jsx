import React, { useState } from 'react'
import { searchContext } from './SearchContext'
const SearchContextProvider = ({ children }) => {
  const [search, setSearch] = useState('')
  return (
    <>
      <searchContext.Provider value={{ search, setSearch }}>{children}</searchContext.Provider>
    </>
  )
}

export default SearchContextProvider
