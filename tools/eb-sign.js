// Хук electron-builder: подпись всех exe самоподписанным сертификатом SAMOT.
// Сертификат лежит в Cert:\CurrentUser\My (см. tools/sign.ps1).
exports.sign = async function sign(configuration) {
  // sign.ps1 всегда подписывает SHA256; второй проход (sha1) не нужен
  if (configuration.hash && String(configuration.hash).toLowerCase() !== 'sha256') return;
  const path = require('path');
  const { execFileSync } = require('child_process');
  const script = path.join(__dirname, 'sign.ps1');
  execFileSync('powershell.exe', [
    '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', script,
    '-FilePath', configuration.path,
  ], { stdio: 'inherit', windowsHide: true });
};
