# Workshop finder — local: test record

Use your own planned query strings. Run both local and deployed checks; do not copy one set of observations into the other without testing.

**Browser/version:** firefox

**Date:** 12/12/26

**Page/path tested:** mini project

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                                    | Actual observation | Result / repair / retest |
| ----------------------------------------------------------------------------------------------------- | ------------------ | ------------------------ |
| Initial load: all three workshops show title plus at least two useful properties and accurate status. | success            | n/a                      |
| One-match title fragment (record exact input): exactly the intended workshop.                         | success            | n/a                      |
| Multiple-match title fragment (record exact input): at least two intended workshops.                  | success            | n/a                      |
| Mixed-case known query: same intended results.                                                        | success            | n/a                      |
| Known query with leading/trailing spaces: same intended results.                                      | success            | n/a                      |
| No-match query after matching: no stale rows; helpful zero-result status.                             | success            | n/a                      |
| Empty submit after filtering: all workshops return.                                                   | success            | n/a                      |
| Spaces-only submit after filtering: all workshops return.                                             | success            | n/a                      |
| Repeated match/no-match/reset: no duplicate rows; original three-object collection unchanged.         | success            | n/a                      |
| Keyboard Tab/Enter: visible focus, no reload, form/input remains usable after results update.         | success            | n/a                      |
| Accessibility inspection: visible associated label and polite status are present.                     | success            | n/a                      |
| 320 px: readable usable form/results; no horizontal scrolling.                                        | success            | n/a                      |
| 1280 px: readable usable form/results; no horizontal scrolling.                                       | success            | n/a                      |
| Browser Console through load/search/reset: no unexpected errors.                                      | success            | n/a                      |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.

## Deployed Pages checks — separate observations

**Actual live URL:** [andrewboug.github.io/level1-week6/Mini-Project/index.html](https://andrewboug.github.io/level1-week6/Mini-Project/index.html)

**Browser/version and date:** firefox 12/12/26

**Source-code commit deployed and tested (hash or URL):** ?

**Pages source verified:** `main`, `/ (root)`

**Root landing → mini-project link works:** yes

Test the actual live `/level1-week6/mini-project/` app after Pages succeeds. A local pass or successful push does not prove the live copy works. Record actual observations below. If code changes later, redeploy and rerun affected checks. Commit/push this record; documentation may create a later commit than the source-code deployment you tested.

| Deployed input/check and expected result                                                              | Actual deployed observation | Result / repair / retest |
| ----------------------------------------------------------------------------------------------------- | --------------------------- | ------------------------ |
| Initial load: all three workshops show title plus at least two useful properties and accurate status. | success                     | n/a                      |
| One-match title fragment (record exact input): exactly the intended workshop.                         | success                     | n/a                      |
| Multiple-match title fragment (record exact input): at least two intended workshops.                  | success                     | n/a                      |
| Mixed-case known query: same intended results.                                                        | success                     | n/a                      |
| Known query with leading/trailing spaces: same intended results.                                      | success                     | n/a                      |
| No-match query after matching: no stale rows; helpful zero-result status.                             | success                     | n/a                      |
| Empty submit after filtering: all workshops return.                                                   | success                     | n/a                      |
| Spaces-only submit after filtering: all workshops return.                                             | success                     | n/a                      |
| Repeated match/no-match/reset: no duplicate rows; original three-object collection unchanged.         | success                     | n/a                      |
| Keyboard Tab/Enter: visible focus, no reload, form/input remains usable after results update.         | success                     | n/a                      |
| Accessibility inspection: visible associated label and polite status are present.                     | success                     | n/a                      |
| 320 px: readable usable form/results; no horizontal scrolling.                                        | success                     | n/a                      |
| 1280 px: readable usable form/results; no horizontal scrolling.                                       | success                     | n/a                      |
| Browser Console through load/search/reset: no unexpected errors.                                      | success                     | n/a                      |

### Deployment follow-through

- Deployment failure and repair, or no deployment issue observed: no issue
- Final documentation pushed and latest Pages status/site checked: yes
- Known remaining issue, or “no known remaining issue”: no issues
