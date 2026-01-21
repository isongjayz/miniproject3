// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from 'react-router-dom';

// Import Swiper styles
import 'swiper/css';

import './VisualCarousel.css';

const VisualCarousel = () => {
    return (
        <section className="home-visual">
            <div className="inner">
                <Swiper className="home-visual_slide">
                    <SwiperSlide>
                        <p>행복</p>
                        <img src="./images/visual1.jpg" alt="" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <p>사랑</p>
                        <img src="./images/visual2.jpg" alt="" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <p>교감</p>
                        <img src="./images/visual3.jpg" alt="" />
                    </SwiperSlide>
                </Swiper>

                <div className="home-visual_cta">
                    <Link to="/inquiry" className="home-visual_btn">
                        입양문의 →
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default VisualCarousel;
