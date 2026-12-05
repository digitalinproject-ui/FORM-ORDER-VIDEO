/**
 * Vercel Serverless Function: POST /api/order
 * Menerima data pesanan dari Form Order Video dan (opsional) meneruskannya
 * ke Google Apps Script Webhook (doPost) jika env GOOGLE_SCRIPT_WEBHOOK_URL diset.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const order = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});

    if (!order.clientName || !order.storyBrief) {
      return res.status(400).json({
        success: false,
        error: 'clientName dan storyBrief wajib diisi.'
      });
    }

    const webhookUrl = process.env.GOOGLE_SCRIPT_WEBHOOK_URL;
    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
      });

      if (!response.ok) {
        const text = await response.text();
        console.error('Google Script webhook failed:', response.status, text);
        return res.status(502).json({
          success: false,
          error: 'Gagal meneruskan pesanan ke Google Sheet.'
        });
      }
    }

    return res.status(200).json({
      success: true,
      orderId: order.orderId || null,
      forwardedToSheet: Boolean(webhookUrl)
    });
  } catch (err) {
    console.error('Order API error:', err);
    return res.status(500).json({
      success: false,
      error: 'Internal Server Error'
    });
  }
}
