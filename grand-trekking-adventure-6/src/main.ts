import { Color, DisplayMode, Engine, FadeInOut, Vector } from "excalibur";
import { loader } from "./resources";
import { MyLevel } from "./level";
import { Hud, PhoneBattery, SanityMeter } from "./hud";


import "./style.css";
// Goal is to keep main.ts small and just enough to configure the engine

const game = new Engine({
  width: 1920, // Logical width and height in game pixels
  height: 1080,
  displayMode: DisplayMode.FitScreen, // Display mode tells excalibur how to fill the window
  backgroundColor: Color.Black,
  pixelArt: true, // pixelArt will turn on the correct settings to render pixel art without jaggies or shimmering artifacts
  scenes: {
    start: MyLevel
  },
  // physics: {
  //   solver: SolverStrategy.Realistic,
  //   substep: 5 // Sub step the physics simulation for more robust simulations
  // },
  // fixedUpdateTimestep: 16 // Turn on fixed update timestep when consistent physic simulation is important
});

game.start('start', { // name of the start scene 'start'
  loader, // Optional loader (but needed for loading images/sounds)
  inTransition: new FadeInOut({ // Optional in transition
    duration: 1000,
    direction: 'in',
  })
}).then(() => {

});