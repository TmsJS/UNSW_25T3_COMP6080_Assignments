## Get familiar using ReactJS by building lights on game

A puzzle game built with ReactJS where the goal is to turn off all the lights on a 5x5 board.

### Setup Guide
run `npm create vite@latest` to create the repo

### Demo
https://youtu.be/reC6WGxuXIM

### Game Functionality 

![](sample.png)

1.	The game starts with a randomized 5x5 grid of lights, each either on or off.
2.	Clicking a light toggles its state along with the adjacent lights (above, below, left, and right).
3.	The objective is to turn off all the lights on the board.
4.	Tracks the number of moves made by the player.
5.	Displays a winning message when all lights are turned on.

### Bonus Features
1.	Includes a reset button to generate a new randomized board.
2.	Highlights the winning condition when all lights are on.

### _Note: Some board configurations may be unsolvable._