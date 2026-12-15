# Two qualifications that change the calculation

These are the phase lead’s spot checks of [Search](../search.md) and [Ordering](../ordering.md), accessed 15 December 2026. Block quotes preserve short selections. We rendered mathematical symbols in plain text and removed PDF line breaks. Interpretations and examples are ours. The authors have not reviewed or endorsed them.

## Which direction does the inequality run?

© Saman Ahmadi, Andrea Raith and Mahdi Jalili, [A Fast and Simple Algorithm for the Resource Constrained Shortest Path Problem](https://drops.dagstuhl.de/storage/00lipics/lipics-vol351-esa2025/html/LIPIcs.ESA.2025.97/LIPIcs.ESA.2025.97.html), ESA 2025, LIPIcs 351, article 97, DOI 10.4230/LIPIcs.ESA.2025.97. The HTML “Copyright and License” grants [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We read the queue extraction and “Lazy dominance check” paragraphs, Corollary 4 and Lemma 5 with its proof. The final sentence of the second paragraph under “Lazy dominance check” reads as follows.

> As a result, all prior expansions of v must have exhibited g-value no smaller than gₗ.

The article’s proof of Lemma 5 gives the opposite inequality for that cost. For arrivals at the same vertex the estimate h(v) is fixed. With a consistent heuristic, Corollary 4 puts extractions in nondecreasing order of f. Thus g₁ + h(v) ≤ g₂ + h(v) implies g₁ ≤ g₂ for an earlier extraction 1 and later extraction 2. At h = 3 and successive priorities 8 and 10 the costs are 5 then 7. The earlier label can replace the later one only if it also uses no more of *each* limited resource, assuming the same possible continuations. A cheaper arrival with no travel allowance left need not cover one that can still follow an edge.

Use the proof here. This appears to be a reversed phrase in the exposition. We have no evidence of an implementation error, an author correction or a failure of the stated lemma. Nor does the proof establish one universal rule for forgetting every previous visit in other searches.

## Which side of the insertion has to move?

Pat Morin, [Open Data Structures (in pseudocode)](https://opendatastructures.org/ods-python.pdf), edition 0.1Gβ. Read title and selected passages in §2.1.1 at PDF page 45 and §2.4 at PDF pages 54–55 including Figure 2.3. The [author’s site](https://opendatastructures.org/) explicitly covers book and source, with its licence link resolving to [CC BY 2.5 Canada](https://creativecommons.org/licenses/by/2.5/ca/). The selection comes from §2.4 immediately before Figure 2.3.

> If so, we shift the elements a[0],...,a[i − 1] left by one position.

The test is i < n/2 in a circular deque. The origin of the sequence can move around the array. For i = 0, the prefix is empty. Decrementing the origin and placing the item can therefore accommodate a new minimum without shifting existing items, given spare room. In §2.1.1 a contiguous sequence with fixed origin instead shifts the entire suffix at this position. The same descending stream has the same number of inversions either way. The sum of inversion counts measures existing entries moved only under a particular insertion policy. Resizing, locating the position and converting the wrapped result to one contiguous span are additional costs when applicable.

## Terms checked

Creative Commons, the two linked attribution deeds, “You are free to”, “Under the following terms” and attribution notes. These summaries allow sharing and adaptation with credit, attribution details and the licence link, without implying endorsement or restricting reuse. Changes are identified above. The deeds summarize the licences. We did not review the full legal codes or assume rights in other material that the works cite.
