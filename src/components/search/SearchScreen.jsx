import React from 'react'
import SearchComponent from './SearchComponent'
import TrendingCategories from './TrendingCategories'

const SearchScreen = () => {
  return (
    <main className='screen bg-white px-5'>
        <SearchComponent/>
        <TrendingCategories/>
    </main>
  )
}

export default SearchScreen