import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageTitle } from "@/components/site-shell";
import { education, site } from "@/data/site";

export const Route = createFileRoute("/bio")({ component: Bio });

function Bio() {
  return (
    <SiteShell>
      <PageTitle kicker="THE MAN" title="BIOGRAPHY" />
      <div className="grid gap-8 md:grid-cols-[280px_1fr] items-start">
        <figure className="frame-gold mx-auto h-fit p-1.5">
          <img
            src={`${import.meta.env.BASE_URL}art/bio.png`}
            alt="Studio portrait of Muhammed Akheel"
            className="block w-full h-auto object-cover"
          />
        </figure>
        <article className="space-y-4 text-sm leading-relaxed">
          <p>
            Cybersecurity researcher from Calicut, working across penetration testing, vulnerability research,
            bug bounty hunting, SOC operations, and Security automation. Recognized by EC-Council, NASA,
            LG Electronics, Yahoo, and DeHaat for security research. Interested in building useful tools,
            exploring AI-assisted security, and occasionally overthinking things beyond their practical
            necessity. Self-certified philosopher, professionally curious, and an absurd being.
          </p>

          <dl className="mt-6 grid gap-3 border-t border-gold/30 pt-5 sm:grid-cols-2">
            <div>
              <dt className="font-display text-2xs tracking-[0.25em] text-gold">EDUCATION</dt>
              <dd>
                {education.degree}
                <br />
                {education.school}
                <br />
                {education.years}
              </dd>
            </div>
            <div>
              <dt className="font-display text-2xs tracking-[0.25em] text-gold">CERTIFICATION</dt>
              <dd>{education.cert}</dd>
            </div>
            <div>
              <dt className="font-display text-2xs tracking-[0.25em] text-gold">GITHUB</dt>
              <dd>
                <a href={site.github} target="_blank" rel="noreferrer">
                  {site.githubHandle}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-display text-2xs tracking-[0.25em] text-gold">GROUND NAME</dt>
              <dd>Overman.</dd>
            </div>
          </dl>
        </article>
      </div>
    </SiteShell>
  );
}
