import { Resend } from 'resend';

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return { apiKey: connectionSettings.settings.api_key, fromEmail: connectionSettings.settings.from_email };
}

export async function getResendClient() {
  const { apiKey, fromEmail } = await getCredentials();
  return {
    client: new Resend(apiKey),
    fromEmail
  };
}

export async function sendContactNotification(data: {
  name: string;
  email: string;
  service: string;
  message: string;
}) {
  try {
    const { client, fromEmail } = await getResendClient();
    
    const serviceLabels: Record<string, string> = {
      'website': 'New Website Build',
      'azure': 'Azure Cloud Engineering',
      'microsoft': 'Microsoft Account Management',
      'other': 'Other Inquiry'
    };

    const result = await client.emails.send({
      from: fromEmail,
      to: fromEmail,
      replyTo: data.email,
      subject: `New Contact Form Submission: ${serviceLabels[data.service] || data.service}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0f172a; border-bottom: 2px solid #0ea5e9; padding-bottom: 10px;">New Contact Form Submission</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 10px 0; font-weight: bold; color: #64748b; width: 120px;">Name:</td>
              <td style="padding: 10px 0; color: #0f172a;">${data.name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: bold; color: #64748b;">Email:</td>
              <td style="padding: 10px 0; color: #0f172a;"><a href="mailto:${data.email}" style="color: #0ea5e9;">${data.email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: bold; color: #64748b;">Service:</td>
              <td style="padding: 10px 0; color: #0f172a;">${serviceLabels[data.service] || data.service}</td>
            </tr>
          </table>
          
          <div style="margin-top: 20px;">
            <p style="font-weight: bold; color: #64748b; margin-bottom: 10px;">Message:</p>
            <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; color: #0f172a; white-space: pre-wrap;">${data.message}</div>
          </div>
          
          <hr style="margin-top: 30px; border: none; border-top: 1px solid #e2e8f0;">
          <p style="color: #94a3b8; font-size: 12px; margin-top: 15px;">
            This email was sent from your portfolio contact form at ${new Date().toLocaleString()}.
          </p>
        </div>
      `,
    });

    console.log('Email sent successfully:', result);
    return { success: true, result };
  } catch (error) {
    console.error('Failed to send email notification:', error);
    return { success: false, error };
  }
}
