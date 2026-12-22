# Rock Paper Scissors

A simple one-player browser game for iLearning Task #4.

- The game starts with Rock, Paper and Scissors.
- In Settings you can add, remove, rename and reorder (drag and drop) moves. The number of moves must be odd and at least 3.
- Each move beats the moves above it in the list (half of the other moves) and loses to the moves below it. The list wraps around, so the last move beats the first one.
- Before you choose, the computer picks its move and shows the HMAC-SHA256 of it. After your move it shows its move and the key, so you can check that the move was not changed.

## Run locally

```
npm install
npm run dev
```

Built with React, Vite and Bootstrap.
