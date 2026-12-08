# Pending Tasks

## Terms and Conditions page: fill in placeholders

The Terms and Conditions page (`templates/terms.html`, served at `/terms-and-conditions`) uses placeholders where real details weren't available. Replace each one before the page goes live, and remove its square brackets.

| Placeholder | What to put there | Where (line in `templates/terms.html`) |
|---|---|---|
| `[Effective Date]` | The date these terms take effect, e.g. `1 January 2027`. Update it whenever the terms change. | 13 ("Last updated" line under the heading) |
| `[Company Name]` | The legal name of the person or company that runs Spendly. | 21 (introduction), 88 (section 9, Intellectual Property) |
| `[Minimum Age]` | The minimum age to create an account, e.g. `18`. | 34 (section 2, Eligibility) |
| `[Contact Email]` | The email address users should write to about their account or these terms. | 43 (section 3, Your Account), 122 (section 14, Contact Us) |
| `[Jurisdiction]` | The country or state whose laws govern the terms, e.g. `India`. | 116 (section 13, Governing Law) |

Line numbers are correct as of 8 Dec 2026. If the file has changed since, search it for `[` to find any placeholders still left.

### Checklist

- [ ] `[Effective Date]` (1 place)
- [ ] `[Company Name]` (2 places)
- [ ] `[Minimum Age]` (1 place)
- [ ] `[Contact Email]` (2 places)
- [ ] `[Jurisdiction]` (1 place)
- [ ] Have the finished terms reviewed by someone qualified. The current text is a generic template, not legal advice.

## Related

- [ ] **Privacy Policy page:** the footer link in `templates/base.html` still points to `#`. The Terms page also mentions "our Privacy Policy" in section 4. Create the page and connect the link the same way as Terms and Conditions.
