export class Bullet {
  constructor(x, y, direction) {
    this.x = x
    this.y = y
    this.width = 8
    this.height = 4
    this.direction = direction
    this.speed = 6
    this.active = true
  }

  update() {
    this.x += this.speed * this.direction
  }

  draw(ctx) {
    ctx.fillStyle = "#f39c12"
    ctx.shadowBlur = 10
    ctx.shadowColor = "#f39c12"
    ctx.fillRect(this.x, this.y, this.width, this.height)
    ctx.shadowBlur = 0
  }
}
