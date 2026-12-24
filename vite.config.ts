import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          const distIndex = path.resolve(distDir, 'index.html');
          if (fs.existsSync(distIndex)) {
            const indexHtml = fs.readFileSync(distIndex, 'utf-8');

            // Generate editor.html with self-referencing canonical & meta
            const editorHtml = indexHtml
              .replace(
                /<title>[^<]*<\/title>/,
                '<title>IPTV Editor: M3U &amp; Xtream Playlist, EPG Editor, AI | CBR TV</title>'
              )
              .replace(
                /<meta name="description" content="[^"]*" \/>/,
                '<meta name="description" content="Online IPTV editor for M3U and Xtream playlists: clean channels, add EPG, logos and TMDB info, check dead streams and let the AI assistant help. Try a demo." />'
              )
              .replace(
                /<link rel="canonical" href="[^"]*" \/>/,
                '<link rel="canonical" href="https://cbrtvplayer.com/editor.html" />'
              )
              .replace(
                /<link rel="alternate" hreflang="en" href="[^"]*" \/>/,
                '<link rel="alternate" hreflang="en" href="https://cbrtvplayer.com/editor.html" />'
              )
              .replace(
                /<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/,
                '<link rel="alternate" hreflang="x-default" href="https://cbrtvplayer.com/editor.html" />'
              )
              .replace(
                /<meta property="og:title" content="[^"]*" \/>/,
                '<meta property="og:title" content="IPTV Editor: M3U &amp; Xtream Playlist, EPG Editor, AI | CBR TV" />'
              )
              .replace(
                /<meta property="og:description" content="[^"]*" \/>/,
                '<meta property="og:description" content="Online IPTV editor for M3U and Xtream playlists: clean channels, add EPG, logos and TMDB info, check dead streams and let the AI assistant help. Try a demo." />'
              )
              .replace(
                /<meta property="og:url" content="[^"]*" \/>/,
                '<meta property="og:url" content="https://cbrtvplayer.com/editor.html" />'
              )
              .replace(
                /<meta name="twitter:title" content="[^"]*" \/>/,
                '<meta name="twitter:title" content="IPTV Editor: M3U &amp; Xtream Playlist, EPG Editor, AI | CBR TV" />'
              )
              .replace(
                /<meta name="twitter:description" content="[^"]*" \/>/,
                '<meta name="twitter:description" content="Online IPTV editor for M3U and Xtream playlists: clean channels, add EPG, logos and TMDB info, check dead streams and let the AI assistant help. Try a demo." />'
              );
            fs.writeFileSync(path.resolve(distDir, 'editor.html'), editorHtml, 'utf-8');

            // Generate contact.html with self-referencing canonical & meta
            const contactHtml = indexHtml
              .replace(
                /<title>[^<]*<\/title>/,
                '<title>Request a Demo or Quote | CBR TV IPTV Player &amp; Editor</title>'
              )
              .replace(
                /<meta name="description" content="[^"]*" \/>/,
                '<meta name="description" content="Ask for a free demo or a quote for the CBR TV IPTV player, control panel and editor. Message us on WhatsApp, Telegram or Discord." />'
              )
              .replace(
                /<link rel="canonical" href="[^"]*" \/>/,
                '<link rel="canonical" href="https://cbrtvplayer.com/contact.html" />'
              )
              .replace(
                /<link rel="alternate" hreflang="en" href="[^"]*" \/>/,
                '<link rel="alternate" hreflang="en" href="https://cbrtvplayer.com/contact.html" />'
              )
              .replace(
                /<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/,
                '<link rel="alternate" hreflang="x-default" href="https://cbrtvplayer.com/contact.html" />'
              )
              .replace(
                /<meta property="og:title" content="[^"]*" \/>/,
                '<meta property="og:title" content="Request a Demo or Quote | CBR TV IPTV Player &amp; Editor" />'
              )
              .replace(
                /<meta property="og:description" content="[^"]*" \/>/,
                '<meta property="og:description" content="Ask for a free demo or a quote for the CBR TV IPTV player, control panel and editor. Message us on WhatsApp, Telegram or Discord." />'
              )
              .replace(
                /<meta property="og:url" content="[^"]*" \/>/,
                '<meta property="og:url" content="https://cbrtvplayer.com/contact.html" />'
              )
              .replace(
                /<meta name="twitter:title" content="[^"]*" \/>/,
                '<meta name="twitter:title" content="Request a Demo or Quote | CBR TV IPTV Player &amp; Editor" />'
              )
              .replace(
                /<meta name="twitter:description" content="[^"]*" \/>/,
                '<meta name="twitter:description" content="Ask for a free demo or a quote for the CBR TV IPTV player, control panel and editor. Message us on WhatsApp, Telegram or Discord." />'
              );
            fs.writeFileSync(path.resolve(distDir, 'contact.html'), contactHtml, 'utf-8');
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
