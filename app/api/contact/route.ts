import { sendContact } from "../../../lib/send-contact";

export function POST(request: Request) {
  return sendContact(request, process.env);
}
