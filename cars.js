// Makes and models for the quote form. To add a model, put it in the list for its make, separated by a comma.
var CARS={
"Abarth":"124 Spider,500,500e,595,600e,695,Punto",
"Alfa Romeo":"147,156,159,Brera,Giulia,Giulietta,GT,Junior,MiTo,Spider,Stelvio,Tonale",
"Aston Martin":"DB7,DB9,DB11,DB12,DBS,DBX,Rapide,Vanquish,Vantage",
"Audi":"80,A1,A2,A3,A4,A5,A6,A7,A8,e-tron,e-tron GT,Q2,Q3,Q4 e-tron,Q5,Q6 e-tron,Q7,Q8,R8,RS3,RS4,RS5,RS6,RS7,S1,S3,S4,S5,S6,SQ5,SQ7,TT",
"Bentley":"Arnage,Bentayga,Continental GT,Flying Spur,Mulsanne",
"BMW":"1 Series,2 Series,3 Series,4 Series,5 Series,6 Series,7 Series,8 Series,i3,i4,i5,i7,i8,iX,iX1,iX2,iX3,M2,M3,M4,M5,M8,X1,X2,X3,X4,X5,X6,X7,Z3,Z4",
"BYD":"Atto 2,Atto 3,Dolphin,Dolphin Surf,Seal,Seal U,Sealion 7",
"Chevrolet":"Aveo,Camaro,Captiva,Corvette,Cruze,Matiz,Orlando,Spark,Trax",
"Chrysler":"300C,Crossfire,Delta,Grand Voyager,PT Cruiser,Ypsilon",
"Citroen":"Ami,Berlingo,C1,C2,C3,C3 Aircross,C3 Picasso,C4,C4 Cactus,C4 Picasso,C4 SpaceTourer,C4 X,C5,C5 Aircross,C5 X,Dispatch,DS3,DS4,DS5,Relay,Saxo,Xsara",
"Cupra":"Ateca,Born,Formentor,Leon,Tavascan,Terramar",
"Dacia":"Bigster,Duster,Jogger,Logan,Sandero,Sandero Stepway,Spring",
"Daihatsu":"Copen,Sirion,Terios",
"Dodge":"Caliber,Challenger,Charger,Journey,RAM",
"DS":"DS 3,DS 3 Crossback,DS 4,DS 5,DS 7,DS 9",
"Ferrari":"296,360,458,488,812,California,F430,F8,Portofino,Purosangue,Roma",
"Fiat":"124 Spider,500,500e,500L,500X,600,Bravo,Doblo,Ducato,Fiorino,Grande Panda,Grande Punto,Panda,Punto,Qubo,Scudo,Talento,Tipo",
"Ford":"B-Max,C-Max,Capri,Cortina,Cougar,EcoSport,Edge,Escort,Explorer,Fiesta,Focus,Fusion,Galaxy,Grand C-Max,Granada,Ka,Ka+,Kuga,Mondeo,Mustang,Mustang Mach-E,Orion,Puma,Ranger,S-Max,Sierra,Tourneo Connect,Tourneo Courier,Tourneo Custom,Transit,Transit Connect,Transit Courier,Transit Custom",
"Genesis":"Electrified G80,G70,G80,GV60,GV70,GV80",
"GWM Ora":"03,Funky Cat",
"Honda":"Accord,Civic,Civic Type R,CR-V,CR-Z,e,e:Ny1,HR-V,Insight,Integra,Jazz,NSX,Prelude,S2000,ZR-V",
"Hyundai":"Bayon,Coupe,Getz,i10,i20,i30,i40,iLoad,Inster,Ioniq,Ioniq 5,Ioniq 6,Ioniq 9,ix20,ix35,Kona,Santa Fe,Tucson,Veloster",
"Ineos":"Grenadier,Quartermaster",
"Infiniti":"FX,G37,Q30,Q50,Q60,Q70,QX30,QX70",
"Isuzu":"D-Max,Rodeo,Trooper",
"Iveco":"Daily",
"Jaecoo":"5,7",
"Jaguar":"E-Pace,E-Type,F-Pace,F-Type,I-Pace,S-Type,X-Type,XE,XF,XJ,XK,XKR",
"Jeep":"Avenger,Cherokee,Compass,Grand Cherokee,Patriot,Renegade,Wrangler",
"Kia":"Carens,Cee'd,Ceed,EV3,EV4,EV5,EV6,EV9,Niro,Optima,Picanto,ProCeed,Rio,Sedona,Sorento,Soul,Sportage,Stinger,Stonic,Venga,XCeed",
"Lamborghini":"Aventador,Gallardo,Huracan,Murcielago,Revuelto,Temerario,Urus",
"Land Rover":"Defender,Discovery,Discovery Sport,Freelander,Range Rover,Range Rover Evoque,Range Rover Sport,Range Rover Velar",
"LDV":"Convoy,Deliver 9,eDeliver 3,Maxus,T90EV",
"Leapmotor":"C10,T03",
"Lexus":"CT,ES,GS,IS,LBX,LC,LS,NX,RC,RX,RZ,SC,UX",
"Lotus":"Elan,Eletre,Elise,Emeya,Emira,Esprit,Europa,Evora,Exige",
"MAN":"TGE",
"Maserati":"Ghibli,GranCabrio,GranTurismo,Grecale,Levante,MC20,Quattroporte",
"Mazda":"2,3,5,6,BT-50,CX-3,CX-30,CX-5,CX-60,CX-7,CX-80,MX-30,MX-5,RX-7,RX-8",
"McLaren":"540C,570S,600LT,650S,720S,750S,Artura,GT,GTS",
"Mercedes-Benz":"A-Class,AMG GT,B-Class,C-Class,Citan,CL,CLA,CLC,CLE,CLK,CLS,E-Class,EQA,EQB,EQC,EQE,EQS,EQV,G-Class,GL,GLA,GLB,GLC,GLE,GLK,GLS,M-Class,R-Class,S-Class,SL,SLC,SLK,Sprinter,V-Class,Viano,Vito,X-Class",
"MG":"3,4,5,Cyberster,GS,HS,IM5,IM6,MGB,MGF,S5,S6,S9,TF,ZR,ZS",
"MINI":"Aceman,Clubman,Convertible,Cooper,Countryman,Coupe,Hatch,Paceman,Roadster",
"Mitsubishi":"ASX,Colt,Eclipse Cross,FTO,GTO,L200,Lancer,Lancer Evolution,Mirage,Outlander,Shogun,Shogun Sport",
"Morgan":"3 Wheeler,4/4,Plus Four,Plus Six,Super 3",
"Nissan":"200SX,350Z,370Z,Almera,Ariya,Cube,Figaro,GT-R,Interstar,Juke,Leaf,Micra,Navara,Note,NV200,NV300,NV400,Pathfinder,Pixo,Primastar,Primera,Pulsar,Qashqai,Skyline,Townstar,X-Trail",
"Omoda":"5,7,9,E5",
"Peugeot":"106,107,108,2008,205,206,207,208,3008,306,307,308,4007,406,407,408,5008,508,807,Bipper,Boxer,Expert,Partner,RCZ,Rifter,Traveller",
"Polestar":"1,2,3,4,5",
"Porsche":"718 Boxster,718 Cayman,911,924,928,944,968,Boxster,Cayenne,Cayman,Macan,Panamera,Taycan",
"Renault":"4,5,Arkana,Austral,Captur,Clio,Espace,Grand Scenic,Kadjar,Kangoo,Koleos,Laguna,Master,Megane,Megane E-Tech,Modus,Rafale,Scenic,Scenic E-Tech,Symbioz,Trafic,Twingo,Twizy,Wind,Zoe",
"Rolls-Royce":"Cullinan,Dawn,Ghost,Phantom,Silver Shadow,Spectre,Wraith",
"Rover":"25,45,75,100,200,400,600,800,Metro,Mini,Streetwise",
"Saab":"9-3,9-5,900",
"SEAT":"Alhambra,Altea,Arona,Arosa,Ateca,Cordoba,Exeo,Ibiza,Leon,Mii,Tarraco,Toledo",
"Skoda":"Citigo,Elroq,Enyaq,Fabia,Felicia,Kamiq,Karoq,Kodiaq,Octavia,Rapid,Roomster,Scala,Superb,Yeti",
"Smart":"#1,#3,#5,Crossblade,Forfour,Fortwo,Roadster",
"SsangYong / KGM":"Actyon,Korando,Musso,Rexton,Rodius,Tivoli,Torres,Turismo",
"Subaru":"BRZ,Crosstrek,Forester,Impreza,Justy,Legacy,Levorg,Outback,Solterra,WRX STI,XV",
"Suzuki":"Across,Alto,Baleno,Celerio,e Vitara,Grand Vitara,Ignis,Jimny,Liana,S-Cross,Splash,Swace,Swift,SX4,Vitara,Wagon R",
"Tesla":"Cybertruck,Model 3,Model S,Model X,Model Y,Roadster",
"Toyota":"Auris,Avensis,Aygo,Aygo X,bZ4X,C-HR,Camry,Celica,Corolla,Corolla Verso,GR Yaris,GR86,GT86,Highlander,Hilux,iQ,Land Cruiser,MR2,Prius,Proace,Proace City,RAV4,Starlet,Supra,Urban Cruiser,Verso,Yaris,Yaris Cross",
"Triumph":"Dolomite,GT6,Herald,Spitfire,Stag,TR4,TR6,TR7,Vitesse",
"TVR":"Cerbera,Chimaera,Griffith,Sagaris,Tamora,Tuscan",
"Vauxhall":"Adam,Agila,Ampera,Antara,Astra,Calibra,Cascada,Cavalier,Combo,Corsa,Crossland,Frontera,Grandland,GTC,Insignia,Karl,Meriva,Mokka,Movano,Nova,Omega,Signum,Tigra,Vectra,Viva,Vivaro,VX220,VXR8,Zafira,Zafira Tourer",
"Volkswagen":"Amarok,Arteon,Beetle,Bora,Caddy,California,Campervan,Caravelle,CC,Corrado,Crafter,Eos,Fox,Golf,Golf SV,ID. Buzz,ID.3,ID.4,ID.5,ID.7,Jetta,Lupo,Multivan,Passat,Phaeton,Polo,Scirocco,Sharan,T-Cross,T-Roc,Taigo,Tayron,Tiguan,Touareg,Touran,Transporter,up!",
"Volvo":"240,850,940,C30,C40,C70,EC40,ES90,EX30,EX40,EX90,S40,S60,S80,S90,V40,V50,V60,V70,V90,XC40,XC60,XC70,XC90",
"XPeng":"G6,G9,P7"
};
(function(){
var form=document.getElementById('quoteform'),make=form.elements.make,model=form.elements.model,other=form.elements.other;
var modelRow=document.getElementById('modelrow'),otherRow=document.getElementById('otherrow'),otherText=document.getElementById('othertext');
function add(sel,text,value){var o=document.createElement('option');o.textContent=text;o.value=value===undefined?text:value;sel.appendChild(o)}
Object.keys(CARS).forEach(function(k){add(make,k)});
add(make,'Other / not listed','other');
function toggle(){
var om=make.value==='other',show=om||model.value==='other';
modelRow.hidden=om;model.required=!om;
otherRow.hidden=!show;other.required=show;
otherText.textContent=om?'Type your make and model':'Type your model';
}
function fill(){
model.textContent='';
var list=CARS[make.value];
add(model,list?'Choose a model':'Choose a make first','');
model.disabled=!list;
if(list){list.split(',').forEach(function(x){add(model,x)});add(model,'Other / not listed','other')}
toggle();
}
make.addEventListener('change',function(){other.value='';fill()});
model.addEventListener('change',function(){other.value='';toggle()});
fill();
// Browsers can restore the chosen make after the Back button
window.addEventListener('pageshow',function(){if(make.value&&model.options.length<2)fill()});
window.quoteCar=function(){
var o=other.value.trim();
if(make.value==='other')return o;
return make.value+' '+(model.value==='other'?o:model.value);
};
})();
