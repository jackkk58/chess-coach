// More openings, in the same format as openings-data.js. SHOW2 is the move count shown on each opening's card.
export const OPS2 = [
{id:'four-knights',n:'Four Knights Game',side:'w',lv:'Beginner',about:'Both sides bring out their knights first. It is classical, safe and a great way to practise sound development.',plans:['Pin with Bb5 and castle at once.','Prepare d4 with Re1 once the c3 pawn is there to support it.','Play Bg5 to pin the f6 knight when Black cannot chase the bishop easily.'],trap:'Avoid the natural 4.Bc4? because 4...Nxe4! 5.Nxe4 d5 forks bishop and knight, and Black wins the piece back with a good centre.',L:[
['Spanish main line',0,`e4 Takes the centre.
e5 Black matches it.
Nf3 Attacks e5.
Nc6 Defends e5.
Nc3 Protects e4 and develops.
Nf6 All four knights are out.
Bb5 Pressures the knight that defends e5.
Bb4 Black copies.
O-O The king is safe, so the c3 knight is no longer pinned.
O-O Black does the same.
d3 Protects e4 and opens the c1 bishop.
d6 Protects e5.
Bg5 Pins the f6 knight. Nd5 is now a serious idea.
Bxc3 Black removes the knight before it lands on d5.
bxc3 Doubled pawns, but they support d4.
Qe7 Makes room on d8 for the knight.
Re1 Prepares d4.
Nd8 Heads for e6 to question the bishop.
d4 White takes the centre.
Ne6 Hits the g5 bishop and d4. The game is balanced.`],
['Scotch Four Knights',6,`d4 Opens the centre instead of pinning.
exd4 Black takes.
Nxd4 The knight recaptures in the centre.
Bb4 Pins the c3 knight and threatens e4.
Nxc6 Trades to gain time.
bxc6 Recaptures towards the centre.
Bd3 Protects e4 and prepares to castle.
d5 Black strikes in the centre.
exd5 White trades.
cxd5 Black keeps a centre pawn.
O-O White castles.
O-O Black castles.
Bg5 Pins the knight and leans on d5.
c6 Supports d5. The position is level and open.`],
['Rubinstein, 4...Nd4',7,`Nd4 Black refuses to copy and hits the bishop.
Ba4 Keeps the bishop and the tension.
Bc5 Offers the e5 pawn for quick play.
Nxe5 White accepts.
O-O Black castles instead of winning it back at once.
Nd3 Steps back and hits the c5 bishop.
Bb6 The bishop keeps its diagonal.
e5 Gains space and attacks the knight.
Ne8 It drops back. Black will play ...d6 and has open lines for the pawn.`]]},
{id:'bishops-opening',n:'Bishop\'s Opening',side:'w',lv:'Beginner',about:'White aims at f7 on move two. You keep the f-pawn free, avoid the Petrov, and can still switch into a quiet Italian.',plans:['Build with d3 and Nf3 for a steady Italian setup.','Keep the bishop on the long diagonal; b3 is its safe home.','Watch for quick d4 breaks if Black is slow.'],trap:'Do not chase a four-move mate with an early Qh5. Black defends easily and gains time by attacking your queen.',L:[
['Main line with ...c6',0,`e4 Takes the centre.
e5 Black matches it.
Bc4 Points at f7 straight away.
Nf6 Attacks e4.
d3 Protects e4 and opens the c1 bishop.
c6 Prepares ...d5 to push the bishop.
Nf3 Attacks e5.
d5 Black takes the centre and hits the bishop.
Bb3 Steps back but keeps pressing d5.
Bd6 Protects e5.
exd5 Opens the centre while Black is uncastled.
cxd5 Black keeps two centre pawns.
Bg5 Pins the knight that guards d5.
Be6 Protects d5 again.
Nc3 Attacks d5 again.
Nbd7 Protects the pinned knight.
O-O White castles and will press the d5 and e5 pawns with Re1.`],
['Italian transposition',5,`Nc6 Black develops normally.
Nf3 Now it is an Italian, and Black never got a Petrov.
Bc5 The classical square.
c3 Prepares d4.
d6 Supports e5.
O-O White castles.
O-O Black castles.
Re1 Supports e4 before a later d4.`],
['Urusov Gambit',4,`d4 Opens the game at once.
exd4 Black takes.
Nf3 Offers the e-pawn for quick development.
Nxe4 Black accepts.
Qxd4 The queen lands in the centre and hits the knight.
Nf6 The safest retreat.
Bg5 Pins the knight.
Be7 Breaks the pin.
Nc3 White is far ahead in development.
c6 Prepares ...d5.
O-O-O The rook joins on the d-file.
d5 Black closes the diagonal in time.
Rhe1 Every white piece is working. That is the return for one pawn.`]]},
{id:'reti-opening',n:'Réti Opening',side:'w',lv:'Improver',about:'White develops the knight, then attacks d5 from the side. The bishops work from b2 and g2, and the centre pawns wait.',plans:['Put the bishops on g2 and b2 and press on the centre from afar.','Trade on d5 or keep the tension; choose what annoys Black more.','Break with d4 or e4 once every piece is ready.'],trap:'Do not wait forever. If Black gets both ...d5 and ...e5 in and you never challenge them, your bishops stare at a wall.',L:[
['Main setup',0,`Nf3 Develops, controls e5 and keeps the plan hidden.
d5 Black takes the centre.
c4 Attacks d5 from the side.
e6 Black supports it.
g3 The bishop is going to g2.
Nf6 Natural development.
Bg2 Presses d5 along the long diagonal.
Be7 Prepares to castle.
O-O The king is safe.
O-O Black castles.
b3 Protects c4 and prepares the second bishop.
c5 Black takes more space.
Bb2 Both bishops now rake the board.
Nc6 Develops.
e3 Prepares d4 and guards it.
b6 The c8 bishop will go to b7.
Nc3 Adds pressure on d5. The central fight starts now.`],
['Accepted, 2...dxc4',3,`dxc4 Black takes the side pawn.
e3 Opens the bishop to win it back.
Nf6 Develops.
Bxc4 The pawn is back.
e6 Blunts the bishop.
O-O White castles.
c5 Black claims a share of the centre.
b3 The bishop comes to b2, facing the kingside.`],
['Advance, 2...d4',3,`d4 Black gains space.
g3 The g2 bishop will enjoy the open diagonal.
Nc6 Supports d4.
Bg2 On the long diagonal.
e5 Black builds a big centre.
d3 Stops ...e4 and opens the c1 bishop.
Nf6 Develops.
O-O A King's Indian with colours reversed and an extra move. Aim for e3 or b4.`]]},
{id:'trompowsky',n:'Trompowsky Attack',side:'w',lv:'Improver',about:'The bishop comes to g5 on move two. It takes Black out of the King\'s Indian and Nimzo before they start.',plans:['Take on f6 when it doubles Black\'s pawns.','Meet ...Ne4 with Bf4, then chase the knight with f3.','Use the time gained to build a pawn centre with e4.'],trap:'Remember the loose bishop. A careless e3 can allow a queen check on a5 that wins it on g5.',L:[
['Main line 2...Ne4',0,`d4 Takes the centre.
Nf6 Stops e4.
Bg5 The Trompowsky.
Ne4 Hits the bishop.
Bf4 Keeps the bishop. The knight will be chased.
c5 Hits d4.
f3 Pushes the knight.
Qa5+ A useful check first.
c3 Blocks.
Nf6 The knight goes home.
Nd2 Prepares Nb3 with gain of time.
cxd4 Black takes.
Nb3 Hits the queen before recapturing.
Qb6 It steps away and defends d4.
Qxd4 White wins the pawn back and offers a trade.
Nc6 Hits the queen.
Qxb6 Trades.
axb6 Black's b-pawns are doubled. White has a small, lasting edge.`],
['2...e6',3,`e6 Allows the big centre.
e4 White takes it.
h6 Asks the bishop to decide.
Bxf6 Gives up the bishop for time.
Qxf6 The queen recaptures.
Nf3 Develops and holds d4.
d6 Prepares ...e5 later.
Nc3 Natural.
g6 The bishop will go to g7.
Qd2 Prepares to castle long.
Bg7 Black has two bishops.
O-O-O White has space and faster development.`],
['2...d5',3,`d5 Takes the centre.
Bxf6 Damages the pawns.
exf6 Opens the c8 bishop.
e3 Solid. White will attack d5 with c4.
Bd6 Develops.
c4 Challenges d5.
dxc4 Black takes.
Bxc4 White develops with the recapture.
O-O Black castles.
Nc3 White has the better pawn structure, Black has the bishop pair.`]]},
{id:'kings-indian-attack',n:'King\'s Indian Attack',side:'w',lv:'Beginner',about:'One setup against many defences: knight to f3, bishop to g2, castle, then push e5 and attack the king.',plans:['Play e4–e5 to cramp Black and point your pieces at the kingside.','Bring the d2 knight round by f1 to e3 or g4.','March the h-pawn to loosen the squares near the king.'],trap:'The attack needs a closed centre. If Black can open the d-file, sort out your centre before you push the h-pawn.',L:[
['Against the French',0,`e4 Takes the centre.
e6 The French setup.
d3 Skips the usual d4 for a slower plan.
d5 Black claims the centre.
Nd2 Protects e4 and avoids a queen trade.
Nf6 Attacks e4.
Ngf3 Develops.
c5 Takes queenside space.
g3 The bishop is going to g2.
Nc6 Develops.
Bg2 The setup is nearly complete.
Be7 Prepares to castle.
O-O White castles.
O-O Black castles into your plan.
Re1 Supports e5.
b5 Black runs on the queenside.
e5 The key push. It takes f6 away from the knight.
Nd7 It must move.
Nf1 Heads for the kingside.
a5 Black keeps running.
h4 Gains space next to the king.
b4 The race is on.
Bf4 Protects e5. Next come Ne3 or N1h2 and Ng4.`],
['Against the Caro-Kann',1,`c6 The Caro-Kann.
d3 The same quiet plan.
d5 Black takes the centre.
Nd2 Protects e4.
e5 Black builds a big centre.
Ngf3 Attacks e5.
Bd6 Protects it.
g3 As always.
Nf6 Develops.
Bg2 On the long diagonal.
O-O Black castles.
O-O White castles.
Re8 Supports e5.
Re1 Puts the question to d5. Take on d5 or push d4 next.`],
['Against the Sicilian',1,`c5 The Sicilian.
Nf3 Develops.
e6 Black plans ...d5.
d3 Switches to the King's Indian Attack.
Nc6 Develops.
g3 The bishop is going to g2.
d5 Takes the centre.
Nbd2 Protects e4.
Bd6 Controls e5.
Bg2 The usual home.
Nge7 Avoids e5 coming with gain of time.
O-O White castles.
O-O Black castles.
Re1 Prepares e5. Your plan is the same as against the French.`]]},
{id:'philidor-defence',n:'Philidor Defence',side:'b',lv:'Beginner',about:'Black guards e5 with a pawn and keeps a compact shape. It is easy to learn and hard to break down.',plans:['Hold e5 with ...Nbd7, ...Be7 and ...c6.','Gain queenside space later with ...b5 or ...b6 and ...Bb7.','Trade on d4 only when it opens lines for your pieces.'],trap:'Avoid an early ...Bg4 pin. After dxe5 Black often has to give the bishop for a knight, or worse, walks into Légal\'s Mate.',L:[
['Hanham main line',0,`e4 White takes the centre.
e5 Black matches it.
Nf3 Attacks e5.
d6 The Philidor: a pawn does the guarding.
d4 White strikes.
Nf6 Attacks e4 rather than give up the centre.
Nc3 Protects e4.
Nbd7 Supports e5. This is the Hanham setup.
Bc4 Aims at f7.
Be7 Covers g5 and prepares to castle.
O-O White castles.
O-O Black castles.
Re1 Supports e4.
c6 Gives the queen c7 and prepares ...b5.
a4 Stops ...b5.
b6 The bishop will go to b7 and press e4.`],
['Exchange Variation',5,`exd4 Gives up the centre for easy development.
Nxd4 White recaptures.
Nf6 Attacks e4.
Nc3 Protects it.
Be7 Prepares to castle.
Be2 A quiet square.
O-O Black castles.
O-O White castles.
Re8 Presses down the e-file.
f4 White takes space.
Bf8 Uncovers the rook against e4.
Bf3 White holds. Black will play ...c5 or ...Nbd7.`]]},
{id:'pirc-defence',n:'Pirc Defence',side:'b',lv:'Improver',about:'Black lets White build a centre, then attacks it with the g7 bishop and a timely ...e5 or ...c5. Flexible and full of fight.',plans:['Hit d4 with the g7 bishop, ...Nc6 and ...Bg4.','Choose ...e5 against quiet play and ...c5 against f4.','Expand with ...c6 and ...b5 if White castles long.'],trap:'Do not drift. If White gets Be3, Qd2, Bh6 and h4–h5 for free, your king is in danger. Start ...c6 and ...b5 early.',L:[
['Classical',0,`e4 White takes the centre.
d6 Controls e5.
d4 White takes more.
Nf6 Attacks e4.
Nc3 Protects it.
g6 The bishop is going to g7.
Nf3 The calm Classical setup.
Bg7 Eyes d4.
Be2 Prepares to castle.
O-O Black castles.
O-O White castles.
Bg4 Will trade a defender of d4.
Be3 Supports d4.
Nc6 Adds pressure.
Qd2 Connects the rooks.
e5 The central strike.
d5 White closes.
Ne7 The knight heads for the kingside. ...f5 is the plan.`],
['Austrian Attack',6,`f4 The most aggressive setup.
Bg7 Develops.
Nf3 Supports the centre.
c5 Hits it before e5 comes.
dxc5 White takes.
Qa5 Pins the c3 knight's duties and hits c5.
Bd3 Protects e4.
Qxc5 The pawn is back.
Qe2 Prepares Be3.
O-O Black castles.
Be3 Hits the queen.
Qa5 Steps back to a good square.
O-O White castles.
Bg4 Pins the knight and eases Black's game.`],
['The 150 Attack',6,`Be3 Plans Qd2 and Bh6.
c6 Waits with the bishop and prepares ...b5.
Qd2 The attacking setup.
b5 Counterplay first.
Bd3 Protects e4.
Nbd7 Develops.
Nf3 White develops too.
e5 Black takes a share of the centre.`]]},
{id:'alekhine-defence',n:'Alekhine\'s Defence',side:'b',lv:'Adventurous',about:'Black invites White\'s pawns forward, then attacks them. It takes most opponents out of their comfort zone on move one.',plans:['Chip at the centre with ...d6 and later ...c5 or ...f6.','Pin the f3 knight with ...Bg4 to weaken d4 and e5.','Do not fear moving the knight; every white pawn move leaves a target.'],trap:'Do not grab on e5 without counting. If your bishop leaves c8, look at Qb3 hitting b7 and f7 together.',L:[
['Modern Variation',0,`e4 White takes the centre.
Nf6 Attacks e4 at once.
e5 White chases the knight.
Nd5 A central square.
d4 Supports e5.
d6 Challenges the pawn.
Nf3 The calm, strong reply.
Bg4 Pins the defender of e5 and d4.
Be2 Breaks the pin.
e6 Solid, with the bishop already outside.
O-O White castles.
Be7 Develops.
c4 Pushes the knight.
Nb6 Eyes c4.
Nc3 Develops.
O-O Black castles.
Be3 Supports d4.
d5 Fixes the centre and hits c4.
c5 White gains space.
Bxf3 Removes a defender first.
Bxf3 White recaptures.
Nc4 The knight lands on a great square, hitting b2 and e3.`],
['Exchange Variation',6,`c4 Pushes the knight first.
Nb6 It steps back.
exd6 White avoids tension.
exd6 A simple, healthy recapture.
Nc3 Develops.
Be7 Develops.
Bd3 Points at h7.
Nc6 Eyes d4 and b4.
Nge2 Protects d4 and avoids a pin on f3.
Bg4 Develops with a small threat.
O-O White castles.
O-O Black castles with a sound position.`],
['Four Pawns Attack',6,`c4 Pushes the knight.
Nb6 It steps back.
f4 White wants everything.
dxe5 Open the centre.
fxe5 White recaptures.
Nc6 Attacks d4.
Be3 Protects it.
Bf5 The bishop gets out before ...e6.
Nc3 Develops.
e6 Solid support.
Nf3 Develops.
Be7 Black castles next and breaks with ...f6.`]]},
{id:'dutch-defence',n:'Dutch Defence',side:'b',lv:'Adventurous',about:'Black stops e4 with the f-pawn and plays for a kingside attack from move one. Risky, but never dull.',plans:['Control e4 and aim for ...e5.','In the Leningrad, use ...Qe8 to support ...e5 or swing to h5.','In the Stonewall, plant a knight on e4 and attack the king.'],trap:'Your king\'s diagonal from e8 to h5 is open. Look for a queen check on h5 before every g-pawn move.',L:[
['Leningrad',0,`d4 White takes the centre.
f5 Controls e4.
g3 The bishop is going to g2.
Nf6 Develops and covers h5.
Bg2 Eyes the long diagonal.
g6 The Leningrad setup.
Nf3 Develops.
Bg7 The bishop supports ...e5.
O-O White castles.
O-O Black castles.
c4 Takes space.
d6 Prepares ...e5.
Nc3 Controls e4 and d5.
Qe8 Supports ...e5 and can go to h5.
d5 White stops ...e5 from coming smoothly.
Na6 Heads for c5.`],
['Stonewall',5,`e6 Black chooses a solid wall.
Nf3 Develops.
d5 The wall goes up: d5, e6 and f5.
O-O White castles.
Bd6 The best square, watching e5.
c4 Attacks the wall.
c6 Completes it.
b3 Plans Ba3 to trade Black's good bishop.
Qe7 Stops Ba3.
Bb2 Changes plan.
O-O Black castles and will play ...Ne4.`],
['Classical',5,`e6 Flexible.
Nf3 Develops.
Be7 Prepares to castle.
O-O White castles.
O-O Black castles.
c4 Takes space.
d6 Aims for ...e5.
Nc3 Develops.
a5 Holds up b4 and gives the b8 knight a6.`]]},
{id:'queens-indian',n:'Queen\'s Indian Defence',side:'b',lv:'Advanced',about:'When White avoids the Nimzo with 3.Nf3, Black controls e4 from the queenside. It is calm, sound and hard to beat.',plans:['Control e4 with the b7 bishop and a knight.','Use ...Ba6 to tie White to the c4 pawn.','Break with ...c5 or ...d5 when developed.'],trap:'In the ...Bb4+ lines beware of Ng5: it can uncover the g2 bishop on b7 while the queen threatens h7.',L:[
['Main line ...Ba6',0,`d4 White takes the centre.
Nf6 Stops e4.
c4 Gains space.
e6 Prepares ...Bb4 or ...d5.
Nf3 Avoids the Nimzo-Indian.
b6 The Queen's Indian.
g3 White will oppose on the long diagonal.
Ba6 Hits c4 straight away.
b3 Protects it.
Bb4+ Asks an awkward question.
Bd2 Blocks.
Be7 Goes back; the d2 bishop is a little misplaced.
Bg2 Develops.
c6 Prepares ...d5 with full support.
Bc3 Improves the bishop.
d5 Takes the centre.
Ne5 Jumps to the outpost.
Nfd7 Challenges it.
Nxd7 White trades.
Nxd7 Black recaptures and develops.
Nd2 Supports c4 and e4.
O-O Black castles.
O-O White castles. ...Rc8 and ...c5 or ...b5 come next.`],
['Classical ...Bb7',7,`Bb7 Takes the long diagonal.
Bg2 Opposes it.
Be7 Develops.
O-O White castles.
O-O Black castles.
Nc3 Wants e4.
Ne4 Stops it.
Qc2 Challenges the knight.
Nxc3 Trades a pair.
Qxc3 White recaptures.
c5 Hits d4. Black is very solid.`],
['Petrosian, 4.a3',6,`a3 Spends a move to stop ...Bb4.
Bb7 Controls e4.
Nc3 Now safe from the pin.
d5 Takes the centre.
cxd5 White trades.
Nxd5 Keeps the bishop's diagonal open.
Qc2 Prepares e4.
Nxc3 Trades before e4 comes with tempo.
bxc3 White has a big centre.
Be7 Develops.
e4 White takes it all.
O-O Black castles and will hit back with ...c5.`]]},
{id:'modern-benoni',n:'Modern Benoni',side:'b',lv:'Advanced',about:'Black gives White the centre in return for a queenside majority, an open e-file and a powerful g7 bishop.',plans:['Push the queenside majority with ...a6 and ...b5.','Press e4 with ...Re8 and the f6 knight.','Keep pieces active; a passive Benoni is a lost one.'],trap:'Watch the e5 push. If White gets it in with support, your d6 pawn and f6 knight fall apart together.',L:[
['Classical',0,`d4 White takes the centre.
Nf6 Stops e4.
c4 Gains space.
c5 Challenges d4.
d5 White pushes past.
e6 Chips at the wedge.
Nc3 Supports d5.
exd5 Opens the e-file.
cxd5 White recaptures.
d6 Stops d6 and fixes the structure.
e4 White takes space.
g6 The bishop is going to g7.
Nf3 Develops.
Bg7 The Benoni bishop.
Be2 Prepares to castle.
O-O Black castles.
O-O White castles.
Re8 Presses e4.
Nd2 Protects e4 and heads for c4.
Na6 On the way to c7.
f3 Holds e4 firmly.
Nc7 Supports ...b5.
a4 Stops it.
b6 Prepares ...Ba6 and ...a6 with ...b5 later.`],
['Fianchetto',10,`g3 White chooses the calm setup.
g6 Black does the same.
Bg2 Protects d5.
Bg7 On the long diagonal.
Nf3 Develops.
O-O Black castles.
O-O White castles.
a6 Prepares ...b5.
a4 Stops it.
Nbd7 Heads for e5 or b6.`],
['Modern main line',14,`h3 Stops ...Bg4.
O-O Black castles.
Bd3 Protects e4.
b5 The energetic answer!
Nxb5 White takes the pawn.
Re8 Hits e4.
O-O White castles.
Nxe4 Black wins the pawn back.
Re1 Pins the knight against the rook.
a6 Pushes the b5 knight first.
Na3 It goes to the edge.
Nf6 Black is active and level in material.`]]},
{id:'benko-gambit',n:'Benko Gambit',side:'b',lv:'Adventurous',about:'Black gives a queenside pawn for open a and b files. The pressure lasts even into the endgame, so the plans are easy to remember.',plans:['Put rooks on a8 and b8 and press a2 and b2.','Let the g7 bishop work with the rooks.','Do not fear queen trades; the endgames are often good for you.'],trap:'If White plays 5.Nc3 and 6.e4, do not take on e4 too soon. A quick Qe2 can threaten mate on d6 with the b5 knight.',L:[
['Accepted, king walk',0,`d4 White takes the centre.
Nf6 Stops e4.
c4 Gains space.
c5 Challenges d4.
d5 White pushes past.
b5 The Benko Gambit.
cxb5 White takes.
a6 Offers more to open the files.
bxa6 White accepts fully.
g6 Calmly prepares the bishop.
Nc3 Prepares e4.
Bxa6 Recaptures and stares at f1.
e4 White lets the bishops be traded.
Bxf1 Takes away castling.
Kxf1 The king recaptures.
d6 Holds e5.
Nf3 Develops.
Bg7 The key bishop.
g3 Makes a home on g2.
O-O Black castles.
Kg2 The king is safe.
Nbd7 Next come ...Qa5 and ...Rfb8 with lasting pressure.`],
['Fianchetto',12,`g3 Keeps the right to castle.
d6 Solid.
Bg2 Develops.
Bg7 Develops.
Nf3 Develops.
Nbd7 Eyes b6 and e5.
O-O White castles.
O-O Black castles. The a and b files are yours.`],
['Declined with a4',6,`a4 Refuses to take.
b4 Gains space.
Nd2 Prepares e4 and c4 support.
g6 The usual bishop plan.
e4 White takes the centre.
d6 Stops e5.
b3 Prepares Bb2.
Bg7 Develops.
Bb2 Opposes it.
O-O Black castles and will break with ...e6 or ...e5.`]]}
];
export const X2 = {
'four-knights':{t:['Trap: copying too long',13,`Bg4 Black copies once too often.
Nd5 Breaks the pin's comfort: f6 is under real pressure.
Nd4 Still copying.
Nxb4 Takes the bishop.
Nxb5 Black takes one too.
Nd5 Back to the great square.
Nd4 The copy goes on.
Qd2 White stops the symmetry with a threat.
Qd7 The last copy, and it loses.
Bxf6 Tears open the king.
Bxf3 Black takes the knight.
Ne7+ Check, driving the king to the corner.
Kh8 Forced.
Bxg7+ Rips away the cover.
Kxg7 Forced.
Qg5+ The queen arrives.
Kh8 The only square.
Qf6# Checkmate.`],d:['Spanish, deep line',20,`Bc1 The bishop goes home but keeps its future.
c5 Challenges the centre.
g3 Prepares Bg2 or f4 ideas.
Qc7 Supports e5.
d5 White closes and gains space.
Nd8 The knight regroups. White will push f4, Black looks to ...b5.`],r:['Rare: Halloween Gambit',6,`Nxe5 A whole knight for the centre! Unsound, but scary.
Nxe5 Black takes.
d4 Gains time.
Nc6 The knight retreats.
d5 Gains more time.
Ne5 It jumps back.
f4 And again.
Ng6 To the edge of safety.
e5 The pawns roll.
Ng8 Home. White has space and time, Black has an extra knight and stands better with calm play.`],q:['Which pieces come out first in this opening?|All four knights|Both queens|The rooks','Why is 4.Bc4 a slip?|Black has 4...Nxe4 and then the ...d5 fork|It blocks the queen|It loses the f2 pawn by force','In the Scotch Four Knights, what does 4...exd4 5.Nxd4 Bb4 threaten?|To win the e4 pawn|Mate on e1|To trap the d4 knight','What does White give up in the Halloween Gambit?|A knight for one pawn and space|A rook for a bishop|Two pawns']},
'bishops-opening':{t:['Trap: the double attack',4,`d4 Opens the centre.
Nxe4 Greedy.
dxe5 White takes and opens the d-file for the queen.
Bc5 Black eyes f2, but forgets d5.
Qd5 Threatens mate on f7 and hits e4 and c5.
Bxf2+ A desperate check.
Kf1 Steps aside.
O-O Stops the mate.
Qxe4 White has won a piece.`],d:['Frankenstein–Dracula',4,`Nc3 A Vienna by another route.
Nxe4 The provocative answer.
Qh5 Threatens mate on f7.
Nd6 Covers f7 and hits the bishop.
Bb3 Keeps the diagonal.
Nc6 Develops and lets the storm come.
Nb5 Attacks the d6 knight.
g6 Pushes the queen.
Qf3 Threatens f7 again.
f5 Blocks the file.
Qd5 Renews the threat.
Qe7 The only defence.
Nxc7+ Forks king and rook.
Kd8 The king steps up.
Nxa8 White takes the rook.
b6 Black will trap the knight and has fierce play for the exchange.`],r:['Rare: 2...f5',3,`f5 The Calabrese: Black copies the King's Gambit.
d3 Calm and strong.
Nf6 Develops.
f4 Hits back at the centre.
d6 Supports e5.
Nf3 White develops with a pleasant edge.`],q:['What does 2.Bc4 aim at?|f7|b7|h7','Which defence does 2.Bc4 avoid?|The Petrov|The Sicilian|The French','What does White get in the Urusov Gambit?|Fast development for a pawn|A better endgame|An extra piece','In the Frankenstein–Dracula, what does Black give up?|A rook, for a knight and an attack|The queen|Castling only']},
'reti-opening':{t:['Trap: keeping the pawn',3,`dxc4 Black takes.
e3 Attacks c4.
b5 Greedy defence.
a4 Undermines it.
c6 Holds on.
axb5 Opens the a-file.
cxb5 Recaptures.
b3 Breaks the chain for good.
cxb3 Black takes.
Bxb5+ Check with gain of time.
Bd7 Blocks.
Qxb3 White has open lines and far better development for one pawn.`],d:['Against ...c6 and ...Bf5',3,`c6 The solid Slav setup.
b3 Protects c4.
Nf6 Develops.
g3 Prepares Bg2.
Bf5 The bishop gets out first.
Bg2 On the long diagonal.
e6 Solid.
O-O White castles.
Be7 Develops.
Bb2 The second bishop.
O-O Black castles.
d3 Takes e4 from the f5 bishop's friends.
h6 Gives the bishop a retreat on h7.
Nbd2 Ready for a3, b4 or e4.`],r:['Rare: 3.b4 against ...d4',3,`d4 Black gains space.
b4 Grabs space on the other wing.
f6 Supports ...e5.
e3 Chips at d4.
e5 Black builds a big centre.
c5 Opens the diagonal for the f1 bishop.
a5 Attacks the chain.
Bb5+ An annoying check.
c6 Blocks.
Bc4 The bishop stops Black castling easily.`],q:['How does White fight for the centre in the Réti?|From the sides, with c4 and the bishops|With an early queen move|By pushing e4 and d4 on moves one and two','After 2...dxc4, what is a simple way to win the pawn back?|e3 and Bxc4|h4 and Rh3|Ng5 and Nxf7','After 2...d4 3.g3, which opening do you have in reverse?|A Benoni or King\'s Indian structure|A French|A Scandinavian','Why does Black play ...h6 in the ...Bf5 line?|To keep the bishop with a retreat on h7|To attack a g5 bishop|To prepare ...g5 and mate']},
trompowsky:{t:['Trap: the g5 lunge',5,`g5 Chases the bishop and opens a fatal diagonal.
Be5 Steps into the centre and hits h8.
f6 Attacks the bishop again.
e3 Ignores it! The queen now sees h5.
fxe5 Black takes the bishop.
Qh5# Checkmate.`],d:['The b2 pawn hunt',6,`d5 Gains space.
Qb6 Hits b2.
Nd2 Offers it.
Qxb2 Black takes.
Nxe4 White removes the knight.
Qb4+ Wins the piece back.
Qd2 Offers a trade.
Qxe4 Black takes.
e3 White has open lines and quick development for a pawn.`],r:['Rare: 3.h4',4,`h4 The Raptor: if Black takes on g5, the h-file opens.
d5 Supports the knight.
Nd2 Challenges it.
Nxd2 Trades.
Qxd2 White recaptures.
c5 Hits d4.
e3 Holds the centre. White can castle long.`],q:['What does 2.Bg5 threaten to do?|Take on f6 and double the pawns|Win the queen|Mate on e7','After 2...Ne4 3.Bf4, how does White chase the knight?|With f3|With h4|With Qa4','After 2...e6 3.e4 h6, what does White usually do?|Takes on f6|Retreats to c1|Sacrifices on f7','What is the idea of 3.h4?|To open the h-file if Black takes on g5|To stop ...g6|To trade queens']},
'kings-indian-attack':{t:['Trap: the pawn fork',7,`Bd6 A natural square, but not here.
e5 Forks bishop and knight.
Bxe5 Black grabs a pawn for the piece.
Nxe5 White is a piece for a pawn ahead.`],d:['Fischer\'s attack',23,`a4 Black pushes on.
a3 Stops the pawn from reaching a3.
bxa3 Black opens a file.
bxa3 White recaptures.
Na5 Heads for b3 or c4.
Ne3 Joins the kingside and eyes d5.
Ba6 Active.
Bh3 A subtle move: it targets e6.
d4 Black gains space but gives up e4.
Nf1 On to g4 by way of h2. White's attack is easier to play.`],r:['Rare: against 1...e5',1,`e5 Black takes an equal share.
d3 The setup still works.
Nf6 Develops.
Nf3 Attacks e5.
Nc6 Protects it.
g3 The usual plan.
d5 Black takes the centre.
exd5 Trades before e4 becomes a target.
Nxd5 The knight recaptures.
Bg2 Presses the d5 knight.
Bc5 Develops.
O-O White is safe, with a Pirc-like game and an extra move.`],q:['Where does White\'s light-squared bishop go?|g2|b5|c4','Which pawn push starts the kingside attack?|e4 to e5|a2 to a4|c2 to c4','Why does the d2 knight go to f1?|To reach the kingside by e3 or h2|To protect the king from checks|To make way for a3','When is the h-pawn attack risky?|When the centre can be opened|When Black has castled short|When the knight is on f1']},
'philidor-defence':{t:['Trap: the greedy attack',10,`Ng5 White rushes at f7.
O-O Black simply castles.
Bxf7+ White cashes in.
Rxf7 Black takes.
Ne6 Hits the queen.
Qe8 Steps away.
Nxc7 Hits queen and rook.
Qd8 Back again.
Nxa8 White has the rook, but the knight is stuck.
b5 The point: the a8 knight cannot get out easily, and Black gets active play for the exchange.`],v:['Larsen Variation',5,`exd4 Opens the diagonal for a g7 bishop.
Nxd4 White recaptures.
g6 A Pirc-like setup.
Nc3 Develops.
Bg7 Hits d4.
Be3 Protects it.
Nf6 Develops.
Qd2 Plans to castle long.
O-O Black castles and attacks on the queenside.`],d:['4.dxe5 line',6,`dxe5 The direct test.
Nxe4 Black takes the centre pawn.
Qd5 Hits the knight and f7.
Nc5 Steps back safely.
Bg5 Gains time on the queen.
Qd7 Awkward but fine.
exd6 Takes.
Bxd6 Develops with the recapture.
Nc3 Develops.
O-O Black is level and safe.`],r:['Rare: 3.Bc4',4,`Bc4 White aims at f7 before opening the centre.
Be7 Covers g5 so there are no quick tricks.
d4 Now White strikes.
exd4 Trades.
Nxd4 White recaptures.
Nf6 Attacks e4.
Nc3 Protects it.
O-O Black castles.
O-O White castles.
Nc6 Challenges the d4 knight. Black is solid.`],q:['How does Black defend e5 in the Philidor?|With 2...d6|With 2...Nc6|With 2...Qe7','What is the drawback of 2...d6?|It shuts in the f8 bishop for a while|It loses a pawn|It stops castling','In the Hanham, which knight move supports e5?|...Nbd7|...Na6|...Nh5','In the 4.dxe5 line after 5.Qd5, where does the knight go?|c5|g5|d6 only']},
'pirc-defence':{t:['Trap: grabbing the g4 knight',6,`f4 The Austrian Attack.
Bg7 Develops.
Nf3 Develops.
c5 Hits the centre.
Bb5+ A testing check.
Bd7 Blocks.
e5 Attacks the knight.
Ng4 It jumps forward to e3.
h3 Attacks the knight, but Black can ignore it.
Bxb5 Trades first.
Nxb5 White takes back.
Qa5+ Hits the king and the b5 knight.
Nc3 Forced back.
cxd4 Hits the pinned knight. The g4 knight is still hanging.
hxg4 The greedy capture.
dxc3 Black takes one too, and White's centre and queenside are falling apart.`],d:['Austrian, 8.e6 draw',6,`f4 The Austrian Attack.
Bg7 Develops.
Nf3 Develops.
c5 Hits the centre.
Bb5+ The sharpest line.
Bd7 Blocks.
e5 Attacks the knight.
Ng4 Forward.
e6 White throws in the pawn.
fxe6 Black accepts.
Ng5 Hits e6 and the g4 knight.
Bxb5 Ignores it.
Nxe6 Attacks the queen.
Bxd4 The stunning reply: let her go!
Nxd8 White takes.
Bf2+ Check.
Kd2 The only good square.
Be3+ Check again.
Ke1 Back.
Bf2+ Perpetual check. A famous draw.`],r:['Rare: 4.Bg5',6,`Bg5 The Byrne Variation.
Bg7 Develops.
Qd2 Plans Bh6.
h6 Asks the bishop.
Bh4 Keeps the pin.
g5 Pushes it.
Bg3 The bishop lands on g3.
Nh5 Black wins the bishop pair.`],q:['What does Black do in the Pirc?|Lets White take the centre, then attacks it|Copies White\'s moves|Trades queens early','Against the Austrian Attack (f4), which break is best?|...c5|...a5|...h5','Against Be3 and Qd2, what counterplay should Black start?|...c6 and ...b5|...h5 and ...h4|...Kh8 and ...Rg8','How does the sharp 8.e6 line usually end?|In perpetual check|In a white mating attack|In a queen endgame']},
'alekhine-defence':{t:['Trap: the early sacrifice',2,`Bc4 White ignores the attack on e4.
Nxe4 Take it. White has only a flashy trick.
Bxf7+ The trick: drag the king out.
Kxf7 Black accepts.
Qh5+ Checks to win the knight back.
Kg8 Calm. The king is safer here than it looks.
Qd5+ Hits the king and the knight.
e6 Blocks with gain of time.
Qxe4 White has the piece back.
d5 Black owns the centre and the bishop pair, and stands better.`],d:['Four Pawns, deep line',6,`c4 Pushes the knight.
Nb6 It steps back.
f4 White builds the big centre.
dxe5 Opens it.
fxe5 White recaptures.
Nc6 Hits d4.
Be3 Protects it.
Bf5 Develops outside the chain.
Nc3 Develops.
e6 Solid.
Nf3 Develops.
Bg4 Moves again to pin the knight.
Be2 Breaks the pin.
Bxf3 Damages the pawns.
gxf3 White keeps d4 protected.
Qh4+ Checks before White can settle.
Bf2 Blocks.
Qf4 The queen sits well. White keeps the better centre, but the king has no easy home.`],r:['Rare: 2.Nc3',2,`Nc3 White just protects e4.
d5 Takes the centre.
exd5 White trades.
Nxd5 The knight recaptures.
Bc4 Hits it.
Nb6 Steps back with tempo.
Bb3 The bishop keeps its diagonal.
Nc6 Develops.
Nf3 Develops.
Bf5 Black is comfortable.`],q:['What does 1...Nf6 do?|Attacks e4 and invites e5|Protects e5|Prepares to castle long','After 2.e5, where does the knight go?|d5|h5|g8','What is Black\'s main target in the Alekhine?|White\'s advanced centre pawns|The h2 pawn|The a1 rook','In the Modern line, which white piece does ...Bg4 pin?|The f3 knight|The e2 bishop|The d4 pawn']},
'dutch-defence':{t:['Trap: do not take the bishop',2,`Bg5 White stops a smooth ...Nf6.
h6 Asks the bishop.
Bh4 It steps back.
g5 Chases it.
e3 Leaves it hanging on purpose: 4...gxh4 5.Qh5 is checkmate.
Nf6 The right move. It covers h5, so the threat is gone.
Bg3 The bishop has to move after all.
d6 Takes e5 away from the bishop.
h4 White chips at the pawns.
Rg8 Holds g5. The game goes on with chances for both.`],d:['Staunton Gambit',2,`e4 White offers the pawn at once.
fxe4 Black accepts.
Nc3 Attacks e4.
Nf6 Protects it.
Bg5 Pins the defender.
Nc6 Best: develop and let e4 go if needed.
d5 Pushes the knight.
Ne5 To the centre.
Qd4 Hits both knights.
Nf7 Covers g5 and steps back.
Bxf6 White trades.
exf6 Black recaptures.
Nxe4 White wins the pawn back.
Be7 Black is solid and will castle.`],r:['Rare: 2.Nc3 and Bg5',2,`Nc3 Prepares e4.
Nf6 Stops it.
Bg5 Pins the defender.
d5 Holds e4 with a pawn.
Bxf6 White doubles the pawns.
exf6 Opens the e-file and the f8 bishop.
e3 Solid.
c6 Supports d5.
Bd3 Hits f5.
g6 Protects it. Black is compact.`],q:['Which square does 1...f5 control?|e4|c4|b4','Which diagonal must Black watch in the Dutch?|h5 to e8|a1 to h8|b1 to h7','Where do Black\'s pawns stand in the Stonewall?|c6, d5, e6 and f5|a6, b5, c5 and d6|e5, f5, g5 and h5','In the Staunton Gambit, what is Black\'s best attitude to the extra pawn?|Give it back for easy development|Hold it at any cost|Ignore the f6 knight']},
'queens-indian':{t:['Trap: sidestep Monticelli',7,`Bb7 Takes the long diagonal.
Bg2 Opposes it.
Bb4+ Trades a pair of bishops.
Bd2 Blocks.
Bxd2+ Black takes.
Qxd2 White recaptures.
O-O Black castles.
Nc3 Wants e4.
Ne4 Stops it.
Qc2 Sets the trap: 10...Nxc3 11.Ng5 hits h7 and b7 together, and it gets messy.
f5 The safe answer. It holds e4 and covers h7.`],d:['Modern gambit, 5.Qc2',8,`Qc2 Protects c4 with the queen.
Bb7 Goes back to fight for e4.
Bg2 Develops.
c5 Hits d4 while the queen is off it.
d5 White gives a pawn for space.
exd5 Black takes.
cxd5 White recaptures.
Nxd5 Black is a pawn up.
O-O White castles.
Be7 Develops.
Rd1 Pins down the d-file.
Nc6 Protects and develops.
Qf5 Hits the d5 knight.
Nf6 Steps back.
e4 White takes the centre.
g6 Pushes the queen.
Qf4 It stays active.
O-O Black castles with an extra pawn, White has the initiative.`],r:['Rare: 4.Bf4',6,`Bf4 The Miles Variation.
Bb7 Controls e4.
e3 Solid.
Be7 Develops.
h3 Gives the bishop a home on h2.
O-O Black castles.
Nc3 Develops.
d5 Takes a share of the centre with an equal game.`],q:['When does Black choose the Queen\'s Indian?|After 3.Nf3, when the Nimzo pin is gone|After 1.e4|Only after castling','Which square do both sides fight over?|e4|h5|a3','What does ...Ba6 attack?|The c4 pawn|The h1 rook|The e5 square','In the 5.Qc2 gambit line, what does White get for the pawn?|The initiative and central space|A forced mate|The exchange']},
'modern-benoni':{t:['Trap: the ...b5 shot',16,`Bf4 White eyes d6 and leaves the king in the centre.
b5 A pawn offer that depends on tactics.
Bxb5 White takes and unguards e4.
Nxe4 The point.
Nxe4 White recaptures.
Qa5+ Forks king and bishop.
Nc3 Blocks.
Bxc3+ Takes with check.
bxc3 White recaptures.
Qxb5 Black has the piece back, and White cannot castle.`],d:['Taimanov Attack',12,`f4 The most feared line.
Bg7 Develops.
Bb5+ The awkward check.
Nfd7 The right block, keeping b8 free.
a4 Secures the bishop.
O-O Black castles.
Nf3 Develops.
Na6 Heads for c7 or b4.
O-O White castles.
Nc7 Hits the bishop.
Bd3 It steps back.
a6 Prepares ...b5. Black must be quick.`],r:['Rare: Snake Benoni',9,`Bd6 Puts the bishop in front of the pawn!
Nf3 Develops.
Bc7 The bishop slides to c7 and eyes the kingside.
g3 Blunts it.
d6 The pawn follows.
Bg2 Develops.
O-O Black castles.
O-O White castles with a small edge. It is a surprise weapon only.`],q:['What does Black get for White\'s centre in the Benoni?|A queenside majority and an active g7 bishop|An extra pawn|A safer king','Which rook move presses the centre?|...Re8|...Ra7|...Rg8','Which pawn break does Black want on the queenside?|...b5|...h5|...f5','Against the Taimanov check on b5, which block is recommended?|...Nfd7|...Bd7|...Ke7']},
'benko-gambit':{t:['Trap: mate on d6',8,`Nc3 Develops instead of taking on a6.
axb5 Black takes.
e4 Offers the b5 pawn to gain time.
b4 Pushes the knight.
Nb5 It eyes d6.
d6 Essential. After 7...Nxe4?? 8.Qe2 White threatens mate on d6.
Bf4 Threatens e5 and pressure on d6.
g5 A bold way to deflect the bishop.
Bxg5 White takes.
Nxe4 Now it is safe to take.
Bf4 Back to hitting d6.
Bg7 Black is active and has solved the problems.`],d:['King walk, deep line',22,`Re1 Supports e4.
Qa5 Joins the queenside pressure.
h3 Stops ...Ng4.
Rfb8 Both rooks aim at White's pawns.
Re2 Guards b2 along the rank.
Ne8 Uncovers the g7 bishop. The knight goes to c7 and b5.`],r:['Rare: 5.b6',8,`b6 White gives the pawn back to keep files closed.
Qxb6 Black takes.
Nc3 Develops.
d6 Controls e5.
e4 White takes the centre.
g6 The usual plan.
Nf3 Develops.
Bg7 Develops.
a4 Eyes a5.
O-O Black castles with an easy game.`],q:['What does Black get for the Benko pawn?|Open a and b files|A kingside attack|The bishop pair','Where do Black\'s rooks usually belong?|a8 and b8|e8 and d8|g8 and h8','Why does Black trade on f1 after e4?|To take away White\'s castling|To win a pawn|To open the g-file','After 5.Nc3 axb5 6.e4 b4 7.Nb5, why not 7...Nxe4?|8.Qe2 threatens smothered mate on d6|8.Bxe4 wins a piece|It is illegal']}
};
export const SHOW2 = {'four-knights':7,'bishops-opening':3,'reti-opening':3,trompowsky:3,'kings-indian-attack':11,'philidor-defence':4,'pirc-defence':6,'alekhine-defence':4,'dutch-defence':2,'queens-indian':6,'modern-benoni':12,'benko-gambit':6};
