"use client";
import { useState, useEffect } from "react";
import emailjs from "emailjs-com";
import { Toaster, toast } from "react-hot-toast";

import {
  Circle,
  Code,
  Github,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Send,
  Menu,
  X,
  Download,
  ArrowRight,
  CheckCircle,
  Linkedin,
} from "lucide-react";
import Navbar from "./component/navbar";

export default function Home() {
  const [activeTab, setActiveTab] = useState("All Skills");
  const [isVisible, setIsVisible] = useState({});
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [animateProgress, setAnimateProgress] = useState(false);

  useEffect(() => {
    if (activeTab !== "All Skills") {
      setAnimateProgress(false);
      const timer = setTimeout(() => setAnimateProgress(true), 50);
      return () => clearTimeout(timer);
    }
  }, [activeTab]);
  const skillsData = {
    "All Skills": [
      { name: "HTML5", icon: "/icons/htmlicon.png", level: 95 },
      { name: "CSS3", icon: "/icons/cssicon.png", level: 90 },
      { name: "JavaScript", icon: "/icons/javascripticon.png", level: 90 },
      { name: "TypeScript", icon: "/icons/typescripticon.png", level: 75 },
      { name: "React", icon: "/icons/reacticon.png", level: 90 },
      { name: "Next.js", icon: "/icons/nextjsicon.png", level: 75 },
      { name: "Node.js", icon: "/icons/nodejsicon.png", level: 80 },
      { name: "Express", icon: "/icons/expressjsicon.png", level: 80 },
      { name: "MongoDB", icon: "/icons/mongodbicon.png", level: 80 },
      { name: "PostgreSQL", icon: "/icons/postgressqlicon.png", level: 75 },
      { name: "Firebase", icon: "/icons/firebaseicon.png", level: 80 },
      { name: "Git", icon: "/icons/giticon.png", level: 85 },
      { name: "GitHub", icon: "/icons/githubicon.png", level: 85 },
      { name: "VS Code", icon: "/icons/vscodeicon.png", level: 95 },
      { name: "Python", icon: "/icons/pythonicon.png", level: 75 },
      { name: "Java", icon: "/icons/javaicon.png", level: 70 },
      { name: "C", icon: "/icons/cicon.png", level: 60 },
      { name: "C++", icon: "/icons/c++icon.png", level: 60 },
    ],

    Frontend: [
      { name: "HTML5", icon: "/icons/htmlicon.png", level: 95 },
      { name: "CSS3", icon: "/icons/cssicon.png", level: 90 },
      { name: "JavaScript", icon: "/icons/javascripticon.png", level: 90 },
      { name: "TypeScript", icon: "/icons/typescripticon.png", level: 75 },
      { name: "React", icon: "/icons/reacticon.png", level: 90 },
      { name: "Next.js", icon: "/icons/nextjsicon.png", level: 75 },
    ],

    Backend: [
      { name: "Node.js", icon: "/icons/nodejsicon.png", level: 80 },
      { name: "Express", icon: "/icons/expressjsicon.png", level: 80 },
      { name: "MongoDB", icon: "/icons/mongodbicon.png", level: 80 },
      { name: "PostgreSQL", icon: "/icons/postgressqlicon.png", level: 75 },
    ],

    Tools: [
      { name: "Git", icon: "/icons/giticon.png", level: 85 },
      { name: "GitHub", icon: "/icons/githubicon.png", level: 85 },
      { name: "Firebase", icon: "/icons/firebaseicon.png", level: 80 },
      { name: "VS Code", icon: "/icons/vscodeicon.png", level: 95 },
    ],
  };

  const skills = skillsData[activeTab];
  const projects = [
    {
      title: "Expert Evaluator",
      description:
        "An AI-powered platform that evaluates hackathon projects by analyzing code, verifying user authenticity, and generating detailed assessment insights.",
      image: "/expert evaluator.png",
      technologies: [
        "React.js",
        "Tailwind CSS",
        "Express.js",
        "Supabase",
        "Gemini AI "
      ],
      liveUrl: "https://ai-expert-evaluator.vercel.app/",
      githubUrl: "https://github.com/vijayarakeshrv24/ai-expert-evaluator",
      category: "Full Stack Development",
    },
    {
  title: "DocuDetect AI",
  description:
    "An advanced AI-powered document intelligence platform featuring multi-document RAG, hybrid retrieval, cross-encoder reranking, citation validation, and automated grounding verification. Improved retrieval recall from 55.56% to 77.78% on a development benchmark.",
  image: "/document-selection.png.png",
  technologies: [
    "React.js",
    "TypeScript",
    "Tailwind CSS",
    "Python",
    "FastAPI",
    "ChromaDB",
    "Groq API",
    "PyTorch",
    "Sentence Transformers",
    "RAG"
  ],
  liveUrl: "https://drive.google.com/file/d/17yaBjQCEAsrDZ5K3jxdo4lpx1UlxCkWj/view?usp=sharing",
  githubUrl: "https://github.com/vijayarakeshrv24/docudetect-ai",
  category: "AI & Full Stack Development",
},
{
      title: "Feedback Prioritizer",
      description:
        "Developed an AI-powered platform that analyzes, prioritizes, and delivers actionable customer feedback to improve team decision-making.",
      image: "/feedback analyzer.png",
      technologies: [
        "React.js",
        "Tailwind CSS",
        "Express.js",
        "Supabase",
        "Groq AI",
      ],
      liveUrl: "https://ai-feedback-analyzer-ten.vercel.app/",
      githubUrl: "https://github.com/vijayarakeshrv24/AI-feedback-analyzer",
      category: "Full Stack Development",
    },
    {
      title: "Weather Analytics Dashboard",
      description:
        "Enterprise-grade weather analytics platform featuring real-time data visualization, predictive forecasting, and multi-city comparison tools with responsive design.",
      image: "/weather.jpeg",
      technologies: [
        "React.js",
        "TypeScript",
        "Weather API",
        "Chart.js",
        "Tailwind CSS",
      ],
      liveUrl: "https://weather-dashboard-lovat-alpha.vercel.app/",
      githubUrl: "https://github.com/vijayarakeshrv24/weather-dashboard",
      category: "Frontend Development",
    },
  ];

  // const experience = [
  //   {
  //     title: "Full Stack Developer",
  //     company: "Tech Solutions Inc.",
  //     period: "2023 - Present",
  //     description:
  //       "Developed and maintained scalable web applications using modern technologies. Led frontend development initiatives and collaborated with cross-functional teams.",
  //     achievements: [
  //       "Improved application performance by 40%",
  //       "Led a team of 3 junior developers",
  //       "Implemented CI/CD pipelines",
  //     ],
  //   },
  //   {
  //     title: "Frontend Developer",
  //     company: "Digital Agency",
  //     period: "2022 - 2023",
  //     description:
  //       "Specialized in creating responsive, user-friendly interfaces and optimizing web performance across multiple client projects.",
  //     achievements: [
  //       "Delivered 15+ client projects",
  //       "Reduced load times by 60%",
  //       "Mentored junior developers",
  //     ],
  //   },
  // ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs
      .send(
        "service_4kedviq",
        "template_it90j7b",
        formData,
        "0uSVC4BE--_wze0Zx"
      )
      .then(() => {
        toast.success("Message sent successfully!"); // Simple toast
        setFormData({ name: "", email: "", subject: "", message: "" });
      })
      .catch((err) => {
        console.error("EmailJS Error:", err);
        toast.error(`Error: ${err.text || err.message || "Failed to send message."}`);
      });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handledownload = () => {
    const link = document.createElement("a");
    link.href = "/vijayarakesh-resume.pdf";
    link.download = "vijayarakesh-resume.pdf";
    link.click();
  };

  const handleMouseMove = (e) => {
    if (!isHovering) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -15; // Reduced max tilt
    const rotateY = ((x - centerX) / centerX) * 15; // Reduced max tilt
    setMousePosition({ x: rotateX, y: rotateY });
  };

  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      <Toaster position="top-right" />
      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black"
      >
        {/* Large Name Watermark Background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none anim-hero-name">
          <h1
            className="font-black text-white/[0.4] tracking-tighter leading-none text-center w-full px-2"
            style={{ fontFamily: 'Inter, Arial, sans-serif', fontSize: 'clamp(3rem, 10vw, 14rem)' }}
          >
            VIJAYA<span className="text-white/[0.3]">RAKESH</span>
          </h1>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="flex flex-col items-center justify-center gap-8">
            {/* Hello Text */}
            <p className="text-[#FF4500] font-semibold text-sm md:text-base tracking-wide uppercase self-start md:self-auto md:absolute md:left-12 lg:left-16 md:top-1/4 anim-hero-hello">
              (HELLO!)
            </p>

            {/* ID Badge Card - Phone Style */}
            <div className="relative mt-20 flex justify-center anim-hero-card">

              <div className="relative anim-card-idle">
                <div
                  className="relative"
                  onMouseMove={handleMouseMove}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => {
                    setIsHovering(false);
                    setMousePosition({ x: 0, y: 0 });
                  }}
                  style={{
                    transform: `perspective(1000px) rotateX(${mousePosition.x}deg) rotateY(${mousePosition.y}deg)`,
                    transition: isHovering ? 'transform 0.2s ease-out' : 'transform 0.2s ease-out'
                  }}
                >
                  {/* Strap */}
                  <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-12 h-40 bg-gradient-to-b from-[#555] to-[#222] rounded-md z-10" />

                  {/* Strap hole */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-5 bg-black rounded-full z-20"></div>

                  {/* ID Card */}
                  <div className="relative z-10 w-[300px] h-[420px] rounded-[30px] bg-[#1a1a1a] p-[8px] shadow-[0_30px_80px_rgba(0,0,0,0.8)]">

                    {/* Inner card */}
                    <div className="relative w-full h-full rounded-[26px] overflow-hidden">

                      {/* Orange background */}
                      <div className="absolute inset-0 bg-[#ff5a3c]" />

                      {/* Portfolio corner */}
                      <div className="absolute top-0 right-0 z-30 bg-black/60 text-white text-[10px] px-4 py-2 rounded-bl-xl">
                        (PORTFOLIO)
                      </div>

                      {/* Profile image */}
                      <div className="absolute inset-0 flex items-end justify-center z-10">
                        <img
                          src="/profile-bg rem.png"
                          alt="profile"
                          className="h-[95%] object-contain grayscale"
                        />
                      </div>

                      {/* Gradient bottom */}
                      <div className="absolute bottom-0 left-0 right-0 h-[55%] bg-gradient-to-t from-black via-black/80 to-transparent z-20" />

                      {/* Text */}
                      <div className="absolute bottom-16 left-6 z-30">
                        <p className="text-white/70 text-xs tracking-widest mb-1">FULL STACK</p>

                        {/* <h2 className="text-white font-black leading-[0.9] text-[2.4rem]">
                      FULL STACK
                    </h2> */}

                        <h2 className="text-white font-black leading-[0.9] text-[2.4rem]">
                          WEB DEVELOPER
                        </h2>
                      </div>

                      {/* Footer */}
                      <div className="absolute bottom-2 left-0 right-0 text-center z-30">
                        <p className="text-white/30 text-[8px] tracking-wider">
                          ©2024 SKILLS NOT REPLACED BY AI (YET)
                        </p>
                      </div>

                    </div>

                  </div>

                </div>
              </div>
            </div>

            {/* Taglines Container */}
            <div className="text-white/40 text-xs md:text-sm tracking-[0.2em] uppercase text-center md:absolute md:right-12 lg:right-16 md:top-2/3 md:text-right md:max-w-xs relative h-12 w-full flex justify-center md:justify-end">
              {[
                "FULL STACK DEVELOPER",
                "BUILDING SCALABLE APPS WITH MODERN TECH",
                "SOLVING REAL WORLD PROBLEMS"
              ].map((phrase, pIdx) => (
                <p
                  key={pIdx}
                  className="anim-hero-sentence text-[#FF4500] absolute w-full text-center md:text-right"
                  style={{
                    animationDelay: `${pIdx * 3}s`
                  }}
                >
                  {phrase}
                </p>
              ))}
            </div>

            {/* Bottom row */}
            <div className="flex items-center justify-center w-full mt-12 md:mt-20 anim-hero-bottom">
              {/* Page indicator */}
              {/* <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                  <span className="text-white/40 text-xs font-mono">01</span>
                </div>
              </div> */}

              {/* Scroll indicator */}
              <button
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#FF4500] transition-colors duration-300">
                  <svg className="w-5 h-5 text-white/40 group-hover:text-[#FF4500] transition-colors duration-300 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              </button>

              {/* Resume download */}
              {/* <button
                onClick={handledownload}
                className="flex items-center gap-2 text-white/40 hover:text-white text-xs tracking-wider uppercase transition-colors duration-300 group"
              >
                <span>Resume</span>
                <Download className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform duration-300" />
              </button> */}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
       <section id="about" className="py-20 bg-black relative overflow-hidden">
      {/* Background stars */}
      <div className="absolute inset-0 opacity-30">
        <div className="w-full h-full bg-[radial-gradient(circle,#ffffff33_1px,transparent_1px)] bg-[length:40px_40px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            About Me
          </h2>
          <p className="text-lg text-white/60 max-w-3xl mx-auto">
            Passionate developer with expertise in building robust, scalable web
            applications.
          </p>
        </div>

        {/* About content */}
        <div className="flex flex-col gap-16 items-center w-full">
          {/* Top text */}
          <div className="space-y-6 max-w-4xl text-center">
            <p className="text-white/70 leading-relaxed text-lg">
              In full-stack development, I specialize in creating modern web
              applications that solve real-world problems. My expertise spans
              both frontend and backend technologies, allowing me to build
              complete solutions from idea to deployment.
            </p>

            <p className="text-white/70 leading-relaxed text-lg">
              I’m passionate about writing clean, maintainable code and staying
              updated with emerging technologies. My focus is always on
              performance, scalability, and great user experience.
            </p>
          </div>

          {/* Bottom tech stack */}
          <div className="space-y-8 w-full">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">
              Technical Skills
            </h3>

            {/* Tabs */}
            <div className="flex gap-4 md:gap-6 justify-center flex-wrap">
              {["All Skills", "Frontend", "Backend", "Tools"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-full font-semibold text-sm transition-all flex items-center gap-2 ${
                    activeTab === tab
                      ? "bg-[#FF4500] text-white shadow-lg"
                      : "text-white/70 hover:text-white bg-white/5 hover:bg-white/10"
                  }`}
                >
                  {activeTab === tab && tab !== "All Skills" && <span className="w-1.5 h-1.5 rounded-full bg-white block"></span>}
                  {tab}
                </button>
              ))}
            </div>

            {/* Content */}
            {activeTab === "All Skills" ? (
              <div className="space-y-10 mt-12 overflow-hidden mx-auto max-w-5xl">
                {/* Row 1 */}
                <div className="relative w-full overflow-hidden">
                  <div className="flex gap-12 animate-scroll-left w-max">
                    {[...skills, ...skills].map((skill, i) => (
                      <div
                        key={i}
                        className="flex flex-col items-center gap-3 min-w-[100px]"
                      >
                        <div className="w-20 h-20 rounded-full border border-blue-500/40 flex items-center justify-center bg-white/5 backdrop-blur-md shadow-md">
                          <img
                            src={skill.icon}
                            alt={skill.name}
                            className="w-10 h-10 object-contain"
                          />
                        </div>
                        <p className="text-sm font-medium text-white/80">{skill.name}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Row 2 */}
                <div className="relative w-full overflow-hidden">
                  <div className="flex gap-12 animate-scroll-right w-max">
                    {[...skills, ...skills].reverse().map((skill, i) => (
                      <div
                        key={i}
                        className="flex flex-col items-center gap-3 min-w-[100px]"
                      >
                        <div className="w-20 h-20 rounded-full border border-blue-500/40 flex items-center justify-center bg-white/5 backdrop-blur-md shadow-md">
                          <img
                            src={skill.icon}
                            alt={skill.name}
                            className="w-10 h-10 object-contain"
                          />
                        </div>
                        <p className="text-sm font-medium text-white/80">{skill.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12 max-w-7xl mx-auto">
                {skills.map((skill, i) => (
                  <div
                    key={i}
                    className={`bg-[#111827] rounded-xl p-5 border border-white/5 flex flex-col gap-4 shadow-lg transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#0ea5e9]/20 hover:border-white/10 ${
                      animateProgress ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${i * 75}ms` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-[#1f2937]">
                          <img
                            src={skill.icon}
                            alt={skill.name}
                            className="w-6 h-6 object-contain"
                          />
                        </div>
                        <h4 className="font-semibold text-white/90 text-base">
                          {skill.name}
                        </h4>
                      </div>
                      <span
                        className={`text-sm font-semibold ${
                          skill.level > 80 ? "text-emerald-400" : "text-amber-500"
                        }`}
                      >
                        {skill.level}%
                      </span>
                    </div>

                    <div className="w-full mt-2">
                      <div className="h-2 w-full bg-[#1f2937] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-1000 ease-out ${
                            skill.level > 80 ? "bg-emerald-400" : "bg-amber-500"
                          }`}
                          style={{ width: animateProgress ? `${skill.level}%` : "0%", transitionDelay: `${i * 75 + 100}ms` }}
                        />
                      </div>
                      <div className="flex justify-between mt-2 text-[10px] text-white/40 font-medium">
                        <span>Basic</span>
                        <span>Advanced</span>
                        <span>Expert</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* End */}
          </div>
        </div>
      </div>
    </section>
      {/* Experience Section */}
      {/* <section id="experience" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`transition-all duration-1000 ${
              isVisible.experience
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Professional Experience
              </h2>
              <p className="text-xl text-gray-600">
                Building impactful solutions across diverse projects
              </p>
            </div>

            <div className="space-y-8">
              {experience.map((exp, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-8 shadow-sm border hover:shadow-md transition-shadow"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <div className="lg:col-span-1">
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-gray-900">
                          {exp.title}
                        </h3>
                        <p className="text-blue-600 font-medium">
                          {exp.company}
                        </p>
                        <p className="text-sm text-gray-500">{exp.period}</p>
                      </div>
                    </div>
                    <div className="lg:col-span-3">
                      <p className="text-gray-600 mb-4">{exp.description}</p>
                      <div className="space-y-2">
                        <p className="font-medium text-gray-900">
                          Key Achievements:
                        </p>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className="flex items-center gap-2 text-gray-600"
                            >
                              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`transition-all duration-1000 ${isVisible.projects
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
              }`}
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Featured Projects
              </h2>
              <p className="text-xl text-white/60">
                A showcase of my recent work and technical capabilities
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div
                  key={project.title}
                  className="group bg-white/5 backdrop-blur-sm rounded-lg overflow-hidden border border-[#FF4500]/10 hover:border-[#FF4500]/50 hover:shadow-[0_0_30px_rgba(255,69,0,0.15)] transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-black/90 backdrop-blur-sm text-[#FF4500] text-sm font-medium rounded-full border border-[#FF4500]/30">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-white/60 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-white/5 border border-white/10 text-white/70 text-sm rounded-lg font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <a
                        href={project.liveUrl}
                        className="inline-flex items-center gap-2 text-[#FF4500] hover:text-[#FF5722] font-medium transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        className="inline-flex items-center gap-2 text-white/60 hover:text-white font-medium transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        Source Code
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`transition-all duration-1000 ${isVisible.contact
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
              }`}
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Let&apos;s Work Together
              </h2>
              <p className="text-xl text-white/60">
                Ready to bring your ideas to life? Let&apos;s discuss your next
                project.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Get in Touch
                  </h3>
                  <p className="text-lg text-white/60 leading-relaxed mb-8">
                    I&apos;m always open to discussing new opportunities,
                    interesting projects, and potential collaborations. Whether
                    you&apos;re a startup looking to build your MVP or an
                    established company seeking to enhance your digital
                    presence, let&apos;s connect.
                  </p>
                </div>

                <div className="space-y-6">
                  {[
                    {
                      icon: Mail,
                      label: "Email",
                      value: "vijayarakeshrv2005@gmail.com",
                      href: "mailto:vijayarakeshrv2005@gmail.com",
                      description: "Drop me a line anytime",
                    },
                    {
                      icon: Phone,
                      label: "Phone",
                      value: "+91 8220281842",
                      href: "tel:+918220281842",
                      description: "Mon-Fri 9AM-6PM IST",
                    },
                    {
                      icon: MapPin,
                      label: "Location",
                      value: "Tiruvannamalai, Tamil Nadu",
                      href: null,
                      description: "Available for remote work",
                    },
                  ].map((item, index) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-12 h-12 bg-[#FF4500]/10 border border-[#FF4500]/20 rounded-lg flex items-center justify-center group-hover:bg-[#FF4500] group-hover:border-[#FF4500] transition-colors">
                        <item.icon className="w-6 h-6 text-[#FF4500] group-hover:text-white transition-colors" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-white">
                          {item.label}
                        </h4>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-[#FF4500] hover:text-[#FF5722] font-medium transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-white font-medium">
                            {item.value}
                          </p>
                        )}
                        <p className="text-sm text-white/40 mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-8 border-t border-white/10">
                  <h4 className="font-semibold text-white mb-4">
                    Why Choose Me?
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      "Clean, maintainable code",
                      "Responsive communication",
                      "On-time delivery",
                      "Modern best practices",
                      "Scalable solutions",
                      "Post-launch support",
                    ].map((benefit) => (
                      <div key={benefit} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-[#FF4500]" />
                        <span className="text-white/60 text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-lg border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-6">
                  Send a Message
                </h3>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 outline-none border border-white/10 rounded-lg focus:ring-1 focus:ring-[#FF4500] focus:border-[#FF4500] transition-all bg-white/5 text-white placeholder-white/30"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 outline-none border border-white/10 rounded-lg focus:ring-1 focus:ring-[#FF4500] focus:border-[#FF4500] transition-all bg-white/5 text-white placeholder-white/30"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 outline-none border border-white/10 rounded-lg focus:ring-1 focus:ring-[#FF4500] focus:border-[#FF4500] transition-all bg-white/5 text-white placeholder-white/30"
                      placeholder="Project inquiry, collaboration, etc."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 outline-none border border-white/10 rounded-lg focus:ring-1 focus:ring-[#FF4500] focus:border-[#FF4500] transition-all resize-none bg-white/5 text-white placeholder-white/30"
                      placeholder="Tell me about your project, timeline, budget, and any specific requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#FF4500] text-white font-semibold py-3 px-6 rounded-lg hover:bg-[#FF5722] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#FF4500]/20"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>

                  <p className="text-sm text-white/40 text-center">
                    Typically responds within 24 hours
                  </p>
                </form>
                {submitted && (
                  <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg mt-6">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <p className="text-green-500 font-medium">
                        Message sent successfully!
                      </p>
                    </div>
                    <p className="text-white/60 text-sm mt-1">
                      I&apos;ll get back to you within 24 hours.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <div className="text-2xl font-bold mb-4">Vijayarakesh R </div>
            <p className="text-gray-400 mb-6">Full Stack Developer</p>
            <div className="flex justify-center gap-6 mb-8">
              <a
                href="https://github.com/vijayarakeshrv24"
                className="text-white/40 hover:text-[#FF4500] transition-colors"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/vijayarakesh-r-58bb5a32a/"
                className="text-white/40 hover:text-[#FF4500] transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:vijayarakeshrv2005@gmail.com"
                className="text-white/40 hover:text-[#FF4500] transition-colors"
              >
                <Mail className="w-6 h-6" />
              </a>
              <a
                href="tel:+918220281842"
                className="text-white/40 hover:text-[#FF4500] transition-colors"
              >
                <Phone className="w-6 h-6" />
              </a>
            </div>
            <div className="text-sm text-gray-400">
              © 2024 Vijayarakesh R . All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
