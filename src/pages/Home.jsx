import computerImg from "../assets/computer.png";
import deskImg from "../assets/desk.png";
import windowImg from "../assets/window.png";
import paintingImg from "../assets/painting.png";
import btnBg from "../assets/btn-bg.png";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section
      className="h-screen bg-[#FFEED8] font-cubic pt-[50px] px-0 sm:px-[35px] md:px-[55px] lg:px-[75px] flex justify-between flex-col bg-no-repeat homepage-background"
      style={{
        backgroundImage: `url(${windowImg})`,
        backgroundPosition: "center 50px",
      }}
    >
      <div className="max-w-[211px] md:w-1/2 min-[1300px]:w-full overflow-hidden md:mt-2 lg:mt-12 xl:mt-16 2xl:mt-20 md:ml-2 lg:ml-12 xl:ml-16 2xl:ml-20">
        <img
          src={paintingImg}
          className="w-[50%] md:w-[65%] lg:w-[80%] min-[1300px]:w-full h-full object-cover sm:block hidden"
          alt="computer image"
        />
      </div>

      <div className="relative">
        <div className="w-[94%] sm:w-[90%] md:w-[80%] lg:w-[760px] mx-auto overflow-hidden relative mb-[67px] md:mb-[47px] lg:mb-4">
          <img
            src={computerImg}
            className="w-full h-full object-cover shrink-0"
            alt="computer image"
          />

          <div className="max-w-[200px] min-[450px]:max-w-[220px] sm:max-w-[270px] absolute top-[10%] min-[450px]:top-[12%] md:top-[10%] lg:top-[15%] left-[10%] min-[450px]:left-[12%] md:left-[11%] lg:left-[17%] xl:left-[20%] flex flex-col items-center">
            <h2 className="text-white text-lg sm:text-xl lg:text-2xl 2xl:text-3xl">I’m Weng Bryan</h2>
            <p className="mt-1 sm:mt-2 md:mt-3 lg:mt-4 mb-2 sm:mb-4 md:mb-6 lg:mb-8 text-xs sm:text-sm lg:text-base text-[#cfcfcf] text-center">
              I'm a creative freelancer based in I'm a creative freelancer based
              inI'm a creative freelancer based in
            </p>
            <Link
              to="/animations"
              className="max-w-[186px] w-full flex items-center justify-center text-[#262626] text-base sm:text-lg py-1 sm:py-3 duration-300 active:scale-95 bg-no-repeat bg-cover"
              style={{ backgroundImage: `url(${btnBg})` }}
            >
              Click
            </Link>
          </div>
        </div>

        <div className="w-full homepage-footer-height  absolute left-0 bottom-0 shrink-0">
          <img
            src={deskImg}
            className="w-full h-full shrink-0"
            alt="desk image"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
