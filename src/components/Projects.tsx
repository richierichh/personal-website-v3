import { useNavigate } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa';
import { useEffect, useRef, useState } from 'react';

type Project = {
  title: string;
  description: string;
  link: string;
  tags: string[];
  image: string;
  github?: string;
  video?: string;
};

const projects: Project[] = [
  {
    title: 'Melody Capture',
    description: 'Upload or record music and transcribe it into sheet music with automatic tempo detection',
    link: 'https://melody-capture.vercel.app/',
    tags: ['React', 'Audio Processing', 'Music'],
    image: '/Melody Capture.png',
  },
  {
    title: 'Google Flights Redesign',
    description: 'HCI redesign of Google Flights with AI chat, true-cost baggage insights, flight comparison, and group trip planning',
    link: 'https://hcigroupproject.vercel.app/',
    tags: ['UX Design', 'HCI', 'Product Design'],
    image: '/Google Flights Redesign.png',
  },
  {
    title: 'Glossa Learn',
    description: 'Mandarin learning platform with characters, pinyin, audio, and spaced review to build daily vocabulary recall',
    link: 'https://mandarin-language-learning-platform.vercel.app/',
    tags: ['React', 'EdTech', 'Language Learning'],
    image: '/Glossa Learn.png',
  },
  {
    title: 'Product Case Study: Workday',
    description: "A case study on how to improve Workday's job application platform and process to give users a better experience",
    link: '/project-workday',
    tags: ['UX Design', 'Product Research', 'User Research'],
    image: '/workday logo.png',
  },
];

const Projects = () => {
  const navigate = useNavigate();
  const [showVideo, setShowVideo] = useState(false);
  const [videoSrc, setVideoSrc] = useState('');
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    cardRefs.current.forEach((el, index) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.remove('opacity-0', 'translate-y-8');
            observer.disconnect();
          }
        },
        { threshold: 0.12 }
      );
      observer.observe(el);
      observers.push(observer);
      el.style.transitionDelay = `${index * 80}ms`;
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleProjectClick = (project: Project) => {
    if (project.video) {
      setVideoSrc(project.video);
      setShowVideo(true);
    } else if (project.link?.startsWith('/')) {
      navigate(project.link);
    } else if (project.link) {
      window.open(project.link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="projects" className="py-32 section-padding section-surface-alt dark:text-white">
      <div className="max-content-width relative">
        <div className="animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-20 leading-tight">Projects</h2>

          <div className="grid md:grid-cols-2 gap-10 md:gap-12">
            {projects.map((project, idx) => (
              <div
                key={project.title}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                role="button"
                tabIndex={0}
                onClick={() => handleProjectClick(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleProjectClick(project);
                  }
                }}
                className="group opacity-0 translate-y-8 transition-all duration-500 ease-out cursor-pointer rounded-xl border border-transparent bg-white/70 dark:bg-[#1c1c1c] p-5 md:p-6 hover:-translate-y-1 hover:border-gray-200 dark:hover:border-gray-700 hover:shadow-[0_12px_40px_-20px_rgba(0,0,0,0.35)]"
                aria-label={`View ${project.title}`}
              >
                {project.image && (
                  <div className="mb-5 overflow-hidden rounded-lg aspect-[16/10] bg-gray-100 dark:bg-gray-900">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                )}

                <h3 className="text-2xl font-semibold mb-3 dark:text-white">{project.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                {project.tags && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block bg-slate-100 text-slate-700 text-xs font-medium px-2.5 py-0.5 rounded-md dark:bg-slate-800 dark:text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-slate-900 dark:text-white group-hover:underline">
                    View Project
                  </span>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-gray-600 hover:text-gray-900 dark:text-zinc-300 dark:hover:text-white transition-colors"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <FaGithub className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="relative bg-white dark:bg-[#222] rounded-2xl shadow-lg p-4 max-w-full w-[90vw] md:w-[700px]">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 dark:hover:text-white text-2xl font-bold rounded-full bg-gray-200 dark:bg-gray-700 w-8 h-8 flex items-center justify-center"
              aria-label="Close video"
            >
              &times;
            </button>
            <video
              src={videoSrc}
              controls
              autoPlay
              className="rounded-xl w-full h-auto mt-2"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
