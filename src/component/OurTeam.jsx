import React from 'react'

const OurTeam = () => {
  const info = [
  {
    url: "https://i.pinimg.com/736x/4a/d9/21/4ad9213b57b4d09a0ed99b01e503793c.jpg",
    name: "Lina Hassan",
    jop: "Jewelry Designer",
  },
  {
    url: "https://i.pinimg.com/736x/d9/88/4f/d9884f1cacce54f886a2c3ac461ad789.jpg",
    name: "Daniel Carter",
    jop: "Gold Specialist",
  },
  {
    url: "https://i.pinimg.com/736x/3e/58/9e/3e589e78bc0292bd1dc496df82d4089f.jpg",
    name: "Sophia Laurent",
    jop: "Diamond Designer",
  },
  {
    url: "https://i.pinimg.com/736x/a5/b3/b6/a5b3b6b3146a8a94f905feff61d98468.jpg",
    name: "Omar Khaled",
    jop: "  Jewelry Craftsman",
  },
  {
    url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    name: "Isabella Rossi",
    jop: " Jewelry Artist",
  }
];


  return (
    <div  className='  py-5    '> 
    
    <h1 className='my-5 pt-5 pb-4 text-center  position-relative    ' style={{top:"20px"}} >Our Creative Team</h1>
    <div className=' row row-cols-1 row-cols-md-2 row-cols-sm-2     row-cols-xl-3 g-4   mx-auto  mb-5 ' style={{width:"95%"}}> 
{ info.map((e)=>(
      <div  className="col  " key={e.url}>

<div  className="card  border-2 border  sh border-black border-end-0 border-start-0 border-top-0   p-3  rounded-5 "  >
  <div  className="row   g-3">
    <div  className="col-md-5 d-flex    justify-content-center  p-0 align-items-center justify-content-lg-end  justify-content-md-end">
      <img src= {`${e.url}`}  className="   g22" alt="..."/>
    </div>
    <div  className="col-md-7   ">
      <div  className="card-body   text-center   w-auto   ">
         <h3 className="card-text  mb-5 pt-2 ">{e.name}</h3>
         <p className='nm '> {e.jop}</p>
       </div>
    </div>
  </div>
</div>

  </div>
))}
    
   


  
    
    </div>
    </div>
  )
}

export default  React.memo(OurTeam)