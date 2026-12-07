# Formato «filas» — cómo se escribe cada bloque

Es **el mismo formato que ya guarda la mesa de bloques de la plataforma**: una lista de filas, de arriba abajo.

```json
[
  { "texto": "Cuando se inicia el programa", "nivel": 0, "valores": [] },
  { "texto": "Fijar variable a", "nivel": 0, "valor": "cuenta = 0" },
  { "texto": "Bucle infinito", "nivel": 0 },
  { "texto": "Esperar hasta que", "nivel": 1, "valor": "F ¿se presione?" },
  { "texto": "Cambiar variable por", "nivel": 1, "valor": "cuenta por 1" },
  { "texto": "escribir Hello", "nivel": 1, "valores": ["cuenta"] }
]
```

- `texto`: el nombre del bloque en el catálogo de la plataforma (exactamente igual).
- `nivel`: 0 arriba; 1 dentro de un bucle o de un «si»; 2 dentro de otro más...
- `valores`: para los bloques que tienen huecos y menús en el catálogo («partes»): un texto por hueco, en orden.
- `valor`: para los bloques solo de texto: lo que va en su hueco. Si no hay nada, se omite.
- Un hueco vacío (`""`) se abre con el valor por defecto.
- Si un valor no lo puede dibujar un bloque real (por ejemplo un puerto `VARIOS`), la fila se ve como un bloque «de la plataforma», con su color, y **se guarda sin cambiar ni una letra**.

Comprobación rápida en la consola del navegador: `MesaBloques.comprobar(filas)` → `{ igual: true }` si al abrir y volver a guardar sale lo mismo.

## Cada bloque con sus valores por defecto

| Categoría | texto | Fila de ejemplo | Notas |
|---|---|---|---|
| eventos | `Cuando se inicia el programa` | `{"valores":[]}` |  |
| sonido | `Tocar nota X segundos` | `{"valor":"0.2"}` |  |
| control | `Esperar X segundos` | `{"valor":"1"}` |  |
| control | `Repetir bucle` | `{"valor":"10"}` | el número de veces; los bloques de dentro van con `nivel` + 1 |
| sonido | `Tocar sonido hasta acabar` | `{"valor":"Cat Meow 1"}` |  |
| control | `Esperar hasta que` | `{}` | el valor es la pregunta que va dentro, escrita como se lee: `F ¿se presione?`, `B ¿está más próximo al 10 cm?`, `C ¿es de color rojo?`, `(B distancia en cm) < 10` |
| sensores | `¿Está presionado?` | `{"valor":"A ¿se presione?"}` |  |
| luz | `encender dibujo durante 2 segundos` | `{"valores":["dibujo","2"]}` | dibujos con nombre: `dibujo`, `cara contenta`, `cara triste`, `corazón`, `flecha arriba`, `cuadrado`, `apagado`; o 25 cifras 0-9 por filas |
| luz | `encender dibujo` | `{"valores":["dibujo"]}` | igual que el anterior |
| luz | `escribir Hello` | `{"valores":["Hello"]}` | para escribir una variable, su nombre: `["cuenta"]` |
| luz | `apagar píxeles` | `{"valores":[]}` |  |
| luz | `fijar brillo de píxeles al 75 %` | `{"valores":["75"]}` |  |
| luz | `fijar píxel en 1 , 1 al 100 %` | `{"valores":["1","1","100"]}` |  |
| luz | `girar ↻` | `{"valores":["↻"]}` |  |
| luz | `establecer orientación como erguida` | `{"valores":["erguida"]}` |  |
| luz | `poner luz del botón central en rojo` | `{"valores":["rojo"]}` | rosa, morado, azul, celeste, verde azulado, verde, amarillo, naranja, rojo, blanco, apagado |
| luz | `A encender ojos` | `{"valores":["A","ojos"]}` |  |
| movimiento | `fijar A+B como motores en movimiento` | `{"valores":["A+B"]}` |  |
| movimiento | `fijar velocidad de movimiento al 50 %` | `{"valores":["50"]}` |  |
| movimiento | `fijar 1 rotación del motor en 17.5 cm recorridos` | `{"valores":["17.5","cm"]}` |  |
| movimiento | `mover ↑ durante 10 rotaciones` | `{"valores":["↑","10","rotaciones"]}` |  |
| movimiento | `mover derecha: 30 durante 10 rotaciones` | `{"valores":["derecha: 30","10","rotaciones"]}` |  |
| movimiento | `empezar a mover a ↑` | `{"valores":["↑"]}` |  |
| movimiento | `empezar a mover derecha: 30` | `{"valores":["derecha: 30"]}` |  |
| movimiento | `parar movimiento` | `{"valores":[]}` |  |
| sensores | `¿Está más próximo a?` | `{"valor":"A ¿está más próximo al 15 %?"}` |  |
| eventos | `Cuando está más próximo a` | `{"valor":"A más próximo al 8 %"}` |  |
| control | `Si... entonces...` | `{}` | igual que «Esperar hasta que»; los bloques de dentro van en las filas siguientes con `nivel` + 1 |
| sensores | `¿Es de color...?` | `{"valor":"A ¿es de color rojo?"}` |  |
| eventos | `Cuando el color es` | `{"valor":"A rojo"}` |  |
| control | `Bucle infinito` | `{}` | los bloques de dentro van con `nivel` + 1 |
| control | `Si... entonces... Si no...` | `{}` | después de los bloques de la primera rama va una fila `{ "texto": "Si no", "nivel": <el mismo> }` y luego los de la segunda rama |
| sensores | `Luz reflejada` | `{"valor":"A luz reflejada"}` |  |
| sensores | `¿Es la luz reflejada...?` | `{"valor":"A ¿es el reflejo < 50 %?"}` |  |
| variables | `Variable` | `{}` |  |
| variables | `Fijar variable a` | `{"valor":"= 0"}` | `nombre = valor`, por ejemplo `cuenta = 0` |
| variables | `Cambiar variable por` | `{"valor":"por 1"}` | `nombre por cantidad`, por ejemplo `cuenta por 1` (o `cuenta por -1`) |
| sensores | `Distancia` | `{"valor":"A distancia en %"}` |  |
| operadores | `Operadores de comparación (>, <, =)` | `{"valor":"> 100"}` |  |
| operadores | `Operadores lógicos (y, o, no)` | `{"valor":"y"}` |  |
| operadores | `Operadores aritméticos (+, −, ×, ÷)` | `{"valor":"+"}` |  |
| sensores | `Presión (sensor de fuerza)` | `{"valor":"A presión en %"}` |  |
| sensores | `Fijar el ángulo de guiñada del Hub a 0` | `{}` |  |
| sensores | `Ángulo de cabeceo, alabeo o guiñada del Hub` | `{"valor":"ángulo de cabeceo"}` |  |
| control | `Repetir bucle hasta` | `{}` | la pregunta, como en «Esperar hasta que»; los de dentro con `nivel` + 1 |
| eventos | `Cuando se presiona el botón del Hub` | `{"valor":"izquierdo se presiona"}` |  |
| eventos | `Enviar mensaje` | `{"valor":"mensaje1"}` |  |
| eventos | `Cuando se reciba el mensaje` | `{"valor":"mensaje1"}` |  |
| sensores | `Reiniciar cronómetro` | `{}` |  |
| sensores | `Cronómetro` | `{"valor":"cronómetro"}` |  |
| eventos | `Cuando el cronómetro` | `{"valor":"10"}` |  |
| operadores | `Elegir un número aleatorio` | `{"valor":"número aleatorio entre 1 y 10"}` |  |
| misbloques | `Mis bloques: Crear un bloque con entradas` | `{}` |  |
| motores | `A ir durante 1 rotaciones` | `{"valores":["A","↻","1","rotaciones"]}` |  |
| motores | `A ir por la ruta más corta a la posición 0` | `{"valores":["A","por la ruta más corta","0"]}` |  |
| motores | `A arrancar motor` | `{"valores":["A","↻"]}` |  |
| motores | `A parar motor` | `{"valores":["A"]}` |  |
| motores | `A fijar velocidad al 75 %` | `{"valores":["A","75"]}` |  |
| motores | `A posición` | `{"valores":["A"]}` |  |
| motores | `A velocidad` | `{"valores":["A"]}` |  |
| motores | `Ir a la posición relativa del motor a velocidad` | `{}` |  |
| motores | `Fijar la posición relativa en…` | `{}` |  |
| motores | `Fijar aceleración del motor` | `{}` |  |
| movimiento | `Fijar motores de movimiento para que frenen al parar` | `{}` |  |
| variables | `Lista` | `{}` |  |
| variables | `Añadir elemento a lista` | `{"valor":"thing a"}` |  |
| variables | `Elemento de lista` | `{"valor":"elemento 1 de"}` |  |
| variables | `Longitud de lista` | `{"valor":"longitud de"}` |  |
| variables | `¿La lista contiene...?` | `{"valor":"¿contiene thing?"}` |  |
| movimiento | `Empezar a mover a velocidad...` | `{}` |  |
| eventos | `Enviar mensaje y esperar` | `{"valor":"mensaje1"}` |  |
| extensiones | `Extensión Gráfico de líneas` | `{}` |  |
| misbloques | `Definir mi bloque` | `{}` |  |
| misbloques | `Mi bloque` | `{}` |  |
