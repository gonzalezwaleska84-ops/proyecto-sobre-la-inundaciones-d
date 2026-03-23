let nivel = 0
radio.setGroup(1)
basic.forever(function () {
    // Leer nivel de agua desde el pin P0
    nivel = pins.analogReadPin(AnalogPin.P0)
    // Si el nivel supera el límite (ajusta el número según tu sensor)
    if (nivel > 500) {
        // Mostrar alerta
        basic.showIcon(IconNames.Skull)
        // Sonido de alarma
        music.playTone(988, music.beat(BeatFraction.Whole))
        // Enviar alerta por radio
        radio.sendString("INUNDACION")
    } else {
        // Estado normal
        basic.showIcon(IconNames.Happy)
    }
    basic.pause(1000)
})
