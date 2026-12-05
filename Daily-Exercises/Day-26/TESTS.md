# Day 26: test record

**Browser/version:** TODO

**Date:** TODO

**Page/path tested:** TODO

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                     | Actual observation | Result / repair / retest |
| -------------------------------------------------------------------------------------- | ------------------ | ------------------------ |
| Initial page: visible input label and instructions; no unexpected error.               | Yes                | N/A                      |
| Submit empty input: helpful feedback, no page reload.                                  | Yes                | N/A                      |
| Submit only spaces: helpful feedback, no page reload.                                  | Yes                | N/A                      |
| Submit `Sky`: greeting uses `Sky` without surrounding spaces.                          | Yes                | N/A                      |
| Submit `<b>Sky</b>`: literal text appears; no HTML interpretation.                     | Yes                | N/A                      |
| Tab/Enter: focus is visible; Enter in the input submits and the input stays usable.    | Yes                | N/A                      |
| 320 px and 1280 px: readable content and usable controls without horizontal scrolling. | Yes                | N/A                      |
| Console through load/submissions: no unexpected JavaScript errors.                     | Yes                | N/A                      |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.

No issues were found, checking that submitting the string of sky with the bold around it submitting as a string gave me confidence.
