export class Player {
  constructor(x, y) {
    this.x = x
    this.y = y
    this.width = 32
    this.height = 40
    this.velocityX = 0
    this.velocityY = 0
    this.speed = 1
    this.minJumpPower = 6
    this.maxJumpPower = 9
    this.isOnGround = false
    this.lives = 3
    this.invulnerable = false
    this.invulnerabilityTime = 0
    this.isJumping = false
    this.jumpHoldTime = 0
    this.maxJumpHoldTime = 12
    this.direction = 1
  }

  update(keys) {
    // Horizontal movement
    this.velocityX = 0
    if (keys.left) {
      this.velocityX = -this.speed
      this.direction = -1
    }
    if (keys.right) {
      this.velocityX = this.speed
      this.direction = 1
    }

    if (keys.up && this.isOnGround && !this.isJumping) {
      this.velocityY = -this.minJumpPower
      this.isOnGround = false
      this.isJumping = true
      this.jumpHoldTime = 0
    }

    if (keys.up && this.isJumping && this.jumpHoldTime < this.maxJumpHoldTime && this.velocityY < 0) {
      this.velocityY -= 0.25
      this.jumpHoldTime++
    }

    if (!keys.up && this.isJumping) {
      this.isJumping = false
      if (this.velocityY < 0) {
        this.velocityY *= 0.3
      }
    }

    if (this.isOnGround) {
      this.isJumping = false
      this.jumpHoldTime = 0
    }

    // Update invulnerability
    if (this.invulnerable) {
      this.invulnerabilityTime--
      if (this.invulnerabilityTime <= 0) {
        this.invulnerable = false
      }
    }
  }

  takeDamage() {
    if (!this.invulnerable) {
      this.lives--
      this.invulnerable = true
      this.invulnerabilityTime = 240
    }
  }

  draw(ctx) {
    if (this.invulnerable && Math.floor(this.invulnerabilityTime / 10) % 2 === 0) {
      return
    }

    if (this.invulnerable) {
      ctx.strokeStyle = "rgba(102, 255, 255, 0.6)"
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.arc(
        this.x + this.width / 2,
        this.y + this.height / 2,
        Math.max(this.width, this.height) / 2 + 5,
        0,
        Math.PI * 2,
      )
      ctx.stroke()
    }

    // Body
    ctx.fillStyle = "#667eea"
    ctx.fillRect(this.x, this.y + 10, this.width, this.height - 10)

    // Head
    ctx.fillStyle = "#764ba2"
    ctx.beginPath()
    ctx.arc(this.x + this.width / 2, this.y + 10, 10, 0, Math.PI * 2)
    ctx.fill()

    // Eyes
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(this.x + 10, this.y + 7, 4, 4)
    ctx.fillRect(this.x + 18, this.y + 7, 4, 4)
  }
}
