const Education = () => {
  return (
    <section id="education" className="py-32 section-padding section-surface dark:text-white section-divider">
      <div className="max-content-width">
        <div className="animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-20 leading-tight">
            Education
          </h2>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            <div className="space-y-3 pb-2 border-b border-transparent md:border-none">
              <div className="text-lg font-medium">Georgia Institute of Technology</div>
              <div className="text-muted-foreground leading-relaxed">
                Master of Science in Computer Science — Specialization in Artificial Intelligence and Human-Computer Interaction
              </div>
              <div className="text-sm text-muted-foreground">Expected graduation: December 2027 · GPA: 4.0</div>
            </div>

            <div className="space-y-3">
              <div className="text-lg font-medium">Wilfrid Laurier University</div>
              <div className="text-muted-foreground leading-relaxed">
                Honours Bachelor of Science in Computer Science — Specialization in Big Data
              </div>
              <div className="text-sm text-muted-foreground">Graduated June 2025</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
