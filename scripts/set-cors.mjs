// One-off: set Firebase Storage bucket CORS using the Firebase CLI's stored
// credentials. Does not print any secrets.
import fs from 'node:fs';

const CONFIG = 'C:/Users/RITESH CHAUHAN/.config/configstore/firebase-tools.json';

// Public firebase-tools OAuth client (embedded constants in the CLI).
const CLIENT_ID = '563584335869-fgrhgmd47bqnekij5i8b5pr03ho849e6.apps.googleusercontent.com';
const CLIENT_SECRET = 'j9iVZfS8kkCEFUPaAeJV0sAi';

const CORS = [
  {
    origin: ['https://aluune.com', 'https://www.aluune.com', 'http://localhost:8080', 'http://localhost:8081'],
    method: ['GET', 'POST', 'PUT', 'DELETE', 'HEAD'],
    responseHeader: [
      'Content-Type', 'Authorization', 'Content-Length', 'User-Agent',
      'x-goog-resumable', 'x-goog-upload-url', 'x-goog-upload-status',
      'x-goog-upload-protocol', 'x-goog-upload-command', 'x-goog-upload-offset',
    ],
    maxAgeSeconds: 3600,
  },
];

const BUCKETS = ['aluune-web.firebasestorage.app', 'aluune-web.appspot.com'];

async function getAccessToken() {
  const cfg = JSON.parse(fs.readFileSync(CONFIG, 'utf8'));
  const refreshToken = cfg.tokens?.refresh_token;
  if (!refreshToken) throw new Error('No refresh_token in firebase-tools config');

  const body = new URLSearchParams({
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    refresh_token: refreshToken,
    grant_type: 'refresh_token',
  });

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error('Token refresh failed: ' + JSON.stringify(data));
  }
  return data.access_token;
}

async function setCors(token, bucket) {
  const url = `https://storage.googleapis.com/storage/v1/b/${encodeURIComponent(bucket)}?fields=cors`;
  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ cors: CORS }),
  });
  const text = await res.text();
  return { status: res.status, text };
}

(async () => {
  const token = await getAccessToken();
  console.log('✅ Access token obtained.');

  for (const bucket of BUCKETS) {
    const { status, text } = await setCors(token, bucket);
    if (status === 200) {
      console.log(`✅ CORS set on gs://${bucket}`);
      console.log(text);
      return;
    }
    console.log(`— gs://${bucket}: HTTP ${status}`);
    if (status !== 404) console.log(text);
  }
  console.log('❌ Could not set CORS on any known bucket name.');
  process.exit(1);
})().catch((e) => {
  console.error('❌ Error:', e.message);
  process.exit(1);
});
