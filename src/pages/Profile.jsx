import heroBg from "../assets/hero.png";
import theme from "../assets/theme-bg.png";
import pageBg from "../assets/bg-theme.png";
import boyBrown from "../assets/boy-brown.png";
import characterBg from "../assets/character-bg.png";
import characterHead from "../assets/character-head.png";
import workPreviewBg from "../assets/work-preview-bg.png";
import boyImg from "../assets/boy.png";
import messageImg from "../assets/message-bg.png";
import { Link } from "react-router-dom";
import addressBg from "../assets/address-bg.png";
import socialBg from "../assets/social-bg.png";
import facebook from "../assets/facebook.png";
import insta from "../assets/insta.png";
import youtube from "../assets/youtube.png";
import themeBtn from "../assets/theme-btn.png";
import { useState } from "react";

const Profile = () => {
  const [lightTheme, setLightTheme] = useState(false);

  const address = [
    {
      label: "Contact Me",
      link: "/contact-me",
    },
    {
      label: "About me",
      link: "/about",
    },
    {
      label: "experience",
      link: "/experience",
    },
  ];
  const social = [
    {
      label: "facebook",
      link: "#",
      logo: facebook,
    },
    {
      label: "instagram",
      link: "#",
      logo: insta,
    },
    {
      label: "youtube",
      link: "#",
      logo: youtube,
    },
  ];

  return (
    <section
      className={`min-h-screen p-4 sm:p-6 lg:p-10 bg-cover bg-no-repeat ${
        lightTheme ? "" : "bg-[#18181F]"
      }`}
      style={lightTheme ? { backgroundImage: `url(${pageBg})` } : {}}
    >
      <div className="max-w-[1585px] w-full mx-auto space-y-6 sm:space-y-10 lg:space-y-14">
        <div className="flex items-stretch justify-between 2xl:flex-row flex-col 2xl:gap-0 lg:gap-12 sm:gap-8 gap-6">
          <div
            className="bg-no-repeat bg-center bg-cover 2xl:max-w-[1077px] w-full aspect-[1078/643] relative shrink-0"
            style={{ backgroundImage: `url(${heroBg})`,}}
          >
            <h2 className="text-white text-center font-bebas text-[20px] sm:text-[30px] lg:text-[40px] mb-4 mt-2 lg:mt-4">
              Weng Bryan
            </h2>

            <div
              className="absolute left-[9%] bottom-[19%] lg:bottom-[20%] z-10 bg-no-repeat bg-cover bg-center 2xl:max-w-[884px] w-[85%] aspect-[884/420] mt-4 sm:mt-0"
              style={{ backgroundImage: `url(${workPreviewBg})` }}
            >
              <div className="relative h-full w-full">
                <div className="max-w-[23%] w-full h-auto absolute left-1 bottom-0">
                  <img
                    src={boyImg}
                    className="w-full h-full object-cover"
                    alt="image"
                  />
                </div>
                <div
                  className="max-w-[540px] w-[70%] lg:w-[80%] aspect-[540/306] absolute left-[22%] top-0 bg-no-repeat bg-cover flex items-center justify-center"
                  style={{ backgroundImage: `url(${messageImg})` }}
                >
                  <div className="flex flex-col items-center justify-center gap-0 sm:gap-3 max-w-[322px] w-[80%] font-abel">
                    <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl 2xl:text-3xl font-normal text-white text-center">
                      Your Work Preview
                    </h2>
                    <p className="text-[10px] sm:text-xs md:text-sm lg:text-base 2xl:text-lg text-[#b7b5b5] text-center">
                      Your Work Short description will be show here. This will
                      be slide automatically show casing all of your project you
                      work. with the project link of your GitHub.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-4 absolute right-2 lg:right-5 bottom-2 lg:bottom-5">
                  <button>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 68 63"
                      fill="none"
                      className="w-8 sm:w-12 lg:w-16 h-8 sm:h-12 lg:h-16"
                    >
                      <path
                        d="M56.2256 54.6001H53.9801V56.7001H56.2256V54.6001Z"
                        fill="#3D26AE"
                      />
                      <path
                        d="M58.4774 48.3H56.2256V50.4H58.4774V48.3Z"
                        fill="#3D26AE"
                      />
                      <path
                        d="M13.4982 27.2999H11.2465V29.4H13.4982V27.2999Z"
                        fill="#F6ECC7"
                      />
                      <path
                        d="M65.2265 21H62.9747H60.7293H58.4774V23.1V25.1999V27.3V29.4V31.5V33.6V35.7V37.8V39.9V42V44.1H56.2257V46.2V48.3H58.4774V50.4H56.2257V48.3H53.9801V50.4H51.7284V52.5H49.4829V54.6V56.7H47.231H44.9856V58.8H42.7337V60.9H40.4883H38.2365V63H40.4883H42.7337H44.9856H47.231V60.9H49.4829H51.7284V58.8H53.9801V56.7V54.6H56.2257V56.7H58.4774V54.6V52.5H60.7293V50.4H62.9747V48.3V46.2H65.2265V44.1V42H67.4783V39.9V37.8V35.7V33.6V31.5V29.4V27.3V25.1999V23.1V21H65.2265Z"
                        fill="#3D26AE"
                      />
                      <path
                        d="M42.7337 60.8494V60.9H38.2365V63H47.231V60.9H51.7284V60.8494H42.7337Z"
                        fill="black"
                      />
                      <path
                        d="M56.2256 14.7H53.9801V16.8H56.2256V14.7Z"
                        fill="white"
                      />
                      <path
                        d="M53.9801 21.0001V14.7H51.7283V12.6H49.4765V10.5H47.2247V8.40002H44.9792V6.30002H42.7273V4.20005H38.23V2.10004H20.2409V4.20005H15.7436V6.30002H13.4918V8.40002H11.24V10.5H8.99452V12.6H6.74275V16.8H4.4909V21.0001H2.23914V42H4.4909V46.2H6.74275V50.4H8.99452V52.5001H11.24V54.6001H13.4918V56.7001H15.7436V58.8H20.2409V60.9H38.23V58.8H42.7273V56.7001H44.9792V54.6001H47.2247V52.5001H49.4765V50.4H51.7283V48.3H53.9801V44.1H56.2256V21.0001H53.9801ZM11.24 23.1001V18.9H13.4918V16.8H15.7436V14.7H17.9954V12.6H20.2473V10.5H38.2364V12.6H40.4882V14.7H42.74V16.8H44.9918V18.9H47.2373V23.1001H49.4891V39.9001H47.2373V44.1H44.9918V46.2H42.74V48.3H40.4882V50.4H38.2364V52.5001H20.2473V50.4H17.9954V48.3H15.7436V46.2H13.4918V44.1H11.24V39.9001H8.99452V23.1001H11.24Z"
                        fill="#311F93"
                      />
                      <path
                        d="M15.7437 21H13.4918V23.1V25.2V27.3V29.4V31.5V33.6V35.7V37.8H15.7437V39.9V42H17.9954V44.1H20.2473V46.2H22.4927H24.7446V48.3H26.99H29.2418H31.4874H33.7391H35.9846V46.2H38.2364H40.4882V44.1H42.7337V42H44.9855V39.9V37.8H47.231V35.7V33.6V31.5V29.4V27.3V25.2H44.9855V23.1V21V18.9H42.7337V16.8H40.4882V14.7H38.2364H35.9846V12.6H33.7391H31.4874H29.2418H26.99H24.7446H22.4927V14.7H20.2473H17.9954V16.8H15.7437V18.9V21Z"
                        fill="#311F93"
                      />
                      <path
                        d="M19.0239 28.5293L18.979 31.1004L40.172 31.4703L40.2168 28.8993L19.0239 28.5293Z"
                        fill="white"
                      />
                      <path
                        d="M26.6368 36.3777L26.5919 38.9487L29.163 38.9936L29.2078 36.4226L26.6368 36.3777Z"
                        fill="#FCF8F8"
                      />
                      <path
                        d="M21.5827 31.1458L21.5378 33.7169L24.1089 33.7618L24.1538 31.1907L21.5827 31.1458Z"
                        fill="#FCF8F8"
                      />
                      <path
                        d="M21.6724 26.0038L21.6276 28.5748L24.1986 28.6197L24.2435 26.0486L21.6724 26.0038Z"
                        fill="#FCF8F8"
                      />
                      <path
                        d="M26.6349 36.3777L26.6798 33.8066L24.1088 33.7618L24.0639 36.3328L26.6349 36.3777Z"
                        fill="#FCF8F8"
                      />
                      <path
                        d="M26.8145 26.0935L26.8594 23.5225L24.2883 23.4776L24.2435 26.0486L26.8145 26.0935Z"
                        fill="#FCF8F8"
                      />
                      <path
                        d="M29.4305 23.5673L29.4753 20.9963L26.9043 20.9514L26.8594 23.5225L29.4305 23.5673Z"
                        fill="#FCF8F8"
                      />
                      <path
                        d="M62.9746 14.7V12.6V10.5H60.7292V12.6H58.4774H56.2256V14.7V16.8V18.9H58.4774V16.8H60.7292H62.9746V18.9V21H65.2265V18.9V16.8V14.7H62.9746Z"
                        fill="#3D26AE"
                      />
                      <path
                        d="M58.4774 8.39998V6.29998H56.2257H53.9801V4.20001H51.7284V2.10001H49.4829H47.231V0H44.9856H42.7337H40.4883H38.2365V2.10001H40.4883H42.7337V4.20001H44.9856V6.29998H47.231V8.39998H49.4829V10.5H51.7284H53.9801H56.2257H58.4774H60.7293V8.39998H58.4774Z"
                        fill="#3D26AE"
                      />
                      <path
                        d="M62.9746 14.7V12.6V10.5H60.7292V12.6H58.4774H56.2256V14.7V16.8V18.9H58.4774V16.8H60.7292H62.9746V18.9V21H65.2265V18.9V16.8V14.7H62.9746Z"
                        fill="#3D26AE"
                      />
                      <path
                        d="M62.9747 14.7V12.6V10.5H60.7292V12.6V14.7H62.9747V16.8V18.9V21H65.2265V18.9V16.8V14.7H62.9747Z"
                        fill="black"
                      />
                      <path
                        d="M53.9802 4.20001H51.7284V6.29998H53.9802V4.20001Z"
                        fill="black"
                      />
                      <path
                        d="M53.9801 8.39999H56.2256H58.4774V6.29998H56.2256H53.9801V8.39999Z"
                        fill="black"
                      />
                      <path
                        d="M49.4828 4.20005H51.7283V2.10004H49.4828H47.231V4.20005H49.4828Z"
                        fill="black"
                      />
                      <path
                        d="M60.7293 8.40002H58.4774V10.5H60.7293V8.40002Z"
                        fill="black"
                      />
                      <path
                        d="M40.4883 2.10001H42.7337H44.9856H47.231V0H44.9856H42.7337H40.4883H38.2365V2.10001H40.4883Z"
                        fill="black"
                      />
                      <path
                        d="M56.2256 48.2999H53.9801V50.3999H56.2256V48.2999Z"
                        fill="black"
                      />
                      <path
                        d="M65.2266 21H62.9747H65.2266V23.1V25.1999V27.2999V29.3999V31.4999V33.5999V35.6999V37.8V39.9V41.9999H67.4783V39.9V37.8V35.6999V33.5999V31.4999V29.3999V27.2999V25.1999V23.1V21H65.2266Z"
                        fill="black"
                      />
                      <path
                        d="M56.2256 52.5V54.6V56.7H58.4774V54.6V52.5H56.2256Z"
                        fill="black"
                      />
                      <path
                        d="M60.7293 50.3999H58.4774V52.5H60.7293V50.3999Z"
                        fill="black"
                      />
                      <path
                        d="M62.9747 41.9999V44.0999V46.1999H60.7292V48.2999V50.3999H62.9747V48.2999V46.1999H65.2265V44.0999V41.9999H62.9747Z"
                        fill="black"
                      />
                      <path
                        d="M47.231 60.8999H44.9856V62.9999H47.231V60.8999Z"
                        fill="black"
                      />
                      <path
                        d="M53.9802 56.7V54.6H51.7284V56.7V58.7999H53.9802V56.7Z"
                        fill="black"
                      />
                      <path
                        d="M51.7346 58.8H49.4828V60.9H51.7346V58.8Z"
                        fill="black"
                      />
                      <path
                        d="M38.2364 58.8V60.9H35.9847H33.7391H31.4874H29.2419H26.99H24.7446H22.4927H20.241V63H22.4927H24.7446H26.99H29.2419H31.4874H33.7391H35.9847H38.2364V60.9H40.4883H42.7337V58.8H40.4883H38.2364Z"
                        fill="black"
                      />
                      <path
                        d="M44.9855 56.7H42.7336V58.8H44.9855V56.7Z"
                        fill="black"
                      />
                      <path
                        d="M47.231 54.6H44.9856V56.7H47.231H49.4829V54.6V52.5H47.231V54.6Z"
                        fill="black"
                      />
                      <path
                        d="M51.7346 50.4H49.4828V52.5H51.7346V50.4Z"
                        fill="black"
                      />
                      <path
                        d="M53.9802 48.3H51.7284V50.4H53.9802V48.3Z"
                        fill="black"
                      />
                      <path
                        d="M53.9801 46.2V48.3H56.2256V46.2V44.1H53.9801V46.2Z"
                        fill="black"
                      />
                      <path
                        d="M56.2256 23.1V25.2V27.3V29.4V31.5V33.6V35.7V37.8V39.9V42V44.1H58.4774V42V39.9V37.8V35.7V33.6V31.5V29.4V27.3V25.2V23.1H56.2256Z"
                        fill="black"
                      />
                      <path
                        d="M53.9801 18.9V21.0001H56.2256V18.9V16.8H53.9801V18.9Z"
                        fill="black"
                      />
                      <path
                        d="M53.9802 12.6H51.7284V14.7H53.9802V12.6Z"
                        fill="black"
                      />
                      <path
                        d="M42.74 46.2H40.4883V48.3H42.74V46.2Z"
                        fill="black"
                      />
                      <path
                        d="M44.9855 23.1V25.2H47.2309V27.3V29.4V31.5V33.6V35.7V37.8H44.9855V39.9V42H42.7336V44.1V46.2H44.9855V44.1H47.2309V42V39.9H49.4828V37.8V35.7V33.6V31.5V29.4V27.3V25.2V23.1H47.2309V21V18.9H44.9855V21V23.1Z"
                        fill="black"
                      />
                      <path
                        d="M44.9855 16.8H42.7336V18.9H44.9855V16.8Z"
                        fill="black"
                      />
                      <path
                        d="M42.74 14.7H40.4883V16.8H42.74V14.7Z"
                        fill="black"
                      />
                      <path
                        d="M51.7346 10.5H49.4828V12.6H51.7346V10.5Z"
                        fill="black"
                      />
                      <path
                        d="M49.4828 8.40002H47.231V10.5H49.4828V8.40002Z"
                        fill="black"
                      />
                      <path
                        d="M47.231 6.29998H44.9856V8.39999H47.231V6.29998Z"
                        fill="black"
                      />
                      <path
                        d="M44.9855 4.20001H42.7336V6.29998H44.9855V4.20001Z"
                        fill="black"
                      />
                      <path
                        d="M38.2365 4.20005H40.4883H42.7337V2.10004H40.4883H38.2365V4.20005Z"
                        fill="black"
                      />
                      <path
                        d="M17.9954 58.8H15.7437V60.9H17.9954H20.2409V58.8H17.9954Z"
                        fill="black"
                      />
                      <path
                        d="M15.7437 56.7H13.4918V58.8H15.7437V56.7Z"
                        fill="black"
                      />
                      <path
                        d="M11.2464 54.6V52.5H9.00085V54.6V56.7H11.2464H13.4918V54.6H11.2464Z"
                        fill="black"
                      />
                      <path
                        d="M9.00087 50.4H6.74902V52.5H9.00087V50.4Z"
                        fill="black"
                      />
                      <path
                        d="M22.4928 52.5H24.7446H26.99H29.2419H31.4874H33.7392H35.9847H38.2365V50.4H40.4883V48.3H38.2365H35.9847V50.4H33.7392H31.4874H29.2419H26.99H24.7446H22.4928V48.3H20.241H17.9955V50.4H20.241V52.5H22.4928Z"
                        fill="black"
                      />
                      <path
                        d="M17.9954 46.2H15.7437V48.3H17.9954V46.2Z"
                        fill="black"
                      />
                      <path
                        d="M6.74908 46.2H4.49731V48.3V50.4H6.74908V48.3V46.2Z"
                        fill="black"
                      />
                      <path
                        d="M4.49733 42H2.24548V44.1V46.2H4.49733V44.1V42Z"
                        fill="black"
                      />
                      <path
                        d="M2.24544 37.8V35.7V33.6V31.5V29.4V27.3V25.2V23.1H0V25.2V27.3V29.4V31.5V33.6V35.7V37.8V39.9H2.24544V37.8Z"
                        fill="black"
                      />
                      <path
                        d="M15.7436 42H13.4918V39.9001V37.8001H11.2464V35.7V33.6V31.5V29.4V27.3V25.2H13.4918V23.1001V21.0001H15.7436V18.9V16.8H13.4918V18.9H11.2464V21.0001V23.1001H9.00085V25.2V27.3V29.4V31.5V33.6V35.7V37.8001V39.9001H11.2464V42V44.1H13.4918V46.2H15.7436V44.1V42Z"
                        fill="black"
                      />
                      <path
                        d="M4.49733 18.9V16.8H2.24548V18.9V21.0001H4.49733V18.9Z"
                        fill="black"
                      />
                      <path
                        d="M17.9954 14.7H15.7437V16.8H17.9954V14.7Z"
                        fill="black"
                      />
                      <path
                        d="M6.74908 14.7V12.6H4.49731V14.7V16.8H6.74908V14.7Z"
                        fill="black"
                      />
                      <path
                        d="M22.4928 14.7V12.6H24.7446H26.99H29.2419H31.4874H33.7392H35.9847V14.7H38.2365H40.4883V12.6H38.2365V10.5H35.9847H33.7392H31.4874H29.2419H26.99H24.7446H22.4928H20.241V12.6H17.9955V14.7H20.241H22.4928Z"
                        fill="black"
                      />
                      <path
                        d="M9.00087 10.5H6.74902V12.6H9.00087V10.5Z"
                        fill="black"
                      />
                      <path
                        d="M11.2464 8.40002H9.00085V10.5H11.2464V8.40002Z"
                        fill="black"
                      />
                      <path
                        d="M13.4982 6.29998H11.2465V8.39999H13.4982V6.29998Z"
                        fill="black"
                      />
                      <path
                        d="M15.7437 4.20001H13.4918V6.29998H15.7437V4.20001Z"
                        fill="black"
                      />
                      <path
                        d="M20.2409 4.20005V2.10004H17.9954H15.7437V4.20005H17.9954H20.2409Z"
                        fill="black"
                      />
                      <path
                        d="M24.7446 2.10001H26.99H29.2419H31.4874H33.7391H35.9847H38.2364V0H35.9847H33.7391H31.4874H29.2419H26.99H24.7446H22.4927H20.241V2.10001H22.4927H24.7446Z"
                        fill="black"
                      />
                      <path
                        d="M60.7292 16.8H58.4774V18.9H56.2256V21V23.1H58.4774V21H60.7292H62.9746V18.9V16.8H60.7292Z"
                        fill="white"
                      />
                      <path
                        d="M58.4774 10.5H56.2257H53.9802H51.7284V12.6H53.9802V14.7H56.2257V12.6H58.4774H60.7293V10.5H58.4774Z"
                        fill="white"
                      />
                      <path
                        d="M31.4873 48.2999H29.2418H26.99H24.7445V46.1999H22.4927H20.2473V44.0999H17.9954V41.9999H15.7437V44.0999V46.1999H17.9954V48.2999H20.2473H22.4927V50.4H24.7445H26.99H29.2418H31.4873H33.7391H35.9846V48.2999H33.7391H31.4873Z"
                        fill="white"
                      />
                      <path
                        d="M35.9846 46.2V48.3H38.2364H40.4882V46.2H38.2364H35.9846Z"
                        fill="white"
                      />
                      <path
                        d="M42.74 44.1H40.4883V46.2H42.74V44.1Z"
                        fill="white"
                      />
                      <path
                        d="M15.7437 37.8H13.4918V39.9V42H15.7437V39.9V37.8Z"
                        fill="white"
                      />
                      <path
                        d="M13.4919 33.6V31.5V29.4H11.2465V31.5V33.6V35.7V37.8H13.4919V35.7V33.6Z"
                        fill="white"
                      />
                      <path
                        d="M13.4982 25.2H11.2465V27.3H13.4982V25.2Z"
                        fill="white"
                      />
                    </svg>
                  </button>
                  <button>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 68 63"
                      fill="none"
                      className="w-8 sm:w-12 lg:w-16 h-8 sm:h-12 lg:h-16"
                    >
                      <path
                        d="M56.2256 54.6001H53.9801V56.7001H56.2256V54.6001Z"
                        fill="#3D26AE"
                      />
                      <path
                        d="M58.4774 48.3H56.2256V50.4H58.4774V48.3Z"
                        fill="#3D26AE"
                      />
                      <path
                        d="M13.4982 27.2999H11.2465V29.4H13.4982V27.2999Z"
                        fill="#F6ECC7"
                      />
                      <path
                        d="M65.2265 21H62.9747H60.7293H58.4774V23.1V25.1999V27.3V29.4V31.5V33.6V35.7V37.8V39.9V42V44.1H56.2257V46.2V48.3H58.4774V50.4H56.2257V48.3H53.9801V50.4H51.7284V52.5H49.4829V54.6V56.7H47.231H44.9856V58.8H42.7337V60.9H40.4883H38.2365V63H40.4883H42.7337H44.9856H47.231V60.9H49.4829H51.7284V58.8H53.9801V56.7V54.6H56.2257V56.7H58.4774V54.6V52.5H60.7293V50.4H62.9747V48.3V46.2H65.2265V44.1V42H67.4783V39.9V37.8V35.7V33.6V31.5V29.4V27.3V25.1999V23.1V21H65.2265Z"
                        fill="#3D26AE"
                      />
                      <path
                        d="M42.7337 60.8494V60.9H38.2365V63H47.231V60.9H51.7284V60.8494H42.7337Z"
                        fill="black"
                      />
                      <path
                        d="M56.2256 14.7H53.9801V16.8H56.2256V14.7Z"
                        fill="white"
                      />
                      <path
                        d="M53.9801 21.0001V14.7H51.7283V12.6H49.4765V10.5H47.2247V8.40002H44.9792V6.30002H42.7273V4.20005H38.23V2.10004H20.2409V4.20005H15.7436V6.30002H13.4918V8.40002H11.24V10.5H8.99452V12.6H6.74275V16.8H4.4909V21.0001H2.23914V42H4.4909V46.2H6.74275V50.4H8.99452V52.5001H11.24V54.6001H13.4918V56.7001H15.7436V58.8H20.2409V60.9H38.23V58.8H42.7273V56.7001H44.9792V54.6001H47.2247V52.5001H49.4765V50.4H51.7283V48.3H53.9801V44.1H56.2256V21.0001H53.9801ZM11.24 23.1001V18.9H13.4918V16.8H15.7436V14.7H17.9954V12.6H20.2473V10.5H38.2364V12.6H40.4882V14.7H42.74V16.8H44.9918V18.9H47.2373V23.1001H49.4891V39.9001H47.2373V44.1H44.9918V46.2H42.74V48.3H40.4882V50.4H38.2364V52.5001H20.2473V50.4H17.9954V48.3H15.7436V46.2H13.4918V44.1H11.24V39.9001H8.99452V23.1001H11.24Z"
                        fill="#311F93"
                      />
                      <path
                        d="M15.7437 21H13.4918V23.1V25.2V27.3V29.4V31.5V33.6V35.7V37.8H15.7437V39.9V42H17.9954V44.1H20.2473V46.2H22.4927H24.7446V48.3H26.99H29.2418H31.4874H33.7391H35.9846V46.2H38.2364H40.4882V44.1H42.7337V42H44.9855V39.9V37.8H47.231V35.7V33.6V31.5V29.4V27.3V25.2H44.9855V23.1V21V18.9H42.7337V16.8H40.4882V14.7H38.2364H35.9846V12.6H33.7391H31.4874H29.2418H26.99H24.7446H22.4927V14.7H20.2473H17.9954V16.8H15.7437V18.9V21Z"
                        fill="#311F93"
                      />
                      <path
                        d="M40.1962 31.2857V28.7142H19V31.2857H40.1962Z"
                        fill="white"
                      />
                      <path
                        d="M32.4475 23.5714V20.9999H29.8761V23.5714H32.4475Z"
                        fill="#FCF8F8"
                      />
                      <path
                        d="M37.5922 28.7142V26.1428H35.0207V28.7142H37.5922Z"
                        fill="#FCF8F8"
                      />
                      <path
                        d="M37.5922 33.8571V31.2857H35.0207V33.8571H37.5922Z"
                        fill="#FCF8F8"
                      />
                      <path
                        d="M32.4493 23.5714V26.1428H35.0208V23.5714H32.4493Z"
                        fill="#FCF8F8"
                      />
                      <path
                        d="M32.4493 33.8571V36.4285H35.0208V33.8571H32.4493Z"
                        fill="#FCF8F8"
                      />
                      <path
                        d="M29.8779 36.4285V39H32.4494V36.4285H29.8779Z"
                        fill="#FCF8F8"
                      />
                      <path
                        d="M62.9746 14.7V12.6V10.5H60.7292V12.6H58.4774H56.2256V14.7V16.8V18.9H58.4774V16.8H60.7292H62.9746V18.9V21H65.2265V18.9V16.8V14.7H62.9746Z"
                        fill="#3D26AE"
                      />
                      <path
                        d="M58.4774 8.39998V6.29998H56.2257H53.9801V4.20001H51.7284V2.10001H49.4829H47.231V0H44.9856H42.7337H40.4883H38.2365V2.10001H40.4883H42.7337V4.20001H44.9856V6.29998H47.231V8.39998H49.4829V10.5H51.7284H53.9801H56.2257H58.4774H60.7293V8.39998H58.4774Z"
                        fill="#3D26AE"
                      />
                      <path
                        d="M62.9746 14.7V12.6V10.5H60.7292V12.6H58.4774H56.2256V14.7V16.8V18.9H58.4774V16.8H60.7292H62.9746V18.9V21H65.2265V18.9V16.8V14.7H62.9746Z"
                        fill="#3D26AE"
                      />
                      <path
                        d="M62.9747 14.7V12.6V10.5H60.7292V12.6V14.7H62.9747V16.8V18.9V21H65.2265V18.9V16.8V14.7H62.9747Z"
                        fill="black"
                      />
                      <path
                        d="M53.9802 4.20001H51.7284V6.29998H53.9802V4.20001Z"
                        fill="black"
                      />
                      <path
                        d="M53.9801 8.39999H56.2256H58.4774V6.29998H56.2256H53.9801V8.39999Z"
                        fill="black"
                      />
                      <path
                        d="M49.4828 4.20005H51.7283V2.10004H49.4828H47.231V4.20005H49.4828Z"
                        fill="black"
                      />
                      <path
                        d="M60.7293 8.40002H58.4774V10.5H60.7293V8.40002Z"
                        fill="black"
                      />
                      <path
                        d="M40.4883 2.10001H42.7337H44.9856H47.231V0H44.9856H42.7337H40.4883H38.2365V2.10001H40.4883Z"
                        fill="black"
                      />
                      <path
                        d="M56.2256 48.2999H53.9801V50.3999H56.2256V48.2999Z"
                        fill="black"
                      />
                      <path
                        d="M65.2266 21H62.9747H65.2266V23.1V25.1999V27.2999V29.3999V31.4999V33.5999V35.6999V37.8V39.9V41.9999H67.4783V39.9V37.8V35.6999V33.5999V31.4999V29.3999V27.2999V25.1999V23.1V21H65.2266Z"
                        fill="black"
                      />
                      <path
                        d="M56.2256 52.5V54.6V56.7H58.4774V54.6V52.5H56.2256Z"
                        fill="black"
                      />
                      <path
                        d="M60.7293 50.3999H58.4774V52.5H60.7293V50.3999Z"
                        fill="black"
                      />
                      <path
                        d="M62.9747 41.9999V44.0999V46.1999H60.7292V48.2999V50.3999H62.9747V48.2999V46.1999H65.2265V44.0999V41.9999H62.9747Z"
                        fill="black"
                      />
                      <path
                        d="M47.231 60.8999H44.9856V62.9999H47.231V60.8999Z"
                        fill="black"
                      />
                      <path
                        d="M53.9802 56.7V54.6H51.7284V56.7V58.7999H53.9802V56.7Z"
                        fill="black"
                      />
                      <path
                        d="M51.7346 58.8H49.4828V60.9H51.7346V58.8Z"
                        fill="black"
                      />
                      <path
                        d="M38.2364 58.8V60.9H35.9847H33.7391H31.4874H29.2419H26.99H24.7446H22.4927H20.241V63H22.4927H24.7446H26.99H29.2419H31.4874H33.7391H35.9847H38.2364V60.9H40.4883H42.7337V58.8H40.4883H38.2364Z"
                        fill="black"
                      />
                      <path
                        d="M44.9855 56.7H42.7336V58.8H44.9855V56.7Z"
                        fill="black"
                      />
                      <path
                        d="M47.231 54.6H44.9856V56.7H47.231H49.4829V54.6V52.5H47.231V54.6Z"
                        fill="black"
                      />
                      <path
                        d="M51.7346 50.4H49.4828V52.5H51.7346V50.4Z"
                        fill="black"
                      />
                      <path
                        d="M53.9802 48.3H51.7284V50.4H53.9802V48.3Z"
                        fill="black"
                      />
                      <path
                        d="M53.9801 46.2V48.3H56.2256V46.2V44.1H53.9801V46.2Z"
                        fill="black"
                      />
                      <path
                        d="M56.2256 23.1V25.2V27.3V29.4V31.5V33.6V35.7V37.8V39.9V42V44.1H58.4774V42V39.9V37.8V35.7V33.6V31.5V29.4V27.3V25.2V23.1H56.2256Z"
                        fill="black"
                      />
                      <path
                        d="M53.9801 18.9V21.0001H56.2256V18.9V16.8H53.9801V18.9Z"
                        fill="black"
                      />
                      <path
                        d="M53.9802 12.6H51.7284V14.7H53.9802V12.6Z"
                        fill="black"
                      />
                      <path
                        d="M42.74 46.2H40.4883V48.3H42.74V46.2Z"
                        fill="black"
                      />
                      <path
                        d="M44.9855 23.1V25.2H47.2309V27.3V29.4V31.5V33.6V35.7V37.8H44.9855V39.9V42H42.7336V44.1V46.2H44.9855V44.1H47.2309V42V39.9H49.4828V37.8V35.7V33.6V31.5V29.4V27.3V25.2V23.1H47.2309V21V18.9H44.9855V21V23.1Z"
                        fill="black"
                      />
                      <path
                        d="M44.9855 16.8H42.7336V18.9H44.9855V16.8Z"
                        fill="black"
                      />
                      <path
                        d="M42.74 14.7H40.4883V16.8H42.74V14.7Z"
                        fill="black"
                      />
                      <path
                        d="M51.7346 10.5H49.4828V12.6H51.7346V10.5Z"
                        fill="black"
                      />
                      <path
                        d="M49.4828 8.40002H47.231V10.5H49.4828V8.40002Z"
                        fill="black"
                      />
                      <path
                        d="M47.231 6.29998H44.9856V8.39999H47.231V6.29998Z"
                        fill="black"
                      />
                      <path
                        d="M44.9855 4.20001H42.7336V6.29998H44.9855V4.20001Z"
                        fill="black"
                      />
                      <path
                        d="M38.2365 4.20005H40.4883H42.7337V2.10004H40.4883H38.2365V4.20005Z"
                        fill="black"
                      />
                      <path
                        d="M17.9954 58.8H15.7437V60.9H17.9954H20.2409V58.8H17.9954Z"
                        fill="black"
                      />
                      <path
                        d="M15.7437 56.7H13.4918V58.8H15.7437V56.7Z"
                        fill="black"
                      />
                      <path
                        d="M11.2464 54.6V52.5H9.00085V54.6V56.7H11.2464H13.4918V54.6H11.2464Z"
                        fill="black"
                      />
                      <path
                        d="M9.00087 50.4H6.74902V52.5H9.00087V50.4Z"
                        fill="black"
                      />
                      <path
                        d="M22.4928 52.5H24.7446H26.99H29.2419H31.4874H33.7392H35.9847H38.2365V50.4H40.4883V48.3H38.2365H35.9847V50.4H33.7392H31.4874H29.2419H26.99H24.7446H22.4928V48.3H20.241H17.9955V50.4H20.241V52.5H22.4928Z"
                        fill="black"
                      />
                      <path
                        d="M17.9954 46.2H15.7437V48.3H17.9954V46.2Z"
                        fill="black"
                      />
                      <path
                        d="M6.74908 46.2H4.49731V48.3V50.4H6.74908V48.3V46.2Z"
                        fill="black"
                      />
                      <path
                        d="M4.49733 42H2.24548V44.1V46.2H4.49733V44.1V42Z"
                        fill="black"
                      />
                      <path
                        d="M2.24544 37.8V35.7V33.6V31.5V29.4V27.3V25.2V23.1H0V25.2V27.3V29.4V31.5V33.6V35.7V37.8V39.9H2.24544V37.8Z"
                        fill="black"
                      />
                      <path
                        d="M15.7436 42H13.4918V39.9001V37.8001H11.2464V35.7V33.6V31.5V29.4V27.3V25.2H13.4918V23.1001V21.0001H15.7436V18.9V16.8H13.4918V18.9H11.2464V21.0001V23.1001H9.00085V25.2V27.3V29.4V31.5V33.6V35.7V37.8001V39.9001H11.2464V42V44.1H13.4918V46.2H15.7436V44.1V42Z"
                        fill="black"
                      />
                      <path
                        d="M4.49733 18.9V16.8H2.24548V18.9V21.0001H4.49733V18.9Z"
                        fill="black"
                      />
                      <path
                        d="M17.9954 14.7H15.7437V16.8H17.9954V14.7Z"
                        fill="black"
                      />
                      <path
                        d="M6.74908 14.7V12.6H4.49731V14.7V16.8H6.74908V14.7Z"
                        fill="black"
                      />
                      <path
                        d="M22.4928 14.7V12.6H24.7446H26.99H29.2419H31.4874H33.7392H35.9847V14.7H38.2365H40.4883V12.6H38.2365V10.5H35.9847H33.7392H31.4874H29.2419H26.99H24.7446H22.4928H20.241V12.6H17.9955V14.7H20.241H22.4928Z"
                        fill="black"
                      />
                      <path
                        d="M9.00087 10.5H6.74902V12.6H9.00087V10.5Z"
                        fill="black"
                      />
                      <path
                        d="M11.2464 8.40002H9.00085V10.5H11.2464V8.40002Z"
                        fill="black"
                      />
                      <path
                        d="M13.4982 6.29998H11.2465V8.39999H13.4982V6.29998Z"
                        fill="black"
                      />
                      <path
                        d="M15.7437 4.20001H13.4918V6.29998H15.7437V4.20001Z"
                        fill="black"
                      />
                      <path
                        d="M20.2409 4.20005V2.10004H17.9954H15.7437V4.20005H17.9954H20.2409Z"
                        fill="black"
                      />
                      <path
                        d="M24.7446 2.10001H26.99H29.2419H31.4874H33.7391H35.9847H38.2364V0H35.9847H33.7391H31.4874H29.2419H26.99H24.7446H22.4927H20.241V2.10001H22.4927H24.7446Z"
                        fill="black"
                      />
                      <path
                        d="M60.7292 16.8H58.4774V18.9H56.2256V21V23.1H58.4774V21H60.7292H62.9746V18.9V16.8H60.7292Z"
                        fill="white"
                      />
                      <path
                        d="M58.4774 10.5H56.2257H53.9802H51.7284V12.6H53.9802V14.7H56.2257V12.6H58.4774H60.7293V10.5H58.4774Z"
                        fill="white"
                      />
                      <path
                        d="M31.4873 48.2999H29.2418H26.99H24.7445V46.1999H22.4927H20.2473V44.0999H17.9954V41.9999H15.7437V44.0999V46.1999H17.9954V48.2999H20.2473H22.4927V50.4H24.7445H26.99H29.2418H31.4873H33.7391H35.9846V48.2999H33.7391H31.4873Z"
                        fill="white"
                      />
                      <path
                        d="M35.9846 46.2V48.3H38.2364H40.4882V46.2H38.2364H35.9846Z"
                        fill="white"
                      />
                      <path
                        d="M42.74 44.1H40.4883V46.2H42.74V44.1Z"
                        fill="white"
                      />
                      <path
                        d="M15.7437 37.8H13.4918V39.9V42H15.7437V39.9V37.8Z"
                        fill="white"
                      />
                      <path
                        d="M13.4919 33.6V31.5V29.4H11.2465V31.5V33.6V35.7V37.8H13.4919V35.7V33.6Z"
                        fill="white"
                      />
                      <path
                        d="M13.4982 25.2H11.2465V27.3H13.4982V25.2Z"
                        fill="white"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="2xl:max-w-[390px] w-full 2xl:space-y-8 max-[640px]:space-y-6 2xl:space-x-0 sm:space-x-8 2xl:block flex sm:flex-row flex-col">
            <div
              className="basis-[50%] bg-no-repeat bg-cover py-[50px] flex items-center justify-center"
              style={{ backgroundImage: `url(${characterBg})` }}
            >
              <div className="">
                <img src={lightTheme ? boyBrown : characterHead} alt="image" className="w-20 sm:w-24 lg:w-28 h-20 sm:h-24 lg:h-28" />
              </div>
            </div>

            <div
              className="basis-[50%] 2xl:max-w-[390px] w-full bg-no-repeat bg-cover aspect-[393/403] flex items-center justify-center mt-0 ml-0"
              style={{ backgroundImage: `url(${theme})` }}
            >
              <div className="flex items-center gap-5">
                <button className="active:scale-95 duration-300" onClick={() => setLightTheme(true)}>
                  <img src={themeBtn} alt="image"  className="w-16 sm:w-20 lg:w-25 h-16 sm:h-20 lg:h-25" />
                </button>
                <button className="active:scale-95 duration-300" onClick={() => setLightTheme(false)}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 108 100"
                    fill="none"
                    className="w-[68px] sm:w-[92px] lg:w-[102px] h-[68px] sm:h-[92px] lg:h-[102px]"
                  >
                    <path
                      d="M89.5699 86.32H86.0199V89.64H89.5699V86.32Z"
                      fill="#3D26AE"
                    />
                    <path
                      d="M93.1299 76.36H89.5699V79.68H93.1299V76.36Z"
                      fill="#3D26AE"
                    />
                    <path
                      d="M22.0199 43.16H18.46V46.48H22.0199V43.16Z"
                      fill="#F6ECC7"
                    />
                    <path
                      d="M103.8 33.2H100.24H96.6899H93.1299V36.52V39.84V43.16V46.48V49.8V53.12V56.44V59.76V63.08V66.4V69.72H89.5699V73.04V76.36H93.1299V79.68H89.5699V76.36H86.0199V79.68H82.46V83H78.9099V86.32V89.64H75.3499H71.7999V92.96H68.2399V96.28H64.6899H61.1299V99.6H64.6899H68.2399H71.7999H75.3499V96.28H78.9099H82.46V92.96H86.0199V89.64V86.32H89.5699V89.64H93.1299V86.32V83H96.6899V79.68H100.24V76.36V73.04H103.8V69.72V66.4H107.36V63.08V59.76V56.44V53.12V49.8V46.48V43.16V39.84V36.52V33.2H103.8Z"
                      fill="#3D26AE"
                    />
                    <path
                      d="M68.2399 96.2V96.28H61.1299V99.6H75.3499V96.28H82.46V96.2H68.2399Z"
                      fill="black"
                    />
                    <path
                      d="M89.5699 23.24H86.0199V26.56H89.5699V23.24Z"
                      fill="white"
                    />
                    <path
                      d="M86.0199 33.2V23.24H82.46V19.92H78.8999V16.6H75.34V13.28H71.7899V9.95996H68.2299V6.64001H61.1199V3.32001H32.6799V6.64001H25.5699V9.95996H22.0099V13.28H18.45V16.6H14.8999V19.92H11.34V26.56H7.77991V33.2H4.21997V66.4H7.77991V73.04H11.34V79.68H14.8999V83H18.45V86.32H22.0099V89.64H25.5699V92.96H32.6799V96.28H61.1199V92.96H68.2299V89.64H71.7899V86.32H75.34V83H78.8999V79.68H82.46V76.36H86.0199V69.72H89.5699V33.2H86.0199ZM18.45 36.52V29.88H22.0099V26.56H25.5699V23.24H29.1299V19.92H32.6899V16.6H61.1299V19.92H64.6899V23.24H68.2499V26.56H71.8099V29.88H75.3599V36.52H78.9199V63.08H75.3599V69.72H71.8099V73.04H68.2499V76.36H64.6899V79.68H61.1299V83H32.6899V79.68H29.1299V76.36H25.5699V73.04H22.0099V69.72H18.45V63.08H14.8999V36.52H18.45Z"
                      fill="#311F93"
                    />
                    <path
                      d="M25.5699 33.2H22.0099V36.52V39.84V43.16V46.48V49.8V53.12V56.44V59.76H25.5699V63.08V66.4H29.1299V69.72H32.6899V73.04H36.2399H39.7999V76.36H43.3499H46.9099H50.46H54.0199H57.5699V73.04H61.1299H64.6899V69.72H68.2399V66.4H71.7999V63.08V59.76H75.3499V56.44V53.12V49.8V46.48V43.16V39.84H71.7999V36.52V33.2V29.88H68.2399V26.56H64.6899V23.24H61.1299H57.5699V19.92H54.0199H50.46H46.9099H43.3499H39.7999H36.2399V23.24H32.6899H29.1299V26.56H25.5699V29.88V33.2Z"
                      fill="#311F93"
                    />
                    <path
                      d="M100.24 23.24V19.92V16.6H96.6899V19.92H93.1299H89.5699V23.24V26.56V29.88H93.1299V26.56H96.6899H100.24V29.88V33.2H103.8V29.88V26.56V23.24H100.24Z"
                      fill="#3D26AE"
                    />
                    <path
                      d="M93.1299 13.28V9.95996H89.5699H86.0199V6.64001H82.46V3.32001H78.9099H75.3499V0H71.7999H68.2399H64.6899H61.1299V3.32001H64.6899H68.2399V6.64001H71.7999V9.95996H75.3499V13.28H78.9099V16.6H82.46H86.0199H89.5699H93.1299H96.6899V13.28H93.1299Z"
                      fill="#3D26AE"
                    />
                    <path
                      d="M100.24 23.24V19.92V16.6H96.6899V19.92H93.1299H89.5699V23.24V26.56V29.88H93.1299V26.56H96.6899H100.24V29.88V33.2H103.8V29.88V26.56V23.24H100.24Z"
                      fill="#3D26AE"
                    />
                    <path
                      d="M100.24 23.24V19.92V16.6H96.6899V19.92V23.24H100.24V26.56V29.88V33.2H103.8V29.88V26.56V23.24H100.24Z"
                      fill="black"
                    />
                    <path
                      d="M86.0199 6.64001H82.46V9.95996H86.0199V6.64001Z"
                      fill="black"
                    />
                    <path
                      d="M86.0199 13.28H89.5699H93.1299V9.95996H89.5699H86.0199V13.28Z"
                      fill="black"
                    />
                    <path
                      d="M78.9099 6.64001H82.46V3.32001H78.9099H75.3499V6.64001H78.9099Z"
                      fill="black"
                    />
                    <path
                      d="M96.6899 13.28H93.1299V16.6H96.6899V13.28Z"
                      fill="black"
                    />
                    <path
                      d="M64.6899 3.32001H68.2399H71.7999H75.3499V0H71.7999H68.2399H64.6899H61.1299V3.32001H64.6899Z"
                      fill="black"
                    />
                    <path
                      d="M89.5699 76.36H86.0199V79.68H89.5699V76.36Z"
                      fill="black"
                    />
                    <path
                      d="M103.8 33.2H100.24H103.8V36.52V39.84V43.16V46.48V49.8V53.12V56.44V59.76V63.08V66.4H107.36V63.08V59.76V56.44V53.12V49.8V46.48V43.16V39.84V36.52V33.2H103.8Z"
                      fill="black"
                    />
                    <path
                      d="M89.5699 83V86.32V89.64H93.1299V86.32V83H89.5699Z"
                      fill="black"
                    />
                    <path
                      d="M96.6899 79.68H93.1299V83H96.6899V79.68Z"
                      fill="black"
                    />
                    <path
                      d="M100.24 66.4V69.72V73.04H96.6899V76.36V79.68H100.24V76.36V73.04H103.8V69.72V66.4H100.24Z"
                      fill="black"
                    />
                    <path
                      d="M75.3499 96.28H71.7999V99.6H75.3499V96.28Z"
                      fill="black"
                    />
                    <path
                      d="M86.0199 89.64V86.32H82.46V89.64V92.96H86.0199V89.64Z"
                      fill="black"
                    />
                    <path
                      d="M82.47 92.96H78.9099V96.28H82.47V92.96Z"
                      fill="black"
                    />
                    <path
                      d="M61.1299 92.96V96.28H57.5699H54.0199H50.46H46.9099H43.3499H39.7999H36.2399H32.6799V99.6H36.2399H39.7999H43.3499H46.9099H50.46H54.0199H57.5699H61.1299V96.28H64.6899H68.2399V92.96H64.6899H61.1299Z"
                      fill="black"
                    />
                    <path
                      d="M71.7999 89.64H68.2399V92.96H71.7999V89.64Z"
                      fill="black"
                    />
                    <path
                      d="M75.3499 86.32H71.7999V89.64H75.3499H78.9099V86.32V83H75.3499V86.32Z"
                      fill="black"
                    />
                    <path
                      d="M82.47 79.68H78.9099V83H82.47V79.68Z"
                      fill="black"
                    />
                    <path
                      d="M86.0199 76.36H82.46V79.68H86.0199V76.36Z"
                      fill="black"
                    />
                    <path
                      d="M86.0199 73.04V76.36H89.5699V73.04V69.72H86.0199V73.04Z"
                      fill="black"
                    />
                    <path
                      d="M89.5699 36.52V39.84V43.16V46.48V49.8V53.12V56.44V59.76V63.08V66.4V69.72H93.1299V66.4V63.08V59.76V56.44V53.12V49.8V46.48V43.16V39.84V36.52H89.5699Z"
                      fill="black"
                    />
                    <path
                      d="M86.0199 29.88V33.2H89.5699V29.88V26.56H86.0199V29.88Z"
                      fill="black"
                    />
                    <path
                      d="M86.0199 19.92H82.46V23.24H86.0199V19.92Z"
                      fill="black"
                    />
                    <path
                      d="M68.2499 73.04H64.6899V76.36H68.2499V73.04Z"
                      fill="black"
                    />
                    <path
                      d="M71.7999 36.52V39.84H75.3499V43.16V46.48V49.8V53.12V56.44V59.76H71.7999V63.08V66.4H68.2399V69.72V73.04H71.7999V69.72H75.3499V66.4V63.08H78.9099V59.76V56.44V53.12V49.8V46.48V43.16V39.84V36.52H75.3499V33.2V29.88H71.7999V33.2V36.52Z"
                      fill="black"
                    />
                    <path
                      d="M71.7999 26.56H68.2399V29.88H71.7999V26.56Z"
                      fill="black"
                    />
                    <path
                      d="M68.2499 23.24H64.6899V26.56H68.2499V23.24Z"
                      fill="black"
                    />
                    <path
                      d="M82.47 16.6H78.9099V19.92H82.47V16.6Z"
                      fill="black"
                    />
                    <path
                      d="M78.9099 13.28H75.3499V16.6H78.9099V13.28Z"
                      fill="black"
                    />
                    <path
                      d="M75.3499 9.95996H71.7999V13.28H75.3499V9.95996Z"
                      fill="black"
                    />
                    <path
                      d="M71.7999 6.64001H68.2399V9.95996H71.7999V6.64001Z"
                      fill="black"
                    />
                    <path
                      d="M61.1299 6.64001H64.6899H68.2399V3.32001H64.6899H61.1299V6.64001Z"
                      fill="black"
                    />
                    <path
                      d="M29.1299 92.96H25.5699V96.28H29.1299H32.6799V92.96H29.1299Z"
                      fill="black"
                    />
                    <path
                      d="M25.5699 89.64H22.0099V92.96H25.5699V89.64Z"
                      fill="black"
                    />
                    <path
                      d="M18.46 86.32V83H14.9099V86.32V89.64H18.46H22.0099V86.32H18.46Z"
                      fill="black"
                    />
                    <path
                      d="M14.9099 79.68H11.3499V83H14.9099V79.68Z"
                      fill="black"
                    />
                    <path
                      d="M36.2399 83H39.7999H43.3499H46.9099H50.46H54.0199H57.5699H61.1299V79.68H64.6899V76.36H61.1299H57.5699V79.68H54.0199H50.46H46.9099H43.3499H39.7999H36.2399V76.36H32.6799H29.1299V79.68H32.6799V83H36.2399Z"
                      fill="black"
                    />
                    <path
                      d="M29.1299 73.04H25.5699V76.36H29.1299V73.04Z"
                      fill="black"
                    />
                    <path
                      d="M11.3499 73.04H7.78992V76.36V79.68H11.3499V76.36V73.04Z"
                      fill="black"
                    />
                    <path
                      d="M7.78992 66.4H4.22986V69.72V73.04H7.78992V69.72V66.4Z"
                      fill="black"
                    />
                    <path
                      d="M4.22986 59.76V56.44V53.12V49.8V46.48V43.16V39.84V36.52H0.679932V39.84V43.16V46.48V49.8V53.12V56.44V59.76V63.08H4.22986V59.76Z"
                      fill="black"
                    />
                    <path
                      d="M25.5699 66.4H22.0099V63.08V59.76H18.46V56.44V53.12V49.8V46.48V43.16V39.84H22.0099V36.52V33.2H25.5699V29.88V26.56H22.0099V29.88H18.46V33.2V36.52H14.9099V39.84V43.16V46.48V49.8V53.12V56.44V59.76V63.08H18.46V66.4V69.72H22.0099V73.04H25.5699V69.72V66.4Z"
                      fill="black"
                    />
                    <path
                      d="M7.78992 29.88V26.56H4.22986V29.88V33.2H7.78992V29.88Z"
                      fill="black"
                    />
                    <path
                      d="M29.1299 23.24H25.5699V26.56H29.1299V23.24Z"
                      fill="black"
                    />
                    <path
                      d="M11.3499 23.24V19.92H7.78992V23.24V26.56H11.3499V23.24Z"
                      fill="black"
                    />
                    <path
                      d="M36.2399 23.24V19.92H39.7999H43.3499H46.9099H50.46H54.0199H57.5699V23.24H61.1299H64.6899V19.92H61.1299V16.6H57.5699H54.0199H50.46H46.9099H43.3499H39.7999H36.2399H32.6799V19.92H29.1299V23.24H32.6799H36.2399Z"
                      fill="black"
                    />
                    <path
                      d="M14.9099 16.6H11.3499V19.92H14.9099V16.6Z"
                      fill="black"
                    />
                    <path
                      d="M18.46 13.28H14.9099V16.6H18.46V13.28Z"
                      fill="black"
                    />
                    <path
                      d="M22.0199 9.95996H18.46V13.28H22.0199V9.95996Z"
                      fill="black"
                    />
                    <path
                      d="M25.5699 6.64001H22.0099V9.95996H25.5699V6.64001Z"
                      fill="black"
                    />
                    <path
                      d="M32.6799 6.64001V3.32001H29.1299H25.5699V6.64001H29.1299H32.6799Z"
                      fill="black"
                    />
                    <path
                      d="M39.7999 3.32001H43.3499H46.9099H50.46H54.0199H57.5699H61.1299V0H57.5699H54.0199H50.46H46.9099H43.3499H39.7999H36.2399H32.6799V3.32001H36.2399H39.7999Z"
                      fill="black"
                    />
                    <path
                      d="M96.6899 26.56H93.1299V29.88H89.5699V33.2V36.52H93.1299V33.2H96.6899H100.24V29.88V26.56H96.6899Z"
                      fill="white"
                    />
                    <path
                      d="M93.1299 16.6H89.5699H86.0199H82.46V19.92H86.0199V23.24H89.5699V19.92H93.1299H96.6899V16.6H93.1299Z"
                      fill="white"
                    />
                    <path
                      d="M50.46 76.36H46.9099H43.3499H39.7999V73.04H36.2399H32.6899V69.72H29.1299V66.4H25.5699V69.72V73.04H29.1299V76.36H32.6899H36.2399V79.68H39.7999H43.3499H46.9099H50.46H54.0199H57.5699V76.36H54.0199H50.46Z"
                      fill="white"
                    />
                    <path
                      d="M57.5699 73.04V76.36H61.1299H64.6899V73.04H61.1299H57.5699Z"
                      fill="white"
                    />
                    <path
                      d="M68.2499 69.72H64.6899V73.04H68.2499V69.72Z"
                      fill="white"
                    />
                    <path
                      d="M25.5699 59.76H22.0099V63.08V66.4H25.5699V63.08V59.76Z"
                      fill="white"
                    />
                    <path
                      d="M22.0099 53.12V49.8V46.48H18.46V49.8V53.12V56.44V59.76H22.0099V56.44V53.12Z"
                      fill="white"
                    />
                    <path
                      d="M22.0199 39.84H18.46V43.16H22.0199V39.84Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
          {address?.map((item, idx) => (
            <Link
              key={idx}
              to={item?.link}
              className="bg-no-repeat bg-center bg-cover flex items-center justify-center aspect-[487/126] text-[30px] sm:text-[35px] lg:text-[40px] font-bebas text-white uppercase text-center"
              style={{ backgroundImage: `url(${addressBg})` }}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
          {social?.map((item, idx) => (
            <Link
              key={idx}
              to={item?.link}
              className="bg-no-repeat bg-center bg-cover flex items-center justify-center aspect-[487/126] text-[30px] sm:text-[35px] lg:text-[40px] font-bebas text-white uppercase
              text-center relative"
              style={{ backgroundImage: `url(${socialBg})`}}
            >
              {item.label}

              <div className="max-w-11 absolute left-6">
                <img src={item?.logo} alt="image"  className="w-8 sm:w-12 lg:w-16 h-8 sm:h-12 lg:h-16"/>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Profile;
