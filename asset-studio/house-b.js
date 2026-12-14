// House B: architectural depth and bold silhouette at city-builder scale.
// One canonical design per upgrade level, within a single tile.
export function drawHouseB(kit,x=0,z=0,level=1){
 const {block,part,roofGeo,sphere,cylinder}=kit;
 const plaster=0xf5e4bf,trim=0xdac29a,beam=0x75523b,shutter=0x386b80,shadow=0x273b3a;
 const h=.49+Math.max(0,level-1)*.20;
 const B=(u,y,v,w,a,d,c,k='plain')=>block(x+u,y,z+v,w,a,d,c,k);
 const P=(geo,c,u,y,v,w,a,d,k='plain')=>part(geo,c,x+u,y,z+v,w,a,d,k);
 // Broad masonry footing and raised doorstep.
 B(0,.01,0,.94,.035,.94,0xc6b38e,'road');
 B(-.055,.045,-.06,.78,.08,.70,0xb7a282,'ashlar');
 B(-.055,.125,-.06,.69,h,.59,plaster,'plaster');
 B(-.055,.125,-.06,.72,.065,.62,trim,'ashlar');
 // Bold corner pilasters, lintels and eaves, rather than noisy surface textures.
 for(const u of [-.385,.275])for(const v of [-.343,.223])B(u,.19,v,.055,h-.065,.055,0xe0c9a0,'plaster');
 B(-.055,.125+h-.055,-.06,.73,.065,.63,beam,'wood');
 B(-.055,.125+h-.09,-.06,.72,.032,.62,trim,'ashlar');
 // Real roof geometry: overhang, transverse raised tile bands, longitudinal tile courses.
 function tiledRoof(u,y,v,w,d,pitch){
   B(u,y-.025,v,w+.025,.055,d+.025,beam,'wood');
   P(roofGeo,0xcd7947,u,y+.018,v,w,pitch,d,'roof');
   for(let j=0;j<5;j++){
     let zz=v-d*.4+j*d*.2;
     P(roofGeo,j%2?0xd3854c:0xe09256,u,y+.026,zz,w+.008,pitch+.007,.020,'roof');
   }
   for(const side of [-1,1]){
     for(const f of [.20,.58,.92]){
       let uu=u+side*w*.5*f,yy=y+.018+pitch*(1-f);
       B(uu,yy,v,.020,.020,d+.012,0xdb8950,'plain');
     }
     B(u+side*w*.49,y-.005,v,.045,.050,d+.026,0xb96c3d,'wood');
   }
   B(u,y+pitch+.018,v,.057,.052,d+.032,0xe19458,'roof');
 }
 tiledRoof(-.055,.125+h,-.06,.80,.70,.275);
 // Two prominent front-facing shuttered windows and deeply framed side openings.
 function frontWindow(u,y,v,w=.105){
   B(u,y-.019,v,w+.075,.165,.033,trim,'ashlar');
   B(u,y,v+.023,w,.117,.025,shadow);
   B(u,y+.051,v+.041,.016,.115,.019,0xb18b62);
   B(u,y+.052,v+.046,w,.018,.016,0xb18b62);
   for(const s of [-1,1])B(u+s*(w/2+.025),y,v+.032,.043,.117,.029,shutter,'wood');
   B(u,y-.027,v+.025,w+.092,.036,.075,0xf2d9ae,'ashlar');
   B(u,y+.122,v+.025,w+.087,.028,.055,beam,'wood');
 }
 function sideWindow(v,y,u,side){
   B(u,y-.019,v,.034,.165,.175,trim,'ashlar');
   B(u+side*.023,y,v,.025,.117,.102,shadow);
   for(const s of [-1,1])B(u+side*.032,y,v+s*.074,.029,.117,.038,shutter,'wood');
   B(u+side*.025,y-.027,v,.068,.036,.192,0xf2d9ae,'ashlar');
 }
 frontWindow(.12,.30,.235);
 for(const side of [-1,1]){sideWindow(-.15,.30,-.055+side*.349,side);sideWindow(.04,.30,-.055+side*.349,side)}
 B(-.15,.281,-.365,.19,.165,.033,trim,'ashlar');
 for(const s of [-1,1])B(-.15+s*.077,.30,-.388,.04,.117,.028,shutter,'wood');
 B(-.15,.30,-.365,.115,.117,.025,shadow);
 B(-.15,.273,-.38,.19,.032,.055,trim,'ashlar');
 // Offset lower entrance wing with a separate tiled roof, an open porch and visible timber columns.
 B(-.22,.055,.31,.35,.065,.28,trim,'ashlar');
 B(-.22,.12,.252,.27,.26,.16,plaster,'plaster');
 B(-.22,.12,.338,.142,.22,.025,0x563c2b,'wood');
 for(const u of [-.35,-.09]){B(u,.12,.415,.047,.235,.047,beam,'wood');B(u,.12,.415,.066,.04,.066,trim,'ashlar')}
 B(-.22,.355,.335,.35,.055,.25,beam,'wood');
 tiledRoof(-.22,.405,.335,.37,.26,.11);
 B(-.22,.045,.445,.24,.055,.085,trim,'ashlar');
 // Domestic courtyard: stone bench, planter and amphora visible from above.
 B(.24,.05,.34,.27,.035,.25,0xd9cba9,'plaza');
 B(.395,.085,.34,.046,.16,.26,plaster,'plaster');
 B(.395,.245,.34,.061,.027,.27,trim,'ashlar');
 B(.23,.085,.442,.24,.105,.046,plaster,'plaster');
 B(.23,.19,.442,.25,.025,.059,trim,'ashlar');
 P(cylinder,0xb46b43,.16,.15,.34,.047,.12,.047);
 P(sphere,0xc88c59,.16,.16,.34,.067,.066,.067);
 P(cylinder,0x78503a,.16,.222,.34,.037,.022,.037);
 B(.31,.085,.32,.12,.04,.12,0xa59166);
 P(sphere,0x748f4d,.31,.18,.32,.065,.08,.065);
 // A small square hearth chimney gives a distinctive roof silhouette.
 B(.185,.125+h+.09,-.23,.10,.25,.10,0xd4b991,'ashlar');
 B(.185,.125+h+.34,-.23,.13,.035,.13,beam,'ashlar');
 if(level>1){
   frontWindow(-.15,.125+h-.24,.235,.085);frontWindow(.12,.125+h-.24,.235,.085);
   B(.015,.125+h-.29,.295,.40,.045,.12,beam,'wood');
   for(let j=-2;j<=2;j++)B(.015+j*.085,.125+h-.245,.345,.025,.105,.026,beam,'wood');
   B(.015,.125+h-.14,.345,.41,.028,.035,beam,'wood');
 }
}
