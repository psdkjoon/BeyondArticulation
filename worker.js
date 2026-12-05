const Z=[["Dancing Script:600","Mirza:500","","Marck Script"],["Great Vibes","Aref Ruqaa:700","","Bad Script"],["Caveat:600","Harmattan","","Neucha"],["Kaushan Script","Mirza:500","","Lobster"],["Pacifico","Markazi Text","","Lobster"],["Emilys Candy","Harmattan","","Underdog"],["Federo","Noto Sans Arabic:300","","Tenor Sans"],["Permanent Marker","Vazirmatn:500","","Russo One"],["Amatic SC:700","Reem Kufi","","Neucha"],["Cormorant Garamond:600","Amiri","","Cormorant Garamond:600"],["Metamorphous","Noto Nastaliq Urdu","","Philosopher"],["Berkshire Swash","Noto Naskh Arabic","","Yeseva One"],["Libre Baskerville","Lateef","","PT Serif"],["EB Garamond:500","Scheherazade New","","EB Garamond:500"],["Cinzel:500","Reem Kufi","","Forum"],["Lora:500","Markazi Text","","Lora:500"],["Instrument Serif","El Messiri:600","line-height:1.9;","Oranienbaum"],["Abril Fatface","Cairo:700","","Playfair Display:900"],["Flamenco","Rakkas","","Ruslan Display"],["Rozha One","Reem Kufi:600","","Playfair Display:900"],["Zilla Slab:500","Cairo:500","","Roboto Slab:500"],["Alfa Slab One","Mada:700","","Russo One"],["UnifrakturCook:700","Aref Ruqaa:700","","Pirata One"],["Pirata One","Noto Nastaliq Urdu","","Pirata One"],["Uncial Antiqua","Aref Ruqaa:700","","Ruslan Display"],["Federant","Changa:700","","Seymour One"],["Quicksand:500","Vazirmatn:400","","Nunito:500"],["Julius Sans One","El Messiri:600","","Jura:500"],["Montserrat:500","IBM Plex Sans Arabic:500","","Montserrat:500"],["Kristi","Mirza:500","","Marck Script"],["Comfortaa:600","Tajawal:500","","Comfortaa:600"],["Annie Use Your Telescope","Harmattan","","Neucha"],["Lilita One","Tajawal:800","","Russo One"],["Bebas Neue","Reem Kufi","","Oswald:500"],["Righteous","Tajawal:800","","Russo One"],["Milonga","Rakkas","","Yeseva One"],["Bilbo Swash Caps","Mirza:500","","Bad Script"],["Orbitron:600","Noto Kufi Arabic:600","","Jura:500"],["Special Elite","Noto Sans Arabic:400","","PT Mono"],["Eagle Lake","Scheherazade New","","Marck Script"],["Italiana", "Katibeh", "", "Italiana"],["Parisienne", "Aref Ruqaa Ink", "", "Satisfy"],["Playfair Display:500", "Amiri Quran", "", "Cormorant Garamond:600"],["Cormorant Infant:500", "Lemonada:400", "", "Cormorant Infant:500"],["Bodoni Moda:500", "Almarai:400", "", "Bodoni Moda:500"],["Allura", "Gulzar", "", "Tangerine"],["Alex Brush", "Noto Nastaliq Urdu", "", "Italianno"],["Sacramento", "Blaka", "", "Cookie"],["Rouge Script", "Vibes", "", "Playball"],["Gloock", "Lalezar", "", "Gloock"],["Libre Caslon Display", "Amiri", "", "Libre Caslon Text"],["IM Fell English", "Scheherazade New", "", "IM Fell English"],["Cormorant Upright", "Markazi Text", "", "Cormorant Upright"],["Tangerine:700", "Katibeh", "", "Italianno"],["Satisfy", "Reem Kufi Ink", "", "Satisfy"],["Italianno", "Kufam:500", "", "Parisienne"],["Homemade Apple", "Harmattan", "", "Reenie Beanie"],["Fraunces:500", "Baloo Bhaijaan 2:500", "", "Fraunces:500"],["Bellefair", "Almarai:300", "", "Bellefair"],["Spectral:300", "Alkalami", "", "Spectral:300"]]
const SK='fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"',SP="M12 2c.8 5.6 4.4 9.2 10 10-5.6.8-9.2 4.4-10 10-.8-5.6-4.4-9.2-10-10 5.6-.8 9.2-4.4 10-10z",HT="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z",CL="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"
const IC={
star:'<path fill="currentColor" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.9 6.9-1z"/>',
moon:'<path fill="currentColor" d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
sparkle:`<path fill="currentColor" d="${SP}"/>`,
sparkleo:`<path ${SK} stroke-width="1.6" d="${SP}"/>`,
heart:`<path fill="currentColor" d="${HT}"/>`,
hearto:`<path ${SK} stroke-width="2" d="${HT}"/>`,
drop:'<path fill="currentColor" d="M12 2.5S5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2.5 12 2.5z"/>',
cloud:`<path fill="currentColor" d="${CL}"/>`,
rain:`<g transform="translate(0 -3)"><path fill="currentColor" d="${CL}"/></g><path ${SK} stroke-width="2" d="M8 19.5l-1 2.5M13 19.5l-1 2.5M18 19.5l-1 2.5"/>`,
umbrella:`<path fill="currentColor" d="M12 3C6.5 3 2.5 7 2 12h20C21.5 7 17.5 3 12 3z"/><path ${SK} stroke-width="2" d="M12 12v6.5a2.5 2.5 0 0 1-5 0"/>`,
sun:`<g ${SK} stroke-width="2"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g>`,
leaf:'<path fill="currentColor" d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z"/>',
sprout:'<path fill="currentColor" d="M11 12h2v10h-2zM12 14C12 9 8 7 3 7c0 5 3 7 9 7zM12 12c0-4 3-7 9-7 0 5-3 8-9 8z"/>',
flower:'<g fill="currentColor"><circle cx="12" cy="5.5" r="3.6"/><circle cx="18.3" cy="10" r="3.6"/><circle cx="15.9" cy="17.4" r="3.6"/><circle cx="8.1" cy="17.4" r="3.6"/><circle cx="5.7" cy="10" r="3.6"/><circle cx="12" cy="12" r="3"/></g>',
wave:`<path ${SK} stroke-width="2.2" d="M2 9c2.5-3 5-3 7.5 0s5 3 7.5 0 3-2 5-1M2 16c2.5-3 5-3 7.5 0s5 3 7.5 0 3-2 5-1"/>`,
bolt:'<path fill="currentColor" d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
diamond:'<path fill="currentColor" d="M12 2l9 10-9 10-9-10z"/>',
diamondo:`<path ${SK} stroke-width="2" d="M12 3l8 9-8 9-8-9z"/>`,
ring:`<circle cx="12" cy="12" r="8" ${SK} stroke-width="2.5"/>`,
dot:'<circle cx="12" cy="12" r="4" fill="currentColor"/>',
book:'<path fill="currentColor" d="M4 4.5C6 3.5 9 3.5 12 5c3-1.5 6-1.5 8-.5v14c-2-1-5-1-8 .5-3-1.5-6-1.5-8-.5z"/>',
feather:`<path fill="currentColor" d="M20 3c-7 1-13 6-15 13-.6 2 .4 4 2.6 3.7 7-1 12-7 13.4-14C21.3 4 21.6 2.8 20 3z"/><path ${SK} stroke-width="1.6" d="M14 8L4 20"/>`,
snow:`<g ${SK} stroke-width="1.8"><path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10"/><path d="M12 2l-2 2M12 2l2 2M12 22l-2-2M12 22l2-2M3.5 7l1-2.7M3.5 7l2.7-1M20.5 7l-1-2.7M20.5 7l-2.7-1M3.5 17l1 2.7M3.5 17l2.7 1M20.5 17l-1 2.7M20.5 17l-2.7 1"/></g>`,
candle:'<path fill="currentColor" d="M11 8h2v13h-2z"/><path fill="currentColor" d="M12 2c1.5 2 2.2 3.4 2.2 4.6a2.2 2.2 0 1 1-4.4 0C9.8 5.4 10.5 4 12 2z"/>',
crown:'<path fill="currentColor" d="M3 8l4 3 5-6 5 6 4-3-1.5 11h-15z"/>',
key:`<circle cx="7" cy="13" r="4" ${SK} stroke-width="2"/><path ${SK} stroke-width="2" d="M10.3 10.3L21 1.5M16 6l3 3M19 3l2 2"/>`,
infinity:`<path ${SK} stroke-width="2.2" d="M7 9a4 4 0 1 0 0 6c2-1 3-2.5 5-4.5M17 9a4 4 0 1 1 0 6c-2-1-3-2.5-5-4.5"/>`,
planet:`<circle cx="12" cy="12" r="5" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="3.2" ${SK} stroke-width="1.6" transform="rotate(-18 12 12)"/>`,
butterfly:'<path fill="currentColor" d="M12 4c1-2 5-3 7-1s1 7-1 8c2 1 3 6 1 8s-6 1-7-1c-1 2-5 3-7 1s-1-7 1-8c-2-1-3-6-1-8s6-1 7 1z"/><path fill="currentColor" opacity=".55" d="M12 2v20"/>',
anchor:`<circle cx="12" cy="5" r="2.2" ${SK} stroke-width="1.8"/><path ${SK} stroke-width="2" d="M12 7v14M6 13a6 6 0 0 0 12 0M5 13H2M22 13h-3"/>`,
mountain:'<path fill="currentColor" d="M3 20L9 8l3.5 6L15 9l6 11z"/>',
spiral:`<path ${SK} stroke-width="2" d="M12 12c3 0 5-2 5-4.5S15 3 12 3 7 5 7 8.5 10 15 14 15s7-3 7-6.5"/>`,
quill:'<path fill="currentColor" d="M19 2c-6 2-11 7-13 13-1 3 0 6 3 5 6-2 11-7 13-13 1-3 0-6-3-5z"/><path fill="currentColor" d="M6 22l2-6 2 2z"/>'}
const C=[["🌙 Dark",[["#0d0d0f","#f4f0e8","#c9a96e","Noir Gold"],["#282a36","#f8f8f2","#bd93f9","Dracula"],["#2e3440","#eceff4","#88c0d0","Nord"],["#1a1b26","#c0caf5","#7aa2f7","Tokyo Night"],["#1e1e2e","#cdd6f4","#cba6f7","Catppuccin"],["#282c34","#d7dae0","#61afef","One Dark"],["#282828","#ebdbb2","#fabd2f","Gruvbox"],["#272822","#f8f8f2","#a6e22e","Monokai"]],["sparkle","moon","sparkleo","star"]],
["😢 Sad",[["#1c2530","#cfd8e3","#7f95ad","Rainy Slate"],["#2b2f36","#d5d8dd","#8c97a6","Grey Fog"],["#0f1b2d","#e9eff8","#7fb0e8","Deep Blue"],["#241f33","#dcd6ee","#9a8fc4","Twilight Lilac"],["#e3e5e8","#2d3138","#5c6b80","Pale Mist"],["#d9dee6","#2b3445","#5a6f94","Cloudy Day"],["#232136","#e0def4","#c4a7e7","Moonlit Violet"],["#14202e","#c8d6e5","#5b8bb5","Night Rain"]],["drop","cloud","umbrella","rain"]],
["☀️ Happy",[["#efc94c","#2a2310","#7a5a00","Sunflower"],["#fff4b8","#3a2e00","#c0392b","Lemon Cream"],["#ffd9c2","#4a2a1d","#c4501f","Peach Sunset"],["#c9f2dc","#123d2c","#d6336c","Mint Fizz"],["#bfe6ff","#0f2d4a","#d9480f","Sky Orange"],["#ff9f43","#2b1700","#6b2d00","Tangerine"],["#ffc2e2","#4a1034","#a3185f","Bubblegum"],["#fffbe6","#3b3b1e","#e8590c","Morning Butter"]],["sun","sparkle","star","cloud"]],
["💖 Romantic",[["#2b1219","#f8e8ea","#ec93a8","Rose Noir"],["#3b101d","#f7eadb","#e3ac70","Burgundy Gold"],["#f8e1e2","#4b2429","#b4475b","Blush"],["#191724","#e0def4","#eb6f92","Rosé Pine"],["#faf4ed","#4a4468","#b4637a","Rosé Dawn"],["#3a0d2b","#fbe9f1","#f08cb8","Plum Pink"],["#fde8ef","#5a2036","#d6457a","Sweet Pink"],["#5c1a2e","#fbf0e6","#f4b6a0","Wine & Peach"]],["heart","hearto","sparkle","star"]],
["🌿 Nature",[["#13251c","#e8f0e4","#9fcf8a","Deep Forest"],["#e0e7d8","#24342a","#587a4a","Sage"],["#2d353b","#d3c6aa","#a7c080","Everforest"],["#1f2a1a","#e4ead6","#b5c96b","Moss"],["#2a2118","#efe6d6","#c58b4f","Bark & Amber"],["#eef5df","#243319","#4e7a22","Spring Meadow"],["#0f2e24","#e5f5ea","#62d39a","Emerald"],["#3a1f0f","#f6e7d3","#e8923a","Autumn Ember"]],["leaf","sprout","flower","drop"]],
["🌊 Calm",[["#0c3340","#e6f7f9","#72d6df","Lagoon"],["#d8f0ee","#12403f","#2a8f8a","Sea Glass"],["#eceff4","#2e3440","#5e81ac","Arctic Frost"],["#e8e4f5","#2d2750","#6a5acd","Lavender Haze"],["#dde7f3","#1c2b44","#4c6fa6","Morning Sky"],["#0b2236","#dff1ff","#5ec2e6","Deep Ocean"],["#efe6d3","#3a3326","#8a6d3b","Sandy Shore"],["#eff1f5","#4c4f69","#1e66f5","Cloud Blue"]],["wave","drop","cloud","sparkle"]],
["📜 Vintage",[["#f4eddf","#2b2420","#9a5b3a","Old Paper"],["#e8d9bd","#3b2a14","#8b4513","Parchment"],["#fdf6e3","#475b62","#9a7400","Solarized"],["#f1e4c3","#3d2b1f","#a23b1e","Aged Ivory"],["#fbf1c7","#3c3836","#af3a03","Gruvbox Light"],["#2b2a26","#e9e2cf","#c9a24d","Antique Brass"],["#f6f1e4","#14233f","#b8622c","Linen & Rust"],["#e9e6df","#1f1f1f","#b33a3a","Faded Poster"]],["leaf","sparkle","flower","diamondo"]],
["⚡ Bold",[["#262335","#ffffff","#ff7edb","Synthwave"],["#0a0a12","#e8fffb","#00f5d4","Neon Mint"],["#193549","#ffffff","#ffc600","Cobalt Gold"],["#2d2b55","#ffffff","#fad000","Purple Gold"],["#202328","#f3f3f3","#ff7b6b","Coral Charcoal"],["#0d0221","#f1e9ff","#ff2a6d","Cyberpunk"],["#1b1e28","#e4f0fb","#5de4c7","Aqua Night"],["#111111","#f5f5f5","#c6ff3d","Lime Volt"]],["bolt","star","diamond","sparkle"]],
["🤍 Light",[["#ffffff","#1a1a1a","#6b7280","Pure White"],["#f3f4f6","#111827","#2563eb","Paper Blue"],["#faf7f0","#2b2b2b","#a16207","Cream & Amber"],["#ffffff","#24292f","#0969da","GitHub Light"],["#e1e2e7","#343b58","#1f5fc4","Tokyo Day"],["#f5f5f7","#1d1d1f","#0071e3","Silver"],["#fcfcfc","#484d52","#d9480f","Chalk & Orange"],["#f0f0f0","#202020","#707070","Light Grey"]],["sparkle","ring","diamondo","dot"]],
["🕌 Persian",[["#0e3b46","#fbf1d6","#d9b66a","Firouzeh Gold"],["#14213d","#f4ead0","#e2b25a","Lapis Gold"],["#f3e6c8","#2a3a5c","#1f6f8b","Isfahan Blue"],["#fbf3e0","#1d3557","#c1553a","Ivory & Tile"],["#4a1620","#f6e7d2","#e0a95c","Pomegranate"],["#1c3b34","#efe6cf","#c9a24d","Cypress"],["#f6dfe4","#4a1d33","#b3365f","Rose Garden"],["#2b1b12","#f2e2c4","#d89c3d","Saffron Night"]],["diamondo","sparkle","star","crown"]],
["🎨 Pastel",[["#fde2e4","#4a3a40","#b5838d","Rose Quartz"],["#e2ece9","#33433f","#6b9080","Sage Mint"],["#dfe7fd","#2f3a5f","#6c7fd1","Periwinkle"],["#fff1e6","#52403a","#e07a5f","Apricot"],["#f0e6ff","#3b2f55","#8e6bd1","Lilac"],["#e0f4ff","#27465c","#4a9fd0","Baby Blue"],["#fff7d6","#524a2a","#c6a21a","Butter"],["#ffe5ec","#5a2a3c","#e56b8f","Cotton Candy"]],["flower","sparkle","heart","cloud"]],
["🔥 Warm",[["#2a0f0a","#ffe9d6","#ff7a3d","Ember"],["#3b1f0e","#fbe8cf","#f2a65a","Caramel"],["#4a0e1a","#ffe6e0","#ff6b6b","Crimson Glow"],["#1f1410","#f3dfc2","#d4a373","Coffee"],["#f9e0c4","#4a2410","#c2571a","Terracotta"],["#fff0d1","#4a2a05","#e07b00","Honey"],["#3d0d2e","#ffe3f0","#ff9ac2","Wine Rose"],["#2e1a0b","#ffeccd","#ffb04a","Candlelight"]],["candle","sparkle","leaf","heart"]]]
const CJK=["Noto Sans JP:400","Noto Sans SC:400"]
const pal=mood=>mood=="R"?C.flatMap(z=>z[1].map(p=>[p,z[2]])):C[parseInt(mood,36)][1].map(p=>[p,C[parseInt(mood,36)][2]])
const CW=1080,SQ=1080,PADX=110,PADY=140,CVS=[1080,1350,1920,1440,1620,2160,864,810,720,608],CVP=[140,150,250,150,200,280,120,100,90,80]
const POEM_MAX=130,POEM_MIN=84,WORD_MAX=170,WORD_MIN=90,TEXT_MAX=120,TEXT_MIN=56
const RL=5,RJ=3,QM=30,FL=18
const WPOS=["↖","↑","↗","←","●","→","↙","↓","↘"],WSIZ=["S","M","L","XL","XXL"],WROT=["0°","15°","-15°","45°","-45°","90°","-90°"],WPX=[22,28,36,48,64],WDEG=[0,15,-15,45,-45,90,-90],WOP=["25%","50%","75%","100%"],WOV=[.25,.5,.75,1]
const SZN=["-3","-2","-1","0","+1","+2","+3"],SPN=["Tight","Normal","Loose"],SCL=[.6,.75,.88,1,1.15,1.3,1.5,.4,.5,1.7,1.9,2.2],SZO=[7,8,0,1,2,3,4,5,6,9,10,11],SZL=SCL.map(v=>Math.round(v*100)+"%"),LSN=["1.15","1.3","1.4","1.6","1.85"],LSV=[1.15,1.3,1.4,1.6,1.85],CVN=["1:1","4:5","9:16","3:4","2:3","1:2","5:4","4:3","3:2","16:9"],TSN=["None","Shadow","Outline","Glow"]
const SEP=/\n(?:[ \t]*\n){2,}/
const BN=["None","Thin","Double","Rounded","Double round","Corners","Dashed","Dotted","Thick","Ornate","Arch","Frame","Glow"],BG=["Plain","Icons","Gradient","Radial","Paper","Grain","Book","Glass","Snow","Wood","Marble","Chalkboard","Neon","Rust","Silk","Galaxy","Custom","Sunset","Aurora","Watercolor","Linen","Bokeh","Tile","Moonlit","Rain","Mist","Ink","Lantern"],BV={Beyt:"bst","Beyt wide":"bwd","Beyt steps":"bsp","Beyt divider":"bdv","Beyt ornament":"bor","Beyt cards":"bcd"},AN={p:["Center","Left","Right","Two columns","Beyt","Beyt wide","Beyt steps","Beyt divider","Beyt ornament","Beyt cards"],w:["Center","Left","Right","Numbered"],x:["Center","Left","Right","Justify","Quote","All bullets","All numbered"]},TN={p:"poem",w:"word",x:"text"}
const TA={Center:"center",Left:"left",Right:"right",Justify:"justify"}
const AA=["Same","Center","Left","Right"]
const P=s=>/[.!?…؟][)"'”’»*\]]*$/.test(s)?s:s.replace(/[,;:،؛\s]+$/,"")+"."
const PL=s=>/(^|\n)\s*([-•*]\s+|\d+[.)]\s+)[^\n]*$/.test(s)?s:P(s)
const DF=t=>(t=="w"?"10100":"10000")+"7a03380102001"
const wmDec=v=>({s:Math.min(WSIZ.length-1,Math.floor(v/WROT.length)),r:v%WROT.length})
const wmEnc=(s,r)=>s*WROT.length+r
const UPG=y=>{if(y.length>=FL+3)return y
if(y.length<16){const f0=y.slice(1,-2),f=(f0+"10000ua0".slice(f0.length)).slice(0,8),v=parseInt(f[5],36)||0;y=y[0]+f.slice(0,5)+((Math.floor(v/3)%3)*WROT.length+v%3).toString(36)+f[6]+f[7]+"33"+[0,2,6,8][Math.min(3,Math.floor(v/9))]+"01"+y.slice(-2)}
if(y.length<20)y=y.slice(0,-2)+"0200"+y.slice(-2)
if(y.length<FL+3)y=y.slice(0,-2)+"1"+y.slice(-2)
return y}
const szDec=v=>({n:Math.floor(v/SPN.length),s:v%SPN.length})
const szEnc=(n,s)=>n*SPN.length+s
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;")
const HL=s=>s.replace(/\*([^\n*]+)\*/g,'<b class=hl>$1</b>')
const L=s=>s.split("\n").map(l=>`<div dir=auto>${HL(esc(l))||"&nbsp;"}</div>`).join("")
const SEPR=/\t+|\s+[|*]\s+|[  ]{3,}/
const LB=s=>{const ls=s.split("\n"),has=ls.some(l=>SEPR.test(l.trim())),out=[],one=l=>`<div class=hm1 dir=auto>${HL(esc(l))}</div>`,by=(x,y)=>`<div class=hm dir=auto><span>${HL(esc(x))}</span><span>${HL(esc(y))}</span></div>`
if(has)for(const l of ls){if(!l.trim()){out.push("<div class=bs></div>");continue}const q=l.trim().split(SEPR).filter(Boolean);out.push(q.length>1?by(q[0],q.slice(1).join(" ")):one(l.trim()))}
else{let b=[];const fl=()=>{while(b.length){const x=b.shift(),y=b.shift();out.push(y!=null?by(x,y):one(x))}};for(const l of ls){if(!l.trim()){fl();out.push("<div class=bs></div>");continue}b.push(l.trim())}fl()}
return out.join("")}
const LT=(s,m)=>{let n=0;return s.split("\n").map(l=>{if(!l.trim())return"<div class=e>&nbsp;</div>";const b=l.match(/^\s*[-•*]\s+(.+)$/),k=l.match(/^\s*(\d+)[.)]\s+(.+)$/),z=/[\u0590-\u08FF]/.test(l)?d=>d.replace(/\d/g,c=>"۰۱۲۳۴۵۶۷۸۹"[c]):d=>d;let t="",v=l.trim();if(b){t="bu";v=b[1]}else if(k){t="nm";n=+k[1];v=k[2]}else if(m=="bu")t="bu";else if(m=="nm"){t="nm";n++}return`<div${t?` class="${t}"${t=="nm"?` data-n="${z(""+n)}"`:""}`:""} dir=auto>${HL(esc(v))}</div>`}).join("")}
const j=o=>JSON.stringify(o).replace(/</g,"\\u003c")
const nm=a=>[...new Set(a.map(s=>s.split(":")[0]))]
const lk=a=>{const m={};a.forEach(s=>{const[n,v]=s.split(":");(m[n]=m[n]||new Set()).add(v||"")});return Object.entries(m).map(([n,v])=>{const w=[...v].filter(Boolean);return`<link rel=stylesheet href="https://fonts.googleapis.com/css?family=${n.replace(/ /g,"+")}${w.length?":"+w.join(","):""}&display=swap">`}).join("")}
const st=f=>`"${f[0].split(":")[0]}","${f[3].split(":")[0]}","${f[1].split(":")[0]}","Noto Sans JP","Noto Sans SC","Vazirmatn",serif`
const RD=(a,t,F)=>`<script>onload=async()=>{const c=document.getElementById("c")||document.body;c.offsetHeight;await Promise.race([Promise.all(${j(nm(a))}.map(n=>document.fonts.load('48px "'+n+'"',${j(t)}).catch(()=>0))).then(()=>document.fonts.ready),new Promise(r=>setTimeout(r,12000))]);${F}document.body.insertAdjacentHTML("beforeend",'<i id=r style="position:absolute;left:0;top:0;width:1px;height:1px"></i>')}</script>`
const W=x=>{const p=x.search(/\n|$/),h=x.slice(0,p).trim(),sp=x.slice(p).trim().split(SEP),m=h.match(/^(.*?)[\s.:,;]*(\([^)]*\)|\[[^\]]*\]|\/[^/]*\/)$/),r=sp[0].trim(),tr=sp.slice(1).join("\n").trim();return m?[m[1],m[2],r,tr]:[h.replace(/[.:,;\s]+$/,""),"",r,tr]}
const PS=(t,x,n)=>{let a,p="",c="",me="";if(t=="w"){let r;[a,p,r,me]=W(x);c=r&&P(r);me=me&&P(me)}else if(t=="x"){const l=x.split("\n"),w=l[l.length-1];if(l.length>1&&/^\s*(?:[—–―~]|-{2,}|-(?=\S))\s*\S/.test(w)){c="— "+w.trim().replace(/^(?:[—–―~]|-+)\s*/,"");l.pop()}const sp=l.join("\n").trim().split(SEP);a=sp[0].trim();me=sp.slice(1).join("\n").trim();if(!n){a=a&&PL(a);me=me&&PL(me)}}else{const l=x.split("\n"),w=l.pop();if(l.length){const sp=l.join("\n").trim().split(SEP);a=sp[0].trim();me=sp[1]?sp[1].trim():"";c=w}else a=w}return[a,p,c,me]}
const CH=(s,n,p)=>{const t=[],o=[];let b="",c=0;const m=k=>p?1:k.length,f=()=>{b.trim()&&o.push(b.trim());b="";c=0}
for(const l of s.split("\n")){if(p||l.length<=n)t.push(l+"\n");else{let z="";for(const w of l.split(" ")){if(z&&z.length+w.length>n){t.push(z+" ");z=""}z+=(z?" ":"")+w}t.push(z+"\n")}}
for(const k of t){if(c&&c+m(k)>n)f();b+=k;c+=m(k)}f();return o}
const SL=(t,x,fl)=>{if(t=="w")return[x];fl=fl||DF(t);const[a,,c,me]=PS(t,x,1),p=t=="p",cv=Math.min(CVS.length-1,parseInt(fl[13]||0,36)||0),mh=CVS[cv]-2*CVP[cv],sc=SCL[szDec(parseInt(fl[6]||"a",36)||0).n]||1,lh=LSV[Math.min(4,parseInt(fl[14]||2,36)||0)],k=Math.max(.35,Math.min(4,(mh/800)*(1.4/lh)/sc)),k2=Math.max(.2,Math.min(9,k*k)),lay=p?AN.p[parseInt(fl[2],36)||0]:"",bz=p&&(lay=="Two columns"||!!BV[lay]),sep=a.split("\n").some(l=>SEPR.test(l.trim())),wg=bz?(sep?2.3:1.15):1
const ev=n=>bz&&!sep&&n%2?n+1:n,ct=s=>p?s.split("\n").length:s.length,lm=p?Math.max(2,Math.round((bz?9:7)*k/wg)):Math.round(320*k2);let ln=p?ev(Math.max(2,Math.round((bz?8:6)*k/wg))):Math.round(280*k2)
if(ct(a)+(me?ct(me)*.6:0)<=lm)return[x]
let n=ev(Math.ceil(ct(a)/Math.ceil(ct(a)/ln))),o=CH(a,n,p);while(o.length>12){n=ev(Math.ceil(n*1.25));o=CH(a,n,p)}
let z=me;if(z&&ct(o[o.length-1])+ct(z)*.6>lm){o.push(...CH(z,ln,p));z=""}
if(o.length<2)return[x]
const rw=(s,y,u)=>s+(y?"\n\n\n"+y:"")+(p||u?"\n"+u:"");return o.map((s,k)=>k==o.length-1?rw(s,z,c):rw(s,"",""))}
const NS=(f,o)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='540' height='540'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${f}' numOctaves='${o}' stitchTiles='stitch'/><feColorMatrix values='2.2 0 0 0 -.6 2.2 0 0 0 -.6 2.2 0 0 0 -.6 0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`)}")`
const TL=`url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><g fill='none' stroke='#d9b66a' stroke-width='1.6'><rect x='30' y='30' width='60' height='60'/><rect x='30' y='30' width='60' height='60' transform='rotate(45 60 60)'/><circle cx='60' cy='60' r='13'/><path d='M0 60h17M103 60h17M60 0v17M60 103v17M0 0l14 14M120 0l-14 14M0 120l14-14M120 120l-14-14'/></g></svg>")}")`
const HSEP=/\t+|\s+[|*]\s+|[ \u00a0]{3,}/
const eh=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
const hb=s=>eh(s).replace(/\*([^\n*]+)\*/g,"<b>$1</b>")
const vl=h=>h.replace(/<[^>]*>/g,"").replace(/&(amp|lt|gt);/g,"_").length
const bq=(h,ex)=>"<blockquote"+(ex&&vl(h)>500?" expandable":"")+">"+h+"</blockquote>"
const FC=(t,x)=>{const[a,p,c,me]=PS(t,x,1)
if(t=="w")return"<b>"+eh(a)+"</b>"+(p?" <code>"+eh(p)+"</code>":"")+(c?"\n"+bq(hb(c),1):"")+(me?"\n<i>"+hb(me)+"</i>":"")
if(t=="p"){const jn=z=>z.split("\n").map(l=>l.trim().split(HSEP).filter(Boolean).join("  •  ")).join("\n");return bq(hb(jn(a)),1)+(me?"\n"+bq("<i>"+hb(jn(me))+"</i>",1):"")+(c?"\n<b>"+eh(c)+"</b>":"")}
const bl=a.split("\n").map(l=>{const b=l.match(/^\s*[-•*]\s+(.+)$/);return b?"• "+hb(b[1]):hb(l)}).join("\n")
return bl+(c?"\n\n<i>"+eh(c)+"</i>":"")+(me?"\n\n"+bq(hb(me),1):"")}
const fn=b=>b.type&&b.type.includes("jpeg")?"p.jpg":"p.png"
const hs=s=>{let h=5381;for(const q of s.toLowerCase().replace(/\s+/g," ").trim())h=(h*33^q.codePointAt(0))>>>0;return h.toString(36)}
const F=(s,...v)=>s.replace(/\{\}/g,()=>v.shift())
const tr=(m,s)=>m[s]||s
const FT=(t,z)=>new Date(t+z*6e4).toISOString().slice(0,16).replace("T"," ")
const OF=z=>"UTC"+(z<0?"-":"+")+String(Math.floor(Math.abs(z)/60)).padStart(2,"0")+":"+String(Math.abs(z)%60).padStart(2,"0")
const AID=z=>{const y=((z&&z.text)||"").match(/🖼 · ([\d ]+)/);return y?y[1].trim().split(" ").map(Number):0}
const PT=(s,z,q,n=Date.now())=>{s=s.trim().toLowerCase();const lc=t=>new Date(t+z*6e4),at=(t,h,m)=>{const o=lc(t);let r=Date.UTC(o.getUTCFullYear(),o.getUTCMonth(),o.getUTCDate(),h,m)-z*6e4;while(r<=t)r+=864e5;return r};let m
if(m=s.match(/^in\s+(\d+)\s*([mhd])/))return n+m[1]*{m:6e4,h:36e5,d:864e5}[m[2]]
if(m=s.match(/^(\d{4})-(\d\d)-(\d\d)[ t]+(\d{1,2}):(\d\d)$/)){const r=Date.UTC(m[1],m[2]-1,m[3],m[4],m[5])-z*6e4;return r>n?r:0}
if(m=s.match(/^(tomorrow|daily)?\s*(\d{1,2}):(\d\d)$/)){if(m[2]>23||m[3]>59)return 0;if(m[1]=="tomorrow"){const o=lc(n);return Date.UTC(o.getUTCFullYear(),o.getUTCMonth(),o.getUTCDate()+1,m[2],m[3])-z*6e4}return at(m[1]?Math.max(n,...q.map(y=>y.t*1e3)):n,m[2],m[3])}
return 0}
const E1="<pre>Love is a word\nMuch to brief\n— Pablo Neruda</pre>",E2="<pre>عشق واژه‌ای ست\n\n\nLove is a word\n— Forugh Farrokhzad</pre>",E3="<pre>Serendipity (ser-ən-ˈdi-pə-tē)\nThe occurrence of finding pleasant things by chance.\n\n\nیافتن اتفاقی چیزهای خوشایند</pre>",E4="<pre>Things that help:\n- Sleep\n- Water\n\nBe gentle with yourself.\n— Anonymous</pre>"
const CM={en:{start:"Welcome & how to submit",help:"Formatting guide",remaining:"Browser time left & default font",setfont:"Set default font pair",clearfont:"Clear default font pair",clearstyle:"Clear saved styles",queue:"Scheduled posts",timezone:"Set scheduling timezone",setcolor:"Set custom accent color",ban:"Block a user",unban:"Unblock a user"},
fa:{start:"خوش‌آمد و روش ارسال",help:"راهنمای قالب‌بندی",remaining:"زمان باقی‌مانده مرورگر و فونت پیش‌فرض",setfont:"تنظیم جفت فونت پیش‌فرض",clearfont:"پاک کردن جفت فونت پیش‌فرض",clearstyle:"پاک کردن سبک‌های ذخیره‌شده",queue:"پست‌های زمان‌بندی‌شده",timezone:"تنظیم منطقهٔ زمانی زمان‌بندی",setcolor:"تنظیم رنگ تأکید سفارشی",ban:"مسدود کردن کاربر",unban:"رفع انسداد کاربر"},
ar:{start:"الترحيب وطريقة الإرسال",help:"دليل التنسيق",remaining:"وقت المتصفح المتبقي والخط الافتراضي",setfont:"تعيين زوج الخطوط الافتراضي",clearfont:"مسح زوج الخطوط الافتراضي",clearstyle:"مسح الأنماط المحفوظة",queue:"المنشورات المجدولة",timezone:"ضبط المنطقة الزمنية للجدولة",setcolor:"ضبط لون التمييز المخصص",ban:"حظر مستخدم",unban:"رفع الحظر عن مستخدم"},
ja:{start:"ようこそと投稿方法",help:"書式ガイド",remaining:"残りブラウザ時間とデフォルトフォント",setfont:"デフォルトのフォントペアを設定",clearfont:"デフォルトのフォントペアを解除",clearstyle:"保存したスタイルを削除",queue:"予約投稿",timezone:"予約用タイムゾーンを設定",setcolor:"カスタムアクセントカラーを設定",ban:"ユーザーをブロック",unban:"ブロックを解除"},
ru:{start:"Приветствие и как отправлять",help:"Справка по оформлению",remaining:"Оставшееся время браузера и шрифт",setfont:"Задать пару шрифтов по умолчанию",clearfont:"Сбросить пару шрифтов",clearstyle:"Удалить сохранённые стили",queue:"Запланированные посты",timezone:"Часовой пояс для планирования",setcolor:"Задать свой акцентный цвет",ban:"Заблокировать пользователя",unban:"Разблокировать пользователя"},
zh:{start:"欢迎与投稿方式",help:"格式指南",remaining:"剩余浏览器时间与默认字体",setfont:"设置默认字体组合",clearfont:"清除默认字体组合",clearstyle:"清除已存样式",queue:"定时发布",timezone:"设置定时发布时区",setcolor:"设置自定义强调色",ban:"屏蔽用户",unban:"取消屏蔽用户"}}
const CMP=(t,w,c)=>"<b>📖 "+t+"</b>\n"+["start","help","remaining","setfont","clearfont","clearstyle","setcolor","queue","timezone","ban","unban"].map((k,n)=>"/"+k+" — "+esc(c[k])+(n>1?" <i>("+w+")</i>":"")).join("\n")
const LG={en:{st:"Welcome to beyond Articulation ✨\n\nSend me a poem with the author's name on the last line, a word with the word and its pronunciation on the first line and its meaning below, or any text or saying. For all of them you can add an optional translation: leave two blank lines before it (see /help). I'll pass it to the admin for review. If it's accepted, it will be published in the channel.",
hl:["<b>📖 How to send a poem</b>\nLast line = author's name, everything above it = the poem.\n"+E1+"\nOptional translation (for non-English poems): leave <b>two blank lines</b> after the poem.\nFor a classical two-column look, put <code> * </code> or a tab between the two halves of each line, then pick <b>Beyt</b> in ⚙️ Style: the right half comes first and the left half goes on the next line, at the left, so a half is never cut in two. Without a separator, every two lines become one beyt.\n"+E2,
"<b>📖 How to send a word</b>\nLine 1 = the word (pronunciation optional, in <code>(parens)</code>, <code>[brackets]</code> or <code>/slashes/</code>), everything below = its meaning. An optional translation works the same way: leave <b>two blank lines</b> after the meaning.\n"+E3,
"<b>📖 How to send a text or saying</b>\nJust write it. The author is optional: a last line starting with <code>—</code> (or <code>--</code> / <code>~</code>) is the author. Leave it out to post without one, or switch it off later in ⚙️ Style → ✨ Effects. For a second name (e.g. a translator), add <code> / </code> after the author. To list only part of it, start a line with <code>- </code> for a bullet or <code>1. </code> for a numbered item. Wrap a phrase in <code>*asterisks*</code> to highlight it in color. An optional translation works the same way: leave <b>two blank lines</b> after the text.\n"+E4+"\nVery long texts are split into several images automatically.",
"<b>📖 After sending</b>\nTap <b>Poem</b>, <b>Word</b> or <b>Text</b>. Once accepted, the admin picks fonts, mood, shade, border, layout and background before it goes to the channel. You can send up to 5 submissions per hour, and repeated texts are ignored.",
CMP("Commands","admin",CM.en)],
ty:"Type?",tn:["Poem","Word","Text"],no:{p:"poem",w:"word",x:"text",m:"meaning",a:"author",t:"translation"},fo:"Font for the {}? Tap its number.",mo:"Mood?",au:"Author",tx:"Translation",sr:"🎲 Surprise me",pr:"⭐ Preset",ac:"✅ Accept & style",rj:"❌ Reject",ed:"✏️ Edit",ea:"✏️✅ Edit & accept",sf:"Sent for review ✓",fr:"From",rx:"✗ Rejected",nr:"Your text was not accepted.",rs:"Reason:",po:"Your text was posted ✓",pk:"✅ Post",an:"🎨 Another",cs:"🎨 Choose shade",sy:"⚙️ Style",md:"🎭 Mood",cn:"❌ Cancel",sv:"💾 Save style",sd:"✓ Style saved",qu:"🕒 Queue",ap:"🎨 Apply",bk:"⬅️ Back",ps:"Pick an exact shade:",cl:"❌ Close",pd:"✓ Posted",wm:"Watermark",fz:"Text size",zm:"Main text size",zs:"Letter spacing",za:"Author size",zd:"Meaning size",zt:"Translation size",wp:"Position",wz:"Mark size",wr:"Tilt",ws:"Look",wo:"Opacity",wl:["Icon + text","Text only","Icon only","Hidden"],cv:"Canvas size",sh:"Text effect",ls:"Line spacing",cq:"Custom color (/setcolor)",sa:"Show author",ef:"Effects",cu:"🎨 Custom accent color: {}\nUsage: /setcolor #ff7edb · /setcolor off",cd:"🎨 Custom accent color set to {}. Turn it on per post in ⚙️ Style → ✨ Effects.",cx:"Custom accent color cleared.",hp:"Highlight",ra:"Second author",wc:"Word count",wn1:"words",wn2:"min read",cbd:"🖼 Saved. Pick Custom in Style ⚙️ to use it as the background.",
pe:"✏️ Reply to this message with the corrected text.",pj:"❌ Reply with a short reason for the submitter (send - for none).",pq:"🕒 Reply with when to post:\n• 2026-11-25 18:00\n• in 2h\n• tomorrow 09:00\n• daily 18:00 (one per day)",qd:"🕒 Queued for {}",qf:"The queue is full (30 posts).",qb:"I can't read that time. Try 2026-11-25 18:00, in 2h, tomorrow 09:00 or daily 18:00.",qe:"The queue is empty.",qh:"🕒 Queue · times in {}",qm:"🕒 Posted from the queue ✓",sp:{b:"You can't send submissions.",r:"Too many submissions. Please try again later.",d:"This text was already sent."},bz:"🚫 Blocked {}",ub:"✅ Unblocked {}",bu:"Usage: /ban 123456789, or reply to a submission notice with /ban.",tz:"🌍 Timezone set to {} · now {}",tu:"Usage: /timezone +3:30",cc:"Saved styles cleared.",
rm:"📊 Browser time today\nUsed: {}\nLeft: {} of 10m\nResets in {} (00:00 UTC)\n\nCounts only images made by this bot.\n\nDefault font: {}",nf:"none (use /setfont)",ds:"Default main font? Tap its number.",d2:"Default author / meaning font? Tap its number.",d3:"Default translation font? Tap its number.",dd:"Default font set ✓",dc:"Default font cleared.",bg:{},bn:{},al:{},zn:[],cm:CM.en},
fa:{st:"به beyond Articulation خوش آمدید ✨\n\nشعر را همراه نام شاعر در خط آخر بفرستید، یا یک واژه را با تلفظ آن در خط اول و معنی‌اش در زیر آن، یا هر متن و جمله‌ای. برای همهٔ آن‌ها می‌توانید ترجمه‌ای اختیاری اضافه کنید: پیش از آن دو خط خالی بگذارید (به /help نگاه کنید). آن را برای بررسی به مدیر می‌فرستم و اگر پذیرفته شود در کانال منتشر خواهد شد.",
hl:["<b>📖 ارسال شعر</b>\nخط آخر = نام شاعر، همهٔ خط‌های بالاتر = شعر.\n"+E1+"\nترجمهٔ اختیاری (برای شعرهای غیرانگلیسی): بعد از شعر <b>دو خط خالی</b> بگذارید.\nبرای چیدمان دو ستونی کلاسیک، میان دو مصرع هر خط <code> * </code> یا یک تب بگذارید و در ⚙️ سبک «بیت» را انتخاب کنید: مصرع اول سمت راست و مصرع دوم در خط بعد سمت چپ می‌آید تا هیچ مصرعی نصف نشود. اگر جداکننده نگذارید، هر دو خط یک بیت می‌شود.\n"+E2,
"<b>📖 ارسال واژه</b>\nخط اول = واژه (تلفظ اختیاری است، داخل <code>(پرانتز)</code>، <code>[کروشه]</code> یا <code>/اسلش/</code>)، هرچه زیر آن باشد = معنی. ترجمهٔ اختیاری هم همین‌طور است: بعد از معنی <b>دو خط خالی</b> بگذارید.\n"+E3,
"<b>📖 ارسال متن یا جمله</b>\nفقط بنویسید. نام نویسنده اختیاری است: خط آخری که با <code>—</code> (یا <code>--</code> / <code>~</code>) شروع شود نام نویسنده است. اگر نمی‌خواهید، آن را ننویسید یا بعداً در ⚙️ سبک ← ✨ افکت‌ها خاموشش کنید. برای آوردن فقط بخشی از متن به‌صورت فهرست، خط را با <code>- </code> برای گلوله یا <code>1. </code> برای شماره‌دار شروع کنید. برای هایلایت‌کردن یک عبارت، آن را میان <code>*ستاره*</code> بگذارید. ترجمهٔ اختیاری هم همین‌طور است: بعد از متن <b>دو خط خالی</b> بگذارید.\n"+E4+"\nمتن‌های بسیار طولانی خودکار به چند تصویر تقسیم می‌شوند.",
"<b>📖 بعد از ارسال</b>\nروی <b>شعر</b>، <b>واژه</b> یا <b>متن</b> بزنید. پس از پذیرش، مدیر فونت، حال‌وهوا، رنگ، حاشیه، چیدمان و پس‌زمینه را انتخاب می‌کند و بعد در کانال منتشر می‌شود. هر ساعت حداکثر ۵ ارسال مجاز است و متن‌های تکراری نادیده گرفته می‌شوند.",
CMP("دستورها","مدیر",CM.fa)],
ty:"نوع؟",tn:["شعر","واژه","متن"],no:{p:"شعر",w:"واژه",x:"متن",m:"معنی",a:"نویسنده",t:"ترجمه"},fo:"فونت برای {}؟ روی شمارهٔ آن بزنید.",mo:"حال‌وهوا؟",au:"نویسنده",tx:"ترجمه",sr:"🎲 غافلگیرم کن",pr:"⭐ سبک ذخیره‌شده",ac:"✅ پذیرش و طراحی",rj:"❌ رد",ed:"✏️ ویرایش",ea:"✏️✅ ویرایش و پذیرش",sf:"برای بررسی ارسال شد ✓",fr:"از",rx:"✗ رد شد",nr:"متن شما پذیرفته نشد.",rs:"دلیل:",po:"متن شما منتشر شد ✓",pk:"✅ انتشار",an:"🎨 یکی دیگر",cs:"🎨 انتخاب رنگ",sy:"⚙️ سبک",md:"🎭 حال‌وهوا",cn:"❌ لغو",sv:"💾 ذخیرهٔ سبک",sd:"✓ سبک ذخیره شد",qu:"🕒 صف",ap:"🎨 اعمال",bk:"⬅️ بازگشت",ps:"یک رنگ دقیق انتخاب کنید:",cl:"❌ بستن",pd:"✓ منتشر شد",wm:"واترمارک",fz:"اندازهٔ متن",zm:"اندازهٔ متن اصلی",zs:"فاصلهٔ حروف",za:"اندازهٔ نام نویسنده",zd:"اندازهٔ معنی",zt:"اندازهٔ ترجمه",wp:"موقعیت",wz:"اندازهٔ واترمارک",wr:"چرخش",ws:"حالت",wo:"شفافیت",wl:["آیکون + متن","فقط متن","فقط آیکون","مخفی"],cv:"اندازهٔ تصویر",sh:"افکت متن",ls:"فاصلهٔ خطوط",cq:"رنگ سفارشی (/setcolor)",sa:"نمایش نام نویسنده",ef:"افکت‌ها",cu:"🎨 رنگ تأکید سفارشی: {}\nروش استفاده: /setcolor #ff7edb · /setcolor off",cd:"🎨 رنگ تأکید سفارشی روی {} تنظیم شد. آن را برای هر پست در ⚙️ سبک ← ✨ افکت‌ها روشن کنید.",cx:"رنگ تأکید سفارشی پاک شد.",hp:"هایلایت",ra:"نویسندهٔ دوم",wc:"تعداد کلمات",wn1:"کلمه",wn2:"دقیقه مطالعه",cbd:"🖼 ذخیره شد. در سبک ⚙️ گزینهٔ Custom را بزنید تا به‌عنوان پس‌زمینه استفاده شود.",
pe:"✏️ متن اصلاح‌شده را در پاسخ به همین پیام بفرستید.",pj:"❌ دلیل کوتاه را برای فرستنده در پاسخ بنویسید (برای بدون دلیل - بفرستید).",pq:"🕒 زمان انتشار را در پاسخ بنویسید:\n• 2026-11-25 18:00\n• in 2h\n• tomorrow 09:00\n• daily 18:00 (روزی یکی)",qd:"🕒 در صف برای {}",qf:"صف پر است (۳۰ پست).",qb:"این زمان را نمی‌فهمم. مثلاً 2026-11-25 18:00، in 2h، tomorrow 09:00 یا daily 18:00 را امتحان کنید.",qe:"صف خالی است.",qh:"🕒 صف · زمان‌ها به وقت {}",qm:"🕒 از صف منتشر شد ✓",sp:{b:"شما اجازهٔ ارسال ندارید.",r:"ارسال‌های شما زیاد است. لطفاً بعداً دوباره تلاش کنید.",d:"این متن قبلاً ارسال شده است."},bz:"🚫 مسدود شد: {}",ub:"✅ رفع انسداد شد: {}",bu:"روش استفاده: /ban 123456789 یا /ban را در پاسخ به اعلان یک ارسال بزنید.",tz:"🌍 منطقهٔ زمانی روی {} تنظیم شد · اکنون {}",tu:"روش استفاده: /timezone +3:30",cc:"سبک‌های ذخیره‌شده پاک شد.",
rm:"📊 زمان مرورگر امروز\nمصرف‌شده: {}\nباقی‌مانده: {} از ۱۰ دقیقه\nبازنشانی تا {} دیگر (۰۰:۰۰ UTC)\n\nفقط تصاویری که این ربات ساخته را می‌شمارد.\n\nفونت پیش‌فرض: {}",nf:"ندارد (از /setfont استفاده کنید)",ds:"فونت اصلی پیش‌فرض؟ روی شمارهٔ آن بزنید.",d2:"فونت پیش‌فرض نام نویسنده / معنی؟ روی شمارهٔ آن بزنید.",d3:"فونت ترجمهٔ پیش‌فرض؟ روی شمارهٔ آن بزنید.",dd:"فونت پیش‌فرض تنظیم شد ✓",dc:"فونت پیش‌فرض پاک شد.",
bg:{Plain:"ساده",Icons:"آیکون‌ها",Gradient:"گرادیان",Radial:"شعاعی",Paper:"کاغذ",Grain:"دانه‌دار",Book:"کتاب",Glass:"شیشه",Snow:"برف",Wood:"چوب",Marble:"مرمر",Chalkboard:"تخته‌سیاه",Neon:"نئون",Rust:"زنگار",Silk:"ابریشم",Galaxy:"کهکشان",Custom:"سفارشی",Sunset:"غروب",Aurora:"شفق",Watercolor:"آبرنگ",Linen:"کتان",Bokeh:"بوکه",Tile:"کاشی",Moonlit:"مهتاب",Rain:"باران",Mist:"مه",Ink:"مرکب",Lantern:"فانوس"},bn:{None:"بدون",Thin:"نازک",Double:"دوتایی",Rounded:"گرد","Double round":"دوتایی گرد",Corners:"گوشه‌ها",Dashed:"خط‌چین",Dotted:"نقطه‌چین",Thick:"ضخیم",Ornate:"تزئینی",Arch:"طاق",Frame:"قاب",Glow:"درخشان"},al:{Same:"مثل متن",Center:"وسط",Left:"چپ",Right:"راست",Justify:"تراز",Quote:"نقل‌قول","All bullets":"همه گلوله‌ای","All numbered":"همه شماره‌دار",Numbered:"شماره‌دار","Two columns":"دو ستونی",Beyt:"بیت","Beyt wide":"بیت گشاده","Beyt steps":"بیت پلکانی","Beyt divider":"بیت با جداکننده","Beyt ornament":"بیت تزئینی","Beyt cards":"بیت کارتی"},zn:["🌙 تیره","😢 غمگین","☀️ شاد","💖 عاشقانه","🌿 طبیعت","🌊 آرام","📜 قدیمی","⚡ پرانرژی","🤍 روشن","🕌 ایرانی","🎨 پاستل","🔥 گرم"],cm:CM.fa},
ar:{st:"مرحبًا بك في beyond Articulation ✨\n\nأرسل لي قصيدة مع اسم الشاعر في السطر الأخير، أو كلمة مع نطقها في السطر الأول ومعناها تحتها، أو أي نص أو قول مأثور. ويمكنك في كل ذلك إضافة ترجمة اختيارية: اترك سطرين فارغين قبلها (راجع /help). سأرسله إلى المشرف للمراجعة، وإذا قُبل فسيُنشر في القناة.",
hl:["<b>📖 كيفية إرسال قصيدة</b>\nالسطر الأخير = اسم الشاعر، وكل ما فوقه = القصيدة.\n"+E1+"\nترجمة اختيارية (للقصائد غير الإنجليزية): اترك <b>سطرين فارغين</b> بعد القصيدة.\n"+E2,
"<b>📖 كيفية إرسال كلمة</b>\nالسطر 1 = الكلمة (النطق اختياري، بين <code>(أقواس)</code> أو <code>[معقوفين]</code> أو <code>/شرطتين/</code>)، وكل ما تحته = معناها. الترجمة الاختيارية بالطريقة نفسها: اترك <b>سطرين فارغين</b> بعد المعنى.\n"+E3,
"<b>📖 كيفية إرسال نص أو قول مأثور</b>\nاكتبه فقط. السطر الأخير الذي يبدأ بـ <code>—</code> هو المؤلف. لعرض جزء منه فقط كقائمة، ابدأ السطر بـ <code>- </code> لنقطة أو <code>1. </code> لعنصر مرقّم. ضع العبارة بين <code>*نجمتين*</code> لتمييزها بلون. الترجمة الاختيارية بالطريقة نفسها: اترك <b>سطرين فارغين</b> بعد النص.\n"+E4+"\nتُقسَّم النصوص الطويلة جدًا تلقائيًا إلى عدة صور.",
"<b>📖 بعد الإرسال</b>\nاضغط على <b>قصيدة</b> أو <b>كلمة</b> أو <b>نص</b>. بعد القبول يختار المشرف الخطوط والمزاج واللون والإطار والتخطيط والخلفية قبل النشر في القناة. يمكنك إرسال 5 مشاركات كحد أقصى في الساعة، ويتم تجاهل النصوص المكررة.",
CMP("الأوامر","للمشرف",CM.ar)],
ty:"النوع؟",tn:["قصيدة","كلمة","نص"],no:{p:"القصيدة",w:"الكلمة",x:"النص",m:"المعنى",a:"المؤلف",t:"الترجمة"},fo:"خط {}؟ اضغط على رقمه.",mo:"المزاج؟",au:"المؤلف",tx:"الترجمة",sr:"🎲 فاجئني",pr:"⭐ النمط المحفوظ",ac:"✅ قبول وتنسيق",rj:"❌ رفض",ed:"✏️ تعديل",ea:"✏️✅ تعديل وقبول",sf:"أُرسل للمراجعة ✓",fr:"من",rx:"✗ مرفوض",nr:"لم يُقبل نصك.",rs:"السبب:",po:"تم نشر نصك ✓",pk:"✅ نشر",an:"🎨 آخر",cs:"🎨 اختيار اللون",sy:"⚙️ النمط",md:"🎭 المزاج",cn:"❌ إلغاء",sv:"💾 حفظ النمط",sd:"✓ تم حفظ النمط",qu:"🕒 الطابور",ap:"🎨 تطبيق",bk:"⬅️ رجوع",ps:"اختر درجة لون محددة:",cl:"❌ إغلاق",pd:"✓ تم النشر",wm:"العلامة المائية",fz:"حجم النص",hp:"تمييز",ra:"المؤلف الثاني",wc:"عدد الكلمات",wn1:"كلمة",wn2:"دقيقة قراءة",cbd:"🖼 تم الحفظ. اختر Custom في النمط ⚙️ لاستخدامها كخلفية.",
pe:"✏️ ردّ على هذه الرسالة بالنص المصحَّح.",pj:"❌ ردّ بسبب مختصر للمرسِل (أرسل - لعدم ذكر سبب).",pq:"🕒 ردّ بموعد النشر:\n• 2026-11-25 18:00\n• in 2h\n• tomorrow 09:00\n• daily 18:00 (واحد يوميًا)",qd:"🕒 جُدولت في {}",qf:"الطابور ممتلئ (30 منشورًا).",qb:"لم أفهم هذا الوقت. جرّب 2026-11-25 18:00 أو in 2h أو tomorrow 09:00 أو daily 18:00.",qe:"الطابور فارغ.",qh:"🕒 الطابور · الأوقات بتوقيت {}",qm:"🕒 نُشر من الطابور ✓",sp:{b:"لا يمكنك إرسال مشاركات.",r:"عدد المشاركات كبير جدًا. حاول لاحقًا.",d:"تم إرسال هذا النص من قبل."},bz:"🚫 تم حظر {}",ub:"✅ تم رفع الحظر عن {}",bu:"الاستخدام: /ban 123456789 أو أرسل /ban ردًا على إشعار مشاركة.",tz:"🌍 تم ضبط المنطقة الزمنية على {} · الآن {}",tu:"الاستخدام: /timezone +3:30",cc:"تم مسح الأنماط المحفوظة.",
rm:"📊 وقت المتصفح اليوم\nالمستخدم: {}\nالمتبقي: {} من 10 دقائق\nإعادة الضبط بعد {} (00:00 UTC)\n\nيحتسب فقط الصور التي أنشأها هذا البوت.\n\nالخط الافتراضي: {}",nf:"لا يوجد (استخدم /setfont)",ds:"الخط الرئيسي الافتراضي؟ اضغط على رقمه.",d2:"الخط الثانوي الافتراضي؟ اضغط على رقمه.",d3:"خط الترجمة الافتراضي؟ اضغط على رقمه.",dd:"تم ضبط الخط الافتراضي ✓",dc:"تم مسح الخط الافتراضي.",
bg:{Plain:"سادة",Icons:"أيقونات",Gradient:"تدرج",Radial:"شعاعي",Paper:"ورق",Grain:"حبيبات"},bn:{None:"بلا",Thin:"رفيع",Double:"مزدوج",Rounded:"مستدير","Double round":"مزدوج مستدير",Corners:"زوايا",Dashed:"متقطع",Dotted:"منقط",Thick:"سميك"},al:{Same:"مثل النص",Center:"وسط",Left:"يسار",Right:"يمين",Justify:"ضبط",Quote:"اقتباس","All bullets":"كل النقاط","All numbered":"كل مرقم",Numbered:"مرقم"},zn:["🌙 داكن","😢 حزين","☀️ سعيد","💖 رومانسي","🌿 طبيعة","🌊 هادئ","📜 عتيق","⚡ جريء","🤍 فاتح"],cm:CM.ar},
ja:{st:"beyond Articulation へようこそ ✨\n\n最後の行に作者名を添えた詩、1行目に単語と発音・その下に意味を書いた単語、または好きな文章や名言を送ってください。どれにも任意で翻訳を付けられます。翻訳の前に空行を2行入れてください（/help を参照）。管理者に確認を依頼し、承認されるとチャンネルに公開されます。",
hl:["<b>📖 詩の送り方</b>\n最終行＝作者名、それより上＝詩の本文です。\n"+E1+"\n翻訳（英語以外の詩用・任意）：詩の後に<b>空行を2行</b>入れてください。\n"+E2,
"<b>📖 単語の送り方</b>\n1行目＝単語（発音は任意で <code>(丸括弧)</code>、<code>[角括弧]</code>、<code>/スラッシュ/</code> のいずれか）、その下すべて＝意味です。翻訳（任意）も同様に、意味の後に<b>空行を2行</b>入れてください。\n"+E3,
"<b>📖 文章・名言の送り方</b>\nそのまま書いてください。<code>—</code> で始まる最終行は作者です。一部だけを箇条書きにするには、行頭に <code>- </code>（箇条書き）または <code>1. </code>（番号付き）を付けます。フレーズを <code>*アスタリスク*</code> で囲むと色付きで強調されます。翻訳（任意）も同様に、本文の後に<b>空行を2行</b>入れてください。\n"+E4+"\n非常に長い文章は自動的に複数の画像に分割されます。",
"<b>📖 送信後</b>\n<b>詩</b>・<b>単語</b>・<b>文章</b>のいずれかをタップしてください。承認されると、管理者がフォント、ムード、色合い、枠、レイアウト、背景を選び、チャンネルに投稿されます。投稿は1時間に5件までで、同じテキストは無視されます。",
CMP("コマンド","管理者",CM.ja)],
ty:"種類は？",tn:["詩","単語","文章"],no:{p:"詩",w:"単語",x:"文章",m:"意味",a:"作者",t:"翻訳"},fo:"{}のフォントは？番号をタップしてください。",mo:"ムードは？",au:"作者",tx:"翻訳",sr:"🎲 おまかせ",pr:"⭐ 保存したスタイル",ac:"✅ 承認してデザイン",rj:"❌ 却下",ed:"✏️ 編集",ea:"✏️✅ 編集して承認",sf:"確認のため送信しました ✓",fr:"送信者",rx:"✗ 却下しました",nr:"投稿は承認されませんでした。",rs:"理由：",po:"投稿が公開されました ✓",pk:"✅ 投稿",an:"🎨 別のデザイン",cs:"🎨 色合いを選ぶ",sy:"⚙️ スタイル",md:"🎭 ムード",cn:"❌ キャンセル",sv:"💾 スタイルを保存",sd:"✓ 保存しました",qu:"🕒 キュー",ap:"🎨 適用",bk:"⬅️ 戻る",ps:"色合いを選んでください：",cl:"❌ 閉じる",pd:"✓ 投稿済み",wm:"透かし",fz:"文字サイズ",hp:"強調",ra:"第二著者",wc:"文字数",wn1:"語",wn2:"分で読める",cbd:"🖼 保存しました。スタイル ⚙️ で Custom を選ぶと背景に使われます。",
pe:"✏️ このメッセージに修正後のテキストを返信してください。",pj:"❌ 投稿者に伝える短い理由を返信してください（不要なら - を送信）。",pq:"🕒 投稿日時を返信してください：\n• 2026-11-25 18:00\n• in 2h\n• tomorrow 09:00\n• daily 18:00（1日1件）",qd:"🕒 {} に予約しました",qf:"キューがいっぱいです（30件）。",qb:"日時を読み取れません。2026-11-25 18:00、in 2h、tomorrow 09:00、daily 18:00 などを試してください。",qe:"キューは空です。",qh:"🕒 キュー · 時刻は {}",qm:"🕒 キューから投稿しました ✓",sp:{b:"投稿を送信できません。",r:"投稿が多すぎます。しばらくしてからもう一度お試しください。",d:"このテキストはすでに送信されています。"},bz:"🚫 ブロックしました：{}",ub:"✅ ブロックを解除しました：{}",bu:"使い方：/ban 123456789、または投稿通知に返信して /ban。",tz:"🌍 タイムゾーンを {} に設定しました · 現在 {}",tu:"使い方：/timezone +3:30",cc:"保存したスタイルを削除しました。",
rm:"📊 本日のブラウザ時間\n使用済み：{}\n残り：10分のうち {}\nリセットまで {}（00:00 UTC）\n\nこのボットが作成した画像のみ集計します。\n\nデフォルトフォント：{}",nf:"なし（/setfont を使用）",ds:"デフォルトのメインフォントは？番号をタップしてください。",d2:"デフォルトのサブフォントは？番号をタップしてください。",d3:"デフォルトの翻訳フォントは？番号をタップしてください。",dd:"デフォルトフォントを設定しました ✓",dc:"デフォルトフォントを解除しました。",
bg:{Plain:"無地",Icons:"アイコン",Gradient:"グラデーション",Radial:"放射",Paper:"紙",Grain:"粒子"},bn:{None:"なし",Thin:"細い",Double:"二重",Rounded:"角丸","Double round":"二重角丸",Corners:"四隅",Dashed:"破線",Dotted:"点線",Thick:"太い"},al:{Same:"本文と同じ",Center:"中央",Left:"左",Right:"右",Justify:"両端揃え",Quote:"引用","All bullets":"全て箇条書き","All numbered":"全て番号付き",Numbered:"番号付き"},zn:["🌙 ダーク","😢 悲しい","☀️ 楽しい","💖 ロマンチック","🌿 自然","🌊 穏やか","📜 ヴィンテージ","⚡ 大胆","🤍 ライト"],cm:CM.ja},
ru:{st:"Добро пожаловать в beyond Articulation ✨\n\nПришлите стихотворение с именем автора в последней строке, слово с его произношением в первой строке и значением ниже, или любой текст или изречение. К любому из них можно добавить необязательный перевод: оставьте перед ним две пустые строки (см. /help). Я передам его администратору на проверку, и в случае одобрения он будет опубликован в канале.",
hl:["<b>📖 Как отправить стихотворение</b>\nПоследняя строка = имя автора, всё выше = стихотворение.\n"+E1+"\nНеобязательный перевод (для неанглийских стихов): оставьте <b>две пустые строки</b> после стихотворения.\n"+E2,
"<b>📖 Как отправить слово</b>\nСтрока 1 = слово (произношение необязательно, в <code>(скобках)</code>, <code>[квадратных скобках]</code> или <code>/косых чертах/</code>), всё ниже = значение. Необязательный перевод добавляется так же: оставьте <b>две пустые строки</b> после значения.\n"+E3,
"<b>📖 Как отправить текст или изречение</b>\nПросто напишите. Последняя строка, начинающаяся с <code>—</code>, — автор. Чтобы оформить часть текста списком, начните строку с <code>- </code> для маркера или <code>1. </code> для нумерации. Оберните фразу в <code>*звёздочки*</code>, чтобы выделить её цветом. Необязательный перевод добавляется так же: оставьте <b>две пустые строки</b> после текста.\n"+E4+"\nОчень длинные тексты автоматически делятся на несколько изображений.",
"<b>📖 После отправки</b>\nНажмите <b>Стихотворение</b>, <b>Слово</b> или <b>Текст</b>. После одобрения администратор выбирает шрифты, настроение, оттенок, рамку, выравнивание и фон, и пост уходит в канал. Можно отправлять до 5 текстов в час; повторы игнорируются.",
CMP("Команды","админ",CM.ru)],
ty:"Тип?",tn:["Стихотворение","Слово","Текст"],no:{p:"стихотворения",w:"слова",x:"текста",m:"значения",a:"автора",t:"перевода"},fo:"Шрифт для {}? Нажмите его номер.",mo:"Настроение?",au:"Автор",tx:"Перевод",sr:"🎲 Удиви меня",pr:"⭐ Сохранённый стиль",ac:"✅ Принять и оформить",rj:"❌ Отклонить",ed:"✏️ Изменить",ea:"✏️✅ Изменить и принять",sf:"Отправлено на проверку ✓",fr:"От",rx:"✗ Отклонено",nr:"Ваш текст не принят.",rs:"Причина:",po:"Ваш текст опубликован ✓",pk:"✅ Опубликовать",an:"🎨 Другой",cs:"🎨 Выбрать оттенок",sy:"⚙️ Стиль",md:"🎭 Настроение",cn:"❌ Отмена",sv:"💾 Сохранить стиль",sd:"✓ Стиль сохранён",qu:"🕒 Очередь",ap:"🎨 Применить",bk:"⬅️ Назад",ps:"Выберите точный оттенок:",cl:"❌ Закрыть",pd:"✓ Опубликовано",wm:"Водяной знак",fz:"Размер текста",hp:"Выделение",ra:"Второй автор",wc:"Число слов",wn1:"слов",wn2:"мин чтения",cbd:"🖼 Сохранено. Выберите Custom в Стиле ⚙️, чтобы использовать как фон.",
pe:"✏️ Ответьте на это сообщение исправленным текстом.",pj:"❌ Ответьте короткой причиной для автора (отправьте - без причины).",pq:"🕒 Ответьте, когда опубликовать:\n• 2026-11-25 18:00\n• in 2h\n• tomorrow 09:00\n• daily 18:00 (по одному в день)",qd:"🕒 В очереди на {}",qf:"Очередь заполнена (30 постов).",qb:"Не удалось распознать время. Попробуйте 2026-11-25 18:00, in 2h, tomorrow 09:00 или daily 18:00.",qe:"Очередь пуста.",qh:"🕒 Очередь · время: {}",qm:"🕒 Опубликовано из очереди ✓",sp:{b:"Вы не можете отправлять тексты.",r:"Слишком много отправок. Попробуйте позже.",d:"Этот текст уже был отправлен."},bz:"🚫 Заблокирован: {}",ub:"✅ Разблокирован: {}",bu:"Использование: /ban 123456789 или /ban в ответ на уведомление об отправке.",tz:"🌍 Часовой пояс: {} · сейчас {}",tu:"Использование: /timezone +3:30",cc:"Сохранённые стили удалены.",
rm:"📊 Время браузера сегодня\nИспользовано: {}\nОсталось: {} из 10 мин\nСброс через {} (00:00 UTC)\n\nУчитываются только изображения, созданные этим ботом.\n\nШрифт по умолчанию: {}",nf:"нет (используйте /setfont)",ds:"Основной шрифт по умолчанию? Нажмите его номер.",d2:"Второй шрифт по умолчанию? Нажмите его номер.",d3:"Шрифт перевода по умолчанию? Нажмите его номер.",dd:"Шрифт по умолчанию задан ✓",dc:"Шрифт по умолчанию сброшен.",
bg:{Plain:"Без фона",Icons:"Иконки",Gradient:"Градиент",Radial:"Радиальный",Paper:"Бумага",Grain:"Зерно"},bn:{None:"Нет",Thin:"Тонкая",Double:"Двойная",Rounded:"Скруглённая","Double round":"Двойная скруглённая",Corners:"Уголки",Dashed:"Штрих",Dotted:"Точки",Thick:"Толстая"},al:{Same:"Как текст",Center:"Центр",Left:"Слева",Right:"Справа",Justify:"По ширине",Quote:"Цитата","All bullets":"Все маркеры","All numbered":"Вся нумерация",Numbered:"Нумерация"},zn:["🌙 Тёмная","😢 Грустная","☀️ Весёлая","💖 Романтика","🌿 Природа","🌊 Спокойная","📜 Винтаж","⚡ Яркая","🤍 Светлая"],cm:CM.ru},
zh:{st:"欢迎来到 beyond Articulation ✨\n\n请发送一首诗（最后一行写作者姓名）、一个单词（第一行写单词和发音，下面写释义），或任意文字或名言。以上每种都可以附加可选的翻译：在翻译前空两行（见 /help）。我会交给管理员审核，通过后将发布到频道。",
hl:["<b>📖 如何发送诗</b>\n最后一行 = 作者姓名，其上所有内容 = 诗的正文。\n"+E1+"\n可选翻译（用于非英文诗）：在诗后空出<b>两行</b>。\n"+E2,
"<b>📖 如何发送单词</b>\n第 1 行 = 单词（发音可选，放在 <code>(圆括号)</code>、<code>[方括号]</code> 或 <code>/斜杠/</code> 中），其下所有内容 = 释义。可选翻译同理：在释义后空出<b>两行</b>。\n"+E3,
"<b>📖 如何发送文字或名言</b>\n直接写即可。以 <code>—</code> 开头的最后一行为作者。若只想列出其中一部分，请在行首加 <code>- </code>（项目符号）或 <code>1. </code>（编号）。将短语用 <code>*星号*</code> 括起来即可高亮显示。可选翻译同理：在正文后空出<b>两行</b>。\n"+E4+"\n超长文字会自动拆分为多张图片。",
"<b>📖 发送之后</b>\n点击<b>诗</b>、<b>单词</b>或<b>文字</b>。通过审核后，管理员会选择字体、氛围、色调、边框、排版和背景，然后发布到频道。每小时最多提交 5 条，重复内容会被忽略。",
CMP("命令","管理员",CM.zh)],
ty:"类型？",tn:["诗","单词","文字"],no:{p:"诗",w:"单词",x:"文字",m:"释义",a:"作者",t:"翻译"},fo:"{}的字体？点击对应编号。",mo:"氛围？",au:"作者",tx:"翻译",sr:"🎲 随机惊喜",pr:"⭐ 已存样式",ac:"✅ 通过并设计",rj:"❌ 拒绝",ed:"✏️ 编辑",ea:"✏️✅ 编辑并通过",sf:"已提交审核 ✓",fr:"来自",rx:"✗ 已拒绝",nr:"您的文字未被采纳。",rs:"原因：",po:"您的文字已发布 ✓",pk:"✅ 发布",an:"🎨 换一个",cs:"🎨 选择色调",sy:"⚙️ 样式",md:"🎭 氛围",cn:"❌ 取消",sv:"💾 保存样式",sd:"✓ 样式已保存",qu:"🕒 队列",ap:"🎨 应用",bk:"⬅️ 返回",ps:"选择具体色调：",cl:"❌ 关闭",pd:"✓ 已发布",wm:"水印",fz:"文字大小",hp:"高亮",ra:"第二作者",wc:"字数",wn1:"字",wn2:"分钟阅读",cbd:"🖼 已保存。在样式 ⚙️ 中选择 Custom 即可用作背景。",
pe:"✏️ 请回复此消息并发送修改后的文字。",pj:"❌ 请回复给投稿人的简短理由（不需要请发送 -）。",pq:"🕒 请回复发布时间：\n• 2026-11-25 18:00\n• in 2h\n• tomorrow 09:00\n• daily 18:00（每天一条）",qd:"🕒 已排期至 {}",qf:"队列已满（30 条）。",qb:"无法识别该时间。请尝试 2026-11-25 18:00、in 2h、tomorrow 09:00 或 daily 18:00。",qe:"队列为空。",qh:"🕒 队列 · 时间为 {}",qm:"🕒 已从队列发布 ✓",sp:{b:"您无法提交内容。",r:"提交过于频繁，请稍后再试。",d:"该文字已经提交过了。"},bz:"🚫 已屏蔽 {}",ub:"✅ 已取消屏蔽 {}",bu:"用法：/ban 123456789，或回复投稿通知发送 /ban。",tz:"🌍 时区已设置为 {} · 现在 {}",tu:"用法：/timezone +3:30",cc:"已清除保存的样式。",
rm:"📊 今日浏览器时间\n已用：{}\n剩余：{}（共 10 分钟）\n{} 后重置（00:00 UTC）\n\n仅统计此机器人生成的图片。\n\n默认字体：{}",nf:"无（请使用 /setfont）",ds:"默认主字体？点击对应编号。",d2:"默认副字体？点击对应编号。",d3:"默认翻译字体？点击对应编号。",dd:"默认字体已设置 ✓",dc:"默认字体已清除。",
bg:{Plain:"纯色",Icons:"图标",Gradient:"渐变",Radial:"放射",Paper:"纸张",Grain:"颗粒"},bn:{None:"无",Thin:"细线",Double:"双线",Rounded:"圆角","Double round":"双线圆角",Corners:"四角",Dashed:"虚线",Dotted:"点线",Thick:"粗线"},al:{Same:"同正文",Center:"居中",Left:"左对齐",Right:"右对齐",Justify:"两端对齐",Quote:"引用","All bullets":"全部项目符号","All numbered":"全部编号",Numbered:"编号"},zn:["🌙 深色","😢 忧伤","☀️ 快乐","💖 浪漫","🌿 自然","🌊 平静","📜 复古","⚡ 大胆","🤍 浅色"],cm:CM.zh}}
const LK=Object.keys(LG)
const lx=c=>{const i=LK.indexOf((c||"en").slice(0,2).toLowerCase());return i<0?0:i}
const G=c=>({...LG.en,...LG[LK[lx(c)]]})
const H=(t,x,i,k,y,[bg,fg,ac],g,fl,sl,wnl,cbgUrl)=>{
const A=Z[i],B=Z[k],T=Z[y],V=[A[0],A[1],A[3],B[0],B[1],B[3],T[0],T[1],T[3],"Vazirmatn:400",...CJK],CX=CW-2*PADX,cv=Math.min(CVS.length-1,parseInt(fl[13]||0,36)||0),SQh=CVS[cv],PYc=CVP[cv],MH=SQh-2*PYc,bm=parseInt(fl[0],36),pat=bm==1,bt=parseInt(fl[1],36),al=parseInt(fl[2],36),ua=parseInt(fl[3]||0,36),ta=parseInt(fl[4]||0,36),wm=wmDec(parseInt(fl[5]||7,36)),wpos=Math.min(8,parseInt(fl[10]||8,36)||0),wmod=parseInt(fl[11]||0,36)||0,wop=WOV[parseInt(fl[12]||1,36)]||.5,zz=szDec(parseInt(fl[6]||"a",36)),szAdj=(zz.n-3)*8,ksz=i=>{const v=parseInt(fl[i],36);return SCL[v>=0&&v<SCL.length?v:3]},kau=ksz(8),ktr=ksz(9),lsv=LSV[Math.min(4,parseInt(fl[14]||2,36)||0)],tsh=Math.min(3,parseInt(fl[15]||0,36)||0),tsx=["","text-shadow:0 2px 16px rgba(0,0,0,.5);","paint-order:stroke fill;-webkit-text-stroke:6px "+(bm==16?"rgba(0,0,0,.7)":bg)+";","text-shadow:0 0 14px color-mix(in srgb,"+ac+" 75%,transparent),0 0 38px color-mix(in srgb,"+ac+" 50%,transparent);"][tsh],lsp=zz.s==0?"-.02em":zz.s==2?".04em":"0",wc=fl[7]=="1"&&t=="x",[a,p,c,me]=PS(t,x,sl&&sl[0]<sl[1]-1),wn=wc?a.trim().split(/\s+/).filter(Boolean).length:0,wmin=wc?Math.max(1,Math.round(wn/200)):0,lay=AN[t][al]||"Center",md=lay=="All bullets"?"bu":lay=="All numbered"||lay=="Numbered"?"nm":"",bvc=BV[lay]||"",tc=t=="p"&&(lay=="Two columns"||!!bvc),sa=fl[17]!="0"
const[c1,c2]=t!="w"&&c?c.split(/\s*\/\s*/):[c,""]
const inner=`<div class=a dir=auto>${t=="w"?esc(a):t=="x"?LT(a,md):tc?LB(a):L(a)}</div>${p?`<div class=p dir=auto>${esc(p)}</div>`:""}${t=="w"&&c?`<div class=d>${LT(c,md)}</div>`:""}${me?`<div class=t>${L(me)}</div>`:""}${t!="w"&&c1&&sa?`<div class=s dir=auto><span>${esc(c1)}</span>${c2?`<b class=s2>${esc(c2)}</b>`:""}</div>`:""}`
const patJs=pat?`const ic=${j(g.map(n=>IC[n]))},ac=${j(ac)},pw=w.offsetWidth,ph=w.offsetHeight,cell=185,cols=Math.max(3,Math.round(pw/cell)),rows=Math.max(3,Math.round(ph/cell)),cw=pw/cols,ch=ph/rows,mx=Math.max(14,Math.min(cw,ch)*.55);let s="";
for(let ri=0;ri<rows;ri++)for(let ci=0;ci<cols;ci++){if(Math.random()<.18)continue;const sz=Math.round(mx*(.45+Math.random()*.55)),rt=Math.floor(Math.random()*360),op=(.07+Math.random()*.18).toFixed(2),px=((ci+.5)*cw+(Math.random()*.5-.25)*cw).toFixed(1),py=((ri+.5)*ch+(Math.random()*.5-.25)*ch).toFixed(1);s+='<svg viewBox="0 0 24 24" style="position:absolute;left:'+px+'px;top:'+py+'px;width:'+sz+'px;height:'+sz+'px;transform:translate(-50%,-50%) rotate('+rt+'deg);opacity:'+op+';color:'+ac+'">'+ic[Math.floor(Math.random()*ic.length)]+'</svg>'}
w.querySelector(".bg").innerHTML=s;`:""
const fit=`const w=document.getElementById("w"),a=c.querySelector(".a"),TC=${tc?1:0},PL=${tc&&!bvc?1:0},MV=${MH},CV=${tc?CX+84:CX},TY=${j(t)},SC=${SCL[zz.n]},nL=a.children.length,nC=(a.textContent||"").length
const ov=()=>{if(!TC)return false;const cr=c.getBoundingClientRect();return[...c.querySelectorAll(".hm span")].some(q=>{const r=q.getBoundingClientRect();return r.left<cr.left-1||r.right>cr.right+1})}
const ok=(s,nw)=>{c.style.fontSize=s+"px";a.style.whiteSpace=nw?"nowrap":"";return c.offsetHeight<=MV&&(!nw||a.scrollWidth<=a.clientWidth+1)&&!ov()}
const bs=(lo,hi,nw)=>{if(ok(hi,nw))return hi;if(!ok(lo,nw))return lo;while(hi-lo>1){const m=(lo+hi)>>1;if(ok(m,nw))lo=m;else hi=m}return lo}
let base,lim
if(TY=="w"){const o=a.style.cssText;a.style.display="inline-block";a.style.whiteSpace="nowrap";c.style.fontSize="100px";const ew=a.getBoundingClientRect().width||1;a.style.cssText=o;lim=bs(36,300,false);base=Math.min(lim,Math.max(40,Math.min(${WORD_MAX},Math.floor(100*CV/ew))))}
else if(TY=="p"&&TC){lim=bs(30,300,false);if(PL&&lim<46){c.classList.remove("pc");c.classList.add("bst");lim=bs(30,300,false)}base=Math.min(96,lim)}
else if(TY=="p"){lim=bs(30,300,false);const fn=bs(30,300,true),cap=nL<=2?104:nL<=4?96:nL<=6?88:80;base=Math.min(cap,fn>=56?fn:Math.min(lim,56))}
else{lim=bs(30,300,false);base=Math.min(lim,Math.round(Math.max(56,Math.min(104,104-(nC-40)*.2))))}
let f=Math.max(30,SC<=1?Math.round(base*SC):Math.min(lim,Math.round(base*SC)))
a.style.whiteSpace="";c.style.fontSize=f+"px"
while(TC&&(c.offsetHeight>MV||ov())&&f>30){f-=2;c.style.fontSize=f+"px"}
const bd=document.querySelector(".bd"),wk=document.querySelector(".wk")
if(wk){const r0=wk.getBoundingClientRect(),b0=w.getBoundingClientRect();let dx=0,dy=0;if(r0.left<b0.left+30)dx=b0.left+30-r0.left;else if(r0.right>b0.right-30)dx=b0.right-30-r0.right;if(r0.top<b0.top+26)dy=b0.top+26-r0.top;else if(r0.bottom>b0.bottom-26)dy=b0.bottom-26-r0.bottom;if(dx||dy)wk.style.translate=dx+"px "+dy+"px"}
if(bd&&wk){const r=wk.getBoundingClientRect(),b=w.getBoundingClientRect(),g=16,x=Math.max(0,r.left-b.left-g),y=Math.max(0,r.top-b.top-g),x2=Math.min(b.width,r.right-b.left+g),y2=Math.min(b.height,r.bottom-b.top+g);if(x2>x&&y2>y){const m="linear-gradient(#000,#000) 0 0/100% 100% no-repeat,linear-gradient(#000,#000) "+x+"px "+y+"px/"+(x2-x)+"px "+(y2-y)+"px no-repeat";bd.style.webkitMask=m;bd.style.mask=m;bd.style.webkitMaskComposite="xor";bd.style.maskComposite="exclude"}}
${patJs}
${bm==16&&cbgUrl?`try{const im=new Image();im.crossOrigin="anonymous";im.src=${j(cbgUrl)};await Promise.race([new Promise(r=>{im.onload=r;im.onerror=r}),new Promise(r=>setTimeout(r,8000))]);if(im.naturalWidth){const cv=document.createElement("canvas"),sz=40;cv.width=sz;cv.height=sz;const gx=cv.getContext("2d");gx.drawImage(im,0,0,sz,sz);const dt=gx.getImageData(0,0,sz,sz).data;let r=0,gg2=0,bl=0,n=0;for(let z=0;z<dt.length;z+=4){r+=dt[z];gg2+=dt[z+1];bl+=dt[z+2];n++}r=r/n;gg2=gg2/n;bl=bl/n;const mx=Math.max(r,gg2,bl),mn2=Math.min(r,gg2,bl);if(mx-mn2<18){r=Math.min(255,r+40);gg2=Math.min(255,gg2+25)}const lum=.299*r+.587*gg2+.114*bl;if(lum>190){r*=.6;gg2*=.6;bl*=.6}else if(lum<60){r=Math.min(255,r+90);gg2=Math.min(255,gg2+70);bl=Math.min(255,bl+60)}w.style.setProperty("--ac","rgb("+(r|0)+","+(gg2|0)+","+(bl|0)+")")}}catch(e){}`:""}`
return[`<!doctype html><meta charset=utf-8>${lk(V)}<style>
html,body{margin:0;background:${bg}}
#w{position:relative;overflow:hidden;box-sizing:border-box;width:${CW}px;min-height:${SQh}px;display:flex;align-items:center;justify-content:center;background:${bg};color:${fg}}
#w.g2{background:linear-gradient(135deg,${bg},color-mix(in srgb,${ac} 32%,${bg}))}
#w.g3{background:radial-gradient(circle at 50% 40%,color-mix(in srgb,${ac} 30%,${bg}),${bg} 75%)}
#w.g4:before,#w.g4:after,#w.g5:before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;mix-blend-mode:overlay}
#w.g4{box-shadow:inset 0 0 240px rgba(90,60,20,.3)}
#w.g4:before{background:${NS(.035,5)};opacity:.5}
#w.g4:after{background:${NS(.9,2)};opacity:.45}
#w.g5{background:linear-gradient(180deg,color-mix(in srgb,${fg} 10%,${bg}),${bg})}
#w.g5:before{background:${NS(1.2,1)};opacity:.8}
#w.g6{background:#e8dcc0;color:#2b2015}
#w.g6:before,#w.g6:after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none}
#w.g6:before{background:repeating-linear-gradient(#e8dcc0,#e8dcc0 64px,rgba(60,45,20,.16) 65px,#e8dcc0 67px),radial-gradient(ellipse at 50% 50%,transparent 55%,rgba(60,45,20,.28) 100%)}
#w.g6:after{background:${NS(.9,2)};opacity:.22;mix-blend-mode:multiply}
#w.g7{background:linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,.04) 45%,rgba(255,255,255,.1) 100%),color-mix(in srgb,${ac} 16%,${bg})}
#w.g7:before,#w.g7:after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none}
#w.g7:before{background:linear-gradient(115deg,transparent 22%,rgba(255,255,255,.55) 40%,rgba(255,255,255,.12) 48%,transparent 62%)}
#w.g7:after{box-shadow:inset 0 0 2px rgba(255,255,255,.8),inset 0 0 90px rgba(255,255,255,.12);backdrop-filter:blur(1.5px) saturate(1.1)}
#w.g8{background:linear-gradient(195deg,#eef3f8,#d7e3ee 60%,#c6d6e6);color:#1f2d3d}
#w.g8:before,#w.g8:after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none}
#w.g8:before{background:${NS(1.1,2)};opacity:.5;mix-blend-mode:soft-light}
#w.g8:after{background:radial-gradient(1.5px 1.5px at 10% 20%,#fff 60%,transparent),radial-gradient(2px 2px at 80% 15%,#fff 60%,transparent),radial-gradient(1.5px 1.5px at 35% 60%,#fff 60%,transparent),radial-gradient(2px 2px at 65% 75%,#fff 60%,transparent),radial-gradient(1.5px 1.5px at 90% 50%,#fff 60%,transparent),radial-gradient(2px 2px at 20% 85%,#fff 60%,transparent),radial-gradient(1.5px 1.5px at 50% 30%,#fff 60%,transparent);opacity:.9}
#w.g9{background:#8a5a34;color:#fbf2e4}
#w.g9:before,#w.g9:after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none}
#w.g9:before{background:repeating-linear-gradient(90deg,#8a5a34,#7a4b28 6px,#8a5a34 11px,#95673e 16px);filter:blur(.4px)}
#w.g9:after{background:${NS(.012,4)};background-size:170px 100%;opacity:.5;mix-blend-mode:overlay}
#w.g10{background:#efece6;color:#2b2a28}
#w.g10:before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:${NS(.9,5)};opacity:.5;mix-blend-mode:multiply;filter:contrast(2.4) brightness(1.3)}
#w.g11{background:#2e3330;color:#f0efe8}
#w.g11:before,#w.g11:after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none}
#w.g11:before{background:${NS(.75,3)};opacity:.18;mix-blend-mode:screen}
#w.g11:after{box-shadow:inset 0 0 220px rgba(0,0,0,.5)}
#w.g12{background:#0b0d12;color:#eef6ff}
#w.g12:before,#w.g12:after{content:"";position:absolute;z-index:0;pointer-events:none}
.nf{border:2.5px solid ${ac};box-shadow:0 0 10px ${ac},0 0 30px ${ac},0 0 60px color-mix(in srgb,${ac} 70%,transparent),inset 0 0 25px color-mix(in srgb,${ac} 60%,transparent)}
#w.g12:after{inset:0;background:radial-gradient(circle at 50% 45%,color-mix(in srgb,${ac} 20%,transparent),transparent 65%)}
#w.g13{background:#8a4a2e;color:#f5e8da}
#w.g13:before,#w.g13:after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none}
#w.g13:before{background:radial-gradient(circle at 25% 20%,#6b3a22 0%,transparent 30%),radial-gradient(circle at 75% 65%,#a8603a 0%,transparent 35%),radial-gradient(circle at 50% 85%,#5a3018 0%,transparent 25%),radial-gradient(circle at 85% 20%,#6b3a22 0%,transparent 28%)}
#w.g13:after{background:${NS(.5,4)};opacity:.5;mix-blend-mode:multiply}
#w.g14{background:linear-gradient(100deg,${bg} 0%,color-mix(in srgb,#fff 30%,${bg}) 15%,${bg} 30%,${bg} 45%,color-mix(in srgb,#fff 24%,${bg}) 58%,${bg} 72%,color-mix(in srgb,#fff 30%,${bg}) 85%,${bg} 100%)}
#w.g15{background:#07070f;color:#eef0fb}
#w.g15:before,#w.g15:after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none}
#w.g15:before{background:radial-gradient(ellipse at 60% 25%,color-mix(in srgb,${ac} 38%,transparent),transparent 60%),radial-gradient(ellipse at 20% 80%,color-mix(in srgb,${ac} 22%,transparent),transparent 55%)}
#w.g15:after{background:radial-gradient(1.3px 1.3px at 12% 18%,#fff 70%,transparent),radial-gradient(1px 1px at 28% 55%,#fff 70%,transparent),radial-gradient(1.6px 1.6px at 44% 12%,#fff 70%,transparent),radial-gradient(1px 1px at 60% 70%,#fff 70%,transparent),radial-gradient(1.4px 1.4px at 75% 30%,#fff 70%,transparent),radial-gradient(1px 1px at 85% 60%,#fff 70%,transparent),radial-gradient(1.5px 1.5px at 92% 85%,#fff 70%,transparent),radial-gradient(1px 1px at 8% 80%,#fff 70%,transparent),radial-gradient(1.3px 1.3px at 50% 45%,#fff 70%,transparent),radial-gradient(1px 1px at 35% 90%,#fff 70%,transparent);opacity:.85}
#w.g16{background:#111}
#w.g16 .cp{position:absolute;inset:0;z-index:0;background-size:cover;background-position:center}
#w.g16:after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(185deg,rgba(0,0,0,.35),rgba(0,0,0,.62) 70%,rgba(0,0,0,.78))}
#w.g16{color:#fdfaf3}
#w.g16 .p,#w.g16 .s{color:var(--ac,${ac})}
#w.g16 .s span{border-bottom-color:var(--ac,${ac})}
#w.g16 .bu:before,#w.g16 .nm:before{color:var(--ac,${ac});background:var(--ac,${ac})}
#w.g16 .hl{color:var(--ac,${ac})}
#w.g16 .bx{border-color:var(--ac,${ac})}
#w.g16 .b2:after,#w.g16 .b4:after{border-color:var(--ac,${ac})}
#w.g17{background:linear-gradient(180deg,#1b1038 0%,#4b2a7a 26%,#b83f7a 52%,#f2814f 76%,#ffd27a 100%);color:#fff6ea}
#w.g18{background:radial-gradient(ellipse at 18% 12%,rgba(60,255,190,.38),transparent 55%),radial-gradient(ellipse at 82% 28%,rgba(140,95,255,.42),transparent 55%),radial-gradient(ellipse at 45% 95%,rgba(0,170,255,.32),transparent 60%),#050b16;color:#effdff}
#w.g19{background:#f8f3ea;color:#2c2a33}
#w.g19:before,#w.g19:after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none}
#w.g19:before{background:radial-gradient(circle at 18% 22%,rgba(244,143,170,.6),transparent 38%),radial-gradient(circle at 80% 28%,rgba(120,186,238,.6),transparent 40%),radial-gradient(circle at 56% 78%,rgba(165,222,168,.55),transparent 42%),radial-gradient(circle at 12% 86%,rgba(252,212,128,.55),transparent 34%);filter:blur(28px)}
#w.g19:after{background:${NS(.8,3)};opacity:.16;mix-blend-mode:multiply}
#w.g20{background:repeating-linear-gradient(0deg,rgba(90,65,30,.07) 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,rgba(90,65,30,.07) 0 1px,transparent 1px 4px),#ebe4d6;color:#2f2a22}
#w.g21{background:#0f111b;color:#fff}
#w.g21:before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:radial-gradient(circle at 14% 18%,rgba(255,196,120,.55) 0 5%,transparent 5.4%),radial-gradient(circle at 72% 12%,rgba(255,150,190,.45) 0 7%,transparent 7.4%),radial-gradient(circle at 88% 58%,rgba(130,200,255,.45) 0 6%,transparent 6.4%),radial-gradient(circle at 30% 80%,rgba(190,150,255,.45) 0 8%,transparent 8.4%),radial-gradient(circle at 62% 90%,rgba(255,220,140,.45) 0 4.5%,transparent 4.9%),radial-gradient(circle at 8% 52%,rgba(120,255,210,.35) 0 4%,transparent 4.4%);filter:blur(5px)}
#w.g22{background:#0e3b46;color:#fbf1d6}
#w.g22:before,#w.g22:after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none}
#w.g22:before{background:${TL};opacity:.55}
#w.g22:after{background:radial-gradient(ellipse at 50% 50%,rgba(14,59,70,.94) 25%,rgba(14,59,70,.5) 75%,rgba(14,59,70,.1) 100%)}
#w.g23{background:radial-gradient(circle at 80% 14%,rgba(255,248,220,.42) 0 3.6%,rgba(255,248,220,.16) 4%,transparent 14%),linear-gradient(180deg,#0b1430,#1b2a56 68%,#2d3d6e);color:#eef1ff}
#w.g23:before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:radial-gradient(1.3px 1.3px at 12% 18%,#fff 70%,transparent),radial-gradient(1px 1px at 28% 55%,#fff 70%,transparent),radial-gradient(1.6px 1.6px at 44% 12%,#fff 70%,transparent),radial-gradient(1px 1px at 60% 70%,#fff 70%,transparent),radial-gradient(1.4px 1.4px at 75% 35%,#fff 70%,transparent),radial-gradient(1px 1px at 85% 62%,#fff 70%,transparent),radial-gradient(1.5px 1.5px at 92% 88%,#fff 70%,transparent),radial-gradient(1px 1px at 8% 82%,#fff 70%,transparent),radial-gradient(1.3px 1.3px at 50% 46%,#fff 70%,transparent),radial-gradient(1px 1px at 35% 92%,#fff 70%,transparent);opacity:.85}
#w.g24{background:repeating-linear-gradient(103deg,rgba(255,255,255,.07) 0 1px,transparent 1px 13px),repeating-linear-gradient(103deg,rgba(255,255,255,.05) 0 1px,transparent 1px 29px),linear-gradient(180deg,#2c3542,#141922);color:#e4ecf6}
#w.g25{background:#d4dde8;color:#1f2a38}
#w.g25:before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:radial-gradient(ellipse at 25% 20%,rgba(255,255,255,.75),transparent 55%),radial-gradient(ellipse at 80% 55%,rgba(255,255,255,.6),transparent 55%),radial-gradient(ellipse at 35% 92%,rgba(255,255,255,.7),transparent 55%);filter:blur(24px)}
#w.g26{background:radial-gradient(ellipse at 100% 0%,rgba(22,22,28,.6),transparent 46%),radial-gradient(ellipse at 0% 100%,rgba(22,22,28,.45),transparent 42%),#efebe2;color:#1b1b1f}
#w.g26:before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:${NS(.04,4)};opacity:.35;mix-blend-mode:multiply}
#w.g27{background:radial-gradient(circle at 50% 42%,rgba(255,190,90,.42),transparent 62%),#1a0f0a;color:#fff1dc}
.bg{position:absolute;inset:0;z-index:0;pointer-events:none}
.bd{position:absolute;inset:0;z-index:2;pointer-events:none}
.bx{position:absolute;inset:34px}
.b1{border:3px solid ${ac}}
.b2,.b4{border:5px solid ${ac}}
.b2:after,.b4:after{content:"";position:absolute;inset:11px;border:2px solid ${ac};opacity:.55}
.b3{border:6px solid ${ac}}
.b3,.b4{border-radius:48px}
.b4:after{border-radius:36px}
.b5{background:${["0 0","100% 0","0 100%","100% 100%"].flatMap(q=>[`linear-gradient(${ac},${ac}) ${q}/90px 6px`,`linear-gradient(${ac},${ac}) ${q}/6px 90px`]).join(",")};background-repeat:no-repeat}
.b6{border:4px dashed ${ac};border-radius:12px}
.b7{border:7px dotted ${ac};border-radius:8px}
.b8{border:14px solid ${ac}}
.b9{border:3px solid ${ac}}
.b9:before,.b9:after{content:"";position:absolute;border:1.5px solid ${ac}}
.b9:before{inset:10px;opacity:.75}
.b9:after{inset:20px;opacity:.45;border-style:dashed}
.b10{border:5px solid ${ac};border-radius:300px 300px 28px 28px}
.b10:after{content:"";position:absolute;inset:12px;border:2px solid ${ac};border-radius:288px 288px 18px 18px;opacity:.55}
.b11{border:12px solid ${ac}}
.b11:after{content:"";position:absolute;inset:14px;border:2px solid ${ac};opacity:.7}
.b12{border:3px solid ${ac};box-shadow:0 0 16px ${ac},inset 0 0 16px ${ac}}
#c{position:relative;z-index:1;box-sizing:border-box;margin:${PYc}px 0;width:${tc?CX+84:CX}px;line-height:${lsv};text-align:${TA[lay]||(tc?"center":"start")};${tsx}}
.a{font-family:${st(A)};${A[2]}${t=="w"?"line-height:1.15;":""}word-spacing:-.12em;overflow-wrap:anywhere;text-wrap:balance;letter-spacing:${lsp}}
.p,.d,.s{font-family:${st(B)};${B[2]}}
.t{font-family:${st(T)};${T[2]}}
.p{font-size:max(.34em,28px);color:${ac};margin-top:.3em}
.d{font-size:max(${+(.45*kau).toFixed(3)}em,${Math.round(34*kau)}px);margin-top:1.1em}
.t{font-size:max(${+(.4*ktr).toFixed(3)}em,${Math.round(32*ktr)}px);margin-top:1em;opacity:.85;${ta?`text-align:${TA[AA[ta]]};`:""}}
.s{font-size:max(${+(.5*kau).toFixed(3)}em,${Math.round(38*kau)}px);color:${ac};margin-top:1.1em;${ua?`text-align:${TA[AA[ua]]};`:""}}
.s2{display:block;font-size:.55em;font-weight:400;opacity:.7;margin-top:.3em}
.s span{display:inline-block;padding:0 .7em .25em;border-bottom:3px solid ${ac}}
.hl{color:${ac};font-weight:inherit}
.hm{display:flex;flex-direction:column;margin-bottom:.8em}
.hm span{white-space:nowrap;align-self:flex-start}
.hm span:last-child{align-self:flex-end}
.hm1{text-align:center}
.pc .hm{display:grid;grid-template-columns:1fr 1fr;column-gap:.9em;align-items:start;text-align:center}
.pc .hm span,.pc .hm span:last-child{align-self:auto}
.bs{height:.7em}
.bwd .hm{margin-bottom:.9em;row-gap:.2em}
.bsp .hm{padding-inline:6%}
.bdv .hm{margin-bottom:.45em}
.bdv .hm+.hm{border-top:1px solid color-mix(in srgb,${ac} 40%,transparent);padding-top:.5em}
.bor .hm+.hm:before{content:"";display:block;width:.26em;height:.26em;background:${ac};transform:rotate(45deg);margin:.1em auto .6em}
.bcd .hm{background:color-mix(in srgb,${ac} 9%,transparent);border-radius:.4em;padding:.35em .7em;margin-bottom:.4em}
.bu,.nm{position:relative;padding-inline-start:1.5em}
.nm:before{content:attr(data-n)".";position:absolute;inset-inline-start:0;color:${ac};font-size:.6em;line-height:2.3}
.bu:before{content:"";position:absolute;inset-inline-start:.3em;top:.6em;width:.28em;height:.28em;background:${ac};transform:rotate(45deg)}
.qt{padding-inline-start:40px;border-inline-start:6px solid ${ac}}
.qt .a:before{content:"“";display:block;height:.45em;font-size:1.8em;line-height:.8;color:${ac}}
.pg{position:absolute;left:0;right:0;bottom:${wpos==7&&wmod!=3?104:58}px;z-index:3;text-align:center;direction:ltr;font-family:${st(B)};font-size:30px;color:${ac};opacity:.85}
.wc{position:absolute;left:0;right:0;bottom:${wpos==7&&wmod!=3?146:100}px;z-index:3;text-align:center;direction:ltr;font-family:${st(B)};font-size:26px;opacity:.55}
.wk{position:absolute;z-index:4;display:flex;align-items:center;gap:.4em;direction:ltr;font-family:${st(B)};color:${fg};opacity:${wop};pointer-events:none;${[wpos<3?"top:26px":wpos<6?"top:50%":"bottom:26px",wpos%3==0?"left:30px":wpos%3==1?"left:50%":"right:30px"].join(";")};transform:translate(${wpos%3==1?"-50%":"0"},${wpos>=3&&wpos<6?"-50%":"0"}) rotate(${WDEG[wm.r]}deg);font-size:${WPX[wm.s]}px;white-space:nowrap}
.wk svg{width:1.3em;height:1.3em}
</style><div id=w class="g${bm}">${bm==16&&cbgUrl?`<div class=cp style="background-image:url('${cbgUrl}')"></div>`:""}<div class=bg></div>${bt||bm==12?`<div class=bd>${bm==12?`<div class="bx nf"></div>`:""}${bt?`<div class="bx b${bt}"></div>`:""}</div>`:""}<div id=c class="${lay=="Quote"?"qt":""} ${bvc} ${tc&&!bvc?"pc":""}">${inner}</div>${sl?`<div class=pg>${sl[0]+1} / ${sl[1]}</div>`:""}${wc?`<div class=wc>${wn} ${wnl[0]} · ${wmin} ${wnl[1]}</div>`:""}${wmod==3?"":`<div class=wk>${wmod==1?"":`<svg viewBox="0 0 24 24"><path fill="currentColor" d="M9.04 15.47l-.38 5.33c.54 0 .78-.23 1.06-.51l2.55-2.43 5.29 3.85c.97.53 1.65.25 1.91-.9L23.2 3.64h.01c.3-1.4-.5-1.95-1.45-1.6L.9 10.1c-1.37.53-1.35 1.3-.24 1.65l5.3 1.65L18.6 5.3c.6-.4 1.15-.17.7.23z"/></svg>`}${wmod==2?"":"<span>@BeyondArticulation</span>"}</div>`}</div>${RD(V,a+" "+p+" "+c+" "+me,fit)}`,CW,SQh]}
const SM=(t,x,k)=>{const[,p,c,me]=PS(t,x);return(k==1?(t=="w"?c||p:c.replace(/^[—–~\s]+/,"")):k==2?me:"").split("\n")[0].trim()||(t=="w"?W(x)[0]:x.split("\n")[0])||"Aa"}
const DS=["Shall I compare  ·  دلا نزد کسی","— William Blake  ·  — حافظ","A translated line  ·  ترجمهٔ یک بیت"]
const S=(t,x,k=0,ov)=>{const s=ov||SM(t,x,k)
return`<!doctype html><meta charset=utf-8>${lk(Z.flatMap(f=>[f[0],f[1],f[3]]).concat("Vazirmatn:400"))}<style>body{margin:0;width:1080px;background:#111;color:#eee;font-family:Vazirmatn,sans-serif;display:grid;grid-auto-flow:column;grid-template-rows:repeat(${Math.ceil(Z.length/2)},62px);grid-template-columns:1fr 1fr}.r{display:flex;align-items:center;gap:14px;padding:0 18px;border-bottom:1px solid #2a2a2a;overflow:hidden}.n{color:#c9a96e;font-size:24px;width:38px;flex:none}.s{font-size:${ov?28:34}px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}</style>${Z.map((f,k)=>`<div class=r data-f="${f[0].split(":")[0]}"><span class=n>${k+1}</span><span class=s dir=auto style='font-family:${st(f)};${f[2]}'>${esc(s.slice(0,ov?40:24))}</span></div>`).join("")}${RD(Z.flatMap(f=>[f[0],f[1],f[3]]).concat("Vazirmatn:400"),s,`for(const e of document.querySelectorAll(".r")){const f=e.dataset.f;if(!(await document.fonts.load('34px "'+f+'"',"a")).length){e.style.color="#f66";e.querySelector(".s").textContent="✗ not loaded: "+f}}`)}`}

const app={async fetch(r,e){try{return await app.main(r,e)}catch(x){try{await fetch(`https://api.telegram.org/bot${e.BOT_TOKEN}/sendMessage`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({chat_id:+e.USER_ID,text:"⚠️ Worker error: "+String(x&&x.message||x).slice(0,300)})})}catch{}return new Response(r.method=="POST"?"ok":"error")}},
async main(r,e){
const N=e.BOT_TOKEN,O=+e.USER_ID,u=new URL(r.url)
const a=(m,b)=>fetch(`https://api.telegram.org/bot${N}/${m}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(b)}).then(x=>x.json())
if(u.pathname!="/"+N+"/q"&&(r.method!="POST"||u.pathname!="/"+N)){
if(u.pathname!="/set-webhook")return new Response("")
const rs=[],sc=async b=>{let w=await a("setMyCommands",b);if(w.error_code==429){await new Promise(y=>setTimeout(y,((w.parameters&&w.parameters.retry_after)||2)*1000+300));w=await a("setMyCommands",b)}if(!w.ok)rs.push((b.language_code||"default")+"/"+(b.scope?b.scope.type:"default")+": "+w.description)}
for(const z of LK){const g=LG[z].cm,lc=z=="en"?{}:{language_code:z},cs=[{command:"start",description:g.start},{command:"help",description:g.help}]
await sc({commands:cs.concat(["remaining","setfont","clearfont","clearstyle","setcolor","queue","timezone","ban","unban"].map(k=>({command:k,description:g[k]}))),scope:{type:"chat",chat_id:O},...lc})
await sc({commands:cs,...lc})
await sc({commands:cs,scope:{type:"all_private_chats"},...lc})}
const wh=await a("setWebhook",{url:u.origin+"/"+N}),ac=await a("getMyCommands",{scope:{type:"chat",chat_id:O}})
return new Response(JSON.stringify({webhook:wh,commandErrors:rs,adminMenu:ac.ok?ac.result.map(y=>"/"+y.command):ac.description}))}
const D=()=>new Date().toISOString().slice(0,10)
const cnt=async()=>{const g=await a("getChat",{chat_id:O}),p=g.result&&g.result.pinned_message,tx=p&&p.text||"",mu=tx.match(/📊 (\d{4}-\d\d-\d\d) · (\d+)/),mf=tx.match(/🔤 (\w+)-(\w+)(?:-(\w+))?/),md=tx.match(/⚙️ (.+)/);let dj={};try{dj=JSON.parse(md[1])}catch{}return{ok:!!g.ok,p:(mu||mf||md)?p:0,u:mu&&mu[1]==D()?+mu[2]:0,fi:mf?parseInt(mf[1],36):null,fk:mf?parseInt(mf[2],36):null,ft:mf?parseInt(mf[3]||mf[2],36):null,d:{q:[],bn:[],rl:{},dh:[],rj:{},tz:0,al:0,ac:"",cbg:{},...dj,pr:Object.fromEntries(Object.entries(dj.pr||{}).map(([z,y])=>[z,UPG(y)]))}}}
const cap=d=>{d={...d};const sz=()=>JSON.stringify(d).length,LM=3500,del=(o,n)=>{const z={...o};Object.keys(z).slice(0,n).forEach(k=>delete z[k]);return z}
if(Object.keys(d.cbg).length>8)d.cbg=del(d.cbg,Object.keys(d.cbg).length-8)
while(sz()>LM&&Object.keys(d.cbg).length>1)d.cbg=del(d.cbg,1)
while(sz()>LM&&d.dh.length>5)d.dh=d.dh.slice(1)
while(sz()>LM&&Object.keys(d.rl).length>3)d.rl=del(d.rl,1)
return d}
const setPinned=async upd=>{const{ok,p,u,fi,fk,ft,d}=await cnt();if(!ok)return false;const nx=upd({u,fi,fk,ft,d});nx.d=cap(nx.d);const fl=nx.fi!=null?"\n🔤 "+nx.fi.toString(36)+"-"+nx.fk.toString(36)+"-"+nx.ft.toString(36):"",t="📊 "+D()+" · "+nx.u+fl+"\n⚙️ "+JSON.stringify(nx.d)
if(p){const b={chat_id:O,message_id:p.message_id,text:t};let w=await a("editMessageText",b);if(w.error_code==429){await new Promise(y=>setTimeout(y,Math.min(10,(w.parameters&&w.parameters.retry_after)||2)*1000+200));w=await a("editMessageText",b)}return!!w.ok||/not modified/.test(w.description||"")}
const g=await a("sendMessage",{chat_id:O,text:t,disable_notification:true});if(!g.ok)return false;await a("pinChatMessage",{chat_id:O,message_id:g.result.message_id,disable_notification:true});return true}
const used=ms=>setPinned(c=>({...c,u:c.u+ms}))
const setFont=(i,k,l)=>setPinned(c=>({...c,fi:i,fk:k,ft:l}))
if(u.pathname=="/"+N+"/q"){const{d}=await cnt(),n=Date.now()/1e3,due=d.q.filter(z=>z.t<=n).slice(0,3),ga=LG[LK[d.al]]||LG.en
if(!due.length)return new Response("ok")
let dn=[]
const same=(y,z)=>y.t==z.t&&y.i[0]==z.i[0]
const claimed=await setPinned(c=>{dn=due.filter(z=>c.d.q.some(y=>same(y,z)));return{...c,d:{...c.d,q:c.d.q.filter(z=>!dn.some(y=>same(y,z)))}}})
if(!claimed){await a("sendMessage",{chat_id:O,text:"⚠️ Couldn't save the queue state, so nothing was posted (to avoid duplicates). I'll try again on the next run."});return new Response("ok")}
const back=[]
for(const z of dn){const w=z.i.length>1?await a("copyMessages",{chat_id:e.CHANNEL_ID,from_chat_id:O,message_ids:z.i}):await a("copyMessage",{chat_id:e.CHANNEL_ID,from_chat_id:O,message_id:z.i[0]})
if(!w.ok){const tr2=(z.a||0)+1;await a("sendMessage",{chat_id:O,text:"Post failed: "+w.description+(tr2<3?" · retrying in 5 min":" · giving up, post it manually")});if(tr2<3)back.push({...z,t:Math.round(n)+300,a:tr2})}
else{if(z.s)await a("copyMessage",{chat_id:e.CHANNEL_ID,from_chat_id:O,message_id:z.s});await a("sendMessage",{chat_id:O,text:ga.qm});if(z.v.slice(1)!="0")await a("sendMessage",{chat_id:z.v.slice(1),text:LG[LK[+z.v[0]]].po})}}
if(back.length)await setPinned(c=>({...c,d:{...c.d,q:[...c.d.q,...back].sort((y,z)=>y.t-z.t)}}))
return new Response("ok")}
const shot=async(html,w,h)=>{
for(let n=0;n<2;n++){
let s
for(const p of["browser-rendering","browser-run"]){s=await fetch(`https://api.cloudflare.com/client/v4/accounts/${e.CF_ACCOUNT_ID}/${p}/screenshot`,{method:"POST",headers:{authorization:"Bearer "+e.CF_API_TOKEN,"content-type":"application/json"},body:JSON.stringify({html,viewport:{width:w,height:h},screenshotOptions:{fullPage:true,...h>1500?{type:"jpeg",quality:90}:{}},waitForSelector:{selector:"#r",timeout:30000}})});if(s.status!=404)break}
if(s.status==429&&!n){await new Promise(y=>setTimeout(y,Math.min(15,+s.headers.get("retry-after")||10)*1000+500));continue}
if(!s.ok){await a("sendMessage",{chat_id:O,text:"Image failed: "+s.status+" "+(await s.text()).slice(0,300)});return}
const b=await s.blob();await used(+s.headers.get("x-browser-ms-used")||0);return b}}
const ph=async(b,rm,re,cap)=>{const f=new FormData();f.append("chat_id",""+O);f.append("photo",b,fn(b));if(rm)f.append("reply_markup",JSON.stringify(rm));if(re)f.append("reply_to_message_id",""+re);if(cap)f.append("caption",cap);const w=await fetch(`https://api.telegram.org/bot${N}/sendPhoto`,{method:"POST",body:f}).then(x=>x.json());if(!w.ok)await a("sendMessage",{chat_id:O,text:"Send failed: "+w.description})}
const alb=async(bs,re)=>{const ids=[],gs=Math.ceil(bs.length/10),sz=Math.ceil(bs.length/gs);for(let z=0;z<bs.length;z+=sz){const f=new FormData(),g=bs.slice(z,z+sz);f.append("chat_id",""+O);f.append("media",JSON.stringify(g.map((_,n)=>({type:"photo",media:"attach://f"+n}))));g.forEach((b,n)=>f.append("f"+n,b,fn(b)));if(re&&!z)f.append("reply_to_message_id",""+re);const w=await fetch(`https://api.telegram.org/bot${N}/sendMediaGroup`,{method:"POST",body:f}).then(x=>x.json());if(!w.ok){await a("sendMessage",{chat_id:O,text:"Send failed: "+w.description});return 0}w.result.forEach(y=>ids.push(y.message_id))}return ids}
const chk=async(s,x)=>{const{d}=await cnt(),h=Math.floor(Date.now()/36e5),r=d.rl[s],n=r&&r[0]==h?r[1]:0,k=hs(x);if(d.bn.includes(s))return["b",d.al];if(n>=RL)return["r",d.al];if(d.dh.includes(k))return["d",d.al];await setPinned(c=>({...c,d:{...c.d,rl:{...Object.fromEntries(Object.entries(c.d.rl).filter(([,z])=>z[0]==h)),[s]:[h,n+1]},dh:[...c.d.dh,k].slice(-30)}}));return["",d.al]}
const sendTx=async(chat,h,plain)=>{const w=await a("sendMessage",{chat_id:chat,text:h,parse_mode:"HTML",link_preview_options:{is_disabled:true}});if(!w.ok)return a("sendMessage",{chat_id:chat,text:plain.slice(0,4096)});return w}
const kb=(p,v)=>({inline_keyboard:Array.from({length:Math.ceil(Z.length/5)},(_,r)=>[0,1,2,3,4].map(q=>r*5+q).filter(k=>k<Z.length).map(k=>({text:""+(k+1),callback_data:p+k.toString(36).padStart(2,"0")+v})))})
const km=(t,i,k,y,fl,v,hp)=>({inline_keyboard:[[{text:l.sr,callback_data:"r"+t+i+k+y+"R"+fl+v}],...hp?[[{text:l.pr,callback_data:"e"+t+i+k+y+v}]]:[],...[0,3,6,9].map(s=>C.slice(s,s+3).map((m,q)=>({text:l.zn[s+q]||m[0],callback_data:"r"+t+i+k+y+(s+q).toString(36)+fl+v})))]})
const rv=(g,t,v)=>({inline_keyboard:[[{text:g.ac,callback_data:"y"+t+v},{text:g.rj,callback_data:"d"+v}],[{text:g.ed,callback_data:"i"+t+v},{text:g.ea,callback_data:"v"+t+v}]]})
const fin=(t,i,k,y,mood,fl,pi,v,sv)=>{const b=t+i+k+y+mood,P2=pi.toString(36).padStart(2,"0");return{inline_keyboard:[[{text:l.pk,callback_data:"X"+t+v},{text:l.an,callback_data:"r"+b+fl+v}],[{text:l.cs,callback_data:"o"+b+fl+v},{text:l.sy,callback_data:"s"+b+fl+P2+v}],[{text:l.md,callback_data:"k"+t+i+k+y+fl+v},{text:l.cn,callback_data:"c"}],[{text:sv?l.sd:l.sv,callback_data:"w"+b+fl+P2+v},{text:l.qu,callback_data:"J"+t+v}]]}}
const op=(t,i,k,y,mood,fl,pi,v,pg=0)=>{const b=t+i+k+y+mood,P2=pi.toString(36).padStart(2,"0"),Lt=["s","S","W","E"][pg],tail=P2+v,set=(n,c)=>fl.slice(0,n)+c+fl.slice(n+1),cb=f2=>Lt+b+f2+tail
const bt=(n,c,label)=>({text:(fl[n]==c?"✓ ":"")+label,callback_data:cb(set(n,c))}),row=(n,len,w,lab)=>Array.from({length:Math.ceil(len/w)},(_,r)=>Array.from({length:Math.min(w,len-r*w)},(_,q)=>{const z=r*w+q;return bt(n,z.toString(36),lab(z))})),hd=s=>[{text:s,callback_data:"z"}]
const act=[{text:l.ap,callback_data:"q"+b+fl+tail},{text:l.bk,callback_data:(pg?"s":"u")+b+fl+tail}],nav=(L2,label)=>({text:label,callback_data:L2+b+fl+tail}),al=z=>tr(l.al,AA[z])
if(pg==1){const zz=szDec(parseInt(fl[6],36)||0),zb=(n,s,label,on)=>({text:(on?"✓ ":"")+label,callback_data:cb(set(6,szEnc(n,s).toString(36)))}),wcOn=fl[7]=="1"
return{inline_keyboard:[hd("🔠 "+l.zm),...[SZO.slice(0,6),SZO.slice(6)].map(r=>r.map(n=>zb(n,zz.s,SZL[n],zz.n==n))),hd("↔️ "+l.zs),SPN.map((s,n)=>zb(zz.n,n,s,zz.s==n)),hd("↕️ "+l.ls),...row(14,5,5,z=>LSN[z]),hd("✍️ "+(t=="w"?l.zd:l.za)),...[SZO.slice(0,6),SZO.slice(6)].map(r=>r.map(n=>bt(8,n.toString(36),SZL[n]))),hd("🌐 "+l.zt),...[SZO.slice(0,6),SZO.slice(6)].map(r=>r.map(n=>bt(9,n.toString(36),SZL[n]))),...t=="x"?[[{text:(wcOn?"✓ ":"")+l.wc,callback_data:cb(set(7,wcOn?"0":"1"))}]]:[],act]}}
if(pg==2){const wm=wmDec(parseInt(fl[5],36)||0),wb=(s,r,label,on)=>({text:(on?"✓ ":"")+label,callback_data:cb(set(5,wmEnc(s,r).toString(36)))})
return{inline_keyboard:[hd("📍 "+l.wp),...row(10,9,3,z=>WPOS[z]),hd("🔎 "+l.wz),WSIZ.map((s,n)=>wb(n,wm.r,s,wm.s==n)),hd("🔄 "+l.wr),WROT.slice(0,4).map((s,n)=>wb(wm.s,n,s,wm.r==n)),WROT.slice(4).map((s,n)=>wb(wm.s,n+4,s,wm.r==n+4)),hd("🎭 "+l.ws),...row(11,4,2,z=>l.wl[z]),hd("💧 "+l.wo),...row(12,4,4,z=>WOP[z]),act]}}
if(pg==3){const cOn=fl[16]=="1"
return{inline_keyboard:[hd("🖼 "+l.cv),...row(13,CVN.length,5,z=>CVN[z]),hd("✨ "+l.sh),...row(15,4,4,z=>TSN[z]),[{text:(cOn?"✓ ":"")+"🎨 "+l.cq,callback_data:cb(set(16,cOn?"0":"1"))}],...t=="w"?[]:[[{text:(fl[17]!="0"?"✓ ":"")+"✍️ "+l.sa,callback_data:cb(set(17,fl[17]=="0"?"1":"0"))}]],...t=="w"?[]:[hd("✍️ "+l.au),...row(3,AA.length,4,al)],hd("🌐 "+l.tx),...row(4,AA.length,4,al),act]}}
return{inline_keyboard:[...row(0,BG.length,3,z=>tr(l.bg,BG[z])),...row(1,BN.length,3,z=>tr(l.bn,BN[z])),...row(2,AN[t].length,3,z=>tr(l.al,AN[t][z])),[nav("S","🔠 "+l.fz),nav("W","🏷 "+l.wm),nav("E","✨ "+l.ef)],act]}}
const rn=async(t,x,I,J,Y,mood,fl,pi,vv,re)=>{let[pp,gg]=pal(mood)[pi];if(fl[16]=="1"){const{d:d0}=await cnt();if(d0.ac)pp=[pp[0],pp[1],d0.ac,pp[3]]}const sl=SL(t,x,fl),bs=[]
let cbgUrl=null
if(fl[0]=="g"){const{d}=await cnt(),fid=d.cbg[re];if(fid){const gf=await a("getFile",{file_id:fid});if(gf.ok)cbgUrl="https://api.telegram.org/file/bot"+N+"/"+gf.result.file_path}}
for(let z=0;z<sl.length;z++){const[html,wd,ht]=H(t,sl[z],parseInt(I,36),parseInt(J,36),parseInt(Y,36),pp,gg,fl,sl.length>1&&[z,sl.length],[l.wn1,l.wn2],cbgUrl),b=await shot(html,wd,ht);if(!b)return 0;bs.push(b)}
if(bs.length<2){await ph(bs[0],fin(t,I,J,Y,mood,fl,pi,vv),re);return 1}
const ids=await alb(bs,re);if(!ids)return 0
await a("sendMessage",{chat_id:O,text:"🖼 "+ids.length+"\n🖼 · "+ids.join(" "),reply_to_message_id:re,reply_markup:fin(t,I,J,Y,mood,fl,pi,vv)});return 1}
const go=async(t,x,re,v)=>{const{fi,fk,ft,d}=await cnt();if(fi!=null){const I=fi.toString(36).padStart(2,"0"),J=fk.toString(36).padStart(2,"0"),Y=ft.toString(36).padStart(2,"0"),pr=d.pr[t];if(pr&&await rn(t,x,I,J,Y,pr[0],pr.slice(1,1+FL),parseInt(pr.slice(1+FL,3+FL),36),v,re))return;await a("sendMessage",{chat_id:O,text:l.mo,reply_to_message_id:re,reply_markup:km(t,I,J,Y,DF(t),v,pr)})}else{const b=await shot(S(t,x),1080,1240);if(b)await ph(b,kb("m"+t,v),re,F(l.fo,l.no[t]))}}
const ql=async()=>{const{d}=await cnt();return{text:d.q.length?F(l.qh,OF(d.tz))+"\n\n"+d.q.map((z,n)=>(n+1)+". "+FT(z.t*1e3,d.tz)+" · 🖼"+z.i.length).join("\n"):l.qe,reply_markup:{inline_keyboard:Array.from({length:Math.ceil(d.q.length/5)},(_,r)=>d.q.slice(r*5,r*5+5).map((z,n)=>({text:"🗑 "+(r*5+n+1),callback_data:"b"+z.t.toString(36)})))}}}
const{message:m,callback_query:c}=await r.json()
const fm=(m||c||{}).from||{},l=G(fm.language_code),li=lx(fm.language_code)
const sal=async()=>{if(fm.id!=O)return;const{d}=await cnt();if(d.al!=li)await setPinned(q=>({...q,d:{...q.d,al:li}}))}
const hk=n=>({inline_keyboard:[[...n?[{text:"◀️",callback_data:"p"+(n-1)}]:[],{text:(n+1)+"/"+l.hl.length,callback_data:"p"+n},...n<l.hl.length-1?[{text:"▶️",callback_data:"p"+(n+1)}]:[]]]})
if(m&&m.text){
const ad=fm.id==O,mk=ad&&m.reply_to_message&&(m.reply_to_message.text||"").split("🔖 ")[1],mp=mk&&mk.split(":")
if(m.text=="/start"){await sal();await a("sendMessage",{chat_id:m.chat.id,text:l.st})}
else if(m.text=="/remaining"){if(ad){const{u:y,fi,fk,ft}=await cnt(),n=new Date(),R=Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+1)-n,f=v=>Math.floor(v/6e4)+"m "+Math.floor(v%6e4/1e3)+"s";await a("sendMessage",{chat_id:O,text:F(l.rm,f(y),f(Math.max(0,6e5-y)),Math.floor(R/36e5)+"h "+Math.floor(R%36e5/6e4)+"m",fi!=null?Z[fi][0]+" + "+Z[fk][0]+" + "+Z[ft][0]:l.nf)})}}
else if(m.text=="/setfont"){if(ad){const b=await shot(S("w","",0,DS[0]),1080,1240);if(b)await ph(b,kb("f",""),m.message_id,l.ds)}}
else if(m.text=="/clearfont"){if(ad){await setFont(null,null,null);await a("sendMessage",{chat_id:O,text:l.dc})}}
else if(m.text=="/clearstyle"){if(ad){await setPinned(c=>({...c,d:{...c.d,pr:{}}}));await a("sendMessage",{chat_id:O,text:l.cc})}}
else if(/^\/setcolor(\s|$)/.test(m.text)){if(ad){const z=(m.text.split(/\s+/)[1]||"").trim().toLowerCase(),{d}=await cnt();if(z=="off"||z=="clear"){await setPinned(c=>({...c,d:{...c.d,ac:""}}));await a("sendMessage",{chat_id:O,text:l.cx})}else{const y=z.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/);if(!y)await a("sendMessage",{chat_id:O,text:F(l.cu,d.ac||"—")});else{let h=y[1];if(h.length==3)h=[...h].map(q=>q+q).join("");await setPinned(c=>({...c,d:{...c.d,ac:"#"+h}}));await a("sendMessage",{chat_id:O,text:F(l.cd,"#"+h)})}}}}
else if(m.text=="/queue"){if(ad)await a("sendMessage",{chat_id:O,...await ql()})}
else if(/^\/timezone(\s|$)/.test(m.text)){if(ad){const z=(m.text.split(/\s+/)[1]||"").replace(/^utc/i,""),y=z.match(/^([+-]?)(\d{1,2}):?(\d{2})?$/),tz=y?(y[1]=="-"?-1:1)*(+y[2]*60+ +(y[3]||0)):NaN;if(!(Math.abs(tz)<=840))await a("sendMessage",{chat_id:O,text:l.tu});else{await setPinned(c=>({...c,d:{...c.d,tz}}));await a("sendMessage",{chat_id:O,text:F(l.tz,OF(tz),FT(Date.now(),tz))})}}}
else if(/^\/(un)?ban(\s|$)/.test(m.text)){if(ad){const ub=m.text[1]=="u",id=+(m.text.split(/\s+/)[1]||((m.reply_to_message&&m.reply_to_message.text||"").match(/\((\d+)\)/)||[])[1]);if(!id||id==O)await a("sendMessage",{chat_id:O,text:l.bu});else{await setPinned(c=>({...c,d:{...c.d,bn:ub?c.d.bn.filter(z=>z!=id):[...new Set([...c.d.bn,id])].slice(-60),rj:Object.fromEntries(Object.entries(c.d.rj).filter(([z])=>z!=id))}}));await a("sendMessage",{chat_id:O,text:F(ub?l.ub:l.bz,id)})}}}
else if(m.text=="/help"){await sal();await a("sendMessage",{chat_id:m.chat.id,parse_mode:"HTML",text:l.hl[0],reply_markup:hk(0)})}
else if(mp){
const[k0,rid,w1,w2,w3]=mp,pm={chat_id:O,message_id:m.reply_to_message.message_id},um={chat_id:O,message_id:m.message_id}
if(k0=="i"){await a("editMessageText",{chat_id:O,message_id:+rid,text:m.text,reply_markup:rv(l,w1,w2)});await a("deleteMessage",pm);await a("deleteMessage",um)}
else if(k0=="e"){await a("editMessageReplyMarkup",{chat_id:O,message_id:+rid,reply_markup:{inline_keyboard:[]}});await go(w1,m.text,+rid,w2);await a("deleteMessage",pm);await a("deleteMessage",um)}
else if(k0=="d"){const rs=m.text.trim()=="-"?"":m.text.trim(),g=LG[LK[+w1[0]]],id=w1.slice(1);await a("editMessageText",{chat_id:O,message_id:+rid,text:l.rx+(rs?"\n"+rs:"")});await a("sendMessage",{chat_id:id,text:g.nr+(rs?"\n"+g.rs+" "+rs:"")});await setPinned(c=>{const rj={...c.d.rj,[id]:(c.d.rj[id]||0)+1};return{...c,d:{...c.d,rj,bn:rj[id]>=RJ&&!c.d.bn.includes(+id)?[...c.d.bn,+id].slice(-60):c.d.bn}}});await a("deleteMessage",pm);await a("deleteMessage",um)}
else if(k0=="q"){const{d}=await cnt(),r0=PT(m.text,d.tz,d.q)
if(!r0)await a("sendMessage",{chat_id:O,text:l.qb})
else if(d.q.length>=QM)await a("sendMessage",{chat_id:O,text:l.qf})
else{const ent={t:Math.round(r0/1e3),i:w1.split(",").map(Number),s:+w2,v:w3};await setPinned(c=>({...c,d:{...c.d,q:[...c.d.q,ent].sort((y,z)=>y.t-z.t)}}));await a("editMessageReplyMarkup",{chat_id:O,message_id:+rid,reply_markup:{inline_keyboard:[[{text:"🕒 "+FT(r0,d.tz),callback_data:"z"}]]}});await a("sendMessage",{chat_id:O,text:F(l.qd,FT(r0,d.tz))});await a("deleteMessage",pm);await a("deleteMessage",um)}}
}
else if(!ad&&(await cnt()).d.bn.includes(fm.id))await a("sendMessage",{chat_id:m.chat.id,text:l.sp.b})
else await a("sendMessage",{chat_id:m.chat.id,text:l.ty,reply_to_message_id:m.message_id,reply_markup:{inline_keyboard:[[{text:l.tn[0],callback_data:"tp"},{text:l.tn[1],callback_data:"tw"},{text:l.tn[2],callback_data:"tx"}]]}})
}
else if(m&&m.photo&&fm.id==O&&m.reply_to_message){const rid=m.reply_to_message.message_id,fid=m.photo[m.photo.length-1].file_id;await setPinned(cc=>({...cc,d:{...cc.d,cbg:{...cc.d.cbg,[rid]:fid}}}));await a("sendMessage",{chat_id:O,text:l.cbd,reply_to_message_id:m.message_id})}
if(c){
const d=c.data,k=d[0],t=d[1],q=c.message,o=q.reply_to_message,s=c.from.id,x=o&&o.text&&o.text.trim(),re=o&&o.message_id,I=d.slice(2,4),J=d.slice(4,6),Y=d.slice(6,8),M={chat_id:q.chat.id,message_id:q.message_id}
await a("answerCallbackQuery",{callback_query_id:c.id})
const ed=(w,v)=>q.photo?a("editMessageCaption",{...M,caption:w,reply_markup:v}):a("editMessageText",{...M,text:w+(AID(q)?"\n🖼 · "+AID(q).join(" "):""),reply_markup:v}),rm0=async()=>{await a("deleteMessage",M);const z=AID(q);if(z)await a("deleteMessages",{chat_id:q.chat.id,message_ids:z})}
const sw=async(html,cap,rm)=>{const b=await shot(html,1080,1240);if(!b)return;const f=new FormData();f.append("chat_id",""+q.chat.id);f.append("message_id",""+q.message_id);f.append("media",JSON.stringify({type:"photo",media:"attach://p",caption:cap}));f.append("p",b,fn(b));f.append("reply_markup",JSON.stringify(rm));const w=await fetch(`https://api.telegram.org/bot${N}/editMessageMedia`,{method:"POST",body:f}).then(y=>y.json());if(!w.ok)await a("sendMessage",{chat_id:O,text:"Send failed: "+w.description})}
const pv=async(t,x,k,p,cap,rm)=>x?sw(S(t,x,k),cap,rm):a("editMessageCaption",{...M,caption:cap,reply_markup:rm})
if(k=="t"&&x){
if(s==O){await go(t,x,re,li+"0");await a("deleteMessage",M)}
else{
const[sp,al]=await chk(s,x),la=LG[LK[al]]||LG.en
if(sp)await a("editMessageText",{...M,text:l.sp[sp]})
else{
await a("editMessageText",{...M,text:l.sf})
await a("sendMessage",{chat_id:O,text:la.fr+" "+(c.from.username?"@"+c.from.username:c.from.first_name)+" ("+s+") · "+la.tn["pwx".indexOf(t)]})
await a("sendMessage",{chat_id:O,text:x,reply_markup:rv(la,t,""+li+s)})
}
}
}else if(k=="p")await a("editMessageText",{...M,parse_mode:"HTML",text:l.hl[+t]||l.hl[0],reply_markup:hk(+t)})
else if(s==O){
if(k=="y"){await a("editMessageReplyMarkup",{...M,reply_markup:{inline_keyboard:[]}});await go(t,q.text,q.message_id,d.slice(2))}
else if(k=="d")await a("sendMessage",{chat_id:O,text:l.pj+"\n\n🔖 d:"+q.message_id+":"+d.slice(1),reply_to_message_id:q.message_id,reply_markup:{force_reply:true}})
else if(k=="i")await a("sendMessage",{chat_id:O,text:l.pe+"\n\n🔖 i:"+q.message_id+":"+t+":"+d.slice(2),reply_to_message_id:q.message_id,reply_markup:{force_reply:true}})
else if(k=="v")await a("sendMessage",{chat_id:O,text:l.pe+"\n\n🔖 e:"+q.message_id+":"+t+":"+d.slice(2),reply_to_message_id:q.message_id,reply_markup:{force_reply:true}})
else if(k=="m"){const[,p0,c0,m0]=x?PS(t,x):[];if(x&&!(c0||p0)){if(m0)await pv(t,x,2,0,F(l.fo,l.no.t),kb("l"+t+I+I,d.slice(4)));else await a("editMessageCaption",{...M,caption:l.mo,reply_markup:km(t,I,I,I,DF(t),d.slice(4),(await cnt()).d.pr[t])})}else await pv(t,x,1,0,F(l.fo,l.no[t=="w"?"m":"a"]),kb("n"+t+I,d.slice(4)))}
else if(k=="n"){if(x&&PS(t,x)[3])await pv(t,x,2,1,F(l.fo,l.no.t),kb("l"+t+I+J,d.slice(6)));else await a("editMessageCaption",{...M,caption:l.mo,reply_markup:km(t,I,J,J,DF(t),d.slice(6),(await cnt()).d.pr[t])})}
else if(k=="l")await a("editMessageCaption",{...M,caption:l.mo,reply_markup:km(t,I,J,Y,DF(t),d.slice(8),(await cnt()).d.pr[t])})
else if(k=="k")await a("editMessageReplyMarkup",{...M,reply_markup:km(t,I,J,Y,d.slice(8,8+FL),d.slice(8+FL),(await cnt()).d.pr[t])})
else if((k=="r"||k=="q"||k=="e")&&x){let mood,fl,pi,vv;if(k=="e"){const pr=(await cnt()).d.pr[t];if(!pr)return new Response("ok");mood=pr[0];fl=pr.slice(1,1+FL);pi=parseInt(pr.slice(1+FL,3+FL),36);vv=d.slice(8)}else{mood=d[8];fl=d.slice(9,9+FL);if(k=="r"){pi=Math.floor(Math.random()*pal(mood).length);vv=d.slice(9+FL)}else{pi=parseInt(d.slice(9+FL,11+FL),36);vv=d.slice(11+FL)}}if(await rn(t,x,I,J,Y,mood,fl,pi,vv,re))await rm0()}
else if(k=="s"||k=="S"||k=="W"||k=="E"||k=="u"){const mood=d[8],fl=d.slice(9,9+FL),pi=parseInt(d.slice(9+FL,11+FL),36),vv=d.slice(11+FL);await a("editMessageReplyMarkup",{...M,reply_markup:k=="u"?fin(t,I,J,Y,mood,fl,pi,vv):op(t,I,J,Y,mood,fl,pi,vv,k=="s"?0:k=="S"?1:k=="W"?2:3)})}
else if(k=="w"){const mood=d[8],fl=d.slice(9,9+FL),P2=d.slice(9+FL,11+FL),vv=d.slice(11+FL);await setPinned(c=>({...c,d:{...c.d,pr:{...c.d.pr,[t]:mood+fl+P2}}}));await a("editMessageReplyMarkup",{...M,reply_markup:fin(t,I,J,Y,mood,fl,parseInt(P2,36),vv,1)})}
else if(k=="j"||k=="J"){const o=k=="J"?1:0,tt=o?t:"x",al=AID(q),h=x?FC(tt,x):"",cp=x&&vl(h)<=1000;let sid=0
if(!al&&cp)await a("editMessageCaption",{...M,caption:h,parse_mode:"HTML",reply_markup:q.reply_markup});else if(x){const w=await a("sendMessage",{chat_id:O,text:h,parse_mode:"HTML",disable_notification:true,link_preview_options:{is_disabled:true}});sid=w.ok?w.result.message_id:re||0}
await a("sendMessage",{chat_id:O,text:l.pq+"\n\n🔖 q:"+q.message_id+":"+(al||[q.message_id]).join(",")+":"+sid+":"+d.slice(1+o),reply_to_message_id:q.message_id,reply_markup:{force_reply:true}})}
else if(k=="o"){const mood=d[8],fl=d.slice(9,9+FL),vv=d.slice(9+FL),ls=pal(mood),rows=[];for(let z=0;z<ls.length;z+=2)rows.push(ls.slice(z,z+2).map(([pp],q2)=>({text:"🎨 "+pp[3],callback_data:"q"+t+I+J+Y+mood+fl+(z+q2).toString(36).padStart(2,"0")+vv})));rows.push([{text:l.cl,callback_data:"c"}]);await ed(l.ps,{inline_keyboard:rows})}
else if(k=="x"||k=="X"){const o=k=="X"?1:0,tt=o?t:"x",al=AID(q),h=x?FC(tt,x):"",cp=x&&vl(h)<=1000,cl=await a("editMessageReplyMarkup",{...M,reply_markup:{inline_keyboard:[[{text:l.pd,callback_data:"z"}]]}});if(!cl.ok)return new Response("ok")
const cc={chat_id:e.CHANNEL_ID,from_chat_id:q.chat.id};let w=await a(al?"copyMessages":"copyMessage",{...cc,...al?{message_ids:al}:{message_id:q.message_id,...cp?{caption:h,parse_mode:"HTML"}:{}}})
if(!w.ok&&!al&&cp&&/entit|pars/i.test(w.description||""))w=await a("copyMessage",{...cc,message_id:q.message_id,caption:x})
if(!w.ok){await a("editMessageReplyMarkup",{...M,reply_markup:q.reply_markup||{inline_keyboard:[]}});await a("sendMessage",{chat_id:O,text:"Post failed: "+w.description})}else{if(x&&(al||!cp))await sendTx(e.CHANNEL_ID,h,x);if(d.slice(2+o)!="0")await a("sendMessage",{chat_id:d.slice(2+o),text:LG[LK[+d[1+o]]].po})}}
else if(k=="b"){const id=parseInt(d.slice(1),36);await setPinned(c=>({...c,d:{...c.d,q:(i=>i<0?c.d.q:c.d.q.filter((_,n)=>n!=i))(c.d.q.findIndex(z=>z.t==id))}}));await a("editMessageText",{...M,...await ql()})}
else if(k=="c")await rm0()
else if(k=="f"){const I2=d.slice(1,3);await sw(S("w","",0,DS[1]),l.d2,kb("g"+I2,""))}
else if(k=="g"){const I2=d.slice(1,3),J2=d.slice(3,5);await sw(S("w","",0,DS[2]),l.d3,kb("h"+I2+J2,""))}
else if(k=="h"){const I2=d.slice(1,3),J2=d.slice(3,5),K2=d.slice(5,7);await setFont(parseInt(I2,36),parseInt(J2,36),parseInt(K2,36));await a("editMessageCaption",{...M,caption:l.dd})}
}
}
return new Response("ok")},
async scheduled(v,e){await app.fetch(new Request("https://w/"+e.BOT_TOKEN+"/q"),e)}}
export default app
