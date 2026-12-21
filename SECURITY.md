# Security

## Report a vulnerability privately

Check the [Security tab](https://github.com/abelseb1/apex-f1/security) for **Report a vulnerability**. If the button is available, include the affected route and version, the potential impact and a minimal example with dummy values. If it is unavailable and you have no private contact for the maintainer, open a general issue asking for a private reporting channel. Keep vulnerability details out of public issues and pull requests.

If one of your credentials was exposed, revoke or rotate it at the provider immediately. Replace it in affected deployments and local environments. Removing it from a post or commit alone leaves the old credential active.

## Protect provider credentials

- Store optional OpenF1 and news credentials in `.env.local` for development and in Vercel environment variables for deployments. The app needs no OpenAI key.
- Read credentials only on the server. Keep `.env.example` limited to public endpoints and empty placeholders.
- Review staged files, screenshots and logs for secrets before sharing them. Omit authorization headers, cookies, private URLs and populated environment files.
