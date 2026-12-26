// A third set of openings, in the same format as openings-data.js.
export const OPS3 = [
{id:'ponziani',n:'Ponziani Opening',side:'w',lv:'Improver',about:'White plays c3 on move three to build a full pawn centre at once. It is rare, so many opponents have to think for themselves early.',plans:['Push d4 at the first good moment.','Use the queen actively on a4 or d4 when Black hits the centre.','Head for simple, slightly better endgames when queens come off.'],trap:'The pawn on c3 takes the best square from your b1 knight. If the centre opens, develop fast or Black takes over.',L:[
['Main line 3...Nf6',0,`e4 Takes the centre.
e5 Black matches it.
Nf3 Attacks e5.
Nc6 Defends it.
c3 The Ponziani. White wants d4 with a pawn ready to recapture.
Nf6 Attacks e4, which the knight can no longer guard from c3.
d4 Goes ahead anyway.
Nxe4 Black takes.
d5 Pushes the defender of e5.
Ne7 Steps back.
Nxe5 White wins the pawn back.
Ng6 Challenges the knight.
Qd4 Hits the e4 knight and protects e5.
Qf6 Pins down the knight on e5.
Qxe4 White takes one knight.
Qxe5 Black takes the other.
Qxe5+ Queens come off.
Nxe5 The endgame is level, and White has more space.
Nd2 Heads for f3 or c4 with easy play.`],
['Counter in the centre, 3...d5',5,`d5 Black strikes at once.
Qa4 Pins the knight and hits e4 and e5 indirectly.
Bd7 Breaks the pin.
exd5 White takes.
Nd4 A neat answer: it hits the queen.
Qd1 Steps back home.
Nxf3+ Trades.
Qxf3 White recaptures.
Nf6 Hits d5.
Bc4 Protects it and develops.
e4 Gains time on the queen.
Qe2 White is a pawn up, Black has fast development.`]]},
{id:'danish-gambit',n:'Danish Gambit',side:'w',lv:'Adventurous',about:'White gives one or two pawns for bishops that rake the whole board. A great way to learn how to use a lead in development.',plans:['Aim the bishops from b2 and c4 at g7 and f7.','Develop with threats and castle quickly.','Open the e-file towards an uncastled king.'],trap:'If Black returns the pawns with ...d5 the attack is over. Switch to calm play rather than forcing it.',L:[
['Accepted, 5...d5',0,`e4 Takes the centre.
e5 Black matches it.
d4 Opens it at once.
exd4 Black takes.
c3 The Danish Gambit.
dxc3 Accepted.
Bc4 Offers a second pawn for speed.
cxb2 Black takes that too.
Bxb2 Both bishops point at the king.
d5 The best defence: give a pawn back to free the pieces.
Bxd5 White takes.
Nf6 Hits the bishop.
Bxf7+ A trick to win the queen.
Kxf7 Black must take.
Qxd8 White has the queen for a moment.
Bb4+ Black wins her back with a check.
Qd2 Best: give her up for the bishop.
Bxd2+ Black takes.
Nxd2 The material is level and the game becomes an endgame.
c5 Black's queenside majority faces White's kingside one.`],
['Half accepted, 4.Nxc3',6,`Nxc3 Gives only one pawn.
Nc6 Develops.
Nf3 Develops.
Bb4 Pins the knight.
Bc4 Aims at f7.
d6 Opens the c8 bishop.
O-O White castles.
Bxc3 Black removes an attacker.
bxc3 White has open files and two bishops for the pawn.`],
['Declined, 3...d5',5,`d5 The most solid answer.
exd5 White takes.
Qxd5 The queen recaptures.
cxd4 White has an isolated but active pawn.
Nc6 Hits d4.
Nf3 Protects it.
Bg4 Pins the defender.
Nc3 Attacks the queen.
Bb4 Pins this knight too, so the queen may stay.
Be2 Breaks one pin and prepares to castle.`]]},
{id:'colle-system',n:'Colle System',side:'w',lv:'Beginner',about:'A tidy setup with pawns on d4, e3 and c3 and a bishop on d3. The whole plan is one well-prepared push: e4.',plans:['Develop, castle, then break with e4.','Aim the d3 bishop at h7.','Try the b3 and Bb2 version if you want a knight on e5 instead.'],trap:'The c1 bishop is slow. If you never play e4, it sleeps behind the e3 pawn for the whole game.',L:[
['Classic e4 break',0,`d4 Takes the centre.
d5 Black does the same.
Nf3 Develops and watches e5.
Nf6 Natural.
e3 Opens the f1 bishop.
e6 Black does the same.
Bd3 The key bishop, aimed at h7.
c5 Black hits d4.
c3 Supports it.
Nc6 Adds pressure.
Nbd2 Prepares e4.
Bd6 Eyes e5.
O-O White castles.
O-O Black castles.
dxc5 Clears the way for the push.
Bxc5 Black recaptures.
e4 The break the whole setup was built for.
Qc7 Controls e5.
Qe2 Supports e5 and connects the pieces.`],
['Colle–Zukertort, b3',8,`b3 The other plan: a bishop on b2.
Nc6 Develops.
O-O White castles.
Bd6 Eyes e5.
Bb2 Supports a knight on e5.
O-O Black castles.
Nbd2 Develops.
Qe7 Prepares ...e5 or ...Ba3.
Ne5 The outpost. f4 will support it.`],
['Against ...Bf5',5,`Bf5 Black gets the bishop out first.
Bd3 Offers a trade.
Bxd3 Black agrees.
Qxd3 White recaptures.
e6 Solid.
c4 Switches plans: hit the centre now.
c6 Supports d5.
Nc3 White has a comfortable game and e4 to come.`]]},
{id:'jobava-london',n:'Jobava London',side:'w',lv:'Improver',about:'The London bishop with a knight on c3. You get quick threats against c7 and sharper play than the normal London.',plans:['Watch for Nb5, hitting c7 together with the f4 bishop.','Push the h-pawn or g-pawn if Black plays ...g6 or ...Bf5.','Use e5 as an outpost for the king\'s knight.'],trap:'The knight on c3 blocks your c-pawn. If Black gets ...c5 in safely, act fast on the kingside or in the centre.',L:[
['Main line ...e6 and Nb5',0,`d4 Takes the centre.
Nf6 Stops e4.
Nc3 Asks for e4.
d5 Black stops it.
Bf4 The Jobava London.
e6 Solid, but it leaves c7 loose.
Nb5 Attacks c7 with two pieces.
Na6 The only comfortable defence, and the knight is badly placed.
e3 Opens the f1 bishop.
Be7 Develops.
Nf3 Develops.
O-O Black castles.
h3 Gives the f4 bishop a home.
c6 Pushes the knight.
Nc3 It goes back; the a6 knight is still offside.
Nc7 Black regroups.
Bd3 White has easy development and eyes h7.`],
['Against ...c5',5,`c5 Hits d4 at once.
e3 Supports it.
cxd4 Opens the centre.
exd4 White keeps a healthy pawn.
a6 Stops Nb5.
Nf3 Develops.
Nc6 Develops.
Ne5 Takes the outpost.`],
['Against ...g6',5,`g6 Black plans a fianchetto.
e3 Solid.
Bg7 Develops.
h4 Starts at once against the g6 pawn.
h5 Black stops it, but g5 is now a white square for good.
Nf3 Heads for e5 or g5.
O-O Black castles.
Ne5 White has a strong post and attacking chances.`]]},
{id:'birds-opening',n:'Bird\'s Opening',side:'w',lv:'Adventurous',about:'White plays the Dutch Defence with an extra move. The f-pawn controls e5 and points your pieces at the king.',plans:['Control e5 and settle a knight there.','Swing the queen by e1 to h4 or g3.','Push e4 when it is well supported.'],trap:'After 1...e5 2.fxe5 d6 3.exd6 Bxd6, never forget the threat of ...Qh4+. Play 4.Nf3 at once.',L:[
['Classical setup',0,`f4 Controls e5.
d5 Black takes the centre.
Nf3 Covers h4 and e5.
Nf6 Develops.
e3 Opens the f1 bishop.
g6 Black aims at the long diagonal.
Be2 A modest, solid square.
Bg7 Controls e5.
O-O White castles.
O-O Black castles.
d3 Prepares e4.
c5 Takes space.
Qe1 Supports e4 and eyes h4.
Nc6 Develops.
a4 Slows Black on the queenside and gives the b1 knight a3.`],
['Queenside fianchetto',5,`e6 Black closes the c8 bishop in.
b3 The bishop will support e5 from b2.
Be7 Develops.
Bb2 On the long diagonal.
O-O Black castles.
Be2 Develops.
c5 Takes space.
O-O White castles.
Nc6 Develops.
Ne5 The dream square.`],
['Leningrad Bird',3,`g6 Black goes for the fianchetto first.
g3 White does the same.
Bg7 Develops.
Bg2 Faces d5.
Nf6 Develops.
O-O White castles.
O-O Black castles.
d3 Prepares e4.
c5 Takes space.
Qe1 The usual regrouping.
Nc6 Develops. White plays for e4.`]]},
{id:'nimzo-larsen',n:'Nimzo-Larsen Attack',side:'w',lv:'Improver',about:'White starts with b3 and puts pressure on e5 from b2. It dodges most theory and leads to original games.',plans:['Attack e5 with Bb2, Bb5 and sometimes f4.','Trade on c6 when it wins or weakens the e5 pawn.','Keep the centre flexible until Black commits.'],trap:'Do not grab on e5 without checking ...Qd4 or ...Qg5 ideas that hit your bishop and g2 together.',L:[
['Main line 1...e5',0,`b3 Prepares the long diagonal.
e5 Black takes the centre.
Bb2 Attacks e5.
Nc6 Protects it.
e3 Opens the f1 bishop.
Nf6 Develops.
Bb5 Hits the defender of e5.
Bd6 Odd but effective: it holds e5.
Na3 Heads for c4 to hit d6 and e5.
Na5 Stops it.
Be2 Steps back so the a5 knight looks silly.
a6 Takes b5 from the knight.
c4 Gains space.
O-O Black castles.
Nc2 Improves the knight.
Re8 Supports e5.
Nf3 White is solid and flexible.`],
['Against 1...d5',1,`d5 Black takes the other centre square.
Bb2 On the long diagonal.
Nf6 Develops.
e3 Solid.
Bf5 The bishop comes out first.
Nf3 Develops.
e6 Solid.
Be2 Develops.
h6 Gives the bishop h7.
O-O White castles.
Be7 Develops.
d3 Controls e4. Nbd2 and a later e4 are the plan.`],
['Against ...d5 and ...e5',5,`d5 Black takes the whole centre.
Bb5 Pins the knight, so e5 is weak.
Bd6 Protects it.
f4 Hits e5 a third time.
Qh4+ Provokes a weakness first.
g3 Blocks.
Qe7 Protects e5.
Nf3 White piles up on e5.`]]},
{id:'semi-slav',n:'Semi-Slav Defence',side:'b',lv:'Advanced',about:'Black builds a triangle on c6, d5 and e6. It looks quiet, then explodes with ...dxc4 and ...b5.',plans:['Take on c4 once the f1 bishop has moved, then play ...b5.','Free the b7 bishop with ...c5.','Against slow play, break with ...e5.'],trap:'With pawns on c6 and e6 your c8 bishop needs a plan. If you never play ...b5 or ...e5, it never gets out.',L:[
['Meran',0,`d4 White takes the centre.
d5 Black does the same.
c4 Challenges d5.
c6 The Slav base.
Nf3 Develops.
Nf6 Develops.
Nc3 Adds pressure.
e6 The Semi-Slav triangle.
e3 White protects c4.
Nbd7 Develops and waits for Bd3.
Bd3 Now Black gains a move.
dxc4 Takes at the right moment.
Bxc4 White recaptures.
b5 Gains time.
Bd3 Steps back.
Bb7 The problem bishop finds a diagonal.
O-O White castles.
a6 Protects b5 so ...c5 can come.
e4 White takes the centre.
c5 The freeing break, just in time.`],
['Anti-Meran, 6.Qc2',10,`Qc2 Waits with the bishop.
Bd6 Develops and supports ...e5.
Bd3 Develops.
O-O Black castles.
O-O White castles.
dxc4 Takes now.
Bxc4 White recaptures.
b5 Gains time.
Be2 A calm retreat.
Bb7 Black will play for ...c5 or ...e5.`],
['Moscow Variation',8,`Bg5 Pins the knight.
h6 Asks the question.
Bxf6 White gives the bishop.
Qxf6 Black has the bishop pair.
e3 Solid.
Nd7 Develops.
Bd3 Develops.
dxc4 Takes at the right moment.
Bxc4 White recaptures.
g6 The dark bishop belongs on g7.
O-O White castles.
Bg7 Solid. The bishops will count later.`]]},
{id:'tarrasch-defence',n:'Tarrasch Defence',side:'b',lv:'Improver',about:'Black accepts an isolated d-pawn in return for free development and open lines. Active play is the whole idea.',plans:['Use the e-file and the e4 square.','Push ...d4 when it cramps White.','Avoid mass trades; the isolated pawn is strongest with pieces on.'],trap:'Do not defend passively. If White blocks on d4 and trades pieces, the d5 pawn is simply weak.',L:[
['Main line, 9.Bg5',0,`d4 White takes the centre.
d5 Black does the same.
c4 Challenges d5.
e6 Supports it.
Nc3 Adds pressure.
c5 The Tarrasch: Black hits back at once.
cxd5 White takes.
exd5 Recaptures and frees the c8 bishop.
Nf3 Develops.
Nc6 Hits d4.
g3 The bishop will press d5 from g2.
Nf6 Develops.
Bg2 Eyes d5.
Be7 Prepares to castle.
O-O White castles.
O-O Black castles.
Bg5 Attacks the defender of d5.
cxd4 Opens the position.
Nxd4 White recaptures and blocks the pawn.
h6 Asks the bishop.
Be3 Supports d4.
Re8 Takes the open file. Black is active.`],
['9.dxc5 and ...d4',16,`dxc5 White gives Black the isolated pawn.
Bxc5 Develops with the recapture.
Bg5 Pins the knight.
d4 Gains space and time.
Bxf6 White trades.
Qxf6 Black recaptures.
Nd5 Hits the queen.
Qd8 Steps back.
Nd2 Heads for b3 or e4.
Re8 Hits e2. Black has the bishop pair and space.`],
['Symmetrical, 4.e3',6,`e3 White keeps it quiet.
Nf6 Develops.
Nf3 Develops.
Nc6 Black mirrors the setup.
a3 Prepares dxc5 and b4.
a6 Black prepares the same.
dxc5 White opens the centre.
Bxc5 Black develops.
b4 Gains time.
Ba7 The bishop keeps its diagonal. The game is equal.`]]},
{id:'budapest-gambit',n:'Budapest Gambit',side:'b',lv:'Adventurous',about:'Black offers the e-pawn on move two and usually wins it back with easy development. Full of tricks for club games.',plans:['Regain the pawn on e5 with both knights and the queen.','Give the b4 check to disturb White\'s setup.','Swing a rook to a6 or e6 and across to the kingside.'],trap:'If White defends e5 with good timing, do not chase it for ever. Play ...f6 or ...d6 and take active pieces instead.',L:[
['Main line 4.Bf4',0,`d4 White takes the centre.
Nf6 Stops e4.
c4 Gains space.
e5 The Budapest Gambit.
dxe5 White accepts.
Ng4 Goes after the pawn.
Bf4 Protects it.
Nc6 Attacks it again.
Nf3 Protects it again.
Bb4+ An awkward check.
Nbd2 Blocks and avoids doubled pawns.
Qe7 A third attacker.
e3 White lets it go.
Ngxe5 Black wins the pawn back.
Nxe5 Trade.
Nxe5 Black recaptures.
Be2 Develops.
O-O Black castles.
O-O White castles.
Bxd2 Removes a knight that would head for good squares.
Qxd2 White has the bishop pair.
d6 Black is solid, with a strong knight.`],
['4.Nf3 and ...Bc5',6,`Nf3 Protects e5.
Bc5 Hits f2.
e3 Closes the diagonal.
Nc6 Attacks e5.
Be2 Develops.
O-O Black castles.
O-O White castles.
Re8 A third attacker.
Nc3 Develops.
Ngxe5 The pawn is back.`],
['4.e4',6,`e4 White gives the pawn back for space.
Nxe5 Black takes.
f4 Gains time.
Nec6 Steps back and leaves b8 for the other knight's plans.
Be3 Stops ...Bc5.
Bb4+ Checks.
Nc3 Blocks.
Bxc3+ Doubles the pawns while it can.
bxc3 White recaptures.
Na6 Heads for c5 to hit e4.
Nf3 Develops.
Qe7 Joins the attack on e4.
Bd3 Protects it. White has space, Black has clear targets on e4 and c4.`]]},
{id:'bogo-indian',n:'Bogo-Indian Defence',side:'b',lv:'Improver',about:'A check on move three that trades pieces and leads to clear plans. An easy partner for the Nimzo-Indian.',plans:['Trade dark-squared bishops, then put pawns on dark squares with ...d6 and ...e5.','Castle early and keep the structure sound.','Use a5 and c5 for your knights.'],trap:'Do not swap on d2 without a plan. Each trade should help you play ...e5 or ...d5 next.',L:[
['4.Bd2 Qe7',0,`d4 White takes the centre.
Nf6 Stops e4.
c4 Gains space.
e6 Opens the f8 bishop.
Nf3 Avoids the Nimzo-Indian.
Bb4+ The Bogo-Indian check.
Bd2 The most common block.
Qe7 Protects the bishop and prepares ...e5.
g3 The bishop is going to g2.
Nc6 Supports ...e5.
Bg2 Develops.
Bxd2+ Trades now.
Nbxd2 White recaptures.
d6 Prepares ...e5.
O-O White castles.
O-O Black castles.
e4 White takes the centre.
e5 Black gets the break in.
d5 White closes.
Nb8 Regroups by d7 to c5.`],
['4.Nbd2',6,`Nbd2 White hopes to win the bishop pair.
b6 Controls e4.
a3 Asks the bishop.
Bxd2+ Gives it up for time.
Bxd2 White has two bishops.
Bb7 The other bishop takes the long diagonal.
Bg5 Pins the knight.
d6 Solid.
e3 Solid.
Nbd7 Black controls e4 and is comfortable.`],
['Simple trade, 4...Bxd2+',7,`Bxd2+ The simplest line.
Qxd2 White keeps c3 for the knight.
O-O Black castles.
g3 The usual plan.
d5 Takes the centre.
Bg2 Presses d5.
c6 Holds it. ...Nbd7 and ...b6 or ...dxc4 come next.`]]},
{id:'modern-defence',n:'Modern Defence',side:'b',lv:'Adventurous',about:'Black plays ...g6 and ...Bg7 before anything else. The moves are flexible, so you can use it against almost every first move.',plans:['Expand with ...a6 and ...b5.','Put the bishops on both long diagonals.','Hit the centre with ...c5 once you are ready.'],trap:'With White bishop on c4 and knight on f3, an early ...Nd7 can lose at once to Bxf7+ and Ng5+.',L:[
['Tiger setup against Be3',0,`e4 White takes the centre.
g6 The Modern.
d4 White takes more.
Bg7 Hits d4.
Nc3 Develops.
d6 Controls e5.
Be3 Plans Qd2 and Bh6.
a6 The Tiger's Modern: queenside first.
Qd2 The attacking setup.
b5 Gains space and eyes ...b4.
f3 Supports e4.
Nd7 Prepares ...c5.
Nh3 Heads for f2 or g5.
Bb7 Hits e4. Black keeps the king flexible.`],
['Against 4.Nf3',6,`Nf3 The quiet setup.
a6 The same plan.
Be2 Develops.
b5 Gains space.
O-O White castles.
Bb7 Hits e4.
Re1 Protects it.
Nd7 Prepares ...c5.`],
['Against 4.f4',6,`f4 White wants to run Black over.
a6 Stays with the plan.
Nf3 Develops.
b5 Gains space.
Bd3 Protects e4.
Bb7 Presses it.
O-O White castles.
Nd7 Prepares ...c5.
e5 Gains space.
c5 Hits the base of the centre.`]]},
{id:'accelerated-dragon',n:'Accelerated Dragon',side:'b',lv:'Improver',about:'A Sicilian where the bishop reaches g7 before ...d6. That saves a move and often lets Black play ...d5 in one go.',plans:['Play ...d5 in one step whenever White allows it.','Press d4 and b2 along the long diagonal.','Against c4, trade pieces to ease the cramp.'],trap:'If White plays c4 for a bind, do not sit still. Trade on d4 and look for ...a5, ...f5 or ...b5.',L:[
['7.Bc4 main line',0,`e4 White takes the centre.
c5 The Sicilian.
Nf3 Prepares d4.
Nc6 Develops.
d4 Opens the game.
cxd4 A side pawn for a centre pawn.
Nxd4 White recaptures.
g6 The Accelerated Dragon.
Nc3 Develops.
Bg7 Hits d4.
Be3 Protects it.
Nf6 Hits e4.
Bc4 Stops ...d5.
O-O Black castles.
Bb3 Avoids tactics on c4.
d6 Now a Dragon with a good version for Black.
f3 Protects e4.
Bd7 Develops.
Qd2 Plans to castle long.
Nxd4 Trades.
Bxd4 White recaptures.
b5 The queenside attack starts at once.`],
['Classical with ...d5',12,`Be2 The quiet move.
O-O Black castles.
O-O White castles.
d5 In one go. This is the reason for skipping ...d6.
exd5 White takes.
Nxd5 Black recaptures.
Nxd5 Trade.
Qxd5 The queen takes the centre.
Bf3 Hits the queen.
Qc4 Steps to an active square. Black has equal play.`],
['Maroczy Bind',8,`c4 White clamps d5.
Nf6 Hits e4.
Nc3 Protects it.
d6 Solid.
Be2 Develops.
Nxd4 Trades to gain room.
Qxd4 White recaptures.
Bg7 The queen now stands on the bishop's diagonal.
Be3 Protects.
O-O Black castles.
Qd2 Leaves the diagonal.
Be6 Hits c4. ...Qa5 and ...Rfc8 are next.`]]}
];
export const X3 = {
ponziani:{t:['Trap: the slow ...d6',11,`d6 It looks natural to push the knight.
Bb5+ But the check comes first.
c6 Blocks.
dxc6 Opens lines.
bxc6 Black recaptures.
Nxc6 The knight crashes in.
Qb6 Hits knight and bishop.
Nd4+ A discovered check that saves everything. White is a pawn up with a big attack.`],d:['4...exd4',7,`exd4 Black takes instead.
e5 Pushes the knight.
Nd5 It centralises.
cxd4 White has the full centre.
Bb4+ Trades to ease the pressure.
Bd2 Blocks.
Bxd2+ Black trades.
Qxd2 White recaptures.
d6 Chips at e5. White has space, Black has no weaknesses.`],r:['Rare: 3...f5',5,`f5 A risky counter-gambit.
d4 Opens the centre.
fxe4 Black takes.
Nxe5 White takes.
Qf6 Hits the knight.
Ng4 Steps back with gain of time.
Qg6 Keeps an eye on g4. White is slightly better developed.`],q:['What does 3.c3 prepare?|d4 with a pawn ready to recapture|Qb3 and mate on f7|Castling long','After 3...Nf6 4.d4 Nxe4, what does White play?|5.d5, hitting the c6 knight|5.Qe2 and mate|5.Bxh6','In the 3...d5 line, what does 4.Qa4 do?|Pins the c6 knight|Attacks h4|Protects f2','What is the drawback of c3?|It takes a square from the b1 knight|It loses the d4 pawn|It stops castling']},
'danish-gambit':{t:['Trap: the greedy queen',9,`Qg5 The queen comes out hunting.
Nf3 Develops with gain of time.
Qxg2 Black takes a third pawn.
Rg1 Chases her.
Bb4+ A check to gain a move.
Ke2 The king is fine here.
Qh3 The queen looks for safety.
Bxf7+ The breakthrough.
Kxf7 Taking walks into a fork.
Ng5+ Forks king and queen.`],d:['Accepted, 5...d6',9,`d6 Black keeps both pawns.
Nf3 Develops.
Nc6 Develops.
O-O White castles.
Be6 Challenges the strong bishop.
Bxe6 White trades.
fxe6 Black gets doubled pawns.
Qb3 Hits e6 and b7.
Qd7 Protects both.
Ng5 Adds pressure on e6. Black is two pawns up but tied down.`],r:['Rare: 3...Qe7',5,`Qe7 Aims at e4 straight away.
cxd4 White builds the centre and lets e4 go.
Qxe4+ Black takes.
Be3 Blocks.
Bb4+ Another check.
Nc3 Blocks and develops.
d5 Protects the queen's square.
Nf3 White is ahead in development, and the black queen is exposed.`],q:['What does White get for the pawns in the Danish?|Fast development and two strong bishops|A safer king|A better endgame','What is Black\'s best defence after taking both pawns?|...d5, giving a pawn back|...Qg5, hunting g2|...h6, waiting','After Bxf7+ Kxf7 Qxd8, how does Black win the queen back?|...Bb4+|...Re8+|...Nd5','What does White give up with 4.Nxc3 compared with 4.Bc4?|Only one pawn, not two|The right to castle|The bishop pair']},
'colle-system':{t:['Trap: the e5 fork',14,`e4 White pushes at once.
b6 Black misses the threat.
e5 Forks bishop and knight.
Be7 The bishop goes back.
exf6 White wins a knight.
Bxf6 Black recaptures, a piece down.`],d:['Classic, deep line',19,`h6 Stops ideas on g5.
Bc2 Keeps the bishop safe and leaves d3 free.
Bd6 Controls e5.
Re1 Supports e5.
Ng4 Hits h2.
h3 Pushes it.
Nge5 Trades to ease the pressure.
Nxe5 White takes.
Nxe5 Black takes. The centre is still tense.`],r:['Rare: against ...g6',4,`e3 The usual setup.
g6 Black fianchettoes.
Bd3 Develops.
Bg7 Blunts the plan of e4.
O-O White castles.
O-O Black castles.
b3 Switches to the b2 bishop.
c5 Hits d4.
Bb2 Holds it. White plays c4 or Ne5 next.`],q:['Which push is the main aim of the Colle?|e4|g4|b4','Where does White\'s light-squared bishop go?|d3|g2|b5','Why does White play dxc5 before e4?|To avoid an isolated pawn on d4|To win a pawn for good|To open the g-file','What is different in the Zukertort version?|White plays b3 and Bb2|White castles long|White plays g3 and Bg2']},
'jobava-london':{t:['Trap: leaving c7',5,`Nbd7 Natural, but it blocks the queen's help.
Nb5 Hits c7 twice.
a6 Tries to push the knight.
Nxc7+ Takes with check!
Qxc7 Forced.
Bxc7 White wins the queen for a knight.`],d:['3...a6 and g4',5,`a6 Stops Nb5 for good.
e3 Solid.
e6 Solid.
g4 The sharp modern plan.
c5 Hits back in the centre.
g5 Pushes the knight.
Nfd7 It steps back.
Nf3 White has space on the kingside, Black in the centre.`],r:['Rare: 3...Bf5 4.f3',5,`Bf5 Black copies the bishop move.
f3 Prepares g4 and e4.
e6 Solid.
g4 Chases the bishop.
Bg6 It steps back.
h4 Threatens to trap it.
h5 Stops that.
g5 Pushes the knight.
Nfd7 White has gained a lot of space.`],q:['Which square does White target with Nb5?|c7|f7|a5','How is this different from the normal London?|The knight goes to c3 early|The bishop goes to g5|White never castles','What does Black do to stop Nb5?|...a6|...h6|...Rg8','Against ...Bf5, what is White\'s plan?|f3, g4 and h4|c4 and b4|Trade queens']},
'birds-opening':{t:['Trap: From\'s Gambit',1,`e5 From's Gambit.
fxe5 White accepts.
d6 Black opens lines.
exd6 White takes.
Bxd6 Threatens ...Qh4+ and mate.
Nf3 Essential! After 4.Nc3?? Qh4+ 5.g3 Bxg3+ it is mate next move.
g5 Black wants to push the defender away.
d4 Takes the centre and prepares Ne5.
g4 Pushes the knight.
Ne5 It lands on a strong square, a pawn up.`],d:['From\'s Gambit, 5.g3',1,`e5 From's Gambit.
fxe5 Accepted.
d6 Opens lines.
exd6 White takes.
Bxd6 Threatens ...Qh4+.
Nf3 Stops it.
g5 Attacks.
g3 The solid choice.
g4 Pushes the knight.
Nh4 To the edge, but safe.
Ne7 Heads for g6.
d4 Takes the centre.
Ng6 Challenges the knight.
Nxg6 White trades.
hxg6 Opens the h-file.
Qd3 Covers g3 and h3. White has an extra pawn.`],r:['Rare: a King\'s Gambit',1,`e5 From's Gambit.
e4 Surprise: it is now a King's Gambit.
exf4 Black accepts.
Nf3 Stops ...Qh4+.
d6 The Fischer Defence.
d4 Takes the centre.
g5 Protects f4.
h4 Breaks the chain.
g4 Pushes the knight.
Ng1 Goes home. White will win back f4 with open lines.`],q:['Which square does 1.f4 control?|e5|d4|c5','Bird\'s Opening is like which defence with colours reversed?|The Dutch|The French|The Pirc','In From\'s Gambit after 3...Bxd6, what must White watch for?|...Qh4+|...Bb4+|...Qa5+','How does White turn 1...e5 into a King\'s Gambit?|With 2.e4|With 2.Nf3|With 2.d4']},
'nimzo-larsen':{t:['Trap: the loose e5 pawn',7,`a6 A natural question to the bishop.
Bxc6 White removes the defender.
dxc6 Black recaptures.
Bxe5 White has won a clean pawn.`],d:['4...d6',7,`d6 Protects e5 with a pawn.
Ne2 Keeps the f-pawn free.
Bd7 Breaks the pin.
O-O White castles.
Be7 Develops.
d4 Opens the centre.
O-O Black castles.
c4 White has space and good bishops.`],r:['Rare: 1...c5',1,`c5 Black controls d4.
Bb2 On the long diagonal.
Nc6 Prepares ...e5.
e3 Flexible.
e5 Builds a wall.
Bb5 Leans on it.
d6 Supports e5.
Ne2 Develops without blocking the f-pawn.
Nf6 Develops.
O-O White will chip away with f4 or d4.`],q:['Which black pawn does Bb2 attack after 1...e5?|e5|g7 only|d5','Why does White play Bb5?|To pressure the knight that guards e5|To trade queens|To stop ...a5','Against 1...d5, what is White\'s usual centre pawn break later?|e4|g4|h4','In the line with ...d5 and ...e5, what does f4 do?|Adds a third attacker on e5|Traps the queen|Prepares castling long']},
'semi-slav':{t:['Trap: the open e-file',10,`Qc2 The Anti-Meran.
Bd6 Develops.
e4 Too early: the king is still in the centre.
dxe4 Opens the file.
Nxe4 White recaptures.
Nxe4 Trade.
Qxe4 The queen stands on the e-file.
e5 The point. Black opens it.
dxe5 White takes.
O-O Calmly castles; the bishop cannot be taken.
exd6 White takes it anyway.
Re8 Pins the queen to the king.
Qxe8+ White has to give her up for a rook.
Qxe8+ Black takes with check.
Be3 White has rook, bishop and a far pawn for the queen. It is about level, but Black's queen makes the threats.`],d:['Botvinnik Variation',8,`Bg5 Pins the knight.
dxc4 Takes the pawn.
e4 White takes the centre.
b5 Holds c4.
e5 Attacks the pinned knight.
h6 Asks the bishop.
Bh4 Keeps the pin.
g5 Breaks it.
Nxg5 White gives a knight.
hxg5 Black takes.
Bxg5 The pin is back.
Nbd7 Protects f6.
exf6 White takes the knight.
Bb7 Develops.
g3 The bishop goes to g2.
c5 Opens the long diagonal.
d5 White pushes past.
Qb6 Prepares to castle.
Bg2 Develops.
O-O-O One of the sharpest positions in chess.`],r:['Rare: Marshall Gambit',4,`Nc3 White delays Nf3.
e6 The triangle.
e4 The Marshall Gambit.
dxe4 Black takes.
Nxe4 White recaptures.
Bb4+ The testing check.
Bd2 White gives a pawn.
Qxd4 Black accepts.
Bxb4 White takes the bishop.
Qxe4+ Black takes the knight with check.
Be2 Blocks.
Na6 Hits the b4 bishop. Black has an extra pawn, White has dark squares.`],q:['Which pawns make the Semi-Slav triangle?|c6, d5 and e6|a6, b5 and c5|d6, e5 and f6','When does Black like to take on c4?|After White has moved the f1 bishop|On move two|Only in the endgame','In the Meran, what frees the b7 bishop?|...c5|...h5|...f6','In the Botvinnik Variation, what does White give up on g5?|A knight, for a strong pin|A rook|The queen']},
'tarrasch-defence':{t:['Trap: the knight on a4',8,`dxc5 White grabs a pawn.
d4 The Tarrasch Gambit: gain time on the knight.
Na4 To the edge.
b5 Hits it at once.
cxb6 White takes in passing.
axb6 Opens the a-file against the knight. Black has lively play for a pawn.`],d:['9.Bg5 c4',17,`c4 Closes the queenside and gains space.
Ne5 Takes the outpost.
Be6 Protects d5.
Nxc6 White trades.
bxc6 Supports d5.
b3 Chips at the chain.
Qa5 Hits c3. The game is sharp and balanced.`],r:['Rare: Hennig-Schara Gambit',7,`cxd4 A real gambit.
Qxd4 White takes.
Nc6 Gains time.
Qd1 Steps back.
exd5 Recaptures and offers the pawn.
Qxd5 White takes.
Bd7 Avoids the queen trade.
Nf3 Develops.
Nf6 Gains time again.
Qd1 Home once more.
Bc5 Black has quick development for a pawn.`],q:['What weakness does Black accept in the Tarrasch?|An isolated d-pawn|Doubled f-pawns|A backward b-pawn','What does Black get for it?|Active pieces and open lines|An extra pawn|A closed position','Which file does Black\'s rook often use?|The e-file|The h-file|The g-file','In the Hennig-Schara Gambit, what does Black offer?|A pawn for quick development|A knight for an attack|The exchange']},
'budapest-gambit':{t:['Trap: Kieninger',12,`a3 White asks the bishop.
Ngxe5 Black ignores it.
axb4 White takes the bishop.
Nd3# Smothered mate! The e2 pawn is pinned by the queen on e7.`],d:['Rubinstein, 6.Nc3',10,`Nc3 White accepts doubled pawns to keep the pawn.
Bxc3+ Black obliges.
bxc3 White recaptures.
Qe7 Attacks e5.
Qd5 White hangs on.
f6 Offers it for open lines.
exf6 White takes.
Nxf6 Hits the queen.
Qd3 Steps back.
d6 Black has development and targets on c3 and c4 for the pawn.`],r:['Rare: Fajarowicz',5,`Ne4 Into the centre instead.
a3 The strongest reply: no check on b4.
d6 Opens lines at once.
Qc2 Hits the knight.
Nc5 It steps back with an eye on b3 and d3.
exd6 White takes.
Bxd6 Black has quick development, but White keeps an extra pawn and stands better. It is a surprise weapon only.`],q:['What does Black offer in the Budapest?|The e-pawn on move two|The f-pawn on move one|A knight on f7','Where does the knight go after dxe5?|g4|h5|g8','Why is Nd3 mate in the Kieninger trap?|The e2 pawn is pinned to the king|The queen is on d1|White has castled','In the Rubinstein line, what does Black get for the pawn?|Development and weak white c-pawns|A mating attack at once|The bishop pair']},
'bogo-indian':{t:['Trap: opening the a-file',7,`a5 Supports the bishop.
Bxb4 White takes, which helps Black.
axb4 The a8 rook is suddenly active and a2 is a target.
e3 Solid.
O-O Black castles.
Bd3 Develops.
b6 Prepares ...Ba6 or ...Bb7 with an easy game.`],d:['4...a5 5.g3',7,`a5 Supports the bishop and gains space.
g3 The best plan.
d5 Takes the centre.
Bg2 Develops.
dxc4 Takes.
Qc2 Goes after it.
Nc6 Hits d4.
Qxc4 White wins it back.
Qd5 Offers a trade.
Qd3 White declines. Black is active and close to equal.`],r:['Rare: 4...c5',7,`c5 Hits the centre at once.
Bxb4 White takes.
cxb4 The b4 pawn takes c3 from the knight.
g3 The usual plan.
b6 Opposes it.
Bg2 Develops.
Bb7 On the long diagonal.
O-O White castles.
O-O Black castles with an unusual but sound position.`],q:['What is the Bogo-Indian move?|3...Bb4+|3...b6|3...d5','After trading dark-squared bishops, where do Black\'s pawns go?|To dark squares, with ...d6 and ...e5|To light squares, with ...f5|They stay at home','What does 4...Qe7 do?|Protects the bishop and prepares ...e5|Attacks a3|Threatens mate','Why does ...a5 make Bxb4 less attractive?|...axb4 opens the a-file for Black|It wins the queen|It stops castling']},
'modern-defence':{t:['Trap: dodge the f7 shot',4,`Nf3 Develops.
d6 Controls e5.
Bc4 Sets the trap: 4...Nd7? 5.Bxf7+! Kxf7 6.Ng5+ and Ne6 catches the queen.
Nf6 The right reply. It hits e4 and keeps the king safe.
Qe2 Protects e4.
O-O Black castles and the danger is over.`],d:['Gurgenidze System',5,`c6 Prepares ...d5.
f4 White takes space.
d5 Blocks the centre.
e5 White closes it.
h5 Stops g4 for good.
Nf3 Develops.
Nh6 Heads for f5.
Be3 Supports d4.
Bg4 Pins the knight. Black will trade it and play on the light squares.`],r:['Rare: Averbakh, 3.c4',4,`c4 White builds the widest centre.
d6 Controls e5.
Nc3 Develops.
Nc6 Hits d4.
Be3 Protects it.
e5 Fixes the centre.
d5 White closes it.
Nce7 Heads for f5 and g6. ...f5 is the break.`],q:['What are Black\'s first two moves in the Modern?|...g6 and ...Bg7|...e6 and ...d5|...b6 and ...Ba6','What is the Tiger plan?|...a6 and ...b5|...h5 and ...h4|...f5 and ...g5','With White\'s bishop on c4 and knight on f3, which early move is risky?|...Nd7|...Nf6|...e6','What does ...h5 do in the Gurgenidze?|Stops White\'s g4|Starts a mating attack|Prepares ...Rh6']},
'accelerated-dragon':{t:['Trap: the ...Qb6 punch',14,`f3 The normal Dragon move, but here it fails.
Qb6 Hits b2 and lines up on d4.
Bb3 Protects b2, but not e4.
Nxe4 The shot. The knight on d4 is pinned down.
Nd5 White looks for tricks.
Qa5+ Steps away with check.
c3 Blocks.
Nc5 White must now play exactly just to stay level.`],d:['7.Bc4 Qa5',13,`Qa5 Stops f3 and long castling plans.
O-O White castles short.
O-O Black castles.
Bb3 Avoids tactics.
d6 Opens the c8 bishop.
h3 Stops ...Ng4 and ...Bg4.
Bd7 Develops.
f4 White gains space.
Nxd4 Trades.
Bxd4 White recaptures.
Bc6 Hits e4. Black is well placed.`],r:['Rare: 5.Nxc6',8,`Nxc6 Trades at once.
bxc6 Recaptures towards the centre.
Qd4 Hits the rook on h8.
Nf6 Blocks the diagonal.
e5 Hits the knight.
Nd5 It centralises.
e6 A sharp pawn thrust with Qxh8 in mind.
f6 Closes the diagonal.
exd7+ White takes.
Bxd7 Black has a big lead in development.`],q:['What does Black delay to gain a move?|...d6|...cxd4|...g6','Which push does Black hope to make in one go?|...d5|...h5|...e5','What is the Maroczy Bind?|White pawns on c4 and e4 holding d5|A pin on the c6 knight|Doubled pawns on c3','After 7.Bc4 O-O 8.f3?, what is Black\'s shot?|8...Qb6|8...h5|8...a5']}
};
export const SHOW3 = {ponziani:5,'danish-gambit':5,'colle-system':7,'jobava-london':5,'birds-opening':1,'nimzo-larsen':3,'semi-slav':8,'tarrasch-defence':6,'budapest-gambit':4,'bogo-indian':6,'modern-defence':4,'accelerated-dragon':8};
