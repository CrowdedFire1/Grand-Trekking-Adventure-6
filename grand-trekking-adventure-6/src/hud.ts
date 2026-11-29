import { Actor, Color, Rectangle, GraphicsGroup, ScreenElement, Text, Vector, FontUnit, Font, TextAlign, Sprite, ImageSource } from "excalibur";
import { BarGraphic } from "./customGraphic";
import signpost from "./images/signpost.png";
import wood from "./images/wood.jpg";

export const signImage = new ImageSource(signpost);
export const woodImage = new ImageSource(wood);

export class PhoneBattery extends ScreenElement {
  currentPercentage: number;
  maxPercentage: number;

  constructor(pos: Vector, dims: Vector) {
    super({
      pos,
      width: dims.x,
      height: dims.y,
    });
    this.currentPercentage = 100;
    this.maxPercentage = 100;
    this.graphics.use(new BarGraphic(Color.Green, Color.Yellow, Color.Red, dims.x, dims.y));
  }

  changePercentage(amount: number) {
    this.currentPercentage = Math.max(
        0,
        Math.min(100, this.currentPercentage + amount)
    );

    const percent = this.currentPercentage / 100;

    (this.graphics.current as BarGraphic).updatePercent(percent);
}
}

export class SanityMeter extends ScreenElement {
  currentPercentage: number;
  maxPercentage: number;

  constructor(pos: Vector, dims: Vector) {
    super({
      pos,
      width: dims.x,
      height: dims.y,
    });
    this.currentPercentage = 100;
    this.maxPercentage = 100;
    this.graphics.use(new BarGraphic(Color.Blue, Color.ExcaliburBlue, Color.Black, dims.x, dims.y));
  }

  changePercentage(amount: number) {
    this.currentPercentage = Math.max(
        0,
        Math.min(100, this.currentPercentage + amount)
    );

    const percent = this.currentPercentage / 100;

    (this.graphics.current as BarGraphic).updatePercent(percent);
}
}

export class Hud extends ScreenElement {
  constructor(pos: Vector, dims: Vector) {
    super({
      pos,
      width: dims.x,
      height: dims.y,
      anchor: Vector.Zero,
    });

    this.graphics.add(
      new Rectangle({
          width: dims.x,
          height: dims.y,
          color: Color.Transparent,
          strokeColor: Color.Black,
          lineWidth: 5
      })
    );
  }
}

export class TitleSignArea extends ScreenElement {
  value: string;
  private textGraphic: Text;

  constructor(pos: Vector, dims: Vector, value: string = '') {
    super({
      pos,
      width: dims.x,
      height: dims.y,
    });

    this.value = value;

  

    const signSprite = new Sprite({
      image: signImage,
      destSize: {width: dims.x, height: dims.y },
    });

    this.textGraphic = new Text({
      text: value,
      color: Color.Black,
      font: new Font({
        size: 32,
        unit: FontUnit.Px,
        textAlign: TextAlign.Center,
      }),
      maxWidth: dims.x * 0.7,
    });

    this.graphics.use(
      new GraphicsGroup({
        members: [
          {graphic : signSprite,
            offset: new Vector(0,0),
          },
          {
            graphic: this.textGraphic,
            offset: new Vector(360,100),
          },

        ],
      })
    );
  }

  updateText(newText: string | undefined) {
    if (newText === undefined) {
      return;
    }
    this.value = newText;
    this.textGraphic.text = newText;
  }
}

export class OptionArea extends ScreenElement {
  value: string;
  private textGraphic: Text;
  constructor(pos: Vector, dims: Vector, value: string = '') {
    super({
      pos,
      width: dims.x,
      height: dims.y,
    });

    this.value = value;

 const outline = new Rectangle({
      width: dims.x,
      height: dims.y,
      color: Color.Transparent,
      strokeColor: Color.Black,
      lineWidth: 5,
    });

    this.textGraphic = new Text({
      text: value,
      color: Color.Black,
      font: new Font({
        size: 48,
        unit: FontUnit.Px,
        textAlign: TextAlign.Left,
      }),
      maxWidth: dims.x - 20 * 2,
    });

    

    // GraphicsGroup draws members in order: outline first, then text.
    this.graphics.use(
      new GraphicsGroup({
        members: [outline, this.textGraphic],
      })
    );
  }

  updateText(newText: string | undefined) {
    if (newText === undefined) {
      return;
    }
    this.value = newText;
    this.textGraphic.text = newText;
  }
}

export class BottomBar extends ScreenElement {
  constructor(pos: Vector, dims: Vector) {
    super({
      pos,
      width: dims.x,
      height: dims.y,
    });

    woodImage.load().then(() => {
      const sprite = woodImage.toSprite({
        destSize: {
          width: dims.x,
          height: dims.y
        }
      });

      this.graphics.use(sprite);
    }).catch(error => {
      console.error('Failed to load wood texture:', error);
    });
  }
}