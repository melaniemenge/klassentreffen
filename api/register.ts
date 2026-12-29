declare const process: { env: Record<string, string | undefined> };

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = req.body ?? {};
    const name = String(body.name ?? '').trim();
    const surname = String(body.surname ?? '').trim();
    const email = String(body.email ?? '').trim().toLowerCase();
    const consent = body.consent === true;
    const schoolClass = String(body.schoolClass ?? '').trim();
    const mealPreference = String(body.mealPreference ?? '').trim();
    const intolerances = String(body.intolerances ?? '').trim() || 'Keine angegeben';

    if (!name || !surname || !email || !schoolClass || !mealPreference || !consent) {
      return res.status(400).json({ error: 'Bitte alle Pflichtfelder ausfüllen.' });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Bitte eine gültige E-Mail-Adresse eingeben.' });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY is missing');
      return res.status(500).json({ error: 'Der E-Mail-Dienst ist derzeit nicht verfügbar.' });
    }

    const sender = 'Klassentreffen 2027 <klassentreffen2027@proton.me>';
    const recipient = 'klassentreffen2027@proton.me';

    const participantEmail = {
      from: sender,
      to: [email],
      reply_to: recipient,
      subject: 'Zahlungsinformationen für das Klassentreffen 2027',
      html: `
        <div style="font-family:Arial,sans-serif;color:#222;max-width:600px">
          <h1>Hallo ${escapeHtml(name)} ${escapeHtml(surname)}</h1>
          <p>Wir freuen uns, dass du beim Klassentreffen 2027 dabei bist! 🥳</p>
          <p>Deine Teilnahme kostet 50 CHF – damit sind der Apero und die Raumkosten gedeckt.</p>
          <p>Um dich definitiv anzumelden, zahle diesen Betrag bis zum 30. April 2027 an unsere Buchhalterin, Lea Bührer. 💸</p>
          <p><strong>Wichtig:</strong> Deine Anmeldung ist erst definitiv bestätigt, sobald deine Zahlung eingegangen ist.</p>
          <h2>Zahlungsdetails</h2>
          <ul>
            <li><strong>Betrag:</strong> CHF 50.00</li>
            <li><strong>Empfängerin:</strong> Lea Bührer</li>
            <li><strong>Twint:</strong> +41 76 481 39 23</li>
            <li><strong>Verwendungszweck:</strong> Klassentreffen ${escapeHtml(name)} ${escapeHtml(surname)}</li>
          </ul>
          <h2>Deine Angaben</h2>
          <ul>
            <li><strong>Name:</strong> ${escapeHtml(name)}</li>
            <li><strong>Vorname:</strong> ${escapeHtml(surname)}</li>
            <li><strong>E-Mail:</strong> ${escapeHtml(email)}</li>
            <li><strong>Klasse:</strong> ${escapeHtml(schoolClass)}</li>
            <li><strong>Essenspräferenz:</strong> ${escapeHtml(mealPreference)}</li>
            <li><strong>Unverträglichkeiten:</strong> ${escapeHtml(intolerances)}</li>
          </ul>
          <p>Sobald wir die Zahlung erhalten haben, senden wir dir eine separate Bestätigung.</p>
          <p>Bis bald!<br>Das Organisationsteam</p>
        </div>
      `,
    };

    const organizerEmail = {
      from: sender,
      to: [recipient],
      reply_to: email,
      subject: 'Neue Anmeldung – Zahlung ausstehend',
      html: `
        <h2>Neue Klassentreffen-Anmeldung</h2>
        <p>Der Teilnehmer hat die Zahlung noch nicht bestätigt erhalten.</p>
        <ul>
          <li><strong>Name:</strong> ${escapeHtml(name)}</li>
          <li><strong>Vorname:</strong> ${escapeHtml(surname)}</li>
          <li><strong>E-Mail:</strong> ${escapeHtml(email)}</li>
          <li><strong>Status:</strong> Zahlung ausstehend</li>
          <li><strong>Klasse:</strong> ${escapeHtml(schoolClass)}</li>
          <li><strong>Essenspräferenz:</strong> ${escapeHtml(mealPreference)}</li>
          <li><strong>Unverträglichkeiten:</strong> ${escapeHtml(intolerances)}</li>
        </ul>
      `,
    };

    const response = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([participantEmail, organizerEmail]),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Resend error:', errorText);
      return res.status(502).json({ error: 'Die E-Mails konnten nicht versendet werden.' });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Ein unerwarteter Fehler ist aufgetreten.' });
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;',
  })[character] ?? character);
}
