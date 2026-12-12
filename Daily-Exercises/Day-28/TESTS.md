# Day 28: test record

**Browser/version:** firefox

**Date:** 12/11/26

**Page/path tested:** single page

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                 | Actual observation | Result / repair / retest |
| ---------------------------------------------------------------------------------- | ------------------ | ------------------------ |
| Object inspection: three records use title/topic strings and numeric minutes.      | yes                | n/a                      |
| Initial display: exactly three rows, each with title, topic, and labeled duration. | yes                | n/a                      |
| Property read: index `0` object and its `.title` value are distinguished in notes. | yes                | n/a                      |
| Repeat render: still three rows, no stale/duplicate rows.                          | yes                | n/a                      |
| Render empty array: zero rows and an accurate zero status.                         | yes                | n/a                      |
| Restore full array: initial three rows return.                                     | yes                | n/a                      |
| 320 px and 1280 px: all properties readable without horizontal scrolling.          | yes                | n/a                      |
| Console through normal/empty/repeat                                                | yes                | n/a                      |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.

no issues found, the check that gave me confidence was rendering an empty array showing zero rows with an accurate zero status
