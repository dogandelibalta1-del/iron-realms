/* IRON REALMS game rules v0.4 */
const IR=(function core(){
const classes={warrior:{name:'Savaşçı',icon:'⚔️',hp:100,atk:8,def:4},archer:{name:'Okçu',icon:'🏹',hp:100,atk:8,def:4},mage:{name:'Sihirbaz',icon:'🔮',hp:100,atk:8,def:4}};
const levels=[1,3,5,8,12,16,20,25,30,35,40,45,50,55,60,70,80,90,95,100],powers=[5,8,12,18,25,34,45,60,75,95,120,150,180,220,270,340,400,480,550,600];
const weaponNames={warrior:['Paslı Kılıç','Köylü Kılıcı','Demir Kılıç','Keskin Demir','Çelik Kılıç','Asker Kılıcı','Muhafız Kılıcı','Şövalye Kılıcı','Kara Çelik','Kurtdişi','Gecekesen','Ruhkesen','Kan Yeminlisi','Fırtına Kılıcı','Ejder Dişi','Cehennem Ağzı','Geceyarısı','Kıyamet','Demirkıran','Sonsuz Hüküm'],archer:['Eski Yay','Avcı Yayı','Meşe Yay','Uzun Yay','Sert Ağaç Yayı','Asker Yayı','Muhafız Yayı','Şahin Yayı','Kara Yay','Kurt Gözü','Gölge Oku','Ruh Avcısı','Kan Yayı','Fırtına Yayı','Ejder Kanadı','Cehennem Yayı','Ay Işığı','Kıyamet Yayı','Gökyaran','Sonsuz Nişan'],mage:['Eski Asa','Çırak Asası','Meşe Asa','Bakır Asa','Kristal Asa','Bilge Asası','Muhafız Asası','Rün Asası','Kara Asa','Ay Taşı','Gölge Asası','Ruh Asası','Kan Kristali','Fırtına Asası','Ejder Ruhu','Cehennem Asası','Gece Yıldızı','Kıyamet Asası','Kadim Kristal','Sonsuz Işık']};
const slots={weapon:'Silah',head:'Kafalık',chest:'Göğüslük',legs:'Pantolon',arms:'Kolluk',feet:'Ayaklık'},slotIcons={head:'⛑️',chest:'🛡️',legs:'👖',arms:'🧤',feet:'🥾'};
const catalog=[];
for(const [c,names] of Object.entries(weaponNames)){names.forEach((name,i)=>catalog.push({id:(c==='warrior'?'sword':c==='archer'?'bow':'staff')+String(i+1).padStart(2,'0'),name,cls:c,slot:'weapon',level:levels[i],atk:powers[i],def:0,tier:Math.floor(i/4),sprite:i,icon:classes[c].icon}));}
const armorLevels=[1,15,35,60,85],armorNames={warrior:['Keten','Demir','Çelik','Ejderha','Kadim Muhafız'],archer:['Bez','Avcı Derisi','Gölge','Fırtına','Kadim Avcı'],mage:['Keten','Çırak','Rün','Kristal','Kadim Bilge']};
for(const c of Object.keys(classes))for(let t=0;t<5;t++)for(const [slot,name] of Object.entries(slots)){if(slot==='weapon')continue;catalog.push({id:c+'-'+t+'-'+slot,name:armorNames[c][t]+' '+name,cls:c,slot,level:armorLevels[t],atk:0,def:Math.max(1,Math.round([2,8,20,45,90][t]*1.2*({chest:1.5,legs:1.2,head:1,arms:.7,feet:.6}[slot]))),tier:t,icon:slotIcons[slot]});}
// Shared accessories: catalogue type is separate from the actual equipped position.
const jewelrySlots={ring:['ring1','ring2'],necklace:['necklace'],belt:['belt'],earring:['earring1','earring2']};
const jewelryNames={ring:['Demir Halka','Savaşçı Yüzüğü','Kan Taşı Yüzüğü','Lanetli Mühür','Kıyamet Yüzüğü'],necklace:['Kurt Dişi Kolyesi','Yaşam Kolyesi','Kristal Kalp Kolyesi','Ejderha Kalbi','Ebediyet Kolyesi'],belt:['Avcı Kemeri','Muhafız Kemeri','Runik Kemer','Kara Demir Kemeri','Hükümdar Kemeri'],earring:['Bronz Küpe','Mercan Küpe','Gece Küpesi','Hayalet Küpesi','Kadim Ruh Küpesi']};
const jewelryLabels={ring:'Yüzük',necklace:'Kolye',belt:'Kemer',earring:'Küpe'};
const jewelryIcons={ring:'💍',necklace:'📿',belt:'🟫',earring:'💎'};
Object.assign(slots,{ring1:'Yüzük 1',ring2:'Yüzük 2',necklace:'Kolye',belt:'Kemer',earring1:'Küpe 1',earring2:'Küpe 2'});
for(const [type,names] of Object.entries(jewelryNames))for(const [tier,name] of names.entries()){
 const atk=type==='ring'?[3,10,25,55,100][tier]:type==='earring'?[2,8,20,45,80][tier]:tier===4?(type==='necklace'?45:35):0;
 const def=type==='belt'?[2,7,16,35,65][tier]:type==='necklace'&&tier===4?35:0;
 const hp=type==='necklace'?[25,75,180,400,800][tier]:type==='belt'&&tier===4?300:0;
 catalog.push({id:'jewel-'+type+'-'+tier,name,cls:'all',slot:type,level:armorLevels[tier],atk,def,hp,tier,icon:jewelryIcons[type]});
}
const isJewelry=r=>r?.cls==='all'&&Object.prototype.hasOwnProperty.call(jewelrySlots,r.slot);
const canWear=(s,r)=>!!r&&(r.cls===s.cls||isJewelry(r));
const equipPositions=r=>isJewelry(r)?jewelrySlots[r.slot]:[r.slot];
const slotLabel=r=>isJewelry(r)?jewelryLabels[r.slot]:slots[r.slot];
const byId=Object.fromEntries(catalog.map(r=>[r.id,r]));
const maps=[{name:'Başlangıç Ovası',icon:'🌿',level:1,monsters:[['Orman Sıçanı','🐀',1],['Vahşi Kurt','🐺',3],['Goblin','👺',6],['Orman Trollü','👹',10]]},{name:'Karanlık Orman',icon:'🌲',level:12,monsters:[['Zehirli Örümcek','🕷️',12],['Haydut','🗡️',16],['Gölge Kurt','🐺',20],['Ork Muhafızı','👹',25]]},{name:'Terk Edilmiş Mağara',icon:'⛰️',level:25,monsters:[['Mağara Golemi','🗿',30],['Kristal Akrep','🦂',35],['Demir Muhafız','⚙️',40],['Taş Titanı','🗿',45]]},{name:'Donmuş Vadi',icon:'❄️',level:50,monsters:[['Buz Kurdu','🐺',50],['Don İskeleti','💀',55],['Buz Devi','🧊',60],['Buz Ejderi','🐉',65]]},{name:'Ateş Diyarı',icon:'🌋',level:70,monsters:[['Lav Golemi','🔥',70],['Kızıl Akrep','🦂',75],['Alev Şövalyesi','⚔️',80],['Kara Ejder','🐉',85]]},{name:'Lanetli Krallık',icon:'🏰',level:90,monsters:[['Ruh Avcısı','👻',90],['Lanetli Kral','👑',95],['Kıyamet Bekçisi','💀',98],['Kadim Hükümdar','🐲',100]]}];
const mobs=[];maps.forEach((map,mi)=>{map.ids=[];map.monsters.forEach(([name,icon,level],j)=>{let id=mobs.length;map.ids.push(id);let idx=Math.max(1,levels.findLastIndex(l=>l<=level));let arm=Math.max(0,armorLevels.findLastIndex(l=>l<=level));let pt=level>=85?4:level>=60?3:level>=35?2:level>=15?1:0;let drops=[{kind:'hp'+(pt||''),chance:[.22,.16,.27,.19][j],qty:2},{kind:['stone','stone1','stone2','stone3','stone4'][Math.floor(idx/4)],chance:[.12,.18,.23,.32][j]*[1,.65,.4,.22,.1][Math.floor(idx/4)],qty:1}];for(const [ci,c] of Object.keys(classes).entries()){let weapons=catalog.filter(x=>x.cls===c&&x.slot==='weapon');drops.push({kind:'item',id:weapons[idx].id,chance:[.025,.018,.012,.009][j]});let armor=catalog.filter(x=>x.cls===c&&x.slot!=='weapon'&&x.tier===arm);drops.push({kind:'item',id:armor[(j+ci+mi)%5].id,chance:[.035,.025,.018,.012][j]});if(j===3&&idx<19)drops.push({kind:'item',id:weapons[idx+1].id,chance:.002});}mobs.push({id,map:mi,name,icon,level,hp:Math.round(14+level*6+level*level*.35),atk:Math.round(3+level*1.7+level*level*.022),def:Math.round(level*.65+level*level*.009),xp:Math.round(8+level*3+level*level*.16),gold:Math.round(4+level*1.5+level*level*.045),boss:j===3,drops});});});
// Ensure every catalogue item is obtainable, including duplicate starter weapons and all armour slots.
const covered=new Set(mobs.flatMap(m=>m.drops.filter(d=>d.kind==='item').map(d=>d.id)));
for(const r of catalog){if(isJewelry(r)||covered.has(r.id))continue;const m=mobs.reduce((best,x)=>Math.abs(x.level-r.level)<Math.abs(best.level-r.level)?x:best,mobs[0]);m.drops.push({kind:'item',id:r.id,chance:r.slot==='weapon'?.012:.025});}
// Equipment scarcity: reduce every equipment drop by 90%, including fallback and rare boss drops. Consumables remain unchanged.
for(const m of mobs)for(const d of m.drops)if(d.kind==='item')d.chance=Number((d.chance*0.1).toFixed(6));

// Starting Plains expansion: append IDs so existing saved farms still target their original monsters.
const plainsExtra=[['Yabani Tavşan','🐇',2,1,false],['Yaban Domuzu','🐗',3,2,false],['Goblin Okçusu','🏹',6,5,false],['İskelet Asker','💀',7,6,false],['Alfa Kurt','🐺',8,7,true],['Goblin Şefi','👺',9,8,true]];
for(const [name,icon,level,sprite,elite] of plainsExtra){
 const idx=Math.max(0,levels.findLastIndex(l=>l<=level)),id=mobs.length;
 const drops=[{kind:'hp',chance:elite?.32:.24,qty:2},{kind:'stone',chance:elite?.35:.18,qty:1}];
 for(const [ci,c] of Object.keys(classes).entries()){
 const weapons=catalog.filter(x=>x.cls===c&&x.slot==='weapon'),armor=catalog.filter(x=>x.cls===c&&x.slot!=='weapon'&&x.tier===0);
 drops.push({kind:'item',id:weapons[idx].id,chance:elite?.003:.0018},{kind:'item',id:armor[(sprite+ci)%5].id,chance:elite?.004:.0025});
 }
 mobs.push({id,map:0,name,icon,level,sprite,elite,boss:false,hp:Math.round((14+level*6+level*level*.35)*(elite?4:1)),atk:Math.round((3+level*1.7+level*level*.022)*(elite?1.3:1)),def:Math.round((level*.65+level*level*.009)*(elite?1.2:1)),xp:Math.round((8+level*3+level*level*.16)*(elite?3:1)),gold:Math.round((4+level*1.5+level*level*.045)*(elite?3:1)),drops});
}
for(const [id,sprite] of [[0,0],[1,3],[2,4],[3,9]])mobs[id].sprite=sprite;
Object.assign(mobs[3],{hp:6500,atk:44,def:11,xp:648,gold:600});
for(const d of mobs[3].drops){if(d.kind==='item')d.chance=Math.min(.03,d.chance*10);else if(d.kind==='hp')d.qty=12;}
maps[0].ids=[0,24,25,1,2,26,27,28,29,3];
maps[0].monsters=maps[0].ids.map(id=>{const m=mobs[id];return [m.name,m.icon,m.level]});

// Dark Forest expansion: append IDs to preserve existing saved farms.
const forestExtra=[['Dev Yarasa','🦇',14,1,false],['Lanetli Ağaç','🌳',18,4,false],['Ork Savaşçısı','👹',21,5,false],['Karanlık Şaman','🧙',22,6,false],['Örümcek Kraliçesi','🕷️',23,7,true],['Orman İblisi','👿',24,8,true]];
for(const [name,icon,level,sprite,elite] of forestExtra){
 const idx=Math.max(0,levels.findLastIndex(l=>l<=level)),arm=Math.max(0,armorLevels.findLastIndex(l=>l<=level)),id=mobs.length,pt=level>=15?1:0;
 const drops=[{kind:'hp'+(pt||''),chance:elite?.32:.24,qty:2},{kind:arm?'stone1':'stone',chance:elite?.25:.14,qty:1}];
 for(const [ci,c] of Object.keys(classes).entries()){
 const weapons=catalog.filter(x=>x.cls===c&&x.slot==='weapon'),armor=catalog.filter(x=>x.cls===c&&x.slot!=='weapon'&&x.tier===arm);
 drops.push({kind:'item',id:weapons[idx].id,chance:elite?.003:.0018},{kind:'item',id:armor[(sprite+ci)%5].id,chance:elite?.004:.0025});
 }
 mobs.push({id,map:1,name,icon,level,sprite,elite,boss:false,hp:Math.round((14+level*6+level*level*.35)*(elite?4:1)),atk:Math.round((3+level*1.7+level*level*.022)*(elite?1.3:1)),def:Math.round((level*.65+level*level*.009)*(elite?1.2:1)),xp:Math.round((8+level*3+level*level*.16)*(elite?3:1)),gold:Math.round((4+level*1.5+level*level*.045)*(elite?3:1)),drops});
}
for(const [id,sprite] of [[4,0],[5,2],[6,3],[7,9]])mobs[id].sprite=sprite;
Object.assign(mobs[7],{hp:38000,atk:118,def:33,xp:2196,gold:1750});
for(const d of mobs[7].drops){if(d.kind==='item')d.chance=Math.min(.03,d.chance*10);else if(d.kind==='hp1')d.qty=12;}
maps[1].ids=[4,30,5,31,6,32,33,34,35,7];
maps[1].monsters=maps[1].ids.map(id=>{const m=mobs[id];return [m.name,m.icon,m.level]});

// Abandoned Cave: append new IDs; retain legacy encounters only for existing active farms.
const caveMonsters=[['Mağara Yarasa Sürüsü','🦇',25],['Çürümüş Madenci','💀',26],['Zehirli Kaya Örümceği','🕷️',28],['Taşkabuk Böceği','🪲',30],['Karanlık Tünel Kurdu','🪱',32],['Kristal Parazit','💎',34],['Kör Pençe','👹',35],['Lanetli Kazmacı','⛏️',36],['Göçük Golemi','🗿',38],['Mağara Gölgesi','👻',40]];
const caveLegacy=maps[2].ids.slice();for(const id of caveLegacy)mobs[id].legacy=true;
maps[2].ids=[];
for(const [sprite,[name,icon,level]] of caveMonsters.entries()){
 const id=mobs.length,elite=sprite===7||sprite===8,boss=sprite===9,idx=Math.max(0,levels.findLastIndex(l=>l<=level)),arm=Math.max(0,armorLevels.findLastIndex(l=>l<=level)),pt=level>=35?2:1,st=Math.floor(idx/4);
 const drops=[{kind:'hp'+pt,chance:boss?.38:elite?.32:.24,qty:boss?12:2},{kind:['stone','stone1','stone2','stone3','stone4'][st],chance:(boss?.32:elite?.25:.18)*[1,.65,.4,.22,.1][st],qty:1}];
 for(const [ci,c] of Object.keys(classes).entries()){
 const weapons=catalog.filter(x=>x.cls===c&&x.slot==='weapon'),armor=catalog.filter(x=>x.cls===c&&x.slot!=='weapon'&&x.tier===arm);
 drops.push({kind:'item',id:weapons[idx].id,chance:boss?.018:elite?.003:.0018},{kind:'item',id:armor[(sprite+ci)%5].id,chance:boss?.025:elite?.004:.0025});
 if(boss&&idx<19)drops.push({kind:'item',id:weapons[idx+1].id,chance:.002});
 }
 const m={id,map:2,name,icon,level,sprite,elite,boss,hp:Math.round((14+level*6+level*level*.35)*(elite?4:1)),atk:Math.round((3+level*1.7+level*level*.022)*(elite?(sprite===7?1.4:1.2):1)),def:Math.round((level*.65+level*level*.009)*(elite?(sprite===8?1.5:1.2):1)),xp:Math.round((8+level*3+level*level*.16)*(elite?3:1)),gold:Math.round((4+level*1.5+level*level*.045)*(elite?3:1)),drops};
 if(boss)Object.assign(m,{hp:90000,atk:165,def:52,xp:4500,gold:3300});
 mobs.push(m);maps[2].ids.push(id);
}
maps[2].monsters=caveMonsters;
// Keep all catalogue items obtainable after replacing the old cave roster.
const activeCovered=new Set(mobs.filter(m=>!m.legacy).flatMap(m=>m.drops.filter(d=>d.kind==='item').map(d=>d.id)));
for(const id of caveLegacy)for(const drop of mobs[id].drops){if(drop.kind!=='item'||activeCovered.has(drop.id))continue;const r=byId[drop.id],m=maps[2].ids.map(id=>mobs[id]).reduce((best,x)=>Math.abs(x.level-r.level)<Math.abs(best.level-r.level)?x:best);m.drops.push({...drop});activeCovered.add(drop.id);}

// Late regions: keep original IDs and add six encounters per region.
const lateRegions=[
 {map:3,extra:[['Donmuş Yarasa','🦇',51],['Buzpençe Örümceği','🕷️',53],['Kar Trolü','👹',57],['Kırağı Cadısı','🧙',61],['Buzul Muhafızı','🛡️',62,true],['Donmuş Dev Golem','🗿',64,true]],boss:15,bossStats:{hp:160000,atk:250,def:100,xp:8000,gold:6000}},
 {map:4,extra:[['Kül Kurdu','🐺',71],['Kor Yılanı','🐍',73],['Magma Böceği','🪲',77],['Ateş İblisi','👿',81],['Cehennem Muhafızı','⚔️',82,true],['Volkan Titanı','🗿',84,true]],boss:19,bossStats:{hp:270000,atk:365,def:150,xp:13000,gold:10000}},
 {map:5,extra:[['Lanetli İskelet','💀',91],['Mezar Örümceği','🕷️',92],['Gölge Şövalyesi','⚔️',93],['Kara Ruh','👻',94],['Ölüm Büyücüsü','🧙',96],['Ruh Yiyen','👹',97,true]],boss:23,bossStats:{hp:420000,atk:480,def:210,xp:20000,gold:18000}}
];
const lateOldHp={};
for(const {map,extra,boss,bossStats} of lateRegions){
 for(const [name,icon,level,elite=false] of extra){
  const id=mobs.length,idx=Math.max(0,levels.findLastIndex(l=>l<=level)),arm=Math.max(0,armorLevels.findLastIndex(l=>l<=level)),pt=level>=85?4:level>=60?3:2,st=Math.floor(idx/4);
  const drops=[{kind:'hp'+pt,chance:elite?.32:.24,qty:2},{kind:['stone','stone1','stone2','stone3','stone4'][st],chance:(elite?.25:.18)*[1,.65,.4,.22,.1][st],qty:1}];
  for(const [ci,c] of Object.keys(classes).entries()){
   const weapons=catalog.filter(x=>x.cls===c&&x.slot==='weapon'),armor=catalog.filter(x=>x.cls===c&&x.slot!=='weapon'&&x.tier===arm);
   drops.push({kind:'item',id:weapons[idx].id,chance:elite?.003:.0018},{kind:'item',id:armor[(id+ci)%5].id,chance:elite?.004:.0025});
  }
  mobs.push({id,map,name,icon,level,elite,boss:false,hp:Math.round((14+level*6+level*level*.35)*(elite?4:1)),atk:Math.round((3+level*1.7+level*level*.022)*(elite?1.3:1)),def:Math.round((level*.65+level*level*.009)*(elite?1.2:1)),xp:Math.round((8+level*3+level*level*.16)*(elite?3:1)),gold:Math.round((4+level*1.5+level*level*.045)*(elite?3:1)),drops});
  maps[map].ids.push(id);
 }
 if(map===5){const m=mobs[22];lateOldHp[m.id]=m.hp;Object.assign(m,{elite:true,hp:m.hp*4,atk:Math.round(m.atk*1.3),def:Math.round(m.def*1.2),xp:m.xp*3,gold:m.gold*3});}
 const b=mobs[boss];lateOldHp[b.id]=b.hp;Object.assign(b,bossStats);
 for(const drop of b.drops){if(drop.kind==='item')drop.chance=Math.min(.03,drop.chance*10);else if(drop.kind.startsWith('hp')){drop.qty=12;drop.chance=.38;}}
 maps[map].ids.sort((a,b)=>mobs[a].level-mobs[b].level);
 maps[map].ids.forEach((id,j)=>mobs[id].sprite=j);
 maps[map].monsters=maps[map].ids.map(id=>{const m=mobs[id];return [m.name,m.icon,m.level]});
}

// Accessory drops are additional independent rolls; keep all existing equipment odds unchanged.
for(const r of catalog.filter(isJewelry)){
 const eligible=mobs.filter(m=>!m.legacy&&m.level>=r.level&&(r.tier===4||m.level<armorLevels[r.tier+1])).sort((a,b)=>a.level-b.level);
 for(const m of eligible)m.drops.push({kind:'item',id:r.id,chance:m.boss?.003:m.elite?.0015:.0008});
}
// Explicit equipment loot sources (stable monster and catalogue IDs).
// Every item has one or two visible sources. Consumables retain the previous rates.
const equipmentLoot={
 0:["archer-0-head","mage-0-chest","warrior-0-feet","archer-0-chest","bow01","mage-0-legs","staff01","sword01","warrior-0-head"], // Orman Sıçanı
 24:["bow01","staff01","sword01","archer-0-legs","warrior-0-chest","jewel-ring-0"], // Yabani Tavşan
 25:["archer-0-arms","bow02","mage-0-feet","staff02","sword02"], // Yaban Domuzu
 1:["bow02","staff02","sword02","archer-0-legs","jewel-belt-0"], // Vahşi Kurt
 2:["archer-0-arms","bow03","staff03","sword03","warrior-0-legs"], // Goblin
 26:["archer-0-chest","mage-0-legs","warrior-0-head","jewel-belt-0","jewel-earring-0"], // Goblin Okçusu
 27:["bow03","staff03","sword03","mage-0-arms","jewel-earring-0"], // İskelet Asker
 28:["bow04","mage-0-feet","staff04","sword04","warrior-0-legs"], // Alfa Kurt
 29:["archer-0-feet","mage-0-head","warrior-0-arms","bow04","sword04"], // Goblin Şefi
 3:["archer-0-feet","mage-0-head","warrior-0-arms","staff04","jewel-necklace-0"], // Orman Trollü
 4:["bow05","staff05","sword05","mage-0-arms","jewel-necklace-0"], // Zehirli Örümcek
 30:["bow05","staff05","sword05","warrior-0-chest","jewel-ring-0"], // Dev Yarasa
 5:["bow06","staff06","sword06","warrior-1-head","jewel-earring-1"], // Haydut
 31:["bow06","staff06","sword06","jewel-belt-1","jewel-necklace-1"], // Lanetli Ağaç
 6:["archer-1-feet","mage-1-head","bow07","staff07","jewel-necklace-1"], // Gölge Kurt
 32:["archer-1-chest","mage-1-legs","warrior-1-head","staff07","jewel-ring-1"], // Ork Savaşçısı
 33:["archer-1-legs","mage-1-arms","warrior-1-chest","sword07","jewel-ring-1"], // Karanlık Şaman
 34:["archer-1-arms","mage-1-feet","warrior-1-legs","sword07"], // Örümcek Kraliçesi
 35:["archer-1-feet","warrior-1-arms","bow07","jewel-belt-1"], // Orman İblisi
 7:["archer-1-head","mage-1-chest","warrior-1-feet","bow08","sword08"], // Ork Muhafızı
 36:["archer-1-chest","bow08","mage-1-legs","staff08"], // Mağara Yarasa Sürüsü
 37:["archer-1-legs","mage-1-arms","warrior-1-chest","staff08"], // Çürümüş Madenci
 38:["archer-1-arms","mage-1-feet","warrior-1-legs","sword08"], // Zehirli Kaya Örümceği
 39:["mage-1-head","warrior-1-arms","bow09","staff09"], // Taşkabuk Böceği
 40:["archer-1-head","mage-1-chest","warrior-1-feet","sword09"], // Karanlık Tünel Kurdu
 41:["bow09","staff09","sword09","jewel-earring-1"], // Kristal Parazit
 42:["archer-2-chest","mage-2-legs","warrior-2-head","archer-2-legs","mage-2-arms","warrior-2-chest","jewel-ring-2"], // Kör Pençe
 43:["archer-2-arms","mage-2-feet","warrior-2-legs","bow10","staff10","sword10","jewel-ring-2"], // Lanetli Kazmacı
 44:["archer-2-feet","bow10","mage-2-head","staff10","sword10","jewel-belt-2"], // Göçük Golemi
 45:["bow11","bow12","staff11","staff12","sword11","sword12","archer-2-head","mage-2-chest","warrior-2-feet"], // Mağara Gölgesi
 12:["bow13","staff13","sword13","archer-2-feet","warrior-2-arms","jewel-earring-2"], // Buz Kurdu
 46:["archer-2-legs","mage-2-arms","warrior-2-chest","bow13","sword13","jewel-earring-2"], // Donmuş Yarasa
 47:["archer-2-arms","mage-2-feet","warrior-2-legs","staff13","jewel-belt-2","jewel-necklace-2"], // Buzpençe Örümceği
 13:["bow14","staff14","sword14","archer-2-head","mage-2-chest","warrior-2-feet"], // Don İskeleti
 48:["bow14","staff14","sword14","mage-2-head","warrior-2-arms","jewel-necklace-2"], // Kar Trolü
 14:["archer-3-feet","mage-3-head","warrior-3-arms","sword15"], // Buz Devi
 49:["archer-3-head","mage-3-chest","bow15","sword15"], // Kırağı Cadısı
 50:["archer-3-chest","mage-3-legs","bow15","jewel-belt-3"], // Buzul Muhafızı
 51:["archer-3-legs","warrior-3-chest","staff15","jewel-belt-3"], // Donmuş Dev Golem
 15:["archer-3-legs","warrior-3-chest","staff15","jewel-earring-3"], // Buz Ejderi
 16:["archer-3-head","warrior-3-feet","bow16","staff16"], // Lav Golemi
 52:["archer-3-arms","mage-3-feet","warrior-3-legs","sword16"], // Kül Kurdu
 53:["archer-3-feet","mage-3-head","warrior-3-arms","sword16"], // Kor Yılanı
 17:["archer-3-chest","warrior-3-head","bow16","jewel-earring-3"], // Kızıl Akrep
 54:["mage-3-chest","warrior-3-feet","staff16","jewel-necklace-3"], // Magma Böceği
 18:["mage-3-arms","bow17","staff17","sword17"], // Alev Şövalyesi
 55:["mage-3-legs","warrior-3-head","staff17","jewel-necklace-3"], // Ateş İblisi
 56:["mage-3-arms","bow17","sword17","jewel-ring-3"], // Cehennem Muhafızı
 57:["archer-3-arms","mage-3-feet","warrior-3-legs","jewel-ring-3"], // Volkan Titanı
 19:["archer-4-head","mage-4-chest","warrior-4-feet","sword18","jewel-belt-4"], // Kara Ejder
 20:["archer-4-chest","mage-4-legs","warrior-4-head","bow18","jewel-earring-4"], // Ruh Avcısı
 58:["archer-4-feet","mage-4-head","warrior-4-arms","bow18","jewel-earring-4"], // Lanetli İskelet
 59:["archer-4-head","mage-4-chest","warrior-4-feet","staff18","jewel-necklace-4"], // Mezar Örümceği
 60:["archer-4-chest","mage-4-legs","warrior-4-head","staff18","jewel-necklace-4"], // Gölge Şövalyesi
 61:["archer-4-legs","mage-4-arms","warrior-4-chest","sword18","jewel-ring-4"], // Kara Ruh
 21:["archer-4-legs","mage-4-arms","warrior-4-chest","bow19","sword19"], // Lanetli Kral
 62:["archer-4-arms","mage-4-feet","warrior-4-legs","bow19","sword19"], // Ölüm Büyücüsü
 63:["archer-4-feet","mage-4-head","warrior-4-arms","staff19","jewel-ring-4"], // Ruh Yiyen
 22:["archer-4-arms","mage-4-feet","warrior-4-legs","staff19"], // Kıyamet Bekçisi
 23:["bow20","staff20","sword20","jewel-belt-4"], // Kadim Hükümdar
};
const equipmentDropBasis={weapon:[25,20,16,12,10],armor:[35,28,22,18,14],jewelry:[12,10,8,6,4]};
for(const [id,ids] of Object.entries(equipmentLoot)){
 const m=mobs[Number(id)],mult=m.boss?8:m.elite?2:1;
 m.drops=m.drops.filter(d=>d.kind!=='item');
 for(const itemId of ids){
  const r=byId[itemId],type=isJewelry(r)?'jewelry':r.slot==='weapon'?'weapon':'armor';
  m.drops.push({kind:'item',id:itemId,chance:equipmentDropBasis[type][r.tier]*mult/10000});
 }
}
// Consumable scarcity: preserve sources and stack sizes, reduce only per-kill chances.
for(const m of mobs)for(const drop of m.drops){
 if(/^hp[1-4]?$/.test(drop.kind))drop.chance=Number((drop.chance*.10).toFixed(8));
 else if(/^stone[1-4]?$/.test(drop.kind))drop.chance=Number((drop.chance*.05).toFixed(8));
}
// Post-level-30 progression: modest monster reward increase, steeper character XP curve.
for(const m of mobs)if(m.level>30)m.xp=Math.round(m.xp*1.15);
// Increase combat stats gradually across regions. Keep rewards and level labels intact.
const preBalanceHp={};
const monsterBuffs=[[10,15],[12,18],[15,20],[18,25],[20,30],[25,35]];
for(const map of maps){
 for(const id of map.ids){
  const m=mobs[id],[stat,hp]=monsterBuffs[m.map];preBalanceHp[id]=m.hp;
  m.atk=Math.max(m.atk+1,Math.round(m.atk*(100+stat)/100));
  m.def=Math.max(m.def+1,Math.round(m.def*(100+stat)/100));
  m.hp=Math.max(m.hp+1,Math.round(m.hp*(100+hp)/100));
 }
 const elites=map.ids.map(id=>mobs[id]).filter(m=>m.elite),boss=map.ids.map(id=>mobs[id]).find(m=>m.boss);
 if(boss&&elites.length)for(const stat of ['atk','def'])boss[stat]=Math.max(boss[stat],Math.ceil(Math.max(...elites.map(m=>m[stat]))*1.05));
}
// Increase gold rewards gradually with region difficulty; existing elite/boss premiums remain.
const goldIncrease=[15,20,20,25,30,35];
for(const m of mobs)if(!m.legacy)m.gold=Math.max(m.gold+1,Math.round(m.gold*(100+goldIncrease[m.map])/100));
// Second gold increase: +25% on the existing region-adjusted rewards.
for(const m of mobs)if(!m.legacy)m.gold=Math.max(m.gold+1,Math.round(m.gold*125/100));
// Double the current gold reward exactly, after all prior rounding.
for(const m of mobs)if(!m.legacy)m.gold*=2;
// Higher-level enemies require stronger equipment; keep HP and rewards unchanged.
for(const m of mobs)if(!m.legacy&&m.level>30){
 const increase=m.level<50?25:m.level<70?40:m.level<90?60:80;
 m.atk=Math.round(m.atk*(100+increase)/100);
 m.def=Math.round(m.def*(100+increase)/100);
}
// Additional 20% attack and defense for all visible monsters above level 30.
for(const m of mobs)if(!m.legacy&&m.level>30){
 m.atk=Math.round(m.atk*120/100);
 m.def=Math.round(m.def*120/100);
}
// Further late-game balance: defense grows faster than attack.
for(const m of mobs)if(!m.legacy&&m.level>30){
 m.atk=Math.round(m.atk*115/100);
 m.def=Math.round(m.def*130/100);
}
// Strengthen all visible monsters through level 30, inclusive.
for(const m of mobs)if(!m.legacy&&m.level<=30){
 m.atk=Math.round(m.atk*150/100);
 m.def*=2;
}
const chances=[100,95,85,75,65,50,25,15,8,5],bonus=[0,5,10,15,22,30,40,55,70,90,120],session=7200000,extendedSession=18000000,step=2000;
// Apply each band to the level reached: 2–30, 31–50, 51–70, 71–90, 91–100.
const levelPower=l=>Math.max(0,Math.min(l,30)-1)*5+Math.max(0,Math.min(l,50)-30)*7+Math.max(0,Math.min(l,70)-50)*9+Math.max(0,Math.min(l,90)-70)*11+Math.max(0,Math.min(l,100)-90)*13;
const cls=s=>classes[s.cls],hpMax=s=>cls(s).hp+levelPower(s.level)+equippedRating(s,'hp')+(activeSupplyAt(s,wingKey,false)?wingHp:0)+petBonus(s).hp,xpNeed=l=>(Math.floor(Math.floor(28*l**1.65+1.15*l*l)*(l<=30?10000:(150+15*(l-31))**2)/10000))*(l>10?2:1);
// All equipment gets fixed cumulative points on each existing positive stat; rare, epic and legendary share the same increments.
const jewelryChances=Object.freeze([50,25,10]),jewelryBonus=Object.freeze([0,30,60,100]);
const maxUpgrade=i=>isJewelry(byId[i?.id])?3:10;
const commonUpgradeBonus=[0,2,4,6,8,12,16,22,28,38,48],advancedUpgradeBonus=[0,4,8,12,16,24,32,48,64,96,128],rareUpgradeBonus=[0,6,12,18,24,36,48,72,96,144,192];
const entry=(s,uid)=>s.items.find(x=>x.uid===uid),rating=(i,k)=>{const r=i&&byId[i.id],base=r?.[k]||0;if(!base)return 0;if(isJewelry(r)){const up=Math.max(0,Math.min(3,Math.floor(i.up)||0));return Math.round(base*(100+jewelryBonus[up])/100)}return r.tier===0?base+commonUpgradeBonus[i.up]:r.tier===1?base+advancedUpgradeBonus[i.up]:base+rareUpgradeBonus[i.up]};
const equippedRating=(s,k)=>[...new Set(Object.values(s.equip))].reduce((a,uid)=>a+rating(entry(s,uid),k),0);
const atk=s=>cls(s).atk+levelPower(s.level)+equippedRating(s,'atk')+petBonus(s).atk,def=s=>cls(s).def+levelPower(s.level)+equippedRating(s,'def')+petBonus(s).def;
const clampHp=s=>{s.hp=Math.min(s.hp,hpMax(s))};
const log=(s,t)=>{s.logs.unshift(t);s.logs=s.logs.slice(0,16)};
const scrollKeys=['stone','stone1','stone2','stone3','stone4'],scrollNames=['Sıradan','Gelişmiş','Nadir','Destansı','Efsanevi'],potionKeys=['hp','hp1','hp2','hp3','hp4'],potionSuffix=['Damlası','Özü','İksiri','Nektarı','Eliksiri'],potionAmount=[50,150,350,750,1500],potionPrices=[300,600,1500,3000,7000],potions=Object.fromEntries(potionKeys.map((k,j)=>[k,{name:'Yaşam '+potionSuffix[j],stat:'hp',amount:potionAmount[j],price:potionPrices[j],sprite:j}])),supplyNames={...Object.fromEntries(potionKeys.map(k=>[k,potions[k].name])),...Object.fromEntries(scrollKeys.map((k,j)=>[k,scrollNames[j]+' Geliştirme Parşömeni']))};
const ores=[
{key:'ore0',dropWeight:1600,name:'Kuvars Taşı',level:1,color:'#e0e5eb',gold:5,odds:[100,0,0,0,0]},
{key:'ore1',dropWeight:600,name:'Zümrüt Taşı',level:15,color:'#43a66b',gold:20,odds:[85,15,0,0,0]},
{key:'ore2',dropWeight:250,name:'Safir Taşı',level:30,color:'#4289d9',gold:50,odds:[50,45,5,0,0]},
{key:'ore3',dropWeight:110,name:'Ametist Taşı',level:50,color:'#a371df',gold:120,odds:[10,60,28,2,0]},
{key:'ore4',dropWeight:45,name:'Yakut Taşı',level:70,color:'#d64c50',gold:300,odds:[0,20,65,14,1]},
{key:'ore5',dropWeight:15,name:'Kadim Altın Taş',level:90,color:'#e3b94f',gold:750,odds:[0,0,65,30,5]}];
const oreKeys=ores.map(o=>o.key),merchantKeys=[...potionKeys,...scrollKeys],pickaxeKey='pickaxe',goldPickaxeKey='goldPickaxe',pickaxeKeys=[pickaxeKey,goldPickaxeKey],goldPickaxePrice=600,talismanKey='luckTalisman',talismanPrice=750,wisdomKey='wisdomTalisman',fortuneKey='fortuneTalisman',wingKey='lifeWings',wingPrice=300,wingHp=300,bagKey='spareBag',bagPrice=250,hourglassKey='ancientHourglass',hourglassPrice=750,blessingKey='blessingStone',blessingPrice=350,blessingPack=10,blessingMultiplier=1.25,premiumDuration=30*86400000,miningStep=60000,miningChance=.30;
Object.assign(supplyNames,{pickaxe:'Demir Kazma',goldPickaxe:'Altın Kazma',luckTalisman:'Talih Tılsımı',wisdomTalisman:'Bilgelik Tılsımı',fortuneTalisman:'Bereket Tılsımı',lifeWings:'Kanat',spareBag:'Yedek Çanta',ancientHourglass:'Kadim Kum Saati',blessingStone:'Kutsama Taşı'},Object.fromEntries(ores.map(o=>[o.key,o.name])));
// Treasure boxes: one designated source in each region, two per color.
const dungeonKey='dungeonKey',dungeonChest='dungeonChest',dungeonDuration=300000,dungeonMinLevel=40,dungeonKeyChance=.00005;
supplyNames[dungeonKey]='Gizemli Zindan Anahtarı';
const eventChest='eventChest';
const chests={
 [eventChest]:{name:'Kadim Etkinlik Sandığı',color:'#e7bf67',chance:0,ids:[],odds:[0,0,45,45,10]},
 [dungeonChest]:{name:'Gizemli Zindan Sandığı',color:'#a77adb',chance:0,ids:[],odds:[0,0,40,45,15]},
 chestRed:{name:'Kırmızı Kutu',color:'#c84b44',chance:.002,ids:[27,32],odds:[80,20,0,0,0]},
 chestGreen:{name:'Yeşil Kutu',color:'#4da967',chance:.0015,ids:[42,14],odds:[0,20,65,15,0]},
 chestBlue:{name:'Mavi Kutu',color:'#4e87d6',chance:.001,ids:[18,21],odds:[0,0,25,60,15]}
};
const chestKeys=Object.keys(chests);
for(const k of chestKeys){const c=chests[k];supplyNames[k]=c.name;for(const id of c.ids)mobs[id].drops.push({kind:k,qty:1,chance:c.chance});}
const dungeonMap=maps.length,dungeonBoss=mobs.length;
for(const m of mobs)if(!m.legacy&&m.level>30)m.drops.push({kind:dungeonKey,qty:1,chance:dungeonKeyChance});
maps.push({name:'Gizemli Zindan',icon:'🗝️',level:dungeonMinLevel,ids:[dungeonBoss],dungeon:true});
mobs.push({id:dungeonBoss,map:dungeonMap,name:'Kadim Zindan Muhafızı',icon:'🗿',level:40,hp:18000,atk:230,def:100,xp:4500,gold:5000,boss:true,dungeon:true,drops:[{kind:dungeonChest,qty:1,chance:1}]});
// Craft-only tier, appended after ordinary monster drop generation.
const mythicParts=[{"key":"mythicGuardian","name":"Kadim Muhafız Özü","source":"Kadim Zindan Muhafızı","mob":64,"chance":1,"qty":2,"color":"#55d7cf","symbol":"◈","need":10},{"key":"mythicFrost","name":"Buz Ejderi Pençesi","source":"Buz Ejderi","mob":15,"chance":0.1,"qty":1,"color":"#8bd5ff","symbol":"❄","need":10},{"key":"mythicFire","name":"Kara Ejderha Pulu","source":"Kara Ejder","mob":19,"chance":0.08,"qty":1,"color":"#ff9265","symbol":"◆","need":10},{"key":"mythicSovereign","name":"Hükümdarın Kristali","source":"Kadim Hükümdar","mob":23,"chance":0.05,"qty":1,"color":"#c690ff","symbol":"✧","need":10},{"key":"mythicSoul","name":"Kadim Ruh Parçası","source":"Karanlığın Efendisi","chance":1,"qty":2,"color":"#f4cf78","symbol":"✦","need":10}];
const mythicRecipes={sword01:'mythic-sword',bow01:'mythic-bow',staff01:'mythic-staff'},mythicChance=.10;
for(const [id,name,cls] of [['mythic-sword','Sonsuzluk Kılıcı','warrior'],['mythic-bow','Mitik Kıyamet Yayı','archer'],['mythic-staff','Ebediyet Asası','mage']]){
 const r={id,name,cls,slot:'weapon',level:1,atk:720,def:0,tier:5,sprite:19,icon:classes[cls].icon,craftOnly:true};catalog.push(r);byId[id]=r;
}
for(const p of mythicParts){supplyNames[p.key]=p.name;if(p.mob!==undefined)mobs[p.mob].drops.push({kind:p.key,chance:p.chance,qty:p.qty})}
const petTypes={
 wolf:{name:'Mini Kurt',egg:'eggWolf',eggName:'Kurt Yumurtası',icon:'🐺',color:'#849cce',boss:7,chance:.005,values:[[10,0,0],[30,0,0],[60,0,0],[90,0,0],[120,0,0]]},
 golem:{name:'Minik Golem',egg:'eggGolem',eggName:'Golem Yumurtası',icon:'🪨',color:'#6bbd8b',boss:45,chance:.008,values:[[0,10,0],[0,30,0],[0,60,0],[0,90,0],[0,120,0]]},
 phoenix:{name:'Mini Anka',egg:'eggPhoenix',eggName:'Anka Yumurtası',icon:'🐦',color:'#e7a75b',boss:19,chance:.01,values:[[0,0,30],[0,0,120],[0,0,240],[0,0,360],[0,0,480]]},
 dragon:{name:'Bebek Ejderha',egg:'eggDragon',eggName:'Ejderha Yumurtası',icon:'🐉',color:'#ac84d9',boss:23,chance:.008,values:[[5,5,20],[20,20,80],[40,40,160],[60,60,240],[80,80,320]]}
};
const eggKeys=Object.values(petTypes).map(p=>p.egg),petCycle=7200000,petCycles=6,petMaxLevel=40,petTick=60000,petXpPerTick=20;
for(const p of Object.values(petTypes)){supplyNames[p.egg]=p.eggName;mobs[p.boss].drops.push({kind:p.egg,qty:1,chance:p.chance});}
const petByEgg=k=>Object.keys(petTypes).find(t=>petTypes[t].egg===k);
const petXpNeed=l=>100*l;
const activePet=s=>(s.pets||[]).find(p=>p.uid===s.activePetUid)||null;
function petStats(p){if(!p||!petTypes[p.type])return {atk:0,def:0,hp:0};const levels=[1,10,20,30,40],v=petTypes[p.type].values,l=Math.max(1,Math.min(40,p.level));let j=levels.findIndex(x=>x>=l);if(j===0)return {atk:v[0][0],def:v[0][1],hp:v[0][2]};const f=(l-levels[j-1])/(levels[j]-levels[j-1]),a=v[j].map((x,i)=>Math.round(v[j-1][i]+(x-v[j-1][i])*f));return {atk:a[0],def:a[1],hp:a[2]}}
const petBonus=s=>petStats(s.petFarm?null:activePet(s));
function initPets(s){
 if(!Array.isArray(s.pets))s.pets=[];
 const seen=new Set();s.pets=s.pets.filter(p=>p&&Object.hasOwn(petTypes,p.type)&&typeof p.uid==='string'&&!seen.has(p.uid)&&seen.add(p.uid)).map(p=>({...p,level:Math.max(1,Math.min(petMaxLevel,Math.floor(Number(p.level)||1))),xp:Math.max(0,Math.floor(Number(p.xp)||0))}));
 for(const p of s.pets){p.xp=p.level===petMaxLevel?0:Math.min(p.xp,petXpNeed(p.level)-1)}
 if(!activePet(s))s.activePetUid=null;
 if(!Number.isSafeInteger(s.petSeq)||s.petSeq<0)s.petSeq=0;
 const i=s.incubation;if(!i||!eggKeys.includes(i.egg)||!Number.isInteger(i.cycles)||i.cycles<0||i.cycles>petCycles||!Number.isSafeInteger(i.end)||i.end<0)s.incubation=null;
 else if(i.cycles===petCycles)i.end=0;
 const f=s.petFarm;if(!f||!s.pets.some(p=>p.uid===f.uid&&p.level<petMaxLevel)||!Number.isSafeInteger(f.next)||!Number.isSafeInteger(f.end)||f.next>f.end+petTick||s.farm||s.mining)s.petFarm=null;
}
function startIncubation(s,k,now=Date.now()){now=Math.max(now,s.premiumClock||0);if(s.incubation||!eggKeys.includes(k)||supplyCount(s,k)<1)return false;changeSupply(s,k,-1);s.incubation={egg:k,cycles:0,end:now+petCycle};syncBagSlots(s);return true}
function continueIncubation(s,now=Date.now()){now=Math.max(now,s.premiumClock||0);const i=s.incubation;if(!i||i.end||i.cycles>=petCycles)return false;i.end=now+petCycle;return true}
function hatchPet(s){const i=s.incubation;if(!i||i.end||i.cycles!==petCycles)return null;let uid;do{uid='p'+(++s.petSeq)}while(s.pets.some(p=>p.uid===uid));const p={uid,type:petByEgg(i.egg),level:1,xp:0};s.pets.push(p);s.incubation=null;log(s,petTypes[p.type].name+' yumurtadan çıktı!');return p}
function selectPet(s,uid){if(s.farm||s.mining||s.petFarm||uid!==null&&!s.pets.some(p=>p.uid===uid))return false;s.activePetUid=uid;clampHp(s);return true}
function startPetFarm(s,uid,now=Date.now()){now=Math.max(now,s.premiumClock||0);const p=(s.pets||[]).find(p=>p.uid===uid);if(!p||p.level>=petMaxLevel||s.farm||s.mining||s.petFarm||s.eventBattle)return false;s.petFarm={uid,next:now+petTick,end:now+petCycle,gained:0};clampHp(s);return true}
function stopPetFarm(s,reason='Evcil hayvan eğitimi durduruldu.'){if(!s.petFarm)return false;s.petHistory={uid:s.petFarm.uid,gained:s.petFarm.gained,reason};s.petFarm=null;return true}
function advancePets(s,now){const i=s.incubation;if(i?.end&&now>=i.end){i.cycles=Math.min(petCycles,i.cycles+1);i.end=0;}
 const f=s.petFarm;if(!f)return;const p=(s.pets||[]).find(p=>p.uid===f.uid);if(!p||s.farm||s.mining){stopPetFarm(s);return}
 const end=Math.min(now,f.end);let n=0;while(f.next<=end&&p.level<petMaxLevel&&n++<120){f.next+=petTick;p.xp+=petXpPerTick;f.gained+=petXpPerTick;while(p.level<petMaxLevel&&p.xp>=petXpNeed(p.level)){p.xp-=petXpNeed(p.level);p.level++}if(p.level===petMaxLevel){p.xp=0;break}}
 if(p.level>=petMaxLevel||now>=f.end)stopPetFarm(s,p.level>=petMaxLevel?'Evcil hayvan 40. seviyeye ulaştı.':'2 saatlik evcil hayvan eğitimi tamamlandı.');}
const goldBarKey='goldBar',goldBarPrice=3000,goldBarValue=100000000;
supplyNames[goldBarKey]='Gold Bar';
const merchantBuyKeys=[...merchantKeys,pickaxeKey];
const bagLimit=40,vaultLimit=400,supplyKeys=[...mythicParts.map(p=>p.key),...merchantKeys,...pickaxeKeys,...oreKeys,...chestKeys,dungeonKey,...eggKeys,talismanKey,wisdomKey,fortuneKey,wingKey,bagKey,hourglassKey,blessingKey,goldBarKey];
const supplyCount=(s,k,stored=false)=>stored?(s.vaultSupplies?.[k]||0):scrollKeys.includes(k)?(s[k]||0):(s.pots[k]||0);
function changeSupply(s,k,n,stored=false){if(stored)s.vaultSupplies[k]=(s.vaultSupplies[k]||0)+n;else if(scrollKeys.includes(k))s[k]=(s[k]||0)+n;else s.pots[k]=(s.pots[k]||0)+n}
const bagItems=s=>s.items.filter(i=>!Object.values(s.equip).includes(i.uid));
const stackLimit=999;
const separateSupply=k=>premiumKeys.includes(k)||[bagKey,hourglassKey,blessingKey,goldBarKey].includes(k);
const activeSupplyAt=(s,k,stored=false)=>premiumKeys.includes(k)&&supplyCount(s,k,stored)>0&&(s.premiumExpiry?.[k]||0)>0&&s.premiumLocations?.[k]===(stored?'vault':'bag');
function supplyCopies(s,k,stored=false){const n=supplyCount(s,k,stored);if(n<=0)return [];if(!separateSupply(k))return Array.from({length:Math.ceil(n/stackLimit)},(_,j)=>j===0?'':String(j+1));const active=activeSupplyAt(s,k,stored);return [...(active&&(stored||k!==wingKey)?['a']:[]),...Array.from({length:n-(active?1:0)},(_,j)=>String(j+1))]}
const supplySlots=(s,stored=false)=>supplyKeys.reduce((n,k)=>n+(separateSupply(k)?supplyCount(s,k,stored)-Number(!stored&&k===wingKey&&activeSupplyAt(s,k,false)):Math.ceil(supplyCount(s,k,stored)/stackLimit)),0);
const bagUsed=s=>bagItems(s).length+supplySlots(s);
const supplySlotKey=(k,copy='')=>'s:'+k+(copy?':'+copy:'');
function supplyStackCount(s,k,stored=false,copy='',reserved=0){
 const n=Math.max(0,supplyCount(s,k,stored)-reserved);
 if(separateSupply(k)){const copies=supplyCopies(s,k,stored);return copies.indexOf(copy)>=0&&copies.indexOf(copy)<copies.length-reserved?1:0}
 const index=copy===''?0:Number(copy)-1;if(!Number.isSafeInteger(index)||index<0||copy==='1')return 0;
 return Math.max(0,Math.min(stackLimit,n-index*stackLimit))
}
function supplyNewSlots(s,k,stored=false,n=1){const before=supplyCount(s,k,stored);return separateSupply(k)?n:Math.ceil((before+n)/stackLimit)-Math.ceil(before/stackLimit)}
function stackTailOpen(s,k){const n=supplyCount(s,k);return separateSupply(k)||!n||n%stackLimit===0||bagSlotOpen(s,supplySlotKey(k,supplyCopies(s,k).at(-1)))}

const bagTick=new WeakMap();
const combatVisuals=new WeakMap();
function combatFx(s){return combatVisuals.get(s)||{seq:0,events:[]}}
function emitCombatFx(s,event){let v=combatVisuals.get(s);if(!v){v={seq:0,events:[]};combatVisuals.set(s,v)}v.events.push({...event,seq:++v.seq,time:bagTick.get(s)||Date.now(),mob:s.farm?.id??null});if(v.events.length>24)v.events.shift();}
const bagRemaining=(s,now=bagTick.get(s)??Date.now())=>Math.max(0,(s.bagExpiry||0)-Math.max(now,s.premiumClock||0));
const bagCapacity=s=>bagLimit+(bagRemaining(s)>0?40:0);
const bagDisplayLimit=s=>s.bagExpiry>0||s.bagSlots?.length>40||bagUsed(s)>40?Math.max(80,Math.ceil(bagUsed(s)/40)*40):40;
function syncBagSlots(s){
 const keys=[...supplyKeys.flatMap(k=>supplyCopies(s,k).map(c=>supplySlotKey(k,c))),...bagItems(s).map(i=>'i:'+i.uid)],valid=new Set(keys),seen=new Set(),old=Array.isArray(s.bagSlots)?s.bagSlots:[];
 const slots=Array.from({length:bagDisplayLimit(s)},(_,j)=>{let k=old[j];if(k?.startsWith('s:')&&k.split(':').length===2&&separateSupply(k.slice(2)))k=keys.find(x=>x.startsWith(k+':'));if(!valid.has(k)||seen.has(k))return null;seen.add(k);return k});
 for(const k of keys)if(!seen.has(k)){const j=slots.indexOf(null);if(j<0)throw Error('Envanter yuvası bulunamadı.');slots[j]=k;seen.add(k)}
 s.bagSlots=slots;return slots;
}
function compactBag(s){const slots=syncBagSlots(s),used=slots.filter(Boolean);s.bagSlots=[...used,...Array(slots.length-used.length).fill(null)];return s.bagSlots}
const bagFree=s=>syncBagSlots(s).slice(0,bagCapacity(s)).filter(k=>!k).length;
const bagSlotOpen=(s,key)=>{const j=syncBagSlots(s).indexOf(key);return j>=0&&j<bagCapacity(s)};
function buyBag(s,n=1){return buyPremiumStock(s,bagKey,bagPrice,n)}
function activateBag(s,now=Date.now()){now=Math.max(now,s.premiumClock||0);if(supplyCount(s,bagKey)<1||bagRemaining(s,now)>0)return false;changeSupply(s,bagKey,-1);s.bagExpiry=now+premiumDuration;s.premiumClock=now;syncBagSlots(s);return true}
const hourglassRemaining=(s,now=Date.now())=>Math.max(0,(s.hourglassExpiry||0)-Math.max(now,s.premiumClock||0));
const farmDuration=(s,now=Date.now())=>hourglassRemaining(s,now)>0?extendedSession:session;
function buyHourglass(s,n=1){return buyPremiumStock(s,hourglassKey,hourglassPrice,n)}
function activateHourglass(s,now=Date.now()){now=Math.max(now,s.premiumClock||0);if(supplyCount(s,hourglassKey)<1||hourglassRemaining(s,now)>0)return false;changeSupply(s,hourglassKey,-1);s.hourglassExpiry=now+premiumDuration;s.premiumClock=now;syncBagSlots(s);return true}
const adminVault=s=>(s.accountName??s.name)==='admin'&&s.localVaultRole==='admin-v1';
const vaultCapacity=s=>adminVault(s)?4000:vaultLimit;
// Only the already activated local admin vault may use catalog completion.
const adminVaultCatalogStamp=()=>['v2',...catalog.map(r=>r.id),...supplyKeys].join('|');
function fillAdminVault(s){
 const have=new Set(s.vault.map(i=>i.id)),used=new Set([...s.items,...s.vault].map(i=>i.uid));
 const equipment=catalog.filter(r=>!have.has(r.id)),stock=supplyKeys.filter(k=>!supplyCount(s,k,true));
 const count=equipment.length+stock.length;
 if(count&&vaultUsed(s)+count>4000)return null;
 for(const r of equipment){
  let uid;do{uid='i'+(++s.seq)}while(used.has(uid));
  used.add(uid);s.vault.push({uid,id:r.id,up:0});
 }
 for(const k of stock)changeSupply(s,k,1,true);
 s.adminVaultCatalogStamp=adminVaultCatalogStamp();
 return count;
}
function grantAdminVault(s){
 if((s.accountName??s.name)!=='admin'||adminVault(s))return false;
 if(fillAdminVault(s)===null)return false;
 s.localVaultRole='admin-v1';
 return true;
}
// One-time stock for the existing activated local admin's crafting tests.
function completeAdminVault(s,force=false){
 if(!adminVault(s))return null;
 const refresh=force||s.adminVaultCatalogStamp!==adminVaultCatalogStamp();
 const grant=!s.adminMythicTestStockV1;
 if(!refresh&&!grant)return 0;
 const existing=new Set(s.vault.map(i=>i.id));
 const swordCount=s.vault.filter(i=>i.id==='sword01'&&i.up===0).length;
 const extraSwords=grant?Math.max(0,10-swordCount):0;
 const regularEquipment=refresh?catalog.filter(r=>!existing.has(r.id)):[],regularStock=refresh?supplyKeys.filter(k=>!supplyCount(s,k,true)):[];
 const missingSword=regularEquipment.some(r=>r.id==='sword01')?1:0;
 const moreSwords=Math.max(0,extraSwords-missingSword);
 const extraStacks=grant?mythicParts.filter(p=>!supplyCount(s,p.key,true)&&!regularStock.includes(p.key)).length:0;
 const needed=regularEquipment.length+regularStock.length+moreSwords+extraStacks;
 if(needed&&vaultUsed(s)+needed>vaultCapacity(s))return null;
 let count=refresh?fillAdminVault(s):0;
 if(count===null)return null;
 if(grant){
  for(const p of mythicParts){const missing=Math.max(0,400-supplyCount(s,p.key,true));if(missing)changeSupply(s,p.key,missing,true)}
  const used=new Set([...s.items,...s.vault].map(i=>i.uid));
  for(let j=0;j<moreSwords;j++){let uid;do{uid='i'+(++s.seq)}while(used.has(uid));used.add(uid);s.vault.push({uid,id:'sword01',up:0})}
  s.adminMythicTestStockV1=true;
  count+=moreSwords+extraStacks;
 }
 return count;
}
const vaultUsed=s=>(s.vault||[]).length+supplySlots(s,true);
// One-time conversion by deleting retired potion stocks after refund; old records remain compatible.
function removeRetiredCombatData(s){
 let refund=0;for(const [j,k] of ['mp','mp1','mp2','mp3','mp4'].entries()){for(const stock of [s.pots,s.vaultSupplies]){const n=stock[k];if(Number.isSafeInteger(n)&&n>0)refund+=n*[4,12,28,60,120][j];delete stock[k]}}
 if(refund>0)s.gold+=refund;
 delete s.mp;delete s.autoMp;delete s.autoMpPotion;delete s.selectedSkill;
 for(const stats of [s.farm?.stats,s.history])if(stats)delete stats.mp;
 if(Array.isArray(s.logs))s.logs=s.logs.filter(l=>! /^(Güçlü Darbe|Çifte Vuruş|Yıkıcı Darbe|Keskin Ok|Çoklu Atış|Delici Ok|Ateş Topu|Buz Patlaması|Meteor):/.test(l));
}
function migrate(s,now=Date.now()){for(const i of [...(Array.isArray(s.items)?s.items:[]),...(Array.isArray(s.vault)?s.vault:[])])if(isJewelry(byId[i.id])&&i.up>3)i.up=3;const fr=s.forgeReveal;if(fr&&isJewelry(byId[fr.id])){fr.up=Math.min(3,fr.up);fr.before=Math.min(fr.ok?2:3,fr.before)}if(Array.isArray(s.logs))s.logs=s.logs.map(t=>typeof t==='string'?t.replaceAll('Tanrıkıran','Demirkıran').replaceAll('Tanrı Gözü','Kadim Kristal'):t);initEvents(s);initPets(s);if(!Number.isSafeInteger(s.pendingDungeonChests)||s.pendingDungeonChests<0)s.pendingDungeonChests=0;const hadLateRoster=!!s.farm?.lateRosterV1;if(s.farm&&lateOldHp[s.farm.id]&&!s.farm.lateRosterV1){s.farm.ehp=Math.max(1,Math.min(preBalanceHp[s.farm.id],Math.round(s.farm.ehp/lateOldHp[s.farm.id]*preBalanceHp[s.farm.id])));s.farm.lateRosterV1=true;}if(!s.mining||!(s.mining.key==='mine'||oreKeys.includes(s.mining.key))||!Number.isFinite(s.mining.next)||!Number.isFinite(s.mining.end)||s.farm)s.mining=null;if(s.mining&&s.mining.key!=='mine'){s.mining.key='mine';}if(s.farm?.id===7&&!s.farm.forestBossV1){if(!hadLateRoster)s.farm.ehp=Math.max(1,Math.min(preBalanceHp[7],Math.round(s.farm.ehp/383*preBalanceHp[7])));s.farm.forestBossV1=true;}if(s.farm?.id===3&&!s.farm.plainsBossV1){s.farm.ehp=Math.max(1,Math.min(preBalanceHp[3],Math.round(s.farm.ehp/109*preBalanceHp[3])));s.farm.plainsBossV1=true;}if(s.farm&&preBalanceHp[s.farm.id]&&!s.farm.monsterBalanceV1){const m=mobs[s.farm.id];s.farm.ehp=Math.max(1,Math.min(m.hp,Math.round(s.farm.ehp/preBalanceHp[m.id]*m.hp)));s.farm.monsterBalanceV1=true;}if(!s.pots||typeof s.pots!=='object')s.pots={};if(!Number.isSafeInteger(s.pots[goldBarKey])||s.pots[goldBarKey]<0)s.pots[goldBarKey]=0;for(const k of [...[...potionKeys,...pickaxeKeys,...oreKeys,...chestKeys,dungeonKey,...eggKeys,talismanKey,wisdomKey,fortuneKey,wingKey,bagKey,hourglassKey,blessingKey],...mythicParts.map(p=>p.key)])if(!Number.isSafeInteger(s.pots[k])||s.pots[k]<0)s.pots[k]=0;if(s.pickaxeEquipped!==true){s.pickaxeEquipped=false;if(s.mining&&supplyCount(s,pickaxeKey)===1){changeSupply(s,pickaxeKey,-1);delete s.equip.weapon;s.pickaxeEquipped=true;}}s.pickaxeType=s.pickaxeEquipped&&pickaxeKeys.includes(s.pickaxeType)?s.pickaxeType:s.pickaxeEquipped?pickaxeKey:null;if(!Number.isSafeInteger(s.diamonds)||s.diamonds<0)s.diamonds=0;if(s.mining&&!s.pickaxeEquipped)s.mining=null;if(s.pickaxeEquipped&&s.farm)stop(s,'Kazma ile savaş yapılamaz.');if(s.autoHpPotion!==null&&potions[s.autoHpPotion]?.stat!=='hp')s.autoHpPotion='hp';if(!Array.isArray(s.vault))s.vault=[];if(!s.vaultSupplies)s.vaultSupplies={hp:0,stone:0};removeRetiredCombatData(s);for(const k of supplyKeys)if(!Number.isFinite(s.vaultSupplies[k]))s.vaultSupplies[k]=0;for(const k of scrollKeys)if(!Number.isFinite(s[k]))s[k]=0;initPremium(s,now);if(!Number.isSafeInteger(s.bagExpiry)||s.bagExpiry<0)s.bagExpiry=0;if(!Number.isSafeInteger(s.hourglassExpiry)||s.hourglassExpiry<0)s.hourglassExpiry=0;syncBagSlots(s);clampHp(s);return s}
function canAddSupply(s,k,stored=false,n=1){if(!supplyKeys.includes(k)||!Number.isSafeInteger(n)||n<=0||!Number.isSafeInteger(supplyCount(s,k,stored)+n))return false;const needed=supplyNewSlots(s,k,stored,n),free=Math.max(0,stored?vaultCapacity(s)-vaultUsed(s):bagFree(s));return needed<=free&&(stored||stackTailOpen(s,k))}
function addSupply(s,k,n){if(!canAddSupply(s,k,false,n))return false;changeSupply(s,k,n);return true}
function transferItem(s,uid,toVault){if(toVault){const i=entry(s,uid);if(!i||Object.values(s.equip).includes(uid)||vaultUsed(s)>=vaultCapacity(s))return false;s.items=s.items.filter(x=>x.uid!==uid);s.vault.push(i)}else{const i=s.vault.find(x=>x.uid===uid);if(!i||bagFree(s)<=0)return false;s.vault=s.vault.filter(x=>x.uid!==uid);s.items.push(i)}return true}
function transferSupply(s,k,n,toVault,copy=null){if(!supplyKeys.includes(k)||!Number.isSafeInteger(n)||n<=0||supplyCount(s,k,!toVault)<n||!Number.isSafeInteger(supplyCount(s,k,toVault)+n)||!canAddSupply(s,k,toVault,n))return false;
 const from=toVault?'bag':'vault',to=toVault?'vault':'bag';
 if(toVault&&activeSupplyAt(s,k,false)&&(copy==='a'||copy===null&&n>supplyCount(s,k)-1))return false;
 if(copy!==null&&(!supplyCopies(s,k,!toVault).includes(copy)||n>supplyStackCount(s,k,!toVault,copy)))return false;
 if(separateSupply(k)&&toVault&&copy!==null&&copy!=='a')removeSpareSlot(s,k,copy);
 if(premiumKeys.includes(k)&&premiumLocation(s,k)===from&&(copy==='a'||copy===null&&n===supplyCount(s,k,!toVault)))s.premiumLocations[k]=to;
 changeSupply(s,k,-n,!toVault);changeSupply(s,k,n,toVault);syncBagSlots(s);return true
}
function removeSpareSlot(s,k,copy){const slots=syncBagSlots(s),last=supplyCopies(s,k).filter(c=>c!=='a').at(-1),a=slots.indexOf(supplySlotKey(k,copy)),b=slots.indexOf(supplySlotKey(k,last));if(a>=0){slots[a]=null;if(b>=0&&b!==a)slots[b]=supplySlotKey(k,copy)}}
function unequip(s,slot){if(slot==='weapon'&&s.pickaxeEquipped)return unequipPickaxe(s);if(!s.equip[slot]||bagFree(s)<=0)return false;delete s.equip[slot];clampHp(s);return true}
function add(s,id){if(!byId[id]||bagFree(s)<=0)return;const it={uid:'i'+(++s.seq),id,up:0};s.items.push(it);return it}
function create(name,c,now=Date.now()){if(!classes[c])throw Error('Geçersiz sınıf');let s={name:String(name).trim().slice(0,24)||'Maceracı',cls:c,level:1,xp:0,gold:100,diamonds:0,bagExpiry:0,hourglassExpiry:0,premiumExpiry:{},premiumClock:0,hp:classes[c].hp,pots:Object.fromEntries([...potionKeys,...pickaxeKeys,...chestKeys,dungeonKey,...eggKeys,talismanKey,wisdomKey,fortuneKey,wingKey,bagKey,hourglassKey,blessingKey,...mythicParts.map(p=>p.key),goldBarKey].map(k=>[k,k==='hp'?20:0])),stone:0,stone1:0,stone2:0,stone3:0,stone4:0,seq:0,items:[],equip:{},vault:[],vaultSupplies:{hp:0,stone:0,stone1:0,stone2:0,stone3:0,stone4:0},kills:0,pendingDungeonChests:0,pets:[],petSeq:0,activePetUid:null,incubation:null,petFarm:null,petHistory:null,logs:[],farm:null,autoHp:40,autoHpPotion:'hp',history:null,mining:null,miningHistory:null,pickaxeEquipped:false,pickaxeType:null};add(s,catalog.find(r=>r.cls===c&&r.slot==='weapon').id);return s}
function equip(s,uid,target){
 const it=entry(s,uid),r=it&&byId[it.id];if(!canWear(s,r))return false;
 const allowed=equipPositions(r),current=Object.keys(s.equip).find(k=>s.equip[k]===uid);
 const slot=target||current||allowed.find(k=>!s.equip[k])||allowed[0];
 if(!allowed.includes(slot))return false;
 if(current===slot)return true;
 const freed=!current&&bagSlotOpen(s,'i:'+uid)?1:0,axe=r.slot==='weapon'&&s.pickaxeEquipped?equippedPickaxe(s):null;
 const needed=(s.equip[slot]?1:0)+(axe?supplyNewSlots(s,axe):0);
 if(needed>bagFree(s)+freed||axe&&s.mining||axe&&!stackTailOpen(s,axe))return false;
 if(axe){s.pickaxeEquipped=false;s.pickaxeType=null;changeSupply(s,axe,1);if(axe===goldPickaxeKey)s.premiumLocations[axe]='bag';}
 if(current)delete s.equip[current];s.equip[slot]=uid;clampHp(s);return true
}
function gainXp(s,n){if(s.level>=100)return;s.xp+=n;while(s.level<100&&s.xp>=xpNeed(s.level)){s.xp-=xpNeed(s.level);s.level++;s.hp=hpMax(s);log(s,'Seviye '+s.level+'!')}if(s.level===100)s.xp=0}
function stop(s,reason){if(!s.farm)return;s.history={...s.farm.stats,reason,...(s.farm.id===dungeonBoss?{dungeon:true}:{})};s.farm=null;log(s,reason)}
function dungeonEntryError(s){if(s.level<dungeonMinLevel)return 'Giriş için en az 40 seviye gerekli.';if(s.farm||s.mining||s.petFarm)return 'Önce aktif farmı veya evcil hayvan eğitimini durdur.';if(s.pickaxeEquipped)return 'Önce savaş silahını kuşan.';if(s.hp<=0)return 'Önce canını yenile.';if(supplyCount(s,dungeonKey)<1)return 'Envanterinde Gizemli Zindan Anahtarı yok.';return ''}
function claimDungeonChest(s){if(!(s.pendingDungeonChests>0)||!addSupply(s,dungeonChest,1))return false;s.pendingDungeonChests--;syncBagSlots(s);log(s,'Ganimet: '+supplyNames[dungeonChest]);return true}
function start(s,id,now=Date.now()){let m=mobs[id];if(!m||m.legacy||s.farm||s.mining||s.petFarm||s.eventBattle||s.pickaxeEquipped||s.hp<=0)return false;const dungeon=id===dungeonBoss;if(dungeon&&dungeonEntryError(s))return false;now=dungeon?Math.max(now,s.premiumClock||0):now;const duration=dungeon?dungeonDuration:farmDuration(s,now);if(dungeon){changeSupply(s,dungeonKey,-1);syncBagSlots(s);}s.farm={id,duration,monsterBalanceV1:true,lateRosterV1:true,forestBossV1:id===7,plainsBossV1:id===3,next:now+step,end:now+duration,ehp:m.hp,round:0,stats:{kills:0,gold:0,xp:0,items:0,stones:0,hp:0,missed:0}};log(s,m.name+' avı başladı.');return true}
function potion(s,k){const p=potions[k];if(!p||supplyCount(s,k)<=0)return false;const max=hpMax(s);if(s.hp>=max)return false;const before=s.hp;changeSupply(s,k,-1);s.hp=Math.min(max,s.hp+p.amount);if(s.farm)s.farm.stats.hp++;emitCombatFx(s,{kind:'heal',amount:s.hp-before});return true}
// Retain the original subtraction when it is larger; armor also reduces residual damage with diminishing returns.
const monsterDamage=(attack,defense)=>{const a=Math.max(0,attack),d=Math.max(0,defense);return Math.max(1,a-d,a>0?Math.round(a*a/(a+8*d)):0)};
function turn(s,rng=Math.random,now=Date.now()){let f=s.farm,m=mobs[f.id];f.round++;if(s.hp<=hpMax(s)*s.autoHp/100)potion(s,s.autoHpPotion);let crit=rng()<.08;let damage=Math.max(1,Math.round(atk(s)*(crit?1.6:1)-m.def));f.ehp-=damage;emitCombatFx(s,{kind:'hit',amount:damage,crit,killed:f.ehp<=0});log(s,'Normal saldırı: '+damage+' hasar'+(crit?' · KRİTİK':''));
if(f.ehp<=0){const reward=monsterRewards(s,m,now);s.kills++;f.stats.kills++;f.stats.gold+=reward.gold;f.stats.xp+=reward.xp;s.gold+=reward.gold;gainXp(s,reward.xp);if(m.dungeon){if(addSupply(s,dungeonChest,1)){log(s,'Ganimet: '+supplyNames[dungeonChest]);}else{s.pendingDungeonChests=(s.pendingDungeonChests||0)+1;log(s,'Gizemli Zindan Sandığı ödül olarak bekliyor. Dünya menüsünden alabilirsin.')}f.stats.items++;const p=mythicParts[0];if(addSupply(s,p.key,p.qty)){f.stats.items+=p.qty;log(s,'Ganimet: '+p.name+' ×'+p.qty)}else{queueEventReward(s,{kind:'supply',key:p.key,qty:p.qty});log(s,p.name+' etkinlik ödüllerinde bekliyor.')}stop(s,'Gizemli Zindan tamamlandı! Boss yenildi; 1 sandık kazanıldı.');return}for(const d of m.drops){if(rng()>=dropChance(s,d,now))continue;if(d.kind==='item'){if(add(s,d.id)){f.stats.items++;emitCombatFx(s,{kind:'loot',id:d.id,tier:byId[d.id].tier});log(s,'Ganimet: '+byId[d.id].name)}else{f.stats.missed=(f.stats.missed||0)+1;log(s,'Envanter dolu: '+byId[d.id].name+' alınamadı.')}}else if(addSupply(s,d.kind,d.qty)){if(scrollKeys.includes(d.kind)){f.stats.stones+=d.qty;log(s,'Ganimet: '+supplyNames[d.kind])}else if(chestKeys.includes(d.kind)||d.kind===dungeonKey||eggKeys.includes(d.kind)||mythicParts.some(p=>p.key===d.kind)){f.stats.items+=d.qty;log(s,'Ganimet: '+supplyNames[d.kind])}}else{f.stats.missed=(f.stats.missed||0)+1;log(s,'Envanter dolu: tüketilebilir alınamadı.');}}f.ehp=m.hp;return}
let hit=monsterDamage(m.atk,def(s));s.hp=Math.max(0,s.hp-hit);log(s,m.name+': −'+hit+' HP');if(s.hp===0)stop(s,m.dungeon?'Zindanda yenildin. Anahtar harcandı.':'Canın tükendi. Farm durdu.');else if(s.hp<=hpMax(s)*s.autoHp/100)potion(s,s.autoHpPotion);}
const equippedPickaxe=s=>s.pickaxeEquipped?(s.pickaxeType===goldPickaxeKey?goldPickaxeKey:pickaxeKey):null;
const ownsPickaxe=(s,k)=>equippedPickaxe(s)===k||supplyCount(s,k)>0||supplyCount(s,k,true)>0;
const oreWeight=(o,k)=>o.dropWeight*(k===goldPickaxeKey&&oreKeys.indexOf(o.key)>=3?3:1);
const talismanKeys=[talismanKey,wisdomKey,fortuneKey],premiumKeys=[goldPickaxeKey,...talismanKeys,wingKey];
const ownsPremium=(s,k)=>k===goldPickaxeKey?ownsPickaxe(s,k):(talismanKeys.includes(k)||k===wingKey)&&(supplyCount(s,k)>0||supplyCount(s,k,true)>0);
function initPremium(s,now){
 if(!s.premiumExpiry||typeof s.premiumExpiry!=='object')s.premiumExpiry={};
 if(!s.premiumLocations||typeof s.premiumLocations!=='object')s.premiumLocations={};
 if(!Number.isSafeInteger(s.premiumClock)||s.premiumClock<0)s.premiumClock=0;
 for(const k of premiumKeys){
  if(!ownsPremium(s,k)){delete s.premiumExpiry[k];delete s.premiumLocations[k];continue}
  if(!Number.isFinite(s.premiumExpiry[k])||s.premiumExpiry[k]<0)s.premiumExpiry[k]=k===goldPickaxeKey&&equippedPickaxe(s)===k?Math.max(now,s.premiumClock)+premiumDuration:0;
  if(s.premiumExpiry[k]===0){delete s.premiumLocations[k];continue}
  const loc=s.premiumLocations[k];
  if(k===goldPickaxeKey&&equippedPickaxe(s)===k)s.premiumLocations[k]='equipped';
  else if(loc==='bag'&&supplyCount(s,k)>0||loc==='vault'&&supplyCount(s,k,true)>0)continue;
  else s.premiumLocations[k]=supplyCount(s,k)>0?'bag':'vault';
 }
}
const premiumLocation=(s,k)=>s.premiumLocations?.[k]||null;
const remainingPremium=(s,k,now=Date.now())=>Math.max(0,(s.premiumExpiry?.[k]||0)-Math.max(now,s.premiumClock||0));
const premiumActive=(s,k,now=Date.now())=>ownsPremium(s,k)&&remainingPremium(s,k,now)>0;
const premiumInBag=(s,k,now=Date.now())=>premiumActive(s,k,now)&&premiumLocation(s,k)==='bag'&&supplyCount(s,k)>0;
function activatePremium(s,k,now=Date.now(),copy=null){if(!premiumKeys.includes(k))return false;now=Math.max(now,s.premiumClock||0);initPremium(s,now);expirePremium(s,now);if(supplyCount(s,k)<1||premiumActive(s,k,now))return false;
 const copies=supplyCopies(s,k),chosen=copy??copies[0];if(chosen==='a'||!copies.includes(chosen))return false;const slots=syncBagSlots(s),j=slots.indexOf(supplySlotKey(k,chosen)),last=slots.indexOf(supplySlotKey(k,copies.at(-1)));if(j>=0){if(last>=0&&last!==j)slots[last]=supplySlotKey(k,chosen);slots[j]=supplySlotKey(k,'a')}
 s.premiumExpiry[k]=now+premiumDuration;s.premiumLocations[k]='bag';s.premiumClock=now;if(k===wingKey&&s.hp>0)s.hp=Math.min(hpMax(s),s.hp+wingHp);syncBagSlots(s);return true}
const monsterRewards=(s,m,now=Date.now())=>({gold:m.gold*(premiumInBag(s,fortuneKey,now)?2:1),xp:m.xp*(premiumInBag(s,wisdomKey,now)?2:1)});
const dropChance=(s,d,now=Date.now())=>Math.min(1,d.chance*(premiumLocation(s,talismanKey)==='bag'&&supplyCount(s,talismanKey)>0&&now<(s.premiumExpiry?.[talismanKey]||0)?2:1));
function expirePremium(s,now){let changed=false;for(const k of premiumKeys){if(!ownsPremium(s,k)||!(s.premiumExpiry?.[k]>0)||now<s.premiumExpiry[k])continue;const loc=premiumLocation(s,k);if(k===goldPickaxeKey&&equippedPickaxe(s)===k){if(s.mining)stopMining(s,'Altın Kazmanın süresi doldu.');s.pickaxeEquipped=false;s.pickaxeType=null;}else if(loc==='vault'&&supplyCount(s,k,true)>0)changeSupply(s,k,-1,true);else if(supplyCount(s,k)>0)changeSupply(s,k,-1);else if(supplyCount(s,k,true)>0)changeSupply(s,k,-1,true);s.premiumExpiry[k]=0;delete s.premiumLocations[k];if(k===wingKey)clampHp(s);log(s,supplyNames[k]+' süresi doldu.');changed=true;}return changed}
function buyPremiumStock(s,k,price,n=1){const total=price*n;if(!Number.isSafeInteger(n)||n<=0||!Number.isSafeInteger(total)||!Number.isSafeInteger(s.diamonds)||s.diamonds<total||!Number.isSafeInteger(supplyCount(s,k)+n)||!addSupply(s,k,n))return false;s.diamonds-=total;return true}
const premiumPrice=k=>k===goldPickaxeKey?goldPickaxePrice:k===wingKey?wingPrice:k===fortuneKey?500:talismanKeys.includes(k)?talismanPrice:k===bagKey?bagPrice:k===hourglassKey?hourglassPrice:k===blessingKey?blessingPrice:0;
const vipBundlePrice=3000,vipBundleContents=Object.freeze([...premiumKeys.map(k=>Object.freeze([k,1])),Object.freeze([bagKey,1]),Object.freeze([hourglassKey,1]),Object.freeze([blessingKey,blessingPack])]);
const vipBundleRetail=vipBundleContents.reduce((sum,[k])=>sum+premiumPrice(k),0);
function vipBundleError(s){
 if(!Number.isSafeInteger(s.diamonds)||s.diamonds<vipBundlePrice)return 'Yeterli elmasın yok.';
 const free=bagFree(s);let needed=0;
 for(const [k,n] of vipBundleContents){
  if(!Number.isSafeInteger(supplyCount(s,k)+n)||!canAddSupply(s,k,false,n))return 'Envanterinde yeterli boş yuva yok.';
  needed+=supplyNewSlots(s,k,false,n);
 }
 return needed>free?'Envanterinde yeterli boş yuva yok.':'';
}
function buyVipBundle(s){
 if(vipBundleError(s))return false;
 for(const [k,n] of vipBundleContents)changeSupply(s,k,n);
 s.diamonds-=vipBundlePrice;syncBagSlots(s);return true;
}
function buyPremium(s,k,now=Date.now(),n=1){if(!premiumKeys.includes(k))return false;now=Math.max(now,s.premiumClock||0);initPremium(s,now);expirePremium(s,now);const price=premiumPrice(k);if(!buyPremiumStock(s,k,price,n))return false;if(!Number.isFinite(s.premiumExpiry[k]))s.premiumExpiry[k]=0;s.premiumClock=now;return true}
function buyGoldPickaxe(s,now=Date.now(),n=1){return buyPremium(s,goldPickaxeKey,now,n)}
function buyTalisman(s,now=Date.now(),n=1){return buyPremium(s,talismanKey,now,n)}
function equipPickaxe(s,k=pickaxeKey){if(!pickaxeKeys.includes(k)||s.farm||s.mining||s.eventBattle||supplyCount(s,k)<1||equippedPickaxe(s)===k||k===goldPickaxeKey&&!premiumInBag(s,k))return false;const previous=equippedPickaxe(s),extra=(previous?supplyNewSlots(s,previous):0)+(s.equip.weapon?1:0)-(separateSupply(k)?Number(bagSlotOpen(s,supplySlotKey(k,'a'))):Number(supplyCount(s,k)%stackLimit===1&&bagSlotOpen(s,supplySlotKey(k,supplyCopies(s,k).at(-1)))));if(extra>bagFree(s)||previous&&!stackTailOpen(s,previous))return false;changeSupply(s,k,-1);if(previous){changeSupply(s,previous,1);if(previous===goldPickaxeKey)s.premiumLocations[previous]='bag'}if(k===goldPickaxeKey)s.premiumLocations[k]='equipped';delete s.equip.weapon;s.pickaxeEquipped=true;s.pickaxeType=k;return true}
function unequipPickaxe(s){const k=equippedPickaxe(s);if(!k||s.mining||!canAddSupply(s,k))return false;changeSupply(s,k,1);if(k===goldPickaxeKey)s.premiumLocations[k]='bag';s.pickaxeEquipped=false;s.pickaxeType=null;return true}
function startMining(s,now=Date.now()){if(s.farm||s.mining||s.petFarm||s.eventBattle||!s.pickaxeEquipped||equippedPickaxe(s)===goldPickaxeKey&&!premiumActive(s,goldPickaxeKey,now))return false;const duration=farmDuration(s,now);s.mining={key:'mine',duration,next:now+miningStep,end:now+duration,attempts:0,found:0,missed:0};return true}
function stopMining(s,reason='Madencilik durduruldu.'){if(!s.mining)return false;s.miningHistory={...s.mining,reason};s.mining=null;return true}
function advanceMining(s,now=Date.now(),rng=Math.random){const m=s.mining;if(!m)return;if(s.farm||!s.pickaxeEquipped){stopMining(s,'Kazma gerekli.');return}const end=Math.min(now,m.end);let n=0;while(m.next<=end&&n++<Math.ceil(extendedSession/miningStep)){bagTick.set(s,m.next);expirePremium(s,m.next);if(!s.mining){bagTick.delete(s);return}m.next+=miningStep;m.attempts++;let roll=Math.floor(rng()*10000);for(const o of ores){const weight=oreWeight(o,equippedPickaxe(s));if(roll<weight){if(addSupply(s,o.key,1))m.found++;else m.missed++;break}roll-=weight;}syncBagSlots(s);}bagTick.delete(s);if(now>=m.end)stopMining(s,((m.duration||session)/3600000)+' saatlik maden farmı tamamlandı.')}
function openChest(s,key,rng=Math.random,now=Date.now()){
 if(s.pendingOreReward)return {error:'Önce bekleyen ödülü al.'};
 if(!chestKeys.includes(key)||supplyCount(s,key)<1)return {error:'Envanterinde bu kutu yok.'};
 if(supplyCount(s,key)%stackLimit!==1&&bagFree(s)<=0)return {error:'Envanterinde ödül için boş yuva aç.'};
 const c=chests[key];let roll=rng()*100,tier=c.odds.findLastIndex(v=>v>0);
 for(let j=0;j<c.odds.length;j++){if(roll<c.odds[j]){tier=j;break}roll-=c.odds[j]}
 const pool=catalog.filter(r=>r.tier===tier&&(r.cls===s.cls||r.cls==='all')),r=pool[Math.max(0,Math.min(pool.length-1,Math.floor(rng()*pool.length)))];
 if(!r)return {error:'Ödül bulunamadı.'};
 changeSupply(s,key,-1);
 s.pendingOreReward={kind:'item',id:r.id,tier,chest:key,readyAt:now+3000};return {ok:true};
}
function breakOre(s,key,rng=Math.random,now=Date.now()){if(s.pendingOreReward)return {error:'Önce bekleyen ödülü al.'};const o=ores.find(x=>x.key===key),n=o?supplyCount(s,key):0;if(!o||n<1)return {error:'Envanterinde bu taş yok.'};if(n%stackLimit!==1&&bagFree(s)<=0)return {error:'Envanterinde ödül için boş yuva aç.'};
let roll=rng()*o.odds.reduce((a,b)=>a+b,0),tier=o.odds.findLastIndex(v=>v>0);for(let j=0;j<5;j++){if(roll<o.odds[j]){tier=j;break}roll-=o.odds[j]}
const pool=catalog.filter(x=>x.tier===tier);const id=pool[Math.min(pool.length-1,Math.floor(rng()*pool.length))].id;const reward={kind:'item',id,tier};
changeSupply(s,key,-1);
s.pendingOreReward={...reward,ore:key,readyAt:now+3000};return {ok:true}}
function collectOre(s,now=Date.now()){const r=s.pendingOreReward;if(!r||now<r.readyAt)return {error:'Ödül henüz hazır değil.'};if(r.kind==='item'){if(!add(s,r.id))return {error:'Envanter dolu. Yer açıp tekrar dene.'}}else if(r.kind==='supply'){if(!addSupply(s,r.key,r.qty))return {error:'Envanter dolu. Yer açıp tekrar dene.'}}else if(r.kind==='gold')s.gold+=r.qty;else return {error:'Geçersiz ödül.'};s.lastOreReward={...r};delete s.pendingOreReward;return r}

const dailyEvents=Object.freeze([
 {id:'invasion',name:'Canavar İstilası',icon:'⚔️',open:12,close:14,level:10,description:'10 dalga, son dalgada boss. Başarıya göre altın, XP ve ekipman.'},
 {id:'treasure',name:'Kadim Hazine Odası',icon:'💎',open:18,close:20,level:20,description:'9 sandıktan 3 tanesini ücretsiz seç. Her sandıkta ödül var.'},
 {id:'darklord',name:'Karanlığın Efendisi',icon:'☠️',open:21,close:23,level:30,description:'5 dakika içinde özel bossu yen, Kadim Etkinlik Sandığı kazan.'}
]);
const eventDuration=300000,eventDayMs=86400000,eventOffset=10800000;
function initEvents(s){if(!s.eventUsed||typeof s.eventUsed!=='object'||Array.isArray(s.eventUsed))s.eventUsed={};if(!Array.isArray(s.eventRewards))s.eventRewards=[];if(!s.eventResults||typeof s.eventResults!=='object')s.eventResults={};}
function eventClock(s,now=Date.now()){return Math.max(now,s.premiumClock||0)}
// Free daily Fate Wheel. Draw once, persist before showing, then claim atomically.
const wheelDuration=5000;
const wheelCatalogVersion=2;
const wheelPrizes=Object.freeze([
 {label:'Yaşam Nektarı',weight:30,qty:1,kind:'supply',key:potionKeys[3]},
 {label:'Nadir Geliştirme Parşömeni',weight:23,qty:1,kind:'supply',key:scrollKeys[2]},
 {label:'Safir Taşı',weight:18,qty:1,kind:'supply',key:'ore2'},
 {label:'Kırmızı Kutu',weight:12,qty:1,kind:'supply',key:'chestRed'},
 {label:'Yeşil Kutu',weight:8,qty:1,kind:'supply',key:'chestGreen'},
 {label:'Mavi Kutu',weight:5,qty:1,kind:'supply',key:'chestBlue'},
 {label:'Kutsama Taşı',weight:3,qty:1,kind:'supply',key:blessingKey},
 {label:'Gizemli Zindan Anahtarı',weight:1,qty:1,kind:'supply',key:dungeonKey}
].map(Object.freeze));
function wheelStatus(s,now=Date.now()){
 const t=eventClock(s,now),day=Math.floor((t+eventOffset)/eventDayMs),next=(day+1)*eventDayMs-eventOffset;
 const p=s.wheelPending||null,used=Number.isSafeInteger(s.wheelDay)&&s.wheelDay>=day;
 return {now:t,day,next,used,pending:p,rolling:!!p&&t<p.readyAt,available:!used&&!p}
}
function wheelReward(index){const p=wheelPrizes[index];return p?{kind:'supply',key:p.key,qty:1}:null}
function startWheel(s,now=Date.now(),rng=Math.random){
 const w=wheelStatus(s,now);if(!w.available)return false;
 let roll=Math.max(0,Math.min(99.999999999,rng()*100)),index=wheelPrizes.length-1;
 for(let i=0;i<wheelPrizes.length;i++){if(roll<wheelPrizes[i].weight){index=i;break}roll-=wheelPrizes[i].weight}
 const reward=wheelReward(index);
 s.wheelDay=w.day;s.wheelPending={day:w.day,index,reward,version:wheelCatalogVersion,startedAt:w.now,readyAt:w.now+wheelDuration};s.premiumClock=Math.max(s.premiumClock||0,w.now);return true
}
function claimWheel(s,now=Date.now()){
 const w=wheelStatus(s,now),p=w.pending;if(!p||w.rolling)return false;
 const r=p.reward;if(!r||!Number.isSafeInteger(r.qty)||r.qty<1)return false;
 if(r.kind==='gold'){if(!Number.isSafeInteger(s.gold+r.qty))return false;s.gold+=r.qty}
 else if(r.kind==='supply'){if(!addSupply(s,r.key,r.qty))return false}
 else return false;
 s.wheelLast={day:p.day,index:p.index,reward:r,version:p.version||1};s.wheelPending=null;syncBagSlots(s);return true
}
function eventWindow(s,id,now=Date.now()){
 const e=dailyEvents.find(x=>x.id===id);if(!e)return null;
 const t=eventClock(s,now),day=Math.floor((t+eventOffset)/eventDayMs),start=day*eventDayMs-eventOffset+e.open*3600000,end=day*eventDayMs-eventOffset+e.close*3600000;
 return {day,start,end,open:t>=start&&t<end,next:t<start?start:start+eventDayMs,now:t,used:s.eventUsed?.[id]===day};
}
function eventEntryError(s,id,now=Date.now()){
 const e=dailyEvents.find(x=>x.id===id),w=eventWindow(s,id,now);if(!e||!w)return 'Geçersiz etkinlik.';
 if(w.used)return 'Bugünkü giriş hakkın kullanıldı.';
 if(!w.open)return 'Etkinlik şu anda kapalı.';
 if(s.level<e.level)return 'En az '+e.level+' seviye gerekli.';
 if(s.eventBattle||s.eventTreasure)return 'Önce mevcut etkinliği tamamla.';
 if(id!=='treasure'){
  if(s.farm||s.mining||s.petFarm)return 'Önce aktif farmı veya eğitimi durdur.';
  if(s.pickaxeEquipped)return 'Önce savaş silahını kuşan.';
  if(s.hp<=0)return 'Önce canını yenile.';
 }
 return '';
}
function eventEnemy(level,id,wave){
 const p=levelPower(level)+10,boss=id==='darklord'||wave===10;
 return {name:id==='darklord'?'Karanlığın Efendisi':boss?'İstila Muhafızı':'İstila Canavarı '+wave,hp:Math.ceil(p*(id==='darklord'?85:boss?17:3+wave*.8)),atk:Math.ceil(p*(id==='darklord'?1.05:boss?1.05:.42+wave*.045)),def:Math.ceil(p*(id==='darklord'?.38:boss?.35:.15+wave*.018))};
}
function eventEquipment(s,level,rng=Math.random){
 const eligible=catalog.filter(r=>(r.cls===s.cls||r.cls==='all')&&r.level<=level&&r.tier>=1&&!r.craftOnly);
 const pool=eligible.length?eligible:catalog.filter(r=>(r.cls===s.cls||r.cls==='all')&&r.level<=level&&!r.craftOnly);
 return pool[Math.floor(rng()*pool.length)]?.id;
}
function eventTreasureLoot(s,rng){
 const lv=s.level,gear=eventEquipment(s,lv,rng);
 const a=[{kind:'gold',qty:lv*100},{kind:'gold',qty:lv*200},{kind:'supply',key:scrollKeys[0],qty:5},{kind:'supply',key:scrollKeys[1],qty:2},{kind:'supply',key:oreKeys[0],qty:2},{kind:'supply',key:oreKeys[1],qty:1},{kind:'supply',key:'chestRed',qty:1},{kind:'supply',key:rng()<.12?'chestBlue':'chestGreen',qty:1},rng()<.15&&gear?{kind:'item',id:gear}:{kind:'gold',qty:lv*300}];
 for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;
}
function queueEventReward(s,r){if(r.kind==='gold')s.gold+=r.qty;else if(r.kind==='xp')gainXp(s,r.qty);else s.eventRewards.push(r)}
function startEvent(s,id,now=Date.now(),rng=Math.random){
 initEvents(s);if(eventEntryError(s,id,now))return false;const w=eventWindow(s,id,now);
 s.eventUsed[id]=w.day;
 if(id==='treasure'){s.eventTreasure={day:w.day,end:w.end,loot:eventTreasureLoot(s,rng),opened:[]};return true}
 const enemy=eventEnemy(s.level,id,1);
 s.eventBattle={id,day:w.day,level:s.level,wave:1,cleared:0,enemy,ehp:enemy.hp,next:w.now+step,end:w.now+eventDuration};
 return true;
}
function pickEventChest(s,index,now=Date.now()){
 initEvents(s);const t=s.eventTreasure;if(!t||eventClock(s,now)>=t.end||!Number.isInteger(index)||index<0||index>=9||t.opened.includes(index)||t.opened.length>=3)return false;
 t.opened.push(index);queueEventReward(s,t.loot[index]);if(t.opened.length===3){s.eventResults.treasure={day:t.day,reason:'3 sandık açıldı.',opened:t.opened.map(i=>t.loot[i])};s.eventTreasure=null}return true;
}
function finishEventBattle(s,reason,won=false,rng=Math.random){
 const f=s.eventBattle;if(!f)return false;initEvents(s);
 let gold=0,xp=0;
 if(f.id==='invasion'&&f.cleared>0){gold=f.level*30*f.cleared;xp=f.level*20*f.cleared;const id=eventEquipment(s,f.level,rng);if(f.cleared>=5&&id)queueEventReward(s,{kind:'item',id});if(won)queueEventReward(s,{kind:'supply',key:'chestGreen',qty:1})}
 if(f.id==='darklord'&&won){gold=f.level*250;xp=f.level*150;queueEventReward(s,{kind:'supply',key:eventChest,qty:1});const p=mythicParts.at(-1);queueEventReward(s,{kind:'supply',key:p.key,qty:p.qty})}
 if(gold)queueEventReward(s,{kind:'gold',qty:gold});if(xp)queueEventReward(s,{kind:'xp',qty:xp});
 s.eventResults[f.id]={day:f.day,reason,won,cleared:f.cleared,gold,xp};s.eventBattle=null;log(s,reason);return true;
}
function advanceEvents(s,now,rng){
 initEvents(s);const t=s.eventTreasure;if(t&&now>=t.end){s.eventResults.treasure={day:t.day,reason:t.opened.length+' sandık açıldı. Etkinlik kapandı.',opened:t.opened.map(i=>t.loot[i])};s.eventTreasure=null}
 let f=s.eventBattle;if(!f)return;
 if(s.farm||s.mining||s.petFarm||s.pickaxeEquipped||s.hp<=0){finishEventBattle(s,'Etkinlik sona erdi.',false,rng);return}
 const end=Math.min(now,f.end);
 let n=0;while(s.eventBattle&&f.next<=end&&n++<150){
  const tick=f.next;f.next+=step;bagTick.set(s,tick);expirePremium(s,tick);
  if(s.hp<=hpMax(s)*s.autoHp/100)potion(s,s.autoHpPotion);
  f.ehp-=Math.max(1,Math.round(atk(s)*(rng()<.08?1.6:1)-f.enemy.def));
  if(f.ehp<=0){f.cleared++;if(f.id==='darklord'||f.cleared===10){finishEventBattle(s,'Etkinlik başarıyla tamamlandı!',true,rng);bagTick.delete(s);break}f.wave++;f.enemy=eventEnemy(f.level,f.id,f.wave);f.ehp=f.enemy.hp;}
  else{s.hp=Math.max(0,s.hp-monsterDamage(f.enemy.atk,def(s)));if(s.hp===0){finishEventBattle(s,'Canın tükendi. Etkinlik sona erdi.',false,rng);bagTick.delete(s);break}if(s.hp<=hpMax(s)*s.autoHp/100)potion(s,s.autoHpPotion)}
  bagTick.delete(s);
 }
 if(s.eventBattle&&now>=f.end)finishEventBattle(s,'5 dakikalık etkinlik süresi doldu.',false,rng);
}
function claimEventReward(s,i){initEvents(s);if(!Number.isInteger(i)||i<0||i>=s.eventRewards.length)return false;const r=s.eventRewards[i];if(!(r.kind==='item'?add(s,r.id):r.kind==='supply'?addSupply(s,r.key,r.qty):false))return false;s.eventRewards.splice(i,1);syncBagSlots(s);return true;}
function advance(s,now=Date.now(),rng=Math.random){now=Math.max(now,s.premiumClock||0);initPremium(s,now);advancePets(s,now);advanceMining(s,now,rng);if(s.farm&&s.pickaxeEquipped)stop(s,'Kazma ile savaş yapılamaz.');if(s.farm){const end=Math.min(now,s.farm.end);let n=0;while(s.farm&&s.farm.next<=end&&n++<Math.ceil(extendedSession/step)){const tick=s.farm.next;bagTick.set(s,tick);expirePremium(s,tick);s.farm.next+=step;turn(s,rng,tick);syncBagSlots(s);bagTick.delete(s)}if(s.farm&&now>=s.farm.end)stop(s,s.farm.id===dungeonBoss?'Zindan süresi doldu. Anahtar harcandı.':((s.farm.duration||session)/3600000)+' saatlik farm süresi doldu. Tekrar başlatmalısın.')}advanceEvents(s,now,rng);expirePremium(s,now);restoreVaultPremium(s,now);if(s.hourglassExpiry>0&&now>=s.hourglassExpiry){s.hourglassExpiry=0;log(s,'Kadim Kum Saati süresi doldu. Yeni farm süresi 2 saat.')}s.premiumClock=now;}
function mythicError(s,uid){
 if(s.farm||s.mining||s.petFarm||s.eventBattle||s.forgeReveal)return 'Önce aktif farmı veya işlemi durdur.';
 const i=bagItems(s).find(x=>x.uid===uid);if(!i||!Object.hasOwn(mythicRecipes,i.id)||i.up!==0||!bagSlotOpen(s,'i:'+uid))return 'Çantandan +0 başlangıç silahını seç.';
 for(const p of mythicParts)if(supplyCount(s,p.key)<p.need||!bagSlotOpen(s,'s:'+p.key))return p.name+' eksik veya aktif çanta dışında.';
 return '';
}
function craftMythic(s,uid,rng=Math.random){
 const error=mythicError(s,uid);if(error)return {error};
 const i=entry(s,uid),id=mythicRecipes[i.id],ok=rng()<mythicChance;
 for(const p of mythicParts)changeSupply(s,p.key,-p.need);
 if(ok){i.id=id;i.up=0;}else{s.items=s.items.filter(x=>x.uid!==uid)}
 syncBagSlots(s);s.lastMythic={ok,id};log(s,ok?'Kadim Atölye: '+byId[id].name+' üretildi!':'Kadim Atölye: Üretim başarısız, malzemeler tüketildi.');
 return {ok,id};
}
function cost(i){let r=byId[i.id],base=isJewelry(r)?r.atk+r.def+Math.ceil(r.hp/10):r.atk||r.def;return {gold:Math.ceil((base*2+20)*(i.up+1)**1.6),stone:1,scroll:scrollKeys[Math.min(r.tier,4)]}}
function buyBlessing(s,n=1){const total=n*blessingPrice,count=n*blessingPack;if(!Number.isSafeInteger(n)||n<=0||!Number.isSafeInteger(total)||!Number.isSafeInteger(count)||!Number.isSafeInteger(s.diamonds)||s.diamonds<total||!Number.isSafeInteger(supplyCount(s,blessingKey)+count)||!addSupply(s,blessingKey,count))return false;s.diamonds-=total;return true}
const upgradeChance=(up,blessed=false,jewelry=false)=>Math.min(100,((jewelry?jewelryChances:chances)[up]||0)*(blessed?blessingMultiplier:1));
function upgrade(s,uid,rng=Math.random,blessed=false){let i=entry(s,uid);if(!i||i.up>=maxUpgrade(i))return null;let p=cost(i);if(s.gold<p.gold||supplyCount(s,p.scroll)<1||blessed&&supplyCount(s,blessingKey)<1)return null;s.gold-=p.gold;changeSupply(s,p.scroll,-1);if(blessed)changeSupply(s,blessingKey,-1);let ok=rng()*100<upgradeChance(i.up,blessed,isJewelry(byId[i.id]));if(ok){i.up++;log(s,byId[i.id].name+' +'+i.up+' · Başarılı')}else{for(const slot of Object.keys(s.equip))if(s.equip[slot]===uid)delete s.equip[slot];s.items=s.items.filter(x=>x.uid!==uid);log(s,byId[i.id].name+' +'+i.up+' · Yükseltme başarısız, eşya yandı!')}clampHp(s);return ok}
const shopPrices={...Object.fromEntries(potionKeys.map(k=>[k,potions[k].price])),stone:50000,stone1:200000,stone2:500000,stone3:1000000,stone4:2300000,pickaxe:100000};
// Permanent bag-only destruction. Never route this through the merchant or vault.
function bagDeleteCount(s,id){
 if(typeof id!=='string')return 0;
 if(id.startsWith('s|')){
  const parts=id.split('|');if(parts.length!==3)return 0;
  const [,k,copy]=parts;
  if(!supplyKeys.includes(k)||k===goldBarKey||copy==='a'||!supplyCopies(s,k,false).includes(copy))return 0;
  return supplyStackCount(s,k,false,copy)
 }
 return bagItems(s).some(i=>i.uid===id&&byId[i.id])&&s.forgeReveal?.uid!==id&&s.workshopReveal?.uid!==id?1:0
}
function bagDeletePlan(s,requests){
 if(!Array.isArray(requests)||!requests.length)return null;
 const seen=new Set(),equipment=[],groups=new Map();let total=0;
 for(const q of requests){
  if(!q||typeof q.id!=='string'||seen.has(q.id)||!Number.isSafeInteger(q.qty)||q.qty<=0||q.qty>bagDeleteCount(s,q.id))return null;
  seen.add(q.id);total+=q.qty;
  if(q.id.startsWith('s|')){const [,k,copy]=q.id.split('|');if(!groups.has(k))groups.set(k,[]);groups.get(k).push({copy,qty:q.qty})}
  else equipment.push(q.id)
 }
 if(!Number.isSafeInteger(total))return null;
 for(const [k,list] of groups){const qty=list.reduce((n,q)=>n+q.qty,0),protectedQty=activeSupplyAt(s,k,false)?1:0;if(qty>supplyCount(s,k)-protectedQty)return null}
 return {equipment,groups,total}
}
function deleteBagItems(s,requests){
 const plan=bagDeletePlan(s,requests);if(!plan)return null;
 const ids=new Set(plan.equipment);s.items=s.items.filter(i=>!ids.has(i.uid));
 for(const [k,list] of plan.groups){
  if(separateSupply(k)){for(const q of list.slice().sort((a,b)=>Number(b.copy)-Number(a.copy))){removeSpareSlot(s,k,q.copy);changeSupply(s,k,-1)}}
  else changeSupply(s,k,-list.reduce((n,q)=>n+q.qty,0))
 }
 syncBagSlots(s);return {count:plan.total}
}
function sellPrice(i){const r=i&&byId[i.id];if(!r)return 0;const power=r.atk+r.def+(isJewelry(r)?Math.ceil(r.hp/10):0),base=[500,2000,7500,20000,50000,100000][r.tier],mult=[10,20,40,80,100,120][r.tier];return Math.floor((base+power*mult)*(100+i.up*15)/100)}
function sell(s,uid){let i=entry(s,uid);if(!i||!byId[i.id]||Object.values(s.equip).includes(uid))return false;s.gold+=sellPrice(i);s.items=s.items.filter(x=>x.uid!==uid);return true}
function batchItems(s,uids,stored=false){if(!Array.isArray(uids)||!uids.length)return null;const ids=[...new Set(uids)],source=stored?s.vault:bagItems(s),items=ids.map(uid=>source.find(i=>i.uid===uid));return items.every(i=>i&&byId[i.id])?items:null}
function sellMany(s,uids){const items=batchItems(s,uids);if(!items)return null;const total=items.reduce((sum,i)=>sum+sellPrice(i),0),ids=new Set(items.map(i=>i.uid));s.items=s.items.filter(i=>!ids.has(i.uid));s.gold+=total;return {count:items.length,total}}
function transferMany(s,uids,toVault){const items=batchItems(s,uids,!toVault);if(!items)return false;const free=toVault?vaultCapacity(s)-vaultUsed(s):bagFree(s);if(items.length>free)return false;const ids=new Set(items.map(i=>i.uid));if(toVault){s.items=s.items.filter(i=>!ids.has(i.uid));s.vault.push(...items)}else{s.vault=s.vault.filter(i=>!ids.has(i.uid));s.items.push(...items)}return true}
const vaultSupplyId=(k,copy='')=>'s|'+k+'|'+copy;
function vaultSupplyMovable(s,k,copy,toVault){return supplyCopies(s,k,!toVault).includes(copy)&&!(toVault&&separateSupply(k)&&copy==='a')}
function bulkVaultPlan(s,ids,toVault){
 const free=Math.max(0,toVault?vaultCapacity(s)-vaultUsed(s):bagFree(s)),fail={ok:false,free,needed:0};
 if(!Array.isArray(ids)||!ids.length)return fail;
 const unique=[...new Set(ids)],equipment=[],groups=new Map(),source=toVault?bagItems(s):s.vault;
 for(const id of unique){
  if(typeof id==='string'&&id.startsWith('s|')){
   const [,k,copy]=id.split('|');
   if(!supplyKeys.includes(k)||!vaultSupplyMovable(s,k,copy,toVault))return fail;
   if(!groups.has(k))groups.set(k,[]);groups.get(k).push(copy);
  }else{if(!source.some(i=>i.uid===id&&byId[i.id]))return fail;equipment.push(id)}
 }
 let needed=equipment.length,valid=true;
 for(const [k,copies] of groups){const n=copies.reduce((sum,c)=>sum+supplyStackCount(s,k,!toVault,c),0);needed+=supplyNewSlots(s,k,toVault,n);if(!canAddSupply(s,k,toVault,n)||!Number.isSafeInteger(supplyCount(s,k,toVault)+n))valid=false}
 return {ok:valid&&needed<=free,free,needed,equipment,groups}
}
function transferVaultBulk(s,ids,toVault){
 const p=bulkVaultPlan(s,ids,toVault);if(!p.ok)return false;
 // Prevalidated capacity and source. Highest spare index first keeps other selected copies stable.
 for(const [k,copies] of p.groups){if(separateSupply(k)){const ordered=copies.slice().sort((a,b)=>(b==='a'?0:Number(b))-(a==='a'?0:Number(a)));for(const c of ordered)if(!transferSupply(s,k,1,toVault,c))throw Error('Kasa aktarım doğrulaması uyuşmadı.')}else if(!transferSupply(s,k,copies.reduce((sum,c)=>sum+supplyStackCount(s,k,!toVault,c),0),toVault))throw Error('Kasa yığını doğrulaması uyuşmadı.')}
 if(p.equipment.length&&!transferMany(s,p.equipment,toVault))throw Error('Kasa ekipman doğrulaması uyuşmadı.');
 syncBagSlots(s);return true
}
function restoreVaultPremium(s,now){for(const k of premiumKeys)if(premiumActive(s,k,now)&&premiumLocation(s,k)==='vault'&&bagFree(s)>0){if(transferSupply(s,k,1,false,'a'))log(s,supplyNames[k]+' aktif olduğu için envantere geri alındı.')}}
function buyGoldBar(s,n=1){return buyPremiumStock(s,goldBarKey,goldBarPrice,n)}
function supplySellPrice(k){return k===goldBarKey?goldBarValue:merchantKeys.includes(k)?Math.max(1,Math.floor(shopPrices[k]*0.5)):0}
function sellSupply(s,k,n){const price=supplySellPrice(k),total=price*n;if(!price||!Number.isSafeInteger(n)||n<=0||supplyCount(s,k)<n||!Number.isSafeInteger(total)||!Number.isSafeInteger(s.gold+total))return false;changeSupply(s,k,-n);s.gold+=total;return true}
function buySupply(s,k,n){if(k===pickaxeKey&&(n!==1||ownsPickaxe(s,k)))return false;if(!merchantBuyKeys.includes(k)||!Object.prototype.hasOwnProperty.call(shopPrices,k)||!Number.isSafeInteger(n)||n<=0)return false;const price=shopPrices[k]*n;if(!Number.isSafeInteger(price)||!Number.isSafeInteger(supplyCount(s,k)+n)||!Number.isFinite(s.gold)||s.gold<price||!canAddSupply(s,k))return false;if(!addSupply(s,k,n))return false;s.gold-=price;return true}
return {bagDeleteCount,bagDeletePlan,deleteBagItems,jewelryChances,jewelryBonus,maxUpgrade,goldBarKey,goldBarPrice,goldBarValue,buyGoldBar,wheelDuration,wheelCatalogVersion,wheelPrizes,wheelStatus,wheelReward,startWheel,claimWheel,mythicParts,mythicRecipes,mythicChance,mythicError,craftMythic,combatFx,dailyEvents,eventChest,eventWindow,eventEntryError,startEvent,pickEventChest,finishEventBattle,claimEventReward,petTypes,eggKeys,petCycle,petCycles,petMaxLevel,petTick,petXpPerTick,petByEgg,petXpNeed,activePet,petStats,petBonus,startIncubation,continueIncubation,hatchPet,selectPet,startPetFarm,stopPetFarm,dungeonKey,dungeonChest,dungeonDuration,dungeonMinLevel,dungeonKeyChance,dungeonMap,dungeonBoss,dungeonEntryError,claimDungeonChest,wingKey,wingPrice,wingHp,compactBag,vaultSupplyId,vaultSupplyMovable,bulkVaultPlan,transferVaultBulk,wisdomKey,fortuneKey,talismanKeys,premiumPrice,vipBundlePrice,vipBundleContents,vipBundleRetail,vipBundleError,buyVipBundle,buyPremium,monsterRewards,separateSupply,supplyCopies,supplySlotKey,supplyStackCount,supplyNewSlots,stackLimit,blessingKey,blessingPrice,blessingPack,blessingMultiplier,buyBlessing,upgradeChance,hourglassKey,hourglassPrice,hourglassRemaining,farmDuration,buyHourglass,activateHourglass,extendedSession,bagKey,bagPrice,bagRemaining,bagCapacity,bagDisplayLimit,bagFree,bagSlotOpen,syncBagSlots,buyBag,activateBag,premiumKeys,premiumDuration,talismanKey,talismanPrice,ownsPremium,remainingPremium,premiumActive,premiumLocation,premiumInBag,activatePremium,dropChance,buyTalisman,chests,chestKeys,openChest,monsterDamage,ores,oreKeys,merchantKeys,merchantBuyKeys,pickaxeKey,miningStep,miningChance,pickaxeKeys,goldPickaxeKey,goldPickaxePrice,equippedPickaxe,ownsPickaxe,oreWeight,buyGoldPickaxe,equipPickaxe,unequipPickaxe,startMining,stopMining,advanceMining,breakOre,collectOre,classes,slots,slotIcons,isJewelry,canWear,equipPositions,slotLabel,catalog,byId,maps,mobs,chances,bonus,session,step,hpMax,xpNeed,atk,def,entry,rating,create,equip,start,stop,advance,potion,cost,upgrade,sell,sellPrice,sellMany,supplySellPrice,sellSupply,transferMany,buySupply,shopPrices,bagLimit,vaultLimit,vaultCapacity,adminVault,grantAdminVault,completeAdminVault,supplyKeys,potionKeys,potions,scrollKeys,scrollNames,supplyNames,supplyCount,bagItems,bagUsed,vaultUsed,migrate,canAddSupply,transferItem,transferSupply,unequip,log};
})();
