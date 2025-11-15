# Game with Sprites

A browser-based game built from scratch with sprite movement mechanics, enemy AI, and collision detection.

## Features

- **Player Sprite**: Green square that you control with keyboard
- **Enemy Sprites**: Red squares that move randomly around the canvas
- **Collision Detection**: Catch enemies to increase your score
- **Responsive Canvas**: Game adapts to window size
- **Score Tracking**: Keep track of enemies caught
- **Grid Background**: Visual guide with grid pattern
- **Smooth Animation**: 60 FPS game loop using requestAnimationFrame

## Controls

- **Arrow Keys** or **WASD** to move your player sprite
  - Arrow Up or W: Move Up
  - Arrow Down or S: Move Down
  - Arrow Left or A: Move Left
  - Arrow Right or D: Move Right

## Game Mechanics

1. Your green sprite starts in the center of the canvas
2. Red enemy sprites spawn randomly on the screen
3. Move your sprite to collide with enemies
4. When you catch an enemy, it respawns at a random location
5. Your score increases with each enemy caught
6. Try to catch all enemies!

## Project Structure

```
game-with-sprites/
├── index.html      # Main HTML file with canvas element
├── game.js         # Game logic, sprites, and game loop
├── style.css       # Styling for the game
└── README.md       # This file
```

## Technical Details

### Sprite Class
- Handles drawing and updating sprite positions
- Includes movement methods (moveLeft, moveRight, moveUp, moveDown)
- Implements boundary checking to keep sprites on canvas
- Supports velocity-based movement

### Game Loop
- Uses `requestAnimationFrame` for smooth 60 FPS gameplay
- Handles input processing
- Updates sprite positions
- Performs collision detection
- Renders graphics

### Collision Detection
- AABB (Axis-Aligned Bounding Box) collision detection
- Checks if player sprite overlaps with any enemy sprite
- Removes enemy and spawns new one on collision

## How to Run

1. Open `index.html` in a web browser
2. The game starts automatically
3. Use the controls to play
4. Try to catch all enemies!

## Browser Compatibility

Works on all modern browsers that support:
- HTML5 Canvas API
- ES6 JavaScript classes
- Keyboard events

## Future Enhancements

- Add sound effects
- Power-ups system
- Different difficulty levels
- Particle effects on collision
- High score tracking with localStorage
- Mobile touch controls
- Multiple game modes

## License

Free to use and modify for educational purposes.

Enjoy playing!