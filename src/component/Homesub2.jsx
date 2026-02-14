import React from 'react'

const Homesub2 = () => {
    const product = [
  {
    x: "bi bi-gem",
    h: "Premium Diamonds",
    b: "Discover a luxurious collection of  diamonds crafted  for you."
  },
  {
    x: "bi bi-award",
    h: "Certified Quality",
    b: "All our jewelry pieces come with trusted certification."
  },
  {
    x: "bi bi-shield-check",
    h: "Secure Shopping",
    b: "Enjoy safe shopping experience with advanced security systems. "
  },
  {
    x: "bi bi-stars",
    h: "Exclusive Designs",
    b: "Explore unique  jewelry designs created  for special moments."
  }
];

  return (
     <div className="row mt-5 rounded-2  row-cols-lg-4 row-cols-1 g-4 row-cols-md-2  mb-5    n5    m-auto       px-4  pb-5  shadow-lg "  style={{width:"86%"}}>
{product.map((e)=>( 
 <div key={e.x} className="col  pb-4 ">
    <div className="card  border-0   bg-transparent  text-light  ">
      <div className={` card-body   text-center    p-0    `}>
      <i className= {`     fs-2 d-inline-block ${ e.x}`} ></i> 
        <h5 className="card-title  pt-1   text-uppercase "> {e.h}</h5>
        <p className="card-text  ">{e.b}</p>
       </div>
    </div>
  </div>
))

}
</div>
  )
}

export default React.memo( Homesub2 ) 
 
 