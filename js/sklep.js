(function(){
var KAT=window.FIU_KAT,IK=window.FIU_IK,KIK=window.FIU_KAT_IK;
function ik(n){return '<svg class="ikona" viewBox="0 0 24 24" aria-hidden="true">'+IK[n]+'</svg>'}
var par=new URLSearchParams(location.search),biez=par.get('k'),strona=document.body.dataset.strona||'';
var MAIL='internetowa@farmacjawarszawska.com';
// Dodatki od Code&Pixel (8.12.2026, „Dodatkowe info do fiu24”): rabaty ilościowe, darmowa dostawa z paskiem, zakładka Krótkie daty.
// Wszystkie liczby poniżej to PRZYKŁADY DO PROTOTYPU (oznaczone brak-tresci). Progi, rabaty, próg dostawy, objęte produkty,
// metody dostawy, daty ważności i zasady przeceny ustala klient. Michał potwierdził rabaty ilościowe, nie potwierdził cenników hurtowych.
var RABATY=[[2,5],[3,10]]; // [od ilu sztuk, rabat w %]; w prototypie obejmuje produkty bez promocji (promocja ma własną cenę z 30 dni)
var PROG=99; // próg darmowej dostawy w zł; w prototypie obejmuje obie metody dostawy
var BRAK_RABAT='przykład do prototypu: progi (2 i 3 szt.), rabaty (5% i 10%) i produkty objęte akcją do ustalenia z klientem; rabaty ilościowe potwierdził Michał, osobnych cenników hurtowych nie';
var BRAK_PROG='przykład do prototypu: próg darmowej dostawy (99 zł) i objęte nim metody dostawy do ustalenia z klientem';
var PKT_ZL=1; // przykład do prototypu: punktów programu lojalnościowego za 1 zł wydany na produkty (bez dostawy)
var BRAK_KROTKIE='przykład do prototypu: produkty i daty ważności dopisze klient; sposób przypisywania produktów i zasady ich przeceniania do ustalenia';

// nagłówek: warianty nawigacji do porównania (Grzegorz 7.12: ikony, odstępy, ulubione i konto); A = stan z 7.12
var NI={konto:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  serce:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
  wozek:'<circle cx="8.5" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/><path d="M2.5 3h2.2l2.6 12.2a1.8 1.8 0 0 0 1.8 1.4h9.2a1.8 1.8 0 0 0 1.8-1.4L21.5 7.5H5.6"/>',
  siatka:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  dol:'<path d="m6 9 6 6 6-6"/>',metka:'<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',kalendarz:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4M12 12.5v3l2 1.3"/>',prezent:'<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8C10.5 4.5 6.5 4 6.5 6.5S10 8 12 8zM12 8c1.5-3.5 5.5-4 5.5-1.5S14 8 12 8z"/>',prawo:'<path d="m9 6 6 6-6 6"/>',zamknij:'<path d="M18 6 6 18M6 6l12 12"/>',menu:'<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',szukaj:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'};
function ni(n){return '<svg class="ikona" viewBox="0 0 24 24" aria-hidden="true">'+NI[n]+'</svg>'}
// miniatura kategorii: zdjęcie produktu z tej kategorii (te same co w kaflach Kategorii na głównej)
var KFOTO={'kosmetyki':'16604219609','zdrowie':'9990704761','dziecko':'18336293967','higiena':'12648300178','chemia-gospodarcza':'19057768762','dom-i-ogrod':'18081104275','dla-zwierzat':'18608155046'};
function ulub(){try{return JSON.parse(localStorage.getItem('fiu-ulubione')||'[]')}catch(e){return []}}
// Grzegorz 7.12 09:53: D zostaje na telefonie; przełącznik wybiera już tylko układ desktopu (B, C, E, F; A = stan z 7.12)
// Grzegorz 7.12 09:58 „dalej musimy dopracować menu na desktopie”: G (przycisk Wszystkie kategorie, Olmed/FreshCart), H (pasek z panelem produktów), I (kafle z miniaturą, Pills)
// Grzegorz 7.12 10:08 „pokaż przykłady na desktop nav, ale inne”: J (jeden rząd, przycisk Kategorie przy wyszukiwarce), K (kategorie po lewej, obsługa po prawej, lista pod kategorią), L (jasny pas, chowa się przy przewijaniu w dół)
// Grzegorz 7.12 10:20 „podoba mi się wersja melisa.pl: widoczne kategorie + mega menu”: M (kategorie tekstem na całą szerokość, panel: lista po lewej, produkty, kafel kategorii po prawej); nowy klucz pamięci, żeby M był domyślny
// Grzegorz 7.12 10:25 „te menu są bardziej urozmaicone (konkurencji)”: N = M wzbogacony jak Melisa (działy, polecane z promocją, baner ze sceną albo kafel z produktami, „Promocje” w pasku); nowy klucz pamięci, żeby N był domyślny
// Grzegorz 7.12 10:45 „pokaż tylko najnowsze propozycje menu”: w przełączniku tylko N i M; starsze A–L zostają w kodzie, otwiera je tylko ?nav=X
// Grzegorz 8.12 11:21 „usuń to, zostaw N”: przełącznik usunięty, N na stałe; dawny wybór M z pamięci przeglądarki jest ignorowany, starsze warianty tylko przez ?nav=X
// Grzegorz 8.12 11:21 „ikony… uprościć albo usunąć na desktopie”: pasek N na komputerze bez ikon 3D; ikony zostają w menu na telefonie
var NAWW=['N','M','A','B','C','E','F','G','H','I','J','K','L'],NAWP=['N'],nawZap=null;try{nawZap=localStorage.getItem('fiu-nav-wariant-3')}catch(e){}
if(NAWP.indexOf(nawZap)<0)nawZap=null;
var NAW=(par.get('nav')||nawZap||'N').toUpperCase();if(NAWW.indexOf(NAW)<0)NAW='N';
// panel rozwijany (G, H): pierwsze produkty z kategorii bez przeceny (przecena wymaga Omnibusa, panel jest za mały)
function megaTresc(k,n){var P=(window.FIU_PRODUKTY||[]).filter(function(p){return p.kat===k[0]&&!p.rabat}).slice(0,n);
  return '<div class="mega__glowa"><span class="mega__tytul t-klient">'+k[1]+'</span><a class="mega__wszystkie t-nasz" href="kategoria.html?k='+k[0]+'">Zobacz całą kategorię'+ni('prawo')+'</a></div>'+
  '<ul class="mega__produkty">'+P.map(function(p){return '<li><a href="produkt.html?id='+p.id+'"><span class="mega__foto"><img src="'+p.foto+'" alt="" width="96" height="96" loading="lazy"></span><span class="mega__nazwa t-klient">'+p.nazwa+'</span><span class="mega__cena t-klient">'+p.cena+'</span></a></li>'}).join('')+'</ul>'}
// panel M (jak Melisa): po lewej lista, w środku 3 produkty, po prawej kafel kategorii w miejscu banera promocji
function megaTrescM(k){var W=(window.FIU_PRODUKTY||[]).filter(function(p){return p.kat===k[0]}),P=W.filter(function(p){return !p.rabat}),n=W.length;
  var lic=n+(n===1?' produkt':(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?' produkty':' produktów');
  return '<div class="mega-m__lewa brak-tresci" data-brak="podkategorie: brak drzewa kategorii od klienta, na razie produkty z ofert Allegro"><a class="mega-m__tytul t-klient" href="kategoria.html?k='+k[0]+'">'+k[1]+'</a><ul class="mega-m__lista">'+
  P.slice(0,6).map(function(p){return '<li><a href="produkt.html?id='+p.id+'"><span class="t-klient">'+p.nazwa+'</span>'+ni('prawo')+'</a></li>'}).join('')+'</ul>'+
  '<a class="mega__wszystkie t-nasz" href="kategoria.html?k='+k[0]+'">Zobacz całą kategorię ('+lic+')'+ni('prawo')+'</a></div>'+
  '<ul class="mega-m__produkty">'+P.slice(6,9).map(function(p){return '<li><a href="produkt.html?id='+p.id+'"><span class="mega__foto"><img src="'+p.foto+'" alt="" width="120" height="120" loading="lazy"></span><span class="mega__nazwa t-klient">'+p.nazwa+'</span><span class="mega__cena t-klient">'+p.cena+'</span></a></li>'}).join('')+'</ul>'+
  '<a class="mega-m__kafel brak-tresci" data-brak="miejsce na baner promocji: czekamy na akcje od klienta" href="kategoria.html?k='+k[0]+'"><span class="mega-m__kafel-foto"><img src="img/produkty/'+KFOTO[k[0]]+'.jpg" alt="" width="220" height="220" loading="lazy"></span><span class="mega-m__kafel-nad t-nasz">Kategoria</span><span class="mega-m__kafel-tytul t-klient">'+k[1]+'</span><span class="przycisk t-nasz">Zobacz kategorię</span></a>'}
// panel N (Grzegorz 7.12 10:25, wzór: Melisa i Rosa24): działy po lewej, polecane w środku (najpierw promocje z ceną z 30 dni), po prawej baner ze sceną z banera głównego albo kafel z trzema produktami
// DZIALY: podkategorie sklepu farmacjaiuroda na Allegro (zapisane strony działów 5.12.2026, 00 - Assets/allegro/strony-zapisane), przypisane do naszych kategorii, kolejność wg liczby ofert.
// Pominięte: działy poniżej 3 ofert (Erotyka, Korekcja wzroku, Pozostałe, Perfumy i wody, Profesjonalne wyposażenie salonów) i Produkty spożywcze (nie ma takiej kategorii w sklepie). Drzewo kategorii ustala klient przy wdrożeniu.
var DZIALY={'zdrowie':['Domowa apteczka','Medycyna naturalna','Sprzęt i wyposażenie medyczne'],'kosmetyki':['Dermokosmetyki','Pielęgnacja','Manicure i pedicure','Makijaż'],'higiena':['Higiena jamy ustnej','Higiena osobista'],
  'dziecko':['Zdrowie i higiena','Karmienie dziecka','Akcesoria dla mamy i dziecka'],'dom-i-ogrod':['Wyposażenie','Budownictwo i Akcesoria','Ogród'],'chemia-gospodarcza':['Utrzymanie czystości'],'dla-zwierzat':['Artykuły dla zwierząt']};
// sceny i hasła z banera głównego (index.html, slajdy 1–3); pozostałe kategorie dostają kafel z produktami
var SCENA={'kosmetyki':['img/hero/scena-v3-1.jpg','#C6E4FC','Kosmetyki do codziennej pielęgnacji',''],'chemia-gospodarcza':['img/hero/scena-v4-2.jpg','#D0F2F4','Chemia gospodarcza na każdy dzień',''],'zdrowie':['img/hero/scena-v3-3.jpg','#031231','Witaminy i&nbsp;suplementy na co dzień',' mega-n__baner--ciemny']};
// banery megamenu jako pełne reklamy marek z ImageGen (Grzegorz 8.12: „w pełni banery graficzne reklamowe pod marki”); marka z ofert w danej kategorii, hasło i przycisk w obrazie, ten sam tekst w alt
var MEGA_BAN={'kosmetyki':['Biovax','Biovax Trychologic. Trychologic przeciw wypadaniu włosów. Szampon i ampułki. Sprawdź','#041B1A'],
  'chemia-gospodarcza':['Fresh Days','Fresh Days. Mokre ręczniki XXL do łatwego sprzątania. Zobacz produkty','#D0DCE0'],
  'zdrowie':['Prima','Prima. Magnez, elektrolity i probiotyk. Zobacz produkty','#C8EEE2'],
  'dom-i-ogrod':['Green Fresh','Green Fresh. Patyczki zapachowe do domu. Siedem zapachów. Zobacz zapachy','#A3825F'],
  'dziecko':['Kindii','Kindii Pure dla niemowląt. Chusteczki, płatki i podkłady. Zobacz produkty','#DCDCDF'],
  'higiena':['Cleanic','Cleanic. Nawilżany papier toaletowy z rumiankiem i aloesem. Zobacz produkty','#CCD1B6'],
  'dla-zwierzat':['Rogers Labs','Rogers Labs. Kąski funkcjonalne dla psa. Układ pokarmowy, spokój, stawy. Zobacz kąski','#B9714C'],
  'promocje':['Pureo','Pureo w promocji. Olejki eteryczne Pureo na święta. Zobacz promocje','#560F0F','kategoria.html?promo=1']};
function megaBaner(id,mb){return '<a class="mega-n__baner mega-n__baner--grafika brak-tresci" data-brak="pełny baner reklamowy marki z ImageGen (8.12) z produktami z oferty; hasło nasze z nazw ofert, do potwierdzenia z klientem; współpraca z marką do ustalenia" href="'+(mb[3]||'kategoria.html?q='+encodeURIComponent(mb[0]))+'" style="--b-tlo:'+mb[2]+'"><img src="img/mega/marka-'+id+'.jpg" alt="'+mb[1]+'" width="720" height="900" loading="lazy"></a>'}
function liczbaProd(n){return n+(n===1?' produkt':(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?' produkty':' produktów')}
function kartaN(p){var pr=!!p.rabat;return '<li><a href="produkt.html?id='+p.id+'"><span class="mega__foto">'+(pr?'<b class="rabat mega-n__rabat t-klient">'+p.rabat+'</b>':'')+'<img src="'+p.foto+'" alt="" width="120" height="120" loading="lazy"></span><span class="mega__nazwa t-klient">'+p.nazwa+'</span>'+
  '<span class="mega__cena t-klient'+(pr?' mega-n__cena--promo':'')+'">'+p.cena+'</span>'+(pr?'<span class="mega-n__omnibus"><span class="t-nasz">Najniższa cena z&nbsp;30 dni przed obniżką:</span> <span class="t-klient">'+p.cena30+'</span></span>':'')+'</a></li>'}
function megaTrescN(k){var W=(window.FIU_PRODUKTY||[]).filter(function(p){return p.kat===k[0]}),P=W.filter(function(p){return p.rabat}).concat(W.filter(function(p){return !p.rabat}).slice(6)).slice(0,3);
  if(P.length<3)P=W.slice(0,3);
  var d=DZIALY[k[0]]||[],sc=SCENA[k[0]],href='kategoria.html?k='+k[0];
  var mb=MEGA_BAN[k[0]],baner=mb?megaBaner(k[0],mb,href,liczbaProd(W.length)+' w&nbsp;kategorii','Zobacz kategorię',k[1]):'';
  return '<div class="mega-m__lewa"><a class="mega-m__tytul t-klient" href="'+href+'">'+k[1]+'</a><ul class="mega-m__lista mega-n__dzialy brak-tresci" data-brak="działy z Allegro klienta (5.12.2026), drzewo kategorii do potwierdzenia przy wdrożeniu">'+
    d.map(function(n){return '<li><span class="mega-n__dzial t-klient">'+n+'</span></li>'}).join('')+'</ul>'+
    '<a class="mega__wszystkie t-nasz" href="'+href+'">Zobacz całą kategorię ('+liczbaProd(W.length)+')'+ni('prawo')+'</a></div>'+
    '<div class="mega-n__srodek"><span class="mega-n__etykieta t-nasz">Polecane</span><ul class="mega-m__produkty">'+P.map(kartaN).join('')+'</ul></div>'+baner}
function megaPromoN(){var P=(window.FIU_PRODUKTY||[]).filter(function(p){return p.rabat});
  return '<div class="mega-m__lewa"><a class="mega-m__tytul mega-n__tytul-promo t-nasz" href="kategoria.html?promo=1">'+ni('metka')+'Promocje</a><p class="mega-n__opis t-nasz">'+liczbaProd(P.length)+' w&nbsp;niższej cenie. Przy każdym podajemy najniższą cenę z&nbsp;30 dni przed obniżką.</p>'+
    '<a class="mega__wszystkie t-nasz" href="kategoria.html?promo=1">Zobacz wszystkie promocje'+ni('prawo')+'</a></div>'+
    '<div class="mega-n__srodek"><span class="mega-n__etykieta t-nasz">W promocji</span><ul class="mega-m__produkty">'+P.slice(0,3).map(kartaN).join('')+'</ul></div>'+megaBaner('promocje',MEGA_BAN.promocje,'kategoria.html?promo=1',liczbaProd(P.length)+' w&nbsp;niższej cenie','Zobacz promocje','Promocje')}
function nazwyKat(k,n){return (window.FIU_PRODUKTY||[]).filter(function(p){return p.kat===k[0]&&!p.rabat}).slice(0,n)}
function listaKat(k,n){return '<ul class="lista-kat">'+nazwyKat(k,n).map(function(p){return '<li><a class="t-klient" href="produkt.html?id='+p.id+'">'+p.nazwa+'</a></li>'}).join('')+'</ul><a class="lista-kat__wszystkie t-nasz" href="kategoria.html?k='+k[0]+'">Zobacz całą kategorię'+ni('prawo')+'</a>'}
var nag=document.createElement('header');nag.className='naglowek';
function akcja(href,ikona,tekst,licznikId,licznik){return '<a class="akcja" href="'+href+'"'+(strona===href.replace('.html','')?' aria-current="page"':'')+'><span class="akcja__ikona">'+ni(ikona)+(licznikId?'<span class="licznik" id="'+licznikId+'"'+(licznik?'':' data-zero')+'>'+licznik+'</span>':'')+'</span><span class="akcja__tekst t-nasz">'+tekst+'</span></a>'}
function rysujNaglowek(){
  // belka (Grzegorz 8.12, ramka 24:183: „top baner do urozmaicenia i dopracowania”): trzy atuty z ikonami, po prawej pomoc i kontakt; na telefonie atuty zmieniają się co 4 s
  var BI={karta:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19M6 15h4"/>',zwrot:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',auto:'<path d="M2 7h11v9H2zM13 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>'};
  function bi(n){return '<svg class="ikona" viewBox="0 0 24 24" aria-hidden="true">'+BI[n]+'</svg>'}
  var belka='<div class="belka belka--v2"><div class="kontener"><ul class="belka__atuty" aria-label="Zakupy w FIU24">'+
    '<li class="belka__atut belka__atut--dostawa brak-tresci" data-brak="'+BRAK_PROG+'">'+bi('auto')+'<span class="t-nasz">Darmowa dostawa od <b>'+PROG+'&nbsp;zł</b></span></li>'+
    '<li class="belka__atut">'+bi('karta')+'<span class="t-nasz">Płatność BLIK, przelewem lub kartą</span></li>'+
    '<li class="belka__atut"><a href="zwroty.html">'+bi('zwrot')+'<span class="t-nasz">14 dni na zwrot</span></a></li></ul>'+
    '<nav class="belka__linki" aria-label="Pomoc"><a class="t-nasz" href="kontakt.html">Kontakt</a><a class="belka__mail t-klient" href="mailto:'+MAIL+'">'+ni('mail')+MAIL+'</a></nav></div></div>';
  var logo='<a class="logo" href="index.html" aria-label="FIU24, strona główna"><img src="img/fiu24-logo.svg" alt="FIU24 Farmacja i Uroda" width="134" height="52"></a>';
  var szukaj='<form class="szukaj" action="kategoria.html" role="search"><input type="search" name="q" aria-label="Szukaj produktu" placeholder="Czego szukasz?" class="t-nasz"><button type="submit" aria-label="Szukaj">'+(NAW==='A'?ik('szukaj'):ni('szukaj'))+'</button></form>';
  if(NAW==='A'){
    nag.dataset.nav='A';
    nag.innerHTML=belka+'<div class="kontener naglowek__rzad">'+
    '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="kategorie-pasek" aria-label="Menu kategorii">'+ik('menu')+'</button>'+logo+szukaj+
    '<a class="koszyk-link" href="koszyk.html" aria-label="Koszyk"><span class="koszyk-link__ikona">'+ik('koszyk')+'<span class="licznik" id="licznik">0</span></span><span class="koszyk-link__tekst t-nasz">Koszyk</span></a>'+
    '</div><nav class="kategorie-pasek" id="kategorie-pasek" aria-label="Kategorie"><div class="kontener"><ul>'+
    KAT.map(function(k){return '<li><a href="kategoria.html?k='+k[0]+'"'+(biez===k[0]?' aria-current="page"':'')+'>'+ik(KIK[k[0]])+'<span class="t-klient">'+k[1]+'</span></a></li>'}).join('')+
    '</ul></div></nav>';
    return}
  var u=ulub().length;
  var akcje='<div class="akcje">'+akcja('konto.html','konto','Konto')+akcja('ulubione.html','serce','Ulubione','licznik-ulubione',u)+akcja('koszyk.html','wozek','Koszyk','licznik',0)+'</div>';
  var link=function(k,w){var cur=biez===k[0]?' aria-current="page"':'';
    if(w==='D'||w==='F')return '<li><a href="kategoria.html?k='+k[0]+'"'+cur+'><span class="nav-foto"><img src="img/produkty/'+KFOTO[k[0]]+'.jpg" alt="" width="40" height="40"></span><span class="t-klient">'+k[1]+'</span></a></li>';
    if(w==='I')return '<li><a href="kategoria.html?k='+k[0]+'"'+cur+'><span class="t-klient">'+k[1]+'</span><span class="kafel-foto"><img src="img/produkty/'+KFOTO[k[0]]+'.jpg" alt="" width="36" height="36"></span></a></li>';
    if(w==='K')return '<li data-k="'+k[0]+'"><a href="kategoria.html?k='+k[0]+'"'+cur+'><span class="t-klient">'+k[1]+'</span></a><button class="nav-rozwin" type="button" aria-expanded="false" aria-controls="lr-'+k[0]+'" aria-label="Produkty: '+k[1]+'">'+ni('dol')+'</button><div class="rozwijana" id="lr-'+k[0]+'" hidden>'+listaKat(k,6)+'</div></li>';
    if(w==='H'||w==='M'||w==='N')return '<li data-k="'+k[0]+'"><a href="kategoria.html?k='+k[0]+'"'+cur+'>'+(w==='M'?'<span class="ik-kafel ik-kafel--jasny nav-ik">'+ik(KIK[k[0]])+'</span>':'')+'<span class="t-klient">'+k[1]+'</span></a><button class="nav-rozwin" type="button" aria-expanded="false" aria-controls="mega" aria-label="Produkty: '+k[1]+'">'+ni('dol')+'</button></li>';
    return '<li><a href="kategoria.html?k='+k[0]+'"'+cur+'><span class="t-klient">'+k[1]+'</span></a></li>'};
  var szuflada='<div class="szuflada" id="szuflada" hidden><div class="szuflada__glowa"><span class="t-nasz">Kategorie</span><button class="szuflada__zamknij" type="button" aria-label="Zamknij menu">'+ni('zamknij')+'</button></div><ul class="szuflada__lista">'+
    KAT.map(function(k){return '<li><a href="kategoria.html?k='+k[0]+'"'+(biez===k[0]?' aria-current="page"':'')+'>'+'<span class="ik-kafel ik-kafel--jasny nav-ik">'+ik(KIK[k[0]])+'</span>'+'<span class="t-klient">'+k[1]+'</span>'+ni('prawo')+'</a></li>'}).join('')+
    '<li class="szuflada__promo"><a href="kategoria.html?promo=1"'+(par.get('promo')?' aria-current="page"':'')+'><span class="ik-kafel ik-kafel--promo nav-ik">'+ni('metka')+'</span><span class="t-nasz">Promocje</span>'+ni('prawo')+'</a></li>'+
    '<li class="szuflada__krotkie"><a href="kategoria.html?krotkie=1"'+(par.get('krotkie')?' aria-current="page"':'')+'><span class="ik-kafel ik-kafel--krotkie nav-ik">'+ni('kalendarz')+'</span><span class="t-nasz">Krótkie daty</span>'+ni('prawo')+'</a></li>'+
    '</ul><ul class="szuflada__lista szuflada__lista--konto"><li><a href="konto.html">'+ni('konto')+'<span class="t-nasz">Konto</span></a></li><li><a href="ulubione.html">'+ni('serce')+'<span class="t-nasz">Ulubione</span></a></li><li><a href="kontakt.html">'+ni('mail')+'<span class="t-nasz">Kontakt</span></a></li></ul></div>';
  nag.dataset.nav=NAW;
  var mega='<div class="mega" id="mega" hidden><div class="kontener mega__w">'+(NAW==='G'?'<ul class="mega__kat">'+KAT.map(function(k){return '<li><a href="kategoria.html?k='+k[0]+'" data-k="'+k[0]+'"'+(biez===k[0]?' aria-current="page"':'')+'><span class="nav-foto"><img src="img/produkty/'+KFOTO[k[0]]+'.jpg" alt="" width="40" height="40"></span><span class="t-klient">'+k[1]+'</span>'+ni('prawo')+'</a></li>'}).join('')+'</ul>':'')+'<div class="mega__tresc"></div></div></div>';
  var kolumnyJ='<div class="mega mega--J" id="mega-j" hidden><div class="kontener"><ul class="kolumny-j">'+KAT.map(function(k){return '<li><a class="kolumny-j__glowa" href="kategoria.html?k='+k[0]+'"'+(biez===k[0]?' aria-current="page"':'')+'><span class="nav-foto"><img src="img/produkty/'+KFOTO[k[0]]+'.jpg" alt="" width="40" height="40"></span><span class="t-klient">'+k[1]+'</span></a>'+listaKat(k,4)+'</li>'}).join('')+'</ul></div></div>';
  var obsluga='<ul class="nawigacja__obsluga"><li><a class="t-nasz" href="o-nas.html">O nas</a></li><li><a class="t-nasz" href="zwroty.html">Zwroty</a></li><li><a class="t-nasz" href="kontakt.html">Kontakt</a></li></ul>';
  var pasek=NAW==='J'?kolumnyJ:NAW==='K'?'<div class="kontener nawigacja__w"><ul class="nawigacja__kat">'+KAT.map(function(k){return link(k,'K')}).join('')+'</ul>'+obsluga+'</div>':NAW==='G'?'<div class="kontener nawigacja__w"><button class="kat-przycisk" type="button" aria-expanded="false" aria-controls="mega">'+ni('siatka')+'<span class="t-nasz">Wszystkie kategorie</span>'+ni('dol')+'</button>'+
      '<ul class="nawigacja__skroty">'+KAT.map(function(k){return link(k,'G')}).join('')+'</ul></div>'+mega
    :'<div class="kontener"><ul>'+KAT.map(function(k){return link(k,NAW)}).join('')+(NAW==='N'?'<li data-k="promocje" class="nav-promo"><a href="kategoria.html?promo=1"'+(par.get('promo')?' aria-current="page"':'')+'><span class="t-nasz">Promocje</span></a><button class="nav-rozwin" type="button" aria-expanded="false" aria-controls="mega" aria-label="Produkty: Promocje">'+ni('dol')+'</button></li>'+
      '<li class="nav-krotkie"><a href="kategoria.html?krotkie=1"'+(par.get('krotkie')?' aria-current="page"':'')+'><span class="t-nasz">Krótkie daty</span></a></li>':'')+'</ul></div>'+(NAW==='H'||NAW==='M'||NAW==='N'?mega:'');
  nag.innerHTML=belka+'<div class="kontener naglowek__rzad">'+
    '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="szuflada" aria-label="Menu kategorii">'+ni('menu')+'</button>'+logo+(NAW==='J'?'<button class="kat-przycisk kat-przycisk--j" type="button" aria-expanded="false" aria-controls="mega-j">'+ni('menu')+'<span class="t-nasz">Kategorie</span>'+ni('dol')+'</button>':'')+szukaj+akcje+'</div>'+
    '<nav class="nawigacja nawigacja--'+NAW+' nawigacja--desktop" aria-label="Kategorie">'+pasek+'</nav>'+
    '<nav class="nawigacja nawigacja--D nawigacja--telefon" aria-label="Kategorie"><div class="kontener"><ul>'+'<li class="nav-krotkie-d"><a href="kategoria.html?krotkie=1"'+(par.get('krotkie')?' aria-current="page"':'')+'><span class="nav-foto">'+ni('kalendarz')+'</span><span class="t-nasz">Krótkie daty</span></a></li>'+KAT.map(function(k){return link(k,'D')}).join('')+'</ul></div></nav>'+szuflada+'<div class="szuflada-tlo" hidden></div>';
}
rysujNaglowek();
document.body.insertBefore(nag,document.body.firstChild);
function podepnijMenu(){
  var mb=nag.querySelector('.menu-btn');
  if(NAW==='A'){var pas=nag.querySelector('.kategorie-pasek');
    mb.addEventListener('click',function(){var o=pas.classList.toggle('otwarte');mb.setAttribute('aria-expanded',o)});return}
  var sz=nag.querySelector('.szuflada'),tlo=nag.querySelector('.szuflada-tlo');
  function pokaz(o){sz.hidden=!o;tlo.hidden=!o;mb.setAttribute('aria-expanded',o);document.documentElement.classList.toggle('bez-przewijania',o);if(o)sz.querySelector('a').focus();else mb.focus()}
  mb.addEventListener('click',function(){pokaz(sz.hidden)});
  sz.querySelector('.szuflada__zamknij').addEventListener('click',function(){pokaz(false)});
  tlo.addEventListener('click',function(){pokaz(false)});
  sz.addEventListener('keydown',function(e){if(e.key!=='Tab')return;var f=sz.querySelectorAll('a[href],button'),p=f[0],o=f[f.length-1];
    if(e.shiftKey&&document.activeElement===p){e.preventDefault();o.focus()}else if(!e.shiftKey&&document.activeElement===o){e.preventDefault();p.focus()}});
  nag._zamknij=function(){if(!sz.hidden)pokaz(false)};
}
podepnijMenu();
// panel rozwijany G i H: klik i klawiatura to baza, najechanie myszą tylko tam, gdzie mysz jest (hover:hover, pointer:fine)
function podepnijMega(){
  var mega=nag.querySelector('#mega');if(!mega)return;
  var tresc=mega.querySelector('.mega__tresc'),mysz=window.matchMedia('(hover:hover) and (pointer:fine)').matches,t=null,wyzw=null,otwartaK=null;
  function kat(id){for(var i=0;i<KAT.length;i++)if(KAT[i][0]===id)return KAT[i];return KAT[0]}
  function pokazKat(id){otwartaK=id;tresc.innerHTML=NAW==='N'?(id==='promocje'?megaPromoN():megaTrescN(kat(id))):NAW==='M'?megaTrescM(kat(id)):megaTresc(kat(id),NAW==='G'?4:6);
    nag.querySelectorAll('.mega__kat a').forEach(function(a){a.classList.toggle('aktywna',a.dataset.k===id)});
    nag.querySelectorAll('.nawigacja--desktop li[data-k]').forEach(function(li){var on=li.dataset.k===id;li.classList.toggle('otwarta',on);li.querySelector('.nav-rozwin').setAttribute('aria-expanded',on)})}
  function otworz(id,w){clearTimeout(t);pokazKat(id);mega.hidden=false;wyzw=w;if(NAW==='G')w.setAttribute('aria-expanded','true')}
  function zamknij(fokus){clearTimeout(t);if(mega.hidden)return;mega.hidden=true;otwartaK=null;
    nag.querySelectorAll('.nawigacja--desktop li.otwarta').forEach(function(li){li.classList.remove('otwarta');li.querySelector('.nav-rozwin').setAttribute('aria-expanded','false')});
    var kp=nag.querySelector('.kat-przycisk');if(kp)kp.setAttribute('aria-expanded','false');if(fokus&&wyzw)wyzw.focus()}
  nag._zamknijMega=function(){if(mega.hidden)return false;zamknij(true);return true};
  var nav=nag.querySelector('.nawigacja--desktop');
  if(NAW==='H'||NAW==='M'||NAW==='N'){
    nav.querySelectorAll('li[data-k]').forEach(function(li){var b=li.querySelector('.nav-rozwin');
      b.addEventListener('click',function(e){if(!mega.hidden&&otwartaK===li.dataset.k)zamknij(false);else{otworz(li.dataset.k,b);if(e.detail===0){var a=mega.querySelector('a[href]');if(a)a.focus()}}});
      if(mysz)li.addEventListener('mouseenter',function(){clearTimeout(t);t=setTimeout(function(){otworz(li.dataset.k,b)},mega.hidden?160:60)})})}
  else{var kp=nav.querySelector('.kat-przycisk');
    kp.addEventListener('click',function(){if(mega.hidden)otworz(biez||KAT[0][0],kp);else zamknij(false)});
    if(mysz)kp.addEventListener('mouseenter',function(){clearTimeout(t);t=setTimeout(function(){otworz(otwartaK||biez||KAT[0][0],kp)},160)});
    mega.querySelectorAll('.mega__kat a').forEach(function(a){
      a.addEventListener('focus',function(){pokazKat(a.dataset.k)});
      if(mysz)a.addEventListener('mouseenter',function(){pokazKat(a.dataset.k)})})}
  if(mysz){nav.addEventListener('mouseleave',function(){clearTimeout(t);t=setTimeout(function(){zamknij(false)},220)});
    mega.addEventListener('mouseenter',function(){clearTimeout(t)})}
  document.addEventListener('click',function(e){if(!mega.hidden&&!nav.contains(e.target))zamknij(false)});
  nav.addEventListener('focusout',function(e){if(e.relatedTarget&&!nav.contains(e.relatedTarget))zamknij(false)});
}
podepnijMega();
// J: przycisk Kategorie przy wyszukiwarce otwiera panel z 7 kolumnami; klik i klawiatura bazą, najechanie tylko przy myszy
(function(){if(NAW!=='J')return;var b=nag.querySelector('.kat-przycisk--j'),m=nag.querySelector('#mega-j'),nav=nag.querySelector('.nawigacja--desktop'),mysz=window.matchMedia('(hover:hover) and (pointer:fine)').matches,t=null;
  function ust(o,f){clearTimeout(t);m.hidden=!o;b.setAttribute('aria-expanded',o);if(!o&&f)b.focus()}
  b.addEventListener('click',function(){ust(m.hidden)});
  if(mysz){b.addEventListener('mouseenter',function(){clearTimeout(t);t=setTimeout(function(){ust(true)},160)});
    [b,m].forEach(function(el){el.addEventListener('mouseleave',function(){clearTimeout(t);t=setTimeout(function(){ust(false)},220)});el.addEventListener('mouseenter',function(){if(!m.hidden)clearTimeout(t)})})}
  document.addEventListener('click',function(e){if(!m.hidden&&e.target!==b&&!b.contains(e.target)&&!m.contains(e.target))ust(false)});
  m.addEventListener('focusout',function(e){if(e.relatedTarget&&!m.contains(e.relatedTarget)&&e.relatedTarget!==b)ust(false)});
  nag._zamknijMega=function(){if(m.hidden)return false;ust(false,true);return true}})();
// K: strzałka przy kategorii otwiera listę produktów pod tą kategorią
(function(){if(NAW!=='K')return;var mysz=window.matchMedia('(hover:hover) and (pointer:fine)').matches,t=null,otw=null;
  function zamk(f){clearTimeout(t);if(!otw)return;var li=otw;otw=null;li.classList.remove('otwarta');li.querySelector('.rozwijana').hidden=true;var b=li.querySelector('.nav-rozwin');b.setAttribute('aria-expanded','false');if(f)b.focus()}
  function otworz(li){clearTimeout(t);if(otw===li)return;zamk(false);otw=li;li.classList.add('otwarta');li.querySelector('.rozwijana').hidden=false;li.querySelector('.nav-rozwin').setAttribute('aria-expanded','true')}
  nag.querySelectorAll('.nawigacja--K li[data-k]').forEach(function(li){var b=li.querySelector('.nav-rozwin');
    b.addEventListener('click',function(){if(otw===li)zamk(false);else otworz(li)});
    li.addEventListener('focusout',function(e){if(e.relatedTarget&&!li.contains(e.relatedTarget)&&otw===li)zamk(false)});
    if(mysz){li.addEventListener('mouseenter',function(){clearTimeout(t);t=setTimeout(function(){otworz(li)},otw?40:160)});li.addEventListener('mouseleave',function(){clearTimeout(t);t=setTimeout(function(){zamk(false)},220)})}});
  document.addEventListener('click',function(e){if(otw&&!otw.contains(e.target))zamk(false)});
  nag._zamknijMega=function(){if(!otw)return false;zamk(true);return true}})();
// telefon (wszystkie poza A): nagłówek stały; w dół chowa pasek z e-mailem i kategorie, w górę je pokazuje (audyt 7.12)
(function(){if(NAW==='A')return;var mq=window.matchMedia('(max-width:960px)'),y0=window.scrollY,t=false;
  function wys(){if(mq.matches&&!nag.classList.contains('zwiniety-tel'))document.body.style.setProperty('--wys-nag',nag.offsetHeight+'px')}
  document.body.classList.add('nag-staly');wys();window.addEventListener('resize',wys);window.addEventListener('load',wys);
  window.addEventListener('scroll',function(){if(t)return;t=true;requestAnimationFrame(function(){var y=window.scrollY;
    if(mq.matches&&y>120&&y>y0+4)nag.classList.add('zwiniety-tel');else if(y<y0-4||y<=120)nag.classList.remove('zwiniety-tel');y0=y;t=false})},{passive:true});
  nag.addEventListener('focusin',function(e){var kl=false;try{kl=e.target.matches(':focus-visible')}catch(x){}if(kl)nag.classList.remove('zwiniety-tel')})})();
// L: pas kategorii chowa się przy przewijaniu w dół i wraca przy przewijaniu w górę (tylko desktop)
(function(){if(NAW!=='L')return;var y0=window.scrollY,t=false;
  window.addEventListener('scroll',function(){if(t)return;t=true;requestAnimationFrame(function(){var y=window.scrollY;
    if(y>160&&y>y0+4)nag.classList.add('zwiniety');else if(y<y0-4||y<=160)nag.classList.remove('zwiniety');y0=y;t=false})},{passive:true});
  nag.addEventListener('focusin',function(){nag.classList.remove('zwiniety')})})();
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;
  if(nag._zamknijMega&&nag._zamknijMega())return;
  if(nag._zamknij)nag._zamknij();
  var pas=nag.querySelector('.kategorie-pasek.otwarte');if(pas){pas.classList.remove('otwarte');var mb=nag.querySelector('.menu-btn');mb.setAttribute('aria-expanded','false');mb.focus()}});
// przełącznik wariantów nawigacji usunięty 8.12 (Grzegorz: „usuń to, zostaw N”)

// stopka (Grzegorz 8.12 11:21 „można dopracować stopkę, jest bardzo pusta”): obsługa klienta, konto, płatność i dostawa, „Do góry”.
// Dane firmy i e-mail od klienta co do znaku; płatności i dostawa jak w zamówieniu prototypu (przykład, operator i przewoźnicy do wyboru przez klienta)
var st=document.createElement('footer');st.className='stopka stopka--v2';
var SI={dostawa:'<path d="M3 6.5h11v9H3zM14 9.5h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>',karta:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',zwrot:'<path d="M4 10a8 8 0 1 1 2.3 5.7"/><path d="M4 4.5V10h5.5"/>',gora:'<path d="M12 19V5M6 11l6-6 6 6"/>',blik:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',bank:'<path d="M3.5 9.5 12 4l8.5 5.5M5 9.5v8M9.5 9.5v8M14.5 9.5v8M19 9.5v8M3.5 20h17"/>',paczkomat:'<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M12 3.5v17M3.5 9.5H12M3.5 15H12M12 12h8.5"/>',punkt:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',strzalka:'<path d="M5 12h14M13 6l6 6-6 6"/>',pdf:'<path d="M6.5 3h8l4 4v14h-12z"/><path d="M14.5 3v4h4M9.5 13h5M9.5 16.5h5"/>'};
function si(n){return '<svg class="ikona" viewBox="0 0 24 24" aria-hidden="true">'+SI[n]+'</svg>'}
function pasPoz(ik,tyt,pod){return '<div class="stopka__pas-poz"><span class="stopka__pas-ik ik-kafel">'+si(ik)+'</span><div class="stopka__pas-tresc"><h3 class="t-nasz">'+tyt+'</h3><p class="t-nasz">'+pod+'</p></div></div>'}
st.innerHTML='<div class="kontener"><div class="stopka__kol">'+
'<div class="stopka__firma"><img class="stopka__logo" src="img/fiu24-logo.svg" alt="FIU24 Farmacja i Uroda" width="124" height="48"><p class="t-klient">Farmacja Warszawska sp. z o.o.<br>Nip 5222683812<br>Adres Aleja Krakowska 110/114, 02-256 Warszawa</p>'+
'<a class="stopka__mail" href="mailto:'+MAIL+'"><span class="stopka__mail-ik">'+ni('mail')+'</span><span><span class="stopka__mail-nad t-nasz">Napisz do nas</span><span class="t-klient">'+MAIL+'</span></span></a></div>'+
'<div class="stopka__kategorie"><h3 class="t-nasz">Kategorie</h3><ul>'+KAT.map(function(k){return '<li><a class="t-klient" href="kategoria.html?k='+k[0]+'">'+k[1]+'</a></li>'}).join('')+
'<li><a class="t-nasz stopka__promo" href="kategoria.html?promo=1">Promocje</a></li><li><a class="t-nasz stopka__krotkie" href="kategoria.html?krotkie=1">Krótkie daty</a></li></ul></div>'+
'<div><h3 class="t-nasz">Informacje</h3><ul>'+
'<li><a class="t-nasz" href="o-nas.html">O nas</a></li><li><a class="t-nasz" href="program-lojalnosciowy.html">Program lojalnościowy</a></li><li><a class="t-nasz" href="kontakt.html">Kontakt</a></li><li><a class="t-nasz" href="regulamin.html">Regulamin</a></li>'+
'<li><a class="t-nasz" href="polityka-prywatnosci.html">Polityka prywatności</a></li><li><a class="t-nasz" href="zwroty.html">Zwroty i reklamacje</a></li><li><a class="t-nasz" href="assets/formularz-odstapienia.pdf" download>Formularz odstąpienia (PDF)</a></li></ul></div>'+
'<div><h3 class="t-nasz">Twoje zakupy</h3><ul>'+
'<li><a class="t-nasz" href="konto.html">Konto</a></li><li><a class="t-nasz" href="ulubione.html">Ulubione</a></li><li><a class="t-nasz" href="koszyk.html">Koszyk</a></li></ul></div></div>'+
'<div class="stopka__pas brak-tresci" data-brak="przykład do prototypu: płatności i dostawa jak w zamówieniu; operator płatności i przewoźnicy do wyboru przez klienta">'+
pasPoz('karta','Płatność online','Płacisz przy składaniu zamówienia.')+
pasPoz('dostawa','Dostawa','Wysyłka już od&nbsp;10,49&nbsp;zł.')+
pasPoz('zwrot','14 dni na zwrot','Bez podawania przyczyny.')+'</div>'+
'<div class="stopka__dol"><span class="t-nasz">© 2026 FIU24 Farmacja i Uroda</span><a class="stopka__gora t-nasz" href="#">Do góry'+si('gora')+'</a></div></div>';
document.body.appendChild(st);
st.querySelector('.stopka__gora').addEventListener('click',function(e){e.preventDefault();var r=window.matchMedia('(prefers-reduced-motion:reduce)').matches;window.scrollTo({top:0,behavior:r?'auto':'smooth'});var f=document.querySelector('.logo,a[href]');if(f)f.focus({preventScroll:true})});

// strona kategorii
if(strona==='kategoria'){
  var q=par.get('q'),k=KAT.filter(function(x){return x[0]===biez})[0];
  var h=document.getElementById('kat-tytul'),o=document.getElementById('kat-okruszek'),kr=document.getElementById('kat-ikona');
  if(q!==null&&q.trim()){h.textContent='Wyniki: „'+q.trim()+'”';h.className='t-nasz';o.textContent='Wyniki wyszukiwania';o.className='t-nasz';kr.innerHTML=ik('szukaj');document.title='Wyniki wyszukiwania · FIU24';}
  else if(par.get('krotkie')){h.textContent='Krótkie daty';h.className='t-nasz';o.textContent='Krótkie daty';o.className='t-nasz';kr.innerHTML=ni('kalendarz');document.title='Krótkie daty · FIU24';
    var gl=document.querySelector('.kategoria-glowa');if(gl)gl.insertAdjacentHTML('afterend','<p class="krotkie-info brak-tresci" data-brak="'+BRAK_KROTKIE+'"><svg class="ikona" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span class="t-nasz">Produkty z&nbsp;krótszym terminem ważności. Datę ważności podajemy na każdej karcie produktu.</span></p>')}
  else if(par.get('promo')){h.textContent='Promocje';h.className='t-nasz';o.textContent='Promocje';o.className='t-nasz';kr.innerHTML=ik('koszyk');document.title='Promocje · FIU24';}
  else if(!k){h.textContent='Wszystkie produkty';h.className='t-nasz';o.textContent='Wszystkie produkty';o.className='t-nasz';kr.innerHTML=ik('koszyk');document.title='Wszystkie produkty · FIU24';}
  else{h.textContent=k[1];o.textContent=k[1];kr.innerHTML=ik(KIK[k[0]]);document.title=k[1].charAt(0).toUpperCase()+k[1].slice(1)+' · FIU24';}
}

// baner ze slajdami: przewijanie z przyciągnięciem, kropki, strzałki
var tor=document.getElementById('baner-tor');
if(tor){
  var kr2=[].slice.call(document.querySelectorAll('.baner__kropki button')),sl=[].slice.call(tor.children),akt=0;
  function idz(i){akt=(i+sl.length)%sl.length;tor.scrollTo({left:sl[akt].offsetLeft-tor.offsetLeft,behavior:'smooth'})}
  kr2.forEach(function(b,i){b.addEventListener('click',function(){idz(i)})});
  document.querySelectorAll('.baner__strzalka').forEach(function(b){b.addEventListener('click',function(){idz(akt+ +b.dataset.kierunek)})});
  var t;tor.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(function(){
    akt=Math.round(tor.scrollLeft/tor.clientWidth);kr2.forEach(function(b,i){if(i===akt)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})},60)},{passive:true});
}

// produkty z ofert Allegro (js/produkty.js)
var PR=window.FIU_PRODUKTY||[],PRid={};PR.forEach(function(o){PRid[o.id]=o});
// Jedno dopasowanie dla podpowiedzi i pełnej listy wyników.
function normalizujSzukane(t){return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/[’']/g,'').trim()}
function pasujeSzukane(o,q){var tekst=normalizujSzukane(o.nazwa+' '+o.kat+' '+JSON.stringify(o.parametry||{}));return normalizujSzukane(q).split(/\s+/).every(function(w){return tekst.indexOf(w)>-1})}
(function(){
  var form=nag.querySelector('.szukaj'),input=form.querySelector('input'),active=-1;
  input.value=par.get('q')||'';
  input.setAttribute('role','combobox');input.setAttribute('aria-autocomplete','list');
  input.setAttribute('aria-expanded','false');input.setAttribute('aria-controls','szukaj-lista');input.autocomplete='off';
  var panel=document.createElement('div');panel.className='szukaj-panel';panel.hidden=true;
  panel.innerHTML='<p class="szukaj-panel__naglowek">Produkty w naszej ofercie</p><div id="szukaj-lista" role="listbox" aria-label="Podpowiedzi produktów"></div><p class="szukaj-panel__pomoc">↑ ↓ wybierz · Enter otwórz · Esc zamknij</p>';
  form.appendChild(panel);
  var lista=panel.querySelector('[role=listbox]'),status=document.createElement('span');status.className='sr-only';status.setAttribute('role','status');form.appendChild(status);
  function zamknij(){panel.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');active=-1}
  function opcje(){return lista.querySelectorAll('[role=option]')}
  function pokaz(){var q=input.value.trim();active=-1;input.removeAttribute('aria-activedescendant');
    if(q.length<2){zamknij();status.textContent='Wpisz co najmniej 2 znaki.';return}
    var wyniki=PR.filter(function(o){return pasujeSzukane(o,q)});
    lista.innerHTML=wyniki.slice(0,5).map(function(o,i){return '<a role="option" aria-selected="false" tabindex="-1" id="szukaj-opcja-'+i+'" class="szukaj-wynik" href="produkt.html?id='+o.id+'"><img src="'+o.foto+'" alt="" width="48" height="48"><span>'+esc(o.nazwa)+'</span><b>'+o.cena+'</b></a>'}).join('')+
      (wyniki.length?'<a role="option" aria-selected="false" tabindex="-1" id="szukaj-wszystkie" class="szukaj-wszystkie" href="kategoria.html?q='+encodeURIComponent(q)+'">Zobacz wszystkie wyniki ('+wyniki.length+') '+ni('prawo')+'</a>':'');
    panel.querySelector('.szukaj-panel__naglowek').textContent=wyniki.length?'Produkty w naszej ofercie':'Nie znaleźliśmy produktów';
    panel.querySelector('.szukaj-panel__pomoc').textContent=wyniki.length?'↑ ↓ wybierz · Enter otwórz · Esc zamknij':'Spróbuj innej nazwy lub marki.';
    status.textContent=wyniki.length?liczbaProd(wyniki.length)+'. Strzałkami wybierz podpowiedź.':'Brak wyników. Spróbuj innej nazwy.';
    panel.hidden=false;input.setAttribute('aria-expanded','true');
  }
  input.addEventListener('input',pokaz);input.addEventListener('focus',function(){if(input.value.trim().length>=2)pokaz()});
  input.addEventListener('keydown',function(e){
    if(e.isComposing)return;
    if(e.key==='Escape'){zamknij();return}
    if(e.key==='Tab'){zamknij();return}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(panel.hidden)pokaz();var opts=opcje();if(!opts.length)return;
      active=active<0?(e.key==='ArrowDown'?0:opts.length-1):(active+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length;
      opts.forEach(function(a,i){a.setAttribute('aria-selected',i===active)});input.setAttribute('aria-activedescendant',opts[active].id);opts[active].scrollIntoView({block:'nearest'});
    }else if(e.key==='Enter'&&!panel.hidden&&active>=0){e.preventDefault();opcje()[active].click()}
  });
  form.addEventListener('submit',function(e){if(input.value.trim().length<2){e.preventDefault();status.textContent='Wpisz co najmniej 2 znaki.';input.focus()}else zamknij()});
  form.addEventListener('focusout',function(e){if(!form.contains(e.relatedTarget))zamknij()});
  document.addEventListener('pointerdown',function(e){if(!form.contains(e.target))zamknij()});
})();

// pasy tematyczne (Grzegorz 8.12 11:21 „można jeszcze urozmaicić te banery, mają dużo wolnej przestrzeni”): karta polecanego produktu ze sceny i szybkie linki;
// cały pas dalej prowadzi do kategorii (klik poza linkami), właściwe linki to przycisk, szybkie linki i karta
document.querySelectorAll('.temat__polecany[data-polecany]').forEach(function(a){var o=PRid[a.dataset.polecany];if(!o){a.remove();return}
  a.setAttribute('aria-label','Polecamy: '+o.nazwa+', '+o.cena);
  a.innerHTML='<span class="temat__polecany-foto"><img src="'+o.foto+'" alt="" width="88" height="88" loading="lazy"></span><span class="temat__polecany-tekst"><span class="temat__polecany-nad t-nasz">Polecamy</span><span class="temat__polecany-nazwa t-klient">'+o.nazwa+'</span><span class="temat__polecany-cena t-klient">'+o.cena+'</span></span><span class="temat__polecany-str">'+ni('prawo')+'</span>'});
document.querySelectorAll('.temat[data-href]').forEach(function(el){el.addEventListener('click',function(e){if(e.target.closest('a,button'))return;location.href=el.dataset.href})});

function zl(t){return parseFloat(String(t).replace(/[^\d,]/g,'').replace(',','.'))||0}
function fzl(x){return x.toFixed(2).replace('.',',')+' zł'}
// krótkie daty (przykład): po 2 produkty bez promocji z każdej kategorii, przykładowe daty ważności
var KROTKIE={},KDATY=['01.2027','02.2027','03.2027'];
KAT.forEach(function(k,i){PR.filter(function(o){return o.kat===k[0]&&!o.rabat}).slice(2,4).forEach(function(o,j){KROTKIE[o.id]=KDATY[(i+j)%KDATY.length]})});
// rabat ilościowy: % dla ilości sztuk (0 = brak); produkty z promocją nie są objęte
function rabatIl(o,q){if(!o||o.rabat)return 0;var r=0;RABATY.forEach(function(x){if(q>=x[0])r=x[1]});return r}
function nastepnyProg(o,q){if(!o||o.rabat)return null;for(var i=0;i<RABATY.length;i++)if(q<RABATY[i][0])return RABATY[i];return null}
function cenaPoRabacie(o,q){return Math.round(zl(o.cena)*(100-rabatIl(o,q)))/100}
var MARKI=['Fresh Days','Presto','Activlab','BioGaia','Zdrovit','Triggy','Prima','Green Fresh','Pureo','Bebiko','Bebilon','Kindii','Mucovagin','Nanobiotic','Freshaki','Cleanic','Nayoma','Biovax','LOreal','Produkty Bonifraterskie','Karnosil','Dermena','Tisane','Himalaya','Rogers Labs','Magnez Skurcz','Nutrition','Aqua Wipes'];
function marka(o){var n=o.nazwa.toLowerCase().replace(/[’']/g,'');for(var i=0;i<MARKI.length;i++)if(n.indexOf(MARKI[i].toLowerCase())>-1)return MARKI[i]==='LOreal'?'L’Oréal':MARKI[i];return 'Inne'}
// cena jednostkowa z pojemności, wagi albo liczby sztuk w nazwie lub parametrach (przykład do prototypu)
function jednostkowa(o){var t=(o.nazwa+' '+JSON.stringify(o.parametry||{})).replace(/,/g,'.'),c=zl(o.cena),m;
  var mn=t.match(/(\d+)\s*x\s*(\d+(?:\.\d+)?)\s*(ml|g|szt)/i);
  if((m=t.match(/(\d+(?:\.\d+)?)\s*ml\b/i))){var ml=+m[1]*(mn&&/ml/i.test(mn[3])?+mn[1]:1);return ml?['1 l',c/ml*1000]:null}
  if((m=t.match(/(\d+(?:\.\d+)?)\s*(kg|g)\b/i))){var g=+m[1]*(m[2].toLowerCase()==='kg'?1000:1)*(mn&&/^g$/i.test(mn[3])?+mn[1]:1);return g?['1 kg',c/g*1000]:null}
  if((m=t.match(/(\d+)\s*(szt|tabl|kaps|kapsułek)/i))){var n=+m[1]*(mn&&/szt/i.test(mn[3])?+mn[1]:1);return n>1?['1 szt.',c/n]:null}
  return null}
// drugie zdjęcia w galerii: sceny z ImageGen, na których jest ten produkt (prototyp; prawdziwe zdjęcia dojdą z eksportem ofert)
var ZDJ_DOD={},ZSC={'img/hero/scena-tel-1.jpg':['18660802378','17807463298','18398663115'],'img/hero/scena-tel-2.jpg':['19057768762','19057730896','18063027065'],'img/hero/scena-tel-3.jpg':['9990704761','13950508359','17595352392'],
  'img/mega/kosmetyki.jpg':['18398663115','16604219609','17807463298'],'img/mega/chemia-gospodarcza.jpg':['17146346352','19057730896','18063027065'],'img/mega/zdrowie.jpg':['18767104208','17018045555','14464622697'],
  'img/mega/dom-i-ogrod.jpg':['18081104275','18081120396','16928484307'],'img/mega/dziecko.jpg':['18336293967','17140273676','14251372485'],'img/mega/higiena.jpg':['17484594771','18838800909','18560963846'],
  'img/mega/dla-zwierzat.jpg':['18608155046','18608196661','18608183356'],'img/mega/promocje.jpg':['19043716590','12648300178','16928530679']};
Object.keys(ZSC).forEach(function(f){ZSC[f].forEach(function(id){(ZDJ_DOD[id]=ZDJ_DOD[id]||[]).push(f)})});
// wariant w karcie: wielkość opakowania z nazwy oferty + cena jednostkowa (audyt a2: warianty wyglądały jak ta sama oferta)
function opakowanie(o){var m=o.nazwa.match(/(\d+\s*x\s*)?\d+(?:[.,]\d+)?\s*(ml|kg|g|sztuk|szt|tabl|kaps|kapsułek)\b\.?/i);if(!m)return '';
  return m[0].replace(/\s*x\s*/i,' × ').replace(/(\d)(ml|kg|g|szt|tabl|kaps)/i,'$1 $2').replace(/sztuk/i,'szt.').replace(/kapsułek/i,'kaps.').replace(/\b(szt|tabl|kaps)\b\.?/i,'$1.')}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function karta(o){
  var promo=!!o.rabat;
  var cena=promo?'<span class="karta__cena karta__cena--promo"><span class="t-klient">'+o.cena+'</span><b class="rabat t-klient">'+o.rabat+'</b></span><span class="karta__omnibus"><span class="t-nasz">Najniższa cena z&nbsp;30&nbsp;dni przed obniżką:</span> <span class="t-klient">'+o.cena30+'</span></span>'
    :'<span class="karta__cena t-klient">'+o.cena+'</span>';
  var ul=ulub().indexOf(o.id)>-1;
  return '<article class="karta"><button class="serduszko" type="button" data-ulubione="'+o.id+'" aria-pressed="'+ul+'" aria-label="Dodaj do ulubionych: '+esc(o.nazwa)+'">'+ni('serce')+'</button><a class="karta__link" href="produkt.html?id='+o.id+'">'+
    '<div style="position:relative"><div class="foto foto--zdjecie"><img src="'+o.foto+'" alt="" loading="lazy"></div>'+(promo?'<span class="plakietka t-nasz">Promocja</span>':KROTKIE[o.id]?'<span class="plakietka plakietka--krotka t-nasz brak-tresci" data-brak="'+BRAK_KROTKIE+'"><span class="pl-dl">Ważny </span>do '+KROTKIE[o.id]+'</span>':'')+'</div>'+
    '<div class="karta__opis"><span class="dostepnosc">'+ik('ok')+'<span class="t-nasz">Dostępny</span></span><h3 class="karta__nazwa t-klient">'+esc(o.nazwa)+'</h3>'+(function(){var w=opakowanie(o),j=jednostkowa(o);return w||j?'<span class="karta__wariant">'+(w?'<b class="t-klient">'+w+'</b>':'')+(j?'<span class="t-nasz">'+fzl(j[1])+'/'+j[0].replace('1 ','')+'</span>':'')+'</span>':''})()+cena+'</div></a>'+
    '<div class="karta__akcja"><div class="ilosc ilosc--mala"><button type="button" data-ilosc="-1" aria-label="Mniej">−</button><input value="1" inputmode="numeric" aria-label="Ilość"><button type="button" data-ilosc="1" aria-label="Więcej">+</button></div>'+
    '<button class="przycisk t-nasz" type="button" data-do-koszyka="'+o.id+'">'+ik('koszyk')+'<span>Do koszyka</span></button></div></article>';
}
function mix(){var kol=KAT.map(function(k){return PR.filter(function(o){return o.kat===k[0]})}),w=[];for(var i=0;i<12;i++)kol.forEach(function(l){if(l[i])w.push(l[i])});return w}
function napelnij(el,lista){var n=+el.dataset.limit||lista.length;el.querySelectorAll('.karta').forEach(function(x){x.remove()});el.insertAdjacentHTML('beforeend',lista.slice(0,n).map(karta).join(''))}
document.querySelectorAll('[data-produkty]').forEach(function(el){
  var t=el.dataset.produkty,lista=PR;
  if(t==='mix')lista=mix();
  else if(t==='kategoria'){var q=(par.get('q')||'').trim(),kz=KAT.some(function(x){return x[0]===biez});
    el.dataset.limit=PR.length;
    if(q.length===1)lista=[];
    else if(q)lista=PR.filter(function(o){return pasujeSzukane(o,q)});
    else if(par.get('krotkie'))lista=PR.filter(function(o){return KROTKIE[o.id]});
    else if(par.get('promo'))lista=PR.filter(function(o){return o.rabat});
    else if(kz)lista=PR.filter(function(o){return o.kat===biez});
    else{lista=PR;el.dataset.limit=PR.length}}
  else if(t==='promo')lista=PR.filter(function(o){return o.rabat});
  else if(t==='kat')lista=PR.filter(function(o){return o.kat===el.dataset.kat});
  else if(t==='ulubione'){var lu=ulub();lista=PR.filter(function(o){return lu.indexOf(o.id)>-1})}
  else if(t==='podobne'){var p=PRid[par.get('id')]||PR[0];lista=PR.filter(function(o){return o.kat===p.kat&&o.id!==p.id})}
  napelnij(el,lista);
  if(t==='ulubione'&&!lista.length){el.innerHTML='<div class="brak-wynikow"><h2 class="t-nasz">Nie masz jeszcze ulubionych produktów</h2><p class="t-nasz">Kliknij serce na zdjęciu produktu, żeby zapisać go na później.</p><p><a class="przycisk t-nasz" href="kategoria.html">Zobacz wszystkie produkty</a></p></div>'}
  if(t==='kategoria'&&!lista.length&&(par.get('q')||'').trim().length===1){el.innerHTML='<div class="brak-wynikow"><h2 class="t-nasz">Wpisz co najmniej 2 litery</h2><p class="t-nasz">Na przykład nazwę marki albo rodzaj produktu: „krem”, „żel”.</p></div>'}
  else if(t==='kategoria'&&!lista.length){var qq=(par.get('q')||'').trim();el.innerHTML='<div class="brak-wynikow"><h2 class="t-nasz">Nic nie znaleźliśmy dla „'+esc(qq)+'”</h2><p class="t-nasz">Sprawdź pisownię albo wybierz kategorię z menu.</p><p><a class="przycisk t-nasz" href="kategoria.html">Zobacz wszystkie produkty</a></p></div>'}
  if(t==='kategoria'){var st=document.querySelector('.stronicowanie');if(st)st.hidden=!lista.length}
  var lic=document.getElementById('kat-liczba');if(lic&&t==='kategoria'&&(par.get('q')||'').trim().length===1)lic.textContent='';else if(lic&&t==='kategoria'){var c=lista.length;lic.textContent=c+(c===1?' produkt':(c%10>=2&&c%10<=4&&(c%100<10||c%100>=20))?' produkty':' produktów')}
});
// filtr kategorii na stronie głównej
document.querySelectorAll('.chipy button').forEach(function(b,i){b.addEventListener('click',function(){
  b.parentNode.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');
  var el=document.querySelector('[data-produkty="mix"]');if(el){napelnij(el,i===0?mix():PR.filter(function(o){return o.kat===KAT[i-1][0]}));var kp=el.querySelector('.kafel-promo');if(kp)kp.hidden=i!==0}})});
// rzędy tematyczne na stronie głównej: strzałki przewijają tor o szerokość widoku, na końcach są nieaktywne
document.querySelectorAll('.rzad').forEach(function(r){var t=r.querySelector('.tor'),b=r.querySelectorAll('[data-tor]');if(!t)return;
  function stan(){var m=t.scrollWidth-t.clientWidth-2;b[0].disabled=t.scrollLeft<=2;b[1].disabled=t.scrollLeft>=m}
  b.forEach(function(x){x.addEventListener('click',function(){t.scrollBy({left:+x.dataset.tor*t.clientWidth*.9,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})});
  t.addEventListener('scroll',stan,{passive:true});addEventListener('resize',stan);stan()});
// karta produktu
if(strona==='produkt'){
  var p=PRid[par.get('id')]||PR[0];
  if(p){var kk=KAT.filter(function(k){return k[0]===p.kat})[0];
    document.title=p.nazwa+' · FIU24';
    document.getElementById('p-nazwa').innerHTML=esc(p.nazwa).replace(/ ([iwzaouIWZAOU]) /g,' $1&nbsp;').replace(/(\d) (ml|g|kg|l|szt\.?|sztuk|kaps\.?|kapsułek|tabl\.?)(?=[\s,.]|$)/gi,'$1&nbsp;$2');
    var ok=document.getElementById('p-okruszek'),la=ok.previousElementSibling.previousElementSibling;
    ok.textContent=p.nazwa;if(la&&kk){la.textContent=kk[1];la.href='kategoria.html?k='+kk[0]}
    // galeria z miniaturami (Grzegorz 8.12, ramka 24:183): miniatury pod zdjęciem, gdy zdjęć jest więcej niż 1
    var ZDJ=[{src:p.foto,alt:p.nazwa,typ:'packshot'}].concat((ZDJ_DOD[p.id]||[]).map(function(x){return {src:x,alt:p.nazwa+' w aranżacji',typ:'scena'}}));
    var gal=document.getElementById('p-galeria'),gi=0,znak=p.rabat?'<span class="plakietka t-nasz">Promocja</span>':KROTKIE[p.id]?'<span class="plakietka plakietka--krotka t-nasz">Krótka data</span>':'';
    gal.innerHTML='<div class="galeria__glowne'+(ZDJ.length>1?' brak-tresci" data-brak="drugie zdjęcie: scena z banera (ImageGen) z tym produktem; pozostałe zdjęcia produktu dojdą z eksportem ofert Allegro':'')+'"><button class="serduszko galeria__serce" type="button" data-ulubione="'+p.id+'" aria-pressed="'+(ulub().indexOf(p.id)>-1)+'" aria-label="Dodaj do ulubionych: '+esc(p.nazwa)+'">'+ni('serce')+'</button><div class="foto foto--zdjecie foto--duze" id="g-foto"><img src="'+ZDJ[0].src+'" alt="'+esc(ZDJ[0].alt)+'"></div>'+znak+
      (ZDJ.length>1?'<button class="galeria__strzalka galeria__strzalka--l" type="button" data-g="-1" aria-label="Poprzednie zdjęcie">'+ni('prawo')+'</button><button class="galeria__strzalka" type="button" data-g="1" aria-label="Następne zdjęcie">'+ni('prawo')+'</button><span class="galeria__licznik t-nasz" id="g-licznik">1 / '+ZDJ.length+'</span>':'')+'</div>'+
      (ZDJ.length>1?'<div class="galeria__miniatury" role="group" aria-label="Zdjęcia produktu">'+ZDJ.map(function(z,i){return '<button type="button" class="galeria__miniatura'+(z.typ==='scena'?' galeria__miniatura--scena':'')+'" data-gi="'+i+'" aria-label="Zdjęcie '+(i+1)+' z '+ZDJ.length+'" aria-pressed="'+(i===0)+'"><img src="'+z.src+'" alt="" loading="lazy"></button>'}).join('')+'</div>':'');
    function pokazZdj(i){gi=(i+ZDJ.length)%ZDJ.length;var f=document.getElementById('g-foto');f.classList.toggle('foto--scena',ZDJ[gi].typ==='scena');f.innerHTML='<img src="'+ZDJ[gi].src+'" alt="'+esc(ZDJ[gi].alt)+'">';
      gal.querySelectorAll('[data-gi]').forEach(function(b,j){b.setAttribute('aria-pressed',j===gi)});var l=document.getElementById('g-licznik');if(l)l.textContent=(gi+1)+' / '+ZDJ.length}
    gal.addEventListener('click',function(e){var b=e.target.closest('[data-gi]');if(b){pokazZdj(+b.dataset.gi);return}var a=e.target.closest('[data-g]');if(a)pokazZdj(gi+(+a.dataset.g))});
    var gx=null;gal.addEventListener('touchstart',function(e){gx=e.touches[0].clientX},{passive:true});gal.addEventListener('touchend',function(e){if(gx===null||ZDJ.length<2)return;var d=e.changedTouches[0].clientX-gx;if(Math.abs(d)>40)pokazZdj(gi+(d<0?1:-1));gx=null});
    // marka, cechy, cena jednostkowa
    var mk=marka(p),pm=document.getElementById('p-marka');if(pm&&mk!=='Inne'){pm.hidden=false;pm.textContent=mk;pm.href='kategoria.html?q='+encodeURIComponent(mk.replace('’',''))}
    var ce=document.getElementById('p-cechy'),pk=Object.keys(p.parametry||{}).slice(0,3);if(ce)ce.innerHTML=pk.map(function(k){return '<li><span class="t-klient">'+esc(k)+':</span> <b class="t-klient">'+esc(p.parametry[k])+'</b></li>'}).join('');
    var jd=jednostkowa(p),pj=document.getElementById('p-jednostkowa');if(jd&&pj){pj.hidden=false;pj.innerHTML='<span class="t-nasz">Cena za '+jd[0]+':</span> <span class="t-nasz">'+fzl(jd[1])+'</span>'}
    var su=document.querySelector('.kup__serce');if(su){su.dataset.ulubione=p.id;su.setAttribute('aria-pressed',ulub().indexOf(p.id)>-1);su.setAttribute('aria-label','Dodaj do ulubionych: '+p.nazwa)}
    document.getElementById('p-cena').innerHTML='<span class="kup__kwota t-klient'+(p.rabat?' kup__kwota--promo':'')+'">'+p.cena.replace(' zł','&nbsp;zł')+'</span>'+(p.rabat?'<b class="rabat t-klient">'+p.rabat+'</b>':'');
    document.getElementById('p-cena-przypieta').textContent=p.cena;
    if(p.rabat){var om=document.getElementById('p-omnibus');om.hidden=false;om.innerHTML='<span class="t-nasz">Najniższa cena z 30 dni przed obniżką:</span> <span class="t-klient">'+p.cena30+'</span>'}
    var pa=Object.keys(p.parametry||{});
    document.getElementById('p-parametry').innerHTML=pa.length?pa.map(function(k){return '<dt class="t-klient">'+esc(k)+'</dt><dd class="t-klient">'+esc(p.parametry[k])+'</dd>'}).join(''):'<dt class="t-nasz">Parametry dojdą z eksportem ofert</dt>';
    // Opis jest przypisany do konkretnego produktu; pozostałe karty zachowują placeholder.
    if(p.opis){var op=p.opis,ow=document.getElementById('p-wstep'),ot=document.getElementById('p-opis-tresc');
      ow.textContent=op.krotki;ow.hidden=false;
      document.querySelector('meta[name="description"]').setAttribute('content',op.krotki);
      ot.className='opis-produktu t-nasz';ot.removeAttribute('data-brak');
      ot.innerHTML='<div class="opis-produktu__wprowadzenie"><span class="opis-produktu__etykieta">O produkcie</span><h2>'+esc(op.tytul)+'</h2><p>'+esc(op.wstep)+'</p></div>'+
        '<section><h3>Co daje Twoim ustom?</h3><ul class="opis-produktu__korzysci">'+op.korzysci.map(function(k){return '<li>'+ik('ok')+'<span>'+esc(k)+'</span></li>'}).join('')+'</ul></section>'+
        '<section><h3>Wybrane składniki</h3><p>'+esc(op.skladniki)+'</p></section>'+
        '<section class="opis-produktu__stosowanie"><h3>Jak stosować?</h3><p>'+esc(op.stosowanie)+'</p></section>'+
        '<p class="opis-produktu__uwaga"><strong>Warto wiedzieć.</strong> '+esc(op.uwaga)+'</p>';
      document.getElementById('p-opis').open=true;
    }
    document.querySelectorAll('.kup [data-do-koszyka], .przypiety [data-do-koszyka]').forEach(function(b){b.setAttribute('data-do-koszyka',p.id)});
    var pd=document.getElementById('p-dostawa');if(pd)pd.dataset.id=p.id;
    if(KROTKIE[p.id]){var kd=document.getElementById('p-krotka');if(kd){kd.hidden=false;kd.innerHTML='<svg class="ikona" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span class="t-nasz">Krótka data: ważny do <b>'+KROTKIE[p.id]+'</b></span>'}}
    var rb=document.getElementById('p-rabaty'),pil=document.querySelector('.kup .ilosc input');
    if(rb&&!p.rabat){var c1=zl(p.cena);rb.hidden=false;
      rb.innerHTML='<p class="rabaty-il__tytul t-nasz"><svg class="ikona" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>Kupujesz więcej, płacisz mniej</p>'+
        '<div class="rabaty-il__progi" role="group" aria-label="Rabat ilościowy">'+[[1,0]].concat(RABATY).map(function(x){var c=Math.round(c1*(100-x[1]))/100,raz=Math.round(c*x[0]*100)/100;
          return '<button type="button" data-prog="'+x[0]+'" aria-pressed="false"><span class="rabaty-il__znak" aria-hidden="true"></span><span class="rabaty-il__foto"><img src="'+p.foto+'" alt="" width="40" height="40"></span>'+
            '<span class="rabaty-il__opis"><b class="t-nasz">'+(x[1]?x[0]+' opakowania':'1 opakowanie')+'</b><span class="rabaty-il__za t-nasz">'+fzl(c).replace(' zł','&nbsp;zł')+'/szt.'+(x[1]?'<span class="rabaty-il__za-minus">,&nbsp;−'+x[1]+'%</span>':'')+'</span></span>'+'<span class="rabaty-il__minus t-nasz"'+(x[1]?'>−'+x[1]+'%':' data-pusty>')+'</span>'+
            '<span class="rabaty-il__kwoty"><b class="rabaty-il__cena t-nasz">'+fzl(raz)+'</b>'+(x[1]?'<s class="t-nasz">'+fzl(c1*x[0])+'</s>':'')+'</span></button>'}).join('')+'</div>'+
        '<p class="rabaty-il__stan t-nasz" aria-live="polite"></p>';
      var rst=rb.querySelector('.rabaty-il__stan');
      var odswiezRabat=function(){var q=Math.max(1,+pil.value||1),r=rabatIl(p,q),nx=nastepnyProg(p,q);
        rb.querySelectorAll('[data-prog]').forEach(function(b,i,all){var od=+b.dataset.prog,nast=all[i+1]?+all[i+1].dataset.prog:Infinity;b.setAttribute('aria-pressed',q>=od&&q<nast)});
        var ps=document.getElementById('p-suma');if(ps)ps.innerHTML=q>1?'Razem za '+q+' szt.: <b>'+fzl(cenaPoRabacie(p,q)*q)+'</b>':'';
        rst.innerHTML=r?'Rabat '+r+'%: za '+q+' szt. zapłacisz <b>'+fzl(cenaPoRabacie(p,q)*q)+'</b> zamiast '+fzl(c1*q)+'.'+(nx?' Od '+nx[0]+' szt. rabat '+nx[1]+'%.':'')
          :'Dodaj jeszcze '+(nx[0]-q)+' szt., a&nbsp;każda będzie '+nx[1]+'%&nbsp;tańsza.'};
      rb.addEventListener('click',function(e){var b=e.target.closest('[data-prog]');if(!b)return;pil.value=b.dataset.prog;odswiezRabat()});
      document.querySelector('.kup .ilosc').addEventListener('click',function(){setTimeout(odswiezRabat,0)});
      pil.addEventListener('input',odswiezRabat);odswiezRabat()}
  }
}
// Koszyk w sesji przeglądarki; bez automatycznego dodawania produktów.
function poz(){try{return JSON.parse(sessionStorage.getItem('fiu-poz')||'{}')}catch(e){return {}}}
function zapiszPoz(o){sessionStorage.setItem('fiu-poz',JSON.stringify(o))}
var DOST={punkt:{n:'Paczkomat lub punkt odbioru',c:10.49},kurier:{n:'Kurier',c:10.49}},PLAT={blik:'BLIK',przelew:'Szybki przelew',karta:'Karta płatnicza'};
function wybDost(){var k=sessionStorage.getItem('fiu-dostawa');return DOST[k]?k:'punkt'}
function wybPlat(){var k=sessionStorage.getItem('fiu-platnosc');return PLAT[k]?k:'blik'}
function sumaProd(){var o=poz(),s=0;Object.keys(o).forEach(function(id){if(PRid[id])s+=zl(PRid[id].cena)*o[id]});return s}
function sumaRabatu(){var o=poz(),r=0;Object.keys(o).forEach(function(id){var p=PRid[id];if(p)r+=(zl(p.cena)-cenaPoRabacie(p,o[id]))*o[id]});return Math.round(r*100)/100}
function kosztDost(k){var s=sumaProd()-sumaRabatu();return s<=0?0:s>=PROG?0:DOST[k||wybDost()].c}
function doZaplaty(){var s=sumaProd();return s-sumaRabatu()+kosztDost()}
// Propozycje wynikają z katalogu i bieżącego koszyka, bez fikcyjnych danych o popularności.
function rysujPropozycje(){
  var sekcja=document.getElementById('koszyk-propozycje');if(!sekcja)return;
  var o=poz(),ids=Object.keys(o).filter(function(id){return PRid[id]}),po=sumaProd()-sumaRabatu(),brak=Math.max(0,PROG-po);
  sekcja.hidden=!ids.length;
  var licznik=document.getElementById('koszyk-ile');if(licznik)licznik.textContent=ilePoz()+' szt. w koszyku';
  if(!ids.length)return;
  // Uzupełnienia do kosmetyków, higieny i domu; nie dobieramy suplementów ani leków.
  var grupy=[['19080154207','19080133468'],['17807463298','18379474282'],['18637991765','14123176323','14098160287'],['17061299803','19057730896','19057768762']];
  var kat=ids.map(function(id){return PRid[id].kat}),wybrane=[];
  grupy.forEach(function(g){if(g.some(function(id){return !!o[id]}))g.forEach(function(id){if(PRid[id]&&!o[id]&&wybrane.indexOf(PRid[id])<0)wybrane.push(PRid[id])})});
  function dozwolony(p){return ['kosmetyki','higiena','chemia-gospodarcza','dom-i-ogrod'].indexOf(p.kat)>-1}
  var dostepne=PR.filter(function(p){return !o[p.id]&&dozwolony(p)});
  var pasujace=dostepne.filter(function(p){return kat.indexOf(p.kat)>-1}).sort(function(a,b){return zl(a.cena)-zl(b.cena)});
  pasujace.concat(dostepne).forEach(function(p){if(wybrane.length<4&&wybrane.indexOf(p)<0)wybrane.push(p)});
  document.getElementById('koszyk-cross').innerHTML=wybrane.slice(0,4).map(function(p){return '<div class="koszyk-polecany"><p class="koszyk-polecany__powod">'+(kat.indexOf(p.kat)>-1?'Uzupełnij swoje zakupy':'Przydatne na co dzień')+'</p>'+karta(p)+'</div>'}).join('');
  var upsell=ids.filter(function(id){return dozwolony(PRid[id])&&nastepnyProg(PRid[id],o[id])}).slice(0,2);
  var ups=document.getElementById('koszyk-upsell');ups.hidden=!upsell.length;
  document.getElementById('koszyk-upsell-lista').innerHTML=upsell.map(function(id){var p=PRid[id],q=o[id],nx=nastepnyProg(p,q),nowa=cenaPoRabacie(p,nx[0])*nx[0],roznica=nowa-cenaPoRabacie(p,q)*q;
    return '<article class="koszyk-okazja"><img src="'+p.foto+'" alt="" width="64" height="64"><div><span class="koszyk-etykieta">−'+nx[1]+'% przy '+nx[0]+' szt.</span><h3>'+esc(p.nazwa)+'</h3><p>Dobierz '+(nx[0]-q)+' szt. za <b>'+fzl(roznica)+'</b> więcej. Razem '+nx[0]+' szt. za '+fzl(nowa)+'.</p></div><button class="przycisk przycisk--jasny" type="button" data-do-koszyka="'+id+'" data-dodaj-ilosc="'+(nx[0]-q)+'" aria-label="Dobierz '+(nx[0]-q)+' szt.: '+esc(p.nazwa)+'">Dobierz '+(nx[0]-q)+' szt. '+ni('prawo')+'</button></article>';
  }).join('');
  var dost=document.getElementById('koszyk-domknij');dost.hidden=!brak;
  if(brak){var p=dostepne.filter(function(p){return zl(p.cena)+0.001>=brak}).sort(function(a,b){return zl(a.cena)-zl(b.cena)})[0];
    if(p){var doplata=zl(p.cena)-kosztDost();dost.innerHTML='<div class="koszyk-domknij__opis"><span class="koszyk-etykieta">Jedna przesyłka, więcej korzyści</span><h2>Do darmowej dostawy brakuje '+fzl(brak)+'</h2><p>Dodaj ten produkt, a dostawa będzie bezpłatna.'+(doplata>0?' Całe zamówienie wzrośnie tylko o <b>'+fzl(doplata)+'</b>.':' Całe zamówienie będzie tańsze o <b>'+fzl(-doplata)+'</b>.')+'</p></div><article class="koszyk-domknij__produkt"><a href="produkt.html?id='+p.id+'"><img src="'+p.foto+'" alt="" width="72" height="72"><span>'+esc(p.nazwa)+'<b>'+p.cena+'</b></span></a><button type="button" class="przycisk" data-do-koszyka="'+p.id+'" data-dodaj-ilosc="1">'+ik('koszyk')+'<span>Dodaj i zyskaj dostawę</span></button></article>';
    }else dost.hidden=true;
  }
}
function sumuj(){var s=sumaProd(),r=sumaRabatu(),po=s-r,d=kosztDost();document.querySelectorAll('.suma-produkty').forEach(function(x){x.textContent=fzl(s)});
  document.querySelectorAll('.rabat-il-suma').forEach(function(x){x.textContent='−'+fzl(r);x.closest('.wiersz').hidden=!r});
  document.querySelectorAll('.koszt-dostawy').forEach(function(x){x.textContent=po>=PROG?'Darmowa':fzl(d);x.classList.toggle('koszt-dostawy--darmowa',po>=PROG)});
  document.querySelectorAll('.wybor input[name=dostawa]').forEach(function(i){var c=i.closest('label').querySelector('.wybor__cena');if(c)c.textContent=po>=PROG?'Darmowa':fzl(DOST[i.value].c)});
  document.querySelectorAll('.suma-razem').forEach(function(x){x.textContent=fzl(po+d)});
  document.querySelectorAll('.punkty-zamowienie').forEach(function(x){x.textContent=punkty(po)+' pkt'});
  document.querySelectorAll('.pasek-dostawy:not(.pasek-dostawy--produkt)').forEach(function(el){var ok=po>=PROG,br=Math.max(0,PROG-po);el.classList.toggle('pasek-dostawy--ok',ok);el.hidden=!s;
    el.querySelector('.pasek-dostawy__tekst').innerHTML=ok?'<svg class="ikona" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16 10"/></svg>Masz darmową dostawę':'Brakuje Ci <b>'+fzl(br)+'</b> do darmowej dostawy';
    var t=el.querySelector('.pasek-dostawy__tor');t.setAttribute('aria-valuenow',Math.min(PROG,Math.round(po)));t.firstChild.style.width=Math.min(100,po/PROG*100)+'%'});
  document.querySelectorAll('.pozycja[data-id]').forEach(function(el){var p=PRid[el.dataset.id],q=poz()[el.dataset.id]||1,r2=rabatIl(p,q),nx=nastepnyProg(p,q),info=el.querySelector('.pozycja__rabat');if(!info)return;
    info.className='pozycja__rabat t-nasz'+(r2?' pozycja__rabat--jest':'');info.hidden=!r2&&!nx;
    info.innerHTML=r2?'Rabat ilościowy −'+r2+'%: '+fzl(cenaPoRabacie(p,q))+' za sztukę':nx?'Dodaj '+(nx[0]-q)+' szt., a zapłacisz '+nx[1]+'% mniej za każdą':''});rysujPropozycje()}
document.querySelectorAll('input[name=dostawa],input[name=platnosc]').forEach(function(i){var k=i.name==='dostawa'?wybDost():wybPlat();i.checked=i.value===k;
  i.addEventListener('change',function(){if(i.checked){sessionStorage.setItem('fiu-'+i.name,i.value);sumuj()}})});
var kl=document.getElementById('koszyk-lista');
function ilePoz(){var o=poz(),c=0;Object.keys(o).forEach(function(id){if(PRid[id])c+=o[id]});return c}
function stanPusty(){var pusty=!ilePoz();document.querySelectorAll('.podsumowanie .przycisk').forEach(function(b){if(pusty){b.setAttribute('aria-disabled','true');b.setAttribute('tabindex','-1')}else{b.removeAttribute('aria-disabled');b.removeAttribute('tabindex')}});
  var lz=document.getElementById('licznik');if(lz)lz.textContent=ilePoz()}
function rysujKoszyk(){if(!kl)return;var o=poz();kl.innerHTML=Object.keys(o).filter(function(id){return PRid[id]}).map(function(id){var p=PRid[id];
  return '<div class="pozycja" data-id="'+id+'"><div class="foto foto--zdjecie"><img src="'+p.foto+'" alt=""></div><div class="pozycja__opis"><a class="pozycja__nazwa t-klient" href="produkt.html?id='+id+'">'+esc(p.nazwa)+'</a><span class="pozycja__cena t-klient">'+p.cena+'</span><span class="pozycja__rabat t-nasz" hidden></span><button type="button" class="link-usun t-nasz" data-usun="'+id+'">Usuń</button></div>'+
  '<div class="ilosc"><button type="button" data-ilosc="-1" aria-label="Mniej">−</button><input value="'+o[id]+'" inputmode="numeric" aria-label="Ilość"><button type="button" data-ilosc="1" aria-label="Więcej">+</button></div></div>'}).join('')||'<div class="koszyk-pusty"><h2 class="t-nasz">Koszyk jest pusty</h2><p class="t-nasz">Dodaj produkty z kategorii albo skorzystaj z wyszukiwarki.</p><a class="przycisk t-nasz" href="kategoria.html">Zobacz wszystkie produkty</a></div>';sumuj();stanPusty()}
rysujKoszyk();sumuj();
// lista kupowanych pozycji w podsumowaniu zamówienia i płatności (audyt 7.12)
(function(){var cel=document.querySelector('aside.podsumowanie .suma-produkty, .krok-platnosci__karta .suma-produkty');if(!cel||!(strona==='zamowienie'||strona==='platnosc'))return;
  var o=poz(),ids=Object.keys(o).filter(function(id){return PRid[id]});if(!ids.length)return;var szt=ids.reduce(function(a,id){return a+o[id]},0);
  var d=document.createElement('details');d.className='pozycje-zam';if(ids.length<=3)d.open=true;
  d.innerHTML='<summary class="t-nasz">Twoje produkty ('+szt+' szt.)</summary><ul>'+ids.map(function(id){var p=PRid[id];return '<li><span class="pozycje-zam__nazwa t-klient">'+esc(p.nazwa)+'</span><span class="pozycje-zam__ile t-nasz">'+o[id]+' × <span class="t-klient">'+p.cena+'</span></span></li>'}).join('')+'</ul><a class="pozycje-zam__zmien t-nasz" href="koszyk.html">Zmień w koszyku</a>';
  var w=cel.closest('.wiersz');w.parentNode.insertBefore(d,w)})();
// ilość wpisana z klawiatury: zapis, suma i licznik
document.addEventListener('change',function(e){var i=e.target.closest('.pozycja .ilosc input');if(!i)return;var r=i.closest('.pozycja'),o=poz(),q=iloscPoprawna(i.value);i.value=q;o[r.dataset.id]=q;zapiszPoz(o);sumuj();stanPusty()});
// newsletter (prototyp): potwierdzenie po zapisie
var nl=document.getElementById('newsletter');if(nl)nl.addEventListener('submit',function(e){e.preventDefault();var ok=document.getElementById('newsletter-ok');if(ok){ok.hidden=false}nl.reset()});
document.addEventListener('click',function(e){var u=e.target.closest('[data-usun]');if(u){var o=poz();delete o[u.dataset.usun];zapiszPoz(o);rysujKoszyk()}
  var b=e.target.closest('.pozycja [data-ilosc]');if(b){setTimeout(function(){var r=b.closest('.pozycja'),o=poz();o[r.dataset.id]=iloscPoprawna(r.querySelector('input').value);zapiszPoz(o);sumuj();stanPusty()},0)}});

// koszyk: licznik i potwierdzenie
var licz=document.getElementById('licznik');licz.textContent=ilePoz();
function zeroLicz(){document.querySelectorAll('.akcja .licznik').forEach(function(x){x.toggleAttribute('data-zero',x.textContent==='0')})}
zeroLicz();new MutationObserver(zeroLicz).observe(nag,{subtree:true,childList:true,characterData:true});
// ulubione: serce na karcie, licznik w nagłówku, lista na ulubione.html
document.addEventListener('click',function(e){var b=e.target.closest('[data-ulubione]');if(!b)return;e.preventDefault();
  var l=ulub(),id=b.dataset.ulubione,i=l.indexOf(id),jest=i<0;if(jest)l.push(id);else l.splice(i,1);
  try{localStorage.setItem('fiu-ulubione',JSON.stringify(l))}catch(x){}
  document.querySelectorAll('[data-ulubione="'+id+'"]').forEach(function(x){x.setAttribute('aria-pressed',jest)});
  var lu=document.getElementById('licznik-ulubione');if(lu)lu.textContent=l.length;
  if(!jest&&strona==='ulubione'){var k=b.closest('.karta');if(k)k.remove();if(!l.length)location.reload()}});if(kl||strona==='zamowienie'||strona==='platnosc')stanPusty();
var toast=document.createElement('div');toast.className='toast';toast.setAttribute('role','status');
toast.innerHTML='<span class="t-nasz">Dodano do koszyka</span><a class="przycisk t-nasz" href="koszyk.html">Przejdź do koszyka</a>';
document.body.appendChild(toast);
// Jedna transakcja i blokada wszystkich wejść do koszyka na czas potwierdzenia.
var koszykZajety=false;
var stanKoszyka=document.createElement('div');stanKoszyka.className='koszyk-status';stanKoszyka.hidden=true;
stanKoszyka.setAttribute('role','status');stanKoszyka.innerHTML='<span class="spinner" aria-hidden="true"></span> Aktualizujemy koszyk…';document.body.appendChild(stanKoszyka);
function kontrolkiKoszyka(){return document.querySelectorAll('[data-do-koszyka],.pozycja button,.pozycja input,a[href="koszyk.html"],a[href="zamowienie.html"]')}
document.addEventListener('click',function(e){
  if(koszykZajety&&e.target.closest('[data-do-koszyka],[data-usun],.pozycja [data-ilosc],a[href="koszyk.html"],a[href="zamowienie.html"]')){e.preventDefault();e.stopImmediatePropagation()}
  else if(e.target.closest('.podsumowanie a[aria-disabled="true"]')){e.preventDefault();e.stopImmediatePropagation()}
},true);
document.addEventListener('click',function(e){var b=e.target.closest('[data-do-koszyka]');if(!b||koszykZajety)return;e.preventDefault();
  var id=b.dataset.doKoszyka;if(!PRid[id])return;
  var il=b.parentNode.querySelector('.ilosc input')||(b.closest('.przypiety')?document.querySelector('.kup .ilosc input'):null);
  var q=b.dataset.dodajIlosc?iloscPoprawna(b.dataset.dodajIlosc):iloscPoprawna(il&&il.value);if(il)il.value=q;
  var o=poz(),html=b.innerHTML,stany=[],zKlawiatury=e.detail===0;koszykZajety=true;
  kontrolkiKoszyka().forEach(function(x){stany.push([x,x.disabled,x.getAttribute('aria-disabled')]);if('disabled' in x)x.disabled=true;else x.setAttribute('aria-disabled','true')});
  b.classList.add('dodawanie');b.setAttribute('aria-busy','true');b.innerHTML='<span class="spinner" aria-hidden="true"></span><span>Dodaję…</span>';
  document.body.classList.add('koszyk-zajety');nag.querySelector('a[href="koszyk.html"]').setAttribute('aria-busy','true');stanKoszyka.lastChild.textContent=' Aktualizujemy koszyk…';stanKoszyka.hidden=false;
  var obszar=document.querySelector('.koszyk-zawartosc');if(obszar){obszar.setAttribute('aria-busy','true');obszar.inert=true}
  function odblokuj(){koszykZajety=false;document.body.classList.remove('koszyk-zajety');stanKoszyka.hidden=true;
    stany.forEach(function(x){if('disabled' in x[0])x[0].disabled=x[1];if(x[2]===null)x[0].removeAttribute('aria-disabled');else x[0].setAttribute('aria-disabled',x[2])});
    b.innerHTML=html;b.classList.remove('dodawanie','dodano');b.removeAttribute('aria-busy');nag.querySelector('a[href="koszyk.html"]').removeAttribute('aria-busy');
    if(obszar){obszar.removeAttribute('aria-busy');obszar.inert=false}
  }
  try{o[id]=iloscPoprawna((o[id]||0)+q);zapiszPoz(o)}catch(err){odblokuj();toast.querySelector('span').textContent='Nie udało się zapisać koszyka. Spróbuj ponownie.';toast.classList.add('widoczny');return}
  setTimeout(function(){
    b.classList.remove('dodawanie');b.classList.add('dodano');b.innerHTML=ik('ok')+'<span>Dodano!</span>';licz.textContent=ilePoz();
    stanKoszyka.lastChild.textContent=' Produkt dodany do koszyka';
  },350);
  setTimeout(function(){
    var fokus=document.activeElement===b||!!(obszar&&obszar.contains(b));
    odblokuj();if(kl)rysujKoszyk();else{sumuj();stanPusty()}pasekProduktu();
    if(zKlawiatury&&!kl&&b.isConnected)b.focus({preventScroll:true});
    if(fokus&&kl){var w=kl.querySelector('[data-id="'+id+'"] .pozycja__nazwa');if(w)w.focus({preventScroll:true})}
    toast.querySelector('span').textContent='Dodano '+q+' szt. do koszyka';toast.classList.add('widoczny');clearTimeout(window._t);window._t=setTimeout(function(){toast.classList.remove('widoczny')},3500);
  },850);
});
function iloscPoprawna(v){var q=Number(v);return Number.isFinite(q)?Math.max(1,Math.floor(q)||1):1}

// ilość
document.addEventListener('click',function(e){var b=e.target.closest('[data-ilosc]');if(!b)return;var i=b.parentNode.querySelector('input');i.value=iloscPoprawna((+i.value||1)+(+b.dataset.ilosc));setTimeout(pasekProduktu,0)});

// Runda 01 (8.12.2026, Grzegorz): na karcie produktu pasek darmowej dostawy jak w koszyku, podpowiedź liczby sztuk
// z rabatem ilościowym, która domyka próg (upselling), i punkty programu lojalnościowego. Liczby to przykłady (brak-tresci).
function punkty(kw){return Math.floor(kw*PKT_ZL+1e-9)}
var OK_IK='<svg class="ikona" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16 10"/></svg>';
function pasekProduktu(){var el=document.getElementById('p-dostawa'),p=el&&PRid[el.dataset.id];if(!p)return;
  var il=document.querySelector('.kup .ilosc input'),q=Math.max(1,+(il&&il.value)||1),ten=cenaPoRabacie(p,q)*q,po=sumaProd()-sumaRabatu(),ok=po>=PROG,zTym=!ok&&po+ten>=PROG;
  el.classList.toggle('pasek-dostawy--ok',ok||zTym);
  el.querySelector('.pasek-dostawy__tekst').innerHTML=ok?OK_IK+'Masz darmową dostawę':zTym?OK_IK+(q>1?'Z&nbsp;tymi '+q+' szt.':'Z&nbsp;tym produktem')+' masz darmową dostawę':'Do darmowej dostawy brakuje Ci <b>'+fzl(PROG-po-ten)+'</b>';
  var t=el.querySelector('.pasek-dostawy__tor'),w=Math.min(PROG,po+(ok?0:ten));t.setAttribute('aria-valuenow',Math.round(w));t.firstChild.style.width=Math.min(100,w/PROG*100)+'%';
  // upselling: najmniejsza liczba sztuk do 6, przy której koszyk z tym produktem przekracza próg
  var pp=el.querySelector('.pasek-dostawy__podpowiedz'),n=0;if(!ok&&!zTym)for(var k=q+1;k<=6;k++){if(po+cenaPoRabacie(p,k)*k>=PROG){n=k;break}}
  var nx=!ok&&!zTym&&!n?nastepnyProg(p,q):null;
  if(n){var r=rabatIl(p,n);pp.dataset.ilosc=n;pp.innerHTML='Weź '+n+' szt.'+(r?': '+r+'%&nbsp;taniej za każdą i':', a&nbsp;masz')+' darmową dostawę';pp.hidden=false}
  else if(nx){pp.dataset.ilosc=nx[0];pp.innerHTML='Weź '+nx[0]+' szt.: '+nx[1]+'%&nbsp;taniej za każdą, bliżej darmowej dostawy';pp.hidden=false}
  else pp.hidden=true;
  var pt=document.getElementById('p-punkty-tekst');if(pt)pt.innerHTML='Za '+(q>1?q+' szt.':'ten produkt')+' dostaniesz <b>'+punkty(ten)+'&nbsp;pkt</b> w&nbsp;programie lojalnościowym. <a href="program-lojalnosciowy.html">Jak to działa</a>'}
document.addEventListener('click',function(e){var b=e.target.closest('.pasek-dostawy__podpowiedz');if(!b)return;var i=document.querySelector('.kup .ilosc input');if(!i)return;
  i.value=b.dataset.ilosc;i.dispatchEvent(new Event('input',{bubbles:true}));pasekProduktu();i.focus()});
(function(){var i=document.querySelector('.kup .ilosc input');if(i)i.addEventListener('input',pasekProduktu)})();
pasekProduktu();

// przypięty przycisk na karcie produktu
var przyp=document.querySelector('.przypiety'),kup=document.getElementById('kup');
if(przyp&&kup&&'IntersectionObserver' in window){document.body.classList.add('ma-przypiety');
  new IntersectionObserver(function(w){przyp.classList.toggle('widoczny',!w[0].isIntersecting&&w[0].boundingClientRect.top<0)}).observe(kup);}

// błędy pól pojawiają się przy wysłaniu; wyjście z pola tylko je zdejmuje, a miejsce po komunikacie zostaje,
// żeby przycisk pod formularzem nie przeskoczył w chwili dotknięcia (audyt 7.12)
function blad(b,m){if(!b)return;if(!m&&b.textContent&&!b.style.minHeight)b.style.minHeight=b.offsetHeight+'px';b.textContent=m}
// faktura i NIP z sumą kontrolną
var fv=document.getElementById('faktura');
if(fv){fv.addEventListener('change',function(){document.getElementById('pola-faktury').classList.toggle('ukryte',!fv.checked)});
}
  // NIP sprawdza formularz zamówienia (sprawdzPole, nipOk) przy wysłaniu i po poprawce

// zamówienie: sprawdzanie pól i zgody, potem atrapa płatności i potwierdzenie
var fz=document.getElementById('form-zamowienie');
function nipOk(v){var d=v.replace(/\D/g,''),w=[6,5,7,2,3,4,5,6,7];if(d.length!==10)return false;var s=0;for(var i=0;i<9;i++)s+=w[i]*+d[i];return s%11===+d[9]}
if(fz){
  var KOM={imie:'Wpisz imię.',nazwisko:'Wpisz nazwisko.',email:'Wpisz adres e-mail.',telefon:'Wpisz numer telefonu.',ulica:'Wpisz ulicę i numer.',kod:'Wpisz kod pocztowy.',miasto:'Wpisz miejscowość.',nip:'Wpisz NIP.',firma:'Wpisz nazwę firmy.','adres-firmy':'Wpisz adres firmy.'};
  function sprawdzPole(i){var v=i.value.trim(),m='';
    if(!v)m=KOM[i.id]||'Uzupełnij to pole.';
    else if(i.id==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))m='Sprawdź adres e-mail, np. jan@poczta.pl.';
    else if(i.id==='telefon'&&v.replace(/\D/g,'').length<9)m='Numer telefonu ma 9 cyfr.';
    else if(i.id==='kod'&&!/^\d{2}-?\d{3}$/.test(v))m='Kod pocztowy w formacie 00-000.';
    else if(i.id==='nip'&&!nipOk(v))m='Sprawdź NIP: 10 cyfr, suma kontrolna się nie zgadza.';
    i.setAttribute('aria-invalid',m?'true':'false');blad(document.getElementById(i.id+'-blad'),m);return !m}
  function polaDoSprawdzenia(){var l=[].slice.call(fz.querySelectorAll('input[required]:not([type=checkbox])'));if(fv&&fv.checked)l=l.concat([].slice.call(fz.querySelectorAll('[data-faktura]')));return l}
  fz.querySelectorAll('.pole input').forEach(function(i){i.addEventListener('blur',function(){if(i.getAttribute('aria-invalid')==='true')if(i.required||(i.hasAttribute('data-faktura')&&fv.checked)){sprawdzPole(i);odswiezBledy()}})});
  function odswiezBledy(){var bl=document.getElementById('bledy');if(!bl||bl.hidden)return;var ile=fz.querySelectorAll('[aria-invalid=true]').length;
    if(!bl.style.minHeight)bl.style.minHeight=bl.offsetHeight+'px';bl.classList.toggle('bledy-podsumowanie--ok',!ile);bl.setAttribute('role',ile?'alert':'status');
    bl.textContent=!ile?'Gotowe, możesz złożyć zamówienie.':ile===1?'Popraw 1 pole oznaczone na czerwono.':'Popraw pola oznaczone na czerwono ('+ile+').'}
  var zg=document.getElementById('regulamin'),zgB=document.getElementById('regulamin-blad'),zgL=document.getElementById('zgoda-regulamin');
  function sprawdzZgode(){var ok=zg.checked;zg.setAttribute('aria-invalid',ok?'false':'true');zgL.classList.toggle('zgoda--blad',!ok);blad(zgB,ok?'':'Zaznacz akceptację regulaminu, żeby złożyć zamówienie.');return ok}
  zg.addEventListener('change',function(){if(zg.getAttribute('aria-invalid')==='true'){sprawdzZgode();odswiezBledy()}});
  fz.addEventListener('submit',function(e){e.preventDefault();
    if(!ilePoz())return;
    var zle=polaDoSprawdzenia().filter(function(i){return !sprawdzPole(i)}),zgOk=sprawdzZgode(),bl=document.getElementById('bledy');
    var ile=zle.length+(zgOk?0:1);
    if(ile){bl.hidden=false;bl.classList.remove('bledy-podsumowanie--ok');bl.setAttribute('role','alert');bl.textContent=ile===1?'Popraw 1 pole oznaczone na czerwono.':'Popraw pola oznaczone na czerwono ('+ile+').';(zle[0]||zg).focus();return}
    bl.hidden=true;
    var d=new Date(),nr='FIU-'+String(d.getFullYear()).slice(2)+('0'+(d.getMonth()+1)).slice(-2)+('0'+d.getDate()).slice(-2)+'-'+(1000+Math.floor(Math.random()*9000));
    sessionStorage.setItem('fiu-zam',JSON.stringify({nr:nr,email:document.getElementById('email').value.trim(),dostawa:wybDost(),platnosc:wybPlat(),kwota:fzl(doZaplaty())}));
    location.href='platnosc.html'});
}
if(strona==='platnosc'||strona==='potwierdzenie'){var zam={};try{zam=JSON.parse(sessionStorage.getItem('fiu-zam')||'{}')}catch(e){}
  if(!zam.nr){location.replace('koszyk.html')}
  else if(strona==='platnosc'&&zam.oplacone){location.replace('potwierdzenie.html')}
  else if(strona==='platnosc'&&!ilePoz()){location.replace('koszyk.html')}
  else if(strona==='platnosc'){document.getElementById('pl-nr').textContent=zam.nr;
    var dk=DOST[zam.dostawa]?zam.dostawa:'punkt',pk=PLAT[zam.platnosc]?zam.platnosc:'blik';
    document.getElementById('pl-dostawa').textContent='Dostawa: '+DOST[dk].n;document.getElementById('pl-metoda').textContent=PLAT[pk];
    var pb=document.getElementById('pl-blik'),bi=document.getElementById('blik'),bb=document.getElementById('blik-blad'),zp=document.getElementById('zaplac');
    if(pk==='blik'){pb.hidden=false;bi.focus();bi.addEventListener('input',function(){if(bi.value.replace(/\D/g,'').length===6){bi.setAttribute('aria-invalid','false');bb.textContent=''}})}else zp.textContent=pk==='karta'?'Przejdź do płatności kartą':'Przejdź do banku';
    zp.addEventListener('click',function(){if(pk==='blik'){var v=bi.value.replace(/\D/g,'');if(v.length!==6){bi.setAttribute('aria-invalid','true');bb.textContent='Wpisz 6 cyfr kodu BLIK z aplikacji banku.';bi.focus();return}}
      zam.kwota=document.querySelector('.suma-razem').textContent;zam.oplacone=true;sessionStorage.setItem('fiu-zam',JSON.stringify(zam));zapiszPoz({});sessionStorage.setItem('fiu-koszyk',0);location.href='potwierdzenie.html'})}
  else{document.getElementById('pt-nr').textContent=zam.nr;if(zam.email)document.getElementById('pt-mail').textContent='Potwierdzenie wyślemy na adres '+zam.email+'.';
    var ps=document.getElementById('pt-podsum');if(ps&&zam.kwota&&DOST[zam.dostawa]){ps.textContent='Zapłacono '+zam.kwota+' ('+PLAT[zam.platnosc]+'). Dostawa: '+DOST[zam.dostawa].n.toLowerCase()+'.';ps.hidden=false}}}


// filtry na liście kategorii (Grzegorz 8.12, ramka 24:183: „nie widzę filtrów”). Marka z nazwy oferty: pole marki dojdzie z eksportem ofert.
if(strona==='kategoria'){(function(){
  var el=document.querySelector('[data-produkty="kategoria"]'),ft=document.getElementById('filtry-tresc');if(!el||!ft)return;
  var q=(par.get('q')||'').trim();if(q.length===1){document.querySelector('.kat-uklad').classList.add('kat-uklad--bez-filtrow');return}
  var kz=KAT.some(function(x){return x[0]===biez}),baza;
  if(q)baza=PR.filter(function(o){return pasujeSzukane(o,q)});
  else if(par.get('krotkie'))baza=PR.filter(function(o){return KROTKIE[o.id]});
  else if(par.get('promo'))baza=PR.filter(function(o){return o.rabat});
  else if(kz)baza=PR.filter(function(o){return o.kat===biez});
  else baza=PR.slice();
  if(!baza.length){document.querySelector('.kat-uklad').classList.add('kat-uklad--bez-filtrow');return}
  var F={kat:[],marka:[],oferta:[],od:'',do:''},sort=document.getElementById('sortuj');
  var OFERTY=[['promo','W promocji',function(o){return !!o.rabat}],['krotka','Krótka data',function(o){return !!KROTKIE[o.id]}],['ilosc','Taniej przy 2+ szt.',function(o){return !o.rabat}]];
  var ceny=baza.map(function(o){return zl(o.cena)}),cmin=Math.floor(Math.min.apply(0,ceny)),cmax=Math.ceil(Math.max.apply(0,ceny));
  function pasuje(o,bez){
    if(bez!=='kat'&&F.kat.length&&F.kat.indexOf(o.kat)<0)return false;
    if(bez!=='marka'&&F.marka.length&&F.marka.indexOf(marka(o))<0)return false;
    if(bez!=='oferta'&&F.oferta.length&&!F.oferta.every(function(k){return OFERTY.filter(function(x){return x[0]===k})[0][2](o)}))return false;
    var c=zl(o.cena);if(F.od!==''&&F.do!==''&&+F.od>+F.do)return true;if(F.od!==''&&c<+F.od)return false;if(F.do!==''&&c>+F.do)return false;return true}
  var ZW={},ROZ={};
  function grupa(id,tyt,opcje,otw){return '<details class="filtr" data-filtr="'+id+'" '+(ZW[id]?'':'open')+'><summary class="t-nasz">'+tyt+'</summary><div class="filtr__opcje" data-grupa="'+id+'">'+opcje+'</div></details>'}
  function opcja(g,v,t,n,cls){var on=F[g].indexOf(v)>-1;return '<label class="filtr__opcja'+(n||on?'':' filtr__opcja--pusta')+'"><input type="checkbox" value="'+esc(v)+'"'+(on?' checked':'')+(n||on?'':' disabled')+'><span class="filtr__znak" aria-hidden="true"></span><span class="filtr__nazwa '+(cls||'t-nasz')+'">'+t+'</span><span class="filtr__ile">'+n+'</span></label>'}
  function rysujFiltry(){
    var h='';
    if(!kz){var kk=KAT.filter(function(k){return baza.some(function(o){return o.kat===k[0]})});
      if(kk.length>1)h+=grupa('kat','Kategoria',kk.map(function(k){return opcja('kat',k[0],k[1],baza.filter(function(o){return o.kat===k[0]&&pasuje(o,'kat')}).length,'t-klient')}).join(''),true)}
    h+=grupa('oferta','Oferta',OFERTY.filter(function(x){return baza.some(x[2])}).map(function(x){return opcja('oferta',x[0],x[1],baza.filter(function(o){return x[2](o)&&pasuje(o,'oferta')}).length)}).join(''),true);
    h+='<details class="filtr" data-filtr="cena" '+(ZW.cena?'':'open')+'><summary class="t-nasz">Cena</summary><div class="filtr__cena"><label><span class="t-nasz">od</span><input type="text" inputmode="decimal" autocomplete="off" aria-label="Cena od, zł" data-cena="od" placeholder="'+cmin+'" value="'+String(F.od).replace('.',',')+'"><span aria-hidden="true">zł</span></label><span aria-hidden="true">–</span><label><span class="t-nasz">do</span><input type="text" inputmode="decimal" autocomplete="off" aria-label="Cena do, zł" data-cena="do" placeholder="'+cmax+'" value="'+String(F.do).replace('.',',')+'"><span aria-hidden="true">zł</span></label></div>'+
      '<div class="filtr__progi">'+[[0,10],[10,30],[30,cmax]].filter(function(x){return x[0]<cmax&&x[1]>cmin}).map(function(x){var t=x[0]===0?'do '+x[1]+' zł':x[1]===cmax?'od '+x[0]+' zł':x[0]+'–'+x[1]+' zł',on=F.od===(x[0]?String(x[0]):'')&&F.do===(x[1]===cmax?'':String(x[1]))&&(F.od!==''||F.do!=='');return '<button type="button" class="filtr__prog" data-prog-ceny="'+x[0]+','+x[1]+'" aria-pressed="'+on+'">'+t+'</button>'}).join('')+'</div></details>';
    var mk={};baza.forEach(function(o){var m=marka(o);mk[m]=1});var ml=Object.keys(mk).sort(function(a,b){return a==='Inne'?1:b==='Inne'?-1:a.localeCompare(b,'pl')});
    if(ml.length>1)h+='<div class="brak-tresci" data-brak="marka odczytana z nazwy oferty Allegro; pole marki dojdzie z eksportem ofert">'+grupa('marka','Marka',ml.map(function(m,i){return opcja('marka',m,esc(m),baza.filter(function(o){return marka(o)===m&&pasuje(o,'marka')}).length,'t-klient')}).join(''),true)+'</div>';
    var bl=F.od!==''&&F.do!==''&&+F.od>+F.do;
    h=h.replace('</div><div class="filtr__progi">','</div>'+(bl?'<p class="filtr__blad" role="alert">Cena „od” jest wyższa niż „do”. Popraw zakres, do tego czasu nie filtrujemy po cenie.</p>':'')+'<div class="filtr__progi">');
    ft.innerHTML=h;
    ft.querySelectorAll('details[data-filtr]').forEach(function(d){d.addEventListener('toggle',function(){ZW[d.dataset.filtr]=!d.open})});
    ft.querySelectorAll('.filtr__opcje').forEach(function(g){var l=g.querySelectorAll('.filtr__opcja');if(l.length>8&&!ROZ[g.dataset.grupa]){l.forEach(function(x,i){if(i>=6)x.classList.add('filtr__opcja--ukryta')});g.insertAdjacentHTML('beforeend','<button type="button" class="filtr__wiecej t-nasz" data-wiecej>Pokaż wszystkie ('+l.length+')</button>')}})}
  function lista(){var l=baza.filter(function(o){return pasuje(o)}),s=sort.value;
    if(s==='cena-r')l.sort(function(a,b){return zl(a.cena)-zl(b.cena)});else if(s==='cena-m')l.sort(function(a,b){return zl(b.cena)-zl(a.cena)});else if(s==='nazwa')l.sort(function(a,b){return a.nazwa.localeCompare(b.nazwa,'pl')});return l}
  function aktywne(){var a=[];F.kat.forEach(function(v){a.push(['kat',v,KAT.filter(function(k){return k[0]===v})[0][1]])});F.oferta.forEach(function(v){a.push(['oferta',v,OFERTY.filter(function(x){return x[0]===v})[0][1]])});
    F.marka.forEach(function(v){a.push(['marka',v,v])});if(F.od!==''||F.do!=='')a.push(['cena','',(((F.od!==''&&+F.od>0)?'od '+F.od+' zł':'')+((F.od!==''&&+F.od>0)&&F.do!==''?' ':'')+(F.do!==''?'do '+F.do+' zł':''))||'od 0 zł']);return a}
  function odswiez(){var l=lista(),a=aktywne();el.dataset.limit=l.length;napelnij(el,l);
    if(!l.length)el.innerHTML='<div class="brak-wynikow"><h2 class="t-nasz">Brak produktów dla wybranych filtrów</h2><p class="t-nasz">Zmień zakres ceny albo odznacz część filtrów.</p><p><button class="przycisk t-nasz" type="button" data-filtry-wyczysc>Wyczyść filtry</button></p></div>';
    var lic=document.getElementById('kat-liczba');if(lic)lic.textContent=liczbaProd(l.length);
    document.getElementById('filtry-pokaz').textContent=l.length?'Pokaż '+liczbaProd(l.length):'Brak produktów';
    var fl=document.getElementById('filtry-licznik');fl.hidden=!a.length;fl.textContent=a.length;
    document.getElementById('aktywne-filtry').innerHTML=a.map(function(x){return '<button type="button" class="aktywny-filtr" data-usun-filtr="'+x[0]+'|'+esc(x[1])+'" aria-label="Usuń filtr: '+esc(x[2])+'">'+esc(x[2])+ni('zamknij')+'</button>'}).join('')+(a.length>1?'<button type="button" class="aktywne-filtry__wyczysc t-nasz" data-filtry-wyczysc>Wyczyść wszystkie</button>':'');
    var st=document.querySelector('.stronicowanie');if(st)st.hidden=!l.length;rysujFiltry()}
  ft.addEventListener('change',function(e){var i=e.target;if(i.dataset.cena){var v=String(i.value).replace(',','.').trim();F[i.dataset.cena]=v===''||isNaN(+v)?'':String(Math.max(0,Math.round(+v*100)/100));odswiez();var ni2=ft.querySelector('[data-cena="'+i.dataset.cena+'"]');if(ni2)ni2.focus();return}
    var g=i.closest('[data-grupa]');if(!g)return;var t=F[g.dataset.grupa],v=i.value;if(i.checked){if(t.indexOf(v)<0)t.push(v)}else t.splice(t.indexOf(v),1);odswiez();var n=ft.querySelector('[data-grupa="'+g.dataset.grupa+'"] input[value="'+v.replace(/"/g,'\\"')+'"]');if(n)n.focus()});
  ft.addEventListener('click',function(e){var b=e.target.closest('[data-prog-ceny]');if(b){var x=b.dataset.progCeny.split(',');if(b.getAttribute('aria-pressed')==='true'){F.od='';F.do=''}else{F.od=x[0]==='0'?'':x[0];F.do=x[1]===String(cmax)?'':x[1]}odswiez();var nb=ft.querySelector('[data-prog-ceny="'+x.join(',')+'"]');if(nb)nb.focus();return}
    var w=e.target.closest('[data-wiecej]');if(w){var gr=w.parentNode,pierwsza=gr.querySelector('.filtr__opcja--ukryta input');ROZ[gr.dataset.grupa]=1;gr.querySelectorAll('.filtr__opcja--ukryta').forEach(function(x){x.classList.remove('filtr__opcja--ukryta')});w.remove();if(pierwsza)pierwsza.focus()}});
  sort.addEventListener('change',odswiez);
  document.addEventListener('click',function(e){var u=e.target.closest('[data-usun-filtr]');if(u){var x=u.dataset.usunFiltr.split('|');if(x[0]==='cena'){F.od='';F.do=''}else F[x[0]].splice(F[x[0]].indexOf(x[1]),1);odswiez();var nast=document.querySelector('.aktywny-filtr');(nast||(getComputedStyle(fo).display!=='none'?fo:document.getElementById('kat-tytul'))).focus();return}
    if(e.target.closest('[data-filtry-wyczysc]')){var wf=fp.contains(e.target);F.kat=[];F.marka=[];F.oferta=[];F.od='';F.do='';odswiez();if(!wf)(getComputedStyle(fo).display!=='none'?fo:document.getElementById('kat-tytul')).focus()}});
  // telefon: filtry w wysuwanym panelu
  var fp=document.getElementById('filtry'),fo=document.getElementById('filtry-otworz'),tlo=document.querySelector('.filtry-tlo');
  // panel na telefonie jest oknem modalnym: reszta strony inert, Tab krąży w panelu
  function tloInert(on){var w=[].slice.call(document.body.children).filter(function(x){return x.tagName!=='SCRIPT'&&x.id!=='tresc'&&!x.classList.contains('toast')&&!x.classList.contains('filtry-tlo')});
    w=w.concat([].slice.call(document.querySelectorAll('#tresc .okruszki,#tresc .kategoria-glowa,#tresc .kat-lista,#tresc .krotkie-info')));w.forEach(function(x){if(on)x.setAttribute('inert','');else x.removeAttribute('inert')})}
  function otworzF(){fp.classList.add('filtry--otwarte');tlo.hidden=false;fo.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';fp.setAttribute('role','dialog');fp.setAttribute('aria-modal','true');tloInert(true);fp.focus()}
  function zamknijF(){if(!fp.classList.contains('filtry--otwarte'))return;fp.classList.remove('filtry--otwarte');tlo.hidden=true;fo.setAttribute('aria-expanded','false');document.body.style.overflow='';fp.removeAttribute('role');fp.removeAttribute('aria-modal');tloInert(false);fo.focus()}
  fp.addEventListener('keydown',function(e){if(e.key!=='Tab'||!fp.classList.contains('filtry--otwarte'))return;var f=[].filter.call(fp.querySelectorAll('button,input:not([disabled]),summary,a[href]'),function(x){return x.offsetParent!==null});if(!f.length)return;
    var a0=f[0],a1=f[f.length-1];if(e.shiftKey&&(document.activeElement===a0||document.activeElement===fp)){e.preventDefault();a1.focus()}else if(!e.shiftKey&&document.activeElement===a1){e.preventDefault();a0.focus()}});
  fo.addEventListener('click',otworzF);document.addEventListener('click',function(e){if(e.target.closest('[data-filtry-zamknij]'))zamknijF()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')zamknijF()});
  addEventListener('resize',function(){if(innerWidth>960)zamknijF()});
  odswiez();
})()}

// belka na telefonie i tablecie: jeden atut naraz, przełączanie strzałkami (bez samoczynnej zmiany; audyt a7-r1)
(function(){var u=document.querySelector('.belka__atuty');if(!u)return;var li=u.children,i=0;
  u.insertAdjacentHTML('beforebegin','<button class="belka__strzalka belka__strzalka--l" type="button" data-belka="-1" aria-label="Poprzednia informacja">'+ni('prawo')+'</button>');
  u.insertAdjacentHTML('afterend','<button class="belka__strzalka" type="button" data-belka="1" aria-label="Następna informacja">'+ni('prawo')+'</button>');
  u.setAttribute('aria-live','polite');
  function ust(){[].forEach.call(li,function(x,j){x.classList.toggle('belka__atut--aktywny',j===i)})}
  document.querySelectorAll('[data-belka]').forEach(function(b){b.addEventListener('click',function(){i=(i+(+b.dataset.belka)+li.length)%li.length;ust()})});
  var sx=null,sy=null;u.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});u.addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(d)>30&&Math.abs(d)>1.5*Math.abs(dy)){i=(i+(d<0?1:-1)+li.length)%li.length;ust()}sx=null});
  ust()})();
})();
