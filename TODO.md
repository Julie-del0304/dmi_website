# TODO

- [x] Investigate admin login flow and route protection.
- [x] Remove redundant dashboard auth guard that could cause redirect bounce.
- [x] Harden `ProtectedRoute` to synchronously validate `sessionStorage.adminAuth` and avoid async “verifying” race.
- [x] Ensure build succeeds (`npm run build`).
- [ ] Verify login end-to-end in browser (login -> redirect -> stay on /admin).

