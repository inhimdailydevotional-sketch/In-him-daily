import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const SITE_URL = "https://inhimdaily.org";

function buildEmailHtml(firstName: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your Free 7-Day Sample | In Him Daily</title>
</head>
<body style="margin:0;padding:0;background:#FAF6EE;font-family:'Georgia',serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#FAF6EE;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.06);">

          <!-- Header -->
          <tr>
            <td style="background:#0F5C5C;padding:40px 48px;text-align:center;">
              <img src="${SITE_URL}/416828.png" alt="In Him Daily" width="80" style="margin-bottom:16px;" />
              <h1 style="color:#ffffff;font-size:26px;margin:0 0 8px;font-weight:700;">In Him Daily</h1>
              <p style="color:#8ABFBF;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;margin:0;">Every Generation. One Jesus.</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:48px;">
              <p style="color:#0F5C5C;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.15em;margin:0 0 16px;">Your free sample is here!</p>
              <h2 style="color:#1a1a1a;font-size:28px;margin:0 0 20px;line-height:1.3;">Hi ${firstName}, your 7-day devotional sample is ready</h2>
              <p style="color:#555555;font-size:16px;line-height:1.7;margin:0 0 28px;">
                We're so glad you're here. Your free 7-day sample includes <strong>all three generational versions</strong> — one for adults, one for teenagers, and one for children — so your whole family can encounter Jesus together from the very same scripture, every day.
              </p>

              <!-- Download buttons -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;">
                <tr>
                  <td style="padding-bottom:12px;">
                    <a href="${SITE_URL}/documents/InHimDaily_Series1_FreeSample_ADULT.docx"
                       style="display:block;background:#0F5C5C;color:#ffffff;text-decoration:none;padding:16px 24px;border-radius:12px;font-size:15px;font-weight:600;text-align:center;">
                      📖 Download — Adult Version
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom:12px;">
                    <a href="${SITE_URL}/documents/InHimDaily_Series1_FreeSample_TEEN.docx"
                       style="display:block;background:#2A7A7A;color:#ffffff;text-decoration:none;padding:16px 24px;border-radius:12px;font-size:15px;font-weight:600;text-align:center;">
                      📖 Download — Teen Version
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>
                    <a href="${SITE_URL}/documents/InHimDaily_Series1_FreeSample_KIDS.docx"
                       style="display:block;background:#D4A65A;color:#073535;text-decoration:none;padding:16px 24px;border-radius:12px;font-size:15px;font-weight:600;text-align:center;">
                      📖 Download — Kids Version
                    </a>
                  </td>
                </tr>
              </table>

              <p style="color:#555555;font-size:15px;line-height:1.7;margin:0 0 28px;">
                Once you've experienced your 7 days together, we'd love to walk with your family through our full series — <em>I AM: 120 Names of Jesus</em>, and <em>Full of Grace and Truth: 120 Gospel Encounters</em>.
              </p>

              <a href="${SITE_URL}/devotionals"
                 style="display:inline-block;background:#0F5C5C;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:12px;font-size:14px;font-weight:600;margin-bottom:32px;">
                Explore the Full Devotionals →
              </a>

              <!-- Scripture -->
              <table width="100%" cellpadding="0" cellspacing="0" style="border-left:3px solid #D4A65A;margin-bottom:32px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <p style="color:#444444;font-size:16px;font-style:italic;margin:0 0 8px;line-height:1.6;">
                      "Your word is a lamp to my feet and a light to my path."
                    </p>
                    <p style="color:#D4A65A;font-size:13px;font-weight:600;margin:0;">— Psalm 119:105</p>
                  </td>
                </tr>
              </table>

              <p style="color:#555555;font-size:15px;line-height:1.7;margin:0;">
                With joy,<br />
                <strong style="color:#0F5C5C;">The In Him Daily Team</strong><br />
                <a href="mailto:hello@inhimdaily.com" style="color:#0F5C5C;">hello@inhimdaily.com</a>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#FAF6EE;padding:24px 48px;border-top:1px solid #F5EDD8;text-align:center;">
              <p style="color:#aaaaaa;font-size:12px;margin:0 0 8px;">
                You're receiving this because you signed up at inhimdaily.org
              </p>
              <p style="color:#aaaaaa;font-size:12px;margin:0;">
                © 2025 In Him Daily. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { firstName, email } = await req.json();

    if (!firstName || !email) {
      return new Response(
        JSON.stringify({ error: "firstName and email are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Initialize Supabase with service role to bypass RLS for insert + update
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Upsert subscriber (handle duplicate signups gracefully)
    const { error: dbError } = await supabase
      .from("subscribers")
      .upsert({ first_name: firstName, email, source: "website" }, { onConflict: "email" });

    if (dbError) {
      console.error("DB error:", dbError);
      // Don't fail the user — still try to send the email
    }

    // Send email via Resend
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      // No email API key — still acknowledge the signup but skip email
      console.warn("RESEND_API_KEY not set — subscriber saved but email not sent");
      return new Response(
        JSON.stringify({ success: true, emailSent: false, message: "Subscriber saved. Email sending not configured." }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const emailPayload = {
      from: "In Him Daily <hello@inhimdaily.org>",
      to: [email],
      subject: `${firstName}, your free 7-day devotional sample is here!`,
      html: buildEmailHtml(firstName),
    };

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailPayload),
    });

    if (!resendRes.ok) {
      const resendErr = await resendRes.text();
      console.error("Resend error:", resendErr);
      return new Response(
        JSON.stringify({ success: true, emailSent: false, message: "Subscriber saved. Email delivery failed." }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Mark sample as sent
    await supabase
      .from("subscribers")
      .update({ sample_sent: true })
      .eq("email", email);

    return new Response(
      JSON.stringify({ success: true, emailSent: true }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (err) {
    console.error("Unexpected error:", err);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
