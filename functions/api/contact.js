import { sendContact } from "../../lib/send-contact";

export function onRequestPost({ request, env }) {
  return sendContact(request, env);
}
