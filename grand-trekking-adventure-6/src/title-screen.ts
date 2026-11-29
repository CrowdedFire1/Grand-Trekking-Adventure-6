import { Actor, Engine, Scene, vec } from "excalibur";

export class TitleScreen extends Scene {
  override onInitialize(engine: Engine): void {
    const title = new Actor({
      pos: vec(engine.drawWidth / 2, engine.drawHeight / 2),
      // Add graphics and input handling for your title screen here.
    });

    this.add(title);

    // When the player chooses Start:
    // engine.goToScene("start");
  }
}
