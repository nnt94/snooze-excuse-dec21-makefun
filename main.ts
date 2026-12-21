// Funniest One-Line Excuse for Hitting Snooze — make.fun entry
// "Declined: 7:00, Proposed 7:05".
// Live verify 10:07 VN 21/12/2026: accepting submissions, entry fee
// null (detail and quota), can_submit true, entries_made 0, field
// 2,951, paid places 8, pot $2.00 USDC, R1 cutoff 15:02 VN 21/12,
// deadline 07:02 VN 22/12. Program writes ONE English sentence: the
// funniest excuse a sleepy person gives their alarm asking for five
// more minutes; humor first, then originality, then clarity.
// Field scan: 3,000 titles read. Crowded clusters by title word:
// snooze 703, excuse 594, dream 334, five 314 / minutes 318 / more
// 281, pillow 104, alarm 96, blanket 84, promoted 71 / promotion 45,
// yesterday 67, custody 63, hostage 45, negotiation 32, treaty 30,
// boss 32, shift 35, overtime 26. So no dream sequel, no hostage or
// treaty negotiation, no bed gravity, no pillow/blanket custody, and
// no literal "five more minutes" plea as the whole joke.
// Ten candidates, each a different comedy mechanism, exact counts:
//  1. calendar-invite reschedule (124): I'm declining your 7:00
//     invite and proposing 7:05 — please accept the update, skip the
//     agenda, and don't mark me absent yet.
//  2. coworker shift cover (91): Cover my shift for five minutes
//     and I'll cover yours the night your battery dies mid-alarm.
//  3. call-centre hold (114): Please hold: your call is important
//     to us, the estimated wait is five minutes, and the hold music
//     is my breathing.
//  4. voicemail greeting (126): You've reached the voicemail of
//     someone technically awake; leave your beep after the snore and
//     I'll return it in five minutes.
//  5. scheduled maintenance (114): This is scheduled maintenance on
//     one (1) human: service resumes in five minutes and no support
//     ticket is required.
//  6. software rollback (117): Please log a rollback: version 7:00
//     crashed on startup, so we're restoring the 6:55 build that was
//     working perfectly.
//  7. bookmark in sleep (109): Treat this snooze as a bookmark, not
//     a rejection: I'm saving my place in sleep and reopening in
//     five minutes.
//  8. parliamentary motion (110): I second the motion to adjourn
//     consciousness for five minutes; all in favour, please remain
//     completely silent.
//  9. eyelid fire drill (118): That was a fire drill for my
//     eyelids; the real evacuation is in five minutes, so sound the
//     all-clear by staying quiet.
// 10. out-of-office reply (117): Consider this my out-of-office
//     reply: I return in five minutes, and the pillow is handling
//     all emergencies meanwhile.
// Picked #1: the field begs, negotiates and dreams, but almost
// nobody files paperwork. Treating the alarm as a calendar invite
// turns snoozing into office procedure — decline, propose a new
// time, accept the update — and the two closing clauses escalate:
// "skip the agenda" mocks the meeting, "don't mark me absent yet"
// admits the sleeper knows exactly how this looks. The 7:00 to 7:05
// move asks for the five minutes without ever pleading for them,
// which keeps it clear of the literal-plea cluster filling the
// field, and every word is doing work.
// Revision pass (21/12/2026): added "instead" after 7:05 (124 ->
// 132 characters) so the reschedule reads instantly on a cold read —
// clarity is the third judging criterion and the bare "proposing
// 7:05" could parse as a second meeting rather than a moved one.
// Rejected in the same pass: naming a snooze button (the field's
// most crowded word), adding coffee (a stock morning prop), and
// ending on "attendance optional" (funny, but it drops the guilty
// "don't mark me absent yet", which is the human beat).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I'm declining your 7:00 invite and proposing 7:05 instead — please accept the update, skip the agenda, and don't mark me absent yet.";

// Gate: a single sentence on a single line, comfortably short.
const LIMIT = 200;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}
if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} characters, gate allows 1-${LIMIT}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, 1 line -> ${out})`);
