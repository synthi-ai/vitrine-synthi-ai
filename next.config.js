/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export statique (HTML/CSS/JS) dans ./out.
  output: 'export',
  // Chaque route devient un dossier/index.html.
  trailingSlash: true,
  // L'optimisation d'images de Next nécessite un serveur : désactivée pour l'export.
  images: { unoptimized: true },
};

module.exports = nextConfig;