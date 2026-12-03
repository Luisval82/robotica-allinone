# Catálogo de bloques

Todos los bloques que entiende `VisorBloques` en el formato de Blockly (los mismos del editor, iguales a los de LEGO SPIKE Prime).

> **Para la plataforma de Luis es más fácil el formato «filas»** (el mismo que ya guarda su mesa de bloques, con los nombres de su catálogo): ver `FORMATO-FILAS.md`. Este catálogo solo hace falta si se usa el formato de Blockly.
Para cada bloque: el **tipo** (nombre interno), cómo se lee en inglés y en español, y sus campos.

- `[CAMPO]` = desplegable o selector (va en `fields`).
- `(ENTRADA)` = hueco para un valor (va en `inputs`; normalmente con una sombra `spike_num` o `spike_text`).
- `{ENTRADA}` = hueco para meter bloques dentro (bucles, si...).

Formato y ejemplos completos: ver `LEEME-PARA-CLAUDE.md` y `ejemplos-programas.json`.

## Motors · Motores

### `motor_run_for` — pila
- EN: [PORT] run [DIR] for (N) [UNIT]
- ES: [PORT] ir [DIR] durante (N) [UNIT]
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - campo `DIR` (desplegable) — valores: `CW`, `CCW`
  - entrada `N` (valor) — por defecto `1` (sombra `spike_num`)
  - campo `UNIT` (desplegable) — valores: `rotations`, `degrees`, `seconds`

### `motor_go_to` — pila
- EN: [PORT] go [PATH] to position (POS)
- ES: [PORT] ir [PATH] a la posición (POS)
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - campo `PATH` (desplegable) — valores: `shortest path`, `clockwise`, `counterclockwise`
  - entrada `POS` (valor) — por defecto `0` (sombra `spike_num`)

### `motor_start` — pila
- EN: [PORT] start motor [DIR]
- ES: [PORT] arrancar motor [DIR]
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - campo `DIR` (desplegable) — valores: `CW`, `CCW`

### `motor_stop` — pila
- EN: [PORT] stop motor
- ES: [PORT] parar motor
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`

### `motor_speed` — pila
- EN: [PORT] set speed to (S) %
- ES: [PORT] fijar velocidad al (S) %
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - entrada `S` (valor) — por defecto `75` (sombra `spike_num`)

### `motor_position` — valor
- EN: [PORT] position
- ES: [PORT] posición
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`

### `motor_speed_get` — valor
- EN: [PORT] speed
- ES: [PORT] velocidad
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`

## Movement · Movimiento

### `mv_move` — pila
- EN: move [DIR] for (N) [UNIT]
- ES: mover [DIR] durante (N) [UNIT]
  - campo `DIR` (desplegable) — valores: `UP`, `RIGHT`, `DOWN`, `LEFT`
  - entrada `N` (valor) — por defecto `10` (sombra `spike_num`)
  - campo `UNIT` (desplegable) — valores: `rotations`, `cm`, `inches`, `degrees`, `seconds`

### `mv_start` — pila
- EN: start moving [DIR]
- ES: empezar a mover a [DIR]
  - campo `DIR` (desplegable) — valores: `UP`, `RIGHT`, `DOWN`, `LEFT`

### `mv_steer` — pila
- EN: move [STEER] for (N) [UNIT]
- ES: mover [STEER] durante (N) [UNIT]
  - campo `STEER` (desplegable) — valores: `right: 30`, `right: 10`, `right: 20`, `right: 40`, `right: 50`, `right: 60`, `right: 70`, `right: 80`, `right: 90`, `right: 100`, `left: 30`, `left: 10`, `left: 20`, `left: 40`, `left: 50`, `left: 60`, `left: 70`, `left: 80`, `left: 90`, `left: 100`
  - entrada `N` (valor) — por defecto `10` (sombra `spike_num`)
  - campo `UNIT` (desplegable) — valores: `rotations`, `cm`, `inches`, `degrees`, `seconds`

### `mv_steer_start` — pila
- EN: start moving [STEER]
- ES: empezar a mover [STEER]
  - campo `STEER` (desplegable) — valores: `right: 30`, `right: 10`, `right: 20`, `right: 40`, `right: 50`, `right: 60`, `right: 70`, `right: 80`, `right: 90`, `right: 100`, `left: 30`, `left: 10`, `left: 20`, `left: 40`, `left: 50`, `left: 60`, `left: 70`, `left: 80`, `left: 90`, `left: 100`

### `mv_stop` — pila
- EN: stop moving
- ES: parar movimiento

### `mv_speed` — pila
- EN: set movement speed to (S) %
- ES: fijar velocidad de movimiento al (S) %
  - entrada `S` (valor) — por defecto `50` (sombra `spike_num`)

### `mv_set_motors` — pila
- EN: set movement motors to [PAIR]
- ES: fijar [PAIR] como motores en movimiento
  - campo `PAIR` (desplegable) — valores: `A+B`, `A+C`, `A+D`, `A+E`, `A+F`, `B+A`, `B+C`, `B+D`, `B+E`, `B+F`, `C+A`, `C+B`, `C+D`, `C+E`, `C+F`, `D+A`, `D+B`, `D+C`, `D+E`, `D+F`, `E+A`, `E+B`, `E+C`, `E+D`, `E+F`, `F+A`, `F+B`, `F+C`, `F+D`, `F+E` (el orden importa: motor izquierdo + motor derecho)

### `mv_rotation_cm` — pila
- EN: set 1 motor rotation to (N) [U] moved
- ES: fijar 1 rotación del motor en (N) [U] recorridos
  - entrada `N` (valor) — por defecto `17.5` (sombra `spike_num`)
  - campo `U` (desplegable) — valores: `cm`, `inches`

## Light · Luz

### `li_on_for` — pila
- EN: turn on [PAT] for (N) seconds
- ES: encender [PAT] durante (N) segundos
  - campo `PAT` (matriz 5x5) — 25 cifras 0-9, por filas de arriba abajo (0 apagado, 9 brillo máximo)
  - entrada `N` (valor) — por defecto `2` (sombra `spike_num`)

### `li_on` — pila
- EN: turn on [PAT]
- ES: encender [PAT]
  - campo `PAT` (matriz 5x5) — 25 cifras 0-9, por filas de arriba abajo (0 apagado, 9 brillo máximo)

### `li_write` — pila
- EN: write (TEXT)
- ES: escribir (TEXT)
  - entrada `TEXT` (valor) — por defecto `Hello` (sombra `spike_text`)

### `li_off` — pila
- EN: turn off pixels
- ES: apagar píxeles

### `li_bright` — pila
- EN: set pixel brightness to (B) %
- ES: fijar brillo de píxeles al (B) %
  - entrada `B` (valor) — por defecto `75` (sombra `spike_num`)

### `li_pixel` — pila
- EN: set pixel at [X] , [Y] to (B)
- ES: fijar píxel en [X] , [Y] al (B) %
  - campo `X` (desplegable) — valores: `1`, `2`, `3`, `4`, `5`
  - campo `Y` (desplegable) — valores: `1`, `2`, `3`, `4`, `5`
  - entrada `B` (valor) — por defecto `100` (sombra `spike_num`)

### `li_rotate` — pila
- EN: rotate [DIR]
- ES: girar [DIR]
  - campo `DIR` (desplegable) — valores: `CW`, `CCW`

### `li_orient` — pila
- EN: set orientation to [O]
- ES: establecer orientación como [O]
  - campo `O` (desplegable) — valores: `upright`, `left`, `right`, `upside down`

### `li_power` — pila
- EN: set Power Button light to [C]
- ES: poner luz del botón central en [C]
  - campo `C` (color del botón del Hub) — valores: `#ff6fb5` rosa, `#9b30ff` morado, `#0090f5` azul, `#7fe3ff` celeste, `#00c2a8` verde azulado, `#00b94d` verde, `#ffd84a` amarillo, `#ff8c1a` naranja, `#ff0000` rojo, `#ffffff` blanco, `#cccccc` apagado

### `li_dist` — pila
- EN: [PORT] light up [L]
- ES: [PORT] encender [L]
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - campo `L` (desplegable) — valores: `○ ○`, `● ○`, `○ ●`, `● ●`

## Sound · Sonido

### `so_play` — pila
- EN: play sound [S] until done
- ES: tocar sonido [S] hasta acabar
  - campo `S` (desplegable) — valores: `Cat Meow 1`, `Dog Bark 1`, `Cat Meow 2`, `Chirp`, `Drum Roll`, `Fanfare`

### `so_start` — pila
- EN: start sound [S]
- ES: empezar sonido [S]
  - campo `S` (desplegable) — valores: `Cat Meow 1`, `Dog Bark 1`, `Cat Meow 2`, `Chirp`, `Drum Roll`, `Fanfare`

### `so_beep_for` — pila
- EN: play beep (N) for (D) seconds
- ES: tocar nota (N) durante (D) segundos
  - entrada `N` (valor) — por defecto `60` (sombra `spike_num`)
  - entrada `D` (valor) — por defecto `0.2` (sombra `spike_num`)

### `so_beep` — pila
- EN: start playing beep (N)
- ES: empezar a tocar nota (N)
  - entrada `N` (valor) — por defecto `60` (sombra `spike_num`)

### `so_stop` — pila
- EN: stop all sounds
- ES: detener todos los sonidos

### `so_fx_change` — pila
- EN: change [FX] effect by (N)
- ES: sumar al efecto [FX] (N)
  - campo `FX` (desplegable) — valores: `pitch`, `pan`
  - entrada `N` (valor) — por defecto `10` (sombra `spike_num`)

### `so_fx_set` — pila
- EN: set [FX] effect to (N)
- ES: dar al efecto [FX] el valor (N)
  - campo `FX` (desplegable) — valores: `pitch`, `pan`
  - entrada `N` (valor) — por defecto `100` (sombra `spike_num`)

### `so_fx_clear` — pila
- EN: clear sound effects
- ES: quitar efectos de sonido

### `so_vol_change` — pila
- EN: change volume by (N)
- ES: cambiar volumen por (N)
  - entrada `N` (valor) — por defecto `-10` (sombra `spike_num`)

### `so_vol_set` — pila
- EN: set volume to (N) %
- ES: fijar volumen al (N) %
  - entrada `N` (valor) — por defecto `100` (sombra `spike_num`)

### `so_volume` — valor
- EN: volume
- ES: volumen

## Events · Eventos

### `ev_start` — inicio (sombrero)
- EN: when program starts
- ES: cuando se inicia el programa

### `ev_color` — inicio (sombrero)
- EN: [PORT] when color is [C]
- ES: [PORT] cuando el color es [C]
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - campo `C` (color) — valores: `#e600ac`, `#0090f5`, `#7fe3ff`, `#00b94d`, `#ffd84a`, `#ff0000`, `#ffffff`, `#000000`, `#cccccc`

### `ev_force` — inicio (sombrero)
- EN: [PORT] when [S]
- ES: [PORT] cuando [S]
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - campo `S` (desplegable) — valores: `pressed`, `released`, `pressed or released`

### `ev_dist` — inicio (sombrero)
- EN: [PORT] when [M] (D) [U]
- ES: [PORT] cuando esté [M] (D) [U]
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - campo `M` (desplegable) — valores: `closer than`, `farther than`
  - entrada `D` (valor) — por defecto `8` (sombra `spike_num`)
  - campo `U` (desplegable) — valores: `%`, `cm`, `inches`

### `ev_tilt` — inicio (sombrero)
- EN: when tilted [DIR]
- ES: al inclinarse a [DIR]
  - campo `DIR` (desplegable) — valores: `UP`, `RIGHT`, `DOWN`, `LEFT`

### `ev_face` — inicio (sombrero)
- EN: when [F] is up
- ES: cuando la [F] apunte hacia arriba
  - campo `F` (desplegable) — valores: `front`, `back`, `top`, `bottom`, `left`, `right`

### `ev_gesture` — inicio (sombrero)
- EN: when [G]
- ES: cuando [G]
  - campo `G` (desplegable) — valores: `shaken`, `tapped`, `falling`

### `ev_button` — inicio (sombrero)
- EN: when [B] Button [S]
- ES: cuando el botón [B] [S]
  - campo `B` (desplegable) — valores: `left`, `right`
  - campo `S` (desplegable) — valores: `pressed`, `released`

### `ev_timer` — inicio (sombrero)
- EN: when timer > (N)
- ES: cuando el cronómetro > (N)
  - entrada `N` (valor) — por defecto `10` (sombra `spike_num`)

### `ev_cond` — inicio (sombrero)
- EN: when (COND)
- ES: cuando (COND)
  - entrada `COND` (condición (hexágono))

### `ev_receive` — inicio (sombrero)
- EN: when I receive [M]
- ES: al recibir [M]
  - campo `M` (desplegable) — valores: `message1`, `message2`

### `ev_broadcast` — pila
- EN: broadcast [M]
- ES: enviar [M]
  - campo `M` (desplegable) — valores: `message1`, `message2`

### `ev_broadcast_wait` — pila
- EN: broadcast [M] and wait
- ES: enviar [M] y esperar
  - campo `M` (desplegable) — valores: `message1`, `message2`

## Control

### `ct_wait` — pila
- EN: wait (N) seconds
- ES: esperar (N) segundos
  - entrada `N` (valor) — por defecto `1` (sombra `spike_num`)

### `ct_repeat` — pila
- EN: repeat (N) {DO}
- ES: repetir (N) {DO}
  - entrada `N` (valor) — por defecto `10` (sombra `spike_num`)
  - entrada `DO` (bloques dentro)

### `ct_forever` — final
- EN: forever {DO}
- ES: por siempre {DO}
  - entrada `DO` (bloques dentro)

### `ct_if` — pila
- EN: if (COND) then {DO}
- ES: si (COND) entonces {DO}
  - entrada `COND` (condición (hexágono))
  - entrada `DO` (bloques dentro)

### `ct_ifelse` — pila
- EN: if (COND) then {DO} else {ELSE}
- ES: si (COND) entonces {DO} si no {ELSE}
  - entrada `COND` (condición (hexágono))
  - entrada `DO` (bloques dentro)
  - entrada `ELSE` (bloques dentro)

### `ct_wait_until` — pila
- EN: wait until (COND)
- ES: esperar hasta que (COND)
  - entrada `COND` (condición (hexágono))

### `ct_repeat_until` — pila
- EN: repeat until (COND) {DO}
- ES: repetir hasta que (COND) {DO}
  - entrada `COND` (condición (hexágono))
  - entrada `DO` (bloques dentro)

### `ct_stop_other` — final
- EN: stop other stacks
- ES: parar otras pilas

### `ct_stop` — final
- EN: stop [W]
- ES: parar [W]
  - campo `W` (desplegable) — valores: `all`, `this stack`

## Sensors · Sensores

### `se_is_color` — condición
- EN: [PORT] is color [C] ?
- ES: [PORT] ¿es de color [C] ?
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - campo `C` (color) — valores: `#e600ac`, `#0090f5`, `#7fe3ff`, `#00b94d`, `#ffd84a`, `#ff0000`, `#ffffff`, `#000000`, `#cccccc`

### `se_color` — valor
- EN: [PORT] color
- ES: [PORT] color
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`

### `se_reflection` — condición
- EN: [PORT] reflection [OP] (N) %
- ES: [PORT] ¿es el reflejo [OP] (N) %?
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - campo `OP` (desplegable) — valores: `<`, `>`, `=`
  - entrada `N` (valor) — por defecto `50` (sombra `spike_num`)

### `se_reflected` — valor
- EN: [PORT] reflected light
- ES: [PORT] luz reflejada
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`

### `se_is_pressed` — condición
- EN: [PORT] is [S] ?
- ES: [PORT] ¿ [S] ?
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - campo `S` (desplegable) — valores: `pressed`, `released`

### `se_pressure` — valor
- EN: [PORT] pressure in [U]
- ES: [PORT] presión en [U]
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - campo `U` (desplegable) — valores: `%`, `newtons`

### `se_is_closer` — condición
- EN: [PORT] is [M] (D) [U]
- ES: [PORT] ¿está [M] (D) [U] ?
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - campo `M` (desplegable) — valores: `closer than`, `farther than`
  - entrada `D` (valor) — por defecto `15` (sombra `spike_num`)
  - campo `U` (desplegable) — valores: `%`, `cm`, `inches`

### `se_distance` — valor
- EN: [PORT] distance in [U]
- ES: [PORT] distancia en [U]
  - campo `PORT` (desplegable) — valores: `A`, `B`, `C`, `D`, `E`, `F`
  - campo `U` (desplegable) — valores: `%`, `cm`, `inches`

### `se_tilted` — condición
- EN: is tilted [DIR] ?
- ES: ¿se inclina a [DIR] ?
  - campo `DIR` (desplegable) — valores: `UP`, `RIGHT`, `DOWN`, `LEFT`

### `se_face` — condición
- EN: is [F] up?
- ES: ¿está la [F] hacia arriba?
  - campo `F` (desplegable) — valores: `front`, `back`, `top`, `bottom`, `left`, `right`

### `se_gesture` — condición
- EN: is [G] ?
- ES: ¿ [G] ?
  - campo `G` (desplegable) — valores: `shaken`, `tapped`, `falling`

### `se_angle` — valor
- EN: [A] angle
- ES: ángulo de [A]
  - campo `A` (desplegable) — valores: `pitch`, `roll`, `yaw`

### `se_yaw` — pila
- EN: set yaw angle to 0
- ES: fijar ángulo de guiñada a 0

### `se_button` — condición
- EN: is [B] button [S] ?
- ES: ¿el botón [B] [S] ?
  - campo `B` (desplegable) — valores: `left`, `right`
  - campo `S` (desplegable) — valores: `pressed`, `released`

### `se_timer` — valor
- EN: timer
- ES: cronómetro

### `se_timer_reset` — pila
- EN: reset timer
- ES: restablecer cronómetro

## Operators · Operadores

### `op_random` — valor
- EN: pick random (A) to (B)
- ES: número aleatorio entre (A) y (B)
  - entrada `A` (valor) — por defecto `1` (sombra `spike_num`)
  - entrada `B` (valor) — por defecto `10` (sombra `spike_num`)

### `op_add` — valor
- EN: (A) + (B)
- ES: (A) (B)
  - entrada `A` (valor) — por defecto `` (sombra `spike_num`)
  - entrada `B` (valor) — por defecto `` (sombra `spike_num`)

### `op_sub` — valor
- EN: (A) - (B)
- ES: (A) (B)
  - entrada `A` (valor) — por defecto `` (sombra `spike_num`)
  - entrada `B` (valor) — por defecto `` (sombra `spike_num`)

### `op_mul` — valor
- EN: (A) * (B)
- ES: (A) (B)
  - entrada `A` (valor) — por defecto `` (sombra `spike_num`)
  - entrada `B` (valor) — por defecto `` (sombra `spike_num`)

### `op_div` — valor
- EN: (A) / (B)
- ES: (A) (B)
  - entrada `A` (valor) — por defecto `` (sombra `spike_num`)
  - entrada `B` (valor) — por defecto `` (sombra `spike_num`)

### `op_lt` — condición
- EN: (A) < (B)
- ES: (A) (B)
  - entrada `A` (valor) — por defecto `` (sombra `spike_num`)
  - entrada `B` (valor) — por defecto `100` (sombra `spike_num`)

### `op_eq` — condición
- EN: (A) = (B)
- ES: (A) (B)
  - entrada `A` (valor) — por defecto `` (sombra `spike_num`)
  - entrada `B` (valor) — por defecto `100` (sombra `spike_num`)

### `op_gt` — condición
- EN: (A) > (B)
- ES: (A) (B)
  - entrada `A` (valor) — por defecto `` (sombra `spike_num`)
  - entrada `B` (valor) — por defecto `100` (sombra `spike_num`)

### `op_and` — condición
- EN: (A) and (B)
- ES: (A) y (B)
  - entrada `A` (condición (hexágono))
  - entrada `B` (condición (hexágono))

### `op_or` — condición
- EN: (A) or (B)
- ES: (A) o (B)
  - entrada `A` (condición (hexágono))
  - entrada `B` (condición (hexágono))

### `op_not` — condición
- EN: not (A)
- ES: no (A)
  - entrada `A` (condición (hexágono))

### `op_between` — condición
- EN: is (X) in between (A) and (B) ?
- ES: ¿está (X) entre (A) y (B) ?
  - entrada `X` (valor) — por defecto `0` (sombra `spike_num`)
  - entrada `A` (valor) — por defecto `-10` (sombra `spike_num`)
  - entrada `B` (valor) — por defecto `10` (sombra `spike_num`)

### `op_join` — valor
- EN: join (A) (B)
- ES: unir (A) (B)
  - entrada `A` (valor) — por defecto `apple` (sombra `spike_text`)
  - entrada `B` (valor) — por defecto `banana` (sombra `spike_text`)

### `op_letter` — valor
- EN: letter (N) of (S)
- ES: letra (N) de (S)
  - entrada `N` (valor) — por defecto `1` (sombra `spike_num`)
  - entrada `S` (valor) — por defecto `apple` (sombra `spike_text`)

### `op_length` — valor
- EN: length of (S)
- ES: longitud de (S)
  - entrada `S` (valor) — por defecto `apple` (sombra `spike_text`)

### `op_contains` — condición
- EN: (S) contains (T) ?
- ES: ¿ (T) está en (S) ?
  - entrada `S` (valor) — por defecto `apple` (sombra `spike_text`)
  - entrada `T` (valor) — por defecto `a` (sombra `spike_text`)

### `op_mod` — valor
- EN: (A) mod (B)
- ES: (A) módulo (B)
  - entrada `A` (valor) — por defecto `` (sombra `spike_num`)
  - entrada `B` (valor) — por defecto `` (sombra `spike_num`)

### `op_round` — valor
- EN: round (A)
- ES: redondear (A)
  - entrada `A` (valor) — por defecto `` (sombra `spike_num`)

### `op_math` — valor
- EN: [F] of (A)
- ES: [F] de (A)
  - campo `F` (desplegable) — valores: `abs`, `floor`, `ceiling`, `sqrt`, `sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `ln`, `log`, `e ^`, `10 ^`
  - entrada `A` (valor) — por defecto `` (sombra `spike_num`)

## Variables

### `var_get` — valor
- EN: [VAR]
- ES: [VAR]
  - campo `VAR` (variable)

### `var_set` — pila
- EN: set [VAR] to (V)
- ES: dar a [VAR] el valor (V)
  - campo `VAR` (variable)
  - entrada `V` (valor) — por defecto `0` (sombra `spike_num`)

### `var_change` — pila
- EN: change [VAR] by (N)
- ES: sumar a [VAR] (N)
  - campo `VAR` (variable)
  - entrada `N` (valor) — por defecto `1` (sombra `spike_num`)

### `list_get` — valor
- EN: [LIST]
- ES: [LIST]
  - campo `LIST` (variable)

### `list_add` — pila
- EN: add (V) to [LIST]
- ES: añadir (V) a [LIST]
  - entrada `V` (valor) — por defecto `thing` (sombra `spike_text`)
  - campo `LIST` (variable)

### `list_delete` — pila
- EN: delete (I) of [LIST]
- ES: eliminar (I) de [LIST]
  - entrada `I` (valor) — por defecto `1` (sombra `spike_num`)
  - campo `LIST` (variable)

### `list_delete_all` — pila
- EN: delete all of [LIST]
- ES: eliminar todos de [LIST]
  - campo `LIST` (variable)

### `list_insert` — pila
- EN: insert (V) at (I) of [LIST]
- ES: insertar (V) en la posición (I) de [LIST]
  - entrada `V` (valor) — por defecto `thing` (sombra `spike_text`)
  - entrada `I` (valor) — por defecto `1` (sombra `spike_num`)
  - campo `LIST` (variable)

### `list_replace` — pila
- EN: replace item (I) of [LIST] with (V)
- ES: reemplazar elemento (I) de [LIST] con (V)
  - entrada `I` (valor) — por defecto `1` (sombra `spike_num`)
  - campo `LIST` (variable)
  - entrada `V` (valor) — por defecto `thing` (sombra `spike_text`)

### `list_item` — valor
- EN: item (I) of [LIST]
- ES: elemento (I) de [LIST]
  - entrada `I` (valor) — por defecto `1` (sombra `spike_num`)
  - campo `LIST` (variable)

### `list_index` — valor
- EN: item # of (V) in [LIST]
- ES: número de elemento de (V) en [LIST]
  - entrada `V` (valor) — por defecto `thing` (sombra `spike_text`)
  - campo `LIST` (variable)

### `list_length` — valor
- EN: length of [LIST]
- ES: longitud de [LIST]
  - campo `LIST` (variable)

### `list_contains` — condición
- EN: [LIST] contains (V) ?
- ES: ¿ [LIST] contiene (V) ?
  - campo `LIST` (variable)
  - entrada `V` (valor) — por defecto `thing` (sombra `spike_text`)

## My Blocks · Mis bloques

### `mb_param` — valor
- EN: param
- ES: (solo el nombre de la variable o parámetro)
