export class ModifyTools {
  constructor(drawTools) {
    this.drawTools = drawTools;
    this.selected = null;
  }

  select(x, y) {
    this.selected = this.drawTools.shapes.find(shape => {
      return shape.points?.some(p => 
        Math.abs(p.x - x) < 10 && Math.abs(p.y - y) < 10
      );
    });
  }

  move(dx, dy) {
    if (!this.selected) return;

    this.selected.points.forEach(p => {
      p.x += dx;
      p.y += dy;
    });
  }

  delete() {
    this.drawTools.shapes = this.drawTools.shapes.filter(
      s => s !== this.selected
    );
    this.selected = null;
  }
}