import { ImageSource, Loader } from "excalibur";
import swordPath from './images/sword.png'; // Webpack asset/resource loader will find the image path

// It is convenient to put your resources in one place
export const Resources = {
  Sword: new ImageSource(swordPath),
  Player: new ImageSource('./images/player.png'),
} as const;

// We build a loader and add all of our resources to the boot loader
// You can build your own loader by extending DefaultLoader
export const loader = new Loader();
for (const res of Object.values(Resources)) {
  loader.addResource(res);
}
