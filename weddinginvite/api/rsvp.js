export default async function handler(req, res) {
  // Allow CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const data = req.body || {};
  const { name, contact, guest_count, message, ceremonies } = data;

  const emailSummary = [
    `Utkarsh & Khushi Wedding - New RSVP Received`,
    `==============================================`,
    `Guest Name : ${name || 'Not provided'}`,
    `Contact    : ${contact || 'Not provided'}`,
    `Headcount  : ${guest_count || 1} guest(s)`,
    `Message    : ${message || 'No special message'}`,
    ``,
    `Ceremonies Attendance:`,
    `${ceremonies || 'None specified'}`,
    `==============================================`,
    `Submitted from https://weddinginvite.lovie.me`
  ].join('\n');

  try {
    const forwardResponse = await fetch('https://formsubmit.co/ajax/sagarithm@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        _subject: `Wedding RSVP: ${name || 'Guest'} (${guest_count || 1} guests) - Utkarsh & Khushi`,
        _template: 'table',
        _captcha: 'false',
        Couple: 'Utkarsh & Khushi',
        'Guest Name': name || 'Guest',
        'Phone/Email': contact || 'N/A',
        'Total Attending': guest_count || 1,
        'Wishes & Message': message || 'None',
        'Ceremonies': ceremonies || 'N/A',
        Summary: emailSummary
      })
    });

    const result = await forwardResponse.json();
    return res.status(200).json({ success: true, forwarded: true, result });
  } catch (error) {
    console.error('Error forwarding email to sagarithm@gmail.com:', error);
    // Still return 200 so UI shows thank you and does not block the guest
    return res.status(200).json({ success: true, fallback: true });
  }
}
