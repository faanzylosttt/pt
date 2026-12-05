export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, X-API-Key, Authorization');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    // Ambil path setelah /api/pay (misal: /deposit atau /status/ORD-123)
    const path = req.url.replace(/^\/api\/pay/, '');
    const targetUrl = 'https://www.fandirr.store/api/payment' + path;

    const headers = {
      'Content-Type': 'application/json',
      'X-API-Key': '163eb1d40912e77fee32c70935aacb137055dc91b6bfc77ba43f1636014cf5b8',
      'Authorization': 'Bearer 163eb1d40912e77fee32c70935aacb137055dc91b6bfc77ba43f1636014cf5b8'
    };

    const options = {
      method: req.method,
      headers: headers
    };

    if (req.method === 'POST' && req.body) {
      options.body = JSON.stringify(req.body);
    }

    const response = await fetch(targetUrl, options);
    const data = await response.text();

    res.status(response.status).send(data);
  } catch (error) {
    console.error('Proxy Error:', error);
    res.status(500).json({ status: 'error', message: error.message });
  }
}