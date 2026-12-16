import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiArrowUpRight as ArrowUpRight, FiX as Close } from "react-icons/fi";
import { Eyebrow } from "../anim";

const EASE = [0.16, 1, 0.3, 1];
const MOBILE_APP_SHOWCASES = [
  {
    id: "sirajal-huda",
    name: "Sirajal-Huda",
    description:
      "A Quran recitation and Islamic lectures app, bringing reciters, surahs, and inspiring talks together in one listening experience.",
    features: ["Qur'an recitations", "Islamic lectures", "Mobile app"],
    demoUrl: "https://sirajal-huda-demo.example.com",
    videoSrc: "/videos/demo1.mp4",
    screenshots: [
      { src: "/images/screenshots/01.png", alt: "Sirajal-Huda home screen" },
      {
        src: "/images/screenshots/02.png",
        alt: "Sirajal-Huda reciter profile",
      },
      {
        src: "/images/screenshots/03.png",
        alt: "Sirajal-Huda playback settings",
      },
      {
        src: "/images/screenshots/04.png",
        alt: "Sirajal-Huda Quran recitation",
      },
      { src: "/images/screenshots/05.png", alt: "Sirajal-Huda sign-up screen" },
    ],
  },
  {
    id: "astra",
    name: "Astra Driver & Rider App",
    description:
      "A ride-hailing app experience for riders and drivers, with trip updates, ride history, driver tools, and navigation.",
    features: ["Rider experience", "Driver tools", "Trip navigation"],
    demoUrl: "https://astra-demo.example.com",
    videoSrc: "/videos/astra-demo.mp4",
    screenshots: [
      {
        src: "/images/astra/01.png",
        alt: "Astra trip status and pickup verification",
      },
      { src: "/images/astra/02.png", alt: "Astra ride history" },
      { src: "/images/astra/03.png", alt: "Astra driver dashboard" },
      { src: "/images/astra/04.png", alt: "Astra turn-by-turn navigation" },
      // { src: "/images/astra/05.png", alt: "Astra app review screen" },
    ],
  },
];

const PROJECTS = [
  {
    name: "Flospay",
    year: "2025 — Present",
    category: "Fintech",
    stack: "Secure payments",
    description:
      "A fintech platform for digital payments, group savings, peer-to-peer transfers, and secure payouts.",
    href: "https://main.d14hf5ketllsoq.amplifyapp.com/",
    img: "project-img-1",
    letter: "F",
  },

  {
    name: "IGW App",
    year: "2025 — 2026",
    category: "EdTech",
    stack: "Compliance tooling",
    description:
      "A glossary and localization platform that helps iGaming writers create compliant content.",
    href: "https://app.igamingwritenow.com/",
    img: "project-img-5",
    letter: "I",
  },

  {
    name: "Dev-Market",
    year: "2026 — Present",
    category: "Talent marketplace",
    stack: "Talent dashboard · In development",
    description:
      "Connect with pre-vetted developers, designers, and product managers. Build your portfolio or find the right talent for your next project. The talent dashboard is available now, with more features in development.",
    href: "https://devmarket101.netlify.app/",
    img: "project-img-9",
    letter: "D",
  },

  {
    name: "WhatsAppOS",
    year: "2026 — Present",
    category: "Commerce",
    stack: "WhatsApp commerce · Paystack",
    description:
      "A mobile-first sales platform that helps WhatsApp and Instagram vendors manage orders, invoices, payments, and customer follow-ups.",
    href: "https://whatscommerce.netlify.app/",
    img: "project-img-10",
    letter: "W",
  },

  {
    name: "Mahjeq",
    year: "2025 — 2026",
    category: "Food tech",
    stack: "Paystack · 35% lift",
    description:
      "An online restaurant ordering platform with payments, order tracking, and operational tools.",
    href: "https://mahjeq.netlify.app/",
    img: "project-img-6",
    letter: "M",
  },
  // {
  //   name: "Pharmmar",
  //   year: "2025 — Present",
  //   category: "Marketplace",
  //   stack: "Buyer workflows",
  //   description:
  //     "A pharmaceutical marketplace that streamlines product discovery and purchasing for buyers.",
  //   href: "https://pharmmar-customers.on.helicarrier.xyz/",
  //   img: "project-img-2",
  //   letter: "P",
  // },
  {
    name: "LASBCA",
    year: "2026 — Present",
    category: "Civic tech",
    stack: "Field workflows",
    description:
      "A civic-tech platform built to support LASBCA field operations and workflows.",
    href: "https://lasbca-ms.netlify.app/",
    img: "project-img-3",
    letter: "L",
  },

  {
    name: "Wedding RSVP Platform",
    year: "2026",
    category: "Events",
    stack: "Guest management",
    description:
      "A wedding RSVP experience for inviting guests and keeping attendance details organized.",
    href: "https://ola-dotun-2026.netlify.app/",
    img: "project-img-4",
    letter: "W",
  },

  // {
  //   name: "Pharmmar Waitlist",
  //   year: "2025",
  //   category: "SaaS",
  //   stack: "Lead generation",
  //   description:
  //     "A product landing page and waitlist to introduce Pharmmar and collect early-access sign-ups.",
  //   href: "https://pharmmar.com/",
  //   img: "project-img-7",
  //   letter: "P",
  // },
  {
    name: "Midestic RN Library",
    year: "2026 — Present",
    category: "Open source",
    stack: "React Native · NativeWind",
    description:
      "A React Native component library with a CLI to add editable, NativeWind-ready UI to your app.",
    href: "https://midestic-rn-library.netlify.app/",
    img: "project-img-8",
    letter: "M",
  },
];

function MobileAppShowcase({ app }) {
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);
  const [isAvailabilityOpen, setIsAvailabilityOpen] = useState(false);
  const screenshotDialog = useRef(null);
  const availabilityDialog = useRef(null);

  useEffect(() => {
    if (
      selectedScreenshot &&
      screenshotDialog.current &&
      !screenshotDialog.current.open
    ) {
      screenshotDialog.current.showModal();
    }
  }, [selectedScreenshot]);

  useEffect(() => {
    if (
      isAvailabilityOpen &&
      availabilityDialog.current &&
      !availabilityDialog.current.open
    ) {
      availabilityDialog.current.showModal();
    }
  }, [isAvailabilityOpen]);

  return (
    <motion.article
      className="mb-[clamp(40px,7vw,100px)] overflow-hidden rounded-3xl border border-white/10 bg-[#151515]"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <div className="grid items-center gap-10 px-[clamp(24px,5vw,72px)] py-[clamp(32px,5vw,72px)] lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="max-w-[600px]">
          <Eyebrow className="mb-6 text-rust" lineClass="bg-rust">
            Featured Mobile App
          </Eyebrow>
          <h3 className="mb-5 text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-off-white">
            {app.name}
          </h3>
          <p className="max-w-[500px] text-[clamp(0.95rem,1.3vw,1.125rem)] leading-[1.8] text-[#aaa]">
            {app.description}
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {app.features.map((feature) => (
              <span
                key={feature}
                className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.06em] text-[#bbb]"
              >
                {feature}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIsAvailabilityOpen(true)}
            className="group mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-off-white px-6 text-xs font-semibold tracking-[0.1em] text-black uppercase transition-colors hover:bg-white"
          >
            Try it live
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </div>

        <div className="flex justify-center">
          <div className="relative aspect-[9/19] h-[min(72vh,620px)] w-auto max-w-[78vw] rounded-[2.8rem] border border-[#777] bg-[#080808] p-[7px] shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
            <div className="h-full overflow-hidden rounded-[2.3rem] bg-black">
              <video
                className="h-full w-full object-contain"
                controls
                playsInline
                preload="metadata"
                aria-label={`${app.name} video preview`}
              >
                <source src={app.videoSrc} type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-[clamp(24px,5vw,72px)] py-7">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="eyebrow text-[#aaa]">App screens</p>
          <p className="font-mono text-[0.625rem] tracking-[0.08em] text-[#666] uppercase">
            Select to view
          </p>
        </div>
        <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-2">
          {app.screenshots.map((screenshot) => (
            <button
              key={screenshot.src}
              type="button"
              onClick={() => setSelectedScreenshot(screenshot)}
              aria-label={`View ${screenshot.alt}`}
              className="group w-[clamp(92px,13vw,150px)] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#222] transition-transform hover:-translate-y-1 hover:border-white/40"
            >
              <img
                src={screenshot.src}
                alt=""
                loading="lazy"
                className="aspect-[9/16] w-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={screenshotDialog}
        aria-label={`${app.name} screen preview`}
        onClose={() => setSelectedScreenshot(null)}
        className="fixed inset-0 m-auto max-h-[92dvh] max-w-[min(92vw,900px)] border-0 bg-[#151515] p-3 text-off-white shadow-2xl backdrop:bg-black/80 sm:p-5"
      >
        {selectedScreenshot && (
          <div className="flex max-h-[88dvh] flex-col items-center gap-3">
            <div className="flex w-full items-center justify-between gap-4">
              <p className="text-sm">{selectedScreenshot.alt}</p>
              <button
                type="button"
                aria-label="Close screenshot preview"
                onClick={() => screenshotDialog.current?.close()}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors hover:bg-white/10"
              >
                <Close size={20} />
              </button>
            </div>
            <img
              src={selectedScreenshot.src}
              alt={selectedScreenshot.alt}
              className="max-h-[calc(88dvh-56px)] max-w-full object-contain"
            />
          </div>
        )}
      </dialog>

      {isAvailabilityOpen && (
        <dialog
          ref={availabilityDialog}
          aria-labelledby={`${app.id}-availability-title`}
          onClose={() => setIsAvailabilityOpen(false)}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              availabilityDialog.current?.close();
            }
          }}
          className="fixed inset-0 m-0 flex h-dvh w-screen max-h-none max-w-none items-center justify-center border-0 bg-transparent p-4 text-off-white backdrop:bg-black/75"
        >
          <div className="relative w-full max-w-[480px] rounded-2xl border border-white/10 bg-[#171717] p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              aria-label="Close availability message"
              onClick={() => availabilityDialog.current?.close()}
              className="absolute top-3 right-3 grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-white/10"
            >
              <Close size={20} />
            </button>
            <Eyebrow className="mb-6 pr-10 text-rust" lineClass="bg-rust">
              Coming Soon
            </Eyebrow>
            <h2
              id={`${app.id}-availability-title`}
              className="mb-4 pr-8 text-2xl font-semibold text-off-white"
            >
              {app.name}
            </h2>
            <p className="leading-relaxed text-[#aaa]">
              This app is currently under review on the Google Play Store and
              Apple App Store. Please check back soon.
            </p>
            <button
              type="button"
              onClick={() => availabilityDialog.current?.close()}
              className="mt-7 min-h-11 rounded-full border border-white/20 px-5 text-xs font-semibold tracking-[0.1em] text-off-white uppercase transition-colors hover:bg-white/10"
            >
              Got it
            </button>
          </div>
        </dialog>
      )}
    </motion.article>
  );
}

MobileAppShowcase.propTypes = {
  app: PropTypes.shape({
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    features: PropTypes.arrayOf(PropTypes.string).isRequired,
    id: PropTypes.string.isRequired,
    videoSrc: PropTypes.string.isRequired,
    screenshots: PropTypes.arrayOf(
      PropTypes.shape({
        src: PropTypes.string.isRequired,
        alt: PropTypes.string.isRequired,
      }),
    ).isRequired,
  }).isRequired,
};

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 150, damping: 20 });
  const springY = useSpring(my, { stiffness: 150, damping: 20 });
  const imgX = useTransform(springX, [-0.5, 0.5], [-20, 20]);
  const imgY = useTransform(springY, [-0.5, 0.5], [-20, 20]);

  const onMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 2 * 0.5);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 2 * 0.5);
  };

  const onMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block ${index % 2 === 1 ? "lg:mt-[clamp(40px,6vw,100px)]" : ""}`}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, delay: (index % 4) * 0.15, ease: EASE }}
    >
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="relative aspect-[3/2] overflow-hidden rounded-2xl"
      >
        <motion.div
          className="absolute inset-0 z-[3] bg-black"
          initial={{ scaleX: 1 }}
          whileInView={{ scaleX: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.3 + (index % 4) * 0.15,
            ease: EASE,
          }}
          style={{ transformOrigin: "right" }}
        />
        <motion.div
          className={`project-img ${project.img} absolute -inset-[5%] h-[110%] w-[110%]`}
          style={{ x: imgX, y: imgY }}
        >
          <div className="absolute inset-0 grid place-items-center">
            <span className="select-none text-[clamp(5rem,14vw,11rem)] leading-none font-black text-white/10 uppercase">
              {project.letter}
            </span>
          </div>
        </motion.div>
        <div className="absolute inset-0 z-[2] flex items-end justify-between bg-black/0 p-[clamp(16px,2vw,28px)] transition-colors duration-500 group-hover:bg-black/30">
          <span className="translate-y-4 text-[0.75rem] font-semibold tracking-[0.15em] text-off-white uppercase opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View Project
          </span>
          <span className="translate-y-4 text-lg text-off-white opacity-0 transition-all delay-75 duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            →
          </span>
        </div>
      </div>

      <div className="pt-[clamp(12px,1.5vw,20px)]">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-baseline gap-[clamp(8px,1vw,14px)]">
            <span className="font-mono text-[0.625rem] tabular-nums text-rust">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-[clamp(1.25rem,2.2vw,2rem)] font-extrabold text-off-white transition-colors duration-300 group-hover:text-rust-light">
              {project.name}
            </h3>
          </div>
          <span className="max-sm:hidden font-mono text-[0.6875rem] tracking-[0.08em] text-[#555] uppercase">
            {project.year}
          </span>
        </div>
        <div className="mt-2.5 ml-[calc(clamp(8px,1vw,14px)+1.1em)] flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-mono text-[0.75rem] tracking-[0.08em] text-[#555] uppercase">
            {project.category}
          </span>
          <span className="h-1 w-1 rounded-full bg-rust" />
          <span className="font-mono text-[0.75rem] text-[#555]">
            {project.stack}
          </span>
        </div>
        <p className="mt-3 ml-[calc(clamp(8px,1vw,14px)+1.1em)] max-w-[560px] text-[0.875rem] leading-[1.7] text-[#999]">
          {project.description}
        </p>
      </div>
    </motion.a>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    name: PropTypes.string.isRequired,
    year: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    stack: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
    img: PropTypes.string.isRequired,
    letter: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-black px-[clamp(24px,5vw,80px)] pb-[clamp(30px,4vw,120px)]"
    >
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          className="mb-[clamp(2rem,5vw,4rem)] flex items-end justify-between"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Eyebrow className="text-rust" lineClass="bg-rust">
            Recent Projects
          </Eyebrow>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 border-b border-[#333] pb-1 text-right text-[0.6875rem] font-semibold tracking-[0.1em] text-off-white uppercase transition-colors duration-300 hover:border-rust hover:text-rust-light sm:text-[0.75rem] sm:tracking-[0.15em]"
          >
            Have a project in mind?
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">
              →
            </span>
          </a>
        </motion.div>

        {MOBILE_APP_SHOWCASES.map((app) => (
          <MobileAppShowcase key={app.id} app={app} />
        ))}

        <div className="grid grid-cols-2 gap-x-[clamp(16px,2.5vw,32px)] gap-y-[clamp(32px,5vw,64px)] max-lg:grid-cols-1">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
