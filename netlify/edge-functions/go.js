// /go/moon/ : sends the visitor to Moon with the offer attached, unless the
// connection comes from a jurisdiction named in section 3.2 of Moon's terms.
import facts from '../../src/data/facts.json' with { type: 'json' };
import site from '../../src/data/site.json' with { type: 'json' };

const BARRED = new Set(facts.prohibited.map(([code]) => code));

export default async (request, context) => {
  const url = new URL(request.url);
  if (!/^\/go\/moon\/?$/.test(url.pathname)) return undefined;
  const country = context.geo?.country?.code ?? '';
  const region = context.geo?.subdivision?.code ?? '';
  const barred = BARRED.has(country) || BARRED.has(`${country}-${region}`);
  const location = barred ? new URL('/countries/?from=link', url).href : site.offerUrl;
  return new Response(null, {
    status: 302,
    headers: {
      location,
      'x-robots-tag': 'noindex, nofollow',
      'cache-control': 'private, no-store',
      'referrer-policy': 'strict-origin-when-cross-origin',
    },
  });
};

export const config = { path: '/go/*', onError: 'bypass' };
