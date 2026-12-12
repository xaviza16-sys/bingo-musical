// Keep the order of the v1 entries to preserve links to existing rounds.
const groups = [
  ['España', '90', `
Héroes del Silencio|Entre dos tierras
Extremoduro|So payaso
Los Planetas|Qué puedo hacer
Jarabe de Palo|La flaca
Los Rodríguez|Sin documentos
Alejandro Sanz|Corazón partío
Estopa|La raja de tu falda
Celtas Cortos|20 de abril
Presuntos Implicados|Cómo hemos cambiado
Amaral|Tardes
M-Clan|Llamando a la Tierra
Los Piratas|El tercer pie
La Oreja de Van Gogh|Cuéntame al oído
Fito & Fitipaldis|Rojitas las orejas
Luz Casal|Piensa en mí
    `],
  ['Internacional', '90', `
Nirvana|Smells Like Teen Spirit
Oasis|Wonderwall
The Cranberries|Zombie
Spice Girls|Wannabe
Britney Spears|…Baby One More Time
Backstreet Boys|I Want It That Way
R.E.M.|Losing My Religion
No Doubt|Don't Speak
Radiohead|Creep
Natalie Imbruglia|Torn
Cher|Believe
Madonna|Vogue
Blur|Song 2
Whitney Houston|I Will Always Love You
Daft Punk|Around the World
    `],
  ['España', '00', `
Amaral|Sin ti no soy nada
La Oreja de Van Gogh|Rosas
El Canto del Loco|Zapatillas
Pereza|Princesas
Melendi|Caminando por la vida
Fito & Fitipaldis|Soldadito marinero
Estopa|Tu calorro
La Quinta Estación|El sol no regresa
David Bisbal|Ave María
Chambao|Ahí estás tú
Bebe|Ella
Despistaos|Física o química
Pignoise|Nada que perder
Sidonie|El incendio
Nena Daconte|Tenía tanto que darte
    `],
  ['Internacional', '00', `
The Killers|Mr. Brightside
Coldplay|Viva la Vida
The White Stripes|Seven Nation Army
Beyoncé & Jay-Z|Crazy in Love
Rihanna & Jay-Z|Umbrella
Lady Gaga|Poker Face
Avril Lavigne|Complicated
Amy Winehouse|Rehab
Linkin Park|In the End
Gorillaz|Feel Good Inc.
Kylie Minogue|Can't Get You Out of My Head
Outkast|Hey Ya!
Kelly Clarkson|Since U Been Gone
Green Day|Boulevard of Broken Dreams
Shakira & Wyclef Jean|Hips Don't Lie
    `],
  ['España', '10', `
Love of Lesbian|Allí donde solíamos gritar
Vetusta Morla|Los días raros
Izal|La mujer de verde
Leiva|Terriblemente cruel
Dani Martín|Cero
Pablo Alborán|Solamente tú
Rozalén|La puerta violeta
Rosalía|Malamente
Aitana|Teléfono
La Pegatina|Mari Carmen
Morat & Álvaro Soler|Yo contigo, tú conmigo
La Casa Azul|Podría ser peor
Efecto Pasillo|Pan y mantequilla
Vanesa Martín|Complicidad
Manuel Carrasco|Qué bonito es querer
    `],
  ['Internacional', '10', `
Adele|Rolling in the Deep
Daft Punk & Pharrell Williams|Get Lucky
Mark Ronson & Bruno Mars|Uptown Funk
The Weeknd|Blinding Lights
Taylor Swift|Shake It Off
Sia|Chandelier
Gotye & Kimbra|Somebody That I Used to Know
Ed Sheeran|Shape of You
Imagine Dragons|Radioactive
Avicii|Wake Me Up
Billie Eilish|bad guy
Dua Lipa|New Rules
Luis Fonsi & Daddy Yankee|Despacito
Miley Cyrus|Wrecking Ball
Arctic Monkeys|Do I Wanna Know?
    `],
  ['España', '20', `
Ginebras|La típica canción
CAROLINA DURANTE|Granja Escuela
Amaia|Yamaguchi
Rigoberta Bandini|Ay mamá
Zahara|Merichane
Dani Fernández|Clima tropical
Arde Bogotá|Los perros
Fito & Fitipaldis|Cada vez cadáver
Aitana & Martin Garrix|Not Giving Up On Us
Rosalía|Despechá
La La Love You & Samuraï|El principio de algo
Dani Martín|No, no vuelve
Lola Índigo, TINI & Belinda|La niña de la escuela
Aitana|Superestrella
Leiva|Cuando te muerdes el labio
    `],
  ['Internacional', '20', `
Dua Lipa|Levitating
Olivia Rodrigo|good 4 u
Harry Styles|As It Was
Miley Cyrus|Flowers
Sabrina Carpenter|Espresso
Teddy Swims|Lose Control
Chappell Roan|Good Luck, Babe!
Billie Eilish|BIRDS OF A FEATHER
Lady Gaga & Bruno Mars|Die With a Smile
Bad Bunny|DtMF
Olivia Dean|Man I Need
Bruno Mars|I Just Might
Harry Styles|American Girls
Olivia Rodrigo|drop dead
Taylor Swift|Anti-Hero
    `],
];

export const catalog = groups.flatMap(([scene, decade, list], group) =>
  list.trim().split('\n').map((line, index) => {
    const [artist, title] = line.split('|');
    return { id: `${group}-${index}`, title, artist, scene, decade, group };
  }),
);
