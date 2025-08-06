import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import bg1 from "../assets/bg-1.png";
import bg2 from "../assets/bg-2.png";
import bg3 from "../assets/bg-3.png";
import bg4 from "../assets/bg-4.png";
import bg5 from "../assets/bg-5.png";
import bg6 from "../assets/bg-6.png";
import img from "../assets/project-icon.png";
import blogHeaderImg from "../assets/blog-header-img.png";
import blogImg from "../assets/blog.png";
import stand from "../assets/stand.gif";
import run from "../assets/run.gif";
import Profile from "./Profile";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    id: 1,
    title: "The Beginning",
    description: "Where our journey starts...",
    image: bg1,
  },
  {
    id: 2,
    title: "The Desert",
    description: "Through challenging times...",
    image: bg2,
  },
  {
    id: 3,
    title: "The Forest",
    description: "Finding our path...",
    image: bg3,
  },
  {
    id: 4,
    title: "The Castle",
    description: "Reaching new heights...",
    image: bg4,
  },
  {
    id: 5,
    title: "The Future",
    description: "Looking ahead...",
    image: bg4,
  },
];

const allJobs = [
  // Existing 5 jobs...
  {
    id: "job-006",
    icon: img,
    label: "DevOps Engineer",
    jobResponsibilities:
      "We are looking for a DevOps engineer with experience in cloud infrastructure, CI/CD pipelines, and containerization technologies.",
    responsibilites: [
      "Manage and optimize cloud-based infrastructure",
      "Implement CI/CD pipelines for automated deployments",
      "Monitor and enhance system performance and security",
      "Work with Docker and Kubernetes for containerized applications",
    ],
    skills: [
      "Experience with AWS, GCP, or Azure",
      "Proficiency in CI/CD tools like Jenkins, GitHub Actions, or GitLab CI",
      "Strong knowledge of Docker and Kubernetes",
      "Understanding of system security and networking",
    ],
  },
  {
    id: "job-007",
    icon: img,
    label: "UI/UX Designer",
    jobResponsibilities:
      "We are looking for a creative UI/UX designer to craft intuitive and visually appealing user experiences.",
    responsibilites: [
      "Design user-friendly interfaces for web and mobile apps",
      "Collaborate with developers to ensure seamless implementation",
      "Conduct user research and usability testing",
      "Create wireframes, prototypes, and design systems",
    ],
    skills: [
      "Proficiency in Figma, Adobe XD, or Sketch",
      "Strong understanding of UI/UX principles",
      "Experience with user research and usability testing",
      "Knowledge of responsive and mobile-first design",
    ],
  },
  {
    id: "job-008",
    icon: img,
    label: "Cybersecurity Analyst",
    jobResponsibilities:
      "We are looking for a cybersecurity analyst to protect our digital assets and ensure data security.",
    responsibilites: [
      "Monitor and prevent cybersecurity threats",
      "Conduct security assessments and audits",
      "Implement security protocols and best practices",
      "Respond to and mitigate security incidents",
    ],
    skills: [
      "Experience with network security and firewalls",
      "Knowledge of penetration testing and vulnerability assessment",
      "Familiarity with security tools like Wireshark and Metasploit",
      "Understanding of compliance standards such as GDPR and ISO 27001",
    ],
  },
  {
    id: "job-009",
    icon: img,
    label: "Product Manager",
    jobResponsibilities:
      "We are looking for a product manager to lead the development and execution of product strategies.",
    responsibilites: [
      "Define product vision and roadmap",
      "Collaborate with cross-functional teams to deliver products",
      "Gather and analyze user feedback",
      "Ensure timely and high-quality product releases",
    ],
    skills: [
      "Strong understanding of product lifecycle management",
      "Experience with Agile and Scrum methodologies",
      "Ability to analyze market trends and user data",
      "Excellent communication and leadership skills",
    ],
  },
  {
    id: "job-010",
    icon: img,
    label: "QA Engineer",
    jobResponsibilities:
      "We are looking for a QA engineer to ensure the quality and reliability of our software products.",
    responsibilites: [
      "Develop and execute test plans and test cases",
      "Perform manual and automated testing",
      "Report and track bugs using issue tracking tools",
      "Collaborate with developers to improve software quality",
    ],
    skills: [
      "Experience with Selenium, Cypress, or Jest",
      "Understanding of software testing methodologies",
      "Familiarity with CI/CD pipelines",
      "Strong analytical and problem-solving skills",
    ],
  },
  {
    id: "job-011",
    icon: img,
    label: "AI/ML Engineer",
    jobResponsibilities:
      "We are looking for an AI/ML engineer to develop machine learning models and AI-driven solutions.",
    responsibilites: [
      "Develop and deploy machine learning models",
      "Process and analyze large datasets",
      "Optimize AI models for performance and scalability",
      "Stay updated with advancements in AI/ML technologies",
    ],
    skills: [
      "Experience with Python, TensorFlow, or PyTorch",
      "Knowledge of NLP, deep learning, and reinforcement learning",
      "Strong mathematical and statistical skills",
      "Familiarity with cloud-based AI services",
    ],
  },
  {
    id: "job-012",
    icon: img,
    label: "Embedded Systems Engineer",
    jobResponsibilities:
      "We are looking for an embedded systems engineer to develop firmware and embedded software solutions.",
    responsibilites: [
      "Design and develop embedded software for IoT devices",
      "Work with microcontrollers and embedded Linux",
      "Optimize software for power and performance",
      "Conduct hardware-software integration and testing",
    ],
    skills: [
      "Proficiency in C, C++, or Rust",
      "Experience with microcontrollers like STM32, ESP32, or Arduino",
      "Knowledge of real-time operating systems (RTOS)",
      "Understanding of low-power optimization techniques",
    ],
  },
  {
    id: "job-013",
    icon: img,
    label: "Cloud Architect",
    jobResponsibilities:
      "We are looking for a cloud architect to design and implement cloud solutions.",
    responsibilites: [
      "Design and manage scalable cloud architectures",
      "Optimize cloud-based applications for performance and security",
      "Ensure cost-effective cloud resource utilization",
      "Stay updated with the latest cloud technologies",
    ],
    skills: [
      "Experience with AWS, GCP, or Azure",
      "Proficiency in cloud automation tools like Terraform or Ansible",
      "Strong knowledge of cloud security best practices",
      "Understanding of microservices and serverless architectures",
    ],
  },
  {
    id: "job-014",
    icon: img,
    label: "Game Developer",
    jobResponsibilities:
      "We are looking for a game developer to create engaging and high-performance games.",
    responsibilites: [
      "Develop games using Unity or Unreal Engine",
      "Optimize graphics and physics performance",
      "Implement multiplayer and networking features",
      "Work with artists and designers to bring games to life",
    ],
    skills: [
      "Proficiency in C#, C++, or Python",
      "Experience with game engines like Unity or Unreal",
      "Knowledge of game physics and AI",
      "Understanding of mobile and console game development",
    ],
  },
  {
    id: "job-015",
    icon: img,
    label: "Data Engineer",
    jobResponsibilities:
      "We are looking for a data engineer to build and manage data pipelines and infrastructure.",
    responsibilites: [
      "Design and implement scalable data pipelines",
      "Optimize data storage and retrieval processes",
      "Ensure data integrity and security",
      "Collaborate with data scientists and analysts",
    ],
    skills: [
      "Experience with SQL, Python, and Apache Spark",
      "Knowledge of ETL processes and data warehousing",
      "Familiarity with cloud-based data services",
      "Strong problem-solving and analytical skills",
    ],
  },
  {
    id: "job-016",
    icon: img,
    label: "Technical Writer",
    jobResponsibilities:
      "We are looking for a technical writer to create clear and concise documentation for our products and services.",
    responsibilites: [
      "Write and maintain technical documentation",
      "Collaborate with developers and product teams",
      "Ensure documentation is user-friendly and up-to-date",
      "Develop tutorials and API documentation",
    ],
    skills: [
      "Excellent writing and communication skills",
      "Experience with Markdown, LaTeX, or documentation tools",
      "Ability to understand complex technical concepts",
      "Familiarity with software development and APIs",
    ],
  },
];

const blogs = [
  {
    id: 101,
    img: blogImg,
    title: "After working for 5 years, I decided to leave",
    desc: "",
  },
  {
    id: 190,
    img: blogImg,
    title: "A full-time remote developer without a formal education:",
    desc: "",
  },
  {
    id: 201,
    img: blogImg,
    title: "The last work-related decision I made before ",
    desc: "",
  },
];

const HorizontalScroll = () => {
  const containerRef = useRef(null);
  const sectionsRef = useRef(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollDirection, setScrollDirection] = useState(true);
  const [currentScrollState, setCurrentScrollState] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const sectionsDiv = sectionsRef.current;

    if (!container || !sectionsDiv) return;

    // Calculate total horizontal width and scroll length
    const totalWidth = window.innerWidth * sections.length;
    const horizontalScrollLength = totalWidth - window.innerWidth;

    // Set the container height to match the horizontal scroll distance plus the viewport height
    container.style.height = `${horizontalScrollLength + window.innerHeight}px`;

    // Create horizontal scroll animation with pinning
    gsap.to(sectionsDiv, {
      x: -horizontalScrollLength,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: () => `+=${horizontalScrollLength}`,
        scrub: 1,
        pin: false,
        pinSpacing: false,
        anticipatePin: 1,

        onUpdate: (self) => {
          setIsScrolling(true);
          clearTimeout(window.scrollEndTimeout);
          window.scrollEndTimeout = setTimeout(() => {
            setIsScrolling(false);
          }, 200);

          // Direction detect
          if (self.direction === 1) {
            setScrollDirection(true);
          } else {
            setScrollDirection(false);
          }

          const progress = self.progress.toFixed(2); // 0 to 1

          const currentHorizontalScroll = progress * horizontalScrollLength;

          console.log(
            "Scrolled: ",
            currentHorizontalScroll.toFixed(0) / 10,
            "px"
          );
          setCurrentScrollState(currentHorizontalScroll.toFixed(0) / 10);
        },
      },
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <div className="z-20 relative ">
        <Profile />
      </div>
      {/* Horizontal Scroll Container */}
      <div ref={containerRef} className="relative">
        <div
          className="fixed left-10 bottom-48 text-yellow-800 z-10 text-6xl"
          style={{ left: `${currentScrollState}px` }}
        >
          <img
            src={isScrolling ? run : stand}
            alt={"User"}
            className={`${isScrolling ? "w-[250px]" : "w-[200px]"} ${
              scrollDirection ? "rotate-0" : "scale-x-[-1]"
            } h-full object-cover object-bottom`}
          />
        </div>

        <div
          ref={sectionsRef}
          className="fixed top-0 left-0 flex min-h-screen will-change-transform overflow-hidden"
        >
          {sections.map((section) => (
            <div
              key={section.id}
              className="relative w-screen h-screen flex-shrink-0"
            >
              <div className="absolute inset-0">
                <img
                  src={section.image}
                  alt={section.title}
                  className="w-full h-full object-cover object-bottom"
                />
              </div>

              <div className="content relative z-10 h-full flex flex-col justify-center px-20 max-w-4xl">
                <h2 className="text-7xl font-bold text-white mb-8">
                  {section.title}
                </h2>
                <p className="text-2xl text-white/90">{section.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vertical bg6 Section */}
      <div
        className="w-full relative z-40 bg-no-repeat bg-cover min-h-screen grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 px-16 py-24 gap-6"
        style={{ backgroundImage: `url(${bg6})` }}
      >
        {allJobs?.map((job) => (
          <div key={job?.id} className="flex flex-col items-center gap-6">
            <div className="max-w-[127px] w-full">
              <img
                src={job.icon}
                className="w-full h-full object-cover"
                alt="icon"
              />
            </div>

            <h3 className="text-xl text-white font-cubic text-center">
              {job.label}
            </h3>
          </div>
        ))}
      </div>
      <div
        className="w-full relative z-40 bg-no-repeat bg-cover min-h-screen py-16 flex justify-center"
        style={{ backgroundImage: `url(${bg6})` }}
      >
        <div className="max-w-[1280px] w-full mx-auto">
          <p className="font-inter text-sm font-semibold leading-6 mb-1.5 text-white">
            Blogs
          </p>
          <h3 className="text-5xl leading-[70.4px] font-cubic text-white font-medium mb-3.5">
            Remote Experience Room
          </h3>

          <p className="text-lg font-inter text-white leading-6">
            Work for live, not live for work. Life is the main theme of
            existence.
          </p>

          <div className="border-4 border-white mt-20">
            <div className="flex items-stretch gap-12 p-7">
              <div className="max-w-[612px] w-full">
                <img
                  src={blogHeaderImg}
                  className="w-full h-full object-cover"
                  alt="image"
                />
              </div>

              <div>
                <h2 className="font-cubic text-white text-[32px] leading-10 font-medium mb-[30px]">
                  The first batch of programmers stepping into remote work: If
                  my skills are stable, then my income will be stable.
                </h2>

                <p className="text-white text-base leading-6 font-inter mb-10">
                  Vincent is an experienced backend developer. "If my skills are
                  stable, then my income is stable," is his understanding of
                  remote work. He believes that job stability doesn't depend on
                  having a physical desk or a fixed office location, but rather
                  on whether the company's organizational management is
                  efficient and advanced,{" "}
                </p>

                <button className="flex items-center gap-2 font-inter text-sm leading-4 border-none outline-none text-white">
                  Read more{" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="17"
                    viewBox="0 0 16 17"
                    fill="none"
                  >
                    <path
                      d="M6 3.39001L11 8.39001L6 13.39"
                      stroke="white"
                      stroke-width="1.5"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 border-t-4 border-white">
              {blogs?.map((blog) => (
                <div
                  key={blog.id}
                  className="border-r-4 last:border-r-0 border-white py-6 px-7"
                >
                  <div className="max-w-[375px] w-full mb-6">
                    <img
                      src={blog.img}
                      className="w-full h-full object-cover"
                      alt="blog image"
                    />
                  </div>
                  <h3 className="text-2xl font-cubic font-medium leading-[33px] text-white mb-10">
                    {blog.title}
                  </h3>

                  <button className="flex items-center gap-2 font-inter text-sm leading-4 border-none outline-none text-white">
                    Read more{" "}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="17"
                      viewBox="0 0 16 17"
                      fill="none"
                    >
                      <path
                        d="M6 3.39001L11 8.39001L6 13.39"
                        stroke="white"
                        stroke-width="1.5"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HorizontalScroll;
