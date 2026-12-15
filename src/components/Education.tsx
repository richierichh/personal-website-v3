type School = {
  name: string;
  degree: string;
  meta: string;
  logo: string;
  panel: string;
  panelDark: string;
  logoClass: string;
};

const schools: School[] = [
  {
    name: 'Georgia Institute of Technology',
    degree:
      'Master of Science in Computer Science — Specialization in Artificial Intelligence and Human-Computer Interaction',
    meta: 'Expected graduation: December 2027 · GPA: 4.0',
    logo: '/georgia-tech-logo.png',
    panel: 'bg-[#003057]',
    panelDark: 'dark:bg-[#0a1f33]',
    logoClass: 'h-14 md:h-16 w-auto max-w-[260px] object-contain',
  },
  {
    name: 'Wilfrid Laurier University',
    degree:
      'Honours Bachelor of Science in Computer Science — Specialization in Big Data',
    meta: 'Graduated June 2025',
    logo: '/wilfrid-laurier-logo.png',
    panel: 'bg-[#f7f2f5]',
    panelDark: 'dark:bg-[#2a1520]',
    logoClass: 'h-12 md:h-14 w-auto max-w-[280px] object-contain dark:brightness-110',
  },
];

const Education = () => {
  return (
    <section id="education" className="py-32 section-padding section-surface dark:text-white section-divider">
      <div className="max-content-width">
        <div className="animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-20 leading-tight">
            Education
          </h2>

          <div className="grid md:grid-cols-2 gap-8 md:gap-10">
            {schools.map((school) => (
              <article
                key={school.name}
                className="group relative overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5 dark:ring-white/10 pointer-events-none z-10" />

                <div
                  className={`relative flex aspect-[16/9] items-center justify-center ${school.panel} ${school.panelDark} px-8`}
                >
                  <img
                    src={school.logo}
                    alt={`${school.name} logo`}
                    className={`${school.logoClass} transition-transform duration-500 group-hover:scale-[1.03]`}
                    loading="lazy"
                  />
                </div>

                <div className="space-y-3 pt-6 px-1">
                  <h3 className="text-xl md:text-2xl font-medium tracking-tight">{school.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">{school.degree}</p>
                  <p className="text-sm text-muted-foreground">{school.meta}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
