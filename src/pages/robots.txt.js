import { site } from '../lib/site.js';

const AI = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bingbot', 'meta-externalagent', 'Amazonbot', 'DuckAssistBot', 'MistralAI-User'];

export function GET() {
  const lines = ['User-agent: *', 'Allow: /', 'Disallow: /go/', '', ...AI.flatMap((ua) => [`User-agent: ${ua}`, 'Allow: /', 'Disallow: /go/', '']), `Sitemap: ${site.url}/sitemap-index.xml`, ''];
  return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
