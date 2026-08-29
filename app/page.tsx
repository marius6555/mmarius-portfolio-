
"use client";

import { useEffect, useState } from "react";

const roles = [
  "Software Developer",
  "Data Analyst",
  "AI Enthusiast",
  "Graphic Designer",
  "Network Engineer",
  "Tech Innovator",
];

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* NAVIGATION */}
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#" className="text-2xl font-black">
            Marius<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden gap-8 md:flex">
            <a href="#about" className="transition hover:text-cyan-400">
              About
            </a>

            <a href="#skills" className="transition hover:text-cyan-400">
              Skills
            </a>

            <a href="#projects" className="transition hover:text-cyan-400">
              Projects
            </a>

            <a href="#achievements" className="transition hover:text-cyan-400">
              Achievements
            </a>

            <a href="#contact" className="transition hover:text-cyan-400">
              Contact
            </a>
          </div>

          <a
            href="#contact"
            className="rounded-full bg-cyan-400 px-5 py-2.5 font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Chart with me
          </a>

        </nav>
      </header>```tsx
{/* HERO */}
<section
  className="relative flex min-h-screen items-center overflow-hidden bg-cover bg-center bg-no-repeat px-6 pt-28"
  style={{
    backgroundImage:
      "linear-gradient(rgba(2, 6, 23, 0.78), rgba(2, 6, 23, 0.92)), url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=2000&q=85')",
  }}
>
  {/* Optional dark overlay for better readability */}
  <div className="absolute inset-0 bg-slate-950/20" />

  <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">

    {/* LEFT SIDE */}
    <div>

      {/* Availability */}
      <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-green-400/20 bg-slate-950/60 px-4 py-2 backdrop-blur">

        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-green-400" />
        </span>

        <span className="text-sm font-semibold text-green-400">
          Available for opportunities
        </span>

      </div>

      {/* Introduction */}
      <p className="mb-5 font-semibold uppercase tracking-[0.3em] text-cyan-400">
        Hello, I'm
      </p>

      {/* Name */}
      <h1 className="text-5xl font-black leading-[1.05] sm:text-6xl lg:text-7xl">
        Marius{" "}
        <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-500 bg-clip-text text-transparent">
          Kiplagat
        </span>
      </h1>

      {/* Animated role */}
      <div className="mt-7 flex min-h-[45px] items-center text-2xl font-bold sm:text-3xl">
        <span className="mr-3 text-slate-300">
          I'm a
        </span>

        <span
          key={roles[roleIndex]}
          className="text-cyan-400 transition-all duration-500"
        >
          {roles[roleIndex]}
        </span>
      </div>

      {/* Description */}
      <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
        I design, develop and explore technology solutions that solve
        real-world problems. My work combines software development,
        networking, data, artificial intelligence, graphic design and
        technology innovation.
      </p>

      {/* Buttons */}
      <div className="mt-9 flex flex-wrap gap-4">

        <a
          href="#projects"
          className="group rounded-full bg-cyan-400 px-7 py-4 font-bold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-[0_10px_40px_rgba(34,211,238,0.25)]"
        >
          Explore My Work
          <span className="ml-2 transition group-hover:ml-3">
            →
          </span>
        </a>

        <a
          href="file:///C:/Users/mariu/Downloads/Blue%20and%20Gray%20Simple%20Professional%20CV%20Resume.pdf"
          download
          className="rounded-full border border-white/30 bg-slate-950/40 px-7 py-4 font-bold backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
        >
          📄 Download CV
        </a>

      </div>

      {/* Social links */}
      <div className="mt-10 flex items-center gap-5">

        <span className="text-sm text-slate-400">
          Find me:
        </span>

        <a
          href="https://www.linkedin.com/in/marius-kiplagat-470a912b9/
"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xl text-slate-300 transition hover:-translate-y-1 hover:text-cyan-400"
        >
          in
        </a>

        <a
          href="https://github.com/marius6555"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xl text-slate-300 transition hover:-translate-y-1 hover:text-white"
        >
          Git
        </a>

        <a
          href="https://www.instagram.com/tingiya730/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xl text-slate-300 transition hover:-translate-y-1 hover:text-pink-400"
        >
          ◎
        </a>

        <a
          href="https://web.facebook.com/profile.php?id=100092319813980"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xl font-bold text-slate-300 transition hover:-translate-y-1 hover:text-blue-400"
        >
          f
        </a>

      </div>

    </div>

    {/* RIGHT SIDE */}
    <div className="relative flex justify-center">

      {/* Outer glow */}
      <div className="absolute h-[360px] w-[360px] rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative">

        {/* Decorative rings */}
        <div className="absolute -inset-5 rotate-3 rounded-[2.5rem] border border-cyan-400/30" />

        <div className="absolute -inset-5 -rotate-3 rounded-[2.5rem] border border-blue-500/20" />

        {/* Profile image */}
        <div className="relative h-[430px] w-[340px] overflow-hidden rounded-[2.5rem] border border-white/20 bg-slate-900 shadow-2xl">

          <img
            src="/images/55.jpg"
            alt="Marius Kiplagat"
            className="h-full w-full object-cover transition duration-700 hover:scale-105"
          />

          {/* Image gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

          {/* Name overlay */}
          <div className="absolute bottom-7 left-7">

            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Technology Professional
            </p>

            <h2 className="mt-1 text-2xl font-black">
              Marius Kiplagat
            </h2>

          </div>

        </div>

        {/* Floating cards */}
        <div className="absolute -left-16 top-12 hidden rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 shadow-xl backdrop-blur sm:block">
          <p className="text-xs text-slate-400">
            SPECIALIZATION
          </p>

          <p className="mt-1 font-bold text-cyan-400">
            Network Engineering
          </p>
        </div>

        <div className="absolute -right-14 top-40 hidden rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 shadow-xl backdrop-blur sm:block">
          <p className="text-xs text-slate-400">
            PASSION
          </p>

          <p className="mt-1 font-bold text-cyan-400">
            AI & Innovation
          </p>
        </div>

        <div className="absolute -bottom-6 -left-10 hidden rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 shadow-xl backdrop-blur sm:block">
          <p className="text-xs text-slate-400">
            EXPERIENCE
          </p>

          <p className="mt-1 font-bold text-cyan-400">
            Huawei ICT Competition
          </p>
        </div>

      </div>

    </div>

  </div>
</section>


{/* ABOUT ME */} <section id="about" className="relative overflow-hidden border-t border-white/10 px-6 py-28" > <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" /> <div className="relative mx-auto max-w-7xl"> {/* Section heading */} <div className="max-w-3xl"> <p className="font-semibold uppercase tracking-[0.25em] text-cyan-400"> About Me </p> <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl"> I don't just use technology. <span className="block text-cyan-400"> I create with it. </span> </h2> <p className="mt-6 text-lg leading-8 text-slate-400"> I am a Computer Science professional passionate about turning ideas into practical digital solutions. My interests span software development, networking, data, artificial intelligence, graphic design and technology innovation. </p> </div> {/* About grid */} <div className="mt-16 grid gap-6 lg:grid-cols-3"> {/* My Journey */} <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur transition hover:-translate-y-2 hover:border-cyan-400/40"> <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-3xl"> 🚀 </div> <h3 className="text-2xl font-bold"> My Journey </h3> <p className="mt-4 leading-7 text-slate-400"> My journey in technology has been driven by curiosity, experimentation and a desire to solve real-world problems. I continuously explore new technologies and build projects that turn concepts into working solutions. </p> </div> {/* Competition */} <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur transition hover:-translate-y-2 hover:border-cyan-400/40"> <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-3xl"> 🏆 </div> <h3 className="text-2xl font-bold"> Competition & Experience </h3> <p className="mt-4 leading-7 text-slate-400"> I have participated in the Huawei ICT Competition, gaining valuable practical experience in information and communication technology. I also participated in a networking competition in Mombasa, where I applied networking knowledge in a competitive environment. </p> </div> {/* Leadership */} <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur transition hover:-translate-y-2 hover:border-cyan-400/40"> <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-3xl"> 👨‍💻 </div> <h3 className="text-2xl font-bold"> Leadership </h3> <p className="mt-4 leading-7 text-slate-400"> As a GDG Lead, I have been involved in technology community activities, collaboration and knowledge sharing. This experience has strengthened my leadership, communication and teamwork skills. </p> </div> </div> {/* Quick facts */} <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"> <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 text-center"> <div className="text-3xl font-black text-cyan-400"> 6+ </div> <p className="mt-2 text-sm text-slate-400"> Technology Areas </p> </div> <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 text-center"> <div className="text-3xl font-black text-cyan-400"> 6+ </div> <p className="mt-2 text-sm text-slate-400"> Projects Built </p> </div> <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 text-center"> <div className="text-3xl font-black text-cyan-400"> 2+ </div> <p className="mt-2 text-sm text-slate-400"> Competition Experiences </p> </div> <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 text-center"> <div className="text-3xl font-black text-cyan-400"> 1 </div> <p className="mt-2 text-sm text-slate-400"> Technology Leadership Role </p> </div> </div> </div> </section>


      {/* SKILLS */}
      <section
        id="skills"
        className="bg-slate-900/50 px-6 py-24"
      >

        <div className="mx-auto max-w-7xl">

          <p className="font-semibold uppercase tracking-widest text-cyan-400">
            My Skills
          </p>

          <h2 className="mt-3 text-4xl font-black sm:text-5xl">
            What I can do
          </h2>


          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {[
              ["💻", "Software Development", "Building practical software and digital applications."],

              ["🌐", "Web Development", "Creating modern, responsive and user-friendly websites."],

              ["📊", "Data Analysis", "Working with data to discover insights and support decisions."],

              ["🤖", "Artificial Intelligence", "Exploring AI and intelligent technology solutions."],

              ["🎨", "Graphic Design", "Creating visual designs and digital creative content."],

              ["🌐", "Network Engineering", "Networking, troubleshooting and infrastructure."],

              ["🗄️", "Database Systems", "Designing and managing reliable database systems."],

              ["🔐", "Cybersecurity", "Applying practical cybersecurity principles."],

              ["🚀", "Tech Innovation", "Turning ideas into useful technology solutions."],

            ].map(([icon, title, description]) => (

              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-slate-950 p-7 transition hover:-translate-y-2 hover:border-cyan-400/50"
              >

                <div className="text-4xl">
                  {icon}
                </div>

                <h3 className="mt-5 text-xl font-bold">
                  {title}
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  {description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      ```tsx
{/* PROJECTS */}
<section id="projects" className="px-6 py-24">

  <div className="mx-auto max-w-7xl">

    <p className="font-semibold uppercase tracking-widest text-cyan-400">
      Portfolio
    </p>

    <h2 className="mt-3 text-4xl font-black sm:text-5xl">
      Projects I've Built
    </h2>

    <p className="mt-5 max-w-2xl text-lg text-slate-400">
      A selection of digital solutions, business websites and technology
      projects I have worked on.
    </p>

    <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

      {[
        {
          title: "Rojo Butchery",
          description:
            "A modern business website designed for a butchery business, showcasing products, services and customer contact options.",
          tech: "Next.js • TypeScript • Tailwind CSS",
          image:
            "https://images.unsplash.com/photos/cuts-of-beef-food-photography-recipe-idea-Bt4D7rtaqMk",
        },

        {
          title: "EXAIN",
          description:
            "A technology project focused on developing a practical digital solution using modern software development approaches.",
          tech: "Software Development • Database",
          image:
            "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
        },

        {
          title: "GLAVIOL Ventures",
          description:
            "A professional company website for construction and general supplies, presenting products, services and business information.",
          tech: "Next.js • TypeScript • Tailwind CSS",
          image:
            "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
        },

        {
          title: "Golden Nest Poultry",
          description:
            "A modern poultry business website designed to showcase poultry products, services and business information.",
          tech: "Web Development • UI Design",
          image:
            "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1200&q=80",
        },

        {
          title: "SafePhone",
          description:
            "An anti-theft mobile application designed to improve device security and protection.",
          tech: "Android • Firebase",
          image:
            "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1200&q=80",
        },

        {
          title: "Dairy Farm Management",
          description:
            "A digital management system designed to help manage dairy farming activities and records.",
          tech: "Next.js • Firebase",
          image:
            "https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&w=1200&q=80",
        },

      ].map((project) => (

        <div
          key={project.title}
          className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:shadow-[0_15px_50px_rgba(34,211,238,0.08)]"
        >

          {/* PROJECT IMAGE */}
          <div className="relative h-52 overflow-hidden">

            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

            {/* Project label */}
            <div className="absolute bottom-4 left-5">
              <span className="rounded-full border border-cyan-400/30 bg-slate-950/70 px-3 py-1 text-xs font-semibold text-cyan-400 backdrop-blur">
                Featured Project
              </span>
            </div>

          </div>


          {/* PROJECT DETAILS */}
          <div className="p-6">

            <h3 className="text-2xl font-bold transition group-hover:text-cyan-400">
              {project.title}
            </h3>

            <p className="mt-3 leading-7 text-slate-400">
              {project.description}
            </p>

            <p className="mt-5 text-sm font-semibold text-cyan-400">
              {project.tech}
            </p>


            {/* BUTTONS */}
            <div className="mt-6 flex gap-3">

              <button className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-300">
                View Project
              </button>

              <button className="rounded-full border border-white/15 px-4 py-2 text-sm font-bold transition hover:border-cyan-400 hover:text-cyan-400">
                Details
              </button>

            </div>

          </div>

        </div>

      ))}

    </div>

  </div>

</section>
```


      {/* ACHIEVEMENTS */}
      <section
        id="achievements"
        className="bg-slate-900/50 px-6 py-24"
      >

        <div className="mx-auto max-w-6xl">

          <p className="font-semibold uppercase tracking-widest text-cyan-400">
            Achievements
          </p>

          <h2 className="mt-3 text-4xl font-black sm:text-5xl">
            Experience beyond the classroom.
          </h2>


          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-white/10 bg-slate-950 p-7">

              <div className="text-4xl">
                🏆
              </div>

              <h3 className="mt-5 text-xl font-bold">
                Huawei ICT Competition
              </h3>

              <p className="mt-3 leading-7 text-slate-400">
                Participated in Huawei ICT competitions and gained practical
                exposure to networking and information technology.
              </p>

            </div>


            <div className="rounded-2xl border border-white/10 bg-slate-950 p-7">

              <div className="text-4xl">
                🌐
              </div>

              <h3 className="mt-5 text-xl font-bold">
                Networking Competition
              </h3>

              <p className="mt-3 leading-7 text-slate-400">
                Participated in a networking competition in Mombasa,
                strengthening practical networking and problem-solving skills.
              </p>

            </div>


            <div className="rounded-2xl border border-white/10 bg-slate-950 p-7">

              <div className="text-4xl">
                👨‍💻
              </div>

              <h3 className="mt-5 text-xl font-bold">
                GDG Lead
              </h3>

              <p className="mt-3 leading-7 text-slate-400">
                Served as a Google Developer Group Lead, contributing to
                technology community development, leadership and collaboration.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* CONTACT / CONNECT */} <section id="contact" className="relative overflow-hidden border-t border-white/10 bg-slate-900/50 px-6 py-28" > <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" /> <div className="relative mx-auto max-w-6xl text-center"> <p className="font-semibold uppercase tracking-[0.25em] text-cyan-400"> Let's Connect </p> <h2 className="mt-4 text-4xl font-black sm:text-5xl"> Have an idea? <span className="block text-cyan-400"> Let's make it happen. </span> </h2> <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400"> Whether you have a project, collaboration opportunity, job opportunity or simply want to connect, feel free to reach out through any of my platforms. </p> {/* Social links */} <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3"> {/* WhatsApp */} <a href="https://wa.me/YOURNUMBER" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950 p-5 text-left transition hover:-translate-y-1 hover:border-green-400/50" > <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-2xl"> 💬 </div> <div> <p className="font-bold">WhatsApp</p> <p className="text-sm text-slate-500"> Chat with me directly </p> </div> <span className="ml-auto text-slate-500 transition group-hover:text-green-400"> → </span> </a> {/* LinkedIn */} <a href="YOUR_LINKEDIN_URL" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950 p-5 text-left transition hover:-translate-y-1 hover:border-blue-400/50" > <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl"> 💼 </div> <div> <p className="font-bold">LinkedIn</p> <p className="text-sm text-slate-500"> Professional profile </p> </div> <span className="ml-auto text-slate-500 transition group-hover:text-blue-400"> → </span> </a> {/* GitHub */} <a href="YOUR_GITHUB_URL" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950 p-5 text-left transition hover:-translate-y-1 hover:border-white/40" > <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-2xl"> 🐙 </div> <div> <p className="font-bold">GitHub</p> <p className="text-sm text-slate-500"> Explore my code </p> </div> <span className="ml-auto text-slate-500 transition group-hover:text-white"> → </span> </a> {/* Facebook */} <a href="YOUR_FACEBOOK_URL" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950 p-5 text-left transition hover:-translate-y-1 hover:border-blue-500/50" > <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl"> f </div> <div> <p className="font-bold">Facebook</p> <p className="text-sm text-slate-500"> Find me on Facebook </p> </div> <span className="ml-auto text-slate-500 transition group-hover:text-blue-400"> → </span> </a> {/* Instagram */} <a href="YOUR_INSTAGRAM_URL" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950 p-5 text-left transition hover:-translate-y-1 hover:border-pink-400/50" > <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500/10 text-2xl"> ◎ </div> <div> <p className="font-bold">Instagram</p> <p className="text-sm text-slate-500"> Follow my journey </p> </div> <span className="ml-auto text-slate-500 transition group-hover:text-pink-400"> → </span> </a> {/* Email */} <a href="mailto:your@email.com" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950 p-5 text-left transition hover:-translate-y-1 hover:border-cyan-400/50" > <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl"> ✉️ </div> <div> <p className="font-bold">Email</p> <p className="text-sm text-slate-500"> Send me an email </p> </div> <span className="ml-auto text-slate-500 transition group-hover:text-cyan-400"> → </span> </a> </div> {/* Bottom CTA */} <div className="mt-14"> <a href="https://wa.me/YOURNUMBER" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-cyan-400 px-8 py-4 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300" > 💬 Start a Conversation </a> </div> </div> </section>


      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">

        © {new Date().getFullYear()} Marius Kiplagat.
        All rights reserved.

      </footer>

    </main>
  );
}

