 import React  from "react";
  const Loader = () => {
  return (
    <div className="loader   justify-content-center    d-flex     align-items-end  text-center   z-3  ">
      <lottie-player
        src="https://assets10.lottiefiles.com/packages/lf20_usmfx6bp.json" 
        background="transparent"
        speed="1"
        style={{ width: "700px", height: "600px" }}
        loop
        autoplay
        className =" d-inline-block "
      ></lottie-player>
 
    </div>
  );
};

export default React.memo(Loader)  ;


 