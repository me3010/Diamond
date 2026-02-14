import React from 'react'
import { useNavigate } from 'react-router-dom'
const Homesub1 = () => {
    const x=useNavigate()
  return (
    <div className='w-100    a1  position-relative overflow-hidden ' style={{minHeight:"87vh"}}>
        <div className=' position-absolute w-100 h-100    text-light  over  d-flex  align-items-end '>
            <div className=' container  h-75 pt-5 px-4 '  >
<h1 className='pt-5 pb-4  '  >Discover Timeless Beauty at Diamond Jewelry</h1>
<p> At Diamond Jewelry, every diamond tells a story of timeless elegance and unparalleled brilliance, creating treasures that sparkle forever. From classic designs to contemporary masterpieces, Jwel Jewelry brings you diamonds that captivate, inspire, and celebrate every moment of life. </p>
<button className='btn btn-lg px-5 fs-6 n5 border-0    text-light btn-9 position-relative ' onClick={()=>x("/shop")}> Shop  Now    <i className="bi bi-cart4   d-inline-block   fs-3"  > 
           </i> </button>
    </div>
        </div>
    </div>
    
  )
}

export default React.memo(Homesub1)