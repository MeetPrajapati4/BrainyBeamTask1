# UmamiGo Week 1 API

Proposed single owners for mentor confirmation.

| Data | Owner | Fields |
| --- | --- | --- |
| User records | Shared Core mentor | id, email, role, password_hash, created_at |
| Admin authentication | Shared Core mentor | totp_box, last_step, user_id, nonce |
| Private uploads | Shared Core mentor | id, owner_id, mime, bytes, created_at |
| Public navigation | Public Website lead | path, title, icon |
| Customer session UI | User Panel lead | access token, expiry |
| Admin session UI | Web Admin lead | challenge, access token, expiry |

Prefix paths with /api. Private calls use Authorization Bearer JWT. Errors return an error string. Password hashes, seeds and storage paths stay on the server.

| Method and path | Input | Success |
| --- | --- | --- |
| GET /health | Public | 200 status=ok |
| GET /ready | Public | 200 database=ready |
| POST /auth/customer/login | email, password | 200 token |
| POST /auth/admin/login | email, password | 200 challenge |
| POST /auth/admin/verify | challenge, six-digit code string | 200 token |
| GET /customer/me | Customer | 200 id, email, role |
| GET /admin/me | Admin with verified second factor | 200 id, email, role |
| POST /uploads | Customer, multipart file field named file, JPEG or PNG up to 5 MiB | 201 id, mime, bytes |

Missing or invalid access tokens receive 401. Wrong role or missing admin MFA receives 403. Admin sign-in challenges last three minutes. Access tokens expire after 15 minutes. Admins never use Firebase.
