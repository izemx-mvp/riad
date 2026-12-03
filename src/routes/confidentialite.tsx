import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/LegalPage";
import { siteConfig, siteName } from "@/config/site";
import { useI18n } from "@/i18n/i18n";
import { seo } from "@/lib/site";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({
    meta: seo({
      title: "Politique de confidentialité",
      description: `Comment le ${siteName} traite vos données : aucun formulaire n'enregistre d'information sur nos serveurs, échanges par WhatsApp ou e-mail uniquement.`,
    }),
  }),
  component: Privacy,
});

function Privacy() {
  const { t, lang } = useI18n();
  const fr = lang === "fr";
  return (
    <LegalPage
      eyebrow={t({ fr: "Informations", en: "Information" })}
      title={t({ fr: "Confidentialité", en: "Privacy policy" })}
    >
      <section>
        <h2>{fr ? "En bref" : "In short"}</h2>
        <p>
          {fr
            ? "Ce site ne collecte ni n'enregistre aucune donnée personnelle. Les formulaires (réservation, lettre d'information) sont vérifiés dans votre navigateur puis affichent un message de confirmation : rien n'est transmis à un serveur."
            : "This website does not collect or store any personal data. Forms (booking, newsletter) are checked in your browser and then display a confirmation message: nothing is sent to a server."}
        </p>
      </section>
      <section>
        <h2>{fr ? "WhatsApp et e-mail" : "WhatsApp and email"}</h2>
        <p>
          {fr
            ? "Si vous choisissez « Continuer sur WhatsApp » ou de nous écrire par e-mail, vos informations sont transmises via ces services, selon leurs propres politiques de confidentialité. Nous les utilisons uniquement pour répondre à votre demande et organiser votre séjour."
            : "If you choose “Continue on WhatsApp” or email us, your information is sent through those services, under their own privacy policies. We only use it to answer your request and arrange your stay."}
        </p>
      </section>
      <section>
        <h2>{fr ? "Stockage local" : "Local storage"}</h2>
        <p>
          {fr
            ? "Votre choix de langue (français ou anglais) est conservé dans le stockage local de votre navigateur. Il ne s'agit pas d'un cookie de suivi et il ne quitte pas votre appareil."
            : "Your language choice (French or English) is kept in your browser's local storage. It is not a tracking cookie and never leaves your device."}
        </p>
      </section>
      <section>
        <h2>{fr ? "Services tiers" : "Third-party services"}</h2>
        <ul>
          <li>
            {fr
              ? "Google Maps (carte intégrée sur la page Réserver)"
              : "Google Maps (embedded map on the Book page)"}
          </li>
          <li>{fr ? "Google Fonts (polices de caractères)" : "Google Fonts (typefaces)"}</li>
          <li>
            WhatsApp (
            {fr
              ? "uniquement si vous cliquez sur un lien WhatsApp"
              : "only if you click a WhatsApp link"}
            )
          </li>
        </ul>
      </section>
      <section>
        <h2>{fr ? "Vos droits" : "Your rights"}</h2>
        <p>
          {fr
            ? "Conformément à la loi marocaine 09-08 et, le cas échéant, au RGPD, vous pouvez demander l'accès, la rectification ou la suppression des informations que vous nous avez communiquées par WhatsApp ou e-mail en écrivant à "
            : "Under Moroccan law 09-08 and, where applicable, the GDPR, you may request access to, correction or deletion of the information you have sent us by WhatsApp or email by writing to "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
