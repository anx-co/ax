const SHEET_CSV = 'https://docs.google.com/spreadsheets/d/1idyuMh27cnfYdGKsUycws2xXsdrbjdZ4gE_kmOau6Cg/export?format=csv';

const countries = [
  {name:'Colombia', flag:'🇨🇴', currency:'COP', symbol:'$', packages:[4200,12000,19600,38600,76800,182400], diamonds:[110,341,572,1166,2398,6160], memberships:[]},
  {name:'República Dominicana', flag:'🇩🇴', currency:'DOP', symbol:'RD$', packages:[57,170,283,567,1134,2835], diamonds:[110,341,572,1166,2398,6160], memberships:[]},
  {name:'Chile', flag:'🇨🇱', currency:'CLP', symbol:'$', packages:[830,2490,4316,7820,15520,39500], diamonds:[110,341,572,1166,2398,6160], memberships:[['Básica',570],['Semanal',1565],['Mensual',10200]]},
  {name:'Costa Rica', flag:'🇨🇷', currency:'CRC', symbol:'₡', packages:[630,1900,3100,6200,12400,29600], diamonds:[110,341,572,1166,2398,6160], memberships:[['Tarjeta PB',1600],['Semanal',1200],['Mensual',6500]]},
  {name:'Bolivia', flag:'🇧🇴', currency:'BOB', symbol:'Bs', packages:[12,37.2,59.6,120.8,240,574.5], diamonds:[110,341,572,1166,2398,6160], memberships:[['Básica',3.39],['Semanal',14.99],['Mensual',76.6]]},
  {name:'Guatemala', flag:'🇬🇹', currency:'GTQ', symbol:'Q', packages:[8,24,39,78,156,388], diamonds:[110,341,572,1166,2398,6160], memberships:[['Básica',3.78],['Tarjeta PB',22.99],['Mensual',0]]},
  {name:'Uruguay', flag:'🇺🇾', currency:'UYU', symbol:'$U', packages:[45,129,215,429,859,2129], diamonds:[110,341,572,1166,2398,6160], memberships:[['Tarjeta PB',120],['Semanal',0],['Mensual',0]]},
  {name:'México', flag:'🇲🇽', currency:'MXN', symbol:'$', packages:[19,59,99,199,379,949], diamonds:[110,341,572,1166,2398,6160], memberships:[['Básica',9],['Semanal',39],['Mensual',187]]},
  {name:'Nicaragua', flag:'🇳🇮', currency:'CAD', symbol:'C$', packages:[36,108,181,364,730,1827], diamonds:[110,341,572,1166,2398,6160], memberships:[['Tarjeta PB',110],['Semanal',0],['Mensual',0]]},
  {name:'Paraguay', flag:'🇵🇾', currency:'PYG', symbol:'₲', packages:[6899,20899,34799,69599,139199,347999], diamonds:[110,341,572,1166,2398,6160], memberships:[['Tarjeta PB',20000],['Semanal',0],['Mensual',0]]},
  {name:'Perú', flag:'🇵🇪', currency:'PEN', symbol:'S/', packages:[3.9,11.5,19.5,38.5,75.9,193], diamonds:[110,341,572,1166,2398,6160], memberships:[['Básica',2],['Semanal',8.5],['Mensual',48.5]]}
];

const copRates = {Colombia:1,'República Dominicana':57.31,Chile:3.39,'Costa Rica':8,Bolivia:293.88,Guatemala:463.27,Uruguay:85.78,México:177.09,Nicaragua:96.36,Paraguay:.57,Perú:1010.25};
const currencyCodes={'EE UU':'USD','Europa':'EUR','China':'CNY','Japón':'JPY','Sur Korea':'KRW','RD':'DOP','Chile':'CLP','Costa Rica':'CRC','Salvador':'SVC','Bolivia':'BOB','Guatemala':'GTQ','México':'MXN','Nicaragua':'CAD','Paraguay':'PYG','Perú':'PEN','Uruguay':'UYU','Colombia':'COP'};
let currencyRates = [
  ['EE UU','🇺🇸',3540.39,'▲ +51.57'],['Europa','🇪🇺',3819.9,'▲ +15.4'],['China','🇨🇳',530.1,'▲ +7.39'],['Japón','🇯🇵',21.96,'▲ +0.3'],['Sur Korea','🇰🇷',2.67,'▲ +0.02'],['RD','🇩🇴',57.31,'▲ +0.72'],['Chile','🇨🇱',3.39,'▼ -0.01'],['Costa Rica','🇨🇷',8,'▲ +0.38'],['Salvador','🇸🇻',405.11,'▲ +16.24'],['Bolivia','🇧🇴',293.88,'▲ +5.67'],['Guatemala','🇬🇹',463.27,'▲ +7.06'],['México','🇲🇽',177.09,'▲ +0.64'],['Nicaragua','🇳🇮',96.36,'▲ +4.52'],['Paraguay','🇵🇾',.57,'▲ +0.02'],['Perú','🇵🇪',1010.25,'▲ +1.43'],['Uruguay','🇺🇾',85.78,'▲ +1.35'],['Colombia','🇨🇴',1,'▲ +0.03']
];
const packageLabels = ['100 + 10','310 + 31','520 + 52','1060 + 106','2180 + 218','5600 + 560'];
let paypalDiscounts = [[28,1604.68],[85,4871.35],[141,8080.71],[283,16218.73],[567,32494.77],[1417,81208.27]];
const money = (value, currency) => `${new Intl.NumberFormat('es-CO',{maximumFractionDigits:2}).format(value)} <span class="currency">${currency}</span>`;
const copValue = (country, value) => country.name === 'Colombia' ? value : value * copRates[country.name];
const paymentAvailable = country => state.paymentMode !== 'paypal' || !paypalUnavailable.has(country.name);
const adjustedCopValue = (country, value) => copValue(country, value) * (1 + paymentFees[state.paymentMode].rate);
const compact = value => new Intl.NumberFormat('es-CO',{notation:'compact',maximumFractionDigits:1}).format(value);
const adjustedLocalValue = (country, value, mode=state.paymentMode) => value * (1 + paymentFees[mode].rate);

const paymentFees = {
  none: {label:'Sin comisión', short:'Base', rate:0},
  paypal: {label:'PayPal', short:'PayPal', rate:0.05203171456888008},
  visa: {label:'VISA', short:'VISA', rate:0.025}
};
const paypalUnavailable = new Set(['Argentina','Bolivia','Ecuador','Paraguay','Uruguay']);
let state = {view:'diamonds', search:'', sort:'country', openCountries:new Set(), currencyAmounts:{}, paymentMode:'none'};
let cartItems = [];
let lastFingerprint = '';
const $ = id => document.getElementById(id);

function parseCSV(text){
  const rows=[]; let row=[], cell='', quoted=false;
  for(let i=0;i<text.length;i++){
    const ch=text[i], next=text[i+1];
    if(ch==='"' && quoted && next==='"'){cell+='"'; i++; continue;}
    if(ch==='"'){quoted=!quoted; continue;}
    if(ch===',' && !quoted){row.push(cell.trim()); cell=''; continue;}
    if((ch==='\n' || ch==='\r') && !quoted){
      if(ch==='\r' && next==='\n') i++;
      row.push(cell.trim()); rows.push(row); row=[]; cell=''; continue;
    }
    cell+=ch;
  }
  if(cell.length || row.length){row.push(cell.trim()); rows.push(row)}
  return rows;
}

function number(value){
  const clean=String(value ?? '').replace(/[^0-9.-]/g,'');
  const parsed=Number(clean);
  return Number.isFinite(parsed) ? parsed : 0;
}

function syncFromSheet(csv){
  const rows=parseCSV(csv);
  const packageColumns={Colombia:5,'República Dominicana':7,Chile:12,'Costa Rica':15,Bolivia:18,Guatemala:21,Uruguay:9,'México':12,Nicaragua:15,Paraguay:18,'Perú':21};
  const packageRows={Colombia:2,'República Dominicana':2,Chile:2,'Costa Rica':2,Bolivia:2,Guatemala:2,Uruguay:14,'México':14,Nicaragua:14,Paraguay:14,'Perú':14};
  const membershipColumns={Chile:12,'Costa Rica':15,Bolivia:18,Guatemala:21,Uruguay:9,'México':12,Nicaragua:15,Paraguay:18,'Perú':21};
  const membershipRows={Chile:9,'Costa Rica':9,Bolivia:9,Guatemala:9,Uruguay:21,'México':21,Nicaragua:21,Paraguay:21,'Perú':21};
  countries.forEach(country=>{
    const col=packageColumns[country.name], start=packageRows[country.name];
    if(col && rows[start]) country.packages=Array.from({length:6},(_,i)=>number(rows[start+i]?.[col]));
    const mCol=membershipColumns[country.name], mStart=membershipRows[country.name];
    if(mCol && rows[mStart]) country.memberships=Array.from({length:3},(_,i)=>[rows[mStart+i]?.[mCol] || '', number(rows[mStart+i]?.[mCol+1])]).filter(item=>item[0]);
  });
  paypalDiscounts=Array.from({length:6},(_,i)=>[number(rows[2+i]?.[9]),number(rows[2+i]?.[10])]);
  for(let i=20;i<rows.length;i++){
    const name=rows[i]?.[1], rate=number(rows[i]?.[0]);
    const aliases={'RD':'República Dominicana','CHILE':'Chile','COSTA RICA':'Costa Rica','BOLIVIA':'Bolivia','GUATEMALA':'Guatemala','MEXICO':'México','NICARAGUA':'Nicaragua','PARAGUAY':'Paraguay','PERU':'Perú','URUGUAY':'Uruguay','COLOMBIA':'Colombia'};
    if(name && aliases[name]) copRates[aliases[name]]=rate;
  }
  currencyRates=rows.slice(14).filter(row=>row[1] && row[0] && row[2]).map(row=>{
    const displayNames={'EE UU':'EE UU','EUROPA':'Europa','CHINA':'China','JAPON':'Japón','SUR KOREA':'Sur Korea','RD':'RD','CHILE':'Chile','COSTA RICA':'Costa Rica','SALVADOR':'Salvador','BOLIVIA':'Bolivia','GUATEMALA':'Guatemala','MEXICO':'México','NICARAGUA':'Nicaragua','PARAGUAY':'Paraguay','PERU':'Perú','URUGUAY':'Uruguay','COLOMBIA':'Colombia'};
    const rawStatus=row[2];
    const flag={'EE UU':'🇺🇸','EUROPA':'🇪🇺','CHINA':'🇨🇳','JAPON':'🇯🇵','SUR KOREA':'🇰🇷','RD':'🇩🇴','CHILE':'🇨🇱','COSTA RICA':'🇨🇷','SALVADOR':'🇸🇻','BOLIVIA':'🇧🇴','GUATEMALA':'🇬🇹','MEXICO':'🇲🇽','NICARAGUA':'🇳🇮','PARAGUAY':'🇵🇾','PERU':'🇵🇪','URUGUAY':'🇺🇾','COLOMBIA':'🇨🇴'}[row[1]] || '🌐';
    return [displayNames[row[1]] || row[1],flag,number(row[0]),rawStatus];
  });
  const fingerprint=JSON.stringify({countries,copRates,paypalDiscounts});
  if(fingerprint!==lastFingerprint){lastFingerprint=fingerprint; render(); return true}
  return false;
}

async function syncSheet({manual=false}={}){
  const status=$('syncStatus');
  if(manual) status.innerHTML='<i></i> Actualizando...';
  try{
    const response=await fetch(`${SHEET_CSV}&t=${Date.now()}`,{mode:'cors',cache:'no-store'});
    if(!response.ok) throw new Error('sheet unavailable');
    const csv=await response.text();
    const changed=syncFromSheet(csv);
    status.innerHTML='<i></i> Sincronizado · 5 s';
    $('lastUpdated').textContent=`Última revisión: ${new Intl.DateTimeFormat('es-CO',{hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date())}${changed?' · cambios aplicados':' · sin cambios'}`;
  }catch(error){
    status.innerHTML='<i></i> Datos locales';
    $('lastUpdated').textContent='Sin conexión a la hoja · mostrando respaldo local';
  }
}

function filteredCountries(){
  const q = state.search.toLowerCase().trim();
  const rows = countries.filter(c => !q || `${c.name} ${c.currency}`.toLowerCase().includes(q));
  return rows.sort((a,b) => {
    if(state.sort === 'value') return copValue(a,a.packages[0]) - copValue(b,b.packages[0]);
    if(state.sort === 'diamonds') return b.diamonds[5] - a.diamonds[5];
    return a.name.localeCompare(b.name,'es');
  });
}

function renderDiamonds(rows){
  const body = rows.map(country => {
    const i = state.sort === 'diamonds' ? 5 : 0;
    const price = country.packages[i];
    const cop = copValue(country,price);
    return `<tr><td><div class="country-cell"><span class="flag">${country.flag}</span>${country.name}</div></td><td class="diamond-cell">${packageLabels[i]} <span class="currency">${country.diamonds[i]} 💎</span></td><td class="price">${money(price,country.currency)}</td><td class="cop">${money(cop,'COP')}</td><td><span class="change">${i===0 ? 'Paquete base' : 'Paquete grande'}</span></td></tr>`;
  }).join('');
  return `<table><thead><tr><th>País</th><th>Paquete</th><th>Precio local</th><th>Equivalente</th><th>Referencia</th></tr></thead><tbody>${body || '<tr><td colspan="5"><div class="empty">No encontramos coincidencias.</div></td></tr>'}</tbody></table>`;
}

function renderFragments(){
  const levels=[['1','0','0'],['2','30','300'],['3','60','600'],['4','120','1200'],['5','240','2400'],['6','400','4000'],['7','600','6000'],['8','700','7000']];
  $('fragmentsTable').innerHTML=`<table><thead><tr><th>Nivel</th><th>Fragmentos necesarios</th><th>Diamantes acumulados</th><th>Progreso</th></tr></thead><tbody>${levels.map(row=>`<tr><td><span class="level-badge">${row[0]}</span></td><td class="diamond-cell">${row[1]} fragmentos</td><td class="price">${new Intl.NumberFormat('es-CO').format(row[2])} 💎</td><td><div class="progress"><span style="width:${Math.min(100,Number(row[0])/8*100)}%"></span></div></td></tr>`).join('')}</tbody></table>`;
}

function renderCurrencies(){
  const aliases={'RD':'República Dominicana','CHILE':'Chile','COSTA RICA':'Costa Rica','BOLIVIA':'Bolivia','GUATEMALA':'Guatemala','MEXICO':'México','NICARAGUA':'Nicaragua','PARAGUAY':'Paraguay','PERU':'Perú','URUGUAY':'Uruguay','COLOMBIA':'Colombia'};
  const body=currencyRates.map(([name,flag,value,status])=>{
    const negative=status.includes('▼');
    const diff=status.replace(/[▲▼+]/g,'').trim();
    const amount=state.currencyAmounts[name] ?? 1;
    const rate=name==='Colombia'?1:(copRates[aliases[name] || name] || value);
    const code=currencyCodes[name] || 'LOCAL';
    return `<tr><td><div class="country-cell"><span class="flag">${flag}</span><span>${name}<small class="currency-code">${code}</small></span></div></td><td class="price">1 ${code} = ${money(rate,'COP')}</td><td><span class="${negative?'down':'change'}">${status}</span><small class="difference">Diferencia: ${diff}</small></td><td><label class="amount-input"><input type="number" min="0" step="any" value="${amount}" data-currency="${name}" aria-label="Cantidad en ${code}"><span>${code}</span></label><strong class="conversion-result" data-result="${name}">${money(amount*rate,'COP')}</strong></td></tr>`;
  }).join('');
  $('currencyTable').innerHTML=`<table><thead><tr><th>País / mercado</th><th>Tasa actual</th><th>Vs. ayer</th><th>Conversor local → COP</th></tr></thead><tbody>${body}</tbody></table>`;
  $('currencyTable').querySelectorAll('input[data-currency]').forEach(input=>input.addEventListener('input',()=>{
    const name=input.dataset.currency, amount=Number(input.value)||0, rate=name==='Colombia'?1:(copRates[aliases[name] || name] || currencyRates.find(row=>row[0]===name)?.[2] || 0);
    state.currencyAmounts[name]=amount;
    const result=$(`[data-result="${name}"]`); if(result) result.innerHTML=money(amount*rate,'COP');
  }));
}

function packageRankings(){
  const targetNames=['100 diamantes','300 diamantes','500 diamantes','1.000 diamantes','2.000 diamantes','5.000 diamantes'];
  return `<div class="ranking-header"><div><p class="eyebrow">MEJOR RENDIMIENTO</p><h3>Los cinco precios más bajos por paquete</h3><p>Comparación entre países con ventas registradas. El fuego indica las mejores posiciones.</p></div><span class="ranking-note">TOP 5</span></div><div class="ranking-grid">${targetNames.map((target,index)=>{
    const ranking=countries.map(country=>({country,local:country.packages[index],cop:adjustedCopValue(country,country.packages[index])})).filter(item=>item.local>0 && paymentAvailable(item.country)).sort((a,b)=>a.cop-b.cop).slice(0,5);
    return `<article class="rank-card"><div class="rank-title"><strong>${target}</strong><small>${packageLabels[index]} · ${countries[0].diamonds[index]} 💎 incluidos</small></div><ol>${ranking.map((item,position)=>`<li class="rank-${position+1}"><span class="rank-position">${position+1}</span><span class="rank-country"><span>${item.country.flag}</span>${item.country.name}</span><span class="rank-values">${money(item.local,item.country.currency)}<b>${money(item.cop,'COP')}</b></span><span class="flame flame-${position+1}" aria-label="Posición ${position+1}">✦</span></li>`).join('')}</ol></article>`;
  }).join('')}</div>`;
}

function addToCart(countryName,index){
  const country=countries.find(item=>item.name===countryName);
  if(!country || !country.packages[index] || !paymentAvailable(country)) return;
  const mode=state.paymentMode, key=`${country.name}|${index}|${mode}`;
  const discount=country.name==='República Dominicana' ? (paypalDiscounts[index] || [0,0]) : [0,0];
  const existing=cartItems.find(item=>item.key===key);
  if(existing) return;
  cartItems.push({key,countryName:country.name,countryFlag:country.flag,packageLabel:packageLabels[index],currency:country.currency,paymentMode:mode,paymentLabel:paymentFees[mode].label,localPrice:adjustedLocalValue(country,country.packages[index],mode),copPrice:copValue(country,country.packages[index])*(1+paymentFees[mode].rate),hasDiscount:country.name==='República Dominicana',discountLocalPrice:discount[0]*(1+paymentFees[mode].rate),discountCopPrice:discount[1]*(1+paymentFees[mode].rate),quantity:1});
  renderCart();
  renderCountryPackages(filteredCountries());
}

function removeCartItem(key){
  const index=cartItems.findIndex(item=>item.key===key);
  if(index>=0) cartItems.splice(index,1);
  renderCart();
  renderCountryPackages(filteredCountries());
}

function toggleCartItem(countryName,index){
  const key=`${countryName}|${index}|${state.paymentMode}`;
  if(cartItems.some(item=>item.key===key)) removeCartItem(key);
  else addToCart(countryName,index);
}

function updateCartItem(index,delta){
  const item=cartItems[index];
  if(!item) return;
  item.quantity+=delta;
  if(item.quantity<=0) cartItems.splice(index,1);
  renderCart();
}

function renderCart(){
  const content=$('cartContent'), count=$('cartCount');
  if(!content || !count) return;
  const totalItems=cartItems.reduce((sum,item)=>sum+item.quantity,0);
  count.textContent=`${totalItems} ${totalItems===1?'artículo':'artículos'}`;
  const launcherCount=$('cartLauncherCount');
  if(launcherCount) launcherCount.textContent=totalItems;
  if(!cartItems.length){content.innerHTML='<div class="cart-empty">La cesta está vacía. Añade un paquete desde cualquier país.</div>';return;}
  const groups=[];
  cartItems.forEach((item,index)=>{
    const key=`${item.currency}|${item.paymentMode}`;
    let group=groups.find(value=>value.key===key);
    if(!group){group={key,currency:item.currency,paymentLabel:item.paymentLabel,items:[]};groups.push(group)}
    group.items.push({...item,cartIndex:index});
  });
  content.innerHTML=groups.map(group=>{
    const localTotal=group.items.reduce((sum,item)=>sum+item.localPrice*item.quantity,0);
    const copTotal=group.items.reduce((sum,item)=>sum+item.copPrice*item.quantity,0);
    const hasDiscount=group.items.some(item=>item.hasDiscount);
    const discountLocalTotal=group.items.reduce((sum,item)=>sum+(item.discountLocalPrice||0)*item.quantity,0);
    const discountCopTotal=group.items.reduce((sum,item)=>sum+(item.discountCopPrice||0)*item.quantity,0);
    const discountHead=hasDiscount?'<th>DESCUENTO</th><th>COP</th>':'';
    const discountCells=item=>hasDiscount?`<td>${item.hasDiscount?money(item.discountLocalPrice*item.quantity,item.currency):'—'}</td><td>${item.hasDiscount?money(item.discountCopPrice*item.quantity,'COP'):'—'}</td>`:'';
    const discountTotals=hasDiscount?`<th>${money(discountLocalTotal,group.currency)}</th><th>${money(discountCopTotal,'COP')}</th>`:'';
    return `<article class="cart-group"><div class="cart-group-title"><strong>${group.currency}</strong><span>${group.paymentLabel}${hasDiscount?' · RD con descuento':''}</span></div><div class="cart-table-wrap"><table class="cart-table ${hasDiscount?'cart-table-discount':''}"><thead><tr><th>ARTÍCULO</th><th>MONEDA</th><th>COP</th>${discountHead}<th>UNID.</th><th></th></tr></thead><tbody>${group.items.map(item=>`<tr><td><span class="cart-item-name">${item.countryFlag} ${item.packageLabel}</span><small>${item.countryName}</small></td><td>${money(item.localPrice*item.quantity,item.currency)}</td><td>${money(item.copPrice*item.quantity,'COP')}</td>${discountCells(item)}<td><span class="quantity-fixed">1</span></td><td><button class="cart-remove" type="button" data-cart-action="remove" data-cart-index="${item.cartIndex}" aria-label="Quitar artículo">×</button></td></tr>`).join('')}</tbody><tfoot><tr><th>RECUENTO</th><th>${money(localTotal,group.currency)}</th><th>${money(copTotal,'COP')}</th>${discountTotals}<th colspan="2"></th></tr></tfoot></table></div></article>`;
  }).join('')+'<button class="clear-cart" type="button" data-cart-action="clear">Vaciar cesta</button>';
  content.querySelectorAll('[data-cart-action]').forEach(button=>button.addEventListener('click',()=>{
    const action=button.dataset.cartAction;
    if(action==='clear'){cartItems=[];renderCart();renderCountryPackages(filteredCountries());return}
    const index=Number(button.dataset.cartIndex);
    if(action==='remove' && cartItems[index]) removeCartItem(cartItems[index].key);
  }));
}

function setCartOpen(open){
  const panel=$('cartSection'), launcher=$('cartLauncher');
  if(!panel || !launcher) return;
  panel.classList.toggle('is-closed',!open);
  panel.setAttribute('aria-hidden',String(!open));
  launcher.setAttribute('aria-expanded',String(open));
}

function enableCartDrag(){
  const panel=$('cartSection'), handle=panel?.querySelector('.cart-drag-handle');
  if(!panel || !handle) return;
  let dragging=false, offsetX=0, offsetY=0;
  handle.addEventListener('pointerdown',event=>{
    if(event.target.closest('button')) return;
    const rect=panel.getBoundingClientRect();
    panel.style.left=`${rect.left}px`; panel.style.top=`${rect.top}px`; panel.style.right='auto';
    offsetX=event.clientX-rect.left; offsetY=event.clientY-rect.top; dragging=true; panel.classList.add('is-dragging'); handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener('pointermove',event=>{
    if(!dragging) return;
    const maxX=Math.max(8,window.innerWidth-panel.offsetWidth-8), maxY=Math.max(8,window.innerHeight-panel.offsetHeight-8);
    panel.style.left=`${Math.min(maxX,Math.max(8,event.clientX-offsetX))}px`;
    panel.style.top=`${Math.min(maxY,Math.max(8,event.clientY-offsetY))}px`;
  });
  const stop=event=>{if(!dragging)return;dragging=false;panel.classList.remove('is-dragging');try{handle.releasePointerCapture(event.pointerId)}catch(error){}};
  handle.addEventListener('pointerup',stop); handle.addEventListener('pointercancel',stop);
}

function renderCountryPackages(rows){
  const mode=paymentFees[state.paymentMode];
  $('countryPackages').innerHTML=rows.map(country=>{
    const open=state.openCountries.has(country.name), paypal=country.name==='República Dominicana';
    const unavailable=state.paymentMode==='paypal' && !paymentAvailable(country);
    const modeLabel=unavailable ? 'PayPal no disponible' : mode.label;
    const start=unavailable ? '<span class="payment-unavailable">No disponible</span>' : money(adjustedCopValue(country,country.packages[0]),'COP');
    return `<article class="country-panel ${open?'is-open':''}"><button class="country-toggle" type="button" data-country="${country.name}" aria-expanded="${open}"><span class="country-toggle-main"><span class="flag">${country.flag}</span><span><strong>${country.name}</strong><small>${country.currency} · ${country.packages.length} paquetes disponibles${paypal?' · PayPal cada 2 meses':''}</small></span></span><span class="toggle-price">${modeLabel}: ${start} <i>⌄</i></span></button><div class="country-details"><div class="country-details-inner"><table><thead><tr><th>Paquete</th><th>Diamantes incluidos</th><th>Precio en ${country.currency}</th><th>${modeLabel} en COP</th>${paypal?'<th class="paypal-head">PayPal · cada 2 meses</th>':''}<th>Seleccionar</th></tr></thead><tbody>${country.packages.map((price,index)=>{const discount=paypalDiscounts[index]||[0,0];const adjusted=unavailable?'<span class="payment-unavailable">No admite PayPal</span>':money(adjustedCopValue(country,price),'COP');const key=`${country.name}|${index}|${state.paymentMode}`;const selected=cartItems.some(item=>item.key===key);return `<tr><td class="diamond-cell">${packageLabels[index]}</td><td>${country.diamonds[index]} 💎</td><td class="price">${money(price,country.currency)}</td><td class="cop payment-result">${adjusted}<small>Base: ${money(copValue(country,price),'COP')}</small></td>${paypal?`<td class="paypal-cell"><strong>Descuento ${mode.rate ? '+'+new Intl.NumberFormat('es-CO',{maximumFractionDigits:4}).format(mode.rate*100)+'%' : ''}</strong><div class="discount-values"><span>${money(discount[0]*(1+mode.rate),'DOP')}</span><b>${money(discount[1]*(1+mode.rate),'COP')}</b></div>${mode.rate?`<small class="discount-base">Base: ${money(discount[0],'DOP')} · ${money(discount[1],'COP')}</small>`:''}</td>`:''}<td class="cart-action-cell"><button class="add-cart ${selected?'is-selected':''}" type="button" data-add-cart="${country.name}|${index}" aria-label="${selected?'Quitar':'Seleccionar'} ${packageLabels[index]}" aria-pressed="${selected}" ${unavailable?'disabled':''}>${selected?'✓':'+'}</button></td></tr>`}).join('')}</tbody></table></div></div></article>`;
  }).join('') || '<div class="empty">No hay países con ventas registradas para esta búsqueda.</div>';
  $('countryPackages').querySelectorAll('.country-toggle').forEach(button=>button.addEventListener('click',()=>{const name=button.dataset.country;state.openCountries.has(name)?state.openCountries.delete(name):state.openCountries.add(name);renderCountryPackages(filteredCountries())}));
  $('countryPackages').querySelectorAll('[data-add-cart]').forEach(button=>button.addEventListener('click',event=>{event.stopPropagation();const [countryName,index]=button.dataset.addCart.split('|');toggleCartItem(countryName,Number(index))}));
}

function renderMemberships(rows){
  const records=[];
  rows.forEach(country => country.memberships.forEach(([name,value]) => { if(value > 0) records.push({country,name,value,cop:copValue(country,value)}); }));
  records.sort((a,b) => state.sort === 'value' ? a.cop-b.cop : a.country.name.localeCompare(b.country.name,'es'));
  const body=records.map(r=>`<tr><td><div class="country-cell"><span class="flag">${r.country.flag}</span>${r.country.name}</div></td><td class="diamond-cell">${r.name}</td><td class="price">${money(r.value,r.country.currency)}</td><td class="cop">${money(r.cop,'COP')}</td><td><span class="change">Membresía</span></td></tr>`).join('');
  return `<table><thead><tr><th>País</th><th>Plan</th><th>Precio local</th><th>Equivalente</th><th>Tipo</th></tr></thead><tbody>${body || '<tr><td colspan="5"><div class="empty">No encontramos membresías.</div></td></tr>'}</tbody></table>`;
}

function render(){
  const rows = filteredCountries();
  renderFragments();
  renderCurrencies();
  renderCountryPackages(rows);
  renderCart();
  const best = countries.map(c=>({c,unit:copValue(c,c.packages[0])/c.diamonds[0]*100})).sort((a,b)=>a.unit-b.unit)[0];
  $('bestPrice').textContent = `${Math.round(best.unit).toLocaleString('es-CO')} COP`;
  $('bestDealTitle').textContent = `${best.c.name} rinde más`;
  $('bestDealText').textContent = `El paquete base equivale a aproximadamente ${Math.round(best.unit).toLocaleString('es-CO')} COP por cada 100 diamantes, según la conversión de la hoja.`;
  $('countryCount').textContent = countries.length;
  $('packageCount').textContent = packageLabels.length;
  $('fragmentCount').textContent = '8';
}

$('searchInput').addEventListener('input', e => {state.search=e.target.value;render()});
$('sortSelect').addEventListener('change', e => {state.sort=e.target.value;render()});
$('closeCountries').addEventListener('click',()=>{state.openCountries.clear();renderCountryPackages(filteredCountries())});
$('footerYear').textContent = new Date().getFullYear();
$('refreshButton').addEventListener('click', () => syncSheet({manual:true}));
$('cartLauncher').addEventListener('click',()=>setCartOpen(true));
$('cartClose').addEventListener('click',()=>setCartOpen(false));
enableCartDrag();
document.querySelectorAll('[data-payment-mode]').forEach(button=>button.addEventListener('click',()=>{
  state.paymentMode=button.dataset.paymentMode;
  document.querySelectorAll('[data-payment-mode]').forEach(item=>{item.classList.toggle('is-active',item===button); item.setAttribute('aria-pressed',item===button?'true':'false')});
  renderCountryPackages(filteredCountries());
  renderCart();
}));
render();
syncSheet();
setInterval(() => syncSheet(), 5000);
