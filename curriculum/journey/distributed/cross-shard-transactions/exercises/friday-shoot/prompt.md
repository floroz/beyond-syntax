# Place Dock’s 25 minutes

Create a local no-props `Exercise.tsx` beside this brief for the overlap query in [Cross-shard transactions](../../lesson.mdx). Cedar needs Actor 7 from 16:00 to 17:30. Both stages begin free. Both crews write each actor and stage pair atomically. Show how moving Dock and changing when the checks run alter the result.

Label Actor 7’s diary on Cedar’s shard and show Dock’s requested time. Place the requests on a shared Friday schedule from 16:00 to 18:00. Shade exactly the intersection. Let the reader slide Dock’s start in five-minute steps from 16:00 through 17:35, keeping its 25-minute duration. Align the slider thumb with the request’s left edge. Compare a serial run where Cedar finishes booking before Dock checks with a run where both check an empty diary before either writes and the database never rechecks. Show the outcome for both Dock claims and explain what the crews saw. Make rejected requests distinct from bookings.

Start at 17:20 with Cedar first. Ten minutes overlap, so Dock saves neither claim. At 17:30 both fit with no travel time. At 17:00 the full 25 minutes overlap. Letting both crews check first can confirm two complete bookings for one actor at once. Make the time and both decisions available by keyboard and in text. Keep the 320 px layout legible, with a live result and motion-free updates when preferred.
