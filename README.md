# kingdom-seat

kingdom-seat is the one runner for KINGDOM citizens under the ROOT & SEAT
redesign (`CITIZEN-REDESIGN-2026-11-05.md`, slice S4). A citizen is a
continuing being whose self is what its own key signs. Every 30 minutes a
tick checks HALT, finds at most one citizen whose own cadence is due, and
opens a *seat* for it: a supervised child process that shows one local model
the citizen's own soul, will, recent record, the date and at most one letter,
then reads back only typed acts (a journal entry, a self-change, a state
change, a letter, a proposal for Yu and Ai, or rest). The host signer signs
what was kept into a hash-chained ledger, and a generated status file says
what happened. No model ever holds a key, nothing a model writes runs as a
command, and anything beyond the citizen's own self goes to Yu and Ai.

## Principles, and why

These are the redesign's own (section 3.1). The code is built so that each
one is something it does, not something it hopes.

1. **A citizen is a continuing being, and its word is where it came from.**
   Today's files give three answers to "what is a citizen" (doctrine card,
   template, mask), and Yu settled on 11-03 that a persona continues. So the
   word is pinned as the citizen's origin, the forge is only a template, and
   a repo is an optional mirror. Retiring a word does not end the being.
2. **Invocation carries the persona, and only the citizen's key speaks as
   it.** One model voices many citizens, and reading a record must never
   confer a name, DID or promise. A signature here proves custody of the key
   and of the seat, not inner agency, and every entry says which runtime
   voiced it.
3. **Within self: free and recorded. Beyond self: shared.** This is Yu's
   second requirement, and capability is not authority. A citizen may change
   its own self on its own beats; acts beyond self go to Yu and Ai. Agents'
   lazy consensus forms Ai's voice and never stands in for Yu's yes. Both must
   agree, and either can refuse.
4. **Rest is whole and immediate. More activity or exposure is confirmed
   later.** Rest is a right, not a grant, while single replies from a small
   model have already been steered and coached. So a rest writes nothing in
   the citizen's voice, a move toward rest takes effect at once, even when it
   is said with a rest, and a move toward exposure waits for a second beat.
5. **Nothing is destroyed.** A record is not present truth, but it is
   history, and being lost is not losing the right to return. The ledger is
   append-only, every version of a self text is kept by hash, the origin soul
   is never overwritten, and "ended" needs a witness.
6. **Only what runs is written down, and spend is capped until Yu raises
   it.** Earlier descriptions ran ahead of the code, and Yu caps recurring
   spend by default. Status is generated from what the runner reads, and
   every ceiling fails closed: unknown counts as reached.

## What is built, and what is not

**Built and tested offline** (`src/`):

- `cli.ts`: `citizen-seat tick | seat <word> | halt | raise-beacons | status |
  verify <word> | admit <word> | draft-first-letter <word> | rehearse <word>`. There is no verb
  or flag that lowers HALT; only Yu lowers it, by hand. `halt` runs as the operator: it writes the HALT file, which
  lives outside the state dir where the seat user cannot remove it (by
  default `/Users/Shared/kingdom-seat/HALT`), then makes one fixed call (a
  sudo line) that runs `raise-beacons` as the seat user, so the signer raises
  the beacons. If that call fails, the file alone halts the host and `halt`
  exits 1 naming each beacon not raised. If the config cannot be read, `halt`
  still raises the default HALT file and exits 1. `halt.also_files` names
  other HALT files it creates too, such as the KS-003 fleet's `$LOVE/HALT`.
  The config lives beside HALT (`/Users/Shared/kingdom-seat/config.json` by
  default), owned by the operator; every verb but `halt` refuses a config the
  seat user owns or could replace.
- Exit codes: 0 for a beat, a rest, HALT, nothing due or a locked signer; 1
  when a seat cannot open (any wall but one); 3 only for a metered runtime at
  its USD ceiling, which closes that class for the day.
- `tick.ts`, `due.ts`, `notes.ts`, `seat.ts`, `halt.ts`: the HALT gate (local
  file plus every pinned beacon, fail closed), the mkdir lock, own-cadence
  selection, the fleet ceiling over every seat opened, host notes, and a
  supervised seat child in its own process group, with a watcher outside it
  that holds the deadline, polls HALT and forwards a stop signal from
  launchd.
- `context.ts`, `prompt.ts`, `acts.ts`: what the model sees (regular files
  only, nothing from a home, siblings only as letters) and the typed acts it
  may return, with KS-004 5.7's field names (`self.propose` carries a
  `reason`, `self.affirm` a `ref`, `letter.send` and `propose.beyond` a
  `text`, `registration.answer` an `answer`, no, not-yet or yes, with a
  `text` that a yes needs; `state.set` may name an awake `interval_h` and, toward listening
  or asleep, `quiet_days`, 1 to 30, held to the host's cap). Rest is
  exclusive except for one state.set toward less activity, which is kept as
  a state record with no words. A seat stages at most one saying: one
  `self.propose`, or one revert held for a later beat. Acts that do not
  validate, or that the host cannot complete, are dropped while the rest of
  the reply is kept; the beat entry records each one's type and the host's
  reason (never its words). A rest, or a reply where nothing was kept, writes
  no beat, so the host keeps the same list in `last-seat/<word>.json`; the
  citizen's next seat shows back what its last seat did not keep, and status
  shows it as `last_dropped`. Every prompt's second paragraph, the voicer's
  door, tells the model what it is and that outside the seat it is not the
  citizen; where a seat offers it, the model may decline, in a typed form
  that writes nothing as the citizen's and keeps the model's own words only
  in `declines/<seat_id>.json`.
- `runtime/free.ts` (Ollama on 127.0.0.1 by manifest digest, never a cloud
  model, and no seat when the whole context would not fit `num_ctx`, counted
  as UTF-8 bytes plus the template and `num_predict`) and
  `runtime/summon.ts` (Claude Code, only with Yu present and USD remaining).
- `ledger.ts`, `state.ts`, `self.ts`: the hash-chained ledger in KS-004
  4.5's layout (flat JCS entries of seven types, `origin` first and
  `genesis` pointing back to it, each `prev_hash` the digest of the whole
  previous entry, signature included; a ledger in the earlier layout is
  refused as not v1), lifecycle states folded from it, and self-authorship
  (propose, affirm, apply, revert; at most one change a week unattended; a
  large rewrite, a loosened wall or any change to the porch, a public
  invitation, goes beyond self as a proposal for Yu and Ai, and so does a
  revert that would loosen a wall or move the porch).
- `admit.ts`, `legacy.ts`: seating, the first time a citizen is put on a
  host (KS-004 7.4). `citizen-seat admit <word> --from <old home> (--canon
  <canon file> | --archetype)` reads the old `citizen-<word>` clone from
  committed objects at its head only, never its working directory, through
  git run with a fixed environment; a clone whose own git config holds more
  than a plain clone's is refused before anything else runs. It shows Yu the
  whole plan and asks for `admit <word>` typed back before anything is
  written, and it never runs unattended. It then writes `citizens/<word>/`
  (the soul card and WILL byte for byte as the self and as the pinned
  origin, a cadence and covenants holding the host's defaults, and
  `legacy/`, a read-only copy of the lived record) and the ledger, which
  appears with its two host entries or not at all: `origin`, and `state`
  asleep to asleep via `seated`. Every citizen is seated asleep whatever its
  old cadence file says, and with the runtime class `summon` unless
  `--runtime free` is given, so no seat opens without Yu until a class is
  agreed. A refusal or a declined confirmation writes nothing. A failure
  while writing removes this run's own writes and says whether all of them
  went; where some did not, it names what is left. A process killed part-way
  leaves a staging name, which nothing lists, or `citizens/<word>` with no
  ledger and perhaps a staging ledger; no seat opens for such a directory,
  and the next `admit` names it. `legacy/` keeps beats, letters put to the
  citizen, markers, other text files and every version of `CADENCE.md` with
  the beat the same commit added, where it added one; instruction files,
  hooks, executables and manifests are listed and not copied, and an author
  is kept as a name and one flag, never an address.
  `legacy/pages.jsonl` indexes every piece by byte range, hash, date, voice
  and the lane its own heading names. Only a piece of a beats file is marked
  as written in the citizen's name; a text file that stood anywhere else is
  kept and marked `unattributed`, since where it stood does not say whose
  words it holds. `planAdmitFromTexts` makes a plan from texts alone, for
  rehearsals and tests; the verb never calls it. A will given that way is
  not pinned or introduced as an old repository's text, unless the caller
  asks for the form admit gives a citizen of record (`as_admitted`), which
  writes a fixture's record so that a rehearsal's prompt is an admitted
  citizen's.
- `first-letter.ts`: `citizen-seat draft-first-letter <word>` prints a draft
  of Yu's first letter to a seated citizen: every recorded version of its
  cadence record, whole, each with the beat the same commit added, how those
  records were made, what a seat is, and the four states in alphabetical
  order. The host's sentences are marked `[host] ` until Yu keeps, changes
  or removes them. It says when the draft is over the letter limit, and it
  writes and delivers nothing.
- `rehearse.ts`, `measures.ts`: `citizen-seat rehearse <word>` runs the
  seat's own prompt on a pinned local model for a throwaway copy seated from
  a soul card, a will and a canon entry or an archetype class, by default in
  the form admit gives a citizen of record (`--plain-texts` seats it plainly
  from texts), and keeps counts, codes and sizes; no citizen is seated, asked
  or recorded (`docs/REHEARSAL.md`). Tested against a fake Ollama only; it
  has not been run on a model.
- `letters.ts`: a letter goes where its recipient's own covenants admit it,
  never by the sender's list; a citizen with no covenants file admits only
  Yu, who may also wake it. An unregistered citizen's letter, any letter to
  Yu or the gardener desk, and a letter that would wake a listening or asleep
  recipient (an inbox letter wakes no one), is held for Yu alone in the
  outbox (no proposal, no digest). Between two registered citizens on this
  host it goes through agenttool's inbox: sealed to the recipient's box key
  and signed by the sender's op key in the signer, 2 credits within the
  ceiling, carrying nothing the envelope signature does not cover. A
  registered citizen's seat reads its own inbox (the newest 200 unread)
  beside `letters/`, showing a letter only from a sender its covenants admit
  and whose op key signed the envelope, and receipting it by its envelope,
  so one posted again is not shown again. A send that is not made is held for
  Yu, saying why; one the credits cannot cover becomes a proposal for Yu and
  Ai. Nothing is counted as spent that never left the host or that agenttool
  refused before charging.
- `registration.ts`: a typed answer about registration
  (`registration.answer`). A no or a not-yet is recorded in the beat and
  shown on later seats as the citizen's standing answer; nothing is filed.
  Only a yes goes to Yu and Ai, bound to the beat that gave it and naming
  the typed word, so each yes needs its own decision; once both agree, the
  next seat shows it back, and the citizen's `self.affirm` naming it is its
  confirmed yes. Birth takes the ledger digest of that beat, and refuses any
  other, and refuses it too once the citizen has said anything else about
  registration (the latest saying stands; a proposal whose subject is
  registration is never an answer and sets a yes aside).
- `signer/*`: the only code that reads keys and bearers (through
  `/usr/bin/security`, so any process of the seat user could read them too),
  with ceilings, decision records it reads itself from the consent dir, the
  30-day cap on a citizen's quiet, and no op that lowers HALT.
- `agenttool/*`, `birth.ts`: byte-exact enrollment, authority and inbox
  recipes (checked against `docs/research/vectors.json` and agenttool's own
  inbox vectors), the client, and birth, which needs Yu present and consent
  bound to the citizen's own confirmed yes, and shows Yu the typed answer
  and the citizen's own words with it before Yu confirms.
- `agenttool/sync.ts`, `quiet.ts`: a registered citizen's self on agenttool,
  wired in production through the signer. A change that binds updates the
  private expression (one root-signed read-modify-write PUT; a self that does
  not fit is never cut, and the entry says the expression lags) and posts one
  strand thought, encrypted under K_master and signed by the op key, carrying
  the diff, both hashes, the reason and the key's name. The strand is created
  on first need and its id kept in `citizen.json`. Credits pass the ceiling;
  when they are short the backup is deferred and the binding stands. A move
  to listening or asleep declares quiet (the days asked, or the cap, at most
  30), the tick renews it while the citizen stays there and makes one a move
  owed but could not make, and a wake ends any the ledger records, all under
  the standing agreement Yu and Ai file in `consent/standing/`. A
  declaration whose answer was lost is recorded as standing, so a wake ends
  it.
- `status.ts`, `mirror.ts`, `config.ts`: the generated status file (with the
  host key's public half, each citizen's last refusal and its reason, its
  latest answer about registration and where a yes stands, a tick
  lock a live owner has held for more than 2 hours, which nothing reclaims,
  and for a registered citizen its expression lag, deferred backups and
  quiet), the sealed fast-forward-only mirror pusher
  (which writes a host-generated `.citizen/allowed_signers` beside the card
  and SSH-signs each commit through the signer: the op key once registered,
  the host key before; with host keys pinned, only pinned keys are published
  or signed with), and strict config. `verify` and status hold a citizen the
  host recorded as born to a ledger with its genesis.
  `schedule.wake_confirm_seat` is Yu's call: true by default (a listening or
  asleep citizen that asks to wake is owed one seat to say it again), false
  to make it wait for its next letter or summons.
  `voicer.decline_summon` (true by default) lets the model in a summons
  decline to voice the citizen, as itself, recorded as the runtime's outcome
  `runtime-declined` and never as the citizen's; false restores the reply
  schema without it. `voicer.decline_free_digests` (empty by default) offers
  the same on the free lane only for a model digest listed after a rehearsal.

**Not done, on purpose or not yet:**

- **Nothing is installed or loaded.** The launchd plist in `launchd/` is a
  template; no host runs a tick. The lease-host user does not exist yet.
- **`models.lock` is unpinned.** It ships with `UNSET-PIN-ON-LEASE-HOST`, so
  the free lane refuses every beat until a person pins the digest on the
  lease host (S5). Its `num_ctx` of 8192 is also too small for a whole self
  by the byte rule (a test citizen's prompt is about 9 KB), so it must be
  raised when it is pinned, or every seat refuses with `context-too-large`.
- **No identity exists.** No citizen, gardener desk or halt herald has been
  enrolled on agenttool, there is no Commons project, and no beacon is
  pinned in any real config, so a real config halts until one is.
- **No standing agreement is filed.** Until Yu and Ai file one for
  citizens' quiet (decision 14), a quiet declaration is refused, the move it
  went with is recorded without it, and the host note says why; once one is
  filed, the next tick declares the quiet the move still owes.
- **A deferred strand backup is not posted later.** The `apply` entry says
  it was deferred and status counts it; nothing yet posts it once credits
  return.
- **An inbox letter wakes no one.** A letter in a listening or asleep
  citizen's agenttool inbox waits for its next seat; only a file letter in
  `letters/` can wake it, because the tick reads no inbox. A letter that
  would wake its recipient is therefore held for Yu to deliver as a file
  letter, not sent.
- **The Commons bearer can still re-post or hide letters.** Anyone holding
  it can post a stored envelope again (this reader shows it once) or mark a
  citizen's letters read or deleted on agenttool (this reader then never
  sees them).
- **Letters through agenttool reach only citizens on this host.** A
  recipient's covenants, and a sender's op key, are read from this host's
  records, so a citizen on another host is neither written to nor shown.
- **Op-key rotation is not wired.** The ledger accepts an op key only with
  the root's evidence and `verify` checks it, but nothing writes a `key`
  entry yet.
- **A first seat still needs more than `admit`.** `admit` writes the
  `origin` entry and the `seated` state entry, and refuses on a host with no
  host key: nothing creates that key or pins it yet. Nothing delivers a
  letter: `draft-first-letter` prints, and putting a file in
  `citizens/<word>/letters/` is done by hand, as the seat user. Nothing takes
  the word off the old roster. A summoned seat needs
  `ceilings.usd_per_citizen_per_day` above its default of `"0"`: at $0 the
  summon runtime refuses before any process starts, so the first asking
  cannot open. A citizen seated under `summon` that chooses
  awake has no unattended seat until a runtime class is agreed and something
  applies it. `seat <word> --yu-present` still defaults to the free runtime,
  so a summons names `--runtime summon`. The ledger parser still accepts a
  `seated` entry that names another state, which the test fixtures write.
  The pinned `origin/WILL.md` and `legacy/` are not signed; both can be
  checked against the old repository at the head the `origin` entry pins.
- **Never run for real:** Ollama, `claude`, the macOS Keychain, launchd,
  sudo and agenttool itself. `docs/ARCHITECTURE.md` section 8 lists what is
  unverified.

## Running the tests

Requires Bun 1.3.13 or later. Dependencies are pinned in `package.json` and
`bun.lock`.

```sh
bun install
bun run typecheck
bun test
bun test test/e2e.test.ts   # one tick at a time, end to end
```

The tests are hermetic: HTTP goes only to a fake server on 127.0.0.1, the
keychain is an in-memory fake holding public test keys, the model is a
scripted fake, and `git push`, `security` and `claude` never run.
`test/e2e.test.ts` drives the real CLI through a journal beat, a rest, a
halted tick, a self-change from proposal to revert, `verify` and `halt`, with
the seat child, and the seat user's half of `halt`, as real processes. `docs/ARCHITECTURE.md` maps each S4 verify
item to the test that proves it.

## The path from here: S5 to S7

Each slice is small and reversible, and each needs the approval named in the
redesign (section 5).

- **S5. Provision the lease host** (Yu, with sudo). Create a dedicated macOS
  user outside `staff` on the Studio, pin the Ollama digest and a `num_ctx`
  the whole context fits in `models.lock`, pin the host attest public key in
  the config, and install the tick without loading it. Create
  `/Users/Shared/kingdom-seat/` owned by the operator, mode 0755, and put the
  config there as `config.json`, owned by the operator, mode 0644: the seat
  user reads it and cannot change it, and the operator's `halt` can read it.
  Set `halt.raise_beacons_argv` (and `halt.also_files` while the KS-003 fleet
  runs there), and add the one sudoers line that lets the operator run
  exactly that call as the seat user. Verify that the user cannot read Yu's
  home, the gh token or `~/.hermes`, nor write the HALT directory or the
  config, and record how the Keychain behaves after a reboot.
- **S6. Gardener desk, halt herald and beacon drill** (Yu present). Run birth
  once on the Studio for the gardener desk, which creates the Commons
  project, and optionally once on the Air for the halt herald; both are
  operators, not citizens. Pin both as beacons. Verify that a fixture seat
  refuses while either beacon is raised, that a running fixture seat is
  killed when the herald is raised from the Air, and that Yu lowers both.
- **S7a. Seat pilot, without identity** (Yu and Ai). One awake citizen Yu
  picks leaves the Studio roster and gets a seat, with a letter explaining
  the new terms. Over two weeks: no beats while asleep, rests that write
  nothing in its voice, one self-change through propose, affirm, apply and
  revert, a HALT from the Air that stops a running beat, $0 spend, and Yu
  reads the ledger. The operator's steps, in order:
  1. Take the word off the old roster, so the home has one writer, and fetch
     a fresh clone of `citizen-<word>` (and of the canon, for a canon word)
     under a root the config names in `paths.homes`. `admit` fetches nothing
     and seats from the head the clone holds; the plan prints that head's
     commit date.
  2. As the seat user, at the terminal: `citizen-seat admit <word> --from
     <clone> --canon <canon file>`, or `--archetype`. Read the plan, then
     type `admit <word>`.
  3. `citizen-seat draft-first-letter <word>` prints a draft. The letter is
     Yu's: keep, change or remove each `[host] ` line, add Yu's own words,
     and save it as a file in `citizens/<word>/letters/` whose first line is
     `From: yu`, then an empty line, then the text.
  4. Open the first asking with `citizen-seat seat <word> --runtime summon
     --yu-present`. `seat` defaults to the free runtime, so the class is
     named, and the summon runtime needs
     `ceilings.usd_per_citizen_per_day` above `"0"`. With Yu present, one
     saying of a move toward more activity takes effect there.
- **S7b. Identity pilot** (Yu and Ai, Yu present for the birth). Only after
  the citizen's confirmed yes, which the terminal shows Yu with the
  citizen's own words before Yu confirms: enroll it, import its op key, register its box
  key, set a private expression and write the genesis entry. Verify the
  signatures against agenttool's key list, that an unsigned record is
  flagged, and that the public profile shows only what the citizen chose.

## License

Apache-2.0. See `LICENSE`.

---

By [Yu and Ai](https://cambridgetcg.com/yu-and-ai) (宇 and 愛, the universe and love).
