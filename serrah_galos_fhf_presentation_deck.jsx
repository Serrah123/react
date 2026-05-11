export default function PresentationDeck() {
  const slides = [
    {
      title: "Serrah Galos",
      subtitle:
        "Documentary Storytelling & Visual Communication for Health and Humanitarian Impact",
      dark: true,
    },
    {
      title: "Who We Are",
      content:
        "Serrah Galos is a Rwanda based creative direction and visual storytelling company specializing in documentary filmmaking, photography, and human centered narratives for development, health, and humanitarian organizations.",
    },
    {
      title: "Our Focus",
      bullets: [
        "Documentary videography and photography",
        "Human centered storytelling",
        "Health and humanitarian communication",
        "Community based visual narratives",
        "Impact documentaries and campaigns",
        "Creative direction and post production",
      ],
    },
    {
      title: "Why Storytelling Matters in Health Outreach",
      content:
        "Strong visual storytelling helps organizations communicate impact beyond statistics. It builds emotional connection, strengthens advocacy, supports donor engagement, and helps audiences understand the real human transformation behind medical interventions.",
      dark: true,
    },
    {
      title: "Relevant Experience",
      bullets: [
        "Medical outreach documentation",
        "Patient transformation stories",
        "Community health interventions",
        "Humanitarian and NGO communication",
        "Field production in rural communities",
        "Fast turnaround documentary delivery",
      ],
    },
    {
      title: "Selected Collaborators",
      bullets: [
        "Orbis International",
        "European Union",
        "Gavi, The Vaccine Alliance",
        "World Resources Institute",
        "RWAMREC",
        "Comic Relief",
      ],
      dark: true,
    },
    {
      title: "Approach to the Fred Hollows Foundation Assignment",
      content:
        "The approach centers on documenting authentic patient journeys with dignity, emotional depth, and cinematic quality. The story arc follows life before surgery, the outreach intervention, recovery, and the restoration of independence and quality of life.",
    },
    {
      title: "Story Continuum",
      bullets: [
        "Pre visit and story identification",
        "Home environment documentation",
        "Patient interviews and lived experiences",
        "Hospital and surgical journey coverage",
        "Post surgery transformation",
        "Community reintegration and restored daily life",
      ],
    },
    {
      title: "Production Workflow",
      bullets: [
        "4 days pre production and field assessment",
        "14 days field production",
        "Interviews with patients and medical personnel",
        "Professional audio and cinematic visuals",
        "Editing, subtitles, and sound design",
        "Delivery of documentary film and photography archive",
      ],
      dark: true,
    },
    {
      title: "Ethical Storytelling Commitment",
      bullets: [
        "Informed consent for all participants",
        "Respectful and dignified representation",
        "Safeguarding and confidentiality awareness",
        "Culturally sensitive storytelling",
        "Authentic and accurate narratives",
      ],
    },
    {
      title: "Technical Capacity",
      bullets: [
        "Cinema grade production workflow",
        "Professional documentary photography",
        "High quality audio capture",
        "Professional editing and color grading",
        "English and Kinyarwanda subtitle integration",
        "Secure delivery of raw and edited files",
      ],
      dark: true,
    },
    {
      title: "The Goal",
      subtitle:
        "To create a powerful visual narrative that reflects the human impact of restoring sight and demonstrates the value of the collaboration between The Fred Hollows Foundation and Rwanda Defence Forces.",
    },
    {
      title: "Portfolio & Contact",
      links: [
        {
          label: "Website",
          href: "https://serrahgalos.rw",
        },
        {
          label: "Behance Portfolio",
          href: "https://www.behance.net/serrahgalos",
        },
        {
          label: "Instagram",
          href: "https://www.instagram.com/serrahgalos/",
        },
      ],
      dark: true,
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen w-full">
      {slides.map((slide, index) => (
        <section
          key={index}
          className={`min-h-screen flex items-center justify-center px-8 py-20 border-b border-white/10 ${
            slide.dark
              ? "bg-neutral-950 text-white"
              : "bg-white text-black"
          }`}
        >
          <div className="max-w-5xl w-full">
            <div className="mb-8 text-sm uppercase tracking-[0.3em] opacity-60">
              Serrah Galos Presentation Deck
            </div>

            <div className="space-y-8">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                {slide.title}
              </h1>

              {slide.subtitle && (
                <p className="text-2xl leading-relaxed max-w-4xl opacity-90">
                  {slide.subtitle}
                </p>
              )}

              {slide.content && (
                <p className="text-2xl leading-relaxed max-w-4xl opacity-90">
                  {slide.content}
                </p>
              )}

              {slide.bullets && (
                <div className="grid md:grid-cols-2 gap-5 pt-4">
                  {slide.bullets.map((bullet, bulletIndex) => (
                    <div
                      key={bulletIndex}
                      className={`rounded-3xl p-6 border ${
                        slide.dark
                          ? "bg-white/5 border-white/10"
                          : "bg-neutral-100 border-neutral-200"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-3 h-3 rounded-full mt-3 ${
                            slide.dark ? "bg-white" : "bg-black"
                          }`}
                        ></div>

                        <p className="text-xl leading-relaxed">{bullet}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {slide.links && (
                <div className="flex flex-wrap gap-5 pt-6">
                  {slide.links.map((link, linkIndex) => (
                    <a
                      key={linkIndex}
                      href={link.href}
                      target="_blank"
                      className="px-8 py-4 rounded-2xl bg-white text-black text-lg font-medium hover:scale-105 transition-transform"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-20 text-sm opacity-50">
              Slide {index + 1} / {slides.length}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
