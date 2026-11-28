import { Actor, Color, Rectangle, ScreenElement, Text, Vector } from "excalibur";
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
  constructor(pos: Vector, dims: Vector, value: string = '') {
    super({
      pos,
      width: dims.x,
      height: dims.y,
    });
    this.value = value;

    this.graphics.use(
      new Text({
        text: '',
        color: Color.Black,
      })
    );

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

  updateText(newText: string | undefined) {
    if (newText === undefined) {
      return;
    }
    this.value = newText;
    (this.graphics.current as Text).text = newText;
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