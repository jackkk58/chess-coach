# Chess coach

**Play it here: https://jackkk58.github.io/chess-coach/**

Play Stockfish with a coach that explains your mistakes, learn 78 openings and solve 369 puzzles with a rating, XP, levels and a daily puzzle, on a flat board or a 3D one. Two people can also play each other on one device. It runs entirely in the browser: no build step, no server, no account. Progress is saved in the visitor's own browser.

## Put it online with GitHub Pages

1. Create a new **public** repository on GitHub.
2. Choose **Add file > Upload files**, drag in everything from this folder (including the `engine` folder) and commit.
3. Open **Settings > Pages**. Under **Build and deployment**, pick **GitHub Actions**. The workflow in `.github/workflows/pages.yml` publishes the site whenever `main` changes.
4. After a minute or two the site address appears on that same page.

To try it on your own computer, run `python3 -m http.server` in this folder and open http://localhost:8000. Opening `index.html` by double-clicking will not work.

## Credits and licences

This site as a whole is shared under the GNU GPL version 3 (see `LICENSE`), because it includes:

- [Stockfish.js](https://github.com/nmrugg/stockfish.js), GPLv3. Source code is at that address.
- Chess pieces by Colin M.L. Burnett, via [chessground](https://github.com/lichess-org/chessground), GPLv3.
- [Three.js](https://github.com/mrdoob/three.js), MIT, trimmed to what the 3D board needs (see `three-LICENSE.txt`).
- [chess.js](https://github.com/jhlywa/chess.js), BSD 2-Clause (see `chess.js-LICENSE.txt`).
- Inter, SIL Open Font License (see `inter-LICENSE.txt`).
- 170 puzzles and their ratings from the [Lichess puzzle database](https://database.lichess.org/#puzzles), CC0.
