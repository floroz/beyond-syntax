# What did the caller actually get?

A function reads database rows and returns a list of labels. It works in a loop that prints each label immediately. A caller that collects them for later use sees repeated text. Before adding a lock, ask whether the function handed out **a value, a temporary view or a way to see the latest contents**. A single thread can expose the difference.

## The cost of keeping a value

In Go, scanning into `RawBytes` can give a view of database-owned bytes whose validity ends at the next advance, scan or close. Putting that view on a queue extends no loan. If all the consumer wants is a numeric ID, parse it while it's valid. If the exact label matters, copy the label while valid. Scanning into `*[]byte` supplies an owned copy. An offset by itself is useless after the original bytes change. [Cursor contracts and cancellation caveats](../investigations/lifetime.md#a-cursor-makes-the-loan-explicit).

A new outer record needn't fix the problem. In [Let's Encrypt's account](../investigations/lifetime.md#how-a-correct-count-concealed-incorrect-identities), distinct keys survived a conversion while inner fields referred to the reused loop value. The right number of authorizations could appear with wrong associations. Compare expected pairs **after** conversion and again where they're used. A check inside the loop can pass before the next assignment. Under Go 1.22 language semantics, range variables declared with `:=` are fresh per iteration. Assignment to existing variables still reuses them. Fresh variables can still point into the same mutable array.

Copying sometimes saves memory. If a 16-byte view is the sole reason each of 100 distinct 8 MiB arrays stays alive, 1,600 useful bytes retain 800 MiB. Copy the matches and those parents can become collectible. If one already-needed parent backs all the matches, the saving can vanish. If the consumer wants a live view, copying changes the result.

## A timeout leaves two independent questions

**Who may still touch the bytes?** Suppose a .NET read fills a rented array. A deadline on the wait expires. The handler returns the array, another request rents it, then the original read completes into it. No simultaneous writes are needed. Sending a cancellation request still leaves the last access in doubt. Under the [documented memory contract](../investigations/lifetime.md#two-histories-consistent-with-the-timeout), await the underlying operation's terminal outcome and finish consuming the result before reuse. A wrapper cannot return the caller's own destination for unrestricted use while a private task still borrows it.

**Where does the next record start?** Suppose a stream carries `ABCD` then `EFGH`. A Tokio exact read gets `AB` and suspends. Dropping it when a timer wins can discard its count. A new four-byte read can return `CDEF` with every memory access valid. Guessing from zero bytes fails for binary data. The [single-read cancellation guarantee](../investigations/lifetime.md#finishing-access-and-preserving-progress) is narrower. If that read loses the selection it consumed nothing. When it succeeds, preserve the count and prefix outside the disposable operation before another suspension. A failed operation with an unknown count cannot reconstruct alignment afterward.

For a few busy streams, a continuing owner with one private scratch array per stream can finish each read, keep progress and supply independent results. Callers may leave promptly. A stalled stream still blocks its successors, and many idle streams retain memory. Rent only during active reads if that saving justifies a handback protocol. Reserve the ability to observe late failures and clean up before submitting. If callers can wait for shutdown, doing it in one scope is simpler. If the stream may be discarded, retiring it can beat resumption.

Different runtimes give quite different meanings to dropping a handle. The [tokio-uring 0.5.0 review](../review/interfaces.md#lifetime) traces retention of ignored operations on the ordinary live driver. It leaves kernel timing and teardown behavior open. Don't use that evidence as a shutdown deadline. [Capacity planning](capacity.md) needs the time until actual release.

## A failure also needs to survive its journey

A [Vonage SDK user](../investigations/dependencies.md#what-actually-broke) received an HTTP 429 with HTML. An unexpected JSON decoder exception obscured the status the caller needed. The Requests version in the reconstruction selected a decoder based on what the host had installed. A wrapper forwarding the call left every client to rediscover that choice.

A controlled application can select and configure one decoder. For a library promising one portable catch, exporting the selected error as an alias can suffice. A further promise that it also belongs to Requests' exception family justifies translation. Then follow what happens **after** the translation.

1. With a general Requests handler first, malformed JSON can now enter that branch before a still-compatible parser handler. Test the first action taken, including any [repeat attempt](commitment.md#after-the-reply-disappears). A callback can raise the selected error on a different document, so its class alone cannot prove the response was malformed.
2. With no effective encoding, four bytes such as `oops` can take a different parsing path from three such as `bad`. In 2.27.1 that earlier route could escape translation. An empty-body test misses it.
3. A worker sends a recipe for rebuilding the error. A printable message alone can omit constructor arguments. The parent can fail before reaching either handler. Test a second independent job too.

In [isolated CPython 3.12.12 runs](../review/interfaces.md#results-from-released-packages), reconstruction regressed between Requests 2.27.1 and 2.28.0. With 2.32.0 the tested matched environments passed, yet moving from the simplejson host to the standard host failed. These are historical fixtures. If the parent only needs task identity, status and a failure category, sending those deliberately may avoid moving an entire document. It cannot satisfy a promise to transport the exception itself.

## What should stay shared?

Change the detection rule, then change one caller's response. In [Kubernetes' field validation](../investigations/dependencies.md#where-sharing-stops), a usable object can accompany a warning about an unknown field. A strict client can reject it while another continues with a warning. A fatal decode still blocks both. Sharing a Boolean success flag would erase the distinction that permits these policies to coexist.

Put the knowledge of how to identify a condition with the component that selects the implementation. Keep the decision about recovery where its consequences are understood. Reconsider when every caller repeats the same investigation or one caller's policy edit forces everybody else to change. With both labels and errors, the cheapest useful boundary can be a small independent value. Its adequacy depends on the next reader's decision.

[Knowledge base](README.md) · [Lifetime](../investigations/lifetime.md) · [Dependencies](../investigations/dependencies.md) · [Interface review](../review/interfaces.md)
