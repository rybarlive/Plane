info.onCountdownEnd(function () {
    tiles.setCurrentTilemap(tilemap`level1`)
    scene.cameraFollowSprite(Letadlo)
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    sprites.destroy(otherSprite, effects.fire, 500)
})
let enemy_spawn: Sprite = null
let Letadlo: Sprite = null
Letadlo = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . 7 7 7 . . . . . . . 
    . . . . . . 7 7 7 . . . . . . . 
    . . . . . . 7 7 7 . . . . . . . 
    . . . . . 7 7 7 7 7 . . . . . . 
    . . . . . 7 7 7 7 7 . . . . . . 
    . . . . . 7 7 7 7 7 . . . . . . 
    7 7 7 7 7 7 7 7 7 7 7 7 7 7 9 9 
    7 7 7 7 7 7 7 7 7 7 7 7 7 7 9 9 
    7 7 7 7 7 7 7 7 7 7 7 7 7 7 9 9 
    . . . . . 7 7 7 7 7 . . . . . . 
    . . . . . 7 7 7 7 7 . . . . . . 
    . . . . . 7 7 7 7 7 . . . . . . 
    . . . . . . 7 7 7 . . . . . . . 
    . . . . . . 7 7 7 . . . . . . . 
    . . . . . . 7 7 7 . . . . . . . 
    `, SpriteKind.Player)
Letadlo.setPosition(12, 52)
controller.moveSprite(Letadlo, 200, 200)
Letadlo.setStayInScreen(true)
info.startCountdown(20)
info.setLife(3)
game.onUpdateInterval(500, function () {
    enemy_spawn = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . a . . . . a . . . . . . 
        . . . . . a . . a . . . . . . . 
        . . . . a a a a a . . . . . . . 
        . . . a a a a a a a . . . . . . 
        . a . a f a a a f a . a . . . . 
        . . a a a a a a a a a . . . . . 
        . . . a a a a a a a . . . . . . 
        . . . . a a a a a . . . . . . . 
        . . . . a . . . a . . . . . . . 
        . . . . a . . . a . . . . . . . 
        . . . . . a . a . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Enemy)
    enemy_spawn.setPosition(160, randint(0, 120))
    enemy_spawn.setVelocity(-100, 0)
    enemy_spawn.setFlag(SpriteFlag.AutoDestroy, true)
})
