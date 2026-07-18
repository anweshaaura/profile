"use client";

import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronUp,
  Code2,
  Facebook,
  GraduationCap,
  HeartHandshake,
  Instagram,
  Laptop,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Mic2,
  Moon,
  Music2,
  Palette,
  Phone,
  Rocket,
  Send,
  Sparkles,
  Star,
  Sun,
  Target,
  Trophy,
  Users,
  Video,
  X
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useEffect, useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";

const profile = {
  name: "Anwesha Ghosh",
  title: "Student | Creative Learner | Music Enthusiast",
  email: "anweshaghosh@example.com",
  phone: "+91 98765 43210",
  location: "Kolkata, West Bengal, India",
  intro:
    "A curious student with a love for learning, creativity, music, and thoughtful communication. I enjoy turning ideas into clear, beautiful work that feels meaningful and useful.",
  objective:
    "To keep growing as a confident learner and creative communicator while building strong academic foundations, practical digital skills, and a portfolio of work that reflects discipline, imagination, and purpose."
};

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" }
];

const strengths = [
  "Clear communication",
  "Creative presentation",
  "Positive learning attitude",
  "Organized thinking"
];

const education = [
  {
    title: "Madhyamik",
    subtitle: "Strong academic foundation",
    description:
      "Built discipline, consistency, and a deeper interest in language, creativity, and digital learning.",
    icon: GraduationCap
  },
  {
    title: "Higher Secondary",
    subtitle: "Focused learning journey",
    description:
      "Developing confidence through academic growth, communication, and active participation.",
    icon: BookOpen
  },
  {
    title: "Future Academic Goals",
    subtitle: "Career-ready growth",
    description:
      "Aiming to pursue higher studies while strengthening digital skills, leadership, and creative work.",
    icon: Rocket
  }
];

const technicalSkills = [
  { name: "Canva", value: 88, icon: Palette },
  { name: "MS Word", value: 84, icon: Laptop },
  { name: "PowerPoint", value: 86, icon: Sparkles },
  { name: "Internet Research", value: 82, icon: Brain },
  { name: "Basic Computer Skills", value: 80, icon: Code2 }
];

const softSkills = [
  { name: "Communication", value: 90, icon: Mail },
  { name: "Teamwork", value: 86, icon: Users },
  { name: "Leadership", value: 78, icon: Star },
  { name: "Creative Thinking", value: 91, icon: Lightbulb },
  { name: "Problem Solving", value: 82, icon: Target },
  { name: "Time Management", value: 84, icon: CalendarDays }
];

const mediaSources = {
  profile: "/media/profile.jpg",
  projectMusic: "/media/project-music-poster.jpg",
  projectPortfolio: "/media/project-portfolio.jpg",
  introVideo: "/media/intro-video.mp4"
} as const;

type ProjectMediaSlot = "projectMusic" | "projectPortfolio";

type Project = {
  title: string;
  mediaSlot: ProjectMediaSlot;
  image: string;
  description: string;
  tech: string[];
  icon: LucideIcon;
};

const interests = [
  { title: "Singing", icon: Mic2, note: "Expression through voice and emotion" },
  { title: "Music", icon: Music2, note: "Melody, rhythm, and inspiration" },
  { title: "Reading", icon: BookOpen, note: "Stories, ideas, and reflection" },
  { title: "Graphic Design", icon: Palette, note: "Visual balance and creativity" },
  { title: "Technology", icon: Laptop, note: "Digital tools and smart learning" },
  { title: "Creative Activities", icon: Sparkles, note: "Making ideas visible" }
];

const projects: Project[] = [
  {
    title: "Music Learning Promotion Poster",
    mediaSlot: "projectMusic",
    image: "/media/project-music-poster.jpg",
    description:
      "A visually appealing promotional poster concept designed to encourage students to explore music learning with confidence and joy.",
    tech: ["Canva", "Typography", "Visual Design"],
    icon: Music2
  },
  {
    title: "Personal Portfolio Design",
    mediaSlot: "projectPortfolio",
    image: "/media/project-portfolio.jpg",
    description:
      "A polished one-page portfolio concept that presents education, skills, interests, projects, and contact details in a professional format.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    icon: BriefcaseBusiness
  }
];

const achievements = [
  {
    title: "Creative Presentation",
    detail: "Prepared neat, thoughtful visual work for academic and personal learning.",
    icon: Trophy
  },
  {
    title: "Consistent Learner",
    detail: "Maintains curiosity, discipline, and steady improvement across subjects.",
    icon: Award
  },
  {
    title: "Music Enthusiast",
    detail: "Develops confidence, focus, and expression through singing and music.",
    icon: Mic2
  }
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: "easeOut" }
} as const;

function SectionHeader({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <motion.div {...fadeUp} className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-sky">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold text-navy dark:text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-ink/70 dark:text-white/68">
        {description}
      </p>
    </motion.div>
  );
}

function IconBubble({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="grid h-11 w-11 place-items-center rounded-lg bg-sky/12 text-sky ring-1 ring-sky/18 dark:bg-white/8 dark:ring-white/12">
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
  );
}

function MediaFrame({
  src,
  alt,
  icon: Icon,
  className = ""
}: {
  src: string;
  alt: string;
  icon: LucideIcon;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-gradient-to-br from-sky/22 via-white to-lavender/28 ring-1 ring-white/70 dark:from-sky/16 dark:via-white/8 dark:to-lavender/12 dark:ring-white/12 ${className}`}
    >
      {!failed && (
        <img
          src={src}
          alt={alt}
          className={`h-full w-full object-cover transition duration-700 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
      {(!loaded || failed) && (
        <div className="absolute inset-0 grid place-items-center">
          <div className="flex flex-col items-center gap-3 text-center text-navy/72 dark:text-white/75">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-white/70 text-sky shadow-glow dark:bg-white/12">
              <Icon className="h-8 w-8" aria-hidden="true" />
            </span>
            <span className="max-w-44 text-sm font-semibold">{alt}</span>
          </div>
        </div>
      )}
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent [animation:shimmer_4s_infinite]" />
    </div>
  );
}

function VideoFrame({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <div className="relative overflow-hidden rounded-lg bg-navy/92 ring-1 ring-white/70 dark:ring-white/12">
      {!failed && (
        <video
          key={src}
          src={src}
          className="aspect-video w-full bg-navy object-cover"
          controls
          playsInline
          onError={() => setFailed(true)}
        />
      )}
      {failed && (
        <div className="grid aspect-video place-items-center p-6 text-center text-white">
          <div className="flex flex-col items-center gap-3">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-white/12 text-sky">
              <Video className="h-8 w-8" aria-hidden="true" />
            </span>
            <span className="max-w-56 text-sm font-semibold">
              Intro video will show here when the static file is available
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function SkillCard({
  skill,
  index
}: {
  skill: { name: string; value: number; icon: LucideIcon };
  index: number;
}) {
  return (
    <motion.article
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay: index * 0.04 }}
      className="glass-panel rounded-lg p-5"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <IconBubble icon={skill.icon} />
          <h3 className="font-semibold text-navy dark:text-white">{skill.name}</h3>
        </div>
        <span className="text-sm font-bold text-sky">{skill.value}%</span>
      </div>
      <div
        className="h-2.5 overflow-hidden rounded-full bg-navy/8 dark:bg-white/10"
        aria-label={`${skill.name} skill level ${skill.value} percent`}
      >
        <motion.span
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="block h-full rounded-full bg-gradient-to-r from-sky to-lavender"
        />
      </div>
    </motion.article>
  );
}

export default function PortfolioPage() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("anwesha-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(saved ? saved === "dark" : prefersDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("anwesha-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 650);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const year = useMemo(() => new Date().getFullYear(), []);

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="min-h-screen overflow-hidden bg-premium-light text-ink dark:bg-premium-dark dark:text-white"
    >
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/55 bg-white/72 backdrop-blur-2xl dark:border-white/10 dark:bg-navy/62">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8"
          aria-label="Primary navigation"
        >
          <a href="#home" className="flex items-center gap-3" aria-label="Go to home">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-sky to-lavender text-sm font-black text-white shadow-glow">
              AG
            </span>
            <span className="hidden text-sm font-bold text-navy dark:text-white sm:block">
              Anwesha Ghosh
            </span>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-navy/8 bg-white/60 p-1 dark:border-white/10 dark:bg-white/8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-ink/72 transition hover:bg-sky/12 hover:text-navy dark:text-white/72 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDark((value) => !value)}
              className="grid h-11 w-11 place-items-center rounded-full border border-navy/10 bg-white/70 text-navy shadow-sm transition hover:-translate-y-0.5 hover:shadow-glow dark:border-white/10 dark:bg-white/8 dark:text-white"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="grid h-11 w-11 place-items-center rounded-full border border-navy/10 bg-white/70 text-navy shadow-sm dark:border-white/10 dark:bg-white/8 dark:text-white lg:hidden"
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="border-t border-navy/8 bg-white/92 px-5 py-4 backdrop-blur-2xl dark:border-white/10 dark:bg-navy/94 lg:hidden"
            >
              <div className="mx-auto grid max-w-7xl gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-4 py-3 text-sm font-semibold text-navy transition hover:bg-sky/12 dark:text-white dark:hover:bg-white/10"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <section id="home" className="relative min-h-screen overflow-hidden pt-28">
        <div className="pointer-events-none absolute inset-0">
          <motion.span
            animate={{ y: [0, -22, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[7%] top-32 h-24 w-24 rounded-full bg-sky/20 blur-sm"
          />
          <motion.span
            animate={{ y: [0, 28, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[9%] top-40 h-28 w-28 rounded-lg bg-lavender/22 blur-sm"
          />
          <motion.span
            animate={{ y: [0, -18, 0], x: [0, 12, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-24 left-[18%] h-16 w-16 rounded-full border border-sky/30"
          />
        </div>

        <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-14 px-5 pb-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky/20 bg-white/70 px-4 py-2 text-sm font-semibold text-navy shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/8 dark:text-white">
              <Sparkles className="h-4 w-4 text-sky" aria-hidden="true" />
              Premium student portfolio
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-tight text-navy dark:text-white sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-5 text-xl font-semibold text-sky sm:text-2xl">
              {profile.title}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-ink/72 dark:text-white/70 sm:text-lg">
              {profile.intro}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-4 text-sm font-bold text-white shadow-premium transition hover:-translate-y-1 hover:bg-sky dark:bg-sky dark:text-navy"
              >
                View Portfolio <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/12 bg-white/70 px-7 py-4 text-sm font-bold text-navy shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-glow dark:border-white/12 dark:bg-white/8 dark:text-white"
              >
                Contact Me <Send className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {[
                ["Creative", "Mindset"],
                ["Music", "Passion"],
                ["Digital", "Skills"]
              ].map(([top, bottom]) => (
                <div key={top} className="glass-panel rounded-lg p-4 text-center">
                  <p className="text-sm font-black text-navy dark:text-white">{top}</p>
                  <p className="mt-1 text-xs font-semibold text-ink/58 dark:text-white/55">
                    {bottom}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
            className="relative z-10 mx-auto w-full max-w-md"
          >
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-sky/22 via-white/20 to-lavender/22 blur-2xl" />
            <div className="glass-panel relative rounded-lg p-4">
              <MediaFrame
                src={mediaSources.profile}
                alt="Professional profile image"
                icon={Sparkles}
                className="aspect-[4/5]"
              />
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-navy/8 pt-4 dark:border-white/10">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky">
                    Focus
                  </p>
                  <p className="mt-2 text-sm font-bold text-navy dark:text-white">
                    Learning with purpose
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky">
                    Style
                  </p>
                  <p className="mt-2 text-sm font-bold text-navy dark:text-white">
                    Creative and clear
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="section-pad">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="About Me"
            title="A thoughtful learner with a creative voice"
            description="I believe learning becomes stronger when curiosity, discipline, creativity, and kindness work together."
          />
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div {...fadeUp} className="glass-panel rounded-lg p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-navy dark:text-white">
                My Journey
              </h3>
              <p className="mt-5 leading-8 text-ink/72 dark:text-white/70">
                I am a student who enjoys learning through creativity, discipline,
                and exploration. Music helps me express emotion, reading expands my
                thoughts, and digital tools help me present ideas in a polished way.
              </p>
              <p className="mt-4 leading-8 text-ink/72 dark:text-white/70">
                My goal is to keep improving academically and personally while
                building confidence in communication, leadership, design thinking,
                and technology.
              </p>
            </motion.div>
            <div className="grid gap-4 sm:grid-cols-2">
              {strengths.map((strength, index) => (
                <motion.div
                  key={strength}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: index * 0.05 }}
                  className="glass-panel rounded-lg p-6"
                >
                  <CheckCircle2 className="h-7 w-7 text-sky" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-bold text-navy dark:text-white">
                    {strength}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-ink/65 dark:text-white/62">
                    A dependable quality that supports better learning, teamwork,
                    and presentation.
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="section-pad bg-white/48 dark:bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Education"
            title="Academic path and future direction"
            description="Each academic step has helped me become more confident, focused, expressive, and ready for future opportunities."
          />
          <div className="relative mx-auto max-w-4xl">
            <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-sky via-lavender to-transparent sm:block" />
            <div className="grid gap-5">
              {education.map((item, index) => (
                <motion.article
                  key={item.title}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: index * 0.08 }}
                  className="glass-panel relative rounded-lg p-6 sm:ml-14 sm:p-7"
                >
                  <span className="absolute -left-[3.15rem] top-7 hidden h-10 w-10 place-items-center rounded-full bg-sky text-white shadow-glow sm:grid">
                    {index + 1}
                  </span>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <IconBubble icon={item.icon} />
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky">
                        {item.subtitle}
                      </p>
                      <h3 className="mt-2 text-xl font-bold text-navy dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-3 leading-7 text-ink/68 dark:text-white/65">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section-pad">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Skills"
            title="Balanced digital and interpersonal strengths"
            description="My strengths combine practical digital tools with communication, teamwork, creativity, and steady problem solving."
          />
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="mb-5 flex items-center gap-3 text-xl font-bold text-navy dark:text-white">
                <Laptop className="h-6 w-6 text-sky" aria-hidden="true" />
                Technical Skills
              </h3>
              <div className="grid gap-4">
                {technicalSkills.map((skill, index) => (
                  <SkillCard key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-5 flex items-center gap-3 text-xl font-bold text-navy dark:text-white">
                <HeartHandshake className="h-6 w-6 text-sky" aria-hidden="true" />
                Soft Skills
              </h3>
              <div className="grid gap-4">
                {softSkills.map((skill, index) => (
                  <SkillCard key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white/48 dark:bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Interests"
            title="Creative interests that shape personality"
            description="Music, reading, design, and technology help me stay inspired, expressive, and open to new ideas."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {interests.map((interest, index) => (
              <motion.article
                key={interest.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: index * 0.04 }}
                whileHover={{ y: -8 }}
                className="group glass-panel rounded-lg p-6 transition"
              >
                <div className="flex items-center justify-between gap-4">
                  <IconBubble icon={interest.icon} />
                  <ArrowRight className="h-5 w-5 text-navy/30 transition group-hover:translate-x-1 group-hover:text-sky dark:text-white/35" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-navy dark:text-white">
                  {interest.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-ink/65 dark:text-white/62">
                  {interest.note}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section-pad">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Projects"
            title="Polished work samples and portfolio pieces"
            description="These projects reflect my interest in creative presentation, visual design, and clear digital communication."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: index * 0.08 }}
                className="glass-panel overflow-hidden rounded-lg"
              >
                <MediaFrame
                  src={mediaSources[project.mediaSlot] || project.image}
                  alt={project.title}
                  icon={project.icon}
                  className="aspect-[16/10] rounded-none"
                />
                <div className="p-6 sm:p-7">
                  <h3 className="text-2xl font-bold text-navy dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-4 leading-7 text-ink/68 dark:text-white/65">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-sky/12 px-3 py-1.5 text-xs font-bold text-navy ring-1 ring-sky/15 dark:bg-white/8 dark:text-white dark:ring-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-sky transition hover:gap-3"
                  >
                    View Details <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white/48 dark:bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Video"
            title="Intro video"
            description="A short video can add voice, expression, and personality to the portfolio."
          />
          <motion.div {...fadeUp} className="mx-auto max-w-4xl">
            <VideoFrame src={mediaSources.introVideo} />
          </motion.div>
        </div>
      </section>

      <section className="section-pad bg-white/48 dark:bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Achievements"
            title="Highlights worth celebrating"
            description="Small achievements matter because they show consistency, courage, preparation, and a willingness to keep improving."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {achievements.map((achievement, index) => (
              <motion.article
                key={achievement.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: index * 0.06 }}
                className="glass-panel rounded-lg p-6"
              >
                <IconBubble icon={achievement.icon} />
                <h3 className="mt-6 text-xl font-bold text-navy dark:text-white">
                  {achievement.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-ink/65 dark:text-white/62">
                  {achievement.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-lg bg-navy p-8 text-white shadow-premium sm:p-10 lg:p-12"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.34),transparent_34%),radial-gradient(circle_at_20%_80%,rgba(196,181,253,0.22),transparent_28%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky">
                  Career Objective
                </p>
                <h2 className="mt-4 text-3xl font-black sm:text-4xl">
                  Growing with clarity, confidence, and creativity
                </h2>
              </div>
              <p className="text-lg leading-9 text-white/78">{profile.objective}</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="section-pad bg-white/48 dark:bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Contact"
            title="Let's connect professionally"
            description="I am open to guidance, learning opportunities, academic conversations, and creative collaboration."
          />
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div {...fadeUp} className="glass-panel rounded-lg p-6 sm:p-8">
              <div className="grid gap-1 divide-y divide-navy/8 dark:divide-white/10">
                {[
                  { label: profile.email, icon: Mail, href: `mailto:${profile.email}` },
                  { label: profile.phone, icon: Phone, href: `tel:${profile.phone}` },
                  { label: profile.location, icon: MapPin, href: "#" }
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 py-4 text-sm font-semibold text-navy transition hover:text-sky dark:text-white"
                  >
                    <IconBubble icon={item.icon} />
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-3">
                {[
                  { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/" },
                  { label: "Instagram", icon: Instagram, href: "https://www.instagram.com/" },
                  { label: "Facebook", icon: Facebook, href: "https://www.facebook.com/" }
                ].map((social) => {
                  const SocialIcon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white transition hover:-translate-y-1 hover:bg-sky dark:bg-white/10"
                      aria-label={social.label}
                    >
                      <SocialIcon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </motion.div>

            <motion.form
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.08 }}
              onSubmit={submitContact}
              className="glass-panel rounded-lg p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-navy dark:text-white">
                  Name
                  <input
                    required
                    name="name"
                    className="rounded-lg border border-navy/10 bg-white/76 px-4 py-3 font-medium outline-none transition focus:border-sky focus:ring-4 focus:ring-sky/15 dark:border-white/10 dark:bg-white/8"
                    placeholder="Your name"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold text-navy dark:text-white">
                  Email
                  <input
                    required
                    type="email"
                    name="email"
                    className="rounded-lg border border-navy/10 bg-white/76 px-4 py-3 font-medium outline-none transition focus:border-sky focus:ring-4 focus:ring-sky/15 dark:border-white/10 dark:bg-white/8"
                    placeholder="your@email.com"
                  />
                </label>
              </div>
              <label className="mt-5 grid gap-2 text-sm font-bold text-navy dark:text-white">
                Message
                <textarea
                  required
                  name="message"
                  rows={5}
                  className="resize-none rounded-lg border border-navy/10 bg-white/76 px-4 py-3 font-medium outline-none transition focus:border-sky focus:ring-4 focus:ring-sky/15 dark:border-white/10 dark:bg-white/8"
                  placeholder="Write your message..."
                />
              </label>
              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-4 text-sm font-bold text-white shadow-premium transition hover:-translate-y-1 hover:bg-sky dark:bg-sky dark:text-navy sm:w-auto"
              >
                Send Message <Send className="h-4 w-4" />
              </button>
              {submitted && (
                <p className="mt-4 rounded-lg bg-sky/12 px-4 py-3 text-sm font-semibold text-navy dark:text-white">
                  Thank you for reaching out. I will reply as soon as possible.
                </p>
              )}
            </motion.form>
          </div>
        </div>
      </section>

      <footer className="border-t border-navy/8 bg-white/72 py-8 backdrop-blur-xl dark:border-white/10 dark:bg-navy/55">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <p className="text-sm font-semibold text-ink/68 dark:text-white/62">
            Copyright &copy; {year} Anwesha Ghosh. All rights reserved.
          </p>
          <p className="text-sm font-bold text-navy dark:text-white">
            Dream Big &bull; Learn Continuously &bull; Never Give Up
          </p>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-sky text-navy shadow-glow transition hover:-translate-y-1"
            aria-label="Scroll to top"
          >
            <ChevronUp className="h-6 w-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </motion.main>
  );
}
