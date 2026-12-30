import nodemailer from "nodemailer";
import { contactServices } from "./contact-services";

export async function sendContact(request: Request, settings: Record<string, string | undefined>) {
  const body = await request.json().catch(() => null);
  const name = String(body?.name || "").trim();
  const email = String(body?.email || "").trim();
  const phone = String(body?.phone || "").trim();
  const company = String(body?.company || "").trim();
  const service = String(body?.service || "").trim();
  const message = String(body?.message || "").trim();
  if (!name || !email || !message || !contactServices.includes(service) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ message: "Merci de remplir correctement les champs du formulaire." }, { status: 400 });
  }
  if (!settings.SMTP_HOST || !settings.SMTP_USER || !settings.SMTP_PASSWORD) {
    return Response.json({ message: "Le formulaire est prêt. La messagerie doit encore être configurée côté serveur." }, { status: 503 });
  }
  const transporter = nodemailer.createTransport({
    host: settings.SMTP_HOST,
    port: Number(settings.SMTP_PORT || 587),
    secure: settings.SMTP_SECURE === "true",
    auth: { user: settings.SMTP_USER, pass: settings.SMTP_PASSWORD }
  });
  try {
    await transporter.sendMail({
      from: settings.SMTP_USER,
      to: settings.CONTACT_TO || "contact@xamogelo.ma",
      replyTo: email,
      subject: `Demande ${service} — ${name}`,
      text: `Nom : ${name}\nEmail : ${email}\nTéléphone : ${phone || "Non renseigné"}\nEntreprise : ${company || "Non renseignée"}\nPôle : ${service}\n\nMessage :\n${message}`,
    });
    return Response.json({ message: "Message envoyé" });
  } catch {
    return Response.json({ message: "Impossible d’envoyer le message pour le moment." }, { status: 502 });
  }
}
