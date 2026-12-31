interface Enquiry {
  name?: string;
  company?: string;
  phone?: string;
  email?: string;
  country?: string;
  service?: string;
  message?: string;
}

interface WorkerEnv {
  EMAIL: {
    send(message: {
      to: string;
      from: string;
      replyTo?: string;
      subject: string;
      text: string;
      html: string;
    }): Promise<{ messageId: string }>;
  };
  ASSETS: { fetch(request: Request): Promise<Response> };
  ENQUIRY_TO: string;
  ENQUIRY_FROM: string;
}

const jsonHeaders = {
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname !== "/api/enquiry") {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: jsonHeaders,
      });
    }

    let enquiry: Enquiry;
    try {
      enquiry = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid request" }), {
        status: 400,
        headers: jsonHeaders,
      });
    }

    const name = enquiry.name?.trim();
    const phone = enquiry.phone?.trim();
    const service = enquiry.service?.trim();
    const message = enquiry.message?.trim();

    if (!name || !phone || !service || !message) {
      return new Response(JSON.stringify({ error: "Please complete all required fields." }), {
        status: 400,
        headers: jsonHeaders,
      });
    }

    const company = enquiry.company?.trim() || "-";
    const email = enquiry.email?.trim() || "-";
    const country = enquiry.country?.trim() || "-";
    const subject = `Website enquiry - ${service}`;
    const text = [
      `Name: ${name}`,
      `Company: ${company}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Country: ${country}`,
      `Service: ${service}`,
      "",
      "Message:",
      message,
    ].join("\n");
    const html = `
      <h2>Website enquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Company:</strong> ${escapeHtml(company)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Country:</strong> ${escapeHtml(country)}</p>
      <p><strong>Service:</strong> ${escapeHtml(service)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(message).replaceAll("\n", "<br>")}</p>
    `;

    try {
      await env.EMAIL.send({
        to: env.ENQUIRY_TO || "sp.solutions1929@gmail.com",
        from: env.ENQUIRY_FROM,
        replyTo: email !== "-" ? email : undefined,
        subject,
        text,
        html,
      });

      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: jsonHeaders,
      });
    } catch (error) {
      const detail = error instanceof Error ? error.message : "Email delivery failed";
      return new Response(JSON.stringify({ error: detail }), {
        status: 502,
        headers: jsonHeaders,
      });
    }
  },
};
