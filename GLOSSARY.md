# Board Game Timer

Times a board game on a single phone so the group can see who plays slowly and which shared activities eat up the evening.

## Setup

**Game**:
One play-through, from Start to End game, with a fixed set of Players and Shared timers that can be adjusted mid-way.
_Avoid_: Session, match, round

**Player**:
A person taking turns in a Game, which has 1–10 of them. Each Player has a name and a Color, both unique within the Game (names ignoring case). A Player removed mid-Game keeps their recorded time and Turns (still part of Game time, and marked as having left in the Summary); adding them back by name continues from that time.
_Avoid_: User, participant

**Shared timer**:
A clock for common time that belongs to no Player, such as "fight" or "buying". A Game has 0–4 of them, with names unique within the Game (ignoring case). While one runs, the Current player is the interrupted Player that play returns to. The Shared timer that is running, or paused, is the one in play. Pausing a running Shared timer (from Settings) keeps it in play: resuming, a tap, or pressing its button continues it.

**Stretch**:
One continuous run of a Shared timer, from when its button was pressed until play leaves it. Pausing does not split a Stretch.
_Avoid_: Activity, segment, user

**Saved name**:
A Player name or Shared timer name kept on the phone so it can be picked for future Games. Colors are never saved.
_Avoid_: Roster entry, profile, account

**Guest**:
A Player whose name is used for one Game only and not kept as a Saved name.

**Color**:
The piece color a Player picks per Game, used to fill the Player area while they are current.

**Turn order**:
The cyclic sequence of Players (A → B → C → A …) that swipes move through. Can be changed mid-Game; afterwards the first Player in the new order is the Current player. A Game can have a single Player (playing alone); then swipes return to that same Player, and play switches only between them and the Shared timers.
_Avoid_: Seating, rotation

## Playing

**Current player**:
The Player shown in the Player area; swipes move relative to them. Being current does not mean their clock is running.

**Player area**:
The bottom three quarters of the game screen, showing the Current player, with the previous Player named on the left and the next on the right. Swiping and tapping happen here: swiping right to left, or tapping the right quarter, goes to the next Player; swiping left to right, or tapping the left quarter, goes to the previous one; tapping the middle half pauses or resumes.

**Activation delay**:
The 0.3 seconds after a swipe during which the new Current player is shown dimmed and gains no time. Swiping again within it skips that Player entirely. Tapping within it pauses on the new Current player before the Handover (the delay so far is Swiping time); the next tap resumes them at once and counts as the Handover.

**Handover**:
The moment the Activation delay ends and the new Current player's clock starts.

**Turn**:
A stretch of a Player's clock running, starting at a Handover to a different Player, when play returns to them from a Shared timer, or when play resumes after the Turn order is changed. Pausing does not split a Turn, and swiping back to the same Player before the Handover continues it.

**Swiping time**:
Time spent inside Activation delays, including ones started while paused. Belongs to no Player or Shared timer but is part of Game time.

**Paused time**:
Time while the Game is paused, including while the app is closed or hidden (which pauses the Game). Shown in the Summary but not part of Game time.

**Game time**:
The sum of all Players' time, all Shared timers' time, and Swiping time.
_Avoid_: Total time (ambiguous with a Player's total)

**Show times**:
A setting, off by default and remembered between Games, that shows clocks during a Game: the Current player's total and current Turn time, and each Shared timer's total (plus its current Stretch with 1–2 Shared timers). Off, only names are shown.

**GOA2 mode**:
A per-Game choice on New game (remembered for the next New game, kept by Play again) where the Player area is a grid of Tiles instead of one Current player. Tapping a Tile starts that Player's clock at once, with no Activation delay, as a new Turn; tapping the Player whose Turn is going on pauses or resumes it. Tapping a Tile during a Shared timer ends it. The Game opens paused with no Tile lit. There is no Change order: Players are fixed for the Game.
_Avoid_: Tap mode, grid mode

**Tile**:
One Player's square in GOA2 mode, filled with their Color while their Turn runs or is paused, tinted dark otherwise, and outlined while a Shared timer runs that will return to them. Tiles keep their places, in the Turn order from New game; holding a Tile for half a second and dropping it on another swaps the two (the Turn order changes, nothing else).

**Summary**:
The screen after End game listing each Player's total time, Turns and average Turn length, slowest first, followed by Shared timers, Swiping time, Paused time and Game time.
