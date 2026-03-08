import type { ContactLink } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Fragment } from 'react';

type ContactSectionProps = {
  titleLine1: string;
  titleLine2: string;
  email: string;
  links: ContactLink[];
};

export function ContactSection({ titleLine1, titleLine2, email, links }: ContactSectionProps) {
  return (
    <section className="contact-section" id="contact">
      <SectionHeading label="Kontak" centered />
      <h2 className="contact-big">
        {titleLine1}
        <span className="hollow">{titleLine2}</span>
      </h2>
      <a href={`mailto:${email}`} className="contact-email">
        <span aria-hidden>✉</span>
        {email}
      </a>
      <div className="contact-links">
        {links.map((link, index) => (
          <Fragment key={link.label}>
            <a href={link.href} className="contact-link">
              {link.label}
            </a>
            {index !== links.length - 1 && <span className="contact-separator">·</span>}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
