# 🐔 Chicken Game - Step-by-Step Tutorial

This directory contains a complete step-by-step breakdown of the Chicken Platformer game, designed for teaching students incrementally.

## 📂 Structure

Each step is in its own folder with complete, working code:

- **step-01-basic-html/** - Basic HTML structure
- **step-02-styled-container/** - CSS styling and game container
- **step-03-add-player/** - Player character and game loop
- **step-04-gravity/** - Gravity physics implementation
- **step-05-platforms/** - Platforms and collision detection
- **step-06-jumping/** - Keyboard input and jumping
- **step-07-movement/** - Horizontal movement (left/right)
- **step-08-camera/** - Scrolling camera system
- **step-09-enemy/** - Patrolling enemy
- **step-10-collision/** - Enemy collision and lives system
- **step-11-victory-flag/** - Victory condition and flag
- **step-12-complete/** - Complete polished game

## 🚀 Getting Started

### Option 1: Use the Navigation Page (Recommended)
Simply open `index.html` in this directory with your browser. It provides:
- Visual overview of all steps
- Easy navigation between steps
- Descriptions of what each step teaches
- Learning tips and game controls

### Option 2: Navigate Directly
Open any step's `index.html` file directly in your browser:
```
tutorial-steps/step-01-basic-html/index.html
tutorial-steps/step-02-styled-container/index.html
... and so on
```

## 👨‍🎓 Teaching Approach

### For Instructors/Mentors:
1. **Start with Step 1** - Show the basic HTML structure
2. **Demonstrate each step** - Open the step, show the working code, explain the new concepts
3. **Code along** - Have students type the code themselves (don't just copy-paste!)
4. **Test frequently** - Students should test after each step to see it work
5. **Encourage experimentation** - Change values, break things, learn from errors

### For Students:
1. **Work sequentially** - Don't skip steps!
2. **Understand, don't memorize** - Focus on understanding what each line does
3. **Test your work** - Make sure each step works before moving on
4. **Experiment** - Try changing numbers and see what happens
5. **Debug** - Use browser Developer Tools (F12) when things don't work

## 📝 What Each Step Teaches

| Step | Concept | New Skills |
|------|---------|------------|
| 1 | HTML Structure | DOM elements, structure |
| 2 | CSS Styling | Gradients, layout, buttons |
| 3 | Player & Game Loop | JavaScript variables, requestAnimationFrame |
| 4 | Gravity | Physics simulation, velocity |
| 5 | Platforms | Arrays, collision detection, DOM manipulation |
| 6 | Jumping | Event listeners, keyboard input |
| 7 | Movement | Continuous input handling |
| 8 | Camera | Viewport scrolling, coordinate systems |
| 9 | Enemy | AI basics, patrol behavior |
| 10 | Collision & Lives | Game state, health system |
| 11 | Victory | Win conditions, scoring |
| 12 | Complete | Polish, full integration |

## 🎮 Game Controls

- **A** or **←** Arrow: Move Left
- **D** or **→** Arrow: Move Right
- **W** or **Space**: Jump

## 💡 Key Features of This Tutorial

### ✅ Progressive Learning
Each step builds on the previous one without breaking existing functionality.

### ✅ Always Functional
Students can test and play the game at every step - no "broken" intermediate states.

### ✅ Clear Comments
Code is well-commented to explain what's happening.

### ✅ Incremental Complexity
Concepts are introduced gradually, from simple to complex.

## 🔧 Customization Ideas

After completing all steps, encourage students to:
- Change platform positions and sizes
- Add more enemies with different behaviors
- Modify player speed and jump height
- Add power-ups or collectibles
- Create their own levels
- Add background images
- Implement sound effects
- Create new game mechanics

## 🐛 Troubleshooting

### Game won't start
- Check browser console (F12) for errors
- Make sure all files (HTML, CSS, JS) are in the same folder

### Player falls through platforms
- Verify platform Y coordinates
- Check collision detection logic

### Controls don't work
- Ensure keyboard event listeners are added
- Check that keys object is defined

### Camera doesn't follow
- Verify updateCamera() is called
- Check cameraX calculations

## 📚 Additional Resources

### Concepts to Research:
- **requestAnimationFrame** - Smooth animations in JavaScript
- **Collision Detection** - Bounding box method
- **Game Loop** - The heart of game programming
- **Event Listeners** - Handling user input
- **Canvas API** - Alternative to DOM-based games (advanced)

## 🎯 Learning Goals

By the end of this tutorial, students will understand:
1. How game loops work
2. Basic physics simulation (gravity, velocity)
3. Collision detection techniques
4. Event-driven programming
5. State management in games
6. DOM manipulation for games
7. Coordinate systems and camera movement

## 🌟 Next Steps

After mastering this tutorial, students can:
1. Build their own platformer from scratch
2. Learn about Canvas-based games for better performance
3. Explore game frameworks like Phaser.js
4. Add multiplayer features
5. Create mobile-responsive controls
6. Learn about sprite animation

---

**Happy Coding! 🚀**

Built with ❤️ for students learning game development
