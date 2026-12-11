const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const htmlPath = path.join(projectRoot, 'public', 'resume.html');
const pdfRoot = path.join(projectRoot, 'Dhrumil_Solanki_CV.pdf');

// Candidate browser executable paths on Windows
const candidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];

const browserExe = candidates.find(exe => fs.existsSync(exe));

if (!browserExe) {
  console.error('Error: Neither Google Chrome nor Microsoft Edge was found.');
  process.exit(1);
}

console.log(`Using browser: ${browserExe}`);
console.log(`Input HTML: ${htmlPath}`);

try {
  const cmd = `"${browserExe}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${pdfRoot}" "${htmlPath}"`;
  execSync(cmd, { stdio: 'inherit' });

  console.log('✅ Generated CV PDF successfully:');
  console.log(`   - ${pdfRoot} (for direct sharing with HR)`);
} catch (err) {
  console.error('Error generating PDF:', err.message);
  process.exit(1);
}
