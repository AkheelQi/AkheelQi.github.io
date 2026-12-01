import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageTitle } from "@/components/site-shell";
import { companies } from "@/data/site";

export const Route = createFileRoute("/activity")({ component: Activity });

function Activity() {
  return (
    <SiteShell>
      <PageTitle kicker="RESPONSIBLE DISCLOSURE" title="COMPANIES I HAVE HACKED!" />
      <p className="mx-auto mb-10 max-w-2xl text-center text-sm text-muted">
        Ethical security research, bug bounty hunting, and responsible disclosure — always within scope.
      </p>

      <section
        className="company-wall mx-auto max-w-5xl"
        aria-label="Companies where Akheel reported security findings"
      >
        {companies.map((company) => (
          <article key={company.name} className="company-card">
            <div className="company-logo" aria-hidden>
              <img src={`${import.meta.env.BASE_URL}${company.logo}`} alt="" />
            </div>
            <p className="company-name">{company.name}</p>
            <span className="company-status">ETHICAL DISCLOSURE</span>
          </article>
        ))}
      </section>
    </SiteShell>
  );
}
