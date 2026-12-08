# Worktrace Admin

Adapted from MotoDesk Admin. Extract at repository root. Run `npm ci`, then create `.env.local` from `.env.example` and run `npm run dev` (port 3002). Preview is development-only, read-only, synthetic and never calls the server. Disable preview for integration. Production requires explicit HTTPS API URL; default invalid host intentionally fails closed. Run `npm run typecheck` and `npm run build` with preview disabled and a configured HTTPS URL. Backend platform routes and Worktrace record-count/location contracts remain to be implemented.
