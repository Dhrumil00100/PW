const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const htmlPath = path.join(projectRoot, 'public', 'resume.html');
const pdfPublic = path.join(projectRoot, 'public', 'resume.pdf');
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
  const cmd = `"${browserExe}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${pdfPublic}" "${htmlPath}"`;
  execSync(cmd, { stdio: 'inherit' });

  // Copy to root workspace as Dhrumil_Solanki_CV.pdf
  fs.copyFileSync(pdfPublic, pdfRoot);

  console.log('✅ Generated CV PDFs successfully:');
  console.log(`   - ${pdfPublic} (for website /resume.pdf download)`);
  console.log(`   - ${pdfRoot} (for direct sharing with HR)`);
} catch (err) {
  console.error('Error generating PDF:', err.message);
  process.exit(1);
}
