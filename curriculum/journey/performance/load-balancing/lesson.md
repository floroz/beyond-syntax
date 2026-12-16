# Load balancing

You’re picking pictures for a gallery. You click one thumbnail and a preview appears almost immediately. The next one sits there, grey. The one after that pops into focus while the grey one is still loading.

The gallery has two machines for resizing photos. The **load balancer** sends work to each machine in turn. A gets the contact sheet, a grid of all the photographs. B gets the first preview, A the second, B the third. Keep going and each machine will get half the previews.

Would you skip its turn?

## Take the fourth click

Start the clock when A begins the contact sheet. A new preview request arrives every second from 1 through 12. Call each preview by the second it arrived. A preview should appear within four seconds of its click. The contact sheet is due at second 20.

A machine works on one image at a time, in order. B takes a second per preview and would take four seconds for a contact sheet. A is running at a third of its usual speed. It takes three seconds per preview and twelve for the sheet.

There’s one last step. Each finished image goes into a shared database, which saves one image per second in the order it receives them. If two arrive together, the earlier click wins. The sheet counts as a click at zero. The machine is free to resize another photo immediately. The viewer gets the image only after the save. Ignore all other delays.

Here’s the state just as preview 4 arrives.

- A is working on the sheet. Preview 2 is waiting behind it.
- B resized preview 1 from 1 to 2. It appeared at 3. B resized preview 3 from 3 to 4. The database is saving it now.

**Send preview 4 to A or B. When would it appear on each path?** It’s due at 8. Pause new clicks while you trace it. Take completions into account before assigning work at the same instant.

<details>
<summary>Interactive experience · Send the fourth thumbnail to a machine</summary>

Freeze the gallery at click 4. Keep the sheet pinned above the thumbnails. Beside each machine put the image it’s resizing and its waiting images. Link them to a single line of database saves. Label every image with its origin and deadline, keeping those labels as it changes hands.

Choose A or B, then step through *Resize starts*, *Save starts* and *Displayed* for preview 4. Compare both paths against second 8. Isolate these first four clicks for this decision. Compute the fictional queue locally in the browser using the durations and tie rule above. Keep the times beside the thumbnail and offer a return to click 4.

</details>

A finishes the sheet at 12 and preview 2 at 15. Preview 4 reaches the database at 18 and appears at **19**. B can resize it from 4 to 5, just as the database finishes the previous save. It appears at **6**.

## How many replies do you owe?

Taking turns is called **round robin**. It sends preview 4 to A. You’d like a rule that can spot the opportunity on B without knowing how long an image will take.

Count how many replies each machine still owes. Include jobs waiting locally and images being saved. A is free to start another resize as soon as the sheet leaves for storage, but the viewer is still waiting for the sheet. Charge that job to A until it appears.

Send new work to the machine with the **fewest outstanding requests**. If the counts tie, use the machine whose turn it would be under the original alternating schedule. That’s B for odd previews and A for even ones, regardless of earlier choices. Assume counts are current and free to collect.

**Which rule would you use for the twelve clicks?** Start at zero and tally the images each machine owes up to click 4. Cross out a job only when it appears. Does counting send preview 4 where you wanted it?

Now let each save take **three seconds**. Start again and stop at the first click the rules send to different machines. Can that preview still make its deadline on the faster machine? Mark out three-second saves from second 2 to the sheet’s deadline at 20. How many previews can go ahead of the sheet?

<details>
<summary>Interactive experience · Replay twelve clicks against the sheet deadline</summary>

Lay out two copies of the gallery on the same clock, one per rule. Start with the sheet on slow A. At each click, finish any saves and resizes and show each machine’s outstanding replies by image number. Pause at click 4 for the reader to predict the dispatch before revealing it. Let the reader jump to *First different dispatch*, *Sheet ready to save* and *Sheet due*. Follow an image across both runs by selecting its number.

Change saves from one to three seconds. Redraw both histories from zero, aligning the shared storage rows at second 20. Mark how many complete saves can fit before the sheet must start. Let the reader compare the deadline of the first rerouted preview with its actual display time. Keep a list of dispatches, save order and timely previews. Use the same local queue rules through the last save, with a reset to one-second saves.

</details>

## Follow the image that changed sides

With one-second saves, the counts tie at click 2. A owes one sheet and B owes one preview. That’s how preview 2 gets stuck on A under both rules. It finally appears at 16.

At click 4, A owes two images and B owes only preview 3. Counting sends preview 4 to B. In fact B gets every preview from 3 through 12. Eleven appear on time. Round robin sends every even number behind the sheet, so only six make it.

Stretch saves to three seconds and look again at click 4. Preview 1 is still being saved. B owes **two** previews. Both rules choose A. The first different dispatch comes at 6. A owes the sheet and previews 2 and 4. B owes previews 3 and 5. Counting sends preview 6 to B.

The sheet reaches storage at 12 either way. Saves run continuously from second 2. There’s time for six saves in the eighteen seconds before the deadline. The sheet needs one of them, so at most five previews can go first.

| Routing | Previews ahead of the sheet | Sheet starts saving | Sheet appears |
|---|---|---:|---:|
| Round robin | 1, 3, 5, 7, 9 | 17 s | 20 s |
| Fewest outstanding | 1, 3, 5, **6**, 7, 9 | 20 s | 23 s |

Preview 6 takes the fourth save and appears at 14. It was due at 10. Its earlier trip to storage buys no extra timely preview and costs the sheet its deadline. Even the second save finishes at 8, too late for preview 3, due at 7. Only preview 1 makes it in either run.

## Which rule would you deploy?

Here’s the full replay. Every job runs to completion, including late ones. A healthy A works at B’s speed.

| A | Time to save | Timely previews, round robin | Timely previews, fewest outstanding | Sheet finish, round robin / fewest outstanding |
|---|---:|---:|---:|---:|
| Healthy | 1 s | 11 of 12 | 11 of 12 | 5 s / 5 s |
| Slow | 1 s | 6 of 12 | 11 of 12 | 13 s / 13 s |
| Healthy | 3 s | 1 of 12 | 1 of 12 | 8 s / 8 s |
| Slow | 3 s | 1 of 12 | 1 of 12 | 20 s / 23 s |

I’d pay to track counts if the machines often differ in speed and saves keep up. With slow storage I’d keep round robin here and investigate the shared queue. Check that the right pictures arrive and the sheet is complete. A machine returning errors quickly can look wonderfully idle.

One last experiment before rolling it out. Keep one-second saves and a slow A, but let **B** take the sheet first and alternate from there. That also switches the tie rule to A for odd previews and B for even ones. Round robin now delivers five previews on time and counting delivers six. The gain shrinks from five to one. Try different starting orders, image costs and delays in updating the counts before you count on that gain.

---

*Sources.* The [routing simulation](../../../../research/extensions/performance.md#load-balancing) and its [independent replay](../../../../research/extensions/review/performance.md#independent-checks-and-resulting-edits) supply the fictional gallery’s timing model. [Babbel and Rippling](../../../../research/extensions/performance.md#reading-notes) describe production routing changes. Neither measured these two deadlines, and the tie rule belongs to the simulation.

[Performance and Scalability](../README.md) · [Full sequence · Capacity planning →](../capacity-planning/lesson.md)
