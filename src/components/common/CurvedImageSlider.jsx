import React, { useEffect, useRef } from "react";
import Flickity from "flickity";
import "flickity/dist/flickity.min.css";
import "../../index.css";
import sliderImg1 from "../../assets/sliderImg-1.jpg";
import sliderImg2 from "../../assets/sliderImg-2.jpg";
import sliderImg3 from "../../assets/sliderImg-3.jpg";
import sliderImg4 from "../../assets/sliderImg-4.jpg";
import sliderImg5 from "../../assets/sliderImg-5.jpg";
import sliderImg6 from "../../assets/sliderImg-6.jpg";

const CurvedImageSlider = () => {
  const sliderRef = useRef(null);

  useEffect(() => {
    if (!sliderRef.current) return;

    const flickity = new Flickity(sliderRef.current, {
      cellAlign: "left",
      wrapAround: true,
      freeScroll: true,
      prevNextButtons: false,
      autoPlay: 1500, // Optional: Add autoplay if needed
    });

    return () => flickity.destroy();
  }, []);

  const images = [
    { img: sliderImg1, alt: "Nature Scene 1" },
    { img: sliderImg2, alt: "Nature Scene 2" },
    { img: sliderImg3, alt: "Nature Scene 3" },
    { img: sliderImg4, alt: "Nature Scene 4" },
    { img: sliderImg5, alt: "Nature Scene 5" },
    { img: sliderImg6, alt: "Nature Scene 6" },
  ];

  return (
    <div className="slider" ref={sliderRef}>
      {images.map((image, index) => (
        <div className="slider__el" key={index}>
          <div className="slider__img">
            {/* Fixed image source access */}
            <img src={image.img} alt={image.alt} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default CurvedImageSlider;