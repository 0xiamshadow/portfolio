import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

function popupResponseHtml(message: string) {
  // Implements the well-known Decap/Netlify CMS OAuth popup handshake:
  // the popup waits for the opener to say hello, learns the opener's
  // origin from that message, then replies with the final payload.
  return `<!DOCTYPE html>
<html><body>
<script>
  (function () {
    function receiveMessage(e) {
      window.opener.postMessage(${JSON.stringify(message)}, e.origin);
      window.removeEventListener('message', receiveMessage, false);
    }
    window.addEventListener('message', receiveMessage, false);
    window.opener.postMessage('authorizing:github', '*');
  })();
</script>
</body></html>`;
}

export async function GET(request: NextRequest) {
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
  const clientSecret = process.env.OAUTH_GITHUB_CLIENT_SECRET;
  const code = request.nextUrl.searchParams.get('code');
  const state = request.nextUrl.searchParams.get('state');
  const cookieState = request.cookies.get('decap_oauth_state')?.value;

  if (!clientId || !clientSecret) {
    return new NextResponse('Missing OAuth environment variables. See docs/CMS_GUIDE.md.', { status: 500 });
  }
  if (!code || !state || !cookieState || state !== cookieState) {
    return new NextResponse('Invalid or expired OAuth state. Please try logging in again.', { status: 400 });
  }

  const redirectUri = new URL('/api/decap/callback', request.nextUrl.origin).toString();

  const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      redirect_uri: redirectUri,
    }),
  });

  const tokenData = (await tokenRes.json()) as { access_token?: string; error_description?: string };

  const html = tokenData.access_token
    ? popupResponseHtml(
        `authorization:github:success:${JSON.stringify({ token: tokenData.access_token, provider: 'github' })}`
      )
    : popupResponseHtml(
        `authorization:github:error:${JSON.stringify({ message: tokenData.error_description ?? 'OAuth failed' })}`
      );

  const response = new NextResponse(html, { headers: { 'Content-Type': 'text/html' } });
  response.cookies.delete('decap_oauth_state');
  return response;
}
