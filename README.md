# Chess coach

**Play it here: https://jackkk58.github.io/chess-coach/**

Play Stockfish with a coach that explains your mistakes, learn 42 openings and solve 199 tactics puzzles. It runs entirely in the browser: no build step, no server, no account. Progress is saved in the visitor's own browser.

## Put it online with GitHub Pages

1. Create a new **public** repository on GitHub.
2. Choose **Add file > Upload files**, drag in everything from this folder (including the `engine` and `fonts` folders) and commit.
3. Open **Settings > Pages**. Under **Build and deployment**, pick **Deploy from a branch**, then the `main` branch and `/ (root)`, and save.
4. After a minute or two the site address appears on that same page.

The site asks search engines not to list it. To allow that, delete the `robots` line near the top of `index.html`.

To try it on your own computer, run `python3 -m http.server` in this folder and open http://localhost:8000. Opening `index.html` by double-clicking will not work.

## Credits and licences

This site as a whole is shared under the GNU GPL version 3 (see `LICENSE`), because it includes:

- [Stockfish.js](https://github.com/nmrugg/stockfish.js), GPLv3. Source code is at that address.
- Chess pieces by Colin M.L. Burnett, via [chessground](https://github.com/lichess-org/chessground), GPLv3.
- [chess.js](https://github.com/jhlywa/chess.js), BSD 2-Clause (see `chess.js-LICENSE.txt`).
- Alegreya Sans, SIL Open Font License (see `fonts/LICENSE.txt`).
