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

## Beta 0.11.5: revisión editorial de respuesta única (13/12/2026)

Se recorrieron las 258 preguntas principales y del anexo con sus cuatro opciones. Se editaron 83 fichas por ambigüedades, distractores parcialmente verdaderos, premisas que exceden lo afirmado por la fuente y algunas erratas. Se mantiene cada ID, orden e índice correcto. No constituye una certificación teológica ni una verificación documental exhaustiva de cada referencia. Se aplica al banco compartido por el juego digital y el cuadernillo. Conviene actualizar entre partidas para no cambiar el texto de una pregunta abierta o resultado guardado.

Fuentes consultadas directamente para casos destacados: [CIC 456-460](https://www.vatican.va/archive/catechism_sp/p1s2a3p1_sp.html); [CIC 632-637](https://www.vatican.va/archive/catechism_sp/p122a5p1_sp.html); [CIC 74-100](https://www.vatican.va/archive/catechism_sp/p1s1c2a2_sp.html); [Francisco, san José el carpintero](https://www.vatican.va/content/francesco/es/audiences/2022/documents/20220112-udienza-generale.html); [Mt 17](https://press.vatican.va/archive/ESL0506/_PUR.HTM); [Mt 27](https://www.vatican.va/content/bibbia/es/nuovo-testamento/vangeli/matteo/capitolo-27.index.html); [Jn 5](https://press.vatican.va/archive/ESL0506/_PWB.HTM); [Jn 12](https://www.vatican.va/content/bibbia/es/nuovo-testamento/vangeli/giovanni/capitolo-12.index.html); [Jn 20](https://www.vatican.va/archive/ESL0506/_PWQ.HTM); [Hch 5](https://www.vatican.va/archive/ESL0506/_PWW.HTM); [Hch 10](https://www.vatican.va/archive/ESL0506/_PX1.HTM). Se conservaron las referencias del banco salvo ampliaciones explícitas.

### 112
- Motivo: Objeto exacto de la promesa.
- Antes: ¿A quién le da Jesús las llaves de la Iglesia? — A. A Pedro [correcta] / B. A Juan / C. A María Magdalena / D. A Pablo
- Ahora: Según Mateo 16,19, ¿a quién le promete Jesús las llaves del Reino de los Cielos? — A. A Pedro [correcta] / B. A Juan / C. A María Magdalena / D. A Pablo

### 115
- Motivo: Delimita el canon.
- Antes: ¿Cuál no es un Evangelista? — A. Santiago [correcta] / B. Marcos / C. Mateo / D. Lucas
- Ahora: ¿Cuál de estos nombres no corresponde a un evangelista canónico? — A. Santiago [correcta] / B. Marcos / C. Mateo / D. Lucas

### 122
- Motivo: Apóstol no siempre significa miembro de los Doce.
- Antes: ¿Quién no fue uno de los apóstoles? — A. Andrés / B. Simón / C. Juan / D. Marcos [correcta]
- Ahora: ¿Quién de los siguientes no formó parte de los Doce apóstoles? — A. Andrés / B. Simón / C. Juan / D. Marcos [correcta]

### 125
- Motivo: Téktōn abarca oficios de construcción; albañil era defendible.
- Antes: ¿Qué oficio tenía San José? — A. Albañil / B. Panadero / C. Carpintero [correcta] / D. Comerciante
- Ahora: ¿Con qué oficio se identifica tradicionalmente a san José? — A. Pescador / B. Panadero / C. Carpintero [correcta] / D. Comerciante

### 131
- Motivo: Buena Noticia era defendible; precisa la definición de Revelación.
- Antes: ¿Qué es la Revelación? — A. La Buena Noticia / B. Dios que habla a los hombres [correcta] / C. Datos sobre Dios conocidos sólo por unos elegidos / D. Una imagen que es revelada
- Ahora: Según la enseñanza de la Iglesia, ¿en qué consiste la Revelación divina? — A. En conocer a Dios solamente mediante el razonamiento humano / B. Dios se da a conocer a sí mismo y su designio de salvación [correcta] / C. Datos sobre Dios reservados a unos pocos iniciados / D. Una imagen religiosa que aparece milagrosamente

### 132
- Motivo: Profetas, evangelistas y apóstoles escribieron parte de la Biblia.
- Antes: ¿Quién escribió la Biblia? — A. Autores inspirados por el Espíritu Santo [correcta] / B. Los Evangelistas y los Apóstoles / C. Los Profetas / D. Una escuela de sabios
- Ahora: ¿Qué caracteriza a todos los autores humanos de los libros de la Biblia? — A. Fueron inspirados por el Espíritu Santo [correcta] / B. Todos fueron miembros de los Doce / C. Todos fueron sacerdotes del Templo / D. Todos vivieron después de la resurrección de Jesús

### 133
- Motivo: Las otras respuestas eran partes del conjunto.
- Antes: ¿Qué es la Biblia? — A. Libros que contienen la palabra de Dios escrita [correcta] / B. Libros que narran la vida de Jesús / C. Libros de los santos apóstoles / D. Los Evangelios y los escritos de los profetas
- Ahora: ¿Cuál de estas definiciones abarca la totalidad de la Biblia? — A. Libros que contienen la palabra de Dios escrita [correcta] / B. Libros que narran la vida de Jesús / C. Libros de los santos apóstoles / D. Los Evangelios y los escritos de los profetas

### 134
- Motivo: Precisa último profeta sin negar el don profético en la Iglesia.
- Antes: San Juan Bautista era… — A. uno de los Evangelistas / B. uno de los Apóstoles / C. uno de los Discípulos de Jesús / D. el último Profeta [correcta]
- Ahora: Según el Catecismo, san Juan Bautista fue… — A. uno de los Evangelistas / B. uno de los Apóstoles / C. uno de los Discípulos de Jesús / D. el último de los profetas que prepararon la venida de Cristo [correcta]

### 142
- Motivo: No mezcla relatos ni presupone una cronología no explícita.
- Antes: ¿Quiénes fueron los primeros que adoraron a Jesús cuando nació? — A. Unos pastores [correcta] / B. Los reyes magos / C. Sus parientes / D. Las autoridades de Belén
- Ahora: Según Lucas, ¿quiénes acudieron al pesebre tras recibir el anuncio de un ángel? — A. Unos pastores [correcta] / B. Los reyes magos / C. Sus parientes / D. Las autoridades de Belén

### 143
- Motivo: Corrige errata y delimita los Doce.
- Antes: No es uno de los doce Apóstoles — A. Mateo / B. Felipe / C. Simón el Celotes / D. Lucas [correcta]
- Ahora: ¿Quién de los siguientes no fue uno de los Doce apóstoles? — A. Mateo / B. Felipe / C. Simón el Celote / D. Lucas [correcta]

### 144
- Motivo: El discípulo amado no aparece nombrado en Jn 19.
- Antes: ¿A qué apóstol le encargo Jesús el cuidado de su Santísima Madre? — A. Pedro / B. Santiago / C. Juan [correcta] / D. Felipe
- Ahora: Según la tradición cristiana, ¿con qué apóstol se identifica al discípulo a quien Jesús confió a su madre al pie de la cruz? — A. Pedro / B. Santiago / C. Juan [correcta] / D. Felipe

### 145
- Motivo: Precisión trinitaria de la Encarnación.
- Antes: ¿Qué significa la Encarnación? — A. La Redención de la Humanidad / B. La Inmaculada Concepción / C. Dios se hace hombre [correcta] / D. Dios nos perdona
- Ahora: ¿Qué significa la Encarnación? — A. La Redención de la Humanidad / B. La Inmaculada Concepción / C. El Hijo de Dios asume la naturaleza humana [correcta] / D. Dios nos perdona

### 155
- Motivo: Aclara el sujeto del regreso.
- Antes: ¿Cómo reaccionó el hermano del hijo pródigo cuando regresó a la casa de su padre? — A. Se alegró del regreso de su hermano / B. Se molestó mucho y no quiso entrar a la fiesta [correcta] / C. Se puso a trabajar / D. Se puso a discutir con su hermano
- Ahora: En la parábola del hijo pródigo, ¿cómo reaccionó el hermano mayor al regreso del menor? — A. Se alegró del regreso de su hermano / B. Se molestó mucho y no quiso entrar a la fiesta [correcta] / C. Se puso a trabajar / D. Se puso a discutir con su hermano

### 162
- Motivo: Reformulación aprobada; CIC 459 respaldaba también un distractor.
- Antes: ¿Por qué el Hijo de Dios se hizo hombre? — A. Para enseñarnos su doctrina / B. Para reconciliarnos a los hombres con Dios [correcta] / C. Para cumplir unas profecías / D. Porque quería ser nuestro modelo
- Ahora: Según el Credo niceno-constantinopolitano, ¿por qué el Hijo de Dios bajó del cielo y se hizo hombre? — A. Para establecer un reino político. / B. Por nosotros los hombres y por nuestra salvación. [correcta] / C. Para manifestarse únicamente al pueblo de Israel. / D. Para sustituir al Padre en el gobierno del mundo.

### 166
- Motivo: Distingue a Judas Iscariote de Judas Tadeo.
- Antes: ¿Qué apóstol traicionó a Jesús? — A. Juan / B. Santiago / C. Judas [correcta] / D. Pedro
- Ahora: ¿Qué apóstol traicionó a Jesús? — A. Juan / B. Santiago / C. Judas Iscariote [correcta] / D. Pedro

### 213
- Motivo: Delimita el uso de evangelista.
- Antes: ¿Cuántos son los Evangelistas? — A. Seis / B. Cuatro [correcta] / C. Tres / D. Cinco
- Ahora: ¿Cuántos evangelistas reconoce tradicionalmente la Iglesia como autores de los Evangelios canónicos? — A. Seis / B. Cuatro [correcta] / C. Tres / D. Cinco

### 223
- Motivo: Diferencia divisiones principales de clasificaciones parciales.
- Antes: ¿Cuáles partes tiene la Biblia? — A. No tiene ninguna división / B. Libros Históricos y Sapienciales / C. Antiguo y Nuevo Testamento [correcta] / D. Cuatro Evangelios y demás libros
- Ahora: ¿Cuáles son las dos grandes partes en que se divide la Biblia cristiana? — A. No tiene ninguna división / B. Libros Históricos y Sapienciales / C. Antiguo y Nuevo Testamento [correcta] / D. Cuatro Evangelios y demás libros

### 224
- Motivo: Lucas los llama malhechores, no especifica que sean ladrones.
- Antes: ¿Junto a cuántos ladrones crucificaron a Jesús? — A. Uno / B. Tres / C. Ninguno / D. Dos [correcta]
- Ahora: ¿Junto a cuántos malhechores crucificaron a Jesús según Lucas? — A. Uno / B. Tres / C. Ninguno / D. Dos [correcta]

### 232
- Motivo: La crucifixión ocurrió fuera de la ciudad.
- Antes: ¿En qué ciudad murió Jesús? — A. En Belén / B. En Nazaret / C. En Jerusalén [correcta] / D. En Betania
- Ahora: ¿En las inmediaciones de qué ciudad fue crucificado Jesús? — A. En Belén / B. En Nazaret / C. En Jerusalén [correcta] / D. En Betania

### 234
- Motivo: Distingue atribución tradicional de cuestión histórica de autoría.
- Antes: ¿Quién escribió los Evangelios? — A. Algunos Apóstoles y discípulos de Jesús [correcta] / B. Unos historiadores / C. San Pedro y San Pablo / D. Jesús
- Ahora: ¿A quiénes atribuye la tradición de la Iglesia los cuatro Evangelios canónicos? — A. Mateo, Marcos, Lucas y Juan [correcta] / B. Pedro, Pablo, Santiago y Judas / C. Mateo, Pedro, Lucas y Pablo / D. Marcos, Andrés, Felipe y Juan

### 243
- Motivo: Consolar a las hermanas era parcialmente verdadero.
- Antes: ¿Qué le sucedió a Lázaro de Betania? — A. Estuvo muy enfermo, pero Jesús lo curó / B. Resucitó cuando murió Jesús / C. Estaba ya en el sepulcro, pero Jesús lo resucitó [correcta] / D. Murió y Jesús consoló a sus hermanas
- Ahora: ¿Qué le sucedió a Lázaro de Betania? — A. Estuvo muy enfermo, pero Jesús lo curó / B. Resucitó cuando murió Jesús / C. Estaba ya en el sepulcro, pero Jesús lo resucitó [correcta] / D. Murió y permaneció en el sepulcro sin que Jesús lo resucitara

### 245
- Motivo: Distingue la ausencia de fruto de la observación sobre la estación.
- Antes: ¿Por qué Jesús maldijo a la higuera? — A. Porque no tenía hojas / B. Porque no daba fruto [correcta] / C. Porque fue plantada en un lugar santo / D. Porque no era tiempo de higos
- Ahora: Según Marcos 11,12-14, ¿qué encontró Jesús al acercarse a la higuera que después maldijo? — A. Un árbol sin hojas / B. Hojas, pero ningún fruto [correcta] / C. Una higuera recién plantada / D. Frutos amargos

### 251
- Motivo: Evita confusión con evangelios apócrifos.
- Antes: ¿Cuál de los siguientes no es un Evangelista? — A. Mateo / B. Marcos / C. Judas [correcta] / D. Lucas
- Ahora: ¿Cuál de los siguientes no da nombre a uno de los cuatro Evangelios canónicos? — A. Mateo / B. Marcos / C. Judas [correcta] / D. Lucas

### 261
- Motivo: Precisa lo afirmado por Juan.
- Antes: ¿Qué evangelista sostiene que no todo lo que dijo Jesús se encuentra en los Evangelios? — A. Juan [correcta] / B. Lucas / C. Marcos / D. Mateo
- Ahora: ¿Qué evangelista afirma que muchos otros signos de Jesús no están escritos en su libro? — A. Juan [correcta] / B. Lucas / C. Marcos / D. Mateo

### 315
- Motivo: El personaje es el señor, no un rey.
- Antes: ¿Qué ordenó hacer el rey con el talento del que sólo había recibido uno? — A. Que se lo devolvieran / B. Que se lo dieran al que tenía cinco / C. Que se lo dieran al que tenía diez [correcta] / D. No hizo ninguna indicación especial
- Ahora: En la parábola de los talentos, ¿qué ordenó hacer el señor con el talento del servidor que había recibido uno? — A. Que se lo devolvieran / B. Que se lo dieran al que tenía cinco / C. Que se lo dieran al que tenía diez [correcta] / D. No hizo ninguna indicación especial

### 316
- Motivo: Respeta el símil de Lucas y la localización de Mateo.
- Antes: ¿En qué lugar sudó Jesús sangre? — A. En el Gólgota / B. En el Cenáculo / C. En Getsemaní [correcta] / D. En el Sanedrín
- Ahora: ¿En qué lugar Jesús oró antes de su arresto, cuando Lucas describe su sudor semejante a gotas de sangre? — A. En el Gólgota / B. En el Cenáculo / C. En Getsemaní [correcta] / D. En el Sanedrín

### 323
- Motivo: Delimita el relato de Caná.
- Antes: ¿Cuál fue el primer milagro de Jesús? — A. Devolvió la vista al ciego Bartimeo / B. Resucitó a Lázaro / C. Caminó sobre las aguas / D. Convirtió el agua en vino [correcta]
- Ahora: Según el Evangelio de san Juan, ¿cuál fue el primero de los signos de Jesús? — A. Devolvió la vista al ciego Bartimeo / B. Resucitó a Lázaro / C. Caminó sobre las aguas / D. Convirtió el agua en vino [correcta]

### 336
- Motivo: Distingue filiación eterna de adopción.
- Antes: ¿Por qué decimos que Jesús es el Hijo de Dios? — A. Quería mucho a su Padre Dios / B. Fue engendrado por Dios Padre y comparte su naturaleza [correcta] / C. Todos somos hijos de Dios / D. Hacía muchos milagros
- Ahora: Según el Credo niceno-constantinopolitano, ¿qué expresa la filiación divina de Jesús? — A. Quería mucho a su Padre Dios / B. Es engendrado, no creado, y de la misma naturaleza que el Padre [correcta] / C. Todos somos hijos de Dios / D. Hacía muchos milagros

### 343
- Motivo: Pregunta por señal convenida y no toda la identificación.
- Antes: ¿Cómo reconocieron los guardias a Jesús en el huerto de los olivos? — A. Judas lo señaló entre el grupo de gente / B. Jesús estaba solo, separado del resto / C. Judas le dio un beso [correcta] / D. Porque estaba vestido de forma distinta
- Ahora: Según Mateo y Marcos, ¿qué señal había convenido Judas para identificar a Jesús durante su arresto? — A. Judas lo señaló entre el grupo de gente / B. Jesús estaba solo, separado del resto / C. Judas le dio un beso [correcta] / D. Porque estaba vestido de forma distinta

### 361
- Motivo: Los mandatos eclesiales y las definiciones conciliares eran parcialmente defendibles.
- Antes: ¿Por qué me tengo que confesar delante de un hombre quizás tan pecador como yo? — A. Porque lo manda la Iglesia / B. Porque Jesús dio ese poder a los apóstoles [correcta] / C. Porque convenía a los sacerdotes / D. Porque así lo afirmó el Concilio de Trento
- Ahora: Según Jn 20,21-23, ¿en qué se funda el ministerio de perdonar los pecados en el sacramento de la Reconciliación? — A. En que los sacerdotes no pueden pecar / B. En que Cristo confió a sus discípulos el ministerio de perdonar los pecados [correcta] / C. En que los apóstoles se atribuyeron ese poder por sí mismos / D. En que el Concilio de Trento creó el perdón sacramental sin fundamento evangélico

### 362
- Motivo: No reduce todo el período de tentación a tres episodios.
- Antes: ¿Cuántas veces fue “tentado” Jesús en el desierto por Satanás? — A. Una / B. Cinco / C. Tres [correcta] / D. Satanás no se atrevió a tentarlo
- Ahora: ¿Cuántas tentaciones concretas de Jesús en el desierto narran Mateo y Lucas? — A. Una / B. Cinco / C. Tres [correcta] / D. Satanás no se atrevió a tentarlo

### 413
- Motivo: Traducción singular del topónimo.
- Antes: ¿Qué significa Calvario? — A. Lugar de las calaveras [correcta] / B. Montaña alta / C. Lugar de sacrificio / D. Lugar de muerte
- Ahora: ¿Qué significa Calvario? — A. Lugar de la calavera [correcta] / B. Montaña alta / C. Lugar de sacrificio / D. Lugar de muerte

### 422
- Motivo: Distingue Tradición de partes y testimonios de su transmisión.
- Antes: ¿Qué es la Sagrada Tradición? — A. Creencias religiosas que se originaron en la Iglesia del I siglo / B. El Nuevo Testamento transmitido oralmente / C. Mensaje de Cristo, transmitido por los Apóstoles a la Iglesia [correcta] / D. Escritos de los Santos Padres, especialmente del I siglo
- Ahora: Según la Iglesia católica, ¿qué es la Sagrada Tradición? — A. Únicamente las costumbres religiosas surgidas después de los apóstoles / B. Solo una transmisión oral del texto del Nuevo Testamento / C. La transmisión viva de la fe recibida de Cristo y del Espíritu Santo por los apóstoles [correcta] / D. Únicamente los escritos de los Santos Padres

### 424
- Motivo: No afirma que todos huyeron; distingue tradición de texto.
- Antes: ¿Qué discípulo se quedó al pie de la cruz, mientras los demás huyeron? — A. Santo Tomás / B. San Juan [correcta] / C. San Pablo / D. San Marcos
- Ahora: Según la tradición cristiana, ¿quién era el discípulo amado que estaba al pie de la cruz junto a María? — A. Santo Tomás / B. San Juan [correcta] / C. San Pablo / D. San Marcos

### 431
- Motivo: Juan no identifica nominalmente al segundo discípulo.
- Antes: ¿Qué apóstoles acudieron primero al sepulcro el día de la resurrección? — A. Pedro y Juan [correcta] / B. Pedro, Juan y Santiago / C. Pedro y Andrés / D. Felipe y Natanael
- Ahora: Según Jn 20,1-10, ¿qué dos discípulos fueron al sepulcro tras el aviso de María Magdalena? — A. Pedro y el discípulo amado [correcta] / B. Pedro, Juan y Santiago / C. Pedro y Andrés / D. Felipe y Natanael

### 432
- Motivo: Distingue el nombre litúrgico del sentido común.
- Antes: ¿A quiénes conocemos como «los inocentes»? — A. Gente que no cometió pecado / B. Unos niños puros / C. Personas ingenuas / D. Los niños asesinados por Herodes [correcta]
- Ahora: ¿A quiénes conmemora la Iglesia con el nombre de Santos Inocentes? — A. Gente que no cometió pecado / B. Unos niños puros / C. Personas ingenuas / D. Los niños asesinados por Herodes [correcta]

### 433
- Motivo: El gnosticismo no es una única secta.
- Antes: ¿Qué son los gnósticos? — A. Los sabios de Grecia / B. Una congregación religiosa / C. Una secta esotérica [correcta] / D. Un grupo sacerdotal judío
- Ahora: ¿Qué se entiende por gnosticismo en el contexto de los primeros siglos cristianos? — A. Los sabios de Grecia / B. Una congregación religiosa / C. Diversas corrientes que atribuían a un conocimiento especial un papel decisivo en la salvación [correcta] / D. Un grupo sacerdotal judío

### 434
- Motivo: La Biblia sola era una respuesta parcialmente verdadera.
- Antes: ¿Dónde se encuentra la Revelación? — A. En los profetas / B. En la Biblia / C. En la Biblia y en la Tradición [correcta] / D. En los Evangelios
- Ahora: Según Dei Verbum 9-10, ¿qué dos realidades constituyen juntas el único depósito sagrado de la Palabra de Dios? — A. Los profetas y las costumbres populares / B. La Biblia y los escritos apócrifos / C. La Sagrada Escritura y la Sagrada Tradición [correcta] / D. Los Evangelios y las revelaciones privadas

### 461
- Motivo: Evita que enfermedad se interprete como categoría general del relato.
- Antes: En la región de Tiro y Sidón, una mujer cananea le pide un milagro. ¿Qué le pide? — A. Que sane a su hija de una enfermedad / B. Que libre a su hija de un demonio [correcta] / C. Que resucite a su hijo / D. Que resucite a su hija
- Ahora: En la región de Tiro y Sidón, una mujer cananea le pide un milagro. ¿Qué le pide? — A. Que cure a su hija de una fiebre / B. Que libre a su hija de un demonio [correcta] / C. Que resucite a su hijo / D. Que resucite a su hija

### 463
- Motivo: Corrige cierre de comillas.
- Antes: Jesús dijo: «Bienaventurados los que trabajan por la paz, porque..." — A. …ellos serán llamados hijos de Dios [correcta] / B. …ellos heredarán la tierra / C. …verán a Dios / D. …ellos serán consolados
- Ahora: Jesús dijo: «Bienaventurados los que trabajan por la paz, porque…» — A. …ellos serán llamados hijos de Dios [correcta] / B. …ellos heredarán la tierra / C. …verán a Dios / D. …ellos serán consolados

### 516
- Motivo: Predicar a todas las gentes no era inequívocamente falso.
- Antes: ¿Por qué San Pablo es llamado el Apóstol de los Gentiles? — A. Porque predicó a todas las gentes / B. Porque predicó a la tribu de los Gentiles / C. Porque inculcó los buenos modales / D. Porque predicó a los no judíos [correcta]
- Ahora: ¿A quiénes designa la palabra «gentiles» en el título de san Pablo, Apóstol de los Gentiles? — A. A los habitantes de Jerusalén exclusivamente / B. A una tribu particular llamada los Gentiles / C. A quienes ejercían cargos sacerdotales en el Templo / D. A los pueblos no judíos [correcta]

### 531
- Motivo: Ambas opciones describían crucifixión; contrapone las posturas.
- Antes: Según la Tradición, ¿cómo murió San Pedro? — A. Crucificado como Jesús / B. Crucificado boca abajo [correcta] / C. Decapitado / D. Apedreado
- Ahora: Según la Tradición, ¿cómo murió San Pedro? — A. Crucificado con la cabeza hacia arriba / B. Crucificado boca abajo [correcta] / C. Decapitado / D. Apedreado

### 532
- Motivo: Otros discípulos también dudaron; precisa el episodio.
- Antes: ¿Qué apóstol no creía en la resurrección de Jesús? — A. Tomás [correcta] / B. Tadeo / C. Santiago / D. Andrés
- Ahora: Según Jn 20,24-29, ¿qué apóstol exigió ver las heridas de Jesús para creer en su resurrección? — A. Tomás [correcta] / B. Tadeo / C. Santiago / D. Andrés

### 534
- Motivo: No reduce gnosticismo a una sola secta; distingue canon.
- Antes: ¿Qué es el Evangelio de Judas? — A. Un libro escrito por Judas Iscariote / B. Un escrito de una secta gnóstica [correcta] / C. Una epístola de Judas Tadeo / D. Un libro no conocido del Evangelio
- Ahora: ¿Qué es el Evangelio de Judas? — A. Un libro escrito por Judas Iscariote / B. Un escrito apócrifo asociado a corrientes gnósticas antiguas [correcta] / C. Una epístola de Judas Tadeo / D. Un quinto Evangelio canónico

### 542
- Motivo: La frase sobre los hijos exentos pertenece al relato; pregunta por la instrucción concreta.
- Antes: ¿Qué hizo Jesús cuando se les acercaron para cobrarles el impuesto (el didracma)? — A. Dijo: «Denle al César lo que es del César, y a Dios lo que es de Dios» / B. Le pidió a Judas que pagara el impuesto de todos ellos / C. No pagó el impuesto, pues dijo: «los hijos están exentos». / D. Le pidió a Pedro que vaya al mar y pesque un pez [correcta]
- Ahora: Según Mateo 17,24-27, ¿qué le indicó Jesús a Pedro que hiciera para obtener la moneda con que pagar el impuesto del Templo? — A. Que recaudara dinero de los discípulos / B. Que pidiera un préstamo a Judas / C. Que vendiera sus redes / D. Que fuera al mar y pescara un pez [correcta]

### 551
- Motivo: La esposa también consideró justo a Jesús; delimita la experiencia.
- Antes: ¿Por qué la mujer de Poncio Pilato le pedía a éste que dejara libre a Jesús? — A. Porque tenía compasión de Él / B. Porque así lo había visto en sueños [correcta] / C. Porque era discípula de Jesús / D. Porque se daba cuenta de que era inocente
- Ahora: Según Mateo 27,19, ¿qué experiencia llevó a la esposa de Pilato a intervenir en favor de Jesús? — A. Una conversación con Jesús en el Templo / B. Un sueño en el que sufrió mucho a causa de Jesús [correcta] / C. Una visita de María a su casa / D. Una carta de los discípulos

### 552
- Motivo: Juan no afirma que las visitas nocturnas fueran habituales.
- Antes: ¿Cómo se llamó el discípulo de Jesús que solía visitarlo de noche? — A. Nicodemo [correcta] / B. Simón de Cirene / C. Natanael / D. José de Arimatea
- Ahora: Según Jn 3,1-2, ¿cómo se llamaba el fariseo que visitó a Jesús de noche? — A. Nicodemo [correcta] / B. Simón de Cirene / C. Natanael / D. José de Arimatea

### 553
- Motivo: No supone amistad previa no indicada en el texto.
- Antes: Felipe, apóstol del Señor, llamó a un amigo suyo para que también siga a Jesús. ¿A quién llamó? — A. Bartimeo / B. Santiago / C. Andrés / D. Natanael [correcta]
- Ahora: Según Jn 1,43-51, ¿a quién invitó el apóstol Felipe a conocer a Jesús? — A. Bartimeo / B. Santiago / C. Andrés / D. Natanael [correcta]

### 555
- Motivo: Distingue escena de alusión y final largo de Marcos.
- Antes: En cuál de los siguientes textos no se narra la Ascensión del Señor? — A. Evangelio según San Marcos / B. Evangelio según San Lucas / C. Hechos de los Apóstoles / D. Evangelio según San Juan [correcta]
- Ahora: ¿En cuál de estos textos no se narra una escena de la Ascensión del Señor, aunque se aluda a su subida al Padre? — A. Evangelio según san Marcos (final largo) / B. Evangelio según San Lucas / C. Hechos de los Apóstoles / D. Evangelio según San Juan [correcta]

### 561
- Motivo: Distingue Belén de Judea de otras localidades homónimas.
- Antes: ¿A qué tribu pertenecía la ciudad de Belén? — A. José / B. Judá [correcta] / C. Benjamín / D. Leví
- Ahora: ¿En el territorio de qué tribu se encontraba Belén de Judea? — A. José / B. Judá [correcta] / C. Benjamín / D. Leví

### 562
- Motivo: Hechos no narra la muerte de Pablo.
- Antes: ¿Cómo murió San Pablo? — A. Decapitado [correcta] / B. Apedreado / C. Crucificado / D. De anciano
- Ahora: Según la tradición cristiana, ¿cómo murió san Pablo? — A. Decapitado [correcta] / B. Apedreado / C. Crucificado / D. De anciano

### 613
- Motivo: Hechos 5 se refiere a los apóstoles; no específicamente a Pedro y Juan.
- Antes: ¿Quién defiende a San Pedro y a San Juan frente al Sanedrín? — A. Ananías / B. Nicodemo / C. José de Arimatea / D. Gamaliel [correcta]
- Ahora: Según Hch 5,34-39, ¿qué doctor de la Ley aconsejó al Sanedrín dejar en libertad a los apóstoles? — A. Ananías / B. Nicodemo / C. José de Arimatea / D. Gamaliel [correcta]

### 623
- Motivo: Distingue tradición y Evangelios canónicos.
- Antes: ¿Cómo se llamaba el abuelo materno de Jesús? — A. Jacob / B. Simón / C. Joaquín [correcta] / D. José
- Ahora: Según la tradición cristiana, ¿cómo se llamaba el padre de María, abuelo materno de Jesús? — A. Jacob / B. Simón / C. Joaquín [correcta] / D. José

### 626
- Motivo: Distingue identificación tradicional de nombres en los relatos.
- Antes: ¿Con qué otro nombre es conocido el apóstol y evangelista Mateo? — A. Saulo / B. Leví [correcta] / C. Marcos / D. Tadeo
- Ahora: ¿Con qué personaje llamado por Jesús en Marcos y Lucas identifica la tradición al apóstol y evangelista Mateo? — A. Saulo / B. Leví [correcta] / C. Marcos / D. Tadeo

### 632
- Motivo: No afirma una primacía cronológica no demostrable.
- Antes: ¿Dónde mencionó por primera vez Jesús que teníamos que «comer su carne» para tener vida eterna? — A. En el Cenáculo durante la Última Cena / B. En Cafarnaúm [correcta] / C. En el Monte Tabor, al transfigurarse / D. En el Cenáculo el día de su Resurrección
- Ahora: Según Jn 6,48-59, ¿dónde pronunció Jesús el discurso en el que habló de comer su carne para tener vida eterna? — A. En el Cenáculo durante la Última Cena / B. En Cafarnaúm [correcta] / C. En el Monte Tabor, al transfigurarse / D. En el Cenáculo el día de su Resurrección

### 634
- Motivo: Distingue al apóstol de Felipe el evangelizador.
- Antes: ¿De dónde era natural Felipe? — A. Betsaida [correcta] / B. Cafarnaúm / C. Nazaret / D. Arimatea
- Ahora: Según Jn 1,44, ¿de dónde era natural el apóstol Felipe? — A. Betsaida [correcta] / B. Cafarnaúm / C. Nazaret / D. Arimatea

### 642
- Motivo: Delimita al relato de Lucas.
- Antes: ¿Dónde se produjo la Ascensión? — A. Cerca de Belén / B. Cerca de Nazaret / C. Cerca de Betania [correcta] / D. Cerca de Galilea
- Ahora: Según Lc 24,50-53, ¿cerca de qué localidad se produjo la Ascensión? — A. Cerca de Belén / B. Cerca de Nazaret / C. Cerca de Betania [correcta] / D. Cerca de Galilea

### 644
- Motivo: Legión expresa pluralidad de espíritus.
- Antes: ¿Cómo se llamaba el demonio a quien Jesús preguntó su nombre? — A. Lucifer / B. Legión [correcta] / C. Belcebú / D. Satanás
- Ahora: ¿Qué nombre recibió Jesús como respuesta al preguntar al espíritu impuro cómo se llamaba, según Mc 5,9? — A. Lucifer / B. Legión [correcta] / C. Belcebú / D. Satanás

### 651
- Motivo: Juan no fecha expresamente el encuentro en Domingo de Ramos.
- Antes: El Domingo de Ramos, unos extranjeros le pidieron a Felipe hablar con Jesús, ¿de qué nacionalidad eran? — A. Griegos [correcta] / B. Fenicios / C. Egipcios / D. Romanos
- Ahora: En Jn 12,20-22, después del relato de la entrada de Jesús en Jerusalén, ¿de qué pueblo eran quienes pidieron a Felipe ver a Jesús? — A. Griegos [correcta] / B. Fenicios / C. Egipcios / D. Romanos

### 652
- Motivo: Delimita Marcos; otras fuentes ofrecen otros motivos.
- Antes: ¿Por qué Herodes encarceló a Juan el Bautista? — A. Porque predicaba sin su consentimiento / B. Porque criticaba al rey por estar conviviendo con su cuñada [correcta] / C. Por temor a que los romanos intervinieran en su gobierno / D. Porque criticaba la política injusta del rey
- Ahora: Según Mc 6,17-20, ¿por qué Herodes Antipas había encarcelado a Juan el Bautista? — A. Porque predicaba sin su consentimiento / B. Porque criticaba al rey por estar conviviendo con su cuñada [correcta] / C. Por temor a que los romanos intervinieran en su gobierno / D. Porque criticaba la política injusta del rey

### 661
- Motivo: Nicea es el primer concilio ecuménico; diferencia categorías.
- Antes: ¿Dónde se organizó el primer concilio de la Iglesia? — A. Jerusalén [correcta] / B. Roma / C. Nicea / D. Corinto
- Ahora: ¿En qué ciudad se celebró la reunión apostólica narrada en Hch 15, conocida como concilio de los Apóstoles? — A. Jerusalén [correcta] / B. Roma / C. Nicea / D. Corinto

### 663
- Motivo: Jesús hace otra petición más tarde; delimita el momento.
- Antes: ¿Qué le pidió Jesús a la Samaritana? — A. Solo conversó con ella / B. Que le diera de comer / C. Que traiga a su hermano / D. Que le diera de beber [correcta]
- Ahora: Según Jn 4,7, ¿qué le pidió Jesús a la samaritana al comenzar el diálogo? — A. Solo conversó con ella / B. Que le diera de comer / C. Que traiga a su hermano / D. Que le diera de beber [correcta]

### 664
- Motivo: Lucas tiene cuatro y Mateo admite otras enumeraciones.
- Antes: ¿Cuántas son las bienaventuranzas? — A. Cuatro / B. Cinco / C. Diez / D. Ocho [correcta]
- Ahora: ¿Cuántas bienaventuranzas de Mateo 5 enumera el Catecismo en el numeral 1716? — A. Cuatro / B. Cinco / C. Diez / D. Ocho [correcta]

### A1
- Motivo: Seno de Abraham y limbo de los padres pueden designar una misma realidad; el CIC usa Sheol/Hades.
- Antes: ¿Cuáles son los «infiernos» a los que descendió Jesús después de su muerte? — A. El infierno de Satanás / B. El Purgatorio / C. El «Seno de Abraham» [correcta] / D. El Limbo
- Ahora: Según el CIC 633, ¿cómo llama la Escritura a la morada de los muertos a la que descendió Cristo? — A. La gehena de los condenados / B. El Purgatorio / C. El Sheol o Hades [correcta] / D. El paraíso terrestre

### A2
- Motivo: Distingue explicación bíblica de etimología.
- Antes: ¿Qué significa Abraham? — A. Padre de la religión / B. Padre de muchas naciones [correcta] / C. Padre anciano / D. Dios añadirá
- Ahora: Según Gn 17,5, ¿qué significado da el relato bíblico al cambio de nombre de Abrán por Abraham? — A. Padre de la religión / B. Padre de muchas naciones [correcta] / C. Padre anciano / D. Dios añadirá

### A4
- Motivo: Los relatos usan horas antiguas aproximadas.
- Antes: ¿A qué hora murió Jesús? — A. A la hora sexta / B. A la hora nona [correcta] / C. A la hora décima / D. A la hora tercia
- Ahora: Según los Evangelios sinópticos, ¿en torno a qué hora murió Jesús? — A. A la hora sexta / B. A la hora nona [correcta] / C. A la hora décima / D. A la hora tercia

### A5
- Motivo: La pertenencia al canon es el criterio inequívoco.
- Antes: ¿Qué son los Evangelios Apócrifos? — A. Son libros déutero canónicos / B. Evangelios de la Infancia de Jesús / C. Evangelios escritos por María Magdalena / D. Libros sobre Cristo, pero no reconocidos como revelados [correcta]
- Ahora: ¿Qué caracteriza a los evangelios apócrifos? — A. Son libros deuterocanónicos del Antiguo Testamento / B. Todos narran exclusivamente la infancia de Jesús / C. Todos fueron escritos por María Magdalena / D. Son escritos que reciben el nombre de evangelios pero no forman parte del canon bíblico [correcta]

### A6
- Motivo: Precisa los relatos y corrige acento.
- Antes: ¿Qué paso en Betania, en la casa de Simón el leproso? — A. Jesús lo curó de la lepra / B. Jesús curó a la hija de Simón / C. Jesús sanó a la suegra de Simón / D. Una mujer lo ungió con un perfume caro [correcta]
- Ahora: ¿Qué pasó en Betania, en la casa de Simón el leproso, según Mateo y Marcos? — A. Jesús lo curó de la lepra / B. Jesús curó a la hija de Simón / C. Jesús sanó a la suegra de Simón / D. Una mujer lo ungió con un perfume caro [correcta]

### A7
- Motivo: Lucas señala el sexto mes de embarazo; no fechas exactas.
- Antes: ¿Cuánto le llevaba San Juan Bautista a Jesús? — A. Seis meses [correcta] / B. Un año / C. Tres meses / D. Nueve meses
- Ahora: Según la cronología del relato de Lucas 1, ¿qué diferencia de edad aproximada había entre Juan Bautista y Jesús? — A. Seis meses [correcta] / B. Un año / C. Tres meses / D. Nueve meses

### A8
- Motivo: Juan no afirma que fuera paralítico durante 38 años.
- Antes: ¿Cuántos años llevaba paralítico el hombre que estaba junto a la piscina Probática y que Jesús curó? — A. 40 / B. 38 [correcta] / C. 28 / D. 12
- Ahora: Según Jn 5,5, ¿cuántos años llevaba enfermo el hombre que Jesús curó junto a la piscina de Betesda (Probática)? — A. 40 / B. 38 [correcta] / C. 28 / D. 12

### A12
- Motivo: Evita una sucesión lineal que omite a Isbaal.
- Antes: ¿Quién fue el tercer rey de Israel? — A. Roboam / B. Salomón [correcta] / C. David / D. Saúl
- Ahora: ¿Quién sucedió a David como rey de Israel antes de la división del reino? — A. Roboam / B. Salomón [correcta] / C. David / D. Saúl

### A16
- Motivo: Precisa el episodio sin calificar su adhesión posterior.
- Antes: ¿Cómo se llamó el cristiano que quiso comprar con dinero el poder de los Apóstoles? — A. Esteban / B. Cornelio / C. Felipe / D. Simón [correcta]
- Ahora: Según Hch 8,18-24, ¿cómo se llamaba el hombre que ofreció dinero a los apóstoles para obtener su poder? — A. Esteban / B. Cornelio / C. Felipe / D. Simón [correcta]

### A17
- Motivo: Delimita la cronología de Lucas.
- Antes: ¿Cuándo inició San Juan Bautista su predicación? — A. En el año quinto del imperio de Tiberio César / B. En el año decimoquinto del imperio de Tiberio César [correcta] / C. En el año décimo del imperio de Tiberio César / D. En el año vigésimo del imperio de Tiberio César
- Ahora: Según Lc 3,1-6, ¿en qué año del gobierno de Tiberio comenzó la predicación de Juan Bautista? — A. En el año quinto del imperio de Tiberio César / B. En el año decimoquinto del imperio de Tiberio César [correcta] / C. En el año décimo del imperio de Tiberio César / D. En el año vigésimo del imperio de Tiberio César

### A26
- Motivo: Corrige construcción interrogativa.
- Antes: ¿La esposa de Isaac se llamó? — A. Rebeca [correcta] / B. Sara / C. Judith / D. Teresa
- Ahora: ¿Cómo se llamaba la esposa de Isaac? — A. Rebeca [correcta] / B. Sara / C. Judith / D. Teresa

### A27
- Motivo: Pedro ordenó bautizarlos; no se dice quién administró personalmente el bautismo.
- Antes: ¿Cómo se llama el centurión que fue bautizado por San Pedro y recibió el Espíritu Santo con su familia? — A. Cornelio [correcta] / B. Flavio Josefo / C. Festos / D. Aurelio
- Ahora: ¿Cómo se llamaba el centurión que recibió el Espíritu Santo junto a los suyos y cuyo bautismo ordenó san Pedro? — A. Cornelio [correcta] / B. Flavio Josefo / C. Festo / D. Aurelio

### A28
- Motivo: Evita una clasificación absoluta sobre quién fue profeta.
- Antes: No es uno de los profetas — A. Ezequías [correcta] / B. Oseas / C. Isaías / D. Jeremías
- Ahora: ¿Cuál de los siguientes nombres no da título a un libro profético del Antiguo Testamento? — A. Ezequías [correcta] / B. Oseas / C. Isaías / D. Jeremías

### A31
- Motivo: Ausencia de un nombre no demuestra que no acudiera.
- Antes: ¿Quién de las siguientes mujeres no acudió, muy de mañana, el día de la resurrección al sepulcro? — A. María Magdalena / B. Salomé / C. María la de Santiago / D. María de Betania [correcta]
- Ahora: Según Mc 16,1, ¿cuál de estas mujeres no figura entre las que compraron aromas para ir al sepulcro? — A. María Magdalena / B. Salomé / C. María la de Santiago / D. María de Betania [correcta]

### A32
- Motivo: Marcos no identifica a ambos hijos como cristianos.
- Antes: ¿Cómo se llamaba el padre de los cristianos Alejandro y Rufo? — A. Cornelio / B. Cipriano / C. Simón [correcta] / D. Rubén
- Ahora: Según Mc 15,21, ¿cómo se llamaba el padre de Alejandro y Rufo? — A. Cornelio / B. Cipriano / C. Simón de Cirene [correcta] / D. Rubén

### A33
- Motivo: Otros tres tampoco fueron elegidos; precisa el candidato real.
- Antes: Para sustituir a Judas los Apóstoles eligieron entre dos candidatos. ¿Quién no resultó elegido? — A. Juan / B. José [correcta] / C. Simón / D. Pablo
- Ahora: Según Hch 1,23-26, ¿quién fue el otro candidato propuesto junto a Matías para sustituir a Judas Iscariote? — A. Juan / B. José Barsabás, llamado Justo [correcta] / C. Simón / D. Pablo

### A36
- Motivo: Evita omitir al rival Isbaal en la transición.
- Antes: ¿Quién fue el segundo rey de Israel? — A. Herodes / B. Saúl / C. David [correcta] / D. Salomón
- Ahora: ¿Quién, tras reinar primero en Judá, fue reconocido como rey por todas las tribus de Israel? — A. Herodes / B. Saúl / C. David [correcta] / D. Salomón

### A40
- Motivo: Juan narra también interrogatorio ante Anás.
- Antes: ¿Quién era el Sumo Sacerdote que juzgó a Jesús? — A. Anás / B. Gamaliel / C. Ananías / D. Caifás [correcta]
- Ahora: Según Mt 26,57-68, ¿a qué sumo sacerdote llevaron a Jesús para comparecer ante el Sanedrín? — A. Anás / B. Gamaliel / C. Ananías / D. Caifás [correcta]

### A41
- Motivo: El distractor Herodes era genérico y podía referir a Filipo.
- Antes: Según Mateo 14,3, ¿de quién era esposa Herodías antes de unirse a Herodes Antipas? — A. La esposa de Herodes / B. La esposa de Salomón / C. La esposa de Filipo [correcta] / D. La esposa de Pilato
- Ahora: Según Mateo 14,3, ¿de quién era esposa Herodías antes de unirse a Herodes Antipas? — A. La esposa de Herodes el Grande / B. La esposa de Salomón / C. La esposa de Filipo [correcta] / D. La esposa de Pilato

### A42
- Motivo: Distingue denominación antigua del Estado moderno.
- Antes: El diácono Felipe, movido por el Espíritu Santo, convirtió a un eunuco. ¿De qué país era? — A. Etiopía [correcta] / B. Egipto / C. Líbano / D. Samaria
- Ahora: Según Hch 8,26-40, ¿de qué región o reino procedía el funcionario de la reina Candace? — A. Etiopía (el antiguo reino de Kush) [correcta] / B. Egipto / C. Líbano / D. Samaria

## Beta 0.11.6: pregunta 354

- El autor observó que Juan Bautista bautizaba también en otros lugares. Jn 1,28 menciona Betania al otro lado del Jordán y Jn 3,23, Enón cerca de Salim.
- Mar de Galilea y Tiberíades designan el mismo lago (Jn 6,1). Se sustituyen ambos distractores por Nilo y Tigris, se conserva Éufrates y se delimita el enunciado a Marcos.
- Nueva pregunta: ¿En qué río bautizaba san Juan Bautista según el Evangelio de Marcos?
- Opciones: En el río Nilo / En el río Éufrates / En el río Tigris / En el río Jordán. Correcta: En el río Jordán.
- Explicación: Juan bautizaba como signo de conversión, preparando la venida de Cristo. Aunque los sinópticos destacan el Jordán, el Evangelio de Juan menciona también Betania, al otro lado del Jordán, y Enón, cerca de Salim, donde había abundante agua.
- Referencias: Mt 3,5-6; Mc 1,4-9; Jn 1,28; 3,23.
- Se conserva el ID, el índice correcto y las otras 257 preguntas.

## Beta 0.11.7: equivalencia semántica y solapamiento de opciones

Segunda revisión editorial de las 258 fichas (216 principales, 42 de anexo), considerando las seis parejas de opciones por ficha: tres correcta-distractor y tres distractor-distractor, 1548 parejas posibles en total. Se distinguen equivalencia estricta (sinónimos, nombres alternativos, mismo referente) y solapamiento contextual (subconjuntos, respuestas genéricas que engloban otras). Se modifican 16 fichas, incluidas precisiones de enunciado. Se mantienen identificadores, índices correctos y total de preguntas. Las pruebas de código verifican estructura y casos conocidos; no certifican equivalencia semántica universal ni sustituyen la revisión editorial. No se eliminan preguntas distintas sobre un mismo tema, ni se prohíben palabras compartidas entre opciones cuando designan alternativas distintas.

Fuentes verificadas para casos destacados: [Mt 25,14-30](https://www.vatican.va/archive/ESL0506/_PUZ.HTM), [CIC 436](https://www.vatican.va/archive/catechism_sp/p1s2c2a2_sp.html), [CIC 2514-2533](https://www.vatican.va/archive/catechism_sp/p3s2c2a9_sp.html), [Compendio del Catecismo, fórmula catequética](https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_sp.html), [Mt 12,24-26](https://www.vatican.va/content/bibbia/es/nuovo-testamento/vangeli/matteo/capitolo-12.index.html). No se ha cotejado documentalmente cada una de las 1548 parejas con fuentes independientes.

### 116
- Motivo: Pedro aparece solo y acompañado de Pablo: opciones parcialmente superpuestas. Se distingue el fundador de personajes históricos.
- Antes: ¿Quién fundó la Iglesia Católica? — San Pedro / Cristo / Constantino, el Emperador / San Pedro y San Pablo
- Ahora: Según la doctrina católica, ¿quién fundó la Iglesia? — San Pedro / Cristo / Constantino, el Emperador / El emperador Teodosio I
- Correcta: Cristo

### 145
- Motivo: Redención y perdón se solapan como efectos salvíficos; se sustituye el distractor genérico por otro acontecimiento distinto.
- Antes: ¿Qué significa la Encarnación? — La Redención de la Humanidad / La Inmaculada Concepción / El Hijo de Dios asume la naturaleza humana / Dios nos perdona
- Ahora: ¿Qué significa la Encarnación? — La Redención de la Humanidad / La Inmaculada Concepción / El Hijo de Dios asume la naturaleza humana / La Ascensión del Señor
- Correcta: El Hijo de Dios asume la naturaleza humana

### 152
- Motivo: No desear la mujer del prójimo y no consentir pensamientos ni deseos impuros se solapan como formulaciones del noveno mandamiento.
- Antes: ¿Cuál es el décimo mandamiento de la Ley de Dios? — No codiciarás los bienes ajenos / No desearás la mujer de tu prójimo / No consentirás pensamientos ni deseos impuros / No levantarás falsos testimonios ni mentirás
- Ahora: Según la fórmula catequética católica, ¿cuál es el décimo mandamiento de la Ley de Dios? — No codiciarás los bienes ajenos / Santificar las fiestas / No consentirás pensamientos ni deseos impuros / No levantarás falsos testimonios ni mentirás
- Correcta: No codiciarás los bienes ajenos

### 225
- Motivo: La obligación de oír misa forma parte de santificar las fiestas, aunque las fórmulas sean de conjuntos distintos de mandamientos. Se evita el solapamiento.
- Antes: ¿Cuál es el tercer mandamiento de la Ley de Dios? — Santificar las fiestas / Oír Misa entera domingos y fiestas de guardar / No tomarás el nombre de Dios en vano / Honrarás a tu padre y a tu madre
- Ahora: Según la fórmula catequética católica, ¿cuál es el tercer mandamiento de la Ley de Dios? — Santificar las fiestas / No hurtarás / No tomarás el nombre de Dios en vano / Honrarás a tu padre y a tu madre
- Correcta: Santificar las fiestas

### 315
- Motivo: El servidor que recibió cinco talentos fue el que llegó a tener diez (Mt 25,16.20.28). Se distingue al destinatario de la respuesta correcta y se precisan las cantidades finales.
- Antes: En la parábola de los talentos, ¿qué ordenó hacer el señor con el talento del servidor que había recibido uno? — Que se lo devolvieran / Que se lo dieran al que tenía cinco / Que se lo dieran al que tenía diez / No hizo ninguna indicación especial
- Ahora: En la parábola de los talentos, ¿qué ordenó hacer el señor con el talento del servidor que había recibido uno? — Que lo guardaran en el tesoro del señor / Que se lo dieran al que tenía cuatro talentos / Que se lo dieran al que tenía diez talentos / Que lo repartieran entre todos los servidores
- Correcta: Que se lo dieran al que tenía diez talentos

### 325
- Motivo: Pedir curación y suplicar de rodillas podían describir una misma petición; se distinguen acciones concretas.
- Antes: ¿Cómo pensaba curarse la mujer hemorroísa? — Pidiéndole a Jesús que ordene su curación / Tan solo tocándole el borde de su vestidura / Suplicándole de rodillas su curación / Pidiéndole a Jesús que le imponga las manos
- Ahora: ¿Cómo pensaba curarse la mujer hemorroísa? — Enviando a un mensajero para pedir su curación / Tan solo tocándole el borde de su vestidura / Pidiéndole que la curara a distancia / Pidiéndole a Jesús que le imponga las manos
- Correcta: Tan solo tocándole el borde de su vestidura

### 332
- Motivo: Enemistarse y aumentar la desconfianza describían un deterioro semejante de la relación.
- Antes: El día que murió Jesús, ¿qué ocurrió entre Pilato y Herodes? — se enemistaron mucho / se hicieron amigos / se intercambiaron prisioneros / aumentó la desconfianza mutua
- Ahora: Según Lc 23,12, ¿qué ocurrió entre Pilato y Herodes aquel día? — se enemistaron mucho / se hicieron amigos / se intercambiaron prisioneros / Acordaron repartirse el territorio de Judea
- Correcta: se hicieron amigos

### 355
- Motivo: Mesías y Cristo significan ungido (CIC 436); eran dos distractores equivalentes de una pregunta negativa.
- Antes: De los nombres siguientes, ¿cuál no corresponde a Jesús? — Emmanuel / Mesías / Cristo / Elías
- Ahora: ¿Cuál de estos nombres o títulos no corresponde a Jesús en los Evangelios? — Emmanuel / Mesías / Hijo del Hombre / Elías
- Correcta: Elías

### 356
- Motivo: La pareja Pedro y Juan era un subconjunto del grupo correcto; se pide el grupo completo y se ofrecen cuatro tríos.
- Antes: ¿Qué apóstoles presenciaron la Transfiguración del Señor? — Pedro y Juan / Pedro, Santiago y Juan / Pedro, Andrés y Juan / Andrés, Pedro y Santiago
- Ahora: ¿Qué grupo de tres apóstoles presenció la Transfiguración del Señor? — Pedro, Felipe y Juan / Pedro, Santiago y Juan / Pedro, Andrés y Juan / Andrés, Pedro y Santiago
- Correcta: Pedro, Santiago y Juan

### 414
- Motivo: Dar todos los bienes a los pobres y venderlos para darlos a los pobres describían prácticamente la misma renuncia patrimonial.
- Antes: ¿Cuál fue una de las promesas que le hizo Zaqueo al Señor? — Dar todos sus bienes a los pobres / Dar la mitad de sus bienes a los pobres / Devolver el doble de lo que había defraudado / Vender todo, darlo a los pobres y seguirlo
- Ahora: ¿Cuál fue una de las promesas que le hizo Zaqueo al Señor? — Dar todos sus bienes a los pobres / Dar la mitad de sus bienes a los pobres / Devolver el doble de lo que había defraudado / Abandonar su oficio de recaudador de impuestos
- Correcta: Dar la mitad de sus bienes a los pobres

### 431
- Motivo: Un distractor incluía a los dos discípulos correctos más un tercero; todas las opciones deben ser parejas.
- Antes: Según Jn 20,1-10, ¿qué dos discípulos fueron al sepulcro tras el aviso de María Magdalena? — Pedro y el discípulo amado / Pedro, Juan y Santiago / Pedro y Andrés / Felipe y Natanael
- Ahora: Según Jn 20,1-10, ¿qué dos discípulos fueron al sepulcro tras el aviso de María Magdalena? — Pedro y el discípulo amado / Santiago y Juan / Pedro y Andrés / Felipe y Natanael
- Correcta: Pedro y el discípulo amado

### 432
- Motivo: Las expresiones niños puros e inocentes sin pecado se solapaban con el título y entre sí. Se ofrecen grupos distintos de niños en los relatos bíblicos.
- Antes: ¿A quiénes conmemora la Iglesia con el nombre de Santos Inocentes? — Gente que no cometió pecado / Unos niños puros / Personas ingenuas / Los niños asesinados por Herodes
- Ahora: ¿A quiénes conmemora la Iglesia con el nombre de Santos Inocentes? — Los niños que Jesús bendijo durante su ministerio / Los niños hebreos perseguidos por el faraón en Egipto / Los niños que aclamaron a Jesús en el Templo / Los niños asesinados por Herodes
- Correcta: Los niños asesinados por Herodes

### 632
- Motivo: Dos distractores designaban el mismo Cenáculo con distintas fechas, pese a preguntar dónde. Se ofrecen cuatro lugares distintos.
- Antes: Según Jn 6,48-59, ¿dónde pronunció Jesús el discurso en el que habló de comer su carne para tener vida eterna? — En el Cenáculo durante la Última Cena / En Cafarnaúm / En el Monte Tabor, al transfigurarse / En el Cenáculo el día de su Resurrección
- Ahora: Según Jn 6,48-59, ¿dónde pronunció Jesús el discurso en el que habló de comer su carne para tener vida eterna? — En el Cenáculo de Jerusalén / En Cafarnaúm / En el monte de los Olivos / En la sinagoga de Nazaret
- Correcta: En Cafarnaúm

### 644
- Motivo: Lucifer, Satanás y Belcebú pueden identificarse entre sí en interpretaciones cristianas; se emplean nombres bíblicos distintos sin exigir una clasificación demonológica.
- Antes: ¿Qué nombre recibió Jesús como respuesta al preguntar al espíritu impuro cómo se llamaba, según Mc 5,9? — Lucifer / Legión / Belcebú / Satanás
- Ahora: ¿Qué nombre recibió Jesús como respuesta al preguntar al espíritu impuro cómo se llamaba, según Mc 5,9? — Abadón / Legión / Asmodeo / Azazel
- Correcta: Legión

### 652
- Motivo: Criticar una unión matrimonial del rey podía quedar incluido en la crítica genérica de su política injusta; se concreta la alternativa.
- Antes: Según Mc 6,17-20, ¿por qué Herodes Antipas había encarcelado a Juan el Bautista? — Porque predicaba sin su consentimiento / Porque criticaba al rey por estar conviviendo con su cuñada / Por temor a que los romanos intervinieran en su gobierno / Porque criticaba la política injusta del rey
- Ahora: Según Mc 6,17-20, ¿por qué Herodes Antipas había encarcelado a Juan el Bautista? — Porque predicaba sin su consentimiento / Porque criticaba al rey por estar conviviendo con su cuñada / Por temor a que los romanos intervinieran en su gobierno / Porque se negaba a pagar un tributo a Herodes
- Correcta: Porque criticaba al rey por estar conviviendo con su cuñada

### A3
- Motivo: Cisjordania es una denominación geográfica moderna que se solapa con Judea y Samaria; se ofrecen regiones antiguas diferentes.
- Antes: ¿En qué región queda Nazaret? — Galilea / Judea / Samaria / Cisjordania
- Ahora: ¿En qué región de la Palestina del siglo I se encontraba Nazaret? — Galilea / Judea / Samaria / Idumea
- Correcta: Galilea

## Beta 0.11.11: fórmula catequética del Decálogo

Fuente: [Compendio del Catecismo de la Iglesia Católica (2005), sección Los diez Mandamientos, tabla Fórmula catequética, anterior al n. 434](https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_sp.html). Se unifican las diez fichas (246, 214, 225, 241, 236, 126, 124, 151, 136, 152) y sus distractores con esa fórmula. «No hurtarás» y «No levantarás falsos testimonios ni mentirás» son formulaciones tradicionales válidas; aquí se elige la redacción del Compendio: «No robarás» y «No darás falso testimonio ni mentirás». Se usa «Santificarás las fiestas» en todas las opciones. En 246 se sustituye un precepto de la Iglesia por otro mandamiento del Decálogo para mantener alternativas homogéneas. Se añade referencia a la fuente en las diez fichas, conservando explicaciones, claves y numeración.
