export class DrawTools {
  constructor() {
    this.shapes = [];
    this.currentShape = null;
  }

  startLine(x, y) {
    this.currentShape = {
      type: "line",
      points: [{ x, y }]
    };
  }

  updateLine(x, y) {
    if (!this.currentShape) return;
    this.currentShape.points[1] = { x, y };
  }

  finishLine() {
    if (this.currentShape) {
      this.shapes.push(this.currentShape);
      this.currentShape = null;
    }
  }

  draw(ctx) {
    this.shapes.forEach(shape => {
      if (shape.type === "line") {
        ctx.beginPath();
        ctx.moveTo(shape.points[0].x, shape.points[0].y);
        ctx.lineTo(shape.points[1].x, shape.points[1].y);
        ctx.strokeStyle = "#00adb5";
        ctx.stroke();
      }
    });

    // preview shape
    if (this.currentShape) {
      const p = this.currentShape.points;
      ctx.beginPath();
      ctx.moveTo(p[0].x, p[0].y);
      ctx.lineTo(p[1]?.x || p[0].x, p[1]?.y || p[0].y);
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();
    }
  }
}