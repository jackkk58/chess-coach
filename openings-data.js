// The opening library: every line, note and quiz question.
/*DATA: one move per row, then its note. "from" reuses that many moves of the first line.*/
export const OPS=[
{id:'italian-game',n:'Italian Game',side:'w',lv:'Beginner',about:'White aims a bishop at f7, develops quickly and castles. It is the friendliest way to learn open positions, and still played at the very top.',plans:['Castle, then prepare d3–d4 with c3 and Re1.','Bring the b1 knight round to g3 via d2 and f1.','Watch f7: a knight on g5 and the c4 bishop can both hit it.'],trap:'After 3...Nd4?! do not grab the pawn with 4.Nxe5? because 4...Qg5 hits the knight and g2. Just play 4.Nxd4.',L:[
['Quiet main line',0,`e4 Claims the centre and frees the queen and king's bishop.
e5 Black takes an equal share of the centre.
Nf3 Develops with a threat: the e5 pawn is attacked.
Nc6 Defends e5 with a developing move.
Bc4 The Italian bishop. It points straight at f7, Black's weakest square.
Bc5 Black mirrors the idea and eyes f2.
c3 Prepares to push d4 with a pawn ready to recapture.
Nf6 Develops and attacks e4.
d3 Protects e4 and keeps the position solid. The d4 push can wait.
d6 Protects e5 and opens the c8 bishop.
O-O The king is safe and the rook joins in.
O-O Black does the same.
Re1 Supports e4, so a later d4 has more force.
a6 Gives the c5 bishop a retreat square on a7.
Bb3 Steps out of the way before Black gains time with ...Na5 or ...b5.`],
['Fried Liver Attack',5,`Nf6 The Two Knights Defence. Black attacks e4 but leaves g5 unguarded.
Ng5 Breaks a rule for a reason: knight and bishop both hit f7.
d5 The best answer, blocking the bishop.
exd5 Takes the pawn and attacks the c6 knight.
Nxd5 Natural but risky. 5...Na5 is the safer move.
Nxf7 The sacrifice. The knight forks queen and rook, so the king must take.
Kxf7 Black accepts and the king is dragged out.
Qf3+ Checks and attacks the d5 knight for a second time.
Ke6 The only way to hold the knight, but the king is stuck in the centre.
Nc3 Attacks the pinned knight again. White has a strong attack for the piece.`],
['Evans Gambit',6,`b4 Offers a pawn to pull the bishop away and win time.
Bxb4 Black accepts.
c3 Hits the bishop and prepares d4.
Ba5 A common retreat that keeps an eye on c3.
d4 The point: a big centre arrives with speed.
exd4 Black takes a second pawn.
O-O White castles rather than recapture. Fast development is worth the pawns.`]]},
{id:'ruy-lopez',n:'Ruy Lopez',side:'w',lv:'Improver',about:'The bishop goes to b5 to lean on the knight that guards e5. The pressure is slow but lasting, and it teaches patient play better than any other opening.',plans:['Build with c3 and d4 for a strong pawn centre.','Move the b1 knight to d2, f1 and then g3 or e3.','Keep the light-squared bishop. It often leads the later kingside attack.'],trap:'Watch for the Noah\'s Ark trap. If Black has ...b5 and ...d6 in, an early d4 can let ...c5 and ...c4 shut in your b3 bishop.',L:[
['Closed main line',0,`e4 Takes the centre.
e5 Black matches it.
Nf3 Attacks e5.
Nc6 Defends e5.
Bb5 Pressures the defender of e5. This is the Ruy Lopez.
a6 The Morphy Defence, asking the bishop to decide.
Ba4 Keeps the pressure. Taking on c6 is another option.
Nf6 Attacks e4.
O-O Lets e4 go for now. White gets it back with active play.
Be7 The Closed Defence. Black prepares to castle.
Re1 Protects e4, so Bxc6 followed by Nxe5 is now a real threat.
b5 Ends that threat by pushing the bishop back.
Bb3 The bishop settles on a long diagonal towards f7.
d6 Secures e5 and frees the c8 bishop.
c3 Prepares d4 and gives the bishop c2 as a home.
O-O Black castles.
h3 Stops ...Bg4, which would undermine d4. White is ready to push d4.`],
['Berlin Defence',5,`Nf6 The Berlin. Black attacks e4 at once.
O-O White offers the e-pawn for quick development.
Nxe4 Black takes it.
d4 Opens the centre before Black has castled.
Nd6 Attacks the b5 bishop.
Bxc6 Trades, which wrecks Black's pawns.
dxc6 Recaptures towards the centre, opening the queen.
dxe5 Hits the knight again.
Nf5 The knight finds a good square.
Qxd8+ Swaps queens and takes away Black's right to castle.
Kxd8 The famous Berlin endgame: solid for Black, a healthier pawn majority for White.`],
['Exchange Variation',6,`Bxc6 Gives up the bishop to double Black's pawns.
dxc6 Opens lines for the queen and bishop.
O-O Now Nxe5 is a real threat.
f6 Solidly protects e5.
d4 Opens the centre while ahead in development.
exd4 Black takes.
Nxd4 The knight recaptures in the centre.
c5 Pushes the knight away.
Nb3 Steps back and leaves the queens facing each other.
Qxd1 Black swaps queens.
Rxd1 White's kingside pawn majority is useful in the endgame.`]]},
{id:'scotch-game',n:'Scotch Game',side:'w',lv:'Beginner',about:'White opens the centre on move three. You get free piece play, clear plans and much less theory than the Ruy Lopez.',plans:['Use your space advantage and the half-open d-file.','Push e5 when it gains time on the f6 knight.','Develop fast; open positions reward whoever is ready first.'],trap:'After 4...Qh4 Black attacks e4. Do not panic: 5.Nc3 Bb4 6.Be2 gives a pawn for a big lead in development.',L:[
['Mieses Variation',0,`e4 Takes the centre.
e5 Black matches it.
Nf3 Attacks e5.
Nc6 Defends e5.
d4 The Scotch: White opens the centre straight away.
exd4 Black really has to take.
Nxd4 The knight lands on a strong central square.
Nf6 Attacks e4.
Nxc6 Trades so that e5 will come with tempo.
bxc6 Takes towards the centre.
e5 Kicks the knight.
Qe7 Pins the e-pawn against the king, so the knight is not lost.
Qe2 Unpins and protects e5. The attack on the knight is real again.
Nd5 The knight goes to the centre.
c4 Asks the knight to move again. White has space, Black has activity.`],
['Classical Variation',7,`Bc5 Develops and attacks the d4 knight.
Be3 Defends it and sets a discovered attack on c5.
Qf6 Adds pressure on d4 and looks at f2.
c3 Holds d4 firmly.
Nge7 Develops without blocking the queen.
Bc4 Active development, ready to castle.`],
['Scotch Gambit',6,`Bc4 Skips the recapture and develops towards f7 instead.
Nf6 The most reliable reply.
e5 Gains space and hits the knight.
d5 The key counter: Black strikes back rather than retreat.
Bb5 Steps aside and pins the c6 knight.
Ne4 The knight takes a fine central post.
Nxd4 White wins the pawn back and attacks c6.`]]},
{id:'vienna-game',n:'Vienna Game',side:'w',lv:'Beginner',about:'White develops the queen\'s knight first and keeps the f-pawn free to advance. It gives King\'s Gambit style attacks with less risk.',plans:['Play f4 to open the f-file towards f7.','Castle kingside so the rook lands on that file.','Keep a strong e5 pawn to cramp Black.'],trap:'If Black plays 3...exf4? then 4.e5 leaves the f6 knight with nowhere good to go. It usually has to return to g8.',L:[
['Vienna Gambit main line',0,`e4 Takes the centre.
e5 Black matches it.
Nc3 Protects e4 in advance and keeps the f-pawn free.
Nf6 The most common reply.
f4 The Vienna Gambit. White wants the f-file.
d5 The right answer: hit back in the centre.
fxe5 Takes and attacks the knight.
Nxe4 The knight steps into the centre.
Nf3 Develops and covers h4, so there is no nasty queen check.
Be7 Black prepares to castle.
d4 Supports the e5 pawn and takes space.
O-O Black castles.
Bd3 Challenges the e4 knight and aims at the king.`],
['Gambit accepted',5,`exf4 A natural capture, but it runs into trouble.
e5 Attacks the knight, which has no good square.
Ng8 Back home. Black has lost a lot of time.
Nf3 Develops and stops ...Qh4+.
d6 Chips at the strong pawn.
d4 Holds the centre. The f4 pawn will be won back with a great position.`]]},
{id:'kings-gambit',n:'King\'s Gambit',side:'w',lv:'Adventurous',about:'White offers a pawn on move two to open the f-file and own the centre. It is old, sharp and great for learning how to attack.',plans:['Regain f4 or use the f-file for an attack on f7.','Take the full centre with d4.','Put activity before material.'],trap:'As White, never forget ...Qh4+. That is why 3.Nf3 is almost always the move after Black accepts.',L:[
['Kieseritzky Gambit',0,`e4 Takes the centre.
e5 Black matches it.
f4 Offers a pawn to pull Black's e-pawn away.
exf4 Accepted.
Nf3 Develops and prevents ...Qh4+.
g5 Black defends the extra pawn.
h4 Attacks the pawn chain before it settles.
g4 Pushes past and hits the knight.
Ne5 The knight jumps to an active square and eyes g4 and f7.
Nf6 Develops and attacks e4.
d4 Builds the centre and opens the c1 bishop towards f4.
d6 Drives the knight away.
Nd3 Retreats while attacking f4.
Nxe4 Black takes the centre pawn.
Bxf4 White wins f4 back and has open lines.`],
['Classical Declined',3,`Bc5 Declines and stops White castling by covering g1.
Nf3 Develops. Taking on e5 instead would lose to ...Qh4+.
d6 Protects e5.
c3 Prepares d4.
Nf6 Attacks e4.
d4 Takes the centre and hits the bishop.
exd4 Black takes.
cxd4 White has a proud pawn pair.
Bb6 The bishop stays on its diagonal and presses d4.`]]},
{id:'london-system',n:'London System',side:'w',lv:'Beginner',about:'The same solid setup against almost anything: bishop to f4, then a pawn triangle on c3, d4 and e3. You learn plans instead of long move orders.',plans:['Plant a knight on e5 and support it with f4.','Aim the d3 bishop and queen at h7.','If Black attacks early on the queenside, answer calmly with Qb3.'],trap:'Look after b2. Once the bishop leaves c1, ...Qb6 attacks that pawn, so have Qb3 or Rb1 ready.',L:[
['Main setup',0,`d4 Takes the centre.
d5 Black does the same.
Bf4 The London bishop comes out before e3 would shut it in.
Nf6 Natural development.
e3 Supports d4 and opens the f1 bishop.
c5 Black hits the centre.
c3 Completes the pawn triangle.
Nc6 Adds pressure on d4.
Nd2 Develops. Going here first keeps Qb3 and other options open.
e6 Opens the f8 bishop.
Ngf3 The second knight joins and looks at e5.
Bd6 Offers to trade White's best bishop.
Bg3 Keeps the bishop. If Black takes, the h-file opens for your rook.
O-O Black castles.
Bd3 Points at h7. Ne5 and f4 are the next ideas.`],
['Early ...Qb6',7,`Qb6 Goes straight for b2.
Qb3 The simplest reply: protect b2 and offer a trade.
c4 Black gains space by chasing the queen.
Qc2 Steps back and watches the light squares.
Bf5 A cheeky offer of a bishop.
Qc1 Do not take it: after Qxf5 Qxb2 the a1 rook falls. You will play b3 soon.`],
['Against ...g6',1,`Nf6 Black waits before choosing a pawn setup.
Bf4 The same bishop move as always.
g6 A King's Indian setup.
e3 Supports d4.
Bg7 The bishop eyes the long diagonal.
Nf3 Develops and holds e5.
O-O Black castles.
Be2 A modest square, because g6 blunts the d3 diagonal.
d6 Prepares ...e5.
h3 Makes a hole on h2 so the bishop survives ...Nh5.`]]},
{id:'queens-gambit',n:'Queen\'s Gambit',side:'w',lv:'Improver',about:'White offers the c-pawn to pull Black away from the centre. It is not a true gambit, since the pawn is easy to win back. Expect steady pressure.',plans:['Use the c-file for your rooks.','In the Exchange line, push b4–b5 to weaken Black\'s pawns.','Prepare e4 when your pieces support it.'],trap:'If Black takes on c4 and clings on with ...b5, strike with a4. After 2...dxc4 3.e3 b5 4.a4 c6? 5.axb5 cxb5 6.Qf3 wins material.',L:[
['Declined, Orthodox',0,`d4 Takes the centre.
d5 Black does the same.
c4 Challenges d5 from the side.
e6 Holds d5 firmly. The cost is a shut-in c8 bishop.
Nc3 Adds pressure on d5.
Nf6 Defends it again.
Bg5 Pins the knight that guards d5.
Be7 Breaks the pin.
e3 Supports the centre and frees the f1 bishop.
O-O Black castles.
Nf3 Natural development.
Nbd7 Supports f6 and prepares ...c5.
Rc1 The rook takes the file that will open.
c6 Shores up d5.
Bd3 Develops towards h7.
dxc4 Black waited until the bishop had moved, to gain a tempo.
Bxc4 White recaptures with easy development.`],
['Accepted',3,`dxc4 Black takes, giving up some of the centre.
Nf3 Stops ...e5 before winning the pawn back.
Nf6 Stops e4 in return.
e3 Opens the bishop towards c4.
e6 Prepares ...c5.
Bxc4 The pawn is back.
c5 Black's key break against d4.
O-O The king is safe.
a6 Prepares ...b5 with gain of time.`],
['Exchange Variation',6,`cxd5 Fixes the pawn structure early.
exd5 Black recaptures and frees the c8 bishop.
Bg5 Pins the knight.
c6 Supports d5.
e3 Quiet and useful.
Be7 Breaks the pin.
Bd3 Stops ...Bf5 and eyes h7.
O-O Black castles.
Qc2 Adds to the h7 pressure and leaves both castling options.`]]},
{id:'catalan',n:'Catalan Opening',side:'w',lv:'Advanced',about:'The Queen\'s Gambit with a bishop on g2. That bishop presses along the whole long diagonal and makes Black\'s queenside hard to develop.',plans:['Keep the g2 diagonal open for as long as you can.','Regain c4 with Qc2 or Qa4.','Break with e4 once you are developed.'],trap:'Black can often take on c4, but holding it with ...b5 exposes the a8 rook to your g2 bishop once the f3 knight moves.',L:[
['Open Catalan',0,`d4 Takes the centre.
Nf6 Flexible and stops e4.
c4 Gains space.
e6 Prepares ...d5.
g3 The Catalan. The bishop is heading for g2.
d5 Black takes a share of the centre.
Bg2 Pressures d5 from afar.
Be7 Prepares to castle.
Nf3 Develops and covers e5.
O-O Black castles.
O-O White castles too.
dxc4 The Open Catalan: Black takes and unblocks the diagonal.
Qc2 Calmly goes to win the pawn back.
a6 Prepares ...b5.
Qxc4 The pawn returns.
b5 Gains time on the queen.
Qc2 Steps back and watches the c-file, where c7 is backward.
Bb7 Opposes the g2 bishop.`],
['Closed Catalan',11,`c6 The Closed line: Black keeps d5 rock solid.
Qc2 Protects c4 and prepares e4.
Nbd7 Develops behind the pawns.
Nbd2 Supports the e4 push.
b6 Looks to free the c8 bishop.
e4 The thematic break. White has more space.`]]},
{id:'english-opening',n:'English Opening',side:'w',lv:'Improver',about:'White starts from the side with 1.c4 and controls d5 from a distance. Games are strategic and often transpose into other openings.',plans:['Control d5 with c4, Nc3 and Bg2.','Expand on the queenside with a3, Rb1 and b4.','Choose the moment for d4 rather than rushing it.'],trap:'After 1.c4 e5 you are playing a Sicilian with colours reversed and an extra move. Do not waste it on early pawn moves on the kingside.',L:[
['Reversed Sicilian',0,`c4 Controls d5 from the side.
e5 Black takes the centre.
Nc3 Adds control of d5.
Nf6 Develops and prepares ...d5.
Nf3 Attacks e5.
Nc6 Protects it.
g3 The bishop belongs on g2.
d5 Black opens the centre.
cxd5 White trades a side pawn for a centre pawn.
Nxd5 Black recaptures.
Bg2 Puts the d5 knight under pressure.
Nb6 Steps away before White gains time.
O-O White castles.
Be7 Black prepares to do the same.
d3 Holds e4 and opens the c1 bishop.
O-O Both kings are safe. White will play a3 and b4.`],
['Symmetrical',1,`c5 Black copies.
Nf3 Prepares d4.
Nf6 Keeps the symmetry.
Nc3 More central control.
Nc6 Still symmetrical.
g3 The bishop heads to g2.
g6 Black does the same.
Bg2 On the long diagonal.
Bg7 Mirrored again.
O-O White castles first.
O-O Black follows.
d4 White breaks the symmetry and uses the extra move.`]]},
{id:'sicilian-defence',n:'Sicilian Defence',side:'b',lv:'Improver',about:'Black fights for the centre with a c-pawn and refuses to mirror White. It leads to unbalanced games where Black can truly play for a win.',plans:['Use the half-open c-file for your rook.','Expand with ...a6 and ...b5.','Look for the freeing break ...d5.'],trap:'In the Dragon and Najdorf, never ignore a knight on d4 next to an e6 pawn. Sacrifices on e6 and d5 are White\'s main weapons.',L:[
['Najdorf',0,`e4 White takes the centre.
c5 Controls d4 with a side pawn.
Nf3 Prepares d4.
d6 Controls e5 and prepares ...Nf6.
d4 White opens the game.
cxd4 A side pawn for a centre pawn: good value for Black.
Nxd4 White recaptures.
Nf6 Attacks e4 and invites the knight to c3.
Nc3 Protects e4.
a6 The Najdorf. It covers b5 and prepares ...e5 or ...b5.
Be3 The English Attack: White will castle queenside.
e5 Takes space and hits the knight.
Nb3 The knight steps back.
Be6 Develops and controls d5.
f3 Supports e4 and prepares g4.
Be7 Simple development.
Qd2 Clears the way to castle long.
O-O Black castles the other way. A race is coming.
O-O-O Opposite-side castling.
Nbd7 Ready for ...b5 and an attack down the queenside.`],
['Dragon',9,`g6 The Dragon. The bishop will breathe down the long diagonal.
Be3 White sets up the Yugoslav Attack.
Bg7 The Dragon bishop.
f3 Stops ...Ng4 and supports e4.
O-O Black castles.
Qd2 Plans Bh6 to trade the great bishop.
Nc6 Pressures d4.
Bc4 Stops the freeing ...d5.
Bd7 Prepares ...Rc8.
O-O-O White castles long and will push h4. Black attacks down the c-file.`],
['Against the Alapin',2,`c3 White wants a full centre with d4.
Nf6 Attacks e4 now that c3 is no longer free for the knight.
e5 Pushes the knight.
Nd5 A safe central square, since c3 is taken by a pawn.
d4 White builds the centre.
cxd4 Black takes.
Nf3 Develops first, then recaptures.
Nc6 Adds pressure.
cxd4 White gets the centre back.
d6 Chips away at e5.`]]},
{id:'french-defence',n:'French Defence',side:'b',lv:'Beginner',about:'Black lets White take space, then attacks the centre with ...c5. It is solid, and the plans repeat from game to game.',plans:['Attack the base of the chain at d4 with ...c5, ...Nc6 and ...Qb6.','Break with ...f6 to hit the e5 pawn.','Solve the c8 bishop: trade it, or bring it out via d7.'],trap:'In the Advance line, do not take d4 too greedily with the queen. After Bd3 White threatens Bb5+ and wins your queen on d4.',L:[
['Classical',0,`e4 White takes the centre.
e6 Prepares ...d5 with solid support.
d4 White takes the full centre.
d5 Challenges e4 at once.
Nc3 Protects e4.
Nf6 Attacks e4 again.
Bg5 Pins the knight.
Be7 Breaks the pin.
e5 Gains space.
Nfd7 Retreats, ready to support ...c5.
Bxe7 White trades bishops.
Qxe7 Black recaptures and develops.
f4 Supports e5.
O-O Black castles.
Nf3 White develops.
c5 The key French break against d4.`],
['Advance Variation',4,`e5 White closes the centre.
c5 Hits the base of the pawn chain immediately.
c3 Supports d4.
Nc6 A second attacker on d4.
Nf3 A second defender.
Qb6 Presses both d4 and b2.
a3 Prepares b4.
Nh6 Heads for f5 to hit d4 again.
b4 Gains queenside space.
cxd4 Opens the position at the right moment.
cxd4 White recaptures.
Nf5 The knight joins the siege of d4.`],
['Exchange Variation',4,`exd5 White simplifies.
exd5 The c8 bishop is free, which is good news for Black.
Nf3 Develops.
Nf6 Develops.
Bd3 A natural square.
Bd6 Black copies.
O-O White castles.
O-O Black castles.
Bg5 Pins the knight.
Bg4 Pins right back. The position is level.`]]},
{id:'caro-kann',n:'Caro-Kann Defence',side:'b',lv:'Beginner',about:'Like the French, Black supports ...d5, but with the c-pawn, so the light-squared bishop gets out. Very sturdy and hard to attack.',plans:['Develop the bishop to f5 before playing ...e6.','Keep a sound pawn structure and aim for good endgames.','Strike with ...c5 once you are developed.'],trap:'In the main line, answer h4 with ...h6. If you forget, h5 traps your bishop on g6.',L:[
['Classical',0,`e4 White takes the centre.
c6 Prepares ...d5 without blocking the c8 bishop.
d4 White takes the full centre.
d5 Challenges e4.
Nc3 Protects e4.
dxe4 Opens the way for the bishop.
Nxe4 White recaptures.
Bf5 The bishop comes out with a gain of time.
Ng3 White gains time back.
Bg6 A safe retreat.
h4 Threatens to trap the bishop with h5.
h6 Essential: gives the bishop h7.
Nf3 Eyes the e5 square.
Nd7 Covers e5 first.
h5 Gains space.
Bh7 The bishop is safe here.
Bd3 Offers a trade.
Bxd3 Black agrees.
Qxd3 White recaptures.
e6 Solid as a rock. Next come ...Ngf6 and castling.`],
['Advance Variation',4,`e5 White takes space.
Bf5 The bishop gets out before ...e6. This is the point of the Caro-Kann.
Nf3 Calm development, known as the Short System.
e6 Now the bishop is outside the chain.
Be2 Prepares to castle.
c5 Hits d4, even though it costs a second c-pawn move.
Be3 Supports d4.
cxd4 Releases the tension.
Nxd4 Attacks the f5 bishop.
Ne7 Protects it and prepares ...Nbc6.`],
['Panov Attack',4,`exd5 White opens the game.
cxd5 Recaptures towards the centre.
c4 The Panov: White wants active pieces.
Nf6 Protects d5.
Nc3 Adds pressure.
e6 Supports d5 firmly.
Nf3 Natural development.
Be7 Black will castle and later play against an isolated d4 pawn.`]]},
{id:'scandinavian',n:'Scandinavian Defence',side:'b',lv:'Beginner',about:'Black challenges e4 on move one. You reach your own setup in nearly every game, so there is little to memorise.',plans:['Use a Caro-Kann style structure with ...c6 and ...e6.','Bring the c8 bishop out to f5 or g4 first.','Keep the queen safe with ...c6, which opens a path back to c7 or d8.'],trap:'With the queen on a5, watch for Bd2 and a discovered attack by the c3 knight. An early ...c6 gives the queen a way home.',L:[
['Main line ...Qa5',0,`e4 White takes the centre.
d5 Challenges it at once.
exd5 White takes.
Qxd5 Black recaptures with the queen.
Nc3 Gains time on the queen.
Qa5 An active square that will pin the c3 knight once the d-pawn moves.
d4 Takes the centre.
Nf6 Develops.
Nf3 Develops.
c6 Opens a retreat for the queen and covers d5.
Bc4 Active development.
Bf5 The bishop comes out before ...e6.
Bd2 Sets up a discovered attack on the queen.
e6 Completes the solid structure. The queen can drop to d8 or c7.`],
['Modern ...Nf6',3,`Nf6 Delays the recapture so the queen is not chased.
d4 White lets the pawn go.
Nxd5 The knight takes it back.
c4 Pushes the knight.
Nb6 The knight eyes c4.
Nf3 Develops.
g6 The bishop will press d4 from g7.`]]},
{id:'petrov-defence',n:'Petrov Defence',side:'b',lv:'Improver',about:'Instead of defending e5, Black attacks e4. The result is a symmetrical, very reliable game that top players use to hold with Black.',plans:['Regain the pawn in the right order: ...d6 first.','Support the e4 knight with ...d5.','Use the open e-file and trade heavy pieces if you are under pressure.'],trap:'Never rush 3...Nxe4? After 4.Qe2 Nf6?? 5.Nc6+ is a discovered check that wins your queen.',L:[
['Classical',0,`e4 White takes the centre.
e5 Black matches it.
Nf3 Attacks e5.
Nf6 Counterattacks e4 instead of defending.
Nxe5 White takes.
d6 First push the knight away. Taking on e4 now would be a mistake.
Nf3 The knight goes back.
Nxe4 Now it is safe to win the pawn back.
d4 Takes the centre.
d5 Supports the knight.
Bd3 Challenges it.
Nc6 Develops with pressure on d4.
O-O White castles.
Be7 Black is ready to castle, with an equal game.`]]},
{id:'slav-defence',n:'Slav Defence',side:'b',lv:'Improver',about:'Black meets the Queen\'s Gambit by backing d5 with the c-pawn. The c8 bishop stays free, which fixes the main problem of the Declined.',plans:['Take on c4 at the right moment, then develop the bishop to f5.','Control e4 to stop White\'s big centre.','Free your game with ...c5 or ...e5.'],trap:'After ...dxc4, do not play an automatic ...b5 once White has a4 in. The queenside pawns get undermined.',L:[
['Main line ...dxc4',0,`d4 White takes the centre.
d5 Black does the same.
c4 Challenges d5.
c6 Supports d5 and keeps the c8 bishop free.
Nf3 Develops.
Nf6 Develops.
Nc3 Adds pressure.
dxc4 Takes, now that ...b5 is a real threat.
a4 Stops ...b5.
Bf5 The bishop comes out and controls e4.
e3 Opens the way to regain c4.
e6 The bishop is outside the chain.
Bxc4 The pawn returns.
Bb4 Pins the knight and tightens the grip on e4.
O-O White castles.
O-O Black castles with a comfortable position.`],
['Exchange Variation',4,`cxd5 White keeps things simple.
cxd5 Black recaptures.
Nc3 Develops.
Nf6 Develops.
Nf3 Develops.
Nc6 Symmetrical, with the knight on its best square.
Bf4 An active bishop.
Bf5 Black matches it. Stay alert, because White moves first.`]]},
{id:'nimzo-indian',n:'Nimzo-Indian Defence',side:'b',lv:'Advanced',about:'Black pins the c3 knight to fight for e4. You often give a bishop for a knight and play against White\'s doubled pawns.',plans:['Trade on c3 to double White\'s pawns, then target c4.','Keep the position closed so your knights shine.','Control e4 with pieces or with ...d5.'],trap:'Do not give up the bishop for nothing. Trade on c3 when it doubles pawns or when White has spent a move on a3.',L:[
['Rubinstein main line',0,`d4 White takes the centre.
Nf6 Stops e4.
c4 Gains space.
e6 Opens the f8 bishop.
Nc3 Wants e4.
Bb4 Pins the knight, so e4 is prevented.
e3 The solid Rubinstein setup.
O-O Black castles.
Bd3 Natural development.
d5 Takes a share of the centre.
Nf3 Develops.
c5 Adds a second pawn to the fight for the centre.
O-O White castles.
Nc6 Adds pressure.
a3 Asks the bishop to decide.
Bxc3 Black trades.
bxc3 White has the bishop pair and doubled pawns.
dxc4 Opens the position before White is ready.
Bxc4 White recaptures. Black will aim for ...e5.`],
['Classical Qc2',6,`Qc2 Avoids doubled pawns and eyes e4.
O-O Castles first.
a3 Asks the question.
Bxc3+ Gives up the bishop for time.
Qxc3 White has two bishops but slow development.
b6 The bishop is coming to b7.
Bg5 Pins the knight.
Bb7 Controls e4 from afar.`]]},
{id:'kings-indian',n:'King\'s Indian Defence',side:'b',lv:'Advanced',about:'Black lets White build a big centre, then attacks it. In the main lines Black launches a pawn storm at White\'s king.',plans:['After the centre closes, play ...f5 and push on the kingside.','Bring the f6 knight to e8 or d7 to clear the f-pawn.','Hold up White\'s c5 break for as long as possible.'],trap:'After 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Nxe5, do not worry: 9...Nxe4! wins the pawn back thanks to your g7 bishop.',L:[
['Classical, Mar del Plata',0,`d4 White takes the centre.
Nf6 Stops e4 for a moment.
c4 Gains space.
g6 The bishop will go to g7.
Nc3 Prepares e4.
Bg7 The King's Indian bishop.
e4 White takes the whole centre.
d6 Stops e5 and prepares a strike back.
Nf3 Develops.
O-O Black castles.
Be2 Prepares to castle.
e5 The strike against d4.
O-O White castles and leaves the tension.
Nc6 Forces White to decide.
d5 White closes the centre.
Ne7 The knight heads for the kingside. Now ...Nd7 and ...f5 follow.`],
['Sämisch Variation',8,`f3 Makes e4 rock solid.
O-O Black castles.
Be3 Prepares Qd2 and queenside castling.
e5 Strikes at the centre.
d5 White closes it.
Nh5 Clears the f-pawn.
Qd2 Prepares to castle long.
f5 The main break. Both sides will attack.`]]},
{id:'grunfeld',n:'Grünfeld Defence',side:'b',lv:'Advanced',about:'Black invites White to build a huge centre, then tears at it with pieces. It is active, forcing and full of theory.',plans:['Aim the g7 bishop, c5 pawn and c6 knight at d4.','Use the open c-file once pawns are traded.','In endgames, your queenside majority can decide.'],trap:'Speed matters. If you delay ...c5, White\'s centre rolls forward and your pieces have no targets.',L:[
['Exchange, classical',0,`d4 White takes the centre.
Nf6 Controls e4.
c4 Gains space.
g6 Prepares ...Bg7.
Nc3 Prepares e4.
d5 The Grünfeld. Black hits the centre at once.
cxd5 White accepts the challenge.
Nxd5 The knight recaptures.
e4 White takes the full centre with tempo.
Nxc3 Trades to avoid retreating.
bxc3 White's centre is big, and a target.
Bg7 Points straight at d4.
Bc4 Active development.
c5 The key strike at d4.
Ne2 Placed here so ...Bg4 can be met by f3.
Nc6 A third attacker on d4.
Be3 Another defender.
O-O Black castles.
O-O White castles. The battle is all about d4.`]]}
];
/*LEVELS: extra lines for each opening. t = common trap, v = variation, d = deep theory, r = rare line. Number = moves shared with the main line. q = one written quiz question per level: question|right|wrong|wrong*/
export const X={
'italian-game':{t:['Trap: Légal\'s Mate',5,`d6 Solid, but a little passive.
Nc3 Develops and controls d5.
Bg4 Pins the f3 knight, or so it seems.
h3 Asks the bishop to decide.
Bh5 Keeps the pin. This is the mistake.
Nxe5 Breaks the pin by offering the queen!
Bxd1 Black grabs the queen and gets mated.
Bxf7+ The bishop checks and the king has one square.
Ke7 Forced.
Nd5# Checkmate with three minor pieces.`],d:['Two Knights, main line',5,`Nf6 Attacks e4.
Ng5 Hits f7 with two pieces.
d5 Blocks the bishop.
exd5 White takes the pawn.
Na5 The main move: hit the bishop and avoid the Fried Liver.
Bb5+ Gains time and keeps the extra pawn.
c6 Black gives the pawn up for fast development.
dxc6 White takes.
bxc6 Attacks the b5 bishop.
Be2 A calm retreat.
h6 Sends the knight back.
Nf3 The knight returns.
e4 Gains more time.
Ne5 The knight takes a central outpost.
Bd6 Develops and hits the knight.
d4 Supports the knight.
exd3 Takes in passing.
Nxd3 White has an extra pawn, Black has active pieces.`],r:['Rare: 3...Nd4',5,`Nd4 The Blackburne Shilling. It hopes for 4.Nxe5? Qg5.
Nxd4 The simple refutation: trade the knight.
exd4 Black's pawn is now far from help.
O-O White is safe and ahead in development.
Bc5 Protects d4.
d3 Solid. c3 will soon chip at d4.`],q:['Which square does the bishop on c4 aim at?|f7, next to Black\'s king|h7, next to the rook|b7, in front of the bishop','Why does White play c3 in the Italian?|To support a later d4 push|To trap the c5 bishop at once|To give the queen a path to h5','In the Two Knights after 4.Ng5 d5 5.exd5, why is 5...Na5 safer than 5...Nxd5?|It avoids the Nxf7 sacrifice|It wins the g5 knight|It lets Black castle at once','In the main Two Knights line, what does Black get for the pawn?|Faster development and active play|A permanent passed pawn|The bishop pair and a safer king']},
'ruy-lopez':{t:['Trap: Mortimer',5,`Nf6 The Berlin move order.
d3 Quietly protects e4.
Ne7 A trap by Black: it leaves e5 hanging on purpose.
Nxe5 White takes anyway.
c6 Attacks the bishop, hoping it retreats and ...Qa5+ wins the knight.
Nc4 The answer! It ignores the bishop.
cxb5 Black takes and falls into the trap.
Nd6# Smothered mate. Black's own pieces block the king.`],d:['Marshall Attack',13,`O-O Castles before ...d6, hinting at the Marshall.
c3 White prepares d4.
d5 The Marshall Attack: a pawn for the initiative.
exd5 White accepts.
Nxd5 The knight recaptures.
Nxe5 Takes the second centre pawn.
Nxe5 Trades knights.
Rxe5 The rook recaptures and hits d5.
c6 The modern move, holding d5 firmly.
d4 Takes space.
Bd6 Hits the rook and points at the king.
Re1 The rook goes home.
Qh4 Threatens mate on h2.
g3 The only good defence.
Qh3 The queen settles in.
Be3 Develops and shields the king. Both sides must know what comes next.`],r:['Rare: Schliemann, 3...f5',5,`f5 The Schliemann Gambit, sharp and risky.
Nc3 The most testing reply.
fxe4 Black takes.
Nxe4 White recaptures.
d5 Strikes at the knight.
Nxe5 Ignores the threat and hits c6.
dxe4 Takes the knight.
Nxc6 White takes back and attacks the queen.
Qg5 Escapes with threats on g2 and b5.
Qe2 Protects both and hits e4.
Nf6 Protects e4.
f4 Gains time on the queen. White keeps an edge.`],q:['What does the bishop on b5 put pressure on?|The knight that defends e5|The pawn on b7|The queen on d8','Why does White play h3 in the Closed Ruy Lopez?|To stop ...Bg4 before pushing d4|To start a pawn storm with g4|To make room for the king on h2','What does White gain from Bxc6 in the Exchange Variation?|Doubled pawns in Black\'s camp|A safe extra pawn|A lead in the race to castle','What is the idea of the Marshall Attack?|Give a pawn for a kingside attack|Trade queens into an endgame|Close the centre and play slowly']},
'scotch-game':{t:['Trap: the queen sacrifice',7,`Nge7 A natural move that asks for care later.
Nc3 Develops.
g6 Plans to put the bishop on g7.
Bg5 Eyes the weak f6 square.
Bg7 Black continues as planned.
Nd5 Aims at f6 and adds to the pressure on e7.
Bxd4 Black wins a piece, it seems.
Qxd4 The queen takes. She cannot be touched!
Nxd4 Black takes her anyway.
Nf6+ The knight checks.
Kf8 The only move.
Bh6# Checkmate.`],d:['Mieses, deep line',15,`Ba6 Pins the c4 pawn against the queen.
b3 Supports c4.
g6 The bishop will hit e5 from g7.
f4 Holds e5.
f6 Attacks the front pawn.
Ba3 Hits the queen along the diagonal to f8.
Qf7 Steps aside.
Qd2 Unpins c4, so the d5 knight really is attacked.`],r:['Rare: Steinitz, 4...Qh4',7,`Qh4 Goes pawn hunting early.
Nc3 Protects e4 and develops.
Bb4 Pins the knight, so e4 is loose.
Be2 Offers the pawn for time.
Qxe4 Black takes.
Nb5 Threatens Nxc7+.
Bxc3+ Removes one knight.
bxc3 White takes back.
Kd8 Guards c7, but gives up castling.
O-O White has a big lead in development for one pawn.`],q:['What does 3.d4 do?|Opens the centre at once|Protects the e4 pawn|Prepares to castle queenside','In the main line, why does White trade knights on c6?|So e5 gains time on the f6 knight|To win the pawn on b7|To stop Black castling','In the Classical line, what does Be3 do?|Defends d4 and eyes the c5 bishop|Attacks the queen on f6|Prepares to trade on h6','After 4...Qh4 5.Nc3 Bb4 6.Be2 Qxe4, what does White have for the pawn?|A clear lead in development|An open h-file|A pinned black queen']},
'vienna-game':{t:['Trap: the pinned queen',5,`exf4 The tempting capture.
e5 Hits the knight.
Qe7 Pins the e-pawn for a moment.
Qe2 Breaks the pin. The knight must move now.
Ng8 Back home.
Nf3 Develops and covers h4.
d6 Hits e5, but opens a door.
Nd5 Attacks the queen and c7.
Qd7 Tries to guard c7.
Nxc7+ Takes anyway!
Qxc7 Forced, or the rook falls.
exd6+ A discovered check that wins the queen.`],d:['Main line, ...f5 break',13,`f5 Challenges the strong centre.
exf6 Takes in passing.
Bxf6 The bishop recaptures and hits d4.
O-O White castles.
Nc6 Adds pressure on d4.
Nxe4 Clears the strong knight.
dxe4 Black takes back.
Bxe4 White wins a pawn.
Nxd4 Black wins one too.
Ng5 Hits h7 with bishop and knight.`],r:['Rare: 5.Qf3',8,`Qf3 The Paulsen Attack, hitting the e4 knight.
Nc6 Ignores it and eyes d4 and e5.
Bb5 Pins the knight.
Nxc3 Trades.
dxc3 Opens the bishop.
Qh4+ An annoying check.
g3 Blocks with gain of time.
Qe4+ Forces queens off.
Qxe4 White agrees.
dxe4 Black recaptures.
Bxc6+ Damages the pawns.
bxc6 A balanced endgame with chances for both.`],q:['Why does White play 2.Nc3 before f4?|It protects e4 and keeps the f-pawn free|It stops Black playing ...d6|It prepares to castle queenside','What is Black\'s best answer to 3.f4?|3...d5, striking in the centre|3...exf4, taking the pawn|3...Bd6, protecting e5','After 3...exf4 4.e5, why is Black in trouble?|The f6 knight has no good square|The king can no longer castle|The f4 pawn is already lost','In the 5.Qf3 line, what do the queen checks on h4 and e4 lead to?|A queen trade and a level endgame|A forced win for Black|A quick mate for White']},
'kings-gambit':{t:['Trap: the ...Bg4 pin',3,`Bc5 Declines the gambit.
Nf3 Develops.
d6 Protects e5.
c3 Prepares d4.
Bg4 Looks natural, but the bishop is loose here.
fxe5 Opens the position first.
dxe5 Black recaptures.
Qa4+ Checks, and unpins the knight.
Qd7 The wrong way to block.
Bb5 Pins the queen against her king.
c6 Black hits the bishop.
Nxe5 Attacks queen and bishop together. White comes out ahead.`],d:['Kieseritzky, deep line',15,`Qe7 Lines up against the king.
Qe2 Blocks and offers a trade.
Bg7 The bishop hits d4.
c3 Supports d4.
Bf5 Protects the e4 knight.
Nd2 Challenges it.
Nxd2 Black trades.
Kxd2 The king takes. With queens about to go, it is safe.
Qxe2+ Queens come off.
Bxe2 White has good play for the pawn in the endgame.`],r:['Rare: Muzio Gambit',6,`Bc4 Aims at f7 and leaves the knight.
g4 Attacks it.
O-O The Muzio: White gives a whole knight.
gxf3 Accepted.
Qxf3 The f-file is now deadly.
Qf6 The best defence, holding f4.
e5 Another pawn to open lines.
Qxe5 Black takes.
d3 Opens the c1 bishop.
Bh6 Protects f4.
Nc3 Brings another attacker.
Ne7 Black hurries to develop.
Bd2 The rooks will join on the e-file.`],q:['What does White want from 2.f4?|The f-file and the centre|A quick queen trade|To castle queenside','Why is 3.Nf3 so important after 2...exf4?|It stops the check on h4|It wins the f4 pawn back at once|It pins the g-pawn','After 2...Bc5, why is 3.fxe5 a blunder?|3...Qh4+ wins material|3...Bxg1 wins the rook|3...d6 traps the pawn','What does White give up in the Muzio Gambit?|A knight, for a fast attack|A rook, for two pawns|The right to castle']},
'london-system':{t:['Trap: the loose knight',5,`Nh5 Chases the bishop, but e3 has opened a diagonal.
Qxh5 The queen sees all the way from d1 to h5 and wins a knight.`],d:['The Ne5 and f4 plan',15,`b6 Black prepares ...Bb7.
Ne5 The dream outpost.
Bb7 Covers e4.
f4 Cements the knight.
Ne7 Heads for f5 to trade a bishop.
Qf3 Joins the attack and watches e4.
Nf5 Hits the g3 bishop.
Bf2 Keeps it. White will play g4 and attack.`],r:['Rare: 3.e4 gambit',3,`c5 Black hits d4 straight away.
e4 A surprise: a reversed Albin Counter-Gambit.
dxe4 Black takes.
d5 The pawn wedge cramps Black.
Nf6 Attacks d5.
Nc3 Supports it and eyes e4. White plans Qe2 and castling long.`],q:['Why does the bishop go to f4 before e3?|So the pawn does not shut it in|To attack the queen on d8|To let White castle on move three','Black plays ...Qb6 and hits b2. What is the simplest reply?|Qb3, protecting b2|Ignore it and castle|Bxb8, trading at once','Against ...g6 setups, why is h3 useful?|It gives the bishop a home on h2|It prepares Nh2 and g4|It stops ...Bg7','What is White\'s main attacking plan in the London?|Knight to e5, backed by f4|Queen to a4 and b5|Trade all the minor pieces']},
'queens-gambit':{t:['Trap: holding the pawn',3,`dxc4 Accepts the gambit.
e3 Opens the bishop to win the pawn back.
b5 Greedy: Black tries to keep it.
a4 Undermines b5.
c6 Supports it.
axb5 Opens the a-file.
cxb5 Black recaptures.
Qf3 Attacks the a8 rook. Black must lose material.`],d:['Capablanca\'s freeing plan',17,`Nd5 Trades pieces to free the position.
Bxe7 White agrees.
Qxe7 Black recaptures.
O-O White castles.
Nxc3 Another trade.
Rxc3 The rook takes and can swing along the third rank.
e5 The freeing break.
dxe5 White takes.
Nxe5 Black takes.
Nxe5 More trades.
Qxe5 The queen lands in the centre.
f4 The Rubinstein idea: gain time and push the f-pawn.`],r:['Rare: Albin Counter-Gambit',3,`e5 Black offers a pawn of its own.
dxe5 White accepts.
d4 The wedge on d4 cramps White.
Nf3 Attacks d4. Avoid 4.e3? here, which walks into Bb4+.
Nc6 Protects it.
g3 The bishop belongs on g2.
Be6 Hits c4.
Nbd2 Protects c4 and heads for b3.
Qd7 Prepares to castle long.
Bg2 White castles next with a safe edge.`],q:['Is the Queen\'s Gambit a true pawn sacrifice?|No, White can win the pawn back easily|Yes, the pawn is lost for good|Yes, but White gets a mating attack','After 2...dxc4 3.e3 b5, how does White punish Black?|4.a4, breaking the pawn chain|4.Nf3, ignoring it|4.b3, offering another pawn','What is the b4 to b5 plan called in the Exchange Variation?|The minority attack|The Greek gift|The Maroczy bind','In the Orthodox line, what is Black\'s freeing break?|...e5, after trading pieces|...g5, chasing the bishop|...a5, gaining space']},
catalan:{t:['Trap: clinging to c4',7,`dxc4 Black takes early.
Nf3 White is in no hurry.
b5 Tries to keep the pawn.
a4 Undermines it.
c6 Supports it.
axb5 Opens lines.
cxb5 Black recaptures.
Ne5 Uncovers the g2 bishop against a8.
Nd5 Blocks the diagonal.
Nc3 Hits d5 and b5 together. Black is under heavy pressure.`],d:['Open Catalan, 11.Bf4',18,`Bf4 Presses c7.
Nc6 Develops and eyes b4.
Rd1 Supports the centre.
Nb4 Gains time on the queen.
Qc1 Steps back but keeps the c-file.
Rc8 Protects c7 and prepares ...c5.
Nc3 Completes development. The fight is about whether ...c5 works.`],r:['Rare: 3...Bb4+',5,`Bb4+ A check with a sly idea.
Bd2 Blocks.
Be7 Goes back on purpose: the d2 bishop is badly placed.
Bg2 White carries on.
d5 Takes the centre.
Nf3 Develops.
O-O Castles.
O-O White castles too.
c6 Solid.
Qc2 Protects c4 and prepares Rd1 and e4.`],q:['Where does White\'s light-squared bishop belong in the Catalan?|On g2, along the long diagonal|On d3, facing h7|On b5, pinning a knight','Black takes on c4. What is a normal way to regain the pawn?|Qc2 or Qa4, then take on c4|b3, offering another pawn|Bf1, going back to attack it','In the Closed Catalan, what break does White prepare?|e4|h4|b4','Why does Black sometimes check on b4 and then retreat to e7?|To leave White\'s bishop badly placed on d2|To stop White castling|To trade queens']},
'english-opening':{t:['Trap: the d4 fork',11,`Bc5 Active, but it can be hit by a pawn.
O-O White castles first.
O-O Black castles and misses the trick.
Nxe5 A small trick: the knight comes back with interest.
Nxe5 Black takes the knight.
d4 Forks bishop and knight. White regains the piece and has a strong pair of bishops.`],d:['Reversed Sicilian, deep line',16,`a3 Prepares queenside expansion.
Be6 Controls b3 and d5.
b4 Takes space and eyes b5.
a5 Hits the pawn at once.
b5 Pushes the knight.
Nd4 It jumps into the centre.
Nd2 Avoids the trade and opens the g2 bishop.`],r:['Rare: 2...Bb4 3.Nd5',3,`Bb4 Black wants to trade on c3.
Nd5 Avoids it and hits the bishop.
Be7 A flexible retreat.
d4 Takes the centre.
d6 Supports e5.
e4 White builds a broad centre.`],q:['Which square does 1.c4 fight for?|d5|f5|h5','After 4...d5 5.cxd5 Nxd5 6.Bg2, why does the knight often go to b6?|To avoid losing time to White\'s bishop|To attack the queen|To prepare ...a5 and ...a4','In the Symmetrical line, how does White break the symmetry?|With d4|With h4|With Qa4','After 2...Bb4 3.Nd5, what has White avoided?|A trade on c3|A check on d3|An attack on f2']},
'sicilian-defence':{t:['Trap: the Siberian',2,`d4 The Smith-Morra Gambit.
cxd4 Black takes.
c3 Offers a pawn.
dxc3 Accepted.
Nxc3 White develops quickly.
Nc6 Develops.
Nf3 Develops.
e6 Blunts the c4 bishop to come.
Bc4 Aims at e6 and f7.
Qc7 Eyes h2.
O-O White castles into it.
Nf6 Develops with a plan.
Qe2 Supports e5.
Ng4 The trap is set: h2 is in sight.
h3 The natural move loses.
Nd4 Hits the queen and removes the guard of h2.
Nxd4 White takes, which allows mate.
Qh2# Checkmate.`],d:['Najdorf, English Attack',20,`g4 The pawn storm begins.
b5 Black races on the other side.
g5 Hits the knight.
b4 Hits back at the c3 knight.
Ne2 Steps back towards the king.
Ne8 The knight drops back to guard.
f4 Brings another pawn.
a5 Speed matters more than material.
f5 Hits the e6 bishop.
a4 Counterattacks the b3 knight. Whoever breaks through first wins.`],r:['Rare: 5.f3',8,`f3 Guards e4 and keeps c4 available.
e5 Hits the knight at once.
Nb3 Steps back.
Be6 Develops and covers c4 and d5.
c4 White wants a bind on d5.
Be7 Black develops calmly and will castle.`],q:['Which central square does 1...c5 control?|d4|e5|f4','What does ...a6 do in the Najdorf?|It keeps pieces off b5 and prepares ...b5|It opens the a-file for the rook|It attacks the c4 square','Against the Alapin (2.c3), why is ...Nf6 good?|e4 is loose, as c3 is taken by a pawn|It pins the d2 pawn|It stops White castling','With castling on opposite sides, what matters most?|Speed in the pawn race|Keeping all pawns at home|Trading into an endgame']},
'french-defence':{t:['Trap: the d4 pawn',4,`e5 The Advance Variation.
c5 Hits the chain.
c3 Supports d4.
Nc6 Adds pressure.
Nf3 Defends.
Qb6 More pressure on d4.
Bd3 Leaves d4 short of protection.
cxd4 Trades first.
cxd4 White recaptures.
Bd7 The key move: it stops Bb5+ tricks.
Nc3 White forgets about d4.
Nxd4 Now it is safe.
Nxd4 White takes.
Qxd4 Black has won a clean pawn.`],d:['Winawer, poisoned pawn',5,`Bb4 The Winawer: pin the knight.
e5 Gains space.
c5 Hits the centre.
a3 Asks the question.
Bxc3+ Gives up the bishop for structure.
bxc3 White has doubled pawns.
Ne7 Flexible, but g7 is exposed.
Qg4 Goes for it.
Qc7 Lets g7 go and hits the centre.
Qxg7 White takes.
Rg8 Chases the queen.
Qxh7 White takes another.
cxd4 Black opens the centre.
Ne2 Guards c3 and d4.
Nbc6 Hits e5.
f4 Holds e5.
dxc3 A sharp race: White\'s h-pawn against Black\'s quick development.`],r:['Rare: 2.Qe2',2,`Qe2 The Chigorin: it discourages ...d5.
c5 Changes plan and takes space.
Nf3 Develops.
Nc6 Develops.
g3 A King's Indian Attack setup.
g6 Mirrors it.
Bg2 On the long diagonal.
Bg7 Black is comfortable.`],q:['After 1.e4 e6 2.d4, what does Black play next?|2...d5, challenging e4|2...f5, attacking e4|2...a6, waiting','In the Advance Variation, which pawn does Black attack?|d4, the base of the chain|e5, the head of the chain|b2, by the rook','Which black piece is hardest to develop in the French?|The bishop on c8|The knight on g8|The rook on h8','In the Winawer poisoned pawn, what does Black get for g7 and h7?|Quick play against White\'s centre|A safer king|The bishop pair']},
'caro-kann':{t:['Trap: the h4 check',4,`f3 The Fantasy Variation.
dxe4 Opens the diagonal to h4.
fxe4 White keeps a big centre.
e5 The key strike.
dxe5 The greedy capture loses.
Qh4+ Check, and e4 is also in view.
g3 Blocks.
Qxe4+ Forks king and rook. Black wins the h1 rook.`],d:['Classical, deep line',20,`Bd2 Prepares queenside castling.
Ngf6 Develops.
O-O-O White castles long.
Be7 Prepares to castle.
Kb1 A useful safety move.
O-O Black castles short. It is sharper than it looks.
Ne4 Clears the way for g4.
Nxe4 Trades an attacker.
Qxe4 White recaptures.
Nf6 Gains time and holds the kingside.`],r:['Rare: Fantasy, solid reply',4,`f3 The Fantasy Variation.
e6 Solid: it refuses to open the game.
Nc3 Supports e4.
Bb4 Pins the knight.
Bf4 Develops.
Ne7 Flexible development. Black will hit back with ...c5 or ...dxe4.`],q:['What does 1...c6 prepare?|2...d5|2...Qa5|2...b5','In the Classical line, why must Black answer h4 with a pawn move?|h5 would trap the g6 bishop|White threatens mate|The h8 rook is hanging','In the Advance line, what is the point of ...Bf5 before ...e6?|The bishop gets outside the pawn chain|It attacks the queen|It stops White castling','In the Fantasy Variation, why is 5.dxe5 a blunder after 4...e5?|5...Qh4+ wins the h1 rook|5...Bb4+ wins the queen|5...Qxd1+ forces mate']},
scandinavian:{t:['Trap: the discovered queen',4,`d4 White takes the centre instead of Nc3.
Nc6 Hits d4.
Nf3 Defends.
Bg4 Pins the knight and hits d4 again.
Nc3 Attacks the queen, but it fails.
Bxf3 Ignore the threat!
Nxd5 White takes the queen.
Bxd1 Black takes one too.
Nxc7+ A fork, but the knight will not get out.
Kd7 The king steps up and guards c7.
Nxa8 White takes the rook.
Bxc2 The a8 knight is trapped and d4 is weak. Black stands better.`],d:['Main line, 9.Nd5',14,`Nd5 The discovered attack on the queen.
Qd8 The path opened by ...c6.
Nxf6+ White trades.
Qxf6 Black recaptures and keeps good pawns.
Qe2 Prepares to castle and push d5.
Bg4 Pins the knight.
O-O-O White castles long.
Nd7 Black is ready to castle too.`],r:['Rare: Portuguese Gambit',3,`Nf6 Delays the recapture.
d4 White holds on.
Bg4 The Portuguese: sharp and tricky.
f3 Challenges the bishop.
Bf5 It retreats, and f3 is a weakness.
Bb5+ Checks.
Nbd7 Blocks.
c4 White clings to the pawn.
e6 Opens lines.
dxe6 White takes.
Bxe6 Black has quick development for a pawn.`],q:['What does Black do on move one in the Scandinavian?|Challenges e4 with ...d5|Protects e5 with ...d6|Brings the queen to h4','Why does Black play ...c6 early in the ...Qa5 line?|To give the queen a way home|To attack the b5 square twice|To stop Bg5','In the ...Nf6 line, why does Black wait to take on d5?|So the queen is not chased by Nc3|To let White play e6|To castle first','What does Black get in the Portuguese Gambit?|Fast development for a pawn|A closed position|An extra pawn']},
'petrov-defence':{t:['Trap: Stafford Gambit',5,`Nc6 A dubious gambit, but full of traps.
Nxc6 White takes.
dxc6 Opens lines for both bishops.
d3 Sensible.
Bc5 Points at f2.
Bg5 This natural pin loses.
Nxe4 Offers the queen!
Bxd8 White takes her.
Bxf2+ Check.
Ke2 Forced.
Bg4# Checkmate. With best play White is simply better, so use it for fun.`],v:['3.d4 variation',4,`d4 White opens the centre instead.
Nxe4 Black takes.
Bd3 Hits the knight.
d5 Supports it.
Nxe5 White wins the pawn back.
Nd7 Challenges the strong knight.
Nxd7 White trades.
Bxd7 Black recaptures and develops.
O-O White castles.
Bd6 An active post. The position is balanced.`],d:['Classical, 8.c4',14,`c4 Hits the d5 support.
Nb4 Attacks the bishop.
Be2 It steps back.
O-O Castles.
Nc3 Challenges e4.
Bf5 Supports the knight.
a3 Pushes the b4 knight.
Nxc3 Trades first.
bxc3 White recaptures.
Nc6 The knight returns with a solid position.`],r:['Rare: Cochrane Gambit',6,`Nxf7 White gives a knight for two pawns.
Kxf7 Black accepts.
d4 White builds a big centre.
c5 Strikes at it before it rolls.
dxc5 White takes.
Nc6 Black develops and keeps the extra piece.`],q:['How does Black answer the attack on e5 in the Petrov?|By attacking e4|By playing ...d6|By trading queens','After 3.Nxe5, what should Black play first?|3...d6, pushing the knight back|3...Nxe4, taking at once|3...Qe7, pinning','After 3...Nxe4? 4.Qe2 Nf6??, what wins for White?|5.Nc6+, a discovered check|5.Nxf7, a fork|5.d4, trapping the knight','What does White get in the Cochrane Gambit?|Two pawns and an exposed black king|A forced draw|The bishop pair']},
'slav-defence':{t:['Trap: the wandering knight',8,`e3 White allows ...b5.
b5 Holds the extra pawn.
a4 Undermines it.
b4 Hits the knight.
Ne4 It jumps to the wrong square.
Nxe4 Nothing protects e4, so Black wins a knight.`],d:['Main line, ...Bxe4 sacrifice',10,`Ne5 The Krause Attack: aims at c4.
e6 Opens the f8 bishop.
f3 Prepares e4.
Bb4 Pins the knight.
e4 White builds the centre.
Bxe4 The famous sacrifice.
fxe4 White accepts.
Nxe4 Threatens the c3 knight and ...Qh4+.
Bd2 The best defence.
Qxd4 Takes a third pawn.
Nxe4 White takes back.
Qxe4+ Check.
Qe2 Blocks.
Bxd2+ Another check.
Kxd2 The king recaptures.
Qd5+ Black has pawns for the piece and an exposed king to chase.`],r:['Rare: Geller Gambit',8,`e4 White offers the c-pawn for good.
b5 Keeps it.
e5 Hits the knight.
Nd5 A strong central post.
a4 Undermines b5.
e6 Solid support.
axb5 White takes.
Nxc3 Trades at the right moment.
bxc3 White recaptures.
cxb5 Black keeps the pawn. White has attacking chances.`],q:['What is the big advantage of 2...c6 over 2...e6?|The c8 bishop stays free|Black castles faster|The queen gets to h4','Why does White play a4 in the main line?|To stop ...b5|To trap the bishop|To prepare Ra3','In the Exchange Slav, what must Black watch for?|White has the extra move|White wins the d5 pawn|Black cannot castle','After ...Bxe4 in the Krause Attack, what does Black get for the piece?|Pawns and an exposed white king|A trapped queen|A forced mate']},
'nimzo-indian':{t:['Trap: the double attack',6,`Bg5 The Leningrad Variation.
c5 Hits the centre.
e3 Natural but careless. d5 was better.
cxd4 Opens lines.
exd4 White recaptures.
Qa5 Attacks c3 and the g5 bishop together.
Bxf6 White trades to save it.
Bxc3+ Take with check first.
bxc3 White recaptures.
Qxc3+ Another check.
Ke2 The king is stuck in the centre.
gxf6 Black is a pawn up with a safer king.`],d:['Rubinstein, deep line',19,`Qc7 Lines up on the c4 bishop.
Bd3 It steps back.
e5 The freeing break.
Qc2 Eyes h7.
Re8 Supports e5.
dxe5 White takes.
Nxe5 Black takes.
Nxe5 Trade.
Qxe5 The queen is active.
f3 Controls e4.
Be6 Finishes development. Black will press the c3 pawn.`],r:['Rare: 4.f3',6,`f3 White wants e4 at any price.
d5 Stops it.
a3 Asks the bishop.
Bxc3+ Trades.
bxc3 White recaptures.
c5 Hits the centre.
cxd5 White takes.
Nxd5 The knight recaptures and hits c3.
dxc5 White grabs a pawn.
Qa5 Aims at c3 and c5.
e4 Takes the centre.
Ne7 Black will win a pawn back with good play.`],q:['What does the bishop on b4 do?|Pins the c3 knight|Attacks the queen|Protects e7','When is it best to take on c3?|When it doubles White\'s pawns|As soon as possible, always|Only after castling long','What does 4.Qc2 avoid?|Doubled pawns on the c-file|A knight on e4 forever|Any attack on d4','After 4.f3, how does Black stop e4 at once?|With 4...d5|With 4...h5|With 4...a5']},
'kings-indian':{t:['Trap: the e5 pawn',12,`dxe5 White goes for a quick endgame.
dxe5 Black recaptures.
Qxd8 Queens come off.
Rxd8 The rook takes.
Nxe5 White thinks a pawn is free.
Nxe4 The trick: it opens the g7 bishop.
Nxe4 White takes back.
Bxe5 Black has regained the pawn with a great bishop.`],d:['Mar del Plata, the race',16,`Ne1 Heads for d3 to support c5.
Nd7 Clears the f-pawn.
Be3 Supports queenside play.
f5 The attack starts.
f3 Holds e4.
f4 Gains time and space.
Bf2 The bishop steps back.
g5 The storm rolls on. ...Ng6, ...h5 and ...g4 come next.`],r:['Rare: Four Pawns Attack',8,`f4 White grabs everything.
O-O Castle first.
Nf3 Develops.
c5 Hit the centre quickly.
d5 White closes it.
e6 Open it again.
Be2 Develops.
exd5 Trade.
cxd5 White recaptures.
Re8 Pressure on e4. A big centre needs a lot of care.`],q:['What does Black let White do in the King\'s Indian?|Build a big pawn centre|Win the g7 bishop|Castle queenside for free','After the centre closes with d5, what is Black\'s main break?|...f5|...a6|...b6','Against the Sämisch, why does Black play ...Nh5?|To clear the way for ...f5|To attack the d1 queen|To trade knights on g3','In the Mar del Plata, where does each side attack?|Black on the kingside, White on the queenside|Both on the queenside|White on the kingside, Black in the centre']},
grunfeld:{t:['Trap: the long diagonal',13,`c5 Strikes at d4.
dxc5 Greedy, and it opens the diagonal.
Bxc3+ Forks king and rook.
Bd2 Blocks.
Bxa1 Black takes the rook.
Qxa1 White takes back and eyes h8.
O-O Protects the rook. Black is the exchange up.`],v:['Russian System',6,`Nf3 Develops before touching the centre.
Bg7 The Grünfeld bishop.
Qb3 The Russian System: pressure on d5.
dxc4 Gives up the centre for time.
Qxc4 The queen recaptures.
O-O Castles.
e4 White takes the full centre.
a6 The Hungarian plan: ...b5 will hit the queen.`],d:['Exchange, deep line',19,`Bg4 Pins the e2 knight.
f3 Asks the bishop.
Na5 Hits the c4 bishop first.
Bd3 It steps back.
cxd4 Opens the c-file.
cxd4 White recaptures.
Be6 Aims at a2 and c4.
Rc1 White lets a2 go.
Bxa2 Black accepts.
Qa4 Hits the bishop and the a5 knight.
Be6 Back to safety.
d5 White gains space for the pawn.
Bd7 Hits the queen. A rich, balanced fight.`],r:['Rare: 5.Na4',8,`Na4 Avoids the trade and stops ...c5.
e5 The sharpest answer.
dxe5 White takes.
Nb4 Threatens a fork on c2.
Qxd8+ Queens come off.
Kxd8 Black has active play for the pawn.`],q:['How does Black treat White\'s big centre in the Grünfeld?|Attacks it with pieces and ...c5|Copies it|Ignores it and castles long','In the Exchange line, which pawn is Black\'s main target?|d4|h2|g2','What does Black give White in the Russian System?|The centre, in return for time|A knight for two pawns|The bishop pair','Why is dxc5 a blunder right after 7...c5?|...Bxc3+ wins the a1 rook|...Qxd1 is checkmate|...Nxc5 wins a pawn']}
};
export const GEN=['How does a bishop move?|Diagonally, any number of squares|In an L shape|One square in any direction','How does a knight move?|In an L shape, and it can jump over pieces|Diagonally|In straight lines only','How far can a pawn move the first time?|One or two squares forward|Up to three squares forward|One square in any direction','Which squares are the centre?|d4, e4, d5 and e5|a1, h1, a8 and h8|c3, f3, c6 and f6','Why should you castle early?|It makes the king safer and brings in a rook|It attacks the enemy queen|It wins a pawn','What should you usually develop first?|Knights and bishops|The queen|The rooks','Why not bring the queen out too early?|She gets chased and you lose time|She cannot move backwards|The rules do not allow it','Which squares are weakest at the start?|f2 and f7, guarded only by the king|a2 and a7, guarded by rooks|d1 and d8, under the queens'];
