import React, { useRef, useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import Proinfo from "./Proinfo";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { NavLink } from "react-router-dom";

const Homesub3 = ({ addToCart,orderaddes }) => {
 const handle = (product) => {
  addToCart({
    id: product.id,
    url: product.url,
    price: product.price,
    des: product.desc,
    qty: 1,  name:product.n,
            catg:product.catg
  });
  orderaddes({
    id: product.id,
    url: product.url,
    price: product.price,
    des: product.desc,
    qty: 1,  name:product.n,
            catg:product.catg
  });
};

  const [show, setshow] = useState(false);
  const timer = useRef(null);
  const swiperRef = useRef(null);
  const handleCartClick = () => {
    setshow(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setshow(false), 1000);
  };

  return (
    <div className="m-auto pt-3   py-5 overflow-hidden">
      <h3 className="text-center text-uppercase  ">Timeless Treasures</h3>
      <p
        className="bg-black mx-auto my-3  "
        style={{ width: "100px", height: "5px" }}
      ></p>

      <div className="mx-auto      " style={{ width: "72%" }}>
        <Swiper
          className="mySwiper w-100"
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          modules={[Autoplay, Navigation]}
          spaceBetween={80}
          slidesPerView={1}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
          loop={Proinfo.length > 3}
          autoplay={{ delay: 10000, disableOnInteraction: false }}
        >
          {Proinfo.slice(0, 16).map((e) => (
            <SwiperSlide key={e.id}>
              <div className="    item py-2  ">
                <div className="card  shadow-sm border-0">
                  <div
                    className="p-5   text-center n5 position-relative rounded-2  d-flex justify-content-center align-items-center"
                    onDragStart={(event) => event.preventDefault()}
                  >
                    <img
                      className="rounded-2"
                      src={e.url}
                      alt={e.n}
                      style={{ height: "210px", width: "200px" }}
                    />
                    <p className=" position-absolute start-0 w-auto ms-1   mt-3  bg-light top-0 px-2 fs-6 rounded-2 ">
                      HOT
                    </p>
                  </div>
                  <div className="card-body">
                    <NavLink
                      to={`/shop/${e.id}`}
                      className="text-uppercase  text-dark d-inline-block   text-decoration-none n mt-4 pb-5 fs-3 "
                    >
                      {e.n}
                    </NavLink>
                    <hr style={{ width: "100%" }} />
                    <div className="  d-flex justify-content-between    align-items-center">
                      <h4 className="   mt-3 d-inline-block">{e.price}JD</h4>
                      <i
                        className="bi bi-cart4 fs-2 text-dark d-inline-block  "
                        style={{ cursor: "pointer" }}
                        onClick={( ) => {
                          handleCartClick();
                          handle(e);
                        }}
                      ></i>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="text-center mt-2  ">
          <i
            className="bi bi-arrow-left-circle fs-1 mx-3 text-dark"
            style={{ cursor: "pointer" }}
            onClick={() => swiperRef.current?.slidePrev()}
          ></i>
          <i
            className="bi bi-arrow-right-circle fs-1 mx-3 text-dark"
            style={{ cursor: "pointer" }}
            onClick={() => swiperRef.current?.slideNext()}
          ></i>
        </div>
      </div>

      {show && (
        <div className="modal fade show d-block  " style={{ zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content  ">
              <div className="modal-body text-center ">
                <DotLottieReact
                  src="https://lottie.host/70019e8d-69a7-447e-8180-00bd2de2c4d1/n01B4CNZDE.lottie"
                  autoplay
                  loop
                  style={{ width: "150px", height: "150px", margin: "0 auto" }}
                />
                <h3 className="mt-3 fw-bold">Product added to cart!</h3>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(Homesub3);
