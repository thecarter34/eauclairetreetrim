// Send www.eauclairetreetrim.com to the apex.
//
// A Cloudflare Pages _redirects rule cannot match on hostname, so the www rule
// that used to live there never fired and www served a full duplicate of the
// site. This runs as a Pages Function instead, and keeps the path and the
// query string so a deep link still lands on the right page.
//
// Only the exact production www hostname is redirected, so preview deployments
// on a branch subdomain are left alone.

const CANONICAL = "eauclairetreetrim.com";
const ALIASES = new Set(["www.eauclairetreetrim.com"]);

export async function onRequest(context) {
  const url = new URL(context.request.url);

  if (ALIASES.has(url.hostname)) {
    url.hostname = CANONICAL;
    url.protocol = "https:";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
