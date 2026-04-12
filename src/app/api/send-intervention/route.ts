import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

const RECIPIENT = "ag.ta19@hotmail.com";

interface InterventionData {
  nom: string;
  telephone: string;
  email?: string;
  adresse: string;
  typeVehicule: string;
  typeIntervention: string;
  marqueModele: string;
  annee?: string;
  immat: string;
  vin?: string;
  message?: string;
}

const vehicleLabels: Record<string, string> = {
  pl: "Poids Lourd (PL)",
  vu: "Véhicule Utilitaire (VU)",
  vl: "Véhicule Léger (VL)",
};

const interventionLabels: Record<string, string> = {
  mecanique: "Mécanique générale",
  freinage: "Système de freinage",
  pneumatique: "Pneumatiques",
  electricite: "Électricité / Électronique",
  entretien: "Entretien / Vidange",
  diagnostic: "Diagnostic",
  autre: "Autre",
};

function buildEmailHtml(data: InterventionData): string {
  const vehicleLabel = vehicleLabels[data.typeVehicule] || data.typeVehicule;
  const interventionLabel = interventionLabels[data.typeIntervention] || data.typeIntervention;

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0; padding:0; background-color:#f3f4f6; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f3f4f6; padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff; border-radius:16px; overflow:hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #1a2f7a 0%, #2d4a9e 100%); padding:32px 40px; text-align:center;">
              <h1 style="margin:0; color:#ffffff; font-size:22px; font-weight:700; letter-spacing:0.5px;">
                🔧 Nouvelle Demande d'Intervention
              </h1>
              <p style="margin:8px 0 0; color:rgba(255,255,255,0.75); font-size:14px;">
                AG TRUCK ACTIVE – Mécanique Mobile
              </p>
            </td>
          </tr>

          <!-- Client Info -->
          <tr>
            <td style="padding:32px 40px 0;">
              <h2 style="margin:0 0 16px; font-size:15px; color:#1a2f7a; text-transform:uppercase; letter-spacing:1px; border-bottom:2px solid #e5e7eb; padding-bottom:8px;">
                👤 Informations Client
              </h2>
              <table width="100%" cellpadding="0" cellspacing="0" style="font-size:14px; color:#374151;">
                <tr>
                  <td style="padding:8px 0; width:160px; font-weight:600; color:#6b7280;">Nom complet</td>
                  <td style="padding:8px 0;">${data.nom}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0; font-weight:600; color:#6b7280;">Téléphone</td>
                  <td style="padding:8px 0;">
                    <a href="tel:${data.telephone}" style="color:#1a2f7a; text-decoration:none; font-weight:600;">${data.telephone}</a>
                  </td>
                </tr>
                ${data.email ? `
                <tr>
                  <td style="padding:8px 0; font-weight:600; color:#6b7280;">Email</td>
                  <td style="padding:8px 0;">
                    <a href="mailto:${data.email}" style="color:#1a2f7a; text-decoration:none;">${data.email}</a>
                  </td>
                </tr>
                ` : ""}
                <tr>
                  <td style="padding:8px 0; font-weight:600; color:#6b7280;">Adresse d'intervention</td>
                  <td style="padding:8px 0;">${data.adresse}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Vehicle Info -->
          <tr>
            <td style="padding:28px 40px 0;">
              <h2 style="margin:0 0 16px; font-size:15px; color:#1a2f7a; text-transform:uppercase; letter-spacing:1px; border-bottom:2px solid #e5e7eb; padding-bottom:8px;">
                🚛 Véhicule & Intervention
              </h2>
              <table width="100%" cellpadding="0" cellspacing="0" style="font-size:14px; color:#374151;">
                <tr>
                  <td style="padding:8px 0; width:160px; font-weight:600; color:#6b7280;">Type de véhicule</td>
                  <td style="padding:8px 0;">
                    <span style="background:#eff6ff; color:#1a2f7a; padding:4px 12px; border-radius:6px; font-weight:600; font-size:13px;">${vehicleLabel}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 0; font-weight:600; color:#6b7280;">Type d'intervention</td>
                  <td style="padding:8px 0;">
                    <span style="background:#fef3c7; color:#92400e; padding:4px 12px; border-radius:6px; font-weight:600; font-size:13px;">${interventionLabel}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 0; font-weight:600; color:#6b7280;">Marque & Modèle</td>
                  <td style="padding:8px 0; font-weight:600;">${data.marqueModele}</td>
                </tr>
                ${data.annee ? `
                <tr>
                  <td style="padding:8px 0; font-weight:600; color:#6b7280;">Année</td>
                  <td style="padding:8px 0;">${data.annee}</td>
                </tr>
                ` : ""}
                <tr>
                  <td style="padding:8px 0; font-weight:600; color:#6b7280;">Immatriculation</td>
                  <td style="padding:8px 0; font-weight:700; font-size:15px; letter-spacing:1px;">${data.immat}</td>
                </tr>
                ${data.vin ? `
                <tr>
                  <td style="padding:8px 0; font-weight:600; color:#6b7280;">VIN</td>
                  <td style="padding:8px 0; font-family:monospace; font-size:13px;">${data.vin}</td>
                </tr>
                ` : ""}
              </table>
            </td>
          </tr>

          <!-- Message -->
          ${data.message ? `
          <tr>
            <td style="padding:28px 40px 0;">
              <h2 style="margin:0 0 16px; font-size:15px; color:#1a2f7a; text-transform:uppercase; letter-spacing:1px; border-bottom:2px solid #e5e7eb; padding-bottom:8px;">
                💬 Message
              </h2>
              <div style="background:#f9fafb; border:1px solid #e5e7eb; border-radius:12px; padding:16px 20px; font-size:14px; color:#374151; line-height:1.6; white-space:pre-wrap;">${data.message}</div>
            </td>
          </tr>
          ` : ""}

          <!-- Footer -->
          <tr>
            <td style="padding:32px 40px;">
              <div style="background:#f0f4ff; border-radius:12px; padding:16px 20px; text-align:center;">
                <p style="margin:0; font-size:13px; color:#6b7280;">
                  Ce message a été envoyé automatiquement depuis le formulaire de demande d'intervention du site 
                  <strong style="color:#1a2f7a;">AG TRUCK ACTIVE</strong>.
                </p>
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(request: NextRequest) {
  try {
    const data: InterventionData = await request.json();

    // Validation basique
    if (!data.nom || !data.telephone || !data.adresse || !data.typeVehicule || !data.typeIntervention || !data.marqueModele || !data.immat) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs obligatoires." },
        { status: 400 }
      );
    }

    const { error } = await resend.emails.send({
      from: "AG Truck Active <onboarding@resend.dev>",
      to: RECIPIENT,
      subject: `Nouvelle demande d'intervention – ${data.marqueModele} (${data.immat})`,
      html: buildEmailHtml(data),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Erreur lors de l'envoi de l'email." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json(
      { error: "Une erreur est survenue." },
      { status: 500 }
    );
  }
}
