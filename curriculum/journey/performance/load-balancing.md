# Load balancing

You’re picking pictures for a gallery. You click one thumbnail and a preview appears almost immediately. The next one sits there, grey. The one after that pops into focus while the grey one is still loading.

The gallery has two machines for resizing photos. The **load balancer** sends work to each machine in turn. A, B, A, B. Each gets half the pictures. One of them is also making a contact sheet, a grid of all the photographs.

Would you skip its turn?

## Take the fourth click

Start the clock when A begins the contact sheet. A new preview request arrives every second from 1 through 12. Call each preview by the second it arrived. A preview should appear within four seconds of its click. The contact sheet is due at second 20.

A machine works on one image at a time, in order. B takes a second per preview and would take four seconds for a contact sheet. A is running at a third of its usual speed. It takes three seconds per preview and twelve for the sheet.

There’s one last step. Each finished image goes into a shared database, which saves one image per second in the order it receives them. If two arrive together, the earlier click wins. The sheet counts as a click at zero. The machine is free to resize another photo immediately. The viewer gets the image only after the save. Ignore all other delays.

Here’s the state just as preview 4 arrives.

- A is working on the sheet. Preview 2 is waiting behind it.
- B resized preview 1 from 1 to 2. It appeared at 3. B resized preview 3 from 3 to 4. The database is saving it now.

**When would preview 4 appear if you sent it to A? How about B?** It’s due at 8. Take completions into account before assigning work at the same instant.

## Two possible finishes

A finishes the sheet at 12 and preview 2 at 15. Preview 4 would reach the database at 18 and appear at **19**. B can resize it from 4 to 5, just as the database finishes the previous save. It appears at **6**.

Taking turns is called **round robin**. It sends preview 4 to A. An alternative is to count how many replies each machine still owes, including requests waiting locally and images still being saved. Send new work to the machine with the **fewest outstanding requests**. At second 4 that’s B, with one against A’s two.

Neither rule knows how expensive a photo will be. When the counts tie, use the machine whose turn it would be under round robin, even if you skipped an earlier turn. That’s how preview 2 got stuck on A under both rules. At 2, A owed one sheet and B owed one preview. The counts looked identical.

With up-to-date counts and no cost to collect them, B gets every preview from 3 through 12. Preview 2 still arrives at 16. Once assigned, a job stays put. That’s eleven on time. Round robin sends every even number behind the sheet, so only six make it.

## A gallery with slower storage

Now each save takes three seconds. Keep A slow. At second 4, preview 1 is still being saved. B owes **two** previews. Where does preview 4 go?

To A under both rules. The first different choice comes at second 6. A owes the sheet and previews 2 and 4. B owes previews 3 and 5. Counting sends preview 6 to B.

Watch the sheet. It reaches the database at 12 either way. Saves run continuously from second 2. **How many images can the database save ahead of the sheet and still show it by 20?**

There’s time for six saves in those eighteen seconds. The sheet needs one of them, so at most five previews can go first.

| Routing | Previews ahead of the sheet | Sheet starts saving | Sheet appears |
|---|---|---:|---:|
| Round robin | 1, 3, 5, 7, 9 | 17 s | 20 s |
| Fewest outstanding | 1, 3, 5, **6**, 7, 9 | 20 s | 23 s |

That one extra image ahead of the sheet costs it the deadline. Did preview 6 benefit enough to justify the delay? Its save comes fourth, finishing at 14. It was due at 10. Even the **second** save finishes at 8, too late for preview 3, due at 7. Only preview 1 makes it in either run.

## Which rule would you deploy?

Here’s the full replay. Every job runs to completion, including late ones. A healthy A works at B’s speed.

| A | Time to save | Timely previews, round robin | Timely previews, fewest outstanding | Sheet finish, round robin / fewest outstanding |
|---|---:|---:|---:|---:|
| Healthy | 1 s | 11 of 12 | 11 of 12 | 5 s / 5 s |
| Slow | 1 s | 6 of 12 | 11 of 12 | 13 s / 13 s |
| Healthy | 3 s | 1 of 12 | 1 of 12 | 8 s / 8 s |
| Slow | 3 s | 1 of 12 | 1 of 12 | 20 s / 23 s |

I’d pay to track counts if the machines often differ in speed and saves keep up. With slow storage I’d keep round robin here and investigate the shared queue. Check that the right pictures arrive and the sheet is complete. A machine returning errors quickly can look wonderfully idle.

One last experiment before rolling it out. Keep one-second saves and a slow A, but let **B** take the sheet first and alternate from there. Round robin now delivers five previews on time and counting delivers six. The gain shrinks from five to one. Try different starting orders, image costs and delays in updating the counts before you count on that gain.

---

*Sources.* The [routing simulation](../../../research/extensions/performance.md#load-balancing) and its [independent replay](../../../research/extensions/review/performance.md#independent-checks-and-resulting-edits) supply the fictional gallery’s timing model. [Babbel and Rippling](../../../research/extensions/performance.md#reading-notes) describe production routing changes. Neither measured these two deadlines, and the tie rule belongs to the simulation.

[Performance and Scalability](README.md) · [Full sequence · Capacity planning →](capacity-planning.md)
