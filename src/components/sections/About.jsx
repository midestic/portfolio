import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowUpRight as ArrowUpRight,
  FiDownload as Download,
  FiX as Close,
} from "react-icons/fi";
import { Eyebrow, WordReveal } from "../anim";

const EASE = [0.16, 1, 0.3, 1];
const CV_PATH = "/cv/Badmus-Usman.pdf";

export default function About() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const previewDialog = useRef(null);

  useEffect(() => {
    if (isPreviewOpen && previewDialog.current && !previewDialog.current.open) {
      previewDialog.current.showModal();
    }
  }, [isPreviewOpen]);

  return (
    <section
      id="about"
      className="bg-page px-[clamp(24px,5vw,80px)] py-[clamp(60px,8vw,120px)]"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 items-start gap-x-[clamp(40px,6vw,120px)] max-lg:flex max-lg:flex-col max-lg:gap-8">
        <Eyebrow className="lg:col-start-1 lg:row-start-1 text-rust">
          About Me
        </Eyebrow>

        <div className="relative h-170 w-full overflow-hidden max-lg:aspect-square max-lg:h-auto max-lg:rounded-2xl lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <motion.div
            className="absolute inset-0 z-10 bg-page"
            initial={{ x: "0%" }}
            whileInView={{ x: "101%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
          />
          <motion.div
            className="absolute inset-0 bg-[#0f0f0f]"
            initial={{ scale: 1.4 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.2, ease: EASE }}
          >
            <img
              src="/images/me.jpeg"
              alt="Badmus Usman"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </motion.div>
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <div className="mb-4 text-[clamp(1.375rem,2.5vw,2.125rem)] leading-[1.35] font-semibold tracking-[-0.02em] text-black md:mb-8">
            <WordReveal
              text="I'm Badmus Usman, a full-stack engineer with half a decade of experience building production SaaS and fintech products."
              stagger={0.035}
            />
          </div>
          <motion.p
            className="mb-4 max-w-[440px] text-[0.9375rem] leading-[1.8] font-normal text-gray-dark md:mb-10"
            initial={{ opacity: 0, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            I create secure payment systems, high-converting experiences, and
            scalable dashboards that improve trust, engagement, and revenue.
          </motion.p>
          <motion.div
            className="flex flex-col gap-3"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <a
              href="#experience"
              className="group inline-flex w-fit items-center gap-3"
            >
              <span className="link-label">My experience</span>
              <ArrowUpRight
                size={18}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <div className="h-3" />
            <button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              className="group inline-flex w-fit items-center gap-3"
            >
              <span className="link-label">Preview CV</span>
              <ArrowUpRight
                size={18}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
            <a
              href={CV_PATH}
              download="Badmus-Usman.pdf"
              className="group inline-flex w-fit items-center gap-3"
            >
              <span className="link-label">Download resume</span>
              <Download
                size={17}
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </a>
          </motion.div>
        </div>
      </div>
      {isPreviewOpen && (
        <dialog
          ref={previewDialog}
          aria-labelledby="cv-preview-title"
          onClose={() => setIsPreviewOpen(false)}
          className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none border-0 bg-transparent p-0 text-off-white backdrop:bg-black/75"
        >
          <div
            className="flex h-full w-full items-center justify-center p-2 sm:p-6"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                previewDialog.current?.close();
              }
            }}
          >
            <div className="flex h-[min(92dvh,900px)] w-full max-w-[1100px] flex-col overflow-hidden bg-[#171717] shadow-2xl">
              <div className="flex min-h-16 items-center justify-between gap-4 border-b border-white/10 px-4 sm:px-6">
                <h2
                  id="cv-preview-title"
                  className="text-sm font-semibold tracking-[0.12em] uppercase"
                >
                  CV Preview
                </h2>
                <div className="flex items-center gap-4">
                  <a
                    href={CV_PATH}
                    download="Badmus-Usman.pdf"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors hover:text-white/70"
                  >
                    Download
                    <Download size={15} />
                  </a>
                  <button
                    type="button"
                    aria-label="Close CV preview"
                    onClick={() => previewDialog.current?.close()}
                    className="grid h-10 w-10 place-items-center transition-colors hover:bg-white/10"
                  >
                    <Close size={20} />
                  </button>
                </div>
              </div>
              <iframe
                src={`${CV_PATH}#toolbar=1&navpanes=0`}
                title="Badmus Usman CV"
                className="min-h-0 flex-1 bg-white"
              />
            </div>
          </div>
        </dialog>
      )}
    </section>
  );
}
