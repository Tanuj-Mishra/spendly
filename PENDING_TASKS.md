# Pending Tasks

## Legal pages: fill in placeholders

The Terms and Conditions page (`templates/terms.html`, served at `/terms-and-conditions`) and the Privacy Policy page (`templates/privacy.html`, served at `/privacy-policy`) use placeholders where real details weren't available. Replace each one before the pages go live, and remove its square brackets.

Use the **same value on both pages** for the shared placeholders (company name, contact email, minimum age), so the two documents agree.

| Placeholder | What to put there | Terms (`terms.html`) | Privacy (`privacy.html`) |
|---|---|---|---|
| `[Effective Date]` | The date the document takes effect, e.g. `1 January 2027`. Update it whenever that page changes. The two pages can have different dates. | line 13 ("Last updated") | line 13 ("Last updated") |
| `[Company Name]` | The legal name of the person or company that runs Spendly. | lines 21 (introduction), 88 (section 9, Intellectual Property) | line 19 (introduction) |
| `[Minimum Age]` | The minimum age to use Spendly, e.g. `18`. | line 34 (section 2, Eligibility) | line 82 (section 8, Children's Privacy) |
| `[Contact Email]` | The email address users should write to about their account, their data or these documents. | lines 43 (section 3), 122 (section 14, Contact Us) | lines 78 (section 7, Your Rights), 97 (section 10, Contact Us) |
| `[Jurisdiction]` | The country or state whose laws govern the terms, e.g. `India`. | line 116 (section 13, Governing Law) | — |
| `[Retention Period]` | How long after an account is deleted its data is removed, e.g. `30 days`. | — | line 67 (section 6, Data Retention) |

Line numbers are correct as of 8 Dec 2026. If the files have changed since, search them for `[` to find any placeholders still left.

### Checklist

Terms and Conditions (`templates/terms.html`)
- [ ] `[Effective Date]` (1 place)
- [ ] `[Company Name]` (2 places)
- [ ] `[Minimum Age]` (1 place)
- [ ] `[Contact Email]` (2 places)
- [ ] `[Jurisdiction]` (1 place)

Privacy Policy (`templates/privacy.html`)
- [ ] `[Effective Date]` (1 place)
- [ ] `[Company Name]` (1 place)
- [ ] `[Retention Period]` (1 place)
- [ ] `[Minimum Age]` (1 place)
- [ ] `[Contact Email]` (2 places)

Both pages
- [ ] Have the finished documents reviewed by someone qualified. The current text is a generic template, not legal advice.

## Privacy Policy: check it matches the app as built

The Privacy Policy describes what the finished app is expected to do. Several of those features don't exist yet (sign-in, sessions, saving expenses). Once they're built, check that the policy still describes them accurately:

- [ ] **Section 3, Cookies and Sessions:** confirm the app only uses cookies to keep users signed in. Update this section if analytics or other cookies are added.
- [ ] **Section 4, Sharing:** the policy names hosting and font providers. The site loads its fonts from Google Fonts, which receives visitors' IP addresses. Add any other third-party services you start using.
- [ ] **Section 6, Data Retention:** make sure account deletion actually removes the data within the period you choose.
- [ ] **Section 7, Your Rights:** make sure there's a real way to handle access, correction and deletion requests.
