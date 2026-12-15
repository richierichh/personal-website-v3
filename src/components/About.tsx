import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-32 section-padding section-surface-alt section-divider">
      <div className="max-content-width relative">
        <div className="animate-fade-in">
          <div className="max-w-4xl">
            <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-12 leading-tight">
              About Me
            </h2>

            <div className="space-y-8 text-lg md:text-xl leading-relaxed text-muted-foreground">
              <p>
                Hi! I&apos;m Richard, a Master&apos;s student in Computer Science at Georgia Tech specializing in Artificial Intelligence and Human-Computer Interaction. I&apos;m seeking 2027 internship roles and new grad roles in product management or software engineering.
              </p>
              <p>
                I am currently a Program Manager Intern at Tesla, where I built a vehicle analytics dashboard now used by 300+ daily users, analyze Americas service center performance, and define requirements for Robotaxi service scheduling. Previously, I was a Product Manager Intern at Simplii Financial, driving requirements and roadmapping for a $200M banking project, authoring PRDs and user stories, and synthesizing customer research to guide product decisions. Before that, I worked as a Software Engineer Intern at Dayforce, where I migrated test automation suites and improved coverage across the scheduling platform.
              </p>
              <p>
                I am a dedicated and adaptable individual with a passion for building products that are both meaningful and user-friendly. I am always looking for new challenges and opportunities to grow. Let&apos;s connect!
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-12">
              {[
                'Python', 'Java', 'JavaScript', 'React', 'C#', 'SQL', 'Node.js',
                'Selenium', 'Figma', 'Jira', 'Confluence', 'Asana', 'User Roadmapping', 'Agile Scrum',
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-700 text-sm font-medium bg-white/50 dark:bg-white/5"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
