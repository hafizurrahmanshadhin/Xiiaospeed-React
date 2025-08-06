import Button from '../components/common/Button';
import bg from '../assets/hero-banner.svg';
import designBg from '../assets/design.png';

import toolsBg from '../assets/section-3-banner.png';
import figma from '../assets/figma.svg';
import marvel from '../assets/marvel.svg';
import asana from '../assets/asana.svg';
import adobephotoshop from '../assets/adobe_photoshop.svg';
import illustrator from '../assets/illustrator.svg';
import adobexd from '../assets/adobe_xd.svg';
import ProjectCard from '../components/common/ProjectCard';
import project1 from '../assets/project-1.png';
import project2 from '../assets/project-2.png';
import project3 from '../assets/project-3.png';
import project4 from '../assets/project-4.png';
import project5 from '../assets/project-5.png';
import project6 from '../assets/project-6.png';
import sliderAuthor from '../assets/sliderAuthor.png';
import disneylogo from '../assets/Disneylogo.png';
import SlideItem from '../components/common/SlideItem';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { useEffect, useRef, useState } from 'react';
import arrowLeft from '../assets/arrow-left.svg';
import arrowRight from '../assets/arrow-right.svg';
import footerBg from '../assets/footerBg.png';
import CountUp from 'react-countup';
import Form from '../components/common/Form';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import AboutDesignSection from '../components/AboutDesignSection';
import AboutHero from '../components/AboutHero';

const About = () => {
  const stats = [
    { id: 1, start: 0, end: 98, duration: 3, label: 'Projects' },
    { id: 2, start: 0, end: 65, duration: 3, label: 'People' },
    { id: 3, start: 0, end: 10, duration: 3, label: 'Years' },
    { id: 4, start: 0, end: 15, duration: 3, label: 'Offices' },
  ];

  const tools = [
    { img: figma, id: 1 },
    { img: marvel, id: 2 },
    { img: asana, id: 3 },
    { img: adobephotoshop, id: 4 },
    { img: illustrator, id: 5 },
    { img: adobexd, id: 6 },
  ];

  const projects = [
    {
      img: project1,
      date: 'May - July 2017',
      title: 'Grids & Alignment',
      category: 'Mobile, UX, Vivid, Concept',
      desc: 'Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.',
      bg: '#E5F1F6',
    },

    {
      img: project2,
      date: 'May - July 2017',
      title: 'Grids & Alignment',
      category: 'Mobile, UX, Vivid, Concept',
      desc: 'Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.',
      bg: '#F2EBEE',
    },

    {
      img: project3,
      date: 'May - July 2017',
      title: 'Grids & Alignment',
      category: 'Mobile, UX, Vivid, Concept',
      desc: 'Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.',
      bg: '#F2EBEE',
    },

    {
      img: project4,
      date: 'May - July 2017',
      title: 'Grids & Alignment',
      category: 'Mobile, UX, Vivid, Concept',
      desc: 'Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.',
      bg: '#E5F1F6',
    },

    {
      img: project5,
      date: 'May - July 2017',
      title: 'Grids & Alignment',
      category: 'Mobile, UX, Vivid, Concept',
      desc: 'Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.',
      bg: '#F2EBEE',
    },

    {
      img: project6,
      date: 'May - July 2017',
      title: 'Grids & Alignment',
      category: 'Mobile, UX, Vivid, Concept',
      desc: 'Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.',
      bg: '#F2EBEE',
    },
  ];

  const slideItem = [
    {
      desc: 'Everyone on the team is expected to meet the same high standards and produce work of the highest calibre, Everyone on the team is expected to meet the same high standards',
      img: sliderAuthor,
      name: 'Michael B. Jordan',
      position: 'VP of Marketing, disney',
      companyLogo: disneylogo,
    },
    {
      desc: 'Everyone on the team is expected to meet the same high standards and produce work of the highest calibre, Everyone on the team is expected to meet the same high standards',
      img: sliderAuthor,
      name: 'Michael B. Jordan',
      position: 'Media manager, HBO',
      companyLogo: disneylogo,
    },
  ];

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);
  const [swiper, setSwiper] = useState(null);
  const [sectionRef, startCount] = useIntersectionObserver(0.5);

  useEffect(() => {
    if (swiper) {
      swiper.navigation.update();
    }
  }, [swiper]);

  const handleSwiper = (swiper) => {
    setSwiper(swiper);
  };
  return (
    <>
      <section className="common-page-body bg-white flex flex-col justify-center w-full h-full">
        <AboutHero/>
        {/* about design section start */}
        <AboutDesignSection />

        {/* about design section end */}

        {/* tools section start */}
        <div
          ref={sectionRef}
          className="tools-section w-full h-screen bg-no-repeat bg-cover bg bg-bottom px-4"
          style={{ backgroundImage: `url(${toolsBg})` }}
        >
          <div className="common-container flex flex-col items-center justify-center h-full">
            <div className="tools-content-wrapper py-[15px] sm:py-[25px] md:py-[30px] lg:py-[44px]">
              <div className="tools-top-area py-[50px] px-[20px] sm:px-[50px] md:px-[120px] lg:px-[150px] flex flex-col justify-center w-full ">
                <div className="grid grid-cols-2  sm:grid-cols- md:grid-cols-4 md:gap-6 lg:gap-8 text-center">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="tools-first-grid-item text-white"
                    >
                      <h2 className="text-[70px] sm:text-[70px] md:text-[90px] lg:text-[110px] xl:text-[130px] font-normal text-[#ECEEE5] love-font sm:leading-[178.5px]">
                        {startCount ? (
                          <CountUp
                            start={stat.start}
                            end={stat.end}
                            duration={stat.duration}
                            redraw
                          />
                        ) : (
                          stat.start
                        )}
                      </h2>
                      <p className="text-[21px] font-bold inter">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="tools-top-area py-[50px] px-[20px] sm:px-[50px] md:px-[120px] lg:px-[150px] flex flex-col w-full gap-[65px]">
                <div className="tools-text-wrapper flex flex-col gap-[17px]">
                  <h1 className="font-semibold text-white text-[24px] sm:text-[28px] md:text-[33px] lg:text-[38px] xl:text-[43px]">
                    <span className="inter">
                      Tools i use in my daily life as UI/UX Designer
                    </span>{' '}
                    🌤{' '}
                  </h1>
                  <p className="text-[#C6C6C6] font-normal text-[18px] inter leading-[23.8px]">
                    Work with many big brands, brings for me great experience.{' '}
                  </p>
                </div>
                <div className="grid grid-cols-6 gap-[20px]">
                  {tools.map((tool, index) => (
                    <div key={index} className="w-full h-full">
                      <img src={tool.img} alt=""  />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* tools section end */}

        {/* projects section start */}
        <div className="py-[50px] sm:py-[70px] md:py-[90px] lg:py-[119px] px-4">
          <div className="common-container">
            <h2 className="text-black text-[35px] lg:text-[43px] font-semibold inter">
              Projects 😎🐱‍💻
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-[50px] py-[50px]">
              {projects?.map((project, idx) => (
                <ProjectCard key={idx} data={project} />
              ))}
            </div>
            <div className="flex justify-center">
              <Button buttonText={'Contact'} />
            </div>
          </div>
        </div>
        {/* projects section end */}

        {/* slider section start */}
        <div
          className="slider-section h-screen bg-no-repeat bg-cover bg bg-bottom flex justify-center items-center px-4"
          style={{ backgroundImage: `url(${toolsBg})` }}
        >
          <div className="slide-container w-[90%] xl:max-w-[1200px] mx-auto relative">
            <div className="sm:py-[25px] md:py-[30px] lg:py-[44px]">
              <Swiper
                ref={swiperRef}
                modules={[Navigation, Autoplay]}
                spaceBetween={30}
                slidesPerView={1}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop={true}
                onSwiper={handleSwiper}
                navigation={{
                  prevEl: '.custom-prev',
                  nextEl: '.custom-next',
                }}
                pagination={{
                  el: '.swiper-pagination',
                  clickable: true,
                }}
              >
                {slideItem.map((slide, index) => (
                  <SwiperSlide key={index}>
                    <SlideItem data={slide} />
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="custom-swiper-nav">
                <button ref={prevRef} className="custom-prev">
                  <img src={arrowLeft} alt=""  />
                </button>
                <button ref={nextRef} className="custom-next">
                  <img src={arrowRight} alt=""  />
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* slider section start */}

        {/* start work section start*/}
        {/* about design section start */}
        <div className="about-design-section py-[50px] sm:py-[70px] md:py-[90px] lg:py-[119px] px-4">
          <div className="common-container">
            <div className="about-design-content-wrapper flex flex-col items-center  w-full gap-[67px]">
              <h1 className="text-[#000] love-font text-[40px] md:text-[60px] lg:text-[80px] xl:text-[100px] font-normal text-center">
                Have a project in mind? <br className="hidden lg:block" />
                Let’s get to work.
              </h1>
              <Button buttonText={'Start work '} />
            </div>
          </div>
        </div>

        {/* start work section end */}

        {/* footer section start */}
        <div
          className="footer-section w-full h-max lg:h-screen bg-no-repeat bg-cover bg bg-bottom flex justify-center items-center pt-[200px] lg:pt-0 pb-[50px] px-4"
          style={{ backgroundImage: `url(${footerBg})` }}
        >
          <div className="common-container flex flex-col justify-center items-center h-full">
            <div className="footer-conten-wrapper flex lg:items-start items-center justify-between flex-col lg:flex-row gap-[20px] sm:gap-[32px] md:gap-[52px] lg:gap-[72px] xl:gap-[92px] ">
              <div className="footer-left flex flex-col gap-[23px]">
                <h1 className="text-white inter text-[30px] xl:text-[56.205px] font-medium leading-[67.447px]">
                  加入Brix 和 4,000+ 位工程 师一起探索全新工作方式
                </h1>
                <p className="text-[#C8C8C8] inter text-lg xl:text-[21.077px] font-normal leading-[31.616px]">
                  加入社区第一时间发现最新的硅谷工作机会，在社群里和全
                  球的远程工作者交流学习
                </p>
              </div>
              <div className="footer-right w-full">
                <div className="footer-form-area w-full h-full mx-auto">
                  <Form />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* footer section End */}
      </section>
    </>
  );
};

export default About;
