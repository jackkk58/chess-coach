// A fifth set of openings, in the same format as openings-data.js.
export const OPS5 = [
{id:'evans-gambit',n:'Evans Gambit',side:'w',lv:'Adventurous',about:'White takes the Italian Game and throws in b4. The pawn buys time for c3 and d4 and a fast attack on the black king.',plans:['Follow b4 with c3 and d4 at once.','Use the queen on b3 and the bishop on a3 to stop Black castling.','Open lines before Black catches up.'],trap:'You have given a pawn, so quiet moves help Black. If you cannot see a threat, bring out another piece quickly.',L:[
['Main line 5...Ba5',0,`e4 Takes the centre.
e5 Black matches it.
Nf3 Attacks e5.
Nc6 Defends it.
Bc4 Aims at f7.
Bc5 Develops.
b4 The Evans Gambit. It pulls the bishop away.
Bxb4 Accepted.
c3 Hits the bishop and prepares d4.
Ba5 It keeps an eye on c3.
d4 The whole point: a big centre with gain of time.
exd4 Black takes.
Qb3 Hits f7 twice.
Qe7 Defends f7 and looks at e4.
O-O White castles.
Bb6 Protects d4.
cxd4 White takes back.
Nxd4 Black takes too.
Nxd4 Trades.
Bxd4 Black recaptures. White is two pawns down but far ahead in development.
Nc3 Develops with e4 safe.
Nf6 Develops.
Nb5 Hits the d4 bishop and c7.
d5 Black gives a pawn to open lines.
exd5 White takes.
Bxa1 Black grabs the rook. The position is wild, and White has a strong attack for it.`],
['Solid 6...d6',10,`d4 White builds the centre.
d6 Black holds e5 and stays calm.
Qb3 Hits f7.
Qd7 Protects it.
dxe5 Opens the centre.
Bb6 Steps back rather than grabbing.
Nbd2 Develops.
Na5 Hits queen and bishop.
Qc2 The queen steps aside.
Nxc4 Black takes the bishop.
Nxc4 White recaptures with an active knight. The game is level.`],
['Declined, 4...Bb6',7,`Bb6 Black keeps the bishop and refuses the pawn.
a4 Threatens a5.
a6 Makes a hole for the bishop.
Nc3 Eyes d5.
Nf6 Develops.
Nd5 Jumps in.
Nxd5 Black trades.
exd5 Hits the c6 knight.
Nd4 It steps forward. White has more space and easy play.`]]},
{id:'scotch-gambit',n:'Scotch Gambit',side:'w',lv:'Improver',about:'White plays d4 like the Scotch Game, then develops the bishop to c4 and does not hurry to take the pawn back. It is quick, sound and easy to learn.',plans:['Develop first, then win the d4 pawn back.','Push e5 when it hits the f6 knight.','Castle early and use the open lines.'],trap:'When Black answers e5 with ...d5, play Bb5 and not exf6. The knight on c6 is the target.',L:[
['Main line 4...Nf6',0,`e4 Takes the centre.
e5 Black matches it.
Nf3 Attacks e5.
Nc6 Defends it.
d4 Opens the centre.
exd4 Black takes.
Bc4 The Scotch Gambit: develop before taking back.
Nf6 The best reply, hitting e4.
e5 Pushes the knight.
d5 The key answer: hit the bishop.
Bb5 Pins the c6 knight.
Ne4 The other knight finds a post.
Nxd4 White has the pawn back and hits c6.
Bd7 Breaks the pin.
Bxc6 Gives Black doubled pawns.
bxc6 Black recaptures.
O-O White castles.
Bc5 Develops.
f3 Pushes the strong knight.
Ng5 It steps back.
Be3 Supports d4.
Bb6 Steps out of danger.
f4 Pushes the knight again.
Ne4 It returns. White has space, Black has two bishops. The game is level.`],
['Italian style, 4...Bc5',7,`Bc5 Holds on to d4.
c3 Offers a real gambit.
Nf6 Black develops instead of grabbing.
cxd4 White has a full centre.
Bb4+ Gives a check to gain time.
Bd2 Blocks.
Bxd2+ Trades.
Nbxd2 White develops while taking back.
d5 Breaks up the centre.
exd5 White takes.
Nxd5 Black has a strong knight in front of the d-pawn.
O-O White castles.
O-O Black castles. White has active pieces, Black has a target on d4.`],
['Quiet 4...d6',7,`d6 Solid, but it gives the pawn back.
Nxd4 White recaptures.
Nf6 Hits e4.
Nc3 Protects it.
Be7 Develops.
O-O White castles.
O-O Black castles.
h3 Stops ...Bg4. White has more space and an easy game.`]]},
{id:'alapin-sicilian',n:'Alapin Sicilian',side:'w',lv:'Improver',about:'Against the Sicilian, White plays 2.c3 and prepares d4 with a pawn ready to take back. It avoids the sharpest Sicilian theory.',plans:['Build a centre with pawns on d4 and e4 or e5.','Develop simply: Nf3, a bishop to d3 or b5, and castle.','Use the d4 pawn to support a knight on e5.'],trap:'The c3 pawn takes your knight\'s best square. If Black trades on d4 early, Nc3 becomes possible, so do not rush Nd2.',L:[
['Main line 2...Nf6',0,`e4 Takes the centre.
c5 The Sicilian.
c3 The Alapin. White wants d4.
Nf6 Hits e4, which has lost its natural defender.
e5 Pushes the knight.
Nd5 It centralises.
d4 White gets the centre.
cxd4 Black trades.
Nf3 Develops first. The pawn can wait.
Nc6 Develops.
cxd4 Now White takes back.
d6 Black chips at e5.
Bc4 Hits the d5 knight.
Nb6 It steps back and hits the bishop.
Bb5 Pins the c6 knight.
dxe5 Black takes.
Nxe5 White piles up on c6.
Bd7 Breaks the pin.
Nxd7 Takes the bishop.
Qxd7 Black recaptures.
Nc3 Develops.
e6 Blocks the d-pawn.
O-O White castles.
Be7 Prepares to castle.
Qg4 Hits g7. White has active pieces for the isolated pawn.`],
['2...d5',3,`d5 Black hits the centre at once.
exd5 White takes.
Qxd5 The queen is safe here, because c3 blocks the knight.
d4 Takes the centre.
Nf6 Develops.
Nf3 Develops.
e6 Solid.
Bd3 Aims at h7.
Be7 Develops.
O-O White castles.
O-O Black castles.
c4 Gains time on the queen.
Qd8 She goes home.
dxc5 Opens the d-file.
Bxc5 Black recaptures.
Qe2 White has a pawn majority on the queenside and easy play.`],
['2...e6',3,`e6 Prepares ...d5.
d4 Takes the centre.
d5 Black challenges it.
exd5 White takes.
exd5 Black takes back.
Nf3 Develops.
Nc6 Develops.
Bb5 Pins the knight.
Bd6 Develops.
dxc5 Leaves Black with an isolated pawn.
Bxc5 Black recaptures.
O-O White castles.
Ne7 Develops and guards c6.
Nbd2 Heads for b3.
O-O Black castles.
Nb3 Hits the bishop.
Bb6 It steps back. White will put a knight on d4 in front of the isolated pawn.`]]},
{id:'grand-prix-attack',n:'Grand Prix Attack',side:'w',lv:'Adventurous',about:'White meets the Sicilian with Nc3 and f4 and goes straight for the king. British club players made it famous on the weekend tournament circuit.',plans:['Trade the c6 knight with Bb5 and Bxc6 when it damages the pawns.','Swing the queen from e1 to h4.','Push f5 to open the f-file.'],trap:'The attack needs a closed centre. If Black gets ...d5 in for free, stop attacking and look after your centre.',L:[
['Main line 5...Nd4',0,`e4 Takes the centre.
c5 The Sicilian.
Nc3 Keeps d4 for later.
Nc6 Develops.
f4 The Grand Prix Attack.
g6 Black heads for the long diagonal.
Nf3 Develops.
Bg7 Controls d4 and e5.
Bb5 Threatens to damage the pawns.
Nd4 Black avoids that.
O-O White castles and lets the bishop go.
Nxb5 Black takes it.
Nxb5 White recaptures.
d5 The best answer: hit the centre.
exd5 White takes.
a6 Pushes the knight.
Nc3 It returns and guards d5.
Nf6 Black attacks d5.
d4 White hits back in the centre. The game is level and open.`],
['Black lets you take, 5...d6',9,`d6 Black develops and allows the trade.
Bxc6+ White takes at once.
bxc6 Black has doubled pawns.
O-O White castles.
Nf6 Develops.
d3 Solid.
O-O Black castles.
Qe1 The queen is coming to h4. White has a simple attacking plan.`],
['3...e6 and ...d5',5,`e6 Black aims for a quick ...d5.
Nf3 Develops.
d5 Hits the centre.
Bb5 Pins the knight.
Ne7 Supports it.
exd5 White takes.
exd5 Black takes back.
Qe2 Pins the e7 knight to the king. Black must take care before castling.`]]},
{id:'closed-sicilian',n:'Closed Sicilian',side:'w',lv:'Beginner',about:'White never opens the centre with d4. Instead come g3, Bg2, d3 and a slow pawn storm on the kingside.',plans:['Set up with g3, Bg2, d3 and Be3.','Trade Black\'s g7 bishop with Qd2 and Bh6.','Push the f-pawn, and the h-pawn too if Black castles short.'],trap:'Black will race down the queenside with ...b5 and ...b4. Do not spend too many moves preparing.',L:[
['Main line 6.Be3 e5',0,`e4 Takes the centre.
c5 The Sicilian.
Nc3 Controls d5.
Nc6 Develops.
g3 The Closed Sicilian.
g6 Black does the same.
Bg2 On the long diagonal.
Bg7 Faces b2.
d3 Solid.
d6 Solid too.
Be3 Prepares Qd2 and Bh6.
e5 Takes space and holds d4.
Qd2 Lines up on h6.
Nge7 Develops without blocking the f-pawn.
Bh6 Offers to trade the best defender.
O-O Black castles.
Bxg7 White trades.
Kxg7 The king recaptures.
h4 The storm begins.
h6 Black meets h5 with ...g5.
f4 More pawns join in. White is attacking, Black is solid.`],
['Black plays ...Rb8 and ...b5',11,`Rb8 Prepares the queenside push.
Qd2 Lines up on h6.
b5 Here it comes.
Nge2 Develops.
Nd4 Takes the strong square.
O-O White castles.
b4 Pushes the knight.
Nd1 It steps back but heads for f2 or e3.
e6 Solid.
Nc1 Gets ready for c3 to hit the d4 knight. The game is level.`],
['The 6.f4 setup',10,`f4 Pushes first and keeps the bishop at home.
e6 Prepares ...Nge7.
Nf3 Develops.
Nge7 Develops.
O-O White castles.
O-O Black castles.
Be3 Prepares d4.
Nd4 Black stops it.
e5 A pawn offer that opens the g2 bishop and e4 for the knight.`]]},
{id:'veresov-attack',n:'Veresov Attack',side:'w',lv:'Adventurous',about:'White plays d4, Nc3 and Bg5 and tries to force through e4. It is rare, so opponents often have to think for themselves.',plans:['Aim for e4, sometimes supported by f3.','Take on f6 if it leaves Black with doubled pawns.','Develop quickly: your pieces come out before Black\'s.'],trap:'The knight on c3 blocks your c-pawn. If you cannot get e4 in, your centre can become passive.',L:[
['Main line 3...Nbd7',0,`d4 Takes the centre.
Nf6 Stops e4.
Nc3 Asks for e4 again.
d5 Black stops it.
Bg5 The Veresov.
Nbd7 Avoids doubled pawns.
Nf3 Develops.
g6 Prepares a fianchetto.
e3 Solid.
Bg7 Develops.
Bd3 Supports e4.
O-O Black castles.
O-O White castles.
c5 Hits d4.
Re1 Supports e4 once more.
b6 Prepares ...Bb7.
e4 The break White has been waiting for.
dxe4 Black takes.
Nxe4 White recaptures. The game is open and level.`],
['French style, 3...e6',5,`e6 Solid.
e4 Now it is a French Defence.
Be7 Breaks the pin.
e5 Pushes the knight.
Nfd7 It steps back.
Bxe7 Trades.
Qxe7 Black recaptures.
f4 Supports e5.
O-O Black castles.
Nf3 Develops.
c5 Hits the base of the chain.
dxc5 White takes and frees d4.
Nc6 Develops before taking back.
Bd3 Aims at h7. Both sides have play.`],
['3...Bf5 and doubled pawns',5,`Bf5 Black gets the bishop out.
Bxf6 White damages the pawns.
exf6 Black recaptures.
e3 Solid.
c6 Supports d5.
Bd3 Offers a trade.
Bxd3 Black agrees.
Qxd3 White recaptures.
Bd6 Develops.
Nge2 Develops.
O-O Black castles.
O-O White castles. The game is level, and White has the healthier pawns.`]]},
{id:'sveshnikov',n:'Sicilian Sveshnikov',side:'b',lv:'Advanced',about:'Black plays ...e5 early and accepts a hole on d5 in return for very active pieces. Magnus Carlsen used it in his 2018 world title match.',plans:['Chase the b5 knight with ...a6 and ...b5.','Use the f-pawn: ...f5 is your main break.','Trade pieces that control d5.'],trap:'The square d5 belongs to White. If you play slowly and never get ...f5 or activity, you are simply worse.',L:[
['Positional line, 9.Nd5',0,`e4 White takes the centre.
c5 The Sicilian.
Nf3 Develops.
Nc6 Develops.
d4 White opens the centre.
cxd4 Black takes.
Nxd4 White recaptures.
Nf6 Hits e4.
Nc3 Protects it.
e5 The Sveshnikov. It pushes the knight and takes space.
Ndb5 It eyes d6.
d6 Stops the check there.
Bg5 Pins the defender of d5.
a6 Asks the knight to leave.
Na3 The only way back.
b5 Gains space and threatens ...b4.
Nd5 White takes the big square.
Be7 Breaks the pin.
Bxf6 Trades a defender of d5.
Bxf6 Black recaptures and keeps healthy pawns.
c3 Makes a way back for the a3 knight.
O-O Black castles.
Nc2 It heads for e3.
Bg5 The bishop fights for e3.
a4 Hits the queenside.
bxa4 Black takes.
Rxa4 White takes back.
a5 The pawn is safe here. Black has free piece play.`],
['7.Nd5',12,`Nd5 White changes the pawn structure.
Nxd5 Black trades.
exd5 Hits the c6 knight.
Nb8 It goes home to come back by d7.
c4 Supports d5.
Be7 Develops.
Be2 Develops.
O-O Black castles.
O-O White castles.
a6 Pushes the knight.
Nc3 It steps back.
f5 Black gets the kingside, White gets the queenside.`],
['The sharp 9.Bxf6',16,`Bxf6 Forces a pawn weakness.
gxf6 Black takes with the pawn.
Nd5 White takes the big square.
f5 Undoubles at once and hits e4.
Bd3 Protects it.
Be6 Challenges the knight.
O-O White castles.
Bxd5 Trades it off.
exd5 White recaptures.
Ne7 Hits d5. Black has a strong pawn centre.`]]},
{id:'taimanov',n:'Sicilian Taimanov',side:'b',lv:'Advanced',about:'Black plays ...e6, ...Nc6 and ...Qc7 and keeps the other pieces flexible. It is one of the most reliable open Sicilians.',plans:['Play ...a6 and ...b5 and use the c-file.','Put the bishop on b4 or c5, where it is active.','Use e5 as a home for a knight.'],trap:'Your king stays in the centre for a while. Watch for white knights jumping to b5 or d5 before you play ...a6.',L:[
['English Attack',0,`e4 White takes the centre.
c5 The Sicilian.
Nf3 Develops.
e6 Opens the f8 bishop.
d4 White opens the centre.
cxd4 Black takes.
Nxd4 White recaptures.
Nc6 The Taimanov.
Nc3 Develops.
Qc7 Watches e5 and the c-file.
Be3 Prepares to castle long.
a6 Stops Nb5.
Qd2 Clears the way.
Nf6 Develops.
O-O-O White castles.
Bb4 Pins the knight and hits e4.
f3 Protects e4.
Ne5 Heads for c4.
Nb3 Covers the queenside.
b5 Black has a ready-made attack. Chances are close to level.`],
['Classical 6.Be2',10,`Be2 Calm development.
a6 Stops Nb5.
O-O White castles.
Nf6 Develops.
Kh1 Steps off the diagonal.
Be7 Develops.
f4 White takes space.
d6 Stops e5.
Be3 Develops.
O-O Black has a solid Sicilian setup.`],
['5.Nb5',8,`Nb5 Goes for d6 at once.
d6 Stops it.
c4 Clamps down on d5.
Nf6 Hits e4.
N1c3 Protects it.
a6 Pushes the knight.
Na3 It goes to the edge.
Be7 Develops.
Be2 Develops.
O-O Black castles.
O-O White castles.
b6 Prepares ...Bb7.
Be3 Develops.
Bb7 Black sits compactly and waits for ...b5 or ...d5.`]]},
{id:'chigorin-defence',n:'Chigorin Defence',side:'b',lv:'Adventurous',about:'Black answers the Queen\'s Gambit with 2...Nc6. It puts piece activity ahead of pawns and takes White out of normal theory.',plans:['Pin with ...Bg4 and trade a bishop for a knight if it gains time.','Hit the centre with ...e5.','Use the bishop on b4 against the c3 knight.'],trap:'You often give up the bishop pair. If the game goes quiet, those bishops favour White, so keep making threats.',L:[
['Main line 3.Nc3',0,`d4 White takes the centre.
d5 Black does the same.
c4 The Queen's Gambit.
Nc6 The Chigorin.
Nc3 Adds pressure to d5.
dxc4 Black takes.
Nf3 Protects d4.
Nf6 Stops e4 for a moment.
e4 White plays it anyway.
Bg4 Pins the defender of d4.
Be3 Supports d4.
e6 Opens the f8 bishop.
Bxc4 White has the pawn back.
Bb4 Pins the c3 knight and hits e4.
Qc2 Protects both.
O-O Black castles.
Rd1 Supports d4.
Bxf3 Damages the pawns.
gxf3 White recaptures.
Nh5 Eyes f4 and h4. White has the centre and bishops, Black has targets.`],
['3.Nf3 Bg4',4,`Nf3 Stops ...e5 for now.
Bg4 Pins the knight at once.
cxd5 White takes.
Bxf3 Black trades first.
gxf3 White has doubled pawns.
Qxd5 Black has the pawn back.
e3 Supports d4.
e5 Hits the centre.
Nc3 Gains time on the queen.
Bb4 Pins it.
Bd2 Breaks the pin.
Bxc3 Black removes the knight.
bxc3 White has the bishops and a strong centre.
Qd6 Black has easy development. White is a little better.`],
['3.cxd5',4,`cxd5 White wins time against the queen.
Qxd5 She takes back.
e3 Protects d4.
e5 Hits it.
Nc3 Attacks the queen.
Bb4 Pins the knight, so she can stay.
Bd2 Breaks the pin.
Bxc3 Black takes.
Bxc3 The bishop recaptures.
exd4 Trades in the centre.
Ne2 White gets ready to recapture with a knight.
Nf6 Develops.
Nxd4 White recaptures.
O-O Black is fully developed. White has the two bishops.`]]},
{id:'albin-counter-gambit',n:'Albin Counter-Gambit',side:'b',lv:'Adventurous',about:'Black meets the Queen\'s Gambit with 2...e5 and plants a pawn on d4. It is a surprise weapon with one of the most famous traps in chess.',plans:['Use the d4 pawn to cramp White.','Bring the knight by e7 to g6 to win back e5.','Attack fast if White castles short.'],trap:'With careful play White keeps a small edge. If the d4 pawn falls and you have no attack, you are just a pawn down.',L:[
['Main line 5.g3',0,`d4 White takes the centre.
d5 Black does the same.
c4 The Queen's Gambit.
e5 The Albin.
dxe5 White takes.
d4 The pawn that makes life awkward for White.
Nf3 Hits d4.
Nc6 Protects it.
g3 The most trusted setup.
Nge7 Heads for g6.
Bg2 On the long diagonal.
Ng6 Attacks e5.
O-O White castles.
Ngxe5 Black has the pawn back.
Nxe5 Trades.
Nxe5 Black recaptures and hits c4.
b3 Protects it.
c5 Supports d4.
Bb2 Looks at e5 and d4.
Be7 Prepares to castle. White is only a little better.`],
['5.a3',8,`a3 Stops ...Bb4 and prepares b4.
Nge7 Heads for g6.
b4 Gains space.
Ng6 Attacks e5.
Bb2 Hits d4 and guards e5.
a5 Chips at the pawns.
b5 Pushes the knight.
Ncxe5 It takes the pawn.
Nxe5 Trades.
Nxe5 Black recaptures.
e3 Hits d4.
Be6 Black gives d4 back and goes after c4. White is a little better.`],
['5.Nbd2',8,`Nbd2 Plans Nb3 to hit d4.
Nge7 Develops.
Nb3 Attacks d4 again.
Nf5 Protects it.
a3 Stops ...Bb4.
Be7 Develops.
g3 Prepares Bg2.
a5 Plans ...a4 to push the b3 knight. Black has play for the pawn.`]]},
{id:'old-indian',n:'Old Indian Defence',side:'b',lv:'Beginner',about:'Black plays ...d6 and ...e5 with the bishop on e7. It is a calmer cousin of the King\'s Indian with less to memorise.',plans:['Develop with ...Nbd7, ...Be7 and ...O-O.','Play ...c6 and ...a6, then expand with ...b5.','Keep the e5 pawn firm and let White commit first.'],trap:'Your position is solid but cramped. Always have a pawn break in mind, or White will squeeze you.',L:[
['Classical',0,`d4 White takes the centre.
Nf6 Stops e4.
c4 Takes more space.
d6 Prepares ...e5.
Nc3 Develops.
e5 The Old Indian. Black claims the centre.
Nf3 Hits e5.
Nbd7 Protects it.
e4 White has the big centre.
Be7 Develops.
Be2 Develops.
O-O Black castles.
O-O White castles.
c6 Covers d5 and prepares ...b5.
Re1 Supports e4.
a6 Prepares ...b5.
Bf1 Clears the e-file.
b5 Gains space.
a3 Stops ...b4.
Bb7 Black is fully developed, and White has a little more space.`],
['Queens off early',6,`dxe5 White opens the d-file.
dxe5 Black recaptures.
Qxd8+ Trades queens.
Kxd8 The king is safe enough with queens gone.
Nf3 Hits e5.
Nfd7 Protects it.
g3 Prepares Bg2.
f6 Makes e5 rock solid.
Bg2 Develops.
c6 Takes b5 and d5 from White's knight.
O-O White castles.
Kc7 The king finds a good home. The endgame is level.`],
['White closes with d5',6,`d5 Gains space.
Be7 Develops.
e4 Builds the centre.
O-O Black castles.
Be2 Develops.
a5 Secures c5 for a knight.
Nf3 Develops.
Na6 It heads for c5.
O-O White castles.
Nc5 An excellent post that hits e4.`]]},
{id:'marshall-attack',n:'Marshall Attack',side:'b',lv:'Advanced',about:'Black gives a pawn against the Ruy Lopez for a direct attack on the white king. It is fully sound and top players still use it.',plans:['Point the bishop at h2 and bring the queen to h4.','Follow with ...Bg4 and rooks to e8 and e6.','Keep the pressure on: White\'s queenside is asleep.'],trap:'You are a pawn down for the whole game. Know the first fifteen moves, and do not trade the attacking pieces for nothing.',L:[
['Main line',0,`e4 White takes the centre.
e5 Black matches it.
Nf3 Attacks e5.
Nc6 Defends it.
Bb5 The Ruy Lopez.
a6 Asks the bishop.
Ba4 It keeps the pin idea.
Nf6 Hits e4.
O-O White castles.
Be7 Develops.
Re1 Protects e4.
b5 Pushes the bishop.
Bb3 It aims at f7.
O-O Black hides the plan by castling before ...d6.
c3 Prepares d4.
d5 The Marshall Attack.
exd5 White takes.
Nxd5 Black takes back and leaves e5.
Nxe5 White wins a pawn.
Nxe5 Trades.
Rxe5 The rook recaptures and hits d5.
c6 Protects the knight.
d4 White takes the centre.
Bd6 Hits the rook and opens the way to h2.
Re1 It goes home.
Qh4 Threatens mate on h2.
g3 The only good defence.
Qh3 The queen settles in. Black has a lasting attack for the pawn.`],
['White avoids it, 8.a4',14,`a4 The most popular way to dodge the Marshall.
Bb7 Protects the rook and eyes e4.
d3 Solid.
d6 Protects e5.
Nbd2 Develops.
Na5 Hits the bishop.
Ba2 It keeps the diagonal.
c5 Gains space.
Nf1 Heads for e3 or g3.
b4 Black has a comfortable game.`],
['Modern 12.d3',22,`d3 White keeps the pawn closer to home.
Bd6 Hits the rook.
Re1 It steps back.
Bf5 Attacks d3.
Qf3 Hits the bishop and d5.
Qh4 Ignores it and threatens mate.
g3 Blocks.
Qh3 Settles in.
Nd2 Develops at last.
Rae8 Every black piece is working.`]]}
];
export const X5 = {
'evans-gambit':{t:['Trap: one pawn too many',9,`Bc5 Black steps back to the same diagonal.
d4 White builds the centre.
exd4 Black takes.
O-O White does not hurry.
dxc3 Black gets greedy.
Bxf7+ The punishment.
Kxf7 The king must take.
Qd5+ Hits king and bishop.
Kf8 It runs.
Qxc5+ White wins the piece back with a safer king.`],d:['Main line, deep',26,`Ba3 White ignores the rook and hits the queen.
Qe5 She steps aside and hits b5.
f4 Pushes her again.
Bd4+ Black gives a check to gain time.
Kh1 The king hides.
Qe3 Black offers to trade queens. White takes on d4 and keeps a strong attack.`],r:['Rare: 4...d5',7,`d5 Black counter-attacks instead of taking.
exd5 White takes.
Nxb4 The knight takes the b-pawn.
O-O White castles.
Nf6 Develops.
Nxe5 White wins the e-pawn.
Nbxd5 Black takes on d5.
d4 White has a strong knight on e5 and more space.`],q:['What does b4 do in the Evans Gambit?|Pulls the bishop away so c3 and d4 gain time|Wins the c6 knight|Prepares to castle long','Which two pawn moves follow b4?|c3 and d4|a4 and a5|f4 and g4','What does Qb3 attack?|f7|h7|c6','What does Black do in the Declined line?|Plays ...Bb6 and keeps the bishop|Castles long|Gives back the queen']},
'scotch-gambit':{t:['Trap: the greedy bishop',7,`Bb4+ The check looks active.
c3 White offers a pawn.
dxc3 Black takes.
bxc3 White takes back and hits the bishop.
Bc5 The wrong square.
Bxf7+ White strikes.
Kxf7 The king must take.
Qd5+ Hits king and bishop.
Kf8 It runs.
Qxc5+ White has the piece back and the black king is stuck.`],d:['Main line, deep',24,`Nd2 Challenges the e4 knight.
Nxd2 Black trades.
Qxd2 White recaptures.
O-O Black castles.
Rac1 Prepares c4. The game is level.`],r:['Rare: 4...Be7',7,`Be7 Modest, and it invites a trick.
c3 Offers a pawn.
dxc3 Black should not take.
Qd5 Threatens mate on f7.
Nh6 The only sensible defence.
Bxh6 White removes it.
O-O Black castles, because taking on h6 allows mate. White is clearly better.`],q:['What does White do instead of taking on d4 at once?|Develops with Bc4|Plays h3|Castles long','After 4...Nf6 5.e5 d5, what is White\'s best move?|Bb5|exf6|h4','What does the queen hit on d5 in the greedy bishop trap?|The king and the c5 bishop|The a8 rook and h7|The g7 pawn only','What does Black get after Bxc6 bxc6?|The bishop pair but doubled pawns|A passed a-pawn|An open h-file']},
'alapin-sicilian':{t:['Trap: a slow reply',3,`Nc6 Black lets White have everything.
d4 The full centre.
cxd4 Black trades.
cxd4 White recaptures.
e5 Black tries to hit it.
d5 White gains time on the knight.
Nd4 It jumps forward.
Nf3 Challenges it.
Nxf3+ Trades.
Qxf3 White has far more space and quicker development.`],d:['Main line, deep',25,`O-O Black castles and lets g7 look after itself.
Rd1 Supports the d-pawn.
f5 Gains space with tempo.
Qf3 The queen steps back.
a6 Asks the bishop.
Bxc6 Trades.
Qxc6 Offers queens. The game is level.`],r:['Rare: 2...d6',3,`d6 Quiet development.
d4 Takes the centre.
Nf6 Hits e4.
Bd3 Protects it.
cxd4 Trades.
cxd4 White has a full pawn centre.
g6 Prepares a fianchetto.
Nc3 Develops, now that the square is free.
Bg7 Develops.
h3 Stops ...Bg4.
O-O Black castles.
Nf3 White has a space edge and easy development.`],q:['What does 2.c3 prepare?|d4 with a pawn ready to recapture|Qb3 and Bxf7|Castling long','How does Black hit e4 straight away?|2...Nf6|2...a6|2...h6','Why is ...Qxd5 fine for Black in the 2...d5 line?|The pawn on c3 blocks Nc3|White has no queen|The d-file is closed','What does Black get after ...e6, ...d5 and dxc5?|An isolated d-pawn|A passed h-pawn|Doubled f-pawns']},
'grand-prix-attack':{t:['Trap: too many pawns',8,`Bc4 The old move, aiming straight at f7.
d6 Black develops.
O-O White castles.
Nf6 Develops.
d3 Solid.
O-O Black castles.
Qe1 The queen heads for h4.
a6 Prepares ...b5.
f5 White offers a pawn to open lines.
gxf5 Black takes.
Qh4 The queen arrives.
fxe4 A second pawn. This is greedy.
Ng5 Threatens mate on h7 if the f6 knight goes.
exd3 A third pawn, and it loses.
Rxf6 Removes the only defender.
Bxf6 Black takes back.
Qxh7# Checkmate.`],d:['Main line, deep',19,`Nxd5 Black takes the pawn.
Nxd5 Trades.
Qxd5 The queen recaptures.
Be3 Supports d4.
c4 Black gains space.
c3 White holds the centre. Black is comfortable, so White must stay solid.`],r:['Rare: 2.f4 at once',1,`c5 The Sicilian.
f4 White skips Nc3.
d5 This is why Nc3 is usually played first.
exd5 White takes.
Nf6 Black prefers to develop.
Bb5+ Gives a check.
Bd7 Blocks.
Bxd7+ Trades.
Qxd7 Black recaptures and hits d5.
c4 White holds the pawn.
e6 Black offers it for quick development.
Qe2 Pins the e-pawn. Black has good play for the pawn.`],q:['Which pawn move starts the Grand Prix Attack?|f4|g4|b4','Where does the queen usually go after Qe1?|h4|a5|e7','Why does White like Bxc6?|It gives Black doubled pawns|It wins the queen|It lets White castle','Which black move is the best answer to the attack?|A well-timed ...d5|...h5 at once|...Kh8']},
'closed-sicilian':{t:['Trap: the long diagonal',11,`b5 Black pushes without preparing.
e5 Opens the g2 bishop onto the c6 knight.
Qc7 Protects it.
exd6 White takes.
exd6 Black takes back.
Nxb5 Wins a pawn and hits the queen.`],d:['Main line, deep',21,`f6 Supports e5 and gives the king room.
a4 Slows Black on the queenside.
Be6 Develops.
Nf3 White is ready to castle and keep pushing. The game is level.`],r:['Rare: 2...e6 and ...d5',3,`e6 Prepares ...d5.
g3 Carries on.
d5 Black hits the centre.
exd5 White takes.
exd5 Black takes back.
d4 White changes plan and opens the game.
cxd4 Black takes.
Qxd4 The queen recaptures and hits d5.
Nf6 Protects it.
Bg5 Pins the defender.
Be7 Breaks the pin.
Bb5+ Gains time.
Nc6 Blocks and hits the queen.
Bxf6 Trades.
Bxf6 Black recaptures with gain of time.
Qc5 The queen stops Black castling. The game is sharp and level.`],q:['Which move does White avoid in the Closed Sicilian?|An early d4|d3|Bg2','Where does the light-squared bishop go?|g2|c4|b5','What is the idea of Qd2 and Bh6?|To trade the g7 bishop|To win the h-pawn|To trap the rook','Which side does Black usually attack on?|The queenside|The kingside|Neither side']},
'veresov-attack':{t:['Trap: the pinned-looking knight',5,`Bf5 Black stops e4.
f3 White insists on it.
Nbd7 Natural, but it misses a trick.
Nxd5 The knight takes a pawn.
Nxd5 Black takes back.
e4 Forks the knight and the bishop.
N7b6 Protects the knight.
exf5 White takes the bishop and is a pawn up.`],d:['Main line, deep',19,`Bb7 Hits the e4 knight.
Nxf6+ Trades.
Nxf6 Black recaptures.
c3 Holds d4. The game is level.`],r:['Rare: 3...c5',5,`c5 Black hits d4 at once.
Bxf6 White damages the pawns first.
gxf6 Black recaptures.
e3 Supports d4.
Nc6 Develops.
Qh5 Attacks d5 and f7.
cxd4 Opens the centre.
exd4 White recaptures.
e6 Holds d5. Black has the bishops, White has the safer king.`],q:['Which three white moves make the Veresov?|d4, Nc3 and Bg5|e4, Nf3 and Bc4|c4, g3 and Bg2','Which push does White want?|e4|b4|h4','What does Bxf6 do in the 3...Bf5 line?|Gives Black doubled f-pawns|Wins a piece|Opens the h-file for White','What is the drawback of Nc3?|It blocks the c-pawn|It loses e4|It stops castling long']},
sveshnikov:{t:['Trap: a loose e4 pawn',10,`Nf3 White steps back quietly.
Bb4 Pins the knight that guards e4.
Bc4 White develops and forgets the pawn.
Nxe4 Black takes it.
O-O White castles and hopes for time.
Nxc3 Black trades.
bxc3 White recaptures.
Be7 The bishop comes back to guard the king. Black is a pawn up, White is quicker.`],d:['Positional line, deep',28,`Bc4 Supports d5.
Rb8 Hits b2.
b3 Protects it.
Kh8 Prepares ...f5 by leaving the diagonal.
Nce3 Adds control of f5 and d5.
g6 Supports the ...f5 break.`],r:['Rare: 6.Nxc6',10,`Nxc6 White trades and helps Black's centre.
bxc6 Black gets a pawn that covers d5.
Bc4 Develops.
Bb4 Pins the knight.
O-O White castles.
O-O Black castles.
Bg5 Pins the f6 knight.
h6 Asks the bishop.
Bh4 It keeps the pin. Black will play ...d6 with an easy game.`],q:['Which move makes it a Sveshnikov?|...e5|...g6|...e6','Which square does Black give up?|d5|b5|f5','Which pawn break does Black want most?|...f5|...h5|...a5','Why does White play c3 in the main line?|To let the a3 knight come back|To protect e4|To stop ...f5']},
taimanov:{t:['Trap: the bishop on b6',10,`Ndb5 Hits the queen.
Qb8 She steps back and still guards d6.
Be3 Develops.
a6 Asks the knight.
Bb6 White hopes for a check on c7.
axb5 Black simply takes the knight.
Nxb5 White takes a pawn and still eyes c7.
Bb4+ Gains time.
c3 Blocks.
Ba5 Covers c7. If White checks there, Black gets three pieces for the queen.`],v:['Fianchetto, 6.g3',10,`g3 White prepares Bg2.
a6 Stops Nb5.
Bg2 On the long diagonal.
Nf6 Develops.
O-O White castles.
Nxd4 Trades to free the position.
Qxd4 The queen recaptures.
Bc5 Gains time on her. Black has easy development.`],d:['English Attack, deep',20,`Kb1 A useful safety move.
Nc4 The knight lands on its best square.
Bxc4 White removes it.
bxc4 Black opens the b-file.
Nd4 The knight returns.
O-O Black will use the b-file against the king.`],r:['Rare: 6.f4',10,`f4 Takes space early.
a6 Stops Nb5.
Nxc6 White trades.
Qxc6 The queen recaptures and looks at e4.
Bd3 Protects it.
b5 Gains space.
Qe2 Prepares to castle long.
Bb7 Black has strong pressure on e4.`],q:['Where does Black\'s queen go in the Taimanov?|c7|a5|h4','What does ...a6 stop?|A knight landing on b5|Bh6|The f-pawn','Which square does the knight aim for by way of e5?|c4|h5|a4','Where is Black\'s dark-squared bishop active?|b4 or c5|h8|f8']},
'chigorin-defence':{t:['Trap: the empty fork',4,`cxd5 White takes.
Qxd5 The queen recaptures.
Nc3 It gains time, but forgets d4.
Qxd4 Black wins a pawn.
Qxd4 White trades queens.
Nxd4 Black recaptures.
Nb5 White goes for a fork on c7.
Nxb5 But the d4 knight simply takes it. Black is a piece up.`],v:['White takes on c6',4,`Nf3 Stops ...e5 for now.
Bg4 Pins the knight.
cxd5 White takes.
Bxf3 Black trades first.
dxc6 White takes the knight instead of recapturing.
Bxc6 Black recaptures.
Nc3 Develops.
e6 Solid.
e4 White builds the centre.
Bb4 Pins the knight and hits e4.
f3 Protects it.
Qh4+ Provokes a weakness.
g3 Blocks.
Qf6 Hits d4 and f3. White has the centre, Black has good targets.`],d:['Main line, deep',20,`e5 White gains space and takes f6 from the knight.
Ne7 The knight heads for d5 and f5. Black plays around the white pawns.`],r:['Rare: 3.e3',4,`e3 White protects c4 in advance.
e5 Black hits the centre.
dxe5 White takes.
d4 Gains space instead of taking back.
exd4 White takes.
Qxd4 Black recaptures and offers queens.
Qxd4 White agrees.
Nxd4 The knight is strong here.
Bd3 Covers c2.
Bg4 Black has fast development for the pawn.`],q:['Which piece comes out on move two in the Chigorin?|The knight to c6|The bishop to f5|The queen to d6','What does Black often give up?|A bishop for a knight|The right to castle|The a-pawn','Which pawn break does Black want?|...e5|...g5|...b5','Why can the queen stay on d5 after Nc3?|...Bb4 pins the knight|White cannot move the c3 knight by rule|The e-file is closed']},
'albin-counter-gambit':{t:['Lasker\'s trap',6,`e3 It looks natural to hit the d4 pawn.
Bb4+ Black gives a check first.
Bd2 White blocks.
dxe3 Black ignores the bishop.
Bxb4 The losing capture. White had to play fxe3.
exf2+ The pawn goes on with check.
Ke2 Taking on f2 loses the queen.
fxg1=N+ The famous point: a new knight, with check.
Rxg1 White takes it.
Bg4+ A skewer. The king moves and the queen falls.`],d:['Main line, deep',20,`e3 White hits the d4 pawn.
Bg4 Attacks the queen.
Qd2 She steps aside.
O-O Black castles.
exd4 White takes.
cxd4 Black keeps the strong passed pawn, but must look after it.`],r:['Rare: 3.e3',4,`e3 White declines.
exd4 Black takes.
exd4 White recaptures.
Nf6 Develops.
Nc3 Develops.
Be7 Develops.
Nf3 Develops.
O-O Black has a simple, level game.`],q:['What does Black offer on move two?|The e-pawn|The a-pawn|A knight','Where does Black\'s d-pawn end up?|d4|d6|d3','In Lasker\'s trap, what does the pawn become on g1?|A knight|A queen|A rook','How does Black win back the e5 pawn in the main line?|...Nge7 and ...Ng6|...f6|...Qe7 and ...Bh4']},
'old-indian':{t:['Trap: the e5 pawn is safe',7,`Nbd7 Protects e5.
dxe5 White takes.
dxe5 Black takes back.
Nxe5 White thinks the pawn is free, because the d-file is open.
Nxe5 Black takes the knight.
Qxd8+ White takes the queen.
Kxd8 The king takes back. Black has a knight for a pawn.`],d:['Classical, deep',20,`h3 Stops ...Ng4.
Re8 Puts pressure on e4.
b4 White gains space.
bxc4 Black opens the b-file.
Bxc4 White recaptures. Black can follow with ...d5 or ...exd4.`],r:['Rare: 4.e4',6,`e4 White lets Black take.
exd4 Opens the centre.
Qxd4 The queen recaptures.
Nc6 Gains time on her.
Qd2 She steps back.
g6 Black switches to a fianchetto.
b3 White does the same on the other side.
Bg7 Develops.
Bb2 Faces it.
O-O Black castles with a healthy game.`],q:['Where does the dark-squared bishop go in the Old Indian?|e7|g7|b4','Which two pawns claim the centre for Black?|d6 and e5|c5 and d5|f5 and e6','Which push gives Black queenside space?|...b5|...h5|...f6','After an early d5 by White, where does a black knight want to be?|c5|h5|a8']},
'marshall-attack':{t:['Trap: the wrong defence',26,`h3 White stops the mate the wrong way.
Bxh3 Black smashes through.
gxh3 White takes.
Qxh3 The queen is right next to the king.
Nd2 White tries to bring help.
Bh2+ Drives the king into the corner.
Kh1 The only move.
Bg3+ Moves away with check from the queen.
Kg1 Back again.
Qh2+ The queen comes in.
Kf1 The king runs.
Qxf2# Checkmate, with the bishop guarding the queen.`],v:['White plays 8.d4',14,`d4 Avoids the Marshall by opening the centre.
d6 Protects e5.
c3 Supports d4.
Bg4 Pins the knight.
Be3 Supports d4 again.
exd4 Black takes.
cxd4 White recaptures.
Na5 Hits the bishop.
Bc2 It keeps to its diagonal.
c5 Black has good pressure on the centre.`],d:['Main line, deep',28,`Be3 White develops at last.
Bg4 Attacks the queen.
Qd3 She steps aside.
Rae8 Takes the open file.
Nd2 Develops.
Re6 Prepares to double or swing to h6.
a4 White hits the queenside.
Qh5 Makes room for ...Bh3 and keeps the pressure.`],r:['Rare: 8.h3',14,`h3 Another way to dodge the main line.
Bb7 Develops.
d3 Protects e4.
d5 Black plays it anyway.
exd5 White takes.
Nxd5 Black takes back.
Nxe5 White wins a pawn.
Nd4 Black gets a strong knight and open diagonals for it.`],q:['Which move starts the Marshall Attack?|...d5|...f5|...h5','Which square do Black\'s queen and bishop attack?|h2|a2|c3','How should White stop the mate after ...Qh4?|g3|h3|Kf1','Which move is a popular way to avoid the Marshall?|8.a4|8.Kh1|8.Bxf7+']}
};
export const SHOW5 = {'evans-gambit':7,'scotch-gambit':7,'alapin-sicilian':3,'grand-prix-attack':5,'closed-sicilian':5,'veresov-attack':5,sveshnikov:10,taimanov:10,'chigorin-defence':4,'albin-counter-gambit':4,'old-indian':6,'marshall-attack':16};
