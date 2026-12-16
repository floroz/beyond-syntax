# Follow one exception to the bill

Create the explanatory illustration at `first-catch` in [Library compatibility](../../lesson.mdx). The reader has seen the Python code, the order of its two handlers and the supplier’s £25 price. Their question is how one unchanged checkout can show a working code and still overspend after a library upgrade.

Draw parallel runs of the same single click with Requests 2.26.0 and 2.27.0. Use the architecture Sequence player. Leave the versions, handler order, supplier’s bill and checkout result in stable positions. Give each issued gift card a ribbon, a price and its own legible code. Make a single exception carry one or two type names. Show which handler catches it in words and let a marker travel down the ordered checks. Reveal the second card only after the shop has retried.

1. In each independent run the supplier has issued A41 for £25 and returned `oops` with a success status. Checkout uses UTF-8 and Python’s standard JSON decoder.
2. Each exception is a JSONDecodeError. Only the newer run also matches RequestException.
3. The first handler misses on the left and catches on the right. Once caught, the JSON handler on the right stays skipped.
4. The older checkout saves the broken reply. The newer one sends a second request.
5. The second purchase adds B72 and £25 only to the newer run. Compare no readable code and £25 with B72 and £50.

These are fictional sales. Model the two observed categories for this input locally, without a network or Python runtime. Distinguish the caller’s retry from the library’s classification. Use captions, meaningful text and accessible artwork. Check stepping and replay by keyboard, pause in motion, reduced motion and legibility at 320 px.
