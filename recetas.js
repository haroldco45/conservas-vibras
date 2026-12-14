/* Recetario Conservas Vibras — Vibras Positivas HM
   Ingredientes y tiempos tomados de los manuales de referencia; los pasos están redactados de nuevo.
   R(categoría, título ES, título EN, "cerrado|abierto", tipo, "ingredientes; ...", "paso | paso")
   tipo: acido (vinagre/salmuera, baño María) · aceite (nevera tras abrir) · nevera (siempre en nevera) · seco (sales, aceites secos) */
const RECETAS = [];
function R(cat, t, en, dur, tipo, ing, pasos) {
  const [c, a] = dur.split('|');
  RECETAS.push({ id: RECETAS.length + 1, cat, t, en, c: c || '', a: a || '', tipo,
    ing: ing.split(';').map(s => s.trim()).filter(Boolean),
    pasos: pasos.split('|').map(s => s.trim()).filter(Boolean) });
}

/* ---------- ENCURTIDOS Y VEGETALES CROCANTES ---------- */
R('enc','Encurtido de pepino clásico','Classic cucumber pickles','1 año|30 días','acido',
'Pepino cohombro en rodajas de 0,5 cm: 1 kg; Vinagre de manzana (5 %): 500 ml; Agua filtrada: 400 ml; Azúcar blanco: 100 g; Sal marina: 30 g; Semillas de mostaza amarilla: 10 g; Pimienta negra en granos: 5 g',
'Hierve juntos el vinagre, el agua, el azúcar, la sal y las especias.|Corta el pepino en ruedas parejas; si lo quieres extra crocante, déjalo 2 horas en agua con hielo.|Llena los frascos esterilizados sin aplastar demasiado.|Cubre con la salmuera hirviendo hasta tapar todo y cierra.|Dale 15 minutos de baño María.');
R('enc','Cebolla morada con flor de Jamaica','Red onion with hibiscus','6 meses|20 días','acido',
'Cebolla morada en medias lunas: 500 g; Vinagre de vino tinto: 300 ml; Agua filtrada: 200 ml; Azúcar blanco: 50 g; Sal marina: 15 g; Flor de Jamaica seca: 10 g; Pimienta de Jamaica: 5 granos',
'Hierve vinagre, agua, azúcar, sal y flor de Jamaica hasta que el líquido tome un color oscuro.|Echa ese líquido caliente sobre la cebolla en un recipiente y espera 10 minutos.|Pasa la cebolla al frasco, completa con el líquido y tapa. Va muy bien en tacos, ensaladas y hamburguesas.');
R('enc','Zanahoria baby con comino y cilantro','Baby carrots with cumin and coriander','1 año|30 días','acido',
'Zanahoria baby o en bastones: 800 g; Vinagre blanco: 400 ml; Agua filtrada: 400 ml; Sal marina: 25 g; Azúcar: 20 g; Semillas de cilantro: 1 cucharada; Semillas de comino: 1 cucharadita',
'Blanquea la zanahoria 2 minutos en agua hirviendo y pásala de una vez a agua con hielo.|Hierve vinagre, agua, sal, azúcar y especias enteras (en polvo enturbian la salmuera).|Para las zanahorias de pie en el frasco, cubre con la salmuera caliente y forma el vacío.');
R('enc','Coliflor al curry','Curry cauliflower','8 meses|15 días','acido',
'Floretes pequeños de coliflor: 1 kg; Vinagre de manzana: 600 ml; Agua filtrada: 200 ml; Azúcar morena: 120 g; Sal marina: 20 g; Curry en polvo de buena calidad: 15 g; Semillas de mostaza: 10 g',
'Cocina la coliflor al vapor apenas 3 minutos: debe quedar firme.|Hierve los líquidos con azúcar, sal y especias, disolviendo bien el curry.|Envasa la coliflor y cúbrela con el líquido amarillo hirviendo. Un ají rojo entero dentro da un contraste muy vistoso.');
R('enc','Ajo confitado con hierbas finas','Garlic confit with herbs','3 meses|nevera','aceite',
'Dientes de ajo pelados: 500 g; Aceite de oliva extra virgen: 400 ml aprox.; Tomillo y romero: 3 ramitas de cada uno; Pimienta negra en granos: 5 g; Sal marina: 5 g',
'Pon en una olla pequeña el ajo, el aceite, las hierbas y la pimienta.|Cocina a fuego mínimo, sin burbujas grandes, de 40 a 50 minutos, hasta que el ajo ceda al tocarlo.|Envasa en frascos pequeños y guarda en nevera: máximo 3 meses.');
R('enc','Rábano oriental (estilo sunomono)','Japanese-style radish','4 meses|10 días','acido',
'Rábano en rodajas muy finas: 500 g; Vinagre de arroz: 300 ml; Azúcar blanco o morena: 80 g; Sal marina: 10 g; Jengibre fresco en láminas: 10 g',
'Hierve el vinagre con el azúcar y la sal hasta que se disuelvan.|Intercala rodajas de rábano y láminas de jengibre en el frasco (la mandolina da cortes parejos).|Vierte el líquido tibio, no hirviendo, para que el rábano siga crocante.');
R('enc','Habichuela francesa con ajo y eneldo','Green beans with garlic and dill','1 año|30 días','acido',
'Habichuela sin puntas: 600 g; Vinagre blanco: 300 ml; Agua filtrada: 300 ml; Sal marina: 20 g; Ajo en láminas: 3 dientes; Eneldo fresco: 4 ramitas',
'Blanquea la habichuela 1 minuto y enfríala en agua con hielo.|Córtala para que quede 2 cm por debajo del borde y acomódala de pie con el ajo y el eneldo.|Hierve la salmuera y vierte.');
R('enc','Pepino criollo encurtido','Colombian wild cucumber pickles','8 meses|20 días','acido',
'Pepino criollo limpio y raspado: 500 g; Vinagre de manzana: 250 ml; Agua filtrada: 250 ml; Sal marina: 15 g; Pimienta de Jamaica: 5 granos; Ajo machacado: 1 diente',
'Lava muy bien el pepino criollo; si es grande, pártelo por la mitad.|Hierve la salmuera con los condimentos.|Envasa y cubre con el líquido hirviendo. Es un producto bien colombiano que se diferencia en cualquier feria.');
R('enc','Remolacha agridulce con clavo y canela','Sweet-sour beets with clove and cinnamon','1 año|30 días','acido',
'Remolacha cocida al dente en rodajas o cubos: 1 kg; Vinagre de vino tinto: 500 ml; Azúcar morena: 150 g; Sal marina: 10 g; Clavos de olor: 3; Canela en astilla: 1',
'Cocina la remolacha con cáscara, pélala y córtala.|Hierve el vinagre con el azúcar, la sal y las especias.|Llena los frascos y cubre con el líquido caliente.');
R('enc','Mazorquitas con arveja china','Baby corn and snow peas','8 meses|15 días','acido',
'Mazorquitas frescas: 300 g; Arveja china limpia: 300 g; Vinagre blanco: 300 ml; Agua: 300 ml; Sal marina: 20 g; Azúcar: 10 g',
'Blanquea las mazorquitas 3 minutos y la arveja 1 minuto.|Arma capas de colores alternando los dos vegetales.|Cubre con la salmuera hirviendo. Ideal para canastas de regalo.');
R('enc','Jalapeños en rodajas','Sliced jalapeños','1 año|30 días','acido',
'Jalapeños frescos: 500 g; Vinagre blanco: 300 ml; Agua filtrada: 200 ml; Azúcar blanco: 30 g; Sal marina: 15 g; Ajo machacado: 2 dientes; Semillas de cilantro: 5 g',
'Con guantes, corta los jalapeños en ruedas de 0,5 cm con todo y semilla.|Hierve la salmuera con el ajo y el cilantro.|Echa los jalapeños solo 30 segundos, apaga y envasa de inmediato.');
R('enc','Okra gourmet sin baba','Crisp okra pickles','1 año|30 días','acido',
'Okra pequeña y firme: 500 g; Vinagre de manzana: 300 ml; Agua filtrada: 200 ml; Sal marina: 20 g; Mostaza amarilla en grano: 10 g; Ají seco picante: 2',
'Lava y seca la okra sin cortarle las puntas: así no suelta baba en la salmuera.|Acomódala de pie con la mostaza y el ají.|Cubre con salmuera hirviendo y tapa.');
R('enc','Brotes de bambú orientales','Pickled bamboo shoots (menma)','6 meses|20 días','acido',
'Brotes de bambú en rodajas: 500 g; Vinagre de arroz: 250 ml; Salsa de soya: 60 ml; Azúcar morena: 40 g; Aceite de ajonjolí: 10 ml',
'Hierve el bambú 20 minutos para quitarle lo amargo.|Calienta el vinagre con la soya y el azúcar.|Envasa el bambú, cubre con el líquido y termina con el aceite de ajonjolí. Gusta mucho a quien come ramen.');
R('enc','Espárragos al ajo y limón','Asparagus with garlic and lemon','1 año|30 días','acido',
'Espárragos frescos: 2 manojos; Vinagre de vino blanco: 400 ml; Agua: 200 ml; Sal: 25 g; Ralladura de 1 limón amarillo; Ajo en láminas: 3 dientes',
'Corta los espárragos a la altura del frasco y blanquéalos 1 minuto.|Acomódalos con la ralladura y el ajo.|Cubre con la salmuera caliente y haz baño María. Producto de lujo para tablas de quesos.');
R('enc','Repollo morado agridulce','Sweet-sour red cabbage','1 año|30 días','acido',
'Repollo morado en tiras finas: 1 kg; Vinagre de manzana: 500 ml; Azúcar: 150 g; Sal: 20 g; Bayas de enebro (opcional): 5',
'Amasa el repollo con la sal durante 5 minutos.|Hierve el vinagre con el azúcar y el enebro.|Llena el frasco con el repollo y cubre con el líquido caliente.');
R('enc','Arveja china con hierbabuena y limón','Snow peas with mint and lemon','6 meses|10 días','acido',
'Arveja china: 500 g; Vinagre de vino blanco: 300 ml; Agua: 200 ml; Sal: 15 g; Hierbabuena fresca: 10 hojas',
'Blanquea la arveja 40 segundos.|Acomódala en capas con las hojas de hierbabuena.|Cubre con la salmuera caliente y cierra.');
R('enc','Encurtido de cáscara de sandía','Watermelon rind pickles','1 año|30 días','acido',
'Parte blanca de la cáscara de sandía en cubos: 1 kg; Vinagre de manzana: 500 ml; Azúcar: 200 g; Sal: 20 g; Jengibre en rodajas: 20 g',
'Cocina los cubos en la salmuera unos 5 minutos, hasta que se vean translúcidos.|Envasa con el líquido caliente. Casi no cuesta nada: de los márgenes más altos.');
R('enc','Cebollitas perla','Pearl onions','1 año|30 días','acido',
'Cebollitas pequeñas peladas: 1 kg; Vinagre blanco: 600 ml; Azúcar: 50 g; Sal: 30 g; Pimienta negra: 10 granos',
'Hierve la salmuera con las especias.|Pon las cebollitas crudas en los frascos y cubre con el líquido hirviendo.|Baño María de 15 minutos. Clásico para tablas y cócteles.');
R('enc','Berenjena verde sin amargor','Green eggplant pickles','8 meses|15 días','acido',
'Berenjena verde firme: 500 g; Vinagre de manzana: 300 ml; Agua: 200 ml; Sal: 20 g; Aceite de oliva para terminar: 50 ml',
'Remoja la berenjena 1 hora en agua con sal: es lo que le quita el amargo.|Cocínala 2 minutos en la salmuera.|Envasa y termina con un chorrito de aceite de oliva arriba.');
R('enc','Mazorquitas con páprika ahumada','Smoked paprika baby corn','8 meses|15 días','acido',
'Mazorquitas frescas: 500 g; Vinagre blanco: 300 ml; Páprika ahumada: 15 g; Sal: 15 g; Azúcar: 20 g',
'Cocina las mazorquitas al vapor 5 minutos.|Hierve la salmuera con la páprika.|Acomoda y cubre con el líquido ahumado. Perfecta para asados.');
R('enc','Champiñones al romero (versión ácida)','Rosemary mushrooms in vinegar','6 meses|10 días','acido',
'Champiñones París enteros: 500 g; Vinagre de vino blanco: 300 ml; Agua: 200 ml; Sal: 15 g; Romero fresco: 2 ramitas; Pimienta negra en granos',
'Limpia los champiñones con un trapo húmedo, sin lavarlos.|Hierve agua, vinagre, sal y pimienta; cocina ahí los champiñones 3 minutos.|Envasa con el romero y cubre con el líquido hirviendo. Si a las 24 horas baja el nivel, completa con vinagre.');
R('enc','Mini pimentones de colores con albahaca','Mini peppers with basil','8 meses|15 días','acido',
'Mini pimentones rojos, amarillos y naranjas: 500 g; Vinagre de manzana: 400 ml; Azúcar: 100 g; Sal: 15 g; Hojas de albahaca',
'Pincha cada pimentón con un palillo para que entre el líquido.|Hierve vinagre, azúcar y sal.|Envasa alternando con albahaca y cubre con el líquido hirviendo.');
R('enc','Guatila al curry','Curry chayote','1 año|30 días','acido',
'Guatila en cubos medianos: 1 kg; Vinagre blanco: 500 ml; Agua: 300 ml; Curry en polvo: 30 g; Azúcar: 50 g; Sal: 20 g',
'Blanquea la guatila 2 minutos.|Hierve los líquidos con azúcar, sal y curry, revolviendo para que no haga grumos.|Envasa y cubre con el líquido. La guatila es barata: buen margen.');
R('enc','Hinojo con pimienta rosada','Fennel with pink peppercorns','6 meses|15 días','acido',
'Bulbos de hinojo en rodajas finas: 2; Vinagre de arroz: 300 ml; Agua: 100 ml; Azúcar: 40 g; Sal: 15 g; Pimienta rosada: 1 cucharada',
'Corta el hinojo y llénalo en los frascos.|Hierve vinagre, agua, azúcar y sal.|Vierte encima y agrega la pimienta rosada. Acompaña muy bien pescados.');
R('enc','Papa criolla de bar','Pickled baby yellow potatoes','6 meses|15 días','acido',
'Papa criolla: 1 kg; Vinagre blanco: 400 ml; Agua: 400 ml; Sal: 40 g; Laurel: 2 hojas; Orégano seco: 1 cucharada',
'Cocina la papa con cáscara hasta que esté tierna pero firme.|Pínchala para que la salmuera penetre.|Envasa con laurel y orégano y cubre con vinagre, agua y sal hirviendo.');
R('enc','Puerro en vinagre de manzana','Leeks in apple cider vinegar','6 meses|10 días','acido',
'Puerros grandes (parte blanca y verde clara): 3; Vinagre de manzana: 300 ml; Sal: 15 g; Azúcar: 10 g',
'Corta el puerro en ruedas de 2 cm.|Blanquéalo 1 minuto.|Envasa y cubre con la salmuera hirviendo.');
R('enc','Nabo crocante con ajonjolí','Crunchy turnip with sesame','6 meses|15 días','acido',
'Nabo grande en medias lunas: 1; Vinagre de arroz: 300 ml; Azúcar: 80 g; Sal: 15 g; Ajonjolí negro: 1 cucharada',
'Deja el nabo 30 minutos con sal para que bote agua; enjuaga y seca.|Hierve el vinagre con azúcar y sal.|Envasa con el ajonjolí y cubre con el líquido.');
R('enc','Brócoli con ajo y ají en hojuelas','Broccoli with garlic and chili flakes','4 meses|7 días','acido',
'Brócoli (solo ramilletes pequeños): 500 g; Vinagre blanco: 300 ml; Sal: 10 g; Ajo en láminas: 2 dientes; Ají en hojuelas al gusto',
'Blanquea los ramilletes 1 minuto y enfríalos en hielo sí o sí, para que no pierdan el verde.|Envasa con el ajo y el ají.|Cubre con la salmuera caliente.');
R('enc','Mini berenjenas enteras','Whole baby eggplants','6 meses|15 días','acido',
'Mini berenjenas: 500 g; Vinagre de vino blanco: 400 ml; Sal: 10 g; Ají seco en hojuelas al gusto',
'Pincha las berenjenas para que entre el líquido.|Cocínalas 5 minutos en la salmuera.|Envasa con el ají y cubre con ese mismo líquido.');
R('enc','Mezcla de vegetales en julianas','Julienne vegetable mix','1 año|30 días','acido',
'Zanahoria: 300 g; Habichuela: 300 g; Nabo: 300 g; Vinagre blanco y agua en partes iguales; Sal y azúcar al gusto',
'Corta todo en julianas del mismo tamaño.|Blanquea 1 minuto.|Arma un mosaico de colores en el frasco y cubre con el líquido caliente.');

/* ---------- ANTIPASTOS Y CONSERVAS EN ACEITE ---------- */
R('ace','Berenjena italiana para vender','Italian-style eggplant antipasto','4 meses|10 días','aceite',
'Berenjenas grandes: 2; Pimentón rojo: 1; Cebolla mediana: 1; Aceitunas verdes en rodajas: 100 g; Vinagre: 50 ml; Aceite de oliva: 300 ml; Orégano al gusto',
'Corta la berenjena, cúbrela con sal 1 hora y exprímela bien.|Sofríe cebolla y pimentón, agrega la berenjena y el vinagre y cocina hasta ablandar.|Fuera del fuego mezcla aceitunas y orégano.|Envasa y cubre todo con aceite de oliva. Dile al cliente que mantenga el aceite por encima.');
R('ace','Calabacín asado en aceite y hierbas','Grilled zucchini in oil','4 meses|10 días','aceite',
'Calabacines medianos: 3; Vinagre: 1 cucharada; Aceite de oliva: 300 ml; Ajo en láminas: 3 dientes; Albahaca seca',
'Corta el calabacín en ruedas y ásalo hasta dorar.|Mézclalo con vinagre, ajo y hierbas.|Envasa y cubre por completo con aceite de oliva.');
R('ace','Tomates cherry confitados','Cherry tomato confit','3 meses|15 días','aceite',
'Tomates cherry: 500 g; Aceite de oliva: 400 ml; Ajo entero: 6 dientes; Tomillo en ramitas; Flor de sal',
'Pon tomates, ajo y tomillo en una refractaria y cubre con aceite.|Hornea a 140 °C cerca de 1 hora, hasta que las pieles se rajen.|Envasa caliente con todo su aceite. Ideal con burrata y pastas.');
R('ace','Peperonata de pimentones asados','Roasted pepper peperonata','4 meses|10 días','aceite',
'Pimentones rojos: 3; Pimentones amarillos: 2; Aceite de oliva: 200 ml; Vinagre balsámico: 30 ml; Sal al gusto',
'Quema la piel de los pimentones en la llama o el horno hasta ennegrecer.|Déjalos 10 minutos en bolsa cerrada y retira la piel bajo el agua.|Corta en tiras, mezcla con aceite, balsámico y sal, y envasa.');
R('ace','Ajo negro confitado','Black garlic confit','6 meses|30 días','aceite',
'Dientes de ajo negro: 200 g; Aceite de oliva extra virgen: 200 ml; Una pizca de sal',
'Entibia el aceite sin dejarlo hervir.|Pon el ajo negro en frascos pequeños (no necesita cocción).|Cubre con el aceite tibio. Producto premium para restaurantes y delicatessen.');
R('ace','Aceitunas marinadas con naranja','Orange-marinated olives','8 meses|30 días','aceite',
'Aceitunas variadas (negras y verdes): 500 g; Aceite de oliva: 200 ml; Tiras de cáscara de naranja sin lo blanco; Semillas de hinojo',
'Lava las aceitunas para quitarles la salmuera industrial.|Envásalas con la naranja y el hinojo.|Cubre por completo con aceite de oliva.');
R('ace','Corazones de alcachofa con hierbas','Artichoke hearts in herb oil','6 meses|15 días','aceite',
'Corazones de alcachofa: 500 g; Vinagre de vino blanco: 300 ml; Agua: 300 ml; Sal; Aceite de oliva: 300 ml; Hierbas finas',
'Cocina los corazones 10 minutos en agua con vinagre.|Escúrrelos y sécalos del todo: es lo que evita la contaminación en aceite.|Envasa con las hierbas y cubre con aceite de oliva.');
R('ace','Queso campesino en aceite y pimienta rosada','Farmer cheese in oil','30 días|nevera','nevera',
'Queso campesino firme en cubos: 400 g; Aceite de oliva para cubrir; Pimienta rosada; Tomillo seco',
'Pon los cubos de queso con los condimentos en el frasco.|Cubre totalmente con aceite de oliva.|Siempre en nevera y máximo 30 días. Entre más seco el queso, mejor dura.');
R('ace','Shiitake en aceite de ajonjolí y ajo','Shiitake in sesame oil','4 meses|10 días','aceite',
'Shiitake en láminas: 500 g; Aceite de ajonjolí: 100 ml; Aceite de oliva suave: 200 ml; Ajo picado: 3 dientes',
'Saltea rápido el shiitake con el ajo, solo hasta ablandar.|Envasa y cubre con la mezcla de aceites caliente.');
R('ace','Cebollitas caramelizadas en aceite','Caramelized pearl onions in oil','4 meses|15 días','aceite',
'Cebollitas pequeñas: 1 kg; Azúcar morena: 100 g; Vinagre balsámico: 50 ml; Aceite de oliva',
'Hornea las cebollitas con el azúcar y el balsámico hasta caramelizar.|Envasa y cubre con aceite de oliva. Van perfectas con brie y charcutería.');
R('ace','Escabeche de sardinas','Sardine escabeche','4 meses|7 días','aceite',
'Sardinas limpias: 500 g; Cebolla en rodajas: 2; Pimentón: 1; Vinagre: 100 ml; Aceite de oliva',
'En olla a presión arma capas de cebolla, pimentón y sardina.|Rocía vinagre y aceite.|Cocina 40 minutos desde que pite, para que la espina se ablande, y envasa con el caldo.');
R('ace','Palmito asado con orégano','Grilled hearts of palm','4 meses|10 días','aceite',
'Palmito en trozos, lavado: 1 frasco; Aceite de oliva; Orégano',
'Asa el palmito en plancha hasta marcarlo.|Envasa con orégano y cubre con aceite de oliva.');
R('ace','Arveja china confitada con limón','Snow pea confit with lemon','3 meses|7 días','aceite',
'Arveja china: 500 g; Aceite de oliva; Ralladura de limón; Sal',
'Usa el mismo método de los tomates confitados.|Hornea a temperatura baja solo 20 minutos para que siga firme.');
R('ace','Caponata con uvas pasas y marañones','Caponata with raisins and cashews','4 meses|10 días','aceite',
'Base completa de la berenjena italiana; Uvas pasas: 50 g; Marañones picados: 50 g',
'Prepara la berenjena italiana completa.|Al final de la cocción agrega pasas y marañones.|Envasa y cubre con aceite de oliva.');
R('ace','Tomates secos en aceite','Sun-dried tomatoes in oil','8 meses|30 días','aceite',
'Tomate seco: 300 g; Aceite de oliva; Ajo; Laurel',
'Pon el tomate seco en el frasco con ajo y laurel.|Cubre con aceite caliente, sin que hierva, para hidratarlo.');
R('ace','Alcaparras en aceite y pimienta','Capers in olive oil','1 año|30 días','aceite',
'Alcaparras lavadas y secas: 200 g; Aceite de oliva; Pimienta negra en granos',
'Pon las alcaparras secas en el frasco con la pimienta.|Cubre por completo con aceite de oliva. Más suave que la alcaparra en salmuera.');
R('ace','Pera en aceite con gorgonzola','Pear and gorgonzola in oil','15 días|nevera','nevera',
'Peras firmes en cubos: 2; Queso gorgonzola desmenuzado: 100 g; Aceite de oliva',
'Pasa la pera rápido por la plancha para caramelizarla.|Alterna pera y queso en el frasco y cubre con aceite.|Siempre en nevera, máximo 15 días: véndela como edición especial.');
R('ace','Ahuyama con romero y ajo','Roasted squash with rosemary','4 meses|10 días','aceite',
'Ahuyama en cubos: 500 g; Romero; Ajo; Aceite de oliva',
'Hornea la ahuyama con ajo y romero hasta que esté blanda.|Envasa y cubre con aceite de oliva.');
R('ace','Zanahoria confitada con cardamomo','Carrot confit with cardamom','6 meses|15 días','aceite',
'Zanahorias baby: 500 g; Cardamomo: 3 semillas; Aceite de oliva',
'Confita en horno bajo con el aceite y el cardamomo.|Unos 40 minutos, hasta que la zanahoria quede blanda.|Envasa caliente.');
R('ace','Chimichurri en conserva','Preserved chimichurri','1 año|3 meses','aceite',
'Perejil picado: 1 taza; Orégano seco: 1 cucharada; Ají en hojuelas: 1 cucharada; Ajo picado: 3 dientes; Vinagre: 50 ml; Aceite de oliva para completar',
'Mezcla en el frasco perejil, orégano, ají y ajo.|Agrega el vinagre y deja hidratar 10 minutos.|Completa con aceite hasta tapar todo. Después de abierto, 3 meses en nevera.');

/* ---------- CHUTNEYS Y RELISHES ---------- */
R('chu','Chutney de mango','Mango chutney','1 año|30 días','acido',
'Mango maduro en cubos: 1 kg; Azúcar morena: 300 g; Vinagre de manzana: 200 ml; Cebolla morada picada: 1; Jengibre rallado: 20 g; Semillas de mostaza: 1 cucharada; Ají en hojuelas: 1 pizca',
'Pon todo en una olla de fondo grueso.|Cocina a fuego bajo unos 45 minutos, revolviendo, hasta que el mango se deshaga y quede brillante y espeso.|Envasa en caliente. Escoge mango con poca fibra.');
R('chu','Chutney de cebolla morada y vino Oporto','Red onion and port chutney','8 meses|20 días','acido',
'Cebolla morada en rodajas finas: 1 kg; Azúcar morena: 200 g; Vino de Oporto: 150 ml; Vinagre balsámico: 100 ml; Sal y pimienta negra; Un poco de aceite de oliva',
'Sofríe la cebolla en aceite hasta ablandar.|Agrega el azúcar y deja caramelizar.|Suma vinagre y vino y reduce a fuego bajo hasta que quede brillante y espesa. Brutal en hamburguesas y con quesos fuertes.');
R('chu','Chutney de piña con cardamomo','Pineapple cardamom chutney','6 meses|15 días','acido',
'Piña grande picada: 1; Azúcar blanco: 250 g; Vinagre de vino blanco: 150 ml; Cardamomo machacado: 4 semillas; Canela en astilla: 1',
'Cocina todo junto hasta que la piña esté translúcida y el líquido sea un almíbar espeso.|Saca la canela y envasa. Pon el cardamomo en la etiqueta: justifica precio premium.');
R('chu','Relish dulce de pepino','Sweet cucumber relish','1 año|30 días','acido',
'Pepino cohombro en cubitos: 500 g; Cebolla blanca picada fina: 1; Pimentón rojo picado fino: 1; Vinagre de manzana: 200 ml; Azúcar: 150 g; Sal: 20 g',
'Deja los vegetales 1 hora en colador con la sal para que boten agua.|Enjuaga y exprime.|Hierve vinagre y azúcar, agrega los vegetales y cocina solo 10 minutos. Envasa. Rota rapidísimo con los perros calientes.');
R('chu','Relish de maíz y pimentón','Sweet corn and pepper relish','8 meses|15 días','acido',
'Maíz tierno cocido y desgranado: 500 g; Pimentón amarillo picado fino: 1; Cebolla pequeña picada: 1; Vinagre blanco: 150 ml; Azúcar: 80 g; Semillas de mostaza',
'Hierve vinagre, azúcar y mostaza.|Agrega los vegetales y no pases de 5 minutos de cocción.|Envasa de una vez para que el maíz quede crocante.');
R('chu','Chutney de tomate y ají rojo','Tomato and red chili chutney','6 meses|15 días','acido',
'Tomates maduros pelados y picados: 1 kg; Azúcar morena: 200 g; Vinagre de manzana: 100 ml; Ajíes rojos sin semillas: 2; Sal al gusto',
'Cocina todo a fuego bajo, revolviendo para que no se pegue.|Sigue hasta que el tomate se deshaga en una mermelada con trozos.|Envasa caliente. Pica sin ser agresivo.');
R('chu','Chutney de manzana verde y jengibre','Green apple ginger chutney','1 año|30 días','acido',
'Manzana verde con cáscara en cubos: 1 kg; Azúcar: 300 g; Vinagre de sidra: 200 ml; Jengibre rallado: 30 g; Uvas pasas claras al gusto',
'Cocina lento hasta que la manzana esté tierna y el líquido espeso.|Deja la cáscara: aporta textura y pectina natural.|Envasa caliente. Va muy bien con carnes asadas.');
R('chu','Relish de calabacín','Zucchini relish','8 meses|20 días','acido',
'Calabacín rallado grueso: 1 kg; Cebolla picada: 2; Vinagre blanco: 250 ml; Azúcar: 150 g; Cúrcuma y sal',
'Deja escurrir el calabacín con sal 1 hora.|Hierve el líquido con la cúrcuma, agrega el calabacín y cocina 5 minutos.|Envasa enseguida. Más barato que el de pepino.');
R('chu','Chutney de higo y balsámico','Fig balsamic chutney','6 meses|15 días','acido',
'Higos frescos picados: 500 g; Azúcar morena: 150 g; Vinagre balsámico: 100 ml; Una pizca de sal',
'Cocina los higos con el azúcar.|Cuando empiece a espesar, agrega el balsámico al final para no perder su aroma.|Reduce un poco más y envasa. Para tablas de charcutería.');
R('chu','Chutney de pera y mostaza','Pear and mustard seed chutney','8 meses|20 días','acido',
'Peras firmes picadas: 1 kg; Azúcar: 200 g; Vinagre de vino blanco: 150 ml; Semillas de mostaza: 2 cucharadas',
'Cocina hasta que el tenedor entre en la pera con poca resistencia, sin que el cubo se desarme.|Envasa en caliente.');

/* ---------- CONSERVAS DE LUJO Y EXÓTICAS ---------- */
R('lux','Huevos de codorniz condimentados','Spiced quail eggs','6 meses|10 días','acido',
'Huevos de codorniz cocidos y pelados: 30; Vinagre blanco: 300 ml; Agua: 200 ml; Sal: 15 g; Ajo: 2 dientes; Ají seco picante',
'Acomoda los huevos con el ajo y el ají.|Cubre con vinagre, agua y sal hirviendo: ningún huevo puede quedar por fuera del líquido.|Baño María de 15 minutos.');
R('lux','Palmito con pimienta rosada','Hearts of palm with pink pepper','4 meses|10 días','aceite',
'Palmito en trozos lavado: 500 g; Aceite de oliva extra virgen; Vinagre de vino blanco; Pimienta rosada al gusto',
'Pon el palmito con la pimienta rosada en el frasco.|Cubre con 80 % aceite de oliva y 20 % vinagre: esa proporción importa para conservar y para el sabor.');
R('lux','Champiñones trufados','Truffled mushrooms','3 meses|10 días','aceite',
'Champiñones París frescos: 500 g; Aceite de oliva: 300 ml; Aceite de trufa negra: 1 cucharada; Sal; Ajo en láminas',
'Confita los champiñones con el aceite y el ajo en horno a unos 120 °C durante 1 hora.|Al sacarlos, agrega el aceite de trufa y envasa caliente. Es el de mayor precio de venta.');
R('lux','Uvas verdes en vinagre y romero','Pickled green grapes with rosemary','4 meses|15 días','acido',
'Uvas verdes firmes sin semilla: 1 racimo; Vinagre de arroz: 200 ml; Azúcar: 100 g; Sal; Romero en ramitas',
'Pon las uvas enteras con el romero visible a un lado del frasco.|Cubre con el almíbar de vinagre y azúcar hirviendo. Sorprende con queso brie.');
R('lux','Mini puerros en vino blanco','Baby leeks in white wine','6 meses|15 días','acido',
'Mini puerros, solo lo blanco: 500 g; Vino blanco seco: 200 ml; Vinagre de manzana: 100 ml; Sal al gusto',
'Cocina los puerros 5 minutos en el vino con el vinagre.|Envásalos con ese mismo líquido de cocción.');
R('lux','Marañones en aceite y romero','Cashews in rosemary oil','6 meses|30 días','aceite',
'Marañones tostados: 300 g; Aceite de oliva extra virgen para cubrir; Romero seco; Flor de sal',
'Pon los marañones en el frasco.|Cubre con el aceite sazonado con romero. En frascos de 150 ml es un regalo elegante y deja más margen.');
R('lux','Encurtido de fresa con ají verde','Strawberry and green chili pickle','2 meses|7 días','acido',
'Fresas firmes: 300 g; Vinagre de manzana: 150 ml; Azúcar: 100 g; Granos de ají verde',
'Pon las fresas enteras en el frasco (las muy maduras se deshacen).|Cubre con el almíbar de vinagre y azúcar hirviendo.|Avisa al cliente: dura poco.');
R('lux','Ajo negro en miel','Black garlic in honey','1 año|—','seco',
'Dientes de ajo negro: 100 g; Miel pura de buena calidad para cubrir',
'Llena un frasco pequeño con el ajo negro.|Cubre por completo con miel. Nada más: la miel lo conserva.');
R('lux','Mini zanahorias con anís estrellado','Baby carrots with star anise','1 año|30 días','acido',
'Mini zanahorias enteras: 500 g; Anís estrellado: 1; Vinagre de manzana; Salmuera estándar',
'Sigue el método de los encurtidos básicos.|Pon el anís estrellado pegado al vidrio para que se vea desde afuera.');
R('lux','Limón en sal al estilo marroquí','Moroccan preserved lemons','1 año|—','seco',
'Limones amarillos: 5; Sal gruesa en abundancia; Jugo de limón extra para cubrir',
'Corta los limones en cruz sin separar la base y rellénalos de sal gruesa.|Apriétalos dentro del frasco para que suelten jugo y completa con jugo extra.|Deja curar 1 mes antes de vender. Si quedan bien sumergidos no necesitan nevera.');
R('lux','Mazorquitas en vinagre de frambuesa','Baby corn in raspberry vinegar','8 meses|15 días','acido',
'Mazorquitas frescas: 500 g; Vinagre de frambuesa: 300 ml; Agua: 200 ml; Azúcar: 50 g; Sal: 15 g',
'Cocina las mazorquitas al vapor 5 minutos, al dente.|Hierve vinagre, agua, azúcar y sal.|Acomódalas de pie en frascos altos, cubre con el líquido rosado y dale 15 minutos de baño María.');
R('lux','Pimientos de Padrón confitados','Padrón pepper confit','4 meses|10 días','aceite',
'Pimientos de Padrón enteros: 300 g; Aceite de oliva extra virgen: 300 ml; Ajo en láminas: 3 dientes; Flor de sal',
'Lava y seca muy bien los pimientos.|Dóralos en sartén hasta que la piel ceda.|Envasa con el ajo y cubre con aceite caliente sin hervir. Unos pican y otros no: ese es el chiste.');
R('lux','Tomate seco con bolitas de queso de cabra','Sun-dried tomato with goat cheese','20 días|nevera','nevera',
'Tomate seco: 200 g; Queso de cabra en bolitas: 150 g; Aceite de oliva extra virgen para cubrir; Tomillo: 1 ramita',
'Arma capas de tomate y queso, con el tomillo a un lado.|Cubre con aceite a temperatura ambiente.|Nevera obligatoria, 15 a 20 días: véndelo como "fresco gourmet".');
R('lux','Espárragos blancos al vino','White asparagus in wine','8 meses|10 días','acido',
'Espárragos blancos: 1 manojo; Vino blanco seco: 200 ml; Vinagre de vino blanco: 200 ml; Agua: 100 ml; Sal: 20 g; Azúcar: 1 cucharada',
'Pela un poco la base y cocina al vapor 4 minutos.|Hierve vino, vinagre, agua, sal y azúcar.|Acomoda, cubre y procesa en baño María.');
R('lux','Pétalos de cebolla con cúrcuma','Golden turmeric onion petals','1 año|30 días','acido',
'Cebollas blancas grandes en pétalos: 3; Vinagre de manzana: 300 ml; Cúrcuma en polvo: 1 cucharada; Sal: 15 g; Azúcar: 30 g; Clavos de olor: 2',
'Corta la cebolla en cuartos y separa los pétalos.|Blanquéalos 30 segundos para quitarles el picante.|Hierve vinagre, azúcar, sal, clavos y cúrcuma bien disuelta y cubre los pétalos.');
R('lux','Jengibre para sushi (gari)','Homemade sushi ginger','6 meses|30 días','acido',
'Jengibre muy joven de piel fina: 500 g; Vinagre de arroz: 250 ml; Azúcar: 150 g; Sal: 10 g',
'Lamina el jengibre casi transparente con mandolina.|Sálalo, deja 30 minutos y exprime.|Hierve vinagre y azúcar, envasa y vierte caliente. Una rodaja de remolacha le da el rosado si no sale solo.');
R('lux','Relish de arándano y naranja','Cranberry orange relish','1 año|30 días','acido',
'Arándanos rojos o cerezas frescas: 300 g; Jugo y ralladura de 1 naranja; Azúcar morena: 150 g; Vinagre de sidra: 100 ml; Una pizca de sal',
'Lleva todo a fuego medio.|Cocina unos 15 minutos, hasta que la fruta reviente y espese.|Envasa caliente y haz el vacío. Producto estrella de diciembre.');
R('lux','Rábano sandía encurtido','Watermelon radish pickle','4 meses|15 días','acido',
'Rábanos sandía grandes: 2; Vinagre de arroz: 300 ml; Agua: 100 ml; Azúcar: 50 g; Sal: 10 g',
'Córtalo en ruedas o medias lunas para lucir el centro rosado.|Hierve la salmuera.|Cubre con el líquido tibio, no hirviendo. Muy fotogénico para redes.');
R('lux','Alcaparrones en vinagre de Jerez','Caper berries in sherry vinegar','1 año|30 días','acido',
'Alcaparrones lavados: 300 g; Vinagre de Jerez o de vino tinto: 200 ml; Agua: 100 ml; Ajo: 1 diente',
'Lava los alcaparrones para quitarles la sal.|Envásalos con el ajo entero.|Hierve el vinagre con el agua y cúbrelos.');
R('lux','Mini nabos con soya y miel','Baby turnips with soy and honey','6 meses|20 días','acido',
'Mini nabos enteros: 500 g; Salsa de soya: 200 ml; Vinagre de arroz: 100 ml; Miel: 50 g; Ají rojo en rodajas: 1',
'Deja un pedacito de tallo verde por estética.|Hierve la soya con vinagre y miel.|Envasa con el ají y cubre con el líquido caliente. En frasco ámbar se ve brillante.');

/* ---------- CONDIMENTOS, SALES Y ACEITES ---------- */
R('con','Mostaza a la antigua','Whole-grain mustard','6 meses|nevera','nevera',
'Mostaza amarilla en grano: 100 g; Mostaza oscura en grano: 50 g; Vinagre de manzana: 150 ml; Vino blanco seco: 100 ml; Miel: 1 cucharada; Sal',
'Remoja las semillas 24 horas en el vinagre y el vino.|Licúa la mitad y deja la otra mitad entera.|Une todo con miel y sal y envasa en frascos pequeños. Mejora después de una semana.');
R('con','Ketchup de guayaba','Guava ketchup','6 meses|20 días','acido',
'Bocadillo o pasta de guayaba en cubos: 500 g; Vinagre de manzana: 200 ml; Cebolla picada: 1; Ajo: 1 diente; Ají en hojuelas: 1 pizca; Agua',
'Derrite la guayaba al fuego con el vinagre y un poco de agua.|Sofríe cebolla y ajo y súmalos.|Licúa todo liso y reduce hasta que tenga textura de ketchup. Va con cerdo y queso frito.');
R('con','Pasta de rábano picante','Horseradish paste','3 meses|nevera','nevera',
'Rábano picante fresco rallado: 200 g; Vinagre blanco: 100 ml; Azúcar: 1 cucharada; Sal al gusto',
'Ralla en un lugar ventilado: hace llorar.|Mezcla con vinagre, azúcar y sal y procesa hasta pasta.|Guarda en nevera.');
R('con','Sal de hierbas toscana','Tuscan herb salt','1 año|—','seco',
'Sal gruesa: 500 g; Romero fresco: 1 manojo pequeño; Salvia fresca: 1/2 manojo; Ajo fresco: 2 dientes; Ralladura de 1 limón amarillo',
'Pulsa en el procesador romero, salvia y ajo.|Mezcla con la sal y la ralladura en una bandeja.|Seca en horno a 90–100 °C con la puerta entreabierta 30 a 40 minutos y deja enfriar antes de envasar.');
R('con','Aceite de ají ahumado','Smoked chili oil','1 año|—','seco',
'Aceite de oliva o girasol premium: 300 ml; Ají rojo deshidratado: 30 g; Páprika ahumada: 1 cucharada; Ajo deshidratado en láminas: 5 g',
'Calienta el aceite a 70 °C, sin hervir, y agrega la páprika.|Pon ají y ajo secos en el frasco.|Vierte el aceite caliente, deja enfriar y tapa. Solo ingredientes secos: guárdalo lejos de la luz.');
R('con','Vinagre de uva de monte','Wild grape vinegar','1 año|—','seco',
'Uvas de monte maduras: 300 g; Vinagre blanco o de manzana: 500 ml; Azúcar blanco: 1 cucharada',
'Lava y machaca un poco las uvas.|Agrega vinagre y azúcar, tapa con un trapo y deja 15 días en lugar oscuro.|Cuela con filtro de papel y embotella en botellas esterilizadas.');
R('con','Pasta de ajo asado y hierbas','Roasted garlic spread','30 días|nevera','nevera',
'Cabezas de ajo enteras: 5; Aceite de oliva: 100 ml; Sal marina y pimienta negra; Romero y tomillo secos',
'Corta la punta de las cabezas, rocía aceite y sal y envuélvelas en aluminio.|Hornea 45 minutos a 180 °C y exprime la pulpa.|Mezcla con aceite, hierbas y pimienta, envasa con una capa de aceite arriba. Nevera obligatoria.');
R('con','Sal de vino tinto','Red wine salt','1 año|—','seco',
'Sal gruesa: 500 g; Vino tinto Malbec o Cabernet: 250 ml',
'Reduce el vino hasta que queden unos 50 ml de jarabe.|Mezcla con la sal hasta teñir todos los cristales.|Seca en bandeja a 80 °C por 20 minutos y envasa ya fría.');
R('con','Chimichurri en aceite de oliva','Chimichurri in olive oil','8 meses|3 meses','aceite',
'Hierbas secas (perejil, orégano, albahaca, ajo y cebolla): 100 g; Ají seco en hojuelas: 10 g; Vinagre de vino tinto: 100 ml; Aceite de oliva extra virgen: 300 ml; Sal: 15 g',
'Hidrata las hierbas en el vinagre 15 minutos (no te saltes este paso).|Agrega sal y aceite y mezcla.|Envasa cuidando que el aceite tape todo. Sabe mejor a los 3 días.');
R('con','Huevos de codorniz rosados','Pink beet quail eggs','6 meses|10 días','acido',
'Huevos de codorniz cocidos y pelados: 30; Vinagre blanco: 300 ml; Agua filtrada: 100 ml; Remolacha cruda: 2 rodajas; Sal: 15 g; Pimienta negra en granos',
'Pon la remolacha en el fondo y los huevos encima.|Hierve vinagre, agua y sal y viértelo.|Baño María de 15 minutos. A los 15 días la clara queda rosada.');
R('con','Mostaza de miel y cúrcuma','Honey turmeric mustard','6 meses|nevera','nevera',
'Mostaza amarilla en grano: 100 g; Vinagre de manzana: 100 ml; Miel pura: 50 g; Cúrcuma en polvo: 1 cucharadita; Sal al gusto',
'Remoja las semillas 12 horas en el vinagre.|Procesa con miel y cúrcuma hasta la textura que quieras.|Envasa en frascos pequeños. Los primeros días amarga; a la semana se compone.');
R('con','Pesto de albahaca bajo aceite','Basil pesto under oil','3 meses|15 días','nevera',
'Albahaca fresca: 2 tazas; Aceite de oliva extra virgen: 200 ml; Nueces o marañones: 50 g; Queso parmesano rallado: 50 g; Ajo: 1 diente; Sal',
'Pasa la albahaca 5 segundos por agua hirviendo para que no se oscurezca.|Procesa con marañones, ajo y la mitad del aceite; el queso se mezcla a mano.|Envasa y sella arriba con una capa de aceite.');
R('con','Relish de tomate verde','Green tomato relish','1 año|30 días','acido',
'Tomate verde firme en cubitos: 500 g; Cebolla blanca picada fina: 1; Vinagre de manzana: 200 ml; Azúcar: 100 g; Sal y semillas de mostaza',
'Deja tomate y cebolla con sal en un colador 1 hora.|Hierve vinagre, azúcar y mostaza.|Agrega los vegetales, cocina 10 minutos y envasa caliente.');
R('con','Ají dulce en vinagre de manzana','Sweet peppers in cider vinegar','1 año|30 días','acido',
'Ají dulce limpio: 500 g; Vinagre de manzana: 400 ml; Sal marina: 15 g; Azúcar: 1 cucharada',
'Blanquea los ajíes 40 segundos y pásalos a agua con hielo para que no pierdan color.|Envasa y cubre con vinagre, sal y azúcar hirviendo. De los más vendidos en Colombia.');
R('con','Aceite crocante de ají y ajonjolí','Crispy chili sesame oil','1 año|—','seco',
'Aceite de girasol: 300 ml; Ají en hojuelas: 50 g; Ajo frito deshidratado: 20 g; Ajonjolí tostado: 20 g; Sal y azúcar',
'Pon ají, ajo, ajonjolí, sal y azúcar en un frasco de vidrio resistente.|Calienta el aceite hasta que empiece a humear.|Viértelo con mucho cuidado: burbujea fuerte.');
R('con','Vinagre de hierbas frescas','Fresh herb vinegar','1 año|—','seco',
'Vinagre de vino blanco: 500 ml; Romero, tomillo y orégano frescos; Ají rojo entero: 1',
'Mete las hierbas limpias y secas y el ají en una botella bonita.|Calienta el vinagre a 60 °C y llénala. Con tapón de corcho luce muchísimo en kits.');
R('con','Tapenade de aceitunas negras','Black olive tapenade','4 meses|15 días','aceite',
'Aceitunas negras sin hueso: 300 g; Alcaparras lavadas: 2 cucharadas; Aceite de oliva: 100 ml; Jugo de 1/2 limón; Ajo: 1 diente',
'Procesa todo en pulsos: debe quedar rústico, no puré.|Envasa y termina con una capa de aceite encima.');
R('con','Sal de limón y pimienta','Lemon pepper salt','1 año|—','seco',
'Sal marina: 500 g; Ralladura de 4 limones; Pimienta negra molida gruesa: 30 g',
'Mezcla la ralladura con la sal y sécala en horno bajo como la sal toscana.|Cuando esté completamente seca, agrega la pimienta y envasa.');
R('con','Ajos rosados con flor de Jamaica','Pink hibiscus garlic','1 año|30 días','acido',
'Dientes de ajo pelados: 300 g; Vinagre blanco: 300 ml; Flor de Jamaica: 5 g; Sal: 10 g',
'Hierve el vinagre con la sal y la flor de Jamaica.|Acomoda los ajos y cúbrelos con el líquido morado hirviendo. Se vende solo por la foto.');
R('con','Mermelada de ají con trozos','Chunky chili jam','1 año|30 días','acido',
'Ají rojo picado con semillas: 200 g; Manzanas Gala en cubitos: 2; Azúcar blanco: 400 g; Jugo de 1 limón; Una pizca de sal',
'Cocina todo a fuego bajo hasta tener un almíbar espeso y los ajíes translúcidos.|Envasa caliente para que haga vacío solo. Con queso de cabra, queso crema y tostadas.');

/* ---------- AJÍES ARTESANALES ---------- */
R('aji','Salsa de ají rojo tradicional','Traditional red chili sauce','6 meses|30 días','acido',
'Ají rojo: 200 g; Vinagre de manzana: 1 taza; Agua: 1/2 taza; Ajo: 2 dientes; Cebolla picada: 1/2; Sal al gusto',
'Quita semillas si lo quieres menos picante.|Licúa todo, cocina 10 minutos a fuego bajo y deja enfriar.|Envasa en frasco esterilizado y deja reposar 7 días.');
R('aji','Ají entero en vinagre','Whole chilies in vinegar','6 meses|30 días','acido',
'Ají rojo: 100 g; Ají picante: 100 g; Vinagre de vino blanco: 200 ml; Sal: 1 cucharada',
'Lava los ajíes y ponlos enteros en el frasco esterilizado.|Cubre con el vinagre, agrega la sal y tapa.|Reposo de 10 días antes de consumir.');
R('aji','Salsa de ají con mango','Mango chili sauce','3 meses|15 días','nevera',
'Mango maduro: 1; Ajíes rojos: 5; Azúcar: 1 cucharadita; Sal: 1 cucharadita; Vinagre de manzana: 1/4 de taza',
'Pela y pica el mango.|Licúa con los ajíes, el azúcar, la sal y el vinagre hasta que quede lisa.|Envasa y deja reposar 7 días en nevera.');
R('aji','Salsa de ají con ajo','Garlic chili sauce','6 meses|30 días','acido',
'Ajíes rojos: 10; Ajo: 3 dientes; Vinagre de vino blanco: 1/2 taza; Sal: 1 cucharadita',
'Licúa todo.|Cocina 10 minutos a fuego bajo.|Envasa en vidrio esterilizado y reposa 5 días.');
R('aji','Ají dulce en limón','Sweet peppers in lime brine','1 mes|nevera','nevera',
'Ají dulce: 200 g; Jugo de limón: 1/2 taza; Agua: 1 taza; Sal: 1 cucharada',
'Lava los ajíes y ponlos en el frasco.|Mezcla limón, agua y sal y viértelo encima.|Tapa y deja 7 días en nevera.');
R('aji','Salsa de ají con jengibre','Ginger chili sauce','6 meses|30 días','acido',
'Ají rojo: 200 g; Jengibre rallado: 2 cucharadas; Vinagre de manzana: 1/2 taza; Sal: 1 cucharadita',
'Licúa todo hasta que quede suave.|Cocina 10 minutos a fuego bajo.|Envasa y reposa 7 días.');
R('aji','Ají en vinagre con hierbas','Herbed chilies in vinegar','6 meses|30 días','acido',
'Ají rojo: 100 g; Romero: 1 rama; Tomillo: 1 rama; Vinagre blanco: 1 taza; Sal: 1 cucharadita',
'Pon los ajíes enteros y las hierbas en el frasco.|Cubre con vinagre, agrega la sal y tapa.|Reposo de 15 días.');
R('aji','Salsa de ají con maracuyá','Passion fruit chili sauce','3 meses|15 días','acido',
'Pulpa de maracuyá: 1; Ajíes rojos: 5; Vinagre de manzana: 1/2 taza; Azúcar: 1 cucharada',
'Licúa todo hasta que quede homogéneo.|Cocina 10 minutos a fuego bajo.|Envasa y reposa 5 días.');
R('aji','Ají en aceite de oliva','Chilies in olive oil','3 meses|nevera','nevera',
'Ají picante: 100 g; Aceite de oliva: 1 taza; Ajo: 2 dientes',
'Lava y seca muy bien los ajíes y ponlos en el frasco.|Entibia el aceite con el ajo sin que hierva y viértelo encima.|Tapa, guarda en nevera y reposa 10 días.');
R('aji','Salsa de ají con zanahoria','Carrot chili sauce','6 meses|30 días','acido',
'Ají rojo: 100 g; Zanahoria mediana: 1; Cebolla: 1/2; Vinagre de manzana: 1/2 taza',
'Cocina la zanahoria hasta que esté blanda.|Licúala con lo demás hasta tener una salsa lisa.|Envasa y deja reposar 7 días.');

/* ---------- ESPECIALES DE NEVERA ---------- */
R('esp','Sardinas en aceite de oliva','Sardines in olive oil','2 semanas|nevera','nevera',
'Sardinas frescas: 1 kg; Aceite de oliva extra virgen: 1 taza; Vinagre de manzana o blanco: 1/2 taza; Agua: 1 taza; Cebolla grande en rodajas: 2; Ajo en rodajas: 4 dientes; Laurel: 1 hoja; Sal: 1 cucharadita; Pimienta negra; Romero y tomillo (opcional); Jugo de 1 limón',
'Limpia las sardinas y déjalas 20 minutos con limón, sal y pimienta.|En una olla haz cama de cebolla y ajo, pon las sardinas encima y agrega agua, vinagre, aceite y hierbas.|Cocina 1 hora a fuego bajo, deja enfriar y pasa a frascos cubiertas con el aceite de la olla. Nevera.');
R('esp','Sardinas con ají y ajo','Sardines with chili and garlic','2 semanas|nevera','nevera',
'Sardinas frescas: 1 kg; Aceite de oliva: 1/2 taza; Vinagre de manzana: 1/2 taza; Agua: 1 taza; Ajo en rodajas: 2 dientes; Laurel: 1 hoja; Ajíes rojos sin semilla picados: 2; Sal: 1 cucharadita; Pimienta negra',
'Limpia y sazona las sardinas.|Haz capas de ajo, sardina y ají y agrega agua, vinagre, aceite y laurel.|Cocina de 45 minutos a 1 hora a fuego bajo, enfría y envasa. Nevera.');
R('esp','Huevos de codorniz tradicionales','Classic pickled quail eggs','6 meses|10 días','acido',
'Huevos de codorniz: 30; Vinagre blanco: 1 taza; Agua: 1 taza; Sal: 1 cucharadita; Laurel: 1 hoja; Pimienta negra: 5 granos; Ajo en rodajas: 2 dientes',
'Cocina los huevos 4 minutos después del hervor, pélalos y resérvalos.|Hierve agua y vinagre con sal, laurel, pimienta y ajo.|Envasa, cubre con el líquido caliente, tapa y haz baño María.');
R('esp','Huevos de codorniz con ají','Quail eggs with chili','6 meses|10 días','acido',
'Huevos de codorniz: 30; Vinagre blanco: 1 taza; Agua: 1/2 taza; Sal: 1 cucharadita; Ají rojo sin semilla picado: 1; Pimienta negra: 5 granos; Ajo en rodajas: 2 dientes',
'Cocina y pela los huevos.|Hierve el líquido con sal, ajo y ají.|Envasa, cubre caliente y tapa. Entre más repose, más pica.');
R('esp','Arvejas con mantequilla','Buttered peas','1 semana|nevera','nevera',
'Arvejas frescas o congeladas: 500 g; Mantequilla sin sal: 3 cucharadas; Agua: 1/2 taza; Vinagre blanco: 1/2 taza; Sal: 1 cucharadita; Azúcar: 1 cucharadita; Ajo picado: 2 dientes; Laurel: 1 hoja; Pimienta negra',
'Cocina las arvejas 3 a 5 minutos y enfríalas.|Dora el ajo en la mantequilla y agrega agua, vinagre, sal, azúcar, laurel y pimienta; deja hervir.|Envasa, cubre caliente y guarda en nevera.');
R('esp','Salchichas en vinagre','Pickled sausages','2 semanas|nevera','nevera',
'Salchichas: 500 g; Vinagre blanco: 1 taza; Agua: 1 taza; Sal: 1 cucharada; Azúcar: 1 cucharadita; Pimienta negra: 5 granos; Laurel: 2 hojas; Ajo en rodajas: 1 diente',
'Parte las salchichas y hiérvelas 3 a 4 minutos para quitar grasa.|Hierve 5 minutos vinagre, agua, sal, azúcar, pimienta, laurel y ajo.|Envasa, cubre caliente, deja enfriar y lleva a nevera.');
R('esp','Muchacho en vinagreta','Beef round in vinaigrette','1 semana|nevera','nevera',
'Muchacho redondo: 1 kg; Vinagre de vino tinto: 2 tazas; Agua: 1 taza; Sal: 1 cucharada; Azúcar: 1 cucharada; Pimienta negra: 5 granos; Laurel: 2 hojas; Cebolla grande en rodajas: 1; Ajo picado: 3 dientes; Ají rojo (opcional): 1; Perejil picado: 1/2 taza',
'Cocina la carne cubierta de agua cerca de 1 hora, hasta que esté blanda.|Hierve 5 minutos la vinagreta con todos los condimentos.|Tajea fino, cubre con la vinagreta caliente, agrega perejil y lleva a nevera al enfriar.');
R('esp','Berenjena verde tradicional','Classic green eggplant','2 semanas|nevera','nevera',
'Berenjena verde en rodajas: 500 g; Vinagre de manzana: 1 taza; Agua: 1 taza; Sal: 1 cucharada; Azúcar: 1 cucharada; Ajo en rodajas: 3 dientes; Pimienta negra: 5 granos; Laurel: 2 hojas',
'Hierve 5 minutos vinagre, agua, sal, azúcar, ajo, pimienta y laurel.|Pon la berenjena en el frasco y vierte el líquido caliente.|Tapa, deja enfriar y pasa a nevera.');
R('esp','Berenjena verde con ají y cebolla','Green eggplant with chili and onion','2 semanas|nevera','nevera',
'Berenjena verde partida por la mitad: 500 g; Vinagre de vino tinto: 1 taza; Agua: 1 taza; Sal: 1 cucharada; Azúcar: 1 cucharada; Cebolla mediana en rodajas: 1; Ají rojo en rodajas: 1; Pimienta negra: 5 granos',
'Hierve 5 minutos el líquido con cebolla, ají y pimienta.|Vierte sobre la berenjena en el frasco.|Tapa, enfría y pasa a nevera.');
R('esp','Palmito tradicional en vinagreta','Hearts of palm in vinaigrette','2 semanas|nevera','nevera',
'Palmito en trozos o rodajas: 500 g; Vinagre de vino tinto: 1 taza; Agua: 1 taza; Sal: 1 cucharada; Azúcar: 1 cucharada; Ajo en rodajas: 3 dientes; Pimienta negra: 5 granos; Laurel: 2 hojas',
'Si el palmito es fresco, cocínalo en agua con sal hasta ablandar.|Hierve 5 minutos la vinagreta.|Envasa cubriendo todo, tapa y pasa a nevera.');
R('esp','Queso de nudos con hierbas','String cheese with herbs','1 semana|nevera','nevera',
'Queso de nudos en trozos: 500 g; Aceite de oliva: 1 taza; Vinagre blanco: 1 taza; Sal: 1 cucharada; Ajo entero: 4 dientes; Orégano seco: 1 cucharadita; Tomillo seco: 1 cucharadita; Pimienta negra: 5 granos',
'Corta el queso y esteriliza los frascos.|Entibia aceite, vinagre, sal, ajo y hierbas.|Cubre el queso con la mezcla y lleva a nevera.');
R('esp','Carne seca en conserva','Dried salted beef preserve','1 semana|nevera','nevera',
'Carne seca salada: 500 g; Aceite de oliva: 1 taza; Vinagre de manzana: 1 taza; Sal: 1 cucharada; Ajo en rodajas: 4 dientes; Pimienta negra en grano: 1 cucharada; Laurel: 2 hojas; Ají rojo (opcional): 1',
'Desala la carne 24 horas cambiando el agua, cocínala y desmecha.|Entibia aceite, vinagre y condimentos.|Envasa intercalando, cubre del todo, enfría y lleva a nevera.');
R('esp','Pollo desmechado en conserva','Shredded chicken preserve','5 días|nevera','nevera',
'Pechuga cocida y desmechada: 500 g; Aceite de oliva: 1 taza; Vinagre blanco: 1 taza; Sal: 1 cucharada; Ajo picado: 4 dientes; Tomillo seco: 1 cucharadita; Orégano seco: 1 cucharadita; Pimienta negra: 5 granos',
'Cocina la pechuga en agua con sal, desmecha y enfría.|Entibia aceite, vinagre y condimentos.|Cubre el pollo en frascos esterilizados y a nevera. Consumo rápido.');
R('esp','Chorizo en conserva','Chorizo in oil','1 semana|nevera','nevera',
'Chorizo en rodajas: 500 g; Aceite de oliva: 1 taza; Vinagre de manzana: 1/2 taza; Sal: 1 cucharada; Ajo en rodajas: 4 dientes; Pimienta negra: 5 granos; Ají rojo (opcional): 1; Laurel: 2 hojas',
'Dora el chorizo en sartén y deja enfriar.|Entibia aceite, vinagre y condimentos.|Cubre el chorizo en los frascos y a nevera.');
R('esp','Pavo ahumado en aceite','Smoked turkey in oil','1 semana|nevera','nevera',
'Pechuga de pavo ahumada en rodajas: 500 g; Aceite de oliva: 1 taza; Vinagre de vino blanco: 1/2 taza; Sal: 1 cucharada; Ajo picado: 4 dientes; Pimienta negra: 5 granos; Romero seco: 1 cucharadita',
'Corta el pavo.|Entibia aceite, vinagre, ajo, pimienta y romero.|Cubre el pavo en los frascos y a nevera.');
R('esp','Queso campesino fresco con hierbas','Fresh farmer cheese with herbs','1 semana|nevera','nevera',
'Queso campesino fresco en cubos: 500 g; Aceite de oliva extra virgen: 1 taza; Vinagre de vino blanco: 1/2 taza; Orégano, tomillo y romero secos: 1 cucharadita de cada uno; Ajo en rodajas: 4 dientes; Laurel: 1 hoja; Sal y pimienta en grano',
'Corta el queso y esteriliza los frascos.|Entibia sin hervir aceite, vinagre, ajo y hierbas.|Intercala queso y condimentos, cubre del todo y a nevera.');
R('esp','Queso costeño con ají y laurel','Costeño cheese with chili and bay','1 semana|nevera','nevera',
'Queso costeño en cubos: 500 g; Aceite de oliva: 1 taza; Vinagre de vino tinto: 1/4 de taza; Ají rojo en rodajas: 1; Laurel: 2 hojas; Pimienta negra: 5 granos; Orégano seco: 1 cucharadita; Sal al gusto',
'Corta el queso en cubos.|Entibia aceite, vinagre, ají, laurel, pimienta y orégano.|Cubre el queso y guarda en nevera.');
R('esp','Salami con vinagre balsámico','Salami in balsamic','1 semana|nevera','nevera',
'Salami en rodajas: 300 g; Aceite de oliva: 1/2 taza; Vinagre balsámico: 1/4 de taza; Ajo en rodajas: 4 dientes; Pimienta negra en grano: 1 cucharadita; Laurel: 2 hojas; Romero seco: 1 cucharadita',
'Entibia aceite, balsámico, ajo, romero y pimienta.|Cubre el salami en los frascos.|Enfría y a nevera.');
R('esp','Jamón en aceite con hierbas','Ham in herb oil','1 semana|nevera','nevera',
'Jamón en cubos: 300 g; Aceite de oliva extra virgen: 1 taza; Orégano seco: 1 cucharadita; Romero seco: 1 cucharadita; Ajo en rodajas: 4 dientes; Laurel: 1 hoja; Pimienta negra',
'Calienta unos minutos el aceite con ajo y hierbas, sin hervir.|Cubre el jamón en frascos esterilizados.|A nevera; listo en 3 a 5 días.');
R('esp','Vegetales agridulces','Sweet and sour vegetables','2 semanas|nevera','nevera',
'Zanahoria en rodajas: 200 g; Pepino cohombro en rodajas: 200 g; Calabacín en rodajas: 150 g; Cebolla morada en rodajas finas: 1; Vinagre de manzana: 1/2 taza; Agua: 1/2 taza; Azúcar: 1/4 de taza; Sal: 1 cucharadita; Mostaza en grano: 1 cucharadita; Miel (opcional): 1 cucharada',
'Hierve rápido zanahoria, pepino y calabacín y escurre.|Hierve 5 minutos vinagre, agua, azúcar, sal, mostaza y miel.|Envasa con la cebolla, cubre y a nevera.');
R('esp','Vegetales al natural','Plain mixed vegetables','2 semanas|nevera','nevera',
'Zanahoria en cubos: 200 g; Guatila en cubos: 150 g; Batata en cubos: 100 g; Cebolla en rodajas: 1; Vinagre blanco: 1 taza; Agua: 2 tazas; Sal: 1 cucharadita; Azúcar: 1 cucharadita; Pimienta negra: 5 granos; Laurel: 2 hojas',
'Cocina los vegetales 5 minutos y escurre.|Hierve 5 minutos el líquido con los condimentos.|Envasa, cubre y deja en nevera.');
