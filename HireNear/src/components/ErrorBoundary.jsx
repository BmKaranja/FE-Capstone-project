import React from 'react'

function ErrorBoundary() {
  return (
    <div>
        <p className='text-blue-900 text-3xl'>404 PAGE NOT FOUND</p>
        <button className='bg-blue-500 text-white px-4 py-2 rounded mt-4'>
            <Link to='/'>Go Home </Link>
            </button>
    </div>
  )
}

export default ErrorBoundary
