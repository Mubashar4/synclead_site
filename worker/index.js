/**
 * TEMPORARY: OpenAI business profile verification.
 *
 * Workers static assets redirect `*.html` to the extension-less path
 * (e.g. `/foo.html` -> `/foo`). The verifier needs the exact `.html` URL to
 * return 200, so this Worker serves it directly.
 *
 * `assets.run_worker_first` in wrangler.jsonc limits this Worker to that one
 * path; every other request is served straight from static assets.
 *
 * Revert: delete this file and remove `main` + `run_worker_first` from wrangler.jsonc.
 */
const VERIFICATION_PATH =
  '/openai-business-profile-7b37471b4a9acb589cb6995448d6d2c41e539ea55a08c786275e0616f621a4ec.html';

const VERIFICATION_HTML = `<!doctype html>
<html><head><meta charset="utf-8"><title>Business profile verification</title></head><body>openai-business-profile-html-file-v1:7b37471b4a9acb589cb6995448d6d2c41e539ea55a08c786275e0616f621a4ec:I3aLzHMCa6ABQ2Bm_DkJb6AU2CRZWyE4StYMs5gqMPg</body></html>
`;

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === VERIFICATION_PATH) {
      return new Response(VERIFICATION_HTML, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
