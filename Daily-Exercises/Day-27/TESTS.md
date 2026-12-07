# Day 27: test record

**Browser/version:** TODO

**Date:** TODO

**Page/path tested:** TODO

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                        | Actual observation | Result / repair / retest |
| ----------------------------------------------------------------------------------------- | ------------------ | ------------------------ |
| Before push: array has exactly three own fictional title strings.                         | yes                | n/a                      |
| Index `0`: first title and starting length are observed and recorded.                     | yes                | n/a                      |
| After one push: source array has four titles; observed length is four.                    | yes                | n/a                      |
| Initial render: four rows match the array titles and count.                               | yes                | n/a                      |
| Call renderTitles again with same array: still four rows, no duplicates or source growth. | yes                | n/a                      |
| 320 px and 1280 px: readable list/status without horizontal scrolling.                    | yes                | n/a                      |
| Console through load/repeat render: no unexpected JavaScript errors.                      | yes                | n/a                      |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.

No issues; callinging renderTitles again and it still showing 4 rows with no duplicates gave me confidence.
