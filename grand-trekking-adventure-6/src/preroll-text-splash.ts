import { Color, Font, Label, Actor, DefaultLoader, Engine, FadeInOut, Scene, SceneActivationContext, vec, Vector } from "excalibur";

const width = 1920;  
const height = 1080;  
export class prerollScreen extends Scene {
    private background: ex.Actor;
      


 override onInitialize(engine: Engine): void {
    this.backgroundColor = Color.Black;
    // const title = new Actor({
    //   pos: vec(engine.drawWidth / 2, engine.drawHeight / 2),
     
    // });


    // this.add(title);

    const message = new Label({
      text: "You have been kicked out of the house by your husband...\n Time to go camping while you figure your stuff out! \n Conserve your phone battery, and try not to go insane",
      pos: vec(0, 0),
      color: Color.White,
      font: new Font({ size: 48 })
    });

    this.add(message);
    // const background = new Actor({
    //   pos: vec(width / 2, height / 2),
    //   width,
    //   height,
    //   z: -1
    // });

    // background.graphics.use(sprite);
    // this.add(background);

    // Keep the splash visible for 2 seconds, then fade out and switch scenes.
    setTimeout(() => {
      setTimeout(() => {
      engine.goToScene("start", {
        sourceOut: new FadeInOut({ duration: 800, direction: "out" }),
        destinationIn: new FadeInOut({ duration: 800, direction: "in" })
      });
    }, 5000)});
  }
  override onPreLoad(loader: DefaultLoader): void {
}
}