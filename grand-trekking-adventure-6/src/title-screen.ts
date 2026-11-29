import { Actor, DefaultLoader, Engine, FadeInOut, Scene, SceneActivationContext, vec, Vector } from "excalibur";
import { gta6Splash } from "./title-screen-hud";

const width = 1920;  

const height = 1080;  
export class TitleScreen extends Scene {
    private background: ex.Actor;
      


 override onInitialize(engine: Engine): void {
    // const title = new Actor({
    //   pos: vec(engine.drawWidth / 2, engine.drawHeight / 2),
     
    // });


    // this.add(title);

    const sprite = gta6Splash.toSprite();

    const background = new Actor({
      pos: vec(width / 2, height / 2),
      width,
      height,
      z: -1
    });

    background.graphics.use(sprite);
    this.add(background);

    // Keep the splash visible for 2 seconds, then fade out and switch scenes.
    setTimeout(() => {
      engine.goToScene("prerollSplash", {
        sourceOut: new FadeInOut({
          duration: 800,
          direction: "out"
        })
      });
    }, 2000);
  }
  override onPreLoad(loader: DefaultLoader): void {
    loader.addResource(gta6Splash);
}
}


//     this.background = new Actor({
//         x: width / 2, 
//         y: height / 2,
//         z: -1, 
//         width,
//         height
//     });

//     this.add(this.background);

//   }


//       private async updateBackground(): Promise<void> {
//       const image = gta6Splash;
  
//       await image.load();
  
//       const sprite = image.toSprite();
  
//       // Scale image to fit entirely inside the area
//       const scale = Math.min(
//               width,
//               height,
//       );
//           sprite.scale = new Vector(scale, scale);
  
//       this.background.graphics.use(sprite);
//   }
  

  
//       override onActivate(context: SceneActivationContext<unknown>): void {
//           // Called when Excalibur transitions to this scene
//           // Only 1 scene is active at a time
//       }
//   //button w/ engine.gotoscene
// }
