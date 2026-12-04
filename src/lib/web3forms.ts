/**
 * Envoi des formulaires via Web3Forms, directement depuis le navigateur.
 * La clé d'accès Web3Forms est publique par conception : elle est faite pour
 * figurer dans le code du site. Remplacez la valeur ci-dessous si vous changez de clé.
 */
export const WEB3FORMS_ACCESS_KEY = "050f2bfa-87c8-4bf6-8a04-a11f8e409b87";

export async function deliverCorporateForm(subject: string, fields: Record<string, string>) {
  if (!WEB3FORMS_ACCESS_KEY)
    return { ok: false, message: "Le formulaire est momentanément indisponible. Contactez-nous par téléphone ou WhatsApp." };
  const clean = Object.fromEntries(
    Object.entries(fields).filter(([k]) => !["access_key", "subject", "from_name", "redirect", "to", "botcheck"].includes(k)),
  );
  const body = new FormData();
  for (const [name, value] of Object.entries({ ...clean, access_key: WEB3FORMS_ACCESS_KEY, subject, from_name: "Site KONFORTECH BÉNIN" })) {
    body.append(name, value);
  }
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
    });
    const result: unknown = await res.json();
    if (res.ok && typeof result === "object" && result !== null && "success" in result && result.success === true)
      return { ok: true, message: "Merci. Votre demande a bien été envoyée à KONFORTECH BÉNIN." };
    return { ok: false, message: "L’envoi a échoué. Réessayez ou contactez-nous directement." };
  } catch {
    return { ok: false, message: "Connexion impossible. Réessayez ou contactez-nous par téléphone." };
  }
}
