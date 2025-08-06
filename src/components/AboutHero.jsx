
import bg from '../assets/hero-banner.svg';
import Button from './common/Button';
import { Typewriter } from 'react-simple-typewriter';

const AboutHero = () => {
  return (
    <div
      className="hero-section w-full h-max md:h-screen bg-no-repeat bg-cover bg-bottom px-4 py-6 md:py-0"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="flex common-container w-full h-full items-center justify-between flex-col lg:flex-row gap-[50px]">
        {/* Left Content */}
        <div className="w-full flex flex-col gap-[18px] text-center md:text-left">
          <h1 className="text-white text-center lg:text-left love-font text-[50px] sm:text-[70px] lg:text-[100px] xl:text-[121px] font-normal leading-[120%] capitalize">
            <Typewriter
              words={['About Me']}
              loop={1}
              cursor
              cursorStyle=".."
              typeSpeed={90}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </h1>
          <p className="text-white inter text-[15px] sm:text-[16px] md:text-[17px] lg:text-[18px] font-medium leading-[164%] max-w-[581px] mx-auto lg:mx-0 mb-3 md:mb-[22px]">
            I’m a passionate Full Stack Developer with a strong foundation in
            both frontend and backend technologies. I specialize in building
            scalable web applications with clean, maintainable code. From
            crafting intuitive user interfaces with React and Tailwind CSS to
            developing robust APIs and databases using Node.js and MongoDB, I
            take pride in delivering end-to-end digital solutions that solve
            real-world problems. I thrive in collaborative environments and
            constantly seek to learn, grow, and create impactful software.
          </p>
          <div className="flex justify-center lg:justify-start">
            <Button buttonText="Contact" />
          </div>
        </div>

        {/* Right Decorative Space */}
        <div className="w-full flex justify-center items-center pl-[50px] md:pl-0">
          <div className="empty-space-content-wrapper h-[300px] sm:h-[356px] md:h-[376px] lg:h-[396px] xl:h-[436px] w-[280px] sm:w-[353px] md:w-[373px] lg:w-[393px] xl:w-[433px] relative">
            <div className="hero-empty-space h-[220px] sm:h-[256px] md:h-[276px] lg:h-[296px] xl:h-[316px] w-[220px] sm:w-[253px] md:w-[273px] lg:w-[293px] xl:w-[313px] rounded-[50px]" />

            {/* Top Badge */}
            <div className="flex items-center gap-[15px] bg-white absolute -top-[20px] right-[0px] md:h-[80.181px] pl-[15px] pr-[20px] py-[10px] rounded-[50px] [box-shadow:0px_4px_50px_0px_rgba(0,_0,_0,_0.15)]">
              <div className="hero-empty-space-card-img-area">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 60 61"
                  fill="none"
                  className="w-8 md:w-10 lg:w-12 xl:w-14 h-8 md:h-10 lg:h-12 xl:h-14"
                >
                  <circle cx="30" cy="30.1514" r="30" fill="#D9D9D9" />
                </svg>
              </div>
              <div className="hero-empty-space-card-text-area">
                <p className="flex items-center gap-[5px] text-[15px] poppins">
                  <span className="font-semibold text-[#000]">4k+</span>
                  <span className="font-medium text-[#979797]">Reviews</span>
                </p>
              </div>
            </div>

            {/* Bottom Badge */}
            <div className="hero-empty-space-card hero-empty-space-card-2 flex items-center gap-[15px] bg-white absolute bottom-[80px] -left-[56px] md:h-[80.181px] pl-[15px] pr-[20px] py-[10px] rounded-[50px] [box-shadow:0px_4px_50px_0px_rgba(0,_0,_0,_0.15)]">
              <div className="hero-empty-space-card-img-area">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 60 61"
                  fill="none"
                  className="w-8 md:w-10 lg:w-12 xl:w-14 h-8 md:h-10 lg:h-12 xl:h-14"
                >
                  <circle cx="30" cy="30.1514" r="30" fill="#D9D9D9" />
                </svg>
              </div>
              <div className="hero-empty-space-card-text-area">
                <p className="flex items-center gap-[5px] text-[15px] poppins">
                  <span className="font-semibold text-[#000]">4k+</span>
                  <span className="font-medium text-[#979797]">Reviews</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutHero;
