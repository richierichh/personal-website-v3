import React, { useEffect, useRef, useState } from 'react';

type ExperienceItem = {
  title: string;
  company: string;
  location: string;
  period: string;
  website: string;
  logo: string;
  logoClass?: string;
  responsibilities: string[];
};

const experiences: ExperienceItem[] = [
  {
    title: 'Program Manager Intern',
    company: 'Tesla',
    location: 'Palo Alto, CA',
    period: 'Sep 2026 – Present',
    website: 'https://www.tesla.com',
    logo: '/logos/tesla-logo.svg',
    logoClass: 'dark:invert',
    responsibilities: [
      'Built a vehicle analytics dashboard and drove it to production in Stream, reaching 300+ daily unique users',
    ],
  },
  {
    title: 'Product Manager Intern',
    company: 'Simplii Financial — CIBC',
    location: 'Toronto, ON',
    period: 'Jan 2026 – Aug 2026',
    website: 'https://www.simplii.com',
    logo: '/logos/simplii.png',
    responsibilities: [
      'Drove product requirements and roadmapping with Engineering, UX, Business, and Legal for a $200M banking project',
    ],
  },
  {
    title: 'Machine Learning Researcher',
    company: 'Wilfrid Laurier University',
    location: 'Waterloo, ON',
    period: 'Jan 2025 – Apr 2025',
    website: 'https://www.wlu.ca/',
    logo: '/logos/laurier.png',
    responsibilities: [
      'Built geospatial ML models for EV charging sites, cutting infrastructure costs by 22% and boosting grid accessibility by 35%',
    ],
  },
  {
    title: 'Software Engineer Intern',
    company: 'Dayforce',
    location: 'Toronto, ON',
    period: 'Jan 2024 – Aug 2024',
    website: 'https://www.dayforce.com/',
    logo: '/logos/dayforce-logo.svg',
    responsibilities: [
      'Resolved backend bugs impacting 7M+ users and increased automation coverage by 15%',
    ],
  },
  {
    title: 'Software Engineer Intern',
    company: 'CIBC Capital Markets',
    location: 'Toronto, ON',
    period: 'Sep 2023 – Dec 2023',
    website: 'https://cibccm.com/',
    logo: '/logos/cibc-logo.svg',
    responsibilities: [
      'Built an NLP chatbot for SQL automation and optimized workflows across 10,000+ bond securities',
    ],
  },
  {
    title: 'Software Engineer Intern',
    company: 'Civiconnect',
    location: 'Remote',
    period: 'Jan 2023 – Apr 2023',
    website: 'https://www.civiconnect.ca/',
    logo: '/logos/civiconnect.png',
    responsibilities: [
      'Led development of two React/Strapi websites, improving engagement by 50%',
    ],
  },
  {
    title: 'Software Engineer Intern',
    company: 'Ministry of Public and Business Service Delivery',
    location: 'Toronto, ON',
    period: 'Jan 2023 – Apr 2023',
    website: 'https://www.ontario.ca/page/ministry-public-and-business-service-delivery-and-procurement',
    logo: '/logos/ontario.png',
    responsibilities: [
      'Built ETL pipelines for 1M+ records across 7 databases, reducing refresh time by 93%',
    ],
  },
  {
    title: 'Analyst Intern',
    company: 'Markel',
    location: 'Toronto, ON',
    period: 'May 2022 – Sep 2022',
    website: 'https://www.markel.ca/',
    logo: '/logos/markel.png',
    responsibilities: [
      'Managed 450+ financial accounts and templates, accelerating underwriting efficiency by 20%',
    ],
  },
];

const INITIAL_VISIBLE = 4;

const Experience = () => {
  const [showAll, setShowAll] = useState(false);
  const rowRefs = useRef<(HTMLElement | null)[]>([]);
  const visible = showAll ? experiences : experiences.slice(0, INITIAL_VISIBLE);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    rowRefs.current.forEach((el) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.remove('opacity-0', 'translate-y-4');
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [showAll]);

  return (
    <section id="experience" className="py-24 md:py-32 section-padding section-surface dark:text-white section-divider">
      <div className="max-content-width">
        <div className="animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-12 md:mb-16 leading-tight">
            Experience
          </h2>

          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {visible.map((exp, index) => (
              <article
                key={`${exp.company}-${exp.period}`}
                ref={(el) => {
                  rowRefs.current[index] = el;
                }}
                className="group opacity-0 translate-y-4 transition-all duration-500 ease-out py-5 md:py-6"
                style={{ transitionDelay: `${Math.min(index, 6) * 60}ms` }}
              >
                <div className="flex gap-4 md:gap-5">
                  <a
                    href={exp.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 md:h-14 md:w-14 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white p-2 shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 dark:border-gray-700 dark:bg-zinc-900"
                    aria-label={`${exp.company} website`}
                  >
                    <img
                      src={exp.logo}
                      alt=""
                      className={`max-h-full max-w-full object-contain ${exp.logoClass ?? ''}`}
                      loading="lazy"
                    />
                  </a>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <h3 className="text-lg md:text-xl font-medium tracking-tight">{exp.title}</h3>
                      <span className="shrink-0 text-sm text-muted-foreground">{exp.period}</span>
                    </div>

                    <p className="mt-0.5 text-sm md:text-base text-muted-foreground">
                      <a
                        href={exp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-foreground/90 underline-offset-2 hover:underline dark:text-zinc-100"
                      >
                        {exp.company}
                      </a>
                      <span className="mx-1.5 text-gray-300 dark:text-gray-600">·</span>
                      <span>{exp.location}</span>
                    </p>

                    <ul className="mt-2.5 space-y-1.5">
                      {exp.responsibilities.map((responsibility) => (
                        <li
                          key={responsibility}
                          className="flex items-start gap-2.5 text-sm md:text-[0.95rem] leading-relaxed text-muted-foreground dark:text-zinc-200"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/70 dark:bg-zinc-300" />
                          {responsibility}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {experiences.length > INITIAL_VISIBLE && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium transition-colors hover:border-gray-500 dark:border-gray-600 dark:hover:border-gray-400"
              >
                {showAll
                  ? 'Show less'
                  : `Show earlier experience (${experiences.length - INITIAL_VISIBLE})`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;
