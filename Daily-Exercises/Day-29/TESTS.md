# Day 29: test record

**Browser/version:** firefox

**Date:** 12/13/26

**Page/path tested:** single

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                              | Actual observation | Result / repair / retest |
| ----------------------------------------------------------------------------------------------- | ------------------ | ------------------------ |
| Initial load: all three objects and their properties appear with accurate status.               | succeeded          | n/a                      |
| One-match query (record exact input): only the intended object appears.                         | succeeded          | n/a                      |
| Multiple-match query (record exact input): at least two intended objects appear.                | succeeded          | n/a                      |
| Mixed-case version of a known query: same matches.                                              | succeeded          | n/a                      |
| Known query with surrounding spaces: same matches.                                              | succeeded          | n/a                      |
| No-match query after a match: zero rows; old rows removed; helpful status.                      | succeeded          | n/a                      |
| Submit empty input after filtering: all three objects return.                                   | succeeded          | n/a                      |
| Submit spaces-only input after filtering: all three objects return.                             | succeeded          | n/a                      |
| Repeat known/no-match/reset searches: no duplicate or stale rows; source remains three objects. | succeeded          | n/a                      |
| Function check: returned collection is a new array; original records are unchanged.             | succeeded          | n/a                      |
| Tab/Enter: visible focus, submit without reload, input remains usable.                          | succeeded          | n/a                      |
| 320 px and 1280 px: usable controls/results without horizontal scrolling.                       | succeeded          | n/a                      |
| Console through load/search/reset: no unexpected JavaScript errors.                             | succeeded          | n/a                      |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.

no issues, original records being unchanged after entering empty search bar gave me confidence.
