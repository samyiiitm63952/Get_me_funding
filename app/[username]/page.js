import React from 'react'

const Username = async ({params}) => {
  const resolvedParams = await params;
  return (
    <div className='text-white'>{resolvedParams.username}</div>
  )
}

export default Username