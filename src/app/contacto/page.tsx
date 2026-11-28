import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { contactDetails, socialChannels } from "@/data/contacts";
import { contactPage, pageAvailability } from "@/data/pages";

export const metadata: Metadata = {
  title: "Contacto",
  description: contactPage.description,
};

export default function ContactPage() {
  if (!pageAvailability.contact) notFound();

  const hasDirectContacts =
    contactDetails.email || contactDetails.phone || contactDetails.address;

  return (
    <>
      <PageIntro {...contactPage} />
      <section className="section">
        <div className="container">
          <section aria-labelledby="social-title">
            <div className="section-row">
              <div className="section-heading">
                <p className="eyebrow">CANALES DIGITALES</p>
                <h2 id="social-title">{contactPage.socialTitle}</h2>
                <p className="section-heading__description">
                  {contactPage.socialDescription}
                </p>
              </div>
            </div>
            {socialChannels.length > 0 ? (
              <div className="contact-grid">
                {socialChannels.map((channel) => (
                  <a
                    className="contact-link"
                    href={channel.url}
                    key={channel.id}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>
                      <span className="contact-link__label">{channel.name}</span>
                      {channel.handle ? (
                        <span className="contact-link__handle">{channel.handle}</span>
                      ) : null}
                    </span>
                    <span className="contact-link__arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            ) : (
              <div className="contact-empty">
                <h2>Enlaces oficiales pendientes</h2>
                <p>
                  Aún no se han configurado perfiles de redes sociales. Añade
                  cada plataforma y su URL verificada en{" "}
                  <code>src/data/contacts.ts</code> para habilitar sus
                  redirecciones.
                </p>
              </div>
            )}
          </section>

          {hasDirectContacts ? (
            <section className="contact-details" aria-labelledby="direct-contact-title">
              <div className="section-heading">
                <p className="eyebrow">COMUNICACIÓN DIRECTA</p>
                <h2 id="direct-contact-title">Otros contactos</h2>
              </div>
              <div className="contact-grid">
                {contactDetails.email ? (
                  <a className="contact-link" href={`mailto:${contactDetails.email}`}>
                    <span className="contact-link__label">{contactDetails.email}</span>
                    <span className="contact-link__arrow" aria-hidden="true">↗</span>
                  </a>
                ) : null}
                {contactDetails.phone ? (
                  <a className="contact-link" href={`tel:${contactDetails.phone}`}>
                    <span className="contact-link__label">{contactDetails.phone}</span>
                    <span className="contact-link__arrow" aria-hidden="true">↗</span>
                  </a>
                ) : null}
                {contactDetails.address ? (
                  <div className="contact-link">
                    <span className="contact-link__label">{contactDetails.address}</span>
                  </div>
                ) : null}
              </div>
            </section>
          ) : null}
        </div>
      </section>
    </>
  );
}
