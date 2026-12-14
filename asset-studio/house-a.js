// POLIS house concept A. Coordinates are in the game's existing one-tile units.
// All houses at the same upgrade level share exactly one silhouette.
// This module has no simulation, save or world dependencies.
export function drawHouseA(kit,x=0,z=0,level=1){
 const {block,part,roof3,window3,pot3,sphere}=kit;
 const h=.40+Math.max(0,level-1)*.18;
 const wall=0xf0dfc0, roof=0xc77946, stone=0xc8b89b, timber=0x98704b;
 // Rectangular domestic main room and a small perpendicular entrance wing.
 block(x,.015,z,.90,.035,.89,0xc2ad87,'road');
 block(x-.07,.05,z-.095,.70,.055,.61,stone,'ashlar');
 block(x-.07,.105,z-.095,.66,h,.57,wall,'plaster');
 roof3(x-.07,.105+h,z-.095,.73,.65,roof,.225);
 // Recessed door on the visible facade; the side wing is always in the same place.
 block(x-.15,.105,z+.198,.17,.27,.028,0x604632,'wood');
 block(x-.15,.092,z+.265,.25,.05,.13,stone,'ashlar');
 window3(x+.12,.245,z+.198,.10);
 // Side-facing shutter, built out of simple planes rather than painted detail.
 block(x-.405,.255,z-.10,.023,.125,.12,0x25464c,'plain');
 for(const d of [-1,1])block(x-.42,.255,z-.10+d*.082,.028,.125,.036,0x397b89,'wood');
 // A lower, projecting porch with its own eave creates an unmistakable stepped shape.
 block(x-.255,.10,z+.285,.25,.245,.22,wall,'plaster');
 roof3(x-.255,.345,z+.285,.30,.29,roof,.10);
 block(x-.255,.10,z+.399,.115,.19,.022,0x70513a,'wood');
 // Small domestic courtyard: low plaster boundary, terracotta jar and planted shrub.
 block(x+.24,.05,z+.31,.26,.065,.19,0xb8ae83,'ground');
 block(x+.39,.05,z+.285,.045,.13,.28,wall,'plaster');
 block(x+.29,.05,z+.41,.21,.13,.045,wall,'plaster');
 pot3(x+.20,z+.32,.07);
 part(sphere,0x71894d,x+.32,.155,z+.29,.075,.085,.075);
 // Higher tiers retain the same house design and gain an upper balcony.
 if(level>1){
   window3(x-.18,.49,z+.198,.085);window3(x+.09,.49,z+.198,.085);
   block(x-.02,.43,z+.25,.40,.045,.12,timber,'wood');
   for(let k=-2;k<=2;k++)block(x-.02+k*.08,.475,z+.31,.022,.095,.025,timber,'wood');
   block(x-.02,.565,z+.31,.40,.026,.026,timber,'wood');
 }
}
