// Original lightweight SVG pictograms, embedded locally; no additional network dependency.
const iconPaths={
 wheat:'M12 22V3M12 8C6 8 4 4 4 2c5 0 8 3 8 6M12 13C6 13 4 9 4 7c5 0 8 3 8 6M12 18C6 18 4 14 4 12c5 0 8 3 8 6M12 8c6 0 8-4 8-6-5 0-8 3-8 6M12 13c6 0 8-4 8-6-5 0-8 3-8 6M12 18c6 0 8-4 8-6-5 0-8 3-8 6',
 wood:'M3 8h13l5 4v7H8l-5-4ZM3 8l5 4h13M8 12v7M13 15h4',stone:'M3 17l3-9 7-5 7 6 2 8-5 4H7Z M6 8l7 5 7-4M13 13l4 8',
 coin:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7v10M9 9h5a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h5',
 people:'M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM2 21v-3a7 7 0 0 1 14 0v3ZM17 4a4 4 0 0 1 0 7M19 14a5 5 0 0 1 3 5v2',
 heart:'M12 21 3 12C-1 5 7 1 12 7c5-6 13-2 9 5Z',shield:'M12 2 21 6v7c0 5-9 9-9 9s-9-4-9-9V6ZM8 12l3 3 5-6',
 plus:'M12 5v14M5 12h14',minus:'M5 12h14',fit:'M9 3H3v6M15 3h6v6M3 15v6h6M21 15v6h-6',rotate:'M20 7v-5M20 7h-5M20 7a9 9 0 1 0 1 8',
 play:'M8 4l13 8-13 8Z',pause:'M8 4v16M16 4v16',calendar:'M4 5h16v16H4ZM8 2v6M16 2v6M4 11h16M9 15h2M14 15h2',save:'M4 3h13l4 4v14H3V3ZM7 3v7h10V3M7 21v-7h10v7',new:'M4 4h16v16H4ZM12 8v8M8 12h8',
 city:'M3 21V9l6-4v16M9 21V3l7 4v14M16 21v-9l5-3v12M2 21h20M12 9h1M12 13h1',industry:'M3 21V10l6 4V8l6 5V3h4l2 18ZM6 17h2M11 17h2M16 17h2',
 trade:'M3 8h18M17 4l4 4-4 4M21 16H3M7 12l-4 4 4 4',queue:'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1',ledger:'M4 3h16v18H4ZM8 3v18M11 8h6M11 12h6M11 16h6',
 layers:'M12 3 22 8 12 13 2 8ZM2 12l10 5 10-5M2 16l10 5 10-5',inspect:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM15 15l6 6',upgrade:'M12 3 5 10h5v11h4V10h5Z',size:'M3 5h8v14H3ZM13 5h8v14h-8Z',house:'M2 11 12 3l10 8M5 10v11h14V10M10 21v-7h4v7',
 road:'M8 2 4 22M16 2l4 20M12 3v4M12 10v4M12 17v4',temple:'M2 8 12 2l10 6ZM4 21h16M2 18h20M6 9v9M12 9v9M18 9v9',tree:'M12 2 5 11h4l-5 6h7v5h2v-5h7l-5-6h4Z',pick:'M4 21 17 8M5 5c7-5 13-3 16 4l-4-1-5-5',
 market:'M3 9l3-6h12l3 6M3 9v3h18V9M5 12v9h14v-9M9 21v-5h6v5',anchor:'M12 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 8v14M7 12h10M3 15c0 5 4 7 9 7s9-2 9-7M3 15l3 2M21 15l-3 2',
 tower:'M5 3v5h14V3M5 3h3v3h3V3h3v3h3V3h2M7 8l-2 13h14L17 8M10 21v-6h4v6',wall:'M2 7h20v14H2ZM2 14h20M8 7v7M16 7v7M6 14v7M14 14v7',well:'M3 14h18v7H3ZM5 14V6l7-4 7 4v8M9 8h6v5H9',box:'M3 7 12 2l9 5v14H3ZM3 7l9 5 9-5M12 12v9',clinic:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',fish:'M2 12c5-8 12-8 16 0-4 8-11 8-16 0ZM18 12l4-5v10ZM7 11h1',fire:'M12 2c3 6 1 8 5 10l2-4c5 9 0 14-7 14S1 15 6 8l2 4Z',hammer:'M3 21 14 10M10 6l5-4 7 7-4 5Z',school:'M3 8 12 3l9 5-9 5ZM5 10v7l7 4 7-4v-7',bath:'M3 12h18v5c0 4-4 4-9 4s-9 0-9-4ZM6 12V5a3 3 0 0 1 6 0',garden:'M12 22V10M12 15C3 15 3 5 3 5s9 0 9 10ZM12 12c0-8 9-9 9-9s0 9-9 9',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7'
};
function ico(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(iconPaths[n]||iconPaths.box)+'"/></svg>'}
const tabIcon={Workforce:'people',Disasters:'fire',Diplomacy:'temple',Fleet:'anchor',Army:'shield',City:'city',Economy:'industry',Military:'shield',People:'people',Trade:'trade','Build queue':'queue',Ledger:'ledger',Overlays:'layers'},buildingIcon={firehouse:'well',shipyard:'anchor',house:'house',road:'road',temple:'temple',farm:'wheat',wood:'tree',quarry:'pick',market:'market',port:'anchor',barracks:'shield',tower:'tower',wall:'wall',well:'well',granary:'box',clinic:'clinic',orchard:'tree',gate:'tower',fish:'fish',mine:'pick',kiln:'fire',smelter:'fire',smith:'hammer',warehouse:'box',school:'school',bath:'bath',garden:'garden',remove:'trash'};
