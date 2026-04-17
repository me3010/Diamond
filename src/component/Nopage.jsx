import React from 'react'

const Nopage = () => {
  return (
   <div className="loader   justify-content-center    d-flex     align-items-center      ">
      <lottie-player
        src="https://lottie.host/a1e9a481-fb93-486a-8206-2a15a0ebcb9c/Ako7S2MMbC.json" 
        background="transparent"
        speed="1"
        style={{ width: "700px", height: "600px" , margin :"110px 0"}}
        loop
        autoplay
        className =" d-inline-block   "
      ></lottie-player>
 
    </div>
  )
}

export default  React.memo(Nopage)