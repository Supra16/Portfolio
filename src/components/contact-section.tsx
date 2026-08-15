import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faFileArrowDown } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { contact } from "@/data/portfolio";

const links = [
  { label: "Email", href: `mailto:${contact.email}`, icon: faEnvelope },
  { label: "LinkedIn", href: contact.linkedIn, icon: faLinkedin },
  { label: "GitHub", href: contact.github, icon: faGithub },
  { label: "Résumé", href: contact.resume, icon: faFileArrowDown, download: true },
];

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-orange-300/30 bg-[#101923] px-6 py-14 text-center shadow-2xl sm:px-12">
        <p className="font-display text-sm font-bold uppercase tracking-[.24em] text-orange-300">Recruitment office</p>
        <h2 id="contact-title" className="mt-3 font-display text-5xl font-extrabold uppercase text-white sm:text-6xl">Let&apos;s build something that performs.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">I&apos;m always interested in ambitious engineering problems, thoughtful teams, and systems that have to work when it counts.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              download={link.download}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 font-semibold text-white transition hover:border-orange-300 hover:bg-orange-400 hover:text-[#101923] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300"
            >
              <FontAwesomeIcon icon={link.icon} className="h-4 w-4" aria-hidden="true" />
              {link.label}
            </a>
          ))}
        </div>
        <p className="mt-8 text-sm text-slate-400">{contact.location} · Available for software engineering opportunities</p>
      </div>
    </section>
  );
}
