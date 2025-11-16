import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/effect-creative";
import "swiper/css/navigation";
import { EffectCreative, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function HeroStyle3() {
  return (
    <section className="hero-sec3">
      <div className="hero-slider owl-carousel owl-theme position-relative">
        <Swiper
          effect={"creative"}
          creativeEffect={{
            prev: {
              shadow: true,
              translate: [0, 0, -400],
            },
            next: {
              translate: ["100%", 0, 0],
            },
          }}
          rewind={true}
          navigation={{
            nextEl: ".owl-next",
            prevEl: ".owl-prev",
          }}
          modules={[Navigation, EffectCreative]}
        >
          <SwiperSlide>
            <div
              className="item hero-slider-item"
              style={{
                backgroundImage: "url(/images/hero/trainingHeroBg.png)",
              }}
            >
              {/* hero-slider-item1 */}
              <div className="slider-img-overlay">
                <div className="container">
                  <div className="row">
                    <div className="offset-lg-2 col-lg-8">
                      <div className="hero-content text-center">
                        <span className="hero-tagline " style={{ fontSize: '24px' }}>
                          Enervib India Pvt. Ltd.
                        </span>
                        <h1 className="hero-title tx-white">
                          Engage-Enhance-Excel
                        </h1>
                        <p>
                          We provide world class Training for your Industry.
                          We train future maintenance professionals to excel in the field of Reliability, Energy
                          and Asset Management.
                        </p>
                        <div className="hero-btn-area">
                          <Link to="/about" className="thm-btn">
                            <span className="txt">Read More</span>
                          </Link>
                          <Link
                            to="/contact"
                            className="thm-btn thm-btn-style2 btm-rm"
                          >
                            <span className="txt">Contact Us</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="item hero-slider-item"
              style={{
                backgroundImage: "url(/images/hero/servicesHeroBg.png)",
              }}
            >
              {/* hero-slider-item2 */}
              <div className="slider-img-overlay">
                <div className="container">
                  <div className="row">
                    <div className="offset-lg-2 col-lg-8">
                      <div className="hero-content text-center">
                        <span className="hero-tagline" style={{ fontSize: '24px' }}>
                          Enervib India Pvt. Ltd.
                        </span>
                        <h1 className="hero-title tx-white">
                          Sense-Serve-Sustain
                        </h1>
                        <p>
                          We provide world class Services for your Industry in the field of Reliability, Energy, IIOT
                          and Asset Management.
                        </p>
                        <div className="hero-btn-area">
                          <Link to="/about" className="thm-btn">
                            <span className="txt">Read More</span>
                          </Link>
                          <Link
                            to="/contact"
                            className="thm-btn thm-btn-style2 btm-rm"
                          >
                            <span className="txt">Contact Us</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="item hero-slider-item"
              style={{
                backgroundImage: "url(/images/hero/productsHeroBg.png)",
              }}
            >
              {/* hero-slider-item3 */}
              <div className="slider-img-overlay">
                <div className="container">
                  <div className="row">
                    <div className="offset-lg-2 col-lg-8">
                      <div className="hero-content text-center">
                        <span className="hero-tagline" style={{ fontSize: '24px' }}>
                          Enervib India Pvt. Ltd.
                        </span>
                        <h1 className="hero-title tx-white" >
                          Sensor-Software-Solution
                        </h1>
                        <p>
                         We provide Products to monitor health of machine, Track Energy and carbon emissions for sustainable future.
                        </p>
                        <div className="hero-btn-area">
                          <Link href="/about" className="thm-btn">
                            <span className="txt">Read More</span>
                          </Link>
                          <Link
                            href="/contact"
                            className="thm-btn thm-btn-style2 btm-rm"
                          >
                            <span className="txt">Contact Us</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
        <div className="owl-nav d-none d-md-block" style={{ zIndex: 9 }}>
          <a href="#" onClick={(e) => e.preventDefault()} className="owl-prev">
            <i className="flaticon-left-arrow" />
          </a>
          <a href="#" onClick={(e) => e.preventDefault()} className="owl-next">
            <i className="flaticon-right-arrow" />
          </a>
        </div>
      </div>
      <div className="container-fulid">
        <div className="row"></div>
      </div>
    </section>
  );
}
