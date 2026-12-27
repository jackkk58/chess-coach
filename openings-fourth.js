// A fourth set of openings, in the same format as openings-data.js.
export const OPS4 = [
{id:'smith-morra',n:'Smith-Morra Gambit',side:'w',lv:'Adventurous',about:'White gives a pawn against the Sicilian to open the c-file and d-file. The rooks and bishops get to work straight away.',plans:['Put rooks on c1 and d1, facing the black queen.','Aim the c4 bishop at f7 and e6.','Look for e5 and Nd5 breaks before Black finishes developing.'],trap:'You are a pawn down. If queens come off and nothing is happening, Black is simply better, so keep the pieces on.',L:[
['Accepted, ...d6 and ...e6',0,`e4 Takes the centre.
c5 The Sicilian.
d4 Opens the game at once.
cxd4 Black takes.
c3 The gambit.
dxc3 Accepted.
Nxc3 White has a lead in development for the pawn.
Nc6 Develops.
Nf3 Develops.
d6 Holds back e5.
Bc4 Aims at f7.
e6 Blunts the bishop.
O-O White castles.
Nf6 Develops.
Qe2 Clears d1 for a rook.
Be7 Prepares to castle.
Rd1 The rook looks at the black queen and stops ...d5.
e5 Stops e5 for good, but leaves a hole on d5.
h3 Stops ...Bg4.
O-O Black castles.
Be3 White has active pieces and the d5 square for the pawn.`],
['Declined, 3...Nf6',5,`Nf6 The most solid answer: hit e4.
e5 Pushes the knight.
Nd5 It centralises.
Nf3 Develops first and lets d4 wait.
Nc6 Develops.
cxd4 White has a proud centre.
d6 Black chips at it.
Bc4 Hits the d5 knight.
Nb6 Steps away and hits the bishop.
Bb5 Pins the c6 knight.
dxe5 Black takes.
Nxe5 White piles up on c6.
Bd7 Breaks the pin.
Nc3 Easy development for both sides.`],
['Declined, 3...d5',5,`d5 Black strikes back in the centre.
exd5 White takes.
Qxd5 The queen recaptures.
cxd4 White gets an isolated but active pawn.
Nf6 Develops.
Nf3 Develops.
e6 Solid.
Nc3 Gains time on the queen.
Qd6 She steps aside.
Bd3 Aims at h7.
Be7 Develops.
O-O White castles.
O-O Black castles. White uses e5 and the open files.`]]},
{id:'torre-attack',n:'Torre Attack',side:'w',lv:'Improver',about:'White plays d4, Nf3 and an early Bg5. It is easy to learn, avoids most theory and leads to natural kingside play.',plans:['Build d4, e3 and c3 with a bishop on d3.','Settle a knight on e5 and support it with f4.','Play e4 when Black has not stopped it with ...d5.'],trap:'With the bishop gone from c1, b2 is loose. Know what you are doing when Black plays ...Qb6.',L:[
['Main line ...e6 and ...c5',0,`d4 Takes the centre.
Nf6 Stops e4.
Nf3 Develops.
e6 Opens the f8 bishop.
Bg5 The Torre Attack.
c5 Hits d4.
e3 Supports it.
Be7 Breaks the pin.
Nbd2 Develops and thinks about e4.
d5 Stops it.
c3 Holds d4 firmly.
Nbd7 Develops.
Bd3 Aims at h7.
b6 Prepares a bishop on b7.
O-O White castles.
Bb7 On the long diagonal.
Ne5 The outpost.
O-O Black castles.
f4 Supports the knight. White has a clear attacking plan.`],
['Against ...g6',3,`g6 Black fianchettoes.
Bg5 Develops.
Bg7 Develops.
Nbd2 Prepares e4.
O-O Black castles.
c3 Blunts the g7 bishop.
d5 Stops e4.
e3 Solid.
Nbd7 Prepares ...e5.
Be2 Develops.
Re8 Supports ...e5.
O-O White castles.
e5 Black gets the break. The game is level and calm.`],
['Against 3...h6',5,`h6 Asks the bishop to decide.
Bxf6 White trades for time and space.
Qxf6 The queen recaptures.
e4 Takes the full centre.
d6 Holds back e5.
Nc3 Develops.
g6 Prepares a home for the bishop.
Qd2 Prepares to castle long.
Qe7 Steps out of the way.
O-O-O White castles.
a6 Stops Nb5.
h4 White has space, Black has two bishops.`]]},
{id:'stonewall-attack',n:'Stonewall Attack',side:'w',lv:'Beginner',about:'White builds a wall of pawns on c3, d4, e3 and f4. The same setup works against almost anything, and the plan is always a kingside attack.',plans:['Plant a knight on e5.','Bring the rook to h3 or the queen to h4 or h5.','Aim the d3 bishop at h7.'],trap:'The c1 bishop is stuck behind the wall and e4 is a hole. If Black trades your d3 bishop, the attack loses most of its bite.',L:[
['Main line ...c5 and ...e6',0,`d4 Takes the centre.
d5 Black does the same.
e3 Quiet and solid.
Nf6 Develops.
Bd3 Controls e4 and aims at h7.
c5 Hits d4.
c3 Supports it.
Nc6 Develops.
f4 The Stonewall. White owns e5.
e6 Solid.
Nf3 Heads for e5.
Bd6 Watches e5.
O-O White castles.
O-O Black castles.
Nbd2 Develops.
b6 Prepares a bishop on b7.
Ne5 The dream square.
Bb7 On the long diagonal.
Qf3 Brings the queen towards the king.`],
['Against ...g6',5,`g6 Blunts the d3 bishop.
f4 The wall goes up anyway.
Bg7 Develops.
Nf3 Heads for e5.
O-O Black castles.
O-O White castles.
c5 Hits d4.
c3 Holds it.
b6 Prepares ...Bb7.
Ne5 The outpost.
Bb7 Develops.
Nd2 Develops.
Nbd7 Challenges e5.
Qf3 White is ready for g4 or a4.`],
['Against ...e6 and ...Be7',5,`e6 Closes in the c8 bishop.
f4 The wall.
Be7 Develops.
Nf3 Heads for e5.
O-O Black castles.
O-O White castles.
c5 Hits d4.
c3 Holds it.
b6 Prepares ...Bb7.
Ne5 The outpost.
Bb7 Develops.
Nd2 Develops.
Nbd7 Challenges e5.
Qf3 White can follow with g4 and a rook lift.`]]},
{id:'blackmar-diemer',n:'Blackmar-Diemer Gambit',side:'w',lv:'Adventurous',about:'White gives a pawn after 1.d4 d5 2.e4 for open lines and quick attacks. With perfect play Black is fine, but it is hard to defend in a real game.',plans:['Develop with Bd3, Bg5 and O-O as fast as you can.','Swing the queen from e1 to h4.','Use the open f-file against f7 and f6.'],trap:'Black can return to safety by trading pieces. Avoid swaps unless they win something.',L:[
['Main line 5...e6',0,`d4 Takes the centre.
d5 Black does the same.
e4 Offers a pawn at once.
dxe4 Accepted.
Nc3 Attacks e4.
Nf6 Protects it.
f3 The real gambit: open the f-file.
exf3 Black takes.
Nxf3 White is a pawn down with fast development.
e6 Solid.
Bg5 Pins the knight.
Be7 Breaks the pin.
Bd3 Aims at h7.
Nbd7 Supports f6.
O-O White castles, and the f-file is ready.
O-O Black castles into it.
Qe1 The queen heads for h4.
c5 Black hits the centre.
Qh4 The threat is Bxf6 and Qxh7 mate.`],
['5...g6',9,`g6 Black prepares a solid castled position.
Bc4 Aims at f7.
Bg7 Develops.
O-O White castles.
O-O Black castles.
Qe1 The usual swing.
Nc6 Hits d4.
Qh4 Eyes h7. White lets d4 look after itself.
Bf5 Black develops and covers e4. White plans Bh6 and Ng5 but is a pawn down.`],
['Declined, 4...Bf5',7,`Bf5 Black develops and lets you take back.
fxe4 White takes.
Nxe4 Black takes back.
Qf3 Hits the knight, the bishop and b7.
Nd6 The best square: it guards both f5 and b7.
Bf4 Develops and eyes d6.
e6 Opens the f8 bishop.
O-O-O White has open lines and a lead in development for the pawn.`]]},
{id:'centre-game',n:'Centre Game',side:'w',lv:'Improver',about:'White opens the centre on move two and recaptures with the queen. She goes to e3, White castles long, and the attack begins.',plans:['Tuck the queen on e3 or g3.','Castle long quickly.','Throw the kingside pawns forward if Black castles short.'],trap:'The queen comes out early, so every black developing move may gain time. Never lose two moves with her in a row.',L:[
['Main line, White castles long',0,`e4 Takes the centre.
e5 Black matches it.
d4 Opens it at once.
exd4 Black takes.
Qxd4 The queen recaptures.
Nc6 Gains time on her.
Qe3 The usual square.
Nf6 Develops.
Nc3 Develops.
Bb4 Pressure on e4.
Bd2 Breaks the pin and clears the way to castle.
O-O Black castles.
O-O-O White does too, on the other side.
Re8 Hits e4 and the queen behind it.
Qg3 Lets e4 hang for attacking chances against g7.
d6 The calm answer. 8...Nxe4 is the critical test.
f3 Now e4 is safe.
Be6 Develops.
Nge2 White heads for f4 and h4 with a strong attack.`],
['5...Be7 and ...d5',9,`Be7 A modest square, preparing ...d5.
Bd2 Prepares to castle.
d5 Strikes at once.
exd5 White takes.
Nxd5 Black takes back and hits the queen.
Qg3 Eyes g7.
Nxc3 Trades.
Bxc3 The bishop also looks at g7.
Bf6 Blocks the diagonal. The position is open and level.`],
['4...g6',7,`g6 Black fianchettoes.
Nc3 Develops.
Bg7 Develops.
Bd2 Prepares to castle.
d6 Opens the c8 bishop.
O-O-O White castles.
Be6 Develops.
Nf3 Develops.
Nf6 Develops.
h3 Stops ...Ng4.
O-O Black castles. White has more space and an easy plan.`]]},
{id:'polish-opening',n:'Polish Opening',side:'w',lv:'Adventurous',about:'White starts with 1.b4, also called the Orangutan. It grabs queenside space and puts a bishop on the long diagonal.',plans:['Swap your b-pawn for Black\'s e-pawn when you can.','Hold e5 and d4 with the b2 bishop.','Use c4 to hit the centre from the side.'],trap:'The b-pawn is loose after move one. Always check whether b4 hangs before you develop something else.',L:[
['Exchange line',0,`b4 Takes space on the queenside.
e5 Hits b4 and takes the centre.
Bb2 Counter-attacks e5.
Bxb4 Black takes.
Bxe5 White takes the centre pawn.
Nf6 Develops.
Nf3 Develops.
O-O Black castles.
e3 Opens the f1 bishop.
d5 Takes the centre.
c4 White hits it from the side.
c5 Protects the b4 bishop.
cxd5 Trades.
Nxd5 Black recaptures.
Be2 Develops.
Nc6 Gains time on the bishop.
Bb2 Steps back to the long diagonal.
Bf5 Develops.
O-O White has two centre pawns, Black has active pieces.`],
['Solid 1...d5',1,`d5 Takes the centre and leaves b4 alone.
Bb2 On the long diagonal.
Nf6 Develops.
e3 Protects b4 with the bishop.
e6 Hits b4 again.
b5 Steps past and takes c6 from the knight.
Be7 Develops.
Nf3 Develops.
O-O Black castles.
Be2 Develops.
a6 Chips at b5.
a4 Supports it.
c5 Takes space.
O-O The game is level. White plays d3 or c4 next.`],
['Protecting with 2...f6',3,`f6 Holds e5, but weakens the king.
b5 Saves the pawn with gain of space.
d5 Takes the centre.
e3 Solid.
Be6 Develops.
d4 White hits back.
e4 Closes it.
c4 Attacks the base.
c6 Supports d5.
Nc3 White has the easier game: d5 is under fire.`]]},
{id:'najdorf',n:'Sicilian Najdorf',side:'b',lv:'Advanced',about:'Black plays ...a6 on move five to keep every option open. It was the favourite of Fischer and Kasparov, and it is still the most famous Sicilian.',plans:['Take space with ...e5 or stay flexible with ...e6.','Expand with ...b5 and use the c-file.','When White attacks on the kingside, be faster on the queenside.'],trap:'After ...e5 the d5 square is a hole. Keep pieces trained on it and never let a knight settle there for free.',L:[
['English Attack, 6.Be3',0,`e4 White takes the centre.
c5 The Sicilian.
Nf3 Develops.
d6 Controls e5.
d4 White opens the centre.
cxd4 Black trades a side pawn for a centre pawn.
Nxd4 White recaptures.
Nf6 Hits e4.
Nc3 Protects it.
a6 The Najdorf. It takes b5 away from White.
Be3 Prepares Qd2 and long castling.
e5 Takes space and hits the knight.
Nb3 It steps back.
Be6 Watches d5.
f3 Protects e4 and prepares g4.
Be7 Develops.
Qd2 Prepares to castle.
O-O Black castles.
O-O-O White castles on the other side: a race begins.
Nbd7 Develops and supports ...b5.
g4 White starts.
b5 So does Black.`],
['The sharp 6.Bg5',10,`Bg5 The most aggressive move.
e6 Blunts the pressure.
f4 Threatens e5.
Be7 Breaks the pin.
Qf3 Prepares to castle.
Qc7 Watches e5 and the c-file.
O-O-O White castles.
Nbd7 Supports f6.
g4 White charges.
b5 So does Black.
Bxf6 Trades to gain time.
Nxf6 Black recaptures.
g5 Pushes the knight.
Nd7 Black will use c5 and the b-pawn.`],
['Quiet 6.Be2',10,`Be2 Solid development.
e5 Takes space.
Nb3 Steps back.
Be7 Develops.
O-O White castles.
O-O Black castles.
Be3 Develops.
Be6 Watches d5.
Nd5 White jumps in.
Nbd7 Black stays calm.
Qd3 Supports d5.
Bxd5 Removes the knight.
exd5 White recaptures.
Rc8 Black has the c-file and a healthy centre.`]]},
{id:'dragon',n:'Sicilian Dragon',side:'b',lv:'Advanced',about:'Black fianchettoes on g7 and the bishop breathes fire down the long diagonal. The main line is a race with kings on opposite sides.',plans:['Use the c-file with ...Rc8 and a knight on e5 or c4.','Keep the g7 bishop: it is your best attacker and defender.','Break with ...d5 if White allows it.'],trap:'In the Yugoslav Attack White wants h4, h5 and Bh6. Do not play slowly: you must have your own threats.',L:[
['Yugoslav Attack, 9.Bc4',0,`e4 White takes the centre.
c5 The Sicilian.
Nf3 Develops.
d6 Controls e5.
d4 White opens the centre.
cxd4 Black takes.
Nxd4 White recaptures.
Nf6 Hits e4.
Nc3 Protects it.
g6 The Dragon.
Be3 Prepares Qd2 and Bh6.
Bg7 The dragon bishop.
f3 Protects e4 and stops ...Ng4.
O-O Black castles.
Qd2 Lines up with e3.
Nc6 Develops.
Bc4 Stops ...d5 and eyes f7.
Bd7 Clears c8.
O-O-O White castles long.
Rc8 Faces the king.
Bb3 Steps back in time.
Ne5 Heads for c4. The race is on.`],
['Classical 6.Be2',10,`Be2 Calm development.
Bg7 Develops.
O-O White castles short.
O-O Black castles.
Be3 Develops.
Nc6 Develops.
Nb3 Avoids a trade.
Be6 Eyes c4.
f4 White wants f5.
Rc8 Black is ready for ...Na5 and ...Nc4.`],
['9.O-O-O and ...d5',16,`O-O-O White castles before stopping ...d5.
d5 So Black plays it.
exd5 White takes.
Nxd5 Black takes back.
Nxc6 Trades.
bxc6 Opens the b-file towards the king.
Bd4 Offers a trade of the great bishop.
Bxd4 Black agrees.
Qxd4 White recaptures.
Qb6 Black has open lines and no worries.`]]},
{id:'queens-gambit-accepted',n:'Queen\'s Gambit Accepted',side:'b',lv:'Improver',about:'Black takes the c4 pawn, but not to keep it. The idea is to develop freely while White spends a move winning it back.',plans:['Hit the centre with ...c5 or ...e5.','Expand with ...a6 and ...b5, gaining time on the bishop.','Put your bishop on b7 facing e4.'],trap:'Do not try to hold the extra pawn with an early ...b5. White hits it with a4 and your queenside falls apart.',L:[
['Classical, ...c5 and ...a6',0,`d4 White takes the centre.
d5 Black does the same.
c4 The Queen's Gambit.
dxc4 Accepted.
Nf3 Stops ...e5.
Nf6 Stops e4.
e3 Attacks c4.
e6 Lets it go and develops.
Bxc4 White has the pawn back.
c5 Black hits the centre.
O-O White castles.
a6 Prepares ...b5.
Qe2 Makes room for a rook on d1.
b5 Gains time on the bishop.
Bb3 It stays on the diagonal.
Bb7 Black takes the other long diagonal.
Rd1 Faces the queen.
Nbd7 Blocks the file and develops.
Nc3 Develops.
Qb6 Steps off the d-file. Black is comfortable.`],
['The big centre, 3.e4',4,`e4 White takes everything.
e5 Hit it at once.
Nf3 Develops and attacks e5.
exd4 Black takes.
Bxc4 White has a lead in development.
Nc6 Holds d4.
O-O White castles.
Be6 Challenges the strong bishop.
Bxe6 Trades.
fxe6 Black accepts doubled pawns.
Qb3 Hits e6 and b7.
Qd7 Protects e6.
Qxb7 White takes.
Rb8 Chases the queen.
Qa6 She keeps an eye on c6.
Nf6 Black has free play and the strong d4 pawn.`],
['Solid 3.e3',4,`e3 White just wants the pawn back.
e5 The freeing move.
Bxc4 White recaptures.
exd4 Black trades.
exd4 White has an isolated pawn.
Nf6 Develops.
Nf3 Develops.
Be7 Develops.
O-O White castles.
O-O Black castles.
Nc3 Develops.
Nbd7 Heads for b6 and then d5, right in front of the pawn.`]]},
{id:'queens-gambit-declined',n:'Queen\'s Gambit Declined',side:'b',lv:'Beginner',about:'Black answers 2.c4 with ...e6 and keeps a firm grip on d5. It is the most classical defence to 1.d4 and has been played in many world championship matches.',plans:['Develop, castle, then free yourself with ...c5.','Trade a pair of minor pieces to ease the pressure.','Solve the c8 bishop with ...b6 and ...Bb7 or ...Be6.'],trap:'The c8 bishop is shut in by e6. Make a plan for it early or you will play a piece down.',L:[
['Main line 4.Bg5',0,`d4 White takes the centre.
d5 Black does the same.
c4 The Queen's Gambit.
e6 Declined. d5 is rock solid.
Nc3 Adds pressure to d5.
Nf6 Protects it.
Bg5 Pins the knight.
Be7 Breaks the pin.
e3 Opens the f1 bishop.
O-O Black castles.
Nf3 Develops.
h6 Asks the bishop.
Bh4 It keeps the tension.
b6 The Tartakower: a way out for the c8 bishop.
cxd5 White fixes the centre.
Nxd5 Black trades pieces.
Bxe7 White agrees.
Qxe7 Black recaptures.
Nxd5 Another trade.
exd5 The e-file is open.
Rc1 White eyes c7.
Be6 Supports d5 and gets ready for ...c5.`],
['Exchange Variation',6,`cxd5 White fixes the pawns.
exd5 The c8 bishop is free now.
Bg5 Pins the knight.
Be7 Breaks the pin.
e3 Solid.
c6 Supports d5.
Bd3 Aims at h7.
Nbd7 Develops.
Qc2 Adds to h7 and stops ...Bf5.
O-O Black castles.
Nf3 Develops.
Re8 Takes the open file.
O-O White castles.
Nf8 Guards h7 and frees the c8 bishop.`],
['5.Bf4',6,`Nf3 Develops.
Be7 Develops.
Bf4 The modern choice.
O-O Black castles.
e3 Solid.
c5 Hits the centre at once.
dxc5 White takes.
Bxc5 Black recaptures.
Qc2 Clears d1 for a rook.
Nc6 Develops.
a3 Stops ...Nb4.
Qa5 Pins c3 and stays active.`]]},
{id:'two-knights',n:'Two Knights Defence',side:'b',lv:'Improver',about:'Black meets the Italian bishop with ...Nf6 and dares White to jump to g5. Black often gives a pawn for time and the initiative.',plans:['Answer Ng5 with ...d5.','Chase White\'s pieces with ...c6, ...h6 and ...e4.','In quiet lines, gain space with ...a6, ...b5 and ...c5.'],trap:'After 4.Ng5 d5 5.exd5, think twice about 5...Nxd5: White gets a strong attack with 6.d4 or 6.Nxf7. Play 5...Na5.',L:[
['Main line 4.Ng5',0,`e4 White takes the centre.
e5 Black matches it.
Nf3 Attacks e5.
Nc6 Defends it.
Bc4 Aims at f7.
Nf6 The Two Knights: hit e4.
Ng5 Attacks f7 twice.
d5 Blocks the bishop.
exd5 White takes.
Na5 Hits the bishop.
Bb5+ Gives a check first.
c6 Offers a pawn for speed.
dxc6 White takes.
bxc6 Hits the bishop.
Be2 The usual retreat.
h6 Pushes the knight.
Nf3 Back it goes.
e4 Pushes it again.
Ne5 It finds a post.
Bd6 Attacks it.
d4 White supports it.
exd3 Takes in passing.
Nxd3 White recaptures.
Qc7 Eyes h2 and c-file play. Black has active pieces for the pawn.`],
['Quiet 4.d3',6,`d3 White keeps everything protected.
Be7 Develops.
O-O White castles.
O-O Black castles.
Re1 Supports e4.
d6 Protects e5.
c3 Prepares d4.
Na5 Hits the bishop.
Bb5 It dodges the trade.
a6 Pushes it.
Ba4 Steps back.
b5 Gains space.
Bc2 Keeps the bishop.
c5 Black has a fine queenside.`],
['Open centre, 4.d4',6,`d4 White opens the game.
exd4 Black takes.
O-O Lets e4 go.
Nxe4 Black takes that too.
Re1 Pins the knight.
d5 Protects it.
Bxd5 A trick based on the pin.
Qxd5 Black takes.
Nc3 Hits the queen: the d-pawn is pinned.
Qa5 A safe, active square.
Nxe4 White has the piece back.
Be6 Blocks the file.
Neg5 Hits the bishop.
O-O-O Black castles and is fully developed.`]]},
{id:'berlin-defence',n:'Berlin Defence',side:'b',lv:'Advanced',about:'Black answers the Ruy Lopez with ...Nf6. Kramnik used it to beat Kasparov in 2000, and it is known as the Berlin Wall because it is so hard to break.',plans:['Take on e4 when White castles.','In the endgame, use the two bishops and blockade the white pawns.','Against 4.d3, develop calmly with ...Bc5 and ...d6.'],trap:'In the famous endgame your king cannot castle. Do not panic: with queens off, it is safe on e8 or b7.',L:[
['The Berlin endgame',0,`e4 White takes the centre.
e5 Black matches it.
Nf3 Attacks e5.
Nc6 Defends it.
Bb5 The Ruy Lopez.
Nf6 The Berlin Defence.
O-O White offers e4.
Nxe4 Black takes.
d4 Opens the centre.
Nd6 Hits the bishop.
Bxc6 White trades.
dxc6 Black recaptures away from the centre and opens the c8 bishop.
dxe5 Hits the knight.
Nf5 The best square.
Qxd8+ Queens come off.
Kxd8 The king recaptures. This is the famous Berlin Wall.
Nc3 Develops.
Ke8 Steps off the d-file.
h3 Prepares g4.
h5 Stops it. Black is very solid.`],
['Quiet 4.d3',6,`d3 Avoids the endgame.
Bc5 An active square.
c3 Prepares d4.
O-O Black castles.
O-O White castles.
d6 Protects e5.
h3 Stops ...Bg4.
a6 Asks the bishop.
Ba4 Steps back.
Ba7 Safe from d4. The game is level.`],
['5.Re1',8,`Re1 Attacks the knight.
Nd6 Hits the bishop.
Nxe5 White takes the pawn back.
Be7 Blocks the e-file.
Bf1 Keeps the bishop.
Nxe5 Trades.
Rxe5 White recaptures.
O-O Black castles.
d4 Takes space.
Bf6 Pushes the rook.
Re1 Steps back.
Re8 Contests the only open file. Dead level and easy to play.`]]}
];
export const X4 = {
'smith-morra':{t:['Trap: the early e5',11,`Nf6 It looks natural, but allows a break.
e5 White strikes.
dxe5 Black takes.
Qxd8+ Pulls a piece away.
Nxd8 Black recaptures.
Nb5 Threatens Nc7+.
Rb8 Moves the rook out of danger.
Nxe5 White wins the pawn back.
e6 Covers f7.
Nc7+ The king has to move.
Ke7 It is stuck in the middle.
Be3 White has the pawn back and the safer king.`],d:['Accepted, deep line',21,`Be6 Challenges the c4 bishop.
Bxe6 White trades.
fxe6 Black covers d5 but gets doubled pawns.
Rac1 Every white piece is working.
a6 Stops Nb5.
b4 Gains space and plans b5.
h6 Black waits. White presses on the open files for the pawn.`],r:['Rare: 3...d3',5,`d3 Black gives the pawn straight back.
Bxd3 White takes and develops.
Nc6 Develops.
c4 Clamps down on d5.
d6 Develops.
Nf3 Develops.
g6 Prepares the fianchetto.
O-O White castles.
Bg7 Develops.
h3 Stops ...Bg4.
Nf6 Develops.
Nc3 Develops.
O-O Black castles.
Be3 White has a space edge at no cost.`],q:['What does White get for the pawn?|Open c-file and d-file and fast development|A safer king|The bishop pair','Which rook move faces the black queen?|Rd1|Ra2|Rh3','What is Black\'s most solid way to decline?|3...Nf6, hitting e4|3...h6|3...f5','Why does Black play ...e5 later on?|To stop White\'s e5 break|To trap the c4 bishop|To castle long']},
'torre-attack':{t:['Trap: the loose knight',17,`Nxe5 Black hurries to trade.
dxe5 Now the f6 knight must move.
Ne4 It picks the wrong square.
Qa4+ The queen checks and looks along to e4.
Kf8 Black cannot block well, so the king moves.
Bxe7+ White removes a defender.
Qxe7 Black recaptures.
Nxe4 White takes on e4.
dxe4 Black takes back.
Bxe4 White is a pawn up, and the black king has lost the right to castle.`],v:['The poisoned pawn, 4...Qb6',7,`Qb6 Hits b2.
Nbd2 White lets it go.
Qxb2 Black takes.
Bxf6 Damages the pawns.
gxf6 Black recaptures.
d5 Opens the game while Black's queen is far away.
exd5 Black takes. White has fast development for the pawns, with chances for both sides.`],d:['Main line, deep',19,`Ne4 Black uses the e4 square.
Bxe7 Trades.
Qxe7 Black recaptures.
Nxe4 Takes the knight.
dxe4 Black recaptures.
Nxd7 Trades another piece.
Qxd7 Black recaptures.
Be2 The bishop steps back. The position is level.`],r:['Rare: 3...b6',5,`b6 Black wants the long diagonal and lets e4 happen.
e4 White takes the full centre.
h6 Asks the bishop.
Bxf6 Trades for time.
Qxf6 The queen recaptures.
Bd3 Protects e4.
Bb7 Hits e4.
Nbd2 Protects it again.
d6 Stops e5.
Qe2 Prepares to castle.
a6 Covers b5.
O-O-O White has space, Black has two bishops.`],q:['Which move marks the Torre Attack?|An early Bg5|An early g4|An early Qh5','Which pawn does ...Qb6 attack?|b2|h2|f2','Where does White want a knight?|e5|a4|h1','Which pawn supports the knight on e5?|f4|b4|h4']},
'stonewall-attack':{t:['Trap: the open h-file',5,`e6 Solid.
f4 The wall.
Be7 Develops.
Nf3 Heads for e5.
O-O Black castles.
O-O White castles.
b6 Prepares ...Bb7.
Ne5 The outpost.
Bb7 Develops.
Rf3 The rook lift begins.
Nbd7 Black does not see it.
Rh3 The rook faces h7.
Nxe5 Black trades.
fxe5 Now the f6 knight, the last defender, is hit.
Nd7 The losing retreat. It had to go to e4.
Bxh7+ The bishop crashes in.
Kh8 The king hides in the corner.
Bf5+ A discovered check from the rook.
Kg8 Back again.
Qh5 Threatens mate on h7.
f6 Makes an escape square.
Bxe6+ Closes it.
Rf7 Blocks.
Qxf7# Checkmate.`],v:['Against ...Bg4',9,`Bg4 Black gets the bishop out before ...e6.
Nf3 Blocks.
e6 Now Black closes the door.
h3 Asks the bishop.
Bxf3 It trades.
Qxf3 White has two bishops.
Be7 Develops.
Nd2 Develops.
O-O Black castles.
O-O White castles and can push g4.`],d:['Main line, deep',19,`Ne7 Brings a defender to the kingside.
Qh3 Lines up with h7.
Ne4 Black blocks the bishop.
Be2 Keeps the bishop and leaves e4 to the knight.
Rc8 Takes the c-file.
Nxe4 Trades.
dxe4 Black recaptures. White has the bishop pair but must watch the c-file.`],r:['Rare: hunting the bishop',5,`Nc6 The knight has a target.
f4 The wall goes up.
Nb4 It goes after the d3 bishop.
Nf3 White lets it.
Nxd3+ Black takes.
cxd3 White recaptures and covers e4.
e6 Solid.
O-O White castles.
Be7 Develops.
Nc3 Develops.
O-O Black castles.
Bd2 White is solid and can play for e4.`],q:['Which pawns make the Stonewall?|c3, d4, e3 and f4|a3, b4, c5 and d6|e4, f3, g3 and h4','Which piece is stuck behind the wall?|The c1 bishop|The d3 bishop|The f3 knight','Which square is the hole in White\'s camp?|e4|e5|b3','What is the idea of Rf3?|To swing to h3|To guard a3|To trade on f8']},
'blackmar-diemer':{t:['Trap: the greedy queen',8,`Qxf3 The Ryder Gambit: White offers a second pawn.
Qxd4 Black takes it.
Be3 Gains time.
Qb4 The queen looks safe here.
O-O-O The rook takes the d-file.
Bg4 Black wins the queen, or so it seems.
Nb5 White ignores it and hits c7.
Bxf3 Black cannot resist.
Nxc7# Checkmate. The d1 rook covers the whole d-file.`],v:['5...Bg4',9,`Bg4 A popular and sensible reply.
h3 Asks the bishop.
Bxf3 It trades.
Qxf3 White gets the two bishops.
c6 Solid.
Be3 Protects d4.
e6 Solid.
Bd3 Develops.
Nbd7 Develops.
O-O White has the f-file and the bishops for the pawn.`],d:['Main line, deep',19,`Re8 Makes room for a knight on f8.
Ne5 Adds an attacker.
Nxe5 Black trades.
dxe5 Hits the f6 knight.
Qd4+ The key defence: swap queens.
Qxd4 White has to agree.
cxd4 Black takes and hits the c3 knight.
exf6 White takes a knight as well. The game is close to level.`],r:['Rare: 3...e5',5,`e5 The Lemberger: Black hits back at once.
dxe5 White takes.
Qxd1+ Queens come off.
Kxd1 White recaptures.
Nc6 Develops and hits e5.
Nxe4 White takes the pawn back.
Nxe5 So does Black.
Bf4 Develops with tempo. The endgame is close to level.`],q:['What does White open by playing f3?|The f-file|The a-file|The h-file','Where does the queen go after Qe1?|h4|a5|e7','What is Black\'s best general plan?|Trade pieces and keep the pawn|Attack on the h-file|Castle long at once','In the greedy queen trap, which square is mate on?|c7|f7|h7']},
'centre-game':{t:['Trap: chasing the bishop',7,`Bb4+ A check that only helps White.
c3 Gains time.
Ba5 The bishop retreats.
Qg3 Hits g7, and nothing defends it well.
Nge7 Black develops anyway.
Qxg7 White takes.
Rg8 Chases the queen.
Qxh7 White wins a second pawn.`],v:['The solid 8.Bc4',14,`Bc4 Aims at f7 and lets the queen stay.
d6 Opens the c8 bishop.
f3 Protects e4.
Na5 Goes after the bishop.
Bf1 It simply goes home.
Be6 Develops. The position is level and sharp.`],d:['Main line, deep',19,`Bc5 Takes the diagonal the queen left.
Nf4 Eyes e6 and d5.
Bd7 Avoids the trade.
h4 White starts the attack.
Ne5 Takes a strong post.
h5 The pawn rolls on.
h6 Black stops it. White has the freer game.`],r:['Rare: 3...Qf6',5,`Qf6 Offers to trade queens.
Qc4 White declines and stays active.
Nc6 Develops.
Nc3 Eyes d5.
Bb4 Pins the knight.
Bd2 Breaks the pin.
d6 Opens the c8 bishop.
O-O-O White threatens Nd5 with a strong initiative.`],q:['Where does the queen usually go after ...Nc6?|e3|a4|h4','Which side does White castle on?|The queenside|The kingside|White never castles','Why does Black play ...Re8?|To put pressure on e4|To guard h8|To trade on a8','What is the drawback of the Centre Game?|The queen comes out early|The king cannot castle|The d-pawn is doubled']},
'polish-opening':{t:['Trap: the wandering knight',3,`Nc6 Black protects e5 with the wrong piece.
b5 The pawn gains time.
Nd4 The knight jumps forward.
e3 It is pushed again.
Ne6 It runs back.
Bxe5 White has won a pawn.`],d:['Exchange line, deep',19,`Re8 Takes the e-file.
a3 Asks the bishop.
Ba5 It stays on the diagonal.
Qb3 Hits d5 and b7.
Rb8 Protects b7.
Qc4 Hits c5.
b6 Protects it. The game is balanced.`],r:['Rare: 1...c5',1,`c5 Offers a wing pawn for the centre.
bxc5 White takes.
e6 Opens the f8 bishop to win it back.
Bb2 On the long diagonal.
Nf6 Develops.
e3 Solid.
Bxc5 Black recaptures.
Nf3 Develops.
O-O Black castles.
Be2 Develops.
d5 Takes the centre.
O-O White has an extra centre pawn. The game is level.`],q:['Which pawn does 1...e5 attack?|b4|d4|a2','Which pawn trade does White like?|The b-pawn for the e-pawn|The e-pawn for the a-pawn|The d-pawn for the h-pawn','What does b5 take away from Black?|The c6 square|The f6 square|The h5 square','What is another name for 1.b4?|The Orangutan|The Hedgehog|The Dragon']},
najdorf:{t:['Trap: the jump to f5',12,`Nf5 It looks active, but the knight has no way back.
d5 Black opens the c8 bishop.
exd5 White takes and forgets the knight.
Bxf5 Black wins a piece.`],v:['Fischer\'s 6.Bc4',10,`Bc4 Fischer's favourite. It aims at e6 and f7.
e6 Blunts the bishop.
Bb3 Steps out of the way of ...d5.
b5 Gains space.
O-O White castles.
Be7 Develops.
Qf3 Eyes the long diagonal.
Qc7 Covers b7 and c-file.
Qg3 Hits g7.
O-O Black castles and is fine.`],d:['English Attack, deep',22,`g5 Pushes the f6 knight.
b4 Counter: push the other knight.
Ne2 It retreats.
Ne8 So does Black's.
f4 White storms on.
a5 So does Black.
f5 Hits the bishop.
Bc4 It finds a great square. Both sides are attacking.`],r:['Rare: 6.h3',10,`h3 Fischer played this too. It prepares g4.
e5 Takes space.
Nde2 Keeps the knight near f4 and g3.
h5 Stops g4.
g3 Changes plan to a fianchetto.
Be6 Watches d5.
Bg2 Develops.
Nbd7 Develops.
a4 Slows ...b5.
Be7 Develops.
O-O White castles. Black has no problems.`],q:['Which move makes it a Najdorf?|...a6|...g6|...Nc6','Which square is weak after ...e5?|d5|b5|h5','Which side does Black usually attack on?|The queenside|The kingside|Neither side','In the 6.Bg5 line, what is ...Qc7 for?|Watching e5 and the c-file|Protecting g7|Attacking h2']},
dragon:{t:['Trap: the d4 pin',10,`Be2 Calm development.
Bg7 Develops.
O-O White castles.
O-O Black castles.
Be3 Develops.
Nc6 Develops.
f4 White pushes too soon.
Qb6 Hits b2 and lines up with d4 and g1.
Qd2 White guards e3 but misses the shot.
Nxe4 Opens the dragon bishop with tempo.
Nxc6 White trades.
Qxc6 Black recaptures.
Nxe4 White takes the knight.
Qxe4 Black takes back and is a healthy pawn up.`],d:['Yugoslav Attack, deep',22,`h4 White starts the h-pawn.
h5 The Soltis: stop it at once.
Bg5 Pressure on f6.
Rc5 Guards the fifth rank.
Kb1 A useful safety move.
Re8 Protects e7 and waits. It is one of the sharpest positions in chess.`],r:['Rare: Levenfish, 6.f4',10,`f4 Plans a quick e5.
Nc6 The safe reply. 6...Bg7 7.e5 is dangerous.
Nxc6 White trades.
bxc6 Black recaptures.
e5 The break.
Nd7 Steps back.
exd6 White takes.
exd6 Black takes back.
Be3 Develops.
Be7 Prepares to castle. ...d5 will follow with an easy game.`],q:['Which bishop gives the Dragon its name?|The one on g7|The one on c8|The one on b4','Where do Black\'s knights like to land?|c4|a8|h8','Why does White play f3?|To protect e4 and stop ...Ng4|To open the f-file|To trap the g7 bishop','What is the idea of ...h5 in the Yugoslav Attack?|To stop White\'s h-pawn|To win the g-pawn|To castle long']},
'queens-gambit-accepted':{t:['Trap: White grabs on e5',4,`e4 White takes the centre.
e5 Black hits it.
dxe5 A natural but poor capture.
Qxd1+ Queens come off.
Kxd1 White can no longer castle.
Nc6 Hits e5.
f4 Protects it.
Bg4+ Develops with check.
Nf3 Blocks.
O-O-O+ Black castles with another check.
Bd2 Blocks.
Nd4 Piles up on f3. Black is much better.`],d:['Classical, deep',20,`d5 White opens the centre.
exd5 Black takes.
Nxd5 White recaptures.
Nxd5 Trades.
Bxd5 White takes back.
Bxd5 Trades again.
Rxd5 White has the d-file.
Be7 Black is ready to castle. The game is level.`],r:['Rare: 3.Qa4+',4,`Qa4+ Wins the pawn back with the queen.
c6 Blocks.
Qxc4 White takes.
Nf6 Develops.
Nf3 Develops.
Bf5 Controls e4.
Nc3 Develops.
e6 Solid.
g3 Prepares a fianchetto.
Nbd7 Develops.
Bg2 Develops.
Be7 Develops.
O-O White castles.
O-O Black has an easy, solid game.`],q:['Does Black try to keep the c4 pawn?|No, it is given back for quick development|Yes, with ...b5 at once|Yes, with ...Qd5','How does Black answer 3.e4?|...e5|...h6|...a5','What does ...b5 gain time on?|The bishop on c4|The knight on c3|The rook on a1','After 3.e3 e5 4.Bxc4 exd4 5.exd4, what is White left with?|An isolated d-pawn|Doubled f-pawns|A passed a-pawn']},
'queens-gambit-declined':{t:['Trap: the Elephant',7,`Nbd7 Black protects f6 and sets a trap.
cxd5 White takes.
exd5 Black takes back.
Nxd5 White thinks the f6 knight is pinned.
Nxd5 It is not!
Bxd8 White takes the queen.
Bb4+ The point: White must give her back.
Qd2 The only block.
Bxd2+ Black takes.
Kxd2 White recaptures.
Kxd8 Black is a whole piece up.`],d:['Tartakower, deep',22,`Qa4 Heads for a3. Fischer beat Spassky with this in 1972.
c5 Black gets the freeing move.
Qa3 Pins the c5 pawn to the queen.
Rc8 Supports it.
Bb5 A clever square.
a6 Asks the bishop.
dxc5 White takes first.
bxc5 Black has hanging pawns.
O-O White castles.
Ra7 Protects the queen and unpins.`],r:['Rare: 4.Qb3',6,`Qb3 Hits d5 a third time.
dxc4 The simplest answer.
Qxc4 The queen recaptures.
a6 Prepares ...b5 with gain of time.`],q:['What does ...e6 protect?|The d5 pawn|The b7 pawn|The g7 pawn','Which piece is hard to develop for Black?|The c8 bishop|The f8 bishop|The g8 knight','Which pawn break frees Black?|...c5|...g5|...h5','In the Elephant Trap, which move wins the queen back?|...Bb4+|...Nxf2|...Re8+']},
'two-knights':{t:['Trap: the check on f7',6,`Nc3 Natural, but it allows a trick.
Nxe4 Black takes, planning a fork.
Bxf7+ White hopes to disturb the king.
Kxf7 It is safe enough.
Nxe4 White has the piece back.
d5 Black owns the centre.
Ng3 The knight runs.
e4 Pushes the other one.
Ng1 Back home. Black has the bishops and the centre.`],d:['Main line, deep',24,`b3 Prepares a bishop on b2.
Bf5 Develops.
Nd2 Develops.
Rd8 Takes the open file.
Bb2 Looks at g7.
O-O Black castles.
h3 Stops ...Ng4.
c5 Gains space.
O-O White castles.
c4 Black breaks through on the queenside.`],r:['Rare: 8.Qf3',14,`Qf3 The c6 pawn is pinned to the rook, so the bishop can stay for now.
Be7 Black simply develops.
Bxc6+ White takes.
Nxc6 Black recaptures.
Qxc6+ White has won two pawns.
Bd7 Gains time on the queen.
Qf3 She goes back.
O-O Black has a big lead in development for the pawns.`],q:['What does 4.Ng5 attack?|f7|d5|h7','How does Black answer 4.Ng5?|4...d5|4...h6|4...O-O','After 5.exd5, which knight move is the main line?|5...Na5|5...Nb8|5...Ng8','What does Black get for the pawn in the main line?|Time and active pieces|A safer king|A passed pawn']},
'berlin-defence':{t:['Trap: the Mortimer',6,`d3 White plays it safe.
Ne7 A strange move that sets a trap.
Nxe5 White takes the free pawn.
c6 Now the bishop is hit.
Bc4 It retreats.
Qa5+ The fork: king and knight.
Nc3 White blocks.
Qxe5 Black has won a piece.`],d:['Berlin endgame, deep',20,`Bf4 Develops.
Be7 Develops.
Rad1 Takes the open file.
Be6 Develops.
Ng5 Hits the bishop.
Rh6 An unusual but strong way to bring the rook out.`],r:['Rare: 4.Bxc6',6,`Bxc6 White trades at once.
dxc6 Black opens the c8 bishop.
Nxe5 Takes the pawn.
Nxe4 So does Black.
Qe2 Hits the knight.
Qd5 Protects it and hits e5.
Nf3 The knight retreats.
Be7 Blocks the e-file.
d3 Pushes the knight.
Nd6 Black has two bishops and an easy game.`],q:['Which move makes it a Berlin?|3...Nf6|3...a6|3...f5','What happens to Black\'s king in the main line?|It recaptures on d8 and cannot castle|It castles short|It goes to g7','What does Black get in the Berlin endgame?|Two bishops and a solid position|A passed a-pawn|A mating attack','Why does Black play ...h5?|To stop g4|To attack h2|To free the king']}
};
export const SHOW4 = {'smith-morra':5,'torre-attack':5,'stonewall-attack':9,'blackmar-diemer':7,'centre-game':5,'polish-opening':1,najdorf:10,dragon:10,'queens-gambit-accepted':4,'queens-gambit-declined':4,'two-knights':6,'berlin-defence':6};
