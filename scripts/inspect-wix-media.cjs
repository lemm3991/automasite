const fs = require('fs');
const path = require('path');

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

async function run() {
  const res = await fetch('https://luizfermatias.wixsite.com/advocacia');
  const html = await res.text();
  
  const matches = [...html.matchAll(/https:\/\/[^"'<>\s]+\.(?:png|jpg|jpeg|webp|svg)/gi)].map(m => m[0]);
  const unique = [...new Set(matches)];
  console.log('Total unique media URLs:', unique.length);
  for (const url of unique) {
    if (url.includes('parastorage') || url.includes('wixstatic')) {
      console.log('Media:', url);
    }
  }
}

run().catch(console.error);
