# Future backend integration points

This document records where a future backend can connect to the current frontend. The website remains a frontend demo: no form submission, booking, report access, upload, account, or payment is connected to a server.

## Integration map

| User flow | Current frontend location | Future connection point |
| --- | --- | --- |
| Home collection request | `components/sections/HomeCollectionForm.tsx`; validation in `lib/validation/home-collection.ts` | Replace the local demo submit handler with a server action or API client after the request fields, service coverage, consent text, and confirmation process are agreed. Keep field validation shared where practical. |
| Test and package catalogue | `components/sections/PopularTests.tsx`, `components/sections/DiagnosticServices.tsx`, and `components/sections/DiagnosticBookingSection.tsx` | Move approved test/package names, descriptions, availability, preparation guidance, and pricing into a typed catalogue source. Treat availability and processing location as lab-managed data. |
| Contact details and hours | `components/sections/ContactLocation.tsx`, `components/layout/Footer.tsx`, and `components/sections/FAQSection.tsx` | Use one verified contact configuration so phone, address, service hours, and contact links stay consistent. Confirm details with the laboratory before publishing. |
| Reports and prescription actions | `components/sections/QuickActions.tsx` | Connect only after report identity checks, authorization, file limits, retention, and staff workflow are defined. Do not expose reports through guessable public links. |
| Promotional carousel | `components/sections/PromotionalCarousel.tsx` | Load approved campaign content from a managed source if regular updates become necessary; provide local image fallbacks and accessible text. |

## Before connecting a service

- Confirm the business details and exact fields with the laboratory.
- Agree on who receives each request, how it is acknowledged, and how failures are handled.
- Define consent, data minimization, access controls, retention, and deletion for any personal or health-related information.
- Keep secrets and privileged credentials server-side. Do not put them in client components or public environment variables.
- Add server-side validation and abuse protection; client validation alone is not a security boundary.
- Keep preview/demo states clearly distinct from a confirmed booking, payment, or report result.

No API routes, database tables, credentials, or data persistence are implemented by this document.
