import React from 'react'
import { Search } from 'lucide-react';

const SearchFilter = ({searchTerm, setSearchTerm}) => {
  return (
    <>
    <div className='my-4 p-3 bg-gray-900 rounded-2xl shadow-xl border border-y-gray-800'>
      <div className='flex items-center border border-gray-700 rounded-xl overflow-hidden bg-gray-800'>
        <Search className='w-5 h-5 text-gray-500 ml-4 '/>
        <input type="text" placeholder='Search high-perfomance product by name or feature...'
         className='w-full p-2 outline-none text-white bg-gray-800 placeholder-gray-500 font-medium'
         value={searchTerm} 
         onChange={(e) => setSearchTerm(e.target.value)}/>
      </div>
    </div>
    </>
  )
}

export default SearchFilter
