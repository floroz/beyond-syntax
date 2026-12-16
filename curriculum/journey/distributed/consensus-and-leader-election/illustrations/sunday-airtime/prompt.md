# Sunday on three servers

Create a no-props `Illustration.tsx` here for the first section of [Consensus and leader election](../../lesson.mdx). The reader has followed the station’s three numbered steps. Show the difference between saving, committing and applying a request without introducing another election.

Draw three fixed rows of station records in ink on paper. Keep the last log slip and the Sunday 10:00–11:00 calendar side by side for A, B and C. Begin with 41, Concert, term 7 on A and 40, term 6 elsewhere. Send a copy to B. Only when B’s receipt returns may A count the majority and commit. Then move the booking onto A’s calendar and confirm it to the producer. Lose the commit notice before B can apply it. End with two identical concert slips and exactly one occupied hour. C stays unchanged.

Use shared Sequence playback, a description and captions that work independently of color or motion. At 320 px a reader should still see all three calendars. Check back, next, replay and reduced-motion stepping. The example uses three fixed Raft voters, reliable local storage and the loss pattern in the lesson.
