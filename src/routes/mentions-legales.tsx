import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/LegalPage";
import { siteConfig, siteName } from "@/config/site";
import { useI18n } from "@/i18n/i18n";
import { seo } from "@/lib/site";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: seo({
      title: "Mentions légales",
      description: `Mentions légales du site ${siteName}, maison d'hôtes à Fès el-Bali, Maroc : éditeur, hébergement, propriété intellectuelle.`,
    }),
  }),
  component: LegalNotice,
});

function LegalNotice() {
  const { t, lang } = useI18n();
  const fr = lang === "fr";
  return (
    <LegalPage
      eyebrow={t({ fr: "Informations", en: "Information" })}
      title={t({ fr: "Mentions légales", en: "Legal notice" })}
    >
      <section>
        <h2>{fr ? "Éditeur du site" : "Website publisher"}</h2>
        <p>
          {siteName} — {fr ? "maison d'hôtes" : "guesthouse"}
          <br />
          {siteConfig.address[lang]}
          <br />
          {fr ? "Téléphone" : "Phone"} :{" "}
          <a href={`tel:${siteConfig.phoneE164}`}>{siteConfig.phoneDisplay}</a>
          <br />
          E-mail : <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </p>
      </section>
      <section>
        <h2>{fr ? "Hébergement" : "Hosting"}</h2>
        <p>
          {fr
            ? "Le site est hébergé par Lovable (lovable.dev) sur une infrastructure cloud. Aucune donnée saisie dans les formulaires n'est stockée sur nos serveurs."
            : "The website is hosted by Lovable (lovable.dev) on cloud infrastructure. No data entered in the forms is stored on our servers."}
        </p>
      </section>
      <section>
        <h2>{fr ? "Propriété intellectuelle" : "Intellectual property"}</h2>
        <p>
          {fr
            ? `L'ensemble des contenus de ce site (textes, photographies, logo, emblème, éléments graphiques) est la propriété du ${siteName} ou utilisé avec autorisation. Toute reproduction, même partielle, sans accord écrit préalable est interdite.`
            : `All content on this website (text, photographs, logo, emblem, graphic elements) is the property of ${siteName} or used with permission. Any reproduction, even partial, without prior written consent is prohibited.`}
        </p>
      </section>
      <section>
        <h2>{fr ? "Tarifs et réservations" : "Rates and bookings"}</h2>
        <p>
          {fr
            ? "Les tarifs affichés sont des prix « à partir de », par nuit, petit-déjeuner inclus. Ils sont donnés à titre indicatif et varient selon la saison. Une demande envoyée via le site ne constitue pas une réservation : celle-ci n'est ferme qu'après confirmation écrite de notre équipe."
            : "Displayed rates are “from” prices per night, breakfast included. They are indicative and vary with the season. A request sent through the website is not a booking: it is only confirmed after written confirmation from our team."}
        </p>
      </section>
      <section>
        <h2>{fr ? "Liens externes" : "External links"}</h2>
        <p>
          {fr
            ? "Le site contient des liens vers des services tiers (WhatsApp, Google Maps, réseaux sociaux, notre maison sœur). Nous ne sommes pas responsables de leur contenu ni de leurs pratiques."
            : "The website contains links to third-party services (WhatsApp, Google Maps, social networks, our sister house). We are not responsible for their content or practices."}
        </p>
      </section>
    </LegalPage>
  );
}
