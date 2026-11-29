
import { Color, Graphic } from "excalibur";

export class BarGraphic extends Graphic {
  backgroundColor: ex.Color = Color.Black;
  borderColor: ex.Color = Color.White;
  safeColor: ex.Color = Color.Green;
  warningColor: ex.Color = Color.Yellow;
  criticalColor: ex.Color = Color.Red;
  borderSize = 2;

  drawScale = 10;
  cnv: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D | null;

  dirtyFlag = true;
  percent = 1.0;
  newpercent = 1.0;
  changeRate = 0.01;

  constructor(
    safe: ex.Color,
    warning: ex.Color,
    critical: ex.Color,
    width: number,
    height: number
  ) {
    super({ width, height });

    this.safeColor = safe;
    this.warningColor = warning;
    this.criticalColor = critical;

    this.cnv = document.createElement("canvas");
    this.cnv.width = this.width * this.drawScale;
    this.cnv.height = this.height * this.drawScale;
    this.ctx = this.cnv.getContext("2d");
  }

  updatePercent(percentfill: number) {
    this.newpercent = Math.max(0, Math.min(1, percentfill));
    this.dirtyFlag = true;
  }

  clone(): BarGraphic {
    return new BarGraphic(
      this.safeColor,
      this.warningColor,
      this.criticalColor,
      this.width,
      this.height
    );
  }

 protected _drawImage(ex: ex.ExcaliburGraphicsContext, x: number, y: number): void {
    if (this.dirtyFlag && this.ctx) {
        const ctx = this.ctx;
        const s = this.drawScale;

        // Smooth interpolation
        if (this.newpercent !== this.percent) {
            if (this.newpercent > this.percent) {
                this.percent += this.changeRate;
            } else {
                this.percent -= this.changeRate;
            }

            if (Math.abs(this.newpercent - this.percent) < this.changeRate) {
                this.percent = this.newpercent;
            }
        }

        this.dirtyFlag = this.percent !== this.newpercent;

        // Clear canvas
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, this.cnv.width, this.cnv.height);
        ctx.scale(s, s);

        const border = this.borderSize;
        const inset = border / 2;

        const innerWidth = this.width - border;
        const innerHeight = this.height - border;

        // Clamp percentage
        const percent = Math.max(0, Math.min(1, this.percent));

        // Vertical fill
        const fillHeight = innerHeight * percent;

        // Background
        ctx.fillStyle = this.backgroundColor.toString();
        ctx.fillRect(0, 0, this.width, this.height);

        // Fill colour
        if (percent > 0.5) {
            ctx.fillStyle = this.safeColor.toString();
        } else if (percent < 0.25) {
            ctx.fillStyle = this.criticalColor.toString();
        } else {
            ctx.fillStyle = this.warningColor.toString();
        }

        // Fill from bottom upwards
        ctx.fillRect(
            inset,
            inset + innerHeight - fillHeight,
            innerWidth,
            fillHeight
        );

        // Border
        ctx.lineWidth = this.borderSize;
        ctx.strokeStyle = this.borderColor.toString();
        ctx.strokeRect(0, 0, this.width, this.height);
    }

    // Draw canvas
    this.cnv.setAttribute("forceUpload", "true");

    ex.save();
    ex.scale(1 / this.drawScale, 1 / this.drawScale);
    ex.drawImage(this.cnv, x * this.drawScale, y * this.drawScale);
    ex.restore();
}
}
