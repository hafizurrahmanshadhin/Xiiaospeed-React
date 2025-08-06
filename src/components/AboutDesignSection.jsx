import  { useState } from 'react';
import figureImg from '../assets/figure.png';
import dummyBg from '../assets/design.png';

// Dummy image for background
// const dummyBg = 'https://via.placeholder.com/548x483';

const designData = {
  'UX/UI Design': {
    number: '01',
    title: 'UI/UX Design',
    description:
      'Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a. ',
    detail:
      'We create intuitive and user-friendly interfaces using research-backed design principles. Our focus is to improve user satisfaction and drive engagement through effective visual and interactive design.',
    background: dummyBg,
  },
  Branding: {
    number: '02',
    title: 'Branding',
    description:
      'Creating memorable and consistent brand identities to elevate your business presence.',
    detail:
      'We develop cohesive brand strategies, logo designs, and brand guidelines that reflect your business values and connect emotionally with your audience.',
    background: dummyBg,
  },
  Development: {
    number: '03',
    title: 'Development',
    description:
      'We build secure, high-performance websites and web applications tailored to your needs.',
    detail:
      'Our development team ensures your web solutions are fast, scalable, and secure — using modern frameworks and best coding practices.',
    background: dummyBg,
  },
  Marketing: {
    number: '04',
    title: 'Marketing',
    description:
      'Maximize your reach with tailored digital marketing strategies that convert.',
    detail:
      'From SEO to PPC and social media, we create strategies that generate leads and boost your online presence effectively.',
    background: dummyBg,
  },
  Support: {
    number: '05',
    title: 'Support',
    description:
      '24/7 technical support to ensure your systems stay up and running smoothly.',
    detail:
      'We provide reliable customer support and maintenance services, ensuring uninterrupted business operations around the clock.',
    background: dummyBg,
  },
};
  

const AboutDesignSection = () => {
  const [selected, setSelected] = useState('UX/UI Design');
  const { number, title, description, background, detail } =
    designData[selected];

  return (
    <div className="about-design-section py-[50px] sm:py-[70px] md:py-[90px] lg:py-[119px] px-4 md:pl-12">
      <div className="common-container">
        <div className="about-design-content-wrapper flex flex-col md:flex-row items-center justify-between w-full gap-[120px] xl:gap-[164px]">
          {/* first column */}
          <div
            className="about-design-content-left sm:w-[548px] md:w-[648px]  h-[483px] bg-no-repeat bg-cover relative w-full"
            style={{ backgroundImage: `url(${background})` }}
          >
            <div className="design-left-card p-[17px] bg-[#074061] flex flex-col gap-[14px] sm:gap-[18px] md:gap-[26px] lg:gap-[34px] w-[377px] md:max-w-[80%] absolute -bottom-16 left-1/2 transform -translate-x-1/2">
              <div>
                <p className="text-white font-normal text-[13px] inter">
                  {number}
                </p>
                <h2 className="text-white  font-[inter] text-[20px] md:text-[23px] not-italic font-semibold leading-[normal]">
                  {title}
                </h2>
              </div>
              <p className="text-[#FFF] font-[inter] text-[14px] not-italic font-normal leading-[23.8px]">
                {description}
              </p>
            </div>
            <div className="hidden md:block absolute top-[126px] -right-[100px]">
              <img src={figureImg} alt="" />
            </div>
          </div>

          {/* second column */}
          <div className="flex flex-col gap-[50px] w-full">
            <p className="text-[#454D55] font-normal text-sm md:text-base xl:text-[18px] inter leading-[29.52px]">
              {detail}
            </p>

            <div className="button-wrapper flex flex-col items-start gap-[16px]">
              {Object.keys(designData).map((key) => (
                <button
                  key={key}
                  onClick={() => setSelected(key)}
                  className={`${
                    selected === key ? 'active' : ''
                  } transition-all duration-300 px-4 py-2 rounded text-left`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutDesignSection;
