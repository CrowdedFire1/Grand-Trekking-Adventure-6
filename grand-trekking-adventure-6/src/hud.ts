import { Actor, Color, Rectangle, GraphicsGroup, ScreenElement, Text, Vector, FontUnit, Font, TextAlign } from "excalibur";
import { BarGraphic } from "./customGraphic";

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

  takeDamage(damageAmount: number) {
    this.currentPercentage -= damageAmount;

    let percent = this.currentPercentage / this.maxPercentage;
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

  takeDamage(damageAmount: number) {
    this.currentPercentage -= damageAmount;

    let percent = this.currentPercentage / this.maxPercentage;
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

    this.graphics.add(
      new Rectangle({
        width: dims.x,
        height: dims.y,
        color: Color.Orange,
      })
    );
  }
}