import React, { useRef,  useEffect } from 'react'

const Moveup = () => {

  const up = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY== screenY  ) {

        up.current.style.display = "none"
      } else {
        up.current.style.display = "block"
      }
    }

    window.addEventListener("scroll", handleScroll)

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <i
        ref={up}
        className="bi bi-arrow-up-circle-fill nm position-fixed fs-2 bottom-0 me-2 mb-2 end-0"
        style={{ display: "none", cursor: "pointer" }}
        onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}
      ></i>
    </>
  )
}

export default React.memo(Moveup)
