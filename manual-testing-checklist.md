# Manual Testing Checklist — Login Screen

Use this checklist when reviewing a login screen. Mark each item Pass, Fail, or Not run after execution.

## Functional checks
- [ ] Sign in with valid credentials.
- [ ] Reject an incorrect password and an unknown account.
- [ ] Validate empty and whitespace-only fields.
- [ ] Validate malformed email addresses.
- [ ] Check email trimming and case handling against requirements.
- [ ] Check the locked-account response.

## Usability and accessibility
- [ ] Check labels, error messages and keyboard navigation.
- [ ] Check password masking and visibility controls if present.
- [ ] Review layout at different viewport sizes.
- [ ] Check that focus moves logically after an error.

## Reporting
Record the environment, steps, expected and actual results, status and supporting evidence. Retest any reported fix when available.
