import { Actor, DefaultLoader, Engine, ExcaliburGraphicsContext, ImageSource, Scene, SceneActivationContext, Vector } from "excalibur";
import { Player } from "./player";
import { BottomBar, Hud, PhoneBattery, SanityMeter } from "./hud";
import { findKeyPressed, findNextEvent, SubEvent } from "./events";

export class MyLevel extends Scene {
    private background!: ex.Actor;
    private currentBackground: SubEvent | null = null;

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

        // sidebar
        hud.addChild(
            new BottomBar(
                new Vector(width/4 * 3, height - height/4),
                new Vector(width/4, height)
            )
        );

        this.add(hud);

        this.background = new Actor({
            x: 0,
            y: 0,
            z: -1,
            width: width/4 * 3,
            height: height/4 * 3
        });

        this.background.graphics.use(
            this.backgrounds[0].toSprite()
        );

        this.add(this.background);

        engine.input.keyboard.on('press', (evt) => {
            if (evt.key === 'Digit1' || evt.key === 'Digit2' || evt.key === 'Digit3' || evt.key === 'Digit4') {

                this.currentBackground = findNextEvent(this.currentBackground?.id ?? {id: '0'}, findKeyPressed(evt.key));
                if (this.currentBackground) {
                    this.background.graphics.use(
                        new ImageSource(this.currentBackground.image).toSprite()
                    );
                }
            }
        });
    }

    private backgrounds = [
        new ImageSource('/assets/background1.png'),
        new ImageSource('/assets/background2.png'),
        new ImageSource('/assets/background3.png')
    ];

    override onPreLoad(loader: DefaultLoader): void {
        this.backgrounds.forEach(image => loader.addResource(image));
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