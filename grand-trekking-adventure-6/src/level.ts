import { DefaultLoader, Engine, ExcaliburGraphicsContext, Scene, SceneActivationContext, Vector } from "excalibur";
import { Player } from "./player";
import { BottomBar, Hud, PhoneBattery, SanityMeter } from "./hud";

export class MyLevel extends Scene {
    override onInitialize(engine: Engine): void {
        const width = engine.screen.contentArea.width;
        const height = engine.screen.contentArea.height;

        const centreX = width / 2;
        const centreY = height / 2;

        const margin = 10;

        const hud = new Hud(
            new Vector(0, 0),
            new Vector(width, height)
        );

        hud.addChild(
            new PhoneBattery(
                new Vector(width - margin - 40, centreY - 250),
                new Vector(20, 500)
            )
        );

        hud.addChild(
            new SanityMeter(
                new Vector(width - margin - 10, centreY - 250),
                new Vector(20, 500)
            )
        );

        hud.addChild(
            new BottomBar(
                new Vector(0, height - height/4),
                new Vector(width, height/4)
            )
        );

        this.add(hud);
    }

    override onPreLoad(loader: DefaultLoader): void {
        // Add any scene specific resources to load
    }

    override onActivate(context: SceneActivationContext<unknown>): void {
        // Called when Excalibur transitions to this scene
        // Only 1 scene is active at a time
    }

    override onDeactivate(context: SceneActivationContext): void {
        // Called when Excalibur transitions away from this scene
        // Only 1 scene is active at a time
    }

    override onPreUpdate(engine: Engine, elapsedMs: number): void {
        // Called before anything updates in the scene
    }

    override onPostUpdate(engine: Engine, elapsedMs: number): void {
        // Called after everything updates in the scene
    }

    override onPreDraw(ctx: ExcaliburGraphicsContext, elapsedMs: number): void {
        // Called before Excalibur draws to the screen
    }

    override onPostDraw(ctx: ExcaliburGraphicsContext, elapsedMs: number): void {
        // Called after Excalibur draws to the screen
    }
}