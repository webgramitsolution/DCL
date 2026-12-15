# Dr. Chatterjees Laboratories

Ten-page Next.js website with TypeScript, Tailwind, local WebP assets, interactive scientific illustrations and inquiry forms.

## Hostinger Cloud

Import this repository as a Node.js application. Select branch main and the repository root. Use Node 24, npm ci, npm run build and npm start. The application uses the port supplied by the host. Set SITE_URL to https://dcl.webgramitsolution.com without a trailing slash before building. If using a temporary domain, set its exact HTTPS origin instead and rebuild when changing domains.

Set INQUIRY_DIR to a private, persistent writable directory outside the website root. The default is .dcl-private-inquiries under the runtime user's home. Confirm storage survives redeployment and restrict access to authorised staff. Submissions are saved as JSON, with no email forwarding. Check both form types over HTTPS after connecting the domain.

## Local development

Run npm ci and set SITE_URL=http://localhost:3000 in .env.local before npm run dev. Keep secrets and form records out of the repository.

## Launch review

Portraits, equipment illustrations and branding are concepts pending approval. Confirm biographies and privacy information before public launch. The interactive models are conceptual illustrations.

Mobile footer links use DCL_LINKEDIN_URL and DCL_TWITTER_URL. Set verified full profile URLs before building. Each missing URL defaults to a share dialog for the current page on SITE_URL.
