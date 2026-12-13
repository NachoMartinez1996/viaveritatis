# Cotejo de QBase (Mi amigo Jesús) y Via Veritatis.docx

- 259 registros del archivo QBase, codificado en Windows-1252 con campos binarios de longitud explícita; 258 preguntas del Word. Alineación completa por orden al excluir el registro 123 de QBase, duplicado de la pregunta sobre Simón de Cirene (registro 98, pregunta 352).
- 230 preguntas coinciden tras normalizar acentos, puntuación, espacios y mayúsculas en enunciado y cuatro opciones, incluida la letra correcta. Las otras 28 presentan variantes de redacción o de opciones. Las 258 tienen correspondencia en el archivo original. Las 257 claves por letra iguales y la única distinta (445: D en QBase, C en Word) señalan la misma respuesta semántica tras reordenar opciones. Se conserva el Word como fuente vigente.
- 646 (registro 205): A y C = Siete panes y dos peces; B = Cinco panes y cinco peces; D = Cinco panes y dos peces. La duplicación es idéntica en ambas fuentes; no se modifica hasta decisión del autor.
- 445: la respuesta correcta sigue siendo alcanzar misericordia; cambia de D a C.
- 165: Hijo Pródigo → Padre Misericordioso; 215: reformulación de enunciado y opciones sobre transmisión bíblica.
- A28: QBase dice «No es uno de los profetas»; Word agrega «mayores». Clave A (Ezequías) en ambos. En la formulación nueva, B (Oseas) tampoco es profeta mayor; requiere revisión editorial. Se conserva sin cambio hasta decisión del autor.
- 112: errata «Magdalenab» en Word frente a «Magdalena» en QBase. Se conserva el banco sin cambios en este commit.

## Correcciones aprobadas para la beta 0.4.0

- 646: se conserva la respuesta correcta y se sustituye el distractor C duplicado por «Cinco panes y tres peces»; se corrige el enunciado.
- A28: se recupera «No es uno de los profetas», sin cambiar opciones.
- 112: se elimina la errata en «María Magdalena».
- 352: se conserva la primera versión; no se incorpora la duplicada ni se cambia el distractor Natanael.
- Se mantiene el total de 258 preguntas y sus claves originales. En pantalla se barajan las opciones por pregunta, conservando los índices originales para validar y descartar.

## Beta 0.5.0

- 352: se sustituye Natanael por Simón el Celote como distractor, tal como solicitó el autor. Se conserva Simón de Cirene como respuesta correcta y el total de 258 preguntas.

## Beta 0.6.0: ampliaciones catequísticas

- 512: se precisa que el relato es el de Lucas, sin cambiar opciones ni clave. Se explican las diferencias con los demás evangelios. Fuentes: https://www.vatican.va/content/john-paul-ii/es/audiences/1988/documents/hf_jp-ii_aud_19881130.html y https://www.vatican.va/content/john-paul-ii/es/audiences/1983/documents/hf_jp-ii_aud_19830914.html .
- 111, 112, 113, 352 y 646: notas breves con referencias bíblicas y, cuando corresponde, catequísticas. Son ampliaciones nuevas, no transcripciones de anotaciones del autor.
- Las notas aparecen después de responder o agotar el tiempo, sean correctas o incorrectas las respuestas. No se alteran las otras preguntas ni las claves.

## Beta 0.7.1: catequesis completa

Se añadieron 252 notas nuevas, con referencias para las 258 preguntas. Se preservaron todos los enunciados, opciones y claves de la beta 0.6.0. Las notas son aportes editoriales nuevos, no transcripciones del cuadernillo. Referencias bíblicas y catequísticas propuestas para revisión del autor; no todas fueron cotejadas individualmente con una edición externa.

### Enunciados que conviene precisar (sin modificar todavía)

- 515: Epulón es una denominación tradicional, no el nombre propio del rico de Lucas. Propuesta: «¿Con qué denominación tradicional se conoce al rico de la parábola del pobre Lázaro?». Véase Francisco, audiencia del 18/5/2016: https://www.vatican.va/content/francesco/es/audiences/2016/documents/papa-francesco_20160518_udienza-generale.html
- 656: Santiago es el primero de los Doce cuyo martirio narra Hechos; Judas murió antes. Propuesta: «¿Qué apóstol de los Doce fue el primero cuyo martirio narra el libro de los Hechos?».
- 212 y 465: edad y orden de muerte de Juan son tradición, no cronología bíblica demostrada. Añadir «Según la tradición».
- 616: precisar «Según el Evangelio de san Juan» (Jn 20,11-18); los relatos pascuales tienen secuencias diferentes.
- 666: Jn 1,35-42 identifica a Andrés pero no nombra al segundo discípulo. La identificación con Juan es tradicional.
- 242: el título documentado de Pilato es prefecto. A24: Arquelao fue etnarca de Judea, no rey.
- A25: especificar «Según Marcos»; Juan ofrece otra cronología.
- A41: diferenciar el relato evangélico y el testimonio de Flavio Josefo sobre el marido de Herodías.
- 252: precisar el relato y la edición bíblica, por variantes entre Gerasa y Gadara.
- 514: la carta de Santiago no permite identificar inequívocamente a su autor entre los homónimos del Nuevo Testamento.

Fuentes consultadas para algunas notas: Catecismo de la Iglesia Católica (https://www.vatican.va/archive/catechism_sp/index_sp.html), Francisco sobre san José (https://www.vatican.va/content/francesco/es/audiences/2022/documents/20220112-udienza-generale.html), Juan Pablo II sobre Joaquín y Ana (https://www.vatican.va/content/john-paul-ii/es/angelus/1999/documents/hf_jp-ii_ang_25071999.html), Benedicto XVI sobre Pedro y Pablo (https://www.vatican.va/content/benedict-xvi/es/angelus/2006/documents/hf_ben-xvi_ang_20060629_sts-peter-paul.html).

## Beta 0.8.0: precisiones aplicadas

- 212: Según la tradición, ¿quién era el apóstol más joven?
- 242: ¿Cómo se llamaba el prefecto romano de Judea que juzgó a Jesús?
- 252: Según Marcos 5,1 (El Libro del Pueblo de Dios), ¿en qué región ocurrió el episodio de los demonios y los cerdos?
- 465: Según la tradición, ¿quién fue el último de los Doce apóstoles en morir?
- 514: ¿Cuál de estos nombres corresponde al autor que se presenta al comienzo de una carta del Nuevo Testamento?
- 515: ¿Con qué denominación tradicional se conoce al rico de la parábola del pobre Lázaro?
- 616: Según el Evangelio de san Juan, ¿a quién se le aparece primero Jesús después de su resurrección?
- 656: ¿Qué apóstol de los Doce fue el primero cuyo martirio narra el libro de los Hechos?
- 666: Según el Evangelio de san Juan, ¿a qué hora se encontraron Andrés y otro discípulo de Juan Bautista con Jesús?
- A24: Tras la muerte de Herodes el Grande, ¿quién quedó al frente de Judea como etnarca?
- A25: Según el Evangelio de san Marcos, ¿a qué hora crucificaron a Jesús?
- A41: Según Mateo 14,3, ¿de quién era esposa Herodías antes de unirse a Herodes Antipas?

252: se especifica la región de los gerasenos según Marcos en El Libro del Pueblo de Dios. 514: se pregunta por el nombre del autor que se presenta en la carta, sin afirmar una identidad discutida. A41: se distingue el texto de Mateo del testimonio de Josefo. Se conservan las 258 claves. Fuentes: https://press.vatican.va/archive/ESL0506/_PV7.HTM ; https://www.vatican.va/content/benedict-xvi/es/audiences/2006/documents/hf_ben-xvi_aud_20060628.html ; https://www.vatican.va/content/bibbia/es/nuovo-testamento/vangeli/matteo/capitolo-14.index.html .
