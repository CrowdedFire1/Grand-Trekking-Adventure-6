import { Sound, Actor, DefaultLoader, Engine, ExcaliburGraphicsContext, ImageSource, Scene, SceneActivationContext, Vector } from "excalibur";
import { Player } from "./player";
import { BottomBar, Hud, OptionArea, PhoneBattery, SanityMeter, TitleSignArea, signImage } from "./hud";
import { findKeyPressed, findNextEvent, SubEvent, Event, isSubEvent, lookUpEvent, getInitialSubEvent } from "./events";

import { Color, Font, FontUnit, Label } from "excalibur";

import choiceSound from "./sounds/ding.mp3";

const width = 1920;  //engine.screen.contentArea.width;
const height = 1080; //engine.screen.contentArea.height;
const topHeight = height * 0.75; //810
const bottomHeight = height * 0.25; //270


export class MyLevel extends Scene {
    private background!: ex.Actor;
    private currentBackground: SubEvent | null = null;
    private currentEvent: Event | null = null;
    private eventId = 0;
    private currentBatteryChanges: number = 0;
    private currentSanityChanges: number = 0;

    private choiceSound: Sound | null = null;
 
    override onInitialize(engine: Engine): void {
        

        this.currentEvent = lookUpEvent(this.eventId);
        this.currentBackground = getInitialSubEvent(this.eventId);
        this.updateBackground();
        this.choiceSound = new Sound(this.currentBackground?.sounds[0] ?? choiceSound);
        this.choiceSound.load();
      
        const centreX = width / 2;
        const centreY = height / 2;

        const margin = 10;


        const signWidth = 720;
        const signHeight = 200;
        const titleSignArea = new TitleSignArea( new Vector(width/2 - signWidth/2, 0), new Vector(signWidth, signHeight), this.currentEvent?.title ?? 'Forest');

        const hud = new Hud(
            new Vector(0, 0),
            new Vector(width, height)
        );

        hud.addChild(titleSignArea);
        const batterymeter = new PhoneBattery(
                new Vector(width - margin - 40, centreY - 250),
                new Vector(20, 500)
            );
        hud.addChild(
            batterymeter
        );
        const sanitymeter = new SanityMeter(
                new Vector(width - margin - 10, centreY - 250),
                new Vector(20, 500)
            );
        hud.addChild(sanitymeter);

        //bottom bar
        const bottombar = new BottomBar(
                new Vector(0, height - height/4),
                new Vector(width, height/4)
            )
        const optionArea = new OptionArea(
            new Vector(0, 100),
            new Vector(width, height/4)
        );
        const bottomtext = new OptionArea(
            new Vector(0, 0),
            new Vector(width, height/4)
        );
        bottombar.addChild(optionArea);
        bottombar.addChild(bottomtext);
        hud.addChild(bottombar);
        (bottombar.children[0] as OptionArea).updateText(this.currentBackground?.choices.map((choice, index) => `${index + 1}. ` + choice.text).join('\n'));
        (bottombar.children[1] as OptionArea).updateText(this.currentBackground?.description);
        // hud.addChild(
        //     new BottomBar(
        //         new Vector(0, height - height/4),
        //         new Vector(width, height/4)
        //     )
        // );


        // // sidebar
        // hud.addChild(
        //     new BottomBar(
        //         new Vector(width/4 * 3, height - height/4),
        //         new Vector(width/4, height)
        //     )
        // );

        this.add(hud);

        // descision image area
        this.background = new Actor({
            x: width / 2,
            y: topHeight / 2,
            z: -1,
            width,
            height: topHeight
        });
        this.add(this.background);

        const applyStatusChanges = () => {
            console.log('takefamage ')
            console.log(this.currentBatteryChanges, this.currentSanityChanges);
            batterymeter.changePercentage(this.currentBatteryChanges);
            sanitymeter.changePercentage(this.currentSanityChanges);
            this.currentBatteryChanges = 0;
            this.currentSanityChanges = 0;
        }

        engine.input.keyboard.on('press', (evt) => {
            const choiceIndex = findKeyPressed(evt.key);

            if (choiceIndex === undefined || !this.currentBackground) {
                return;
            }
            const choice = this.currentBackground.choices[choiceIndex];

            if (!choice) {
                console.warn(`No choice at index ${choiceIndex}`);
                return;
            }
            this.currentBatteryChanges += choice.batteryChange;
            this.currentSanityChanges += choice.sanityChange;

            const nextSubEvent = findNextEvent(
                this.eventId,
                this.currentBackground.id,
                choiceIndex
            );

            if (nextSubEvent === null) {
                console.log('No valid event for this choice');
                return;
            }

            if (nextSubEvent === undefined) {
                console.log('made it to next event')
                applyStatusChanges();
                this.eventId = 1;
                this.currentEvent = lookUpEvent(this.eventId);
                this.currentBackground = getInitialSubEvent(this.eventId);
                optionArea.updateText(this.currentBackground?.choices.map((choice, index) => `${index + 1}. ` + choice.text).join('\n'));
                titleSignArea.updateText(this.currentEvent?.title ?? 'Forest');
                this.updateBackground();
                return;
            }

            if (this.choiceSound) {
                this.choiceSound.play();
            }
            this.currentBackground = nextSubEvent;
            console.log('voop')
            console.log(this.currentBackground.choices.map((choice, index) => `${index + 1}. ` + choice.text).join('\n'));
            (bottombar.children[0] as OptionArea).updateText(this.currentBackground.choices.map(choice => choice.text).join('\n'));

            this.updateBackground();
        });
    }

    private async updateBackground(): Promise<void> {
    if (!this.currentBackground) return;

    const image = new ImageSource(this.currentBackground.image);

    await image.load();

    const sprite = image.toSprite();

    // Scale image to fit entirely inside the area
    const scale = Math.min(
            width / sprite.width,
            topHeight / sprite.height
    );
        sprite.scale = new Vector(scale, scale);

    this.background.graphics.use(sprite);
}

    override onPreLoad(loader: DefaultLoader): void {
        if (this.choiceSound) {
            loader.addResource(this.choiceSound);
        }
        loader.addResource(signImage);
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