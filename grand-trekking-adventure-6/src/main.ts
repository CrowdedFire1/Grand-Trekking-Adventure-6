import { Color, DisplayMode, Engine, FadeInOut, Vector } from "excalibur";
import { loader } from "./resources";
import { MyLevel } from "./level";
import { TitleScreen } from "./title-screen";
import { prerollScreen } from "./preroll-text-splash";
import { Hud, PhoneBattery, SanityMeter } from "./hud";


// @ts-ignore CSS is loaded by the bundler, not TypeScript.
import "./style.css";
// Goal is to keep main.ts small and just enough to configure the engine

const game = new Engine({
  width: 1920, // Logical width and height in game pixels
  height: 1080,
  displayMode: DisplayMode.FitScreen, // Display mode tells excalibur how to fill the window
  backgroundColor: Color.Black,
  pixelArt: true, // pixelArt will turn on the correct settings to render pixel art without jaggies or shimmering artifacts
  scenes: {
    titlescreen: TitleScreen,
    start: MyLevel,
    prerollSplash: prerollScreen,
  },
});


game.start('titlescreen', { // name of the start scene 'start'
  loader, // Optional loader (but needed for loading images/sounds)
  inTransition: new FadeInOut({ // Optional in transition
    duration: 1000,
    direction: 'in',
  })
}).then(() => {

});