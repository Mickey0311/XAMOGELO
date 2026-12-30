"use client";

import { FormEvent, useEffect, useState } from "react";
import { contactServices } from "../lib/contact-services";

export default function ContactForm() {
  const [initialService, setInitialService] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const services = new URLSearchParams(window.location.search).getAll("service");
    if (services.length === 1 && contactServices.includes(services[0])) {
      setInitialService(services[0]);
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Une erreur est survenue.");
      setStatus("Merci, votre message a bien été envoyé. Notre équipe vous répondra rapidement.");
      form.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Impossible d’envoyer le message pour le moment.");
    } finally { setLoading(false); }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="field"><label htmlFor="name">Votre nom</label><input id="name" name="name" required placeholder="Nom et prénom" /></div>
        <div className="field"><label htmlFor="email">Votre email</label><input id="email" type="email" name="email" required placeholder="vous@entreprise.com" /></div>
      </div>
      <div className="form-row">
        <div className="field"><label htmlFor="phone">Téléphone</label><input id="phone" type="tel" name="phone" placeholder="Votre numéro" /></div>
        <div className="field"><label htmlFor="company">Entreprise / organisation</label><input id="company" name="company" placeholder="Nom de votre structure" /></div>
      </div>
      <div className="field">
        <label htmlFor="service">Pôle recherché</label>
        <select key={initialService} id="service" name="service" defaultValue={initialService} required>
          <option value="" disabled>Sélectionnez un pôle</option>
          {contactServices.map((service) => (
            <option key={service} value={service}>
              {service === "Accompagnement global" ? service : `Xamogelo ${service}`}
            </option>
          ))}
        </select>
      </div>
      <div className="field"><label htmlFor="message">Votre message</label><textarea id="message" name="message" required placeholder="Parlez-nous de votre projet..." /></div>
      <button className="button button-primary" type="submit" disabled={loading}>{loading ? "Envoi en cours..." : "Envoyer ma demande ↗"}</button>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}
