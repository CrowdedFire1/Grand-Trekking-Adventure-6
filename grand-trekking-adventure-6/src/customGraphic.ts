import { Color, Graphic } from "excalibur";

export class BarGraphic extends Graphic {
  backgroundColor: ex.Color = Color.Black;
  borderColor: ex.Color = Color.White;
  safeColor: ex.Color = Color.Green;
  warningColor: ex.Color = Color.Yellow;
  criticalColor: ex.Color = Color.Red;
  borderSize: number = 2;

  drawScale = 10;  // This will help us inject extra pixels into the offline canvas to draw mo' pretty
  cnv: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D | null;

  // dirty flag to trigger a redraw so we don't redraw every frame
  dirtyFlag: boolean = true;
  percent: number = 1.0;
  newpercent: number = 1.0;
  changeRate: number = 0.01;

  constructor(safe: ex.Color, warning: ex.Color, critical: ex.Color, width: number, height: number) {
    super({
      width: width,
      height: height
    });
    this.safeColor = safe;
    this.warningColor = warning;
    this.criticalColor = critical;

    //setup offscreen Canvas
    this.cnv = document.createElement("canvas");
    this.cnv.width = this.width * this.drawScale;
    this.cnv.height = this.height * this.drawScale;
    this.ctx = this.cnv.getContext("2d");
  }

  updatePercent(percentfill: number) {
    this.newpercent = percentfill;
    if (this.newpercent === this.percent) return;
    this.dirtyFlag = true;
  }

  clone(): BarGraphic {
    return new BarGraphic(this.safeColor, this.warningColor, this.criticalColor, this.width, this.height);
  }

  protected _drawImage(ex: ex.ExcaliburGraphicsContext, x: number, y: number): void {
    if (this.dirtyFlag && this.ctx) {
      const ctx = this.ctx;
      const s = this.drawScale;

      // === Interpolation (smoothing transition) ===
      if (this.newpercent != this.percent) {
        if (this.newpercent > this.percent) {
          this.percent += this.changeRate;
        } else {
          this.percent -= this.changeRate;
        }
        // when close, set equal and clear dirty flag
        if (Math.abs(this.newpercent - this.percent) < this.changeRate) {
          this.percent = this.newpercent;
          this.dirtyFlag = false;
        }
      }

      // === Clear canvas and scale ===
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, this.cnv.width, this.cnv.height);
      ctx.scale(s, s);

      // === Background ===
      ctx.fillStyle = this.backgroundColor.toString();
      ctx.fillRect(0, 0, this.width, this.height);

      // === Health fill ===
      const border = this.borderSize;
      const inset = border / 2; // or border if you prefer full padding
      const fillWidth = (this.width - border) * this.percent;
      const fillHeight = this.height - border; // stay inside border

      // === Changing colors ===
      if (this.percent > 0.5) {
        ctx.fillStyle = this.safeColor.toString();
      } else if (this.percent < 0.25) {
        ctx.fillStyle = this.criticalColor.toString();
      } else {
        ctx.fillStyle = this.warningColor.toString();
      }

      ctx.fillRect(
        inset, // x
        inset, // y
        fillWidth, // width
        fillHeight // height
      );

      // === Border ===
      ctx.lineWidth = this.borderSize;
      ctx.strokeStyle = this.borderColor.toString();
      ctx.strokeRect(0, 0, this.width, this.height);
    }

    // === Draw canvas === (forcing canvas to update)
    this.cnv.setAttribute("forceUpload", "true");
    ex.save();
    ex.scale(1 / this.drawScale, 1 / this.drawScale);
    ex.drawImage(this.cnv, x * this.drawScale, y * this.drawScale);
    ex.restore();
  }

}