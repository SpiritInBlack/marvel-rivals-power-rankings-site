
window.SITE_NAV={
 rel:window.ASSET_BASE,page:window.SITE_PAGE,        /* what each page says of itself (_html) */
 ext:(location.protocol==='file:')?'.html':'',
 url:function(k,id){var R=this.rel,E=this.ext;
  if(k==='home'||k==='heroes')return E?R+'index.html':(R||'./');
  if(k==='hero')return R+'heroes/'+encodeURIComponent(id)+E;
  if(k==='players')return R+'players/'+(E?'index.html':'');
  if(k==='player')return R+'players/'+encodeURIComponent(id)+E;
  if(k==='maps')return R+'maps'+E;if(k==='leaderboard')return R+'leaderboard'+E;
  if(k==='hall')return R+'hall-of-fame'+E;if(k==='teammates')return R+'teammates'+E;
  if(k==='changelog')return R+'changelog'+E;
  return E?R+'index.html':(R||'./');},
 go:function(k,id,hash){this.leaving=true;location.href=this.url(k,id)+(hash||'');},
 lensHash:function(m){return (m&&m!=='qm')?'#'+m:'';},
 profHash:function(m,to){var l=this.lensHash(m);return to?(l?l+'/':'#')+to:l;},
 canon:function(h){var P=this.page,d=function(s){try{return decodeURIComponent(s);}catch(e){return s;}};
  var m=/^#([hp])-([^/]+)(?:\/(qm|comp))?$/.exec(h);
  if(m){var own=(m[1]==='h'&&(P.kind==='hero')&&m[2]===P.id)||(m[1]==='p'&&P.kind==='player'&&d(m[2])===P.id);
   if(own)return this.lensHash(m[3]);return h;}
  m=/^#p-([^/]+)(?:\/(qm|comp))?\/trophies$/.exec(h);
  if(m&&P.kind==='player'&&d(m[1])===P.id)return this.profHash(m[2],'trophies');
  if(P.kind==='players'){if(h==='#p')return '';if(h==='#p/comp')return '#comp';}
  if(P.kind==='home'){if(h==='#h')return '';if(h==='#h/comp')return '#comp';}
  if(P.kind==='leaderboard'){m=/^#l(?:\/(qm|comp))?$/.exec(h);if(m)return this.lensHash(m[1]);
   m=/^#l\/(qm|comp)\/(.+)$/.exec(h);if(m)return '#'+m[1]+'/'+m[2];}
  if(P.kind==='maps'){if(h==='#m')return '';if(h==='#m/comp')return '#comp';}
  if(P.kind==='teammates'&&h==='#t')return '';
  if(P.kind==='hall'&&h==='#f')return '';
  if(P.kind==='changelog'&&h==='#c')return '';
  return h;},
 expand:function(h){var P=this.page,t=/^#(?:(qm|comp)\/)?trophies$/.exec(h),l;
  if(t&&P.kind==='player')return '#p-'+encodeURIComponent(P.id)+'/'+(t[1]||'qm')+'/trophies';
  if(P.kind==='leaderboard'&&(l=/^#(qm|comp)\/(.+)$/.exec(h)))return '#l/'+l[1]+'/'+l[2];
  l=(h==='#comp'||h==='#qm')?h.slice(1):null;
  if(l===null)return h;
  if(P.kind==='hero')return '#h-'+P.id+'/'+l;
  if(P.kind==='player')return '#p-'+encodeURIComponent(P.id)+'/'+l;
  if(P.kind==='leaderboard')return '#l/'+l;
  if(P.kind==='home')return l==='comp'?'#h/comp':'#h';
  if(P.kind==='players')return l==='comp'?'#p/comp':'#p';
  if(P.kind==='maps')return l==='comp'?'#m/comp':'#m';
  return h;},
 home:function(){var P=this.page;
  if(P.kind==='home')return '#h';
  if(P.kind==='hero')return '#h-'+P.id;
  if(P.kind==='player')return '#p-'+encodeURIComponent(P.id);
  if(P.kind==='players')return '#p';
  return {maps:'#m',leaderboard:'#l',hall:'#f',teammates:'#t',changelog:'#c'}[P.kind]||'';},
 target:function(h){var d=function(s){try{return decodeURIComponent(s);}catch(e){return s;}};
  if(h==='#p'||h==='#p/comp')return {kind:'players',id:null};
  if(h==='#h'||h==='#h/comp')return {kind:'home',id:null};
  if(h.lastIndexOf('#h-',0)===0)return {kind:'hero',id:h.slice(3).split('/')[0]};
  if(h.lastIndexOf('#p-',0)===0)return {kind:'player',id:d(h.slice(3).split('/')[0])};
  if(h==='#m'||h==='#m/comp'||h.lastIndexOf('#m-',0)===0)return {kind:'maps',id:null};
  if(h==='#l'||h.lastIndexOf('#l/',0)===0)return {kind:'leaderboard',id:null};
  if(h==='#f'||h.lastIndexOf('#f/',0)===0||h.lastIndexOf('#fg/',0)===0||h.lastIndexOf('#fb/',0)===0)return {kind:'hall',id:null};
  if(h==='#t'||h.lastIndexOf('#t-',0)===0||h.lastIndexOf('#tp-',0)===0)return {kind:'teammates',id:null};
  if(h==='#c')return {kind:'changelog',id:null};
  return null;},
 has:function(t){var S=this,g=function(i){return !!document.getElementById(i);};
  if(t.kind==='home')return g('hero-home');
  if(t.kind==='hero')return g('panel-'+t.id)||g('tpl-'+t.id);
  if(t.kind==='player')return g('pp-'+t.id)||g('tpl-pp-'+t.id);
  if(t.kind==='players')return S.page.kind==='players';
  var ids={maps:'maps-mode',leaderboard:'leaderboard-mode',hall:'hall-mode',teammates:'teammates-mode',changelog:'changelog-mode'};
  var el=document.getElementById(ids[t.kind]);return !!(el&&el.children.length);},
 install:function(){var S=this;
  var h=location.hash;
  if(h){var t=S.target(h);if(t&&!S.has(t)){
   var sg=h.split('/'),to=(t.kind==='player'&&sg.length>1&&sg[sg.length-1]==='trophies')?'trophies':'',
    lm=(to&&sg.length===2)?'qm':sg[1];
   var lens=(t.kind==='hero'||t.kind==='player'||t.kind==='home')?S.profHash(lm,to):(t.kind==='players'?S.lensHash(h.slice(3)):h);
   location.replace(S.url(t.kind,t.id)+lens);S.left=true;return;}}
  var on=window.MEANT&&window.MEANT(S);if(on&&on!==location.pathname){location.replace(on+location.search+h);S.left=true;return;}
  if(h&&S.expand(h)!==h)history.replaceState(null,'',location.pathname+location.search+S.expand(h));
  function hl(){return S.lensHash(typeof _heroMode!=='undefined'?_heroMode:'qm');}
  function pl(m){return S.lensHash(m);}
  window.addEventListener('pageshow',function(){S.leaving=false;});
  var _hp=window._hpush;window._hpush=function(x){var c=S.canon(x);
   if(S.leaving)return;
   if(c!==''){return _hp(c);}
   if(_navRestoring||!location.hash)return;
   var u=location.pathname+location.search;
   history.pushState(null,'',u);};
  var _sh=window.showHero;window.showHero=function(slug,btn){
   if(document.getElementById('panel-'+slug)||document.getElementById('tpl-'+slug))return _sh(slug,btn);
   S.go('hero',slug,hl());};
  var _hh=window.heroHome;window.heroHome=function(){if(document.getElementById('hero-home'))return _hh();S.go('home',null,hl());};
  var _sp=window.showPlayer;window.showPlayer=function(ps,to){
   if(document.getElementById('pp-'+ps)||document.getElementById('tpl-pp-'+ps))return _sp(ps,to);
   S.go('player',ps,S.profHash(typeof pmode==='function'?pmode():'qm',to));};
  var _ro=window.rosterOpen;window.rosterOpen=function(){if(S.page.kind==='players')return _ro();S.go('players',null,pl(typeof pmode==='function'?pmode():'qm'));};
  var _sap=window.showActivePanel;window.showActivePanel=function(ps,mode){
   if(document.getElementById('pp-'+ps)||document.getElementById('tpl-pp-'+ps))return _sap(ps,mode);
   if(S.page.kind==='players')return;
   S.go('player',ps,pl(mode));};
  var _sm=window.showMode;window.showMode=function(m,btn){
   var ids={heroes:'heroes-mode',players:'players-mode',maps:'maps-mode',leaderboard:'leaderboard-mode',hall:'hall-mode',teammates:'teammates-mode',changelog:'changelog-mode'};
   var el=document.getElementById(ids[m]);
   if(m==='players'&&S.page.axis!=='players'){S.go('players',null,S.page.axis==='heroes'?hl():'');return;}
   if(el&&el.children.length)return _sm(m,btn);
   if(m==='heroes')S.go('home',null,'');else S.go(m,null,'');};
  document.addEventListener('click',function(e){
   if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!e.target||!e.target.closest)return;
   var a=e.target.closest('a[href^="#"]'),to=a&&a.getAttribute('href'),t=a&&S.target(to);
   if(!t||t.kind==='hero'||t.kind==='player'||t.kind==='players'||S.has(t))return;
   e.preventDefault();e.stopPropagation();S.go(t.kind,null,to);},true);
  var _rh=window.routeHash;window.routeHash=function(){var h=location.hash,x=h?S.expand(h):S.home();
   if(!S.home()&&!S.target(h))return;                /* 404.html: the single page has no address for it, and would show its first hero */
   if(x&&x!==h)history.replaceState(null,'',location.pathname+location.search+x);
   try{return _rh();}finally{if(h)S.after();
    else if(location.hash)history.replaceState(null,'',location.pathname+location.search);}};
  var P=S.page,mb=document.getElementById('mode-'+P.axis);
  _navRestoring=true;
  try{
   if(P.axis!=='heroes'&&mb){var own=document.getElementById({players:'players-mode',maps:'maps-mode',
    leaderboard:'leaderboard-mode',hall:'hall-mode',teammates:'teammates-mode',changelog:'changelog-mode'}[P.axis]);
    if(own)own.style.display='none';_sm(P.axis,mb);}
   if(P.kind==='hero')_sh(P.id,document.getElementById('tab-'+P.id));
   if(P.kind==='home')_hh();
   if(P.kind==='players'&&typeof rosterView==='function')rosterView(true);
  }finally{_navRestoring=false;}
  window.scrollTo(0,0);
 },
 after:function(){var c=this.canon(location.hash);
  if(c!==location.hash)history.replaceState(null,'',location.pathname+location.search+c);}
};
window.PSLUG={"SpiritInBlack":"spiritinblack","Unknown Melody":"unknownmelody","YOLOSOLOFOLO":"yolosolofolo","Yaanaa":"yaanaa","Abencoa":"abencoa","Tobei":"tobei","MiidMiike":"miidmiike","Fɑy t":"fɑyt","BreezyBBB":"breezybbb","Raferoni":"raferoni","kennykwguchi":"kennykwguchi","Pein Shun":"peinshun","ana_nevermore":"ananevermore","LaserG":"laserg","Noggin Goblin":"noggingoblin","McTrips":"mctrips","LaggerNoob":"laggernoob","PlanetMarrz":"planetmarrz","LivingLahnie":"livinglahnie","Ropery":"ropery","Souptekh":"souptekh","mjdp2":"mjdp2","BeebISeeU":"beebiseeu","Vipers Kiss":"viperskiss","Gingee":"gingee","Fitzz":"fitzz","HeyJustCallMeZ":"heyjustcallmez","ProjektEclipse":"projekteclipse","Zаuber":"zаuber","Bosbos":"bosbos","Poppa_Panda":"poppapanda","MrsDextra":"mrsdextra","BlondeFrostyTV":"blondefrostytv","Freycism":"freycism","Thatelahguy":"thatelahguy","aCatinaBox":"acatinabox","VexusJan":"vexusjan","Enigma9k":"enigma9k","FU3G0.xX":"fu3g0xx","Enstinkque":"enstinkque","Alluris":"alluris","alucure":"alucure","Dei":"dei","Sagittarius":"sagittarius","Taisen":"taisen","Thicccsation":"thicccsation","Pluto880 TTV":"pluto880ttv","Juute":"juute","Meinteil23":"meinteil23","Pagi":"pagi","jonah.tn":"jonahtn","kThreat":"kthreat","ILoveDraphs":"ilovedraphs","MilesNotMorale":"milesnotmorale","M_Philli":"mphilli","DaNerdyBae_TTV":"danerdybaettv","Sunfyrre":"sunfyrre","Cho":"cho","KB Mon Ami":"kbmonami","Edtrawl":"edtrawl","NoMoreBiscuit":"nomorebiscuit","LordGilgamesh":"lordgilgamesh","Monarchhealer":"monarchhealer","hiraganja":"hiraganja","Savier":"savier","SnakeKnees":"snakeknees","NBKHELLO":"nbkhello","DmanDamn":"dmandamn","shaboogalie":"shaboogalie","RyanWing":"ryanwing","SydokuX":"sydokux","SugahStrap":"sugahstrap","James Wick 007":"jameswick007","Gerrant":"gerrant","RightExcellent":"rightexcellent","ShadowXANA":"shadowxana","TheMoohawkMan":"themoohawkman","KingBruceMode":"kingbrucemode","SulicGamingTTV":"sulicgamingttv","angoosee":"angoosee","Dance4uDaddie":"dance4udaddie","SinSayPlay":"sinsayplay","Relistic":"relistic","CAP818":"cap818","TTokDessibooxo":"ttokdessibooxo","BaconApoclypse":"baconapoclypse","Bxsneaker":"bxsneaker","Zarian":"zarian","nuance.":"nuance","cheefy4":"cheefy4","Mighty Meju":"mightymeju","Randallzinho":"randallzinho","Storm's Rain":"stormsrain","Ducky212012":"ducky212012","pumaapants":"pumaapants","GaReddboi":"gareddboi","sailormooon30":"sailormooon30","LotusTile":"lotustile","iTsAmUsLiM":"itsamuslim","TheCalicoBeard":"thecalicobeard","AsianTroll":"asiantroll","Ban9aran9":"ban9aran9","Cbear13":"cbear13","Filthy Freaker":"filthyfreaker","FyrePyro12":"fyrepyro12","Gingerskittlez":"gingerskittlez","Gyurg":"gyurg","IAMESI":"iamesi","IUniverse":"iuniverse","JackDesFeux":"jackdesfeux","Jg414":"jg414","JustKev24":"justkev24","KIWIIIIIIIIIIS":"kiwiiiiiiiiiis","KingRunar":"kingrunar","Kumo-Malek":"kumomalek","LeonBae":"leonbae","MBeatz":"mbeatz","Meticulouswolf":"meticulouswolf","NEGRIEL":"negriel","NotoGeneX":"notogenex","Phosadra":"phosadra","Pixela7e":"pixela7e","Roughiel":"roughiel","SONYANGEL":"sonyangel","STVLIN":"stvlin","SpookyRicee":"spookyricee","Starlord179":"starlord179","Tirtty":"tirtty","Tug๔":"tug๔","ZalesLight":"zaleslight","assemperor":"assemperor","cailycat":"cailycat","marv3lslayerof":"marv3lslayerof","morgie":"morgie","simonass":"simonass","w0wUdi3d":"w0wudi3d","x6Lucky":"x6lucky"};window.PFACE={"SpiritInBlack":"nightcrawler","Unknown Melody":"the_punisher","YOLOSOLOFOLO":"nightcrawler","Yaanaa":"emma_frost","Abencoa":"angela","Tobei":"doctor_strange","MiidMiike":"luna","Fɑy t":"doctor_strange","BreezyBBB":"hela","Raferoni":"deadpool","kennykwguchi":"the_hood","Pein Shun":"thor","ana_nevermore":"angela","LaserG":"hawkeye","Noggin Goblin":"jubilee","McTrips":"spider_man","LaggerNoob":"black_panther","PlanetMarrz":"jubilee","LivingLahnie":"jeff","Ropery":"invisible_woman","Souptekh":"doctor_strange","mjdp2":"spider_man","BeebISeeU":"mister_fantastic","Vipers Kiss":"invisible_woman","Gingee":"jubilee","Fitzz":"luna","HeyJustCallMeZ":"jubilee","ProjektEclipse":"emma_frost","Zаuber":"jubilee","Bosbos":"luna","Poppa_Panda":"white_fox","MrsDextra":"cloak_and_dagger","BlondeFrostyTV":"white_fox","Freycism":"namor","Thatelahguy":"gambit","aCatinaBox":"jubilee","VexusJan":"psylocke","Enigma9k":"the_thing","FU3G0.xX":"magik","Enstinkque":"magik","Alluris":"hela","alucure":"black_cat","Dei":"invisible_woman","Sagittarius":"white_fox","Taisen":"cyclops","Thicccsation":"cyclops","Pluto880 TTV":"jubilee","Juute":"black_widow","Meinteil23":"rocket","Pagi":"jeff","jonah.tn":"winter_soldier","kThreat":"rocket","ILoveDraphs":"emma_frost","MilesNotMorale":"mantis","M_Philli":"cloak_and_dagger","DaNerdyBae_TTV":"nightcrawler","Sunfyrre":"white_fox","Cho":"namor","KB Mon Ami":"rocket","Edtrawl":"deadpool","NoMoreBiscuit":"doctor_strange","LordGilgamesh":"venom","Monarchhealer":"emma_frost","hiraganja":"jubilee","Savier":"doctor_strange","SnakeKnees":"jubilee","NBKHELLO":"rogue","DmanDamn":"squirrel_girl","shaboogalie":"loki","RyanWing":"doctor_strange","SydokuX":"jubilee","SugahStrap":"rogue","James Wick 007":"blade","Gerrant":"blade","RightExcellent":"jubilee","ShadowXANA":"cloak_and_dagger","TheMoohawkMan":"rogue","KingBruceMode":"hulk","SulicGamingTTV":"cloak_and_dagger","angoosee":"white_fox","Dance4uDaddie":"white_fox","SinSayPlay":"gambit","Relistic":"thor","CAP818":"hulk","TTokDessibooxo":"cloak_and_dagger","BaconApoclypse":"invisible_woman","Bxsneaker":"the_hood","Zarian":"the_punisher","nuance.":"thor","cheefy4":"groot","Mighty Meju":"jeff","Randallzinho":"gambit","Storm's Rain":"emma_frost","Ducky212012":"gambit","pumaapants":"squirrel_girl","GaReddboi":"jubilee","sailormooon30":"cloak_and_dagger","LotusTile":"jubilee","iTsAmUsLiM":"captain_america","TheCalicoBeard":"devil_dinosaur","AsianTroll":"doctor_strange","Ban9aran9":"emma_frost","Cbear13":"scarlet_witch","Filthy Freaker":"the_punisher","FyrePyro12":"scarlet_witch","Gingerskittlez":"groot","Gyurg":"hulk","IAMESI":"cloak_and_dagger","IUniverse":"emma_frost","JackDesFeux":"iron_man","Jg414":"magneto","JustKev24":"rocket","KIWIIIIIIIIIIS":"spider_man","KingRunar":"the_punisher","Kumo-Malek":"blade","LeonBae":"hawkeye","MBeatz":"devil_dinosaur","Meticulouswolf":"moon_knight","NEGRIEL":"cloak_and_dagger","NotoGeneX":"jubilee","Phosadra":"cloak_and_dagger","Pixela7e":"loki","Roughiel":"magneto","SONYANGEL":"squirrel_girl","STVLIN":"thor","SpookyRicee":"peni_parker","Starlord179":"winter_soldier","Tirtty":"jubilee","Tug๔":"the_punisher","ZalesLight":"cloak_and_dagger","assemperor":"scarlet_witch","cailycat":"cloak_and_dagger","marv3lslayerof":"gambit","morgie":"cloak_and_dagger","simonass":"moon_knight","w0wUdi3d":"squirrel_girl","x6Lucky":"venom"};window.PROSTER={"qm":["spiritinblack","yaanaa","tobei","abencoa","fɑyt","yolosolofolo","kennykwguchi","ananevermore","raferoni","breezybbb","mctrips","planetmarrz","livinglahnie","laserg","mjdp2","viperskiss","gingee","laggernoob","heyjustcallmez","zаuber","poppapanda","mrsdextra","blondefrostytv","freycism","thatelahguy","noggingoblin","beebiseeu","fu3g0xx","enstinkque","fitzz","alucure","sagittarius","taisen","pluto880ttv","meinteil23","pagi","jonahtn","ilovedraphs","mphilli","danerdybaettv","kbmonami","edtrawl","juute","lordgilgamesh","monarchhealer","snakeknees","nbkhello","shaboogalie","sydokux","sunfyrre","jameswick007","gerrant","shadowxana","milesnotmorale","rightexcellent","kingbrucemode","angoosee","sinsayplay","relistic","cap818","baconapoclypse","zarian","sugahstrap","mightymeju","dmandamn","ducky212012","gareddboi","ttokdessibooxo","dance4udaddie","randallzinho","sailormooon30","lotustile","stormsrain","nuance","itsamuslim","thecalicobeard","pumaapants","vexusjan","filthyfreaker","ropery","iuniverse","alluris","iamesi","miidmiike","simonass","x6lucky","mbeatz","leonbae","thicccsation","projekteclipse","kiwiiiiiiiiiis","ban9aran9","roughiel","morgie","sonyangel","tirtty","meticulouswolf","hiraganja","assemperor","themoohawkman","notogenex","w0wudi3d","cbear13","phosadra","cho","starlord179","jg414","sulicgamingttv","pixela7e","spookyricee","fyrepyro12","gingerskittlez","marv3lslayerof","negriel"],"comp":["unknownmelody","yolosolofolo","abencoa","miidmiike","spiritinblack","breezybbb","raferoni","peinshun","laserg","noggingoblin","tobei","laggernoob","ropery","mctrips","souptekh","beebiseeu","yaanaa","fitzz","mjdp2","projekteclipse","bosbos","kennykwguchi","ananevermore","zаuber","acatinabox","vexusjan","enigma9k","fɑyt","blondefrostytv","alluris","enstinkque","dei","thicccsation","poppapanda","juute","heyjustcallmez","kthreat","milesnotmorale","planetmarrz","sunfyrre","cho","pagi","nomorebiscuit","sagittarius","hiraganja","savier","kbmonami","dmandamn","ryanwing","sugahstrap","alucure","rightexcellent","pluto880ttv","danerdybaettv","themoohawkman","sulicgamingttv","mphilli","dance4udaddie","sinsayplay","ttokdessibooxo","bxsneaker","nuance","cheefy4","randallzinho","stormsrain","pumaapants","mrsdextra","meinteil23","simonass","asiantroll","tug๔","x6lucky","gyurg","jonahtn","mbeatz","livinglahnie","relistic","kingrunar","fu3g0xx","ban9aran9","jameswick007","stvlin","viperskiss","shaboogalie","leonbae","morgie","edtrawl","thatelahguy","angoosee","notogenex","roughiel","kingbrucemode","kumomalek","cailycat","zaleslight","lordgilgamesh","shadowxana","baconapoclypse","sonyangel","meticulouswolf","sailormooon30","gerrant","gareddboi","jackdesfeux","justkev24","lotustile","sydokux","thecalicobeard"]};window.SEASONAL=window.SEASONAL||{};window.SEASONAL_NAMES=window.SEASONAL_NAMES||{};window.SEASON_FIDX={"id":0,"s":1,"matches":2,"wins":3,"t10":4,"hours":5,"kills":6,"deaths":7,"assists":8,"damage":9,"healing":10,"dtaken":11,"final_hits":12,"solo_kos":13,"acchits":14,"shots":15};function _sfIdx(hd,name){var i=window.SEASON_FIDX[name];if(i!==undefined)return i;var k=hd&&hd._hsk,j=k?k.indexOf(name):-1;return j<0?-1:16+j;}window.SEASONAL_IDX={"spiritinblack":["Adam Warlock","Cloak & Dagger","Deadpool (Strategist)","Gambit","Invisible Woman","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Mantis","Nightcrawler","Phoenix","Rocket Raccoon","Spider-Man","Ultron","White Fox"],"unknownmelody":["Adam Warlock","Angela","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Gorr","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"yolosolofolo":["Adam Warlock","Angela","Black Cat","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Strategist)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Nightcrawler","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"yaanaa":["Adam Warlock","Black Widow","Cloak & Dagger","Cyclops","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hela","Invisible Woman","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Ultron","Venom","White Fox","Winter Soldier"],"abencoa":["Adam Warlock","Angela","Black Widow","Blade","Captain America","Cloak & Dagger","Daredevil","Deadpool (Duelist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"tobei":["Adam Warlock","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","Winter Soldier","Wolverine"],"miidmiike":["Adam Warlock","Black Widow","Captain America","Cloak & Dagger","Cyclops","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Emma Frost","Groot","Hawkeye","Hela","Invisible Woman","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","The Punisher","The Thing","Thor","Venom","Winter Soldier","Wolverine"],"f\u0251yt":["Adam Warlock","Angela","Black Cat","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Nightcrawler","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"breezybbb":["Adam Warlock","Angela","Black Panther","Black Widow","Captain America","Cloak & Dagger","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"raferoni":["Adam Warlock","Black Panther","Blade","Captain America","Cloak & Dagger","Cyclops","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Invisible Woman","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Nightcrawler","Peni Parker","Phoenix","Rocket Raccoon","Rogue","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"kennykwguchi":["Adam Warlock","Angela","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Daredevil","Deadpool (Strategist)","Deadpool (Vanguard)","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Nightcrawler","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"peinshun":["Black Panther","Captain America","Doctor Strange","Groot","Hawkeye","Hulk","Human Torch","Invisible Woman","Iron Fist","Luna Snow","Magneto","Psylocke","Spider-Man","Star-Lord","The Punisher","The Thing","Thor","Ultron","Venom","Winter Soldier"],"ananevermore":["Adam Warlock","Angela","Black Widow","Captain America","Cloak & Dagger","Cyclops","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier"],"laserg":["Adam Warlock","Angela","Black Cat","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Strategist)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"noggingoblin":["Adam Warlock","Angela","Black Widow","Blade","Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl","Storm","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"mctrips":["Adam Warlock","Black Panther","Black Widow","Captain America","Cloak & Dagger","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Venom","Winter Soldier","Wolverine"],"laggernoob":["Adam Warlock","Angela","Black Cat","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Gorr","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Nightcrawler","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"planetmarrz":["Adam Warlock","Black Cat","Black Widow","Cloak & Dagger","Cyclops","Deadpool (Duelist)","Deadpool (Strategist)","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Storm","The Punisher","The Thing","Ultron","Venom","White Fox"],"livinglahnie":["Adam Warlock","Black Widow","Captain America","Cloak & Dagger","Cyclops","Deadpool (Strategist)","Deadpool (Vanguard)","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier"],"ropery":["Adam Warlock","Black Panther","Black Widow","Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Venom","Winter Soldier","Wolverine"],"souptekh":["Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Strategist)","Deadpool (Vanguard)","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Luna Snow","Magik","Magneto","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Spider-Man","Star-Lord","Storm","The Hood","The Punisher","The Thing","Ultron","Venom","Winter Soldier","Wolverine"],"mjdp2":["Adam Warlock","Angela","Black Cat","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"beebiseeu":["Adam Warlock","Cloak & Dagger","Daredevil","Devil Dinosaur","Doctor Strange","Emma Frost","Gorr","Hela","Invisible Woman","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magneto","Mister Fantastic","Moon Knight","Namor","Peni Parker","Rocket Raccoon","Scarlet Witch","Squirrel Girl","The Punisher","The Thing","Thor","Ultron","Venom","Winter Soldier","Wolverine"],"viperskiss":["Adam Warlock","Black Cat","Black Widow","Cloak & Dagger","Cyclops","Devil Dinosaur","Doctor Strange","Emma Frost","Gambit","Groot","Hela","Invisible Woman","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Ultron","Venom","White Fox"],"gingee":["Adam Warlock","Angela","Cloak & Dagger","Deadpool (Strategist)","Deadpool (Vanguard)","Doctor Strange","Emma Frost","Gambit","Groot","Invisible Woman","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magneto","Mantis","Namor","Nightcrawler","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Squirrel Girl","Storm","Ultron","White Fox"],"fitzz":["Adam Warlock","Angela","Black Widow","Blade","Captain America","Cloak & Dagger","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"heyjustcallmez":["Adam Warlock","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"projekteclipse":["Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Hawkeye","Hela","Invisible Woman","Iron Man","Luna Snow","Magneto","Phoenix","Psylocke","Star-Lord","The Punisher","The Thing","Thor","Ultron"],"z\u0430uber":["Adam Warlock","Angela","Black Widow","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Gorr","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier"],"bosbos":["Adam Warlock","Black Widow","Blade","Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Hela","Hulk","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Luna Snow","Magik","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Punisher","Venom","Winter Soldier","Wolverine"],"poppapanda":["Black Cat","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Emma Frost","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Jubilee","Luna Snow","Moon Knight","Namor","Peni Parker","Phoenix","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier"],"mrsdextra":["Adam Warlock","Angela","Black Widow","Captain America","Cloak & Dagger","Deadpool (Duelist)","Deadpool (Vanguard)","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Punisher","Thor","Venom","Winter Soldier"],"blondefrostytv":["Adam Warlock","Black Widow","Cloak & Dagger","Deadpool (Strategist)","Devil Dinosaur","Doctor Strange","Emma Frost","Gambit","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Storm","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier"],"freycism":["Black Panther","Black Widow","Captain America","Cloak & Dagger","Cyclops","Deadpool (Duelist)","Deadpool (Strategist)","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Venom","Winter Soldier"],"thatelahguy":["Adam Warlock","Captain America","Cloak & Dagger","Cyclops","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Phoenix","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Storm","The Punisher","The Thing","Thor","Ultron","White Fox","Winter Soldier"],"acatinabox":["Adam Warlock","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Nightcrawler","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"vexusjan":["Luna Snow","Mantis","Moon Knight","Namor","Psylocke","Rocket Raccoon","Squirrel Girl","Star-Lord"],"enigma9k":["Adam Warlock","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Daredevil","Doctor Strange","Hawkeye","Hela","Human Torch","Iron Man","Jeff the Land Shark","Loki","Magneto","Moon Knight","Namor","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Ultron","Venom","Winter Soldier","Wolverine"],"fu3g0xx":["Adam Warlock","Angela","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Daredevil","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Psylocke","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Venom","Winter Soldier","Wolverine"],"enstinkque":["Adam Warlock","Angela","Black Cat","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Gorr","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"alluris":["Adam Warlock","Angela","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Daredevil","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Ultron","Venom","Winter Soldier","Wolverine"],"alucure":["Adam Warlock","Angela","Black Cat","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Invisible Woman","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Spider-Man","Squirrel Girl","Storm","The Punisher","The Thing","Thor","Ultron","Venom","Winter Soldier"],"dei":["Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Hawkeye","Hela","Hulk","Invisible Woman","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Storm","The Punisher","The Thing","Thor","Ultron","Venom","Wolverine"],"sagittarius":["Black Panther","Cloak & Dagger","Cyclops","Doctor Strange","Emma Frost","Gambit","Groot","Hela","Hulk","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"taisen":["Adam Warlock","Blade","Captain America","Cyclops","Daredevil","Deadpool (Duelist)","Deadpool (Strategist)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Gambit","Gorr","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Peni Parker","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","The Thing","Thor","Ultron","Venom","Winter Soldier","Wolverine"],"thicccsation":["Adam Warlock","Angela","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Gorr","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Phoenix","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","Winter Soldier","Wolverine"],"pluto880ttv":["Cloak & Dagger","Emma Frost","Gambit","Invisible Woman","Jubilee","Loki","Luna Snow","Scarlet Witch","Squirrel Girl","The Punisher"],"juute":["Adam Warlock","Angela","Black Widow","Cloak & Dagger","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magneto","Mantis","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher","Ultron","White Fox"],"meinteil23":["Black Widow","Captain America","Devil Dinosaur","Elsa Bloodstone","Emma Frost","Gambit","Hawkeye","Hela","Invisible Woman","Jeff the Land Shark","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Squirrel Girl","Storm","The Punisher","The Thing","Thor","Venom","White Fox"],"pagi":["Adam Warlock","Black Widow","Captain America","Cloak & Dagger","Cyclops","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Ultron","Venom","White Fox"],"jonahtn":["Adam Warlock","Angela","Black Panther","Black Widow","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Gorr","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"kthreat":["Adam Warlock","Cloak & Dagger","Doctor Strange","Gambit","Iron Man","Jeff the Land Shark","Luna Snow","Magik","Magneto","Namor","Peni Parker","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","The Punisher","Thor"],"ilovedraphs":["Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Loki","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Rocket Raccoon","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Punisher","Ultron","Venom","Wolverine"],"milesnotmorale":["Adam Warlock","Angela","Black Cat","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Strategist)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Gorr","Hela","Human Torch","Invisible Woman","Iron Fist","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Nightcrawler","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Hood","The Thing","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"mphilli":["Adam Warlock","Angela","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"danerdybaettv":["Adam Warlock","Angela","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Gorr","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Nightcrawler","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"sunfyrre":["Black Widow","Blade","Cloak & Dagger","Cyclops","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Hawkeye","Hela","Invisible Woman","Jeff the Land Shark","Jubilee","Luna Snow","Magik","Mantis","Moon Knight","Peni Parker","Phoenix","Psylocke","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher","White Fox"],"cho":["Black Widow","Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Hawkeye","Hela","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Magneto","Moon Knight","Namor","Peni Parker","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl","Storm","The Punisher","Ultron","Venom","Winter Soldier"],"kbmonami":["Adam Warlock","Black Panther","Blade","Captain America","Cloak & Dagger","Daredevil","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Nightcrawler","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"edtrawl":["Black Panther","Black Widow","Captain America","Cloak & Dagger","Cyclops","Deadpool (Strategist)","Devil Dinosaur","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Storm","The Punisher","The Thing","Thor","Ultron","Venom","Winter Soldier","Wolverine"],"nomorebiscuit":["Adam Warlock","Black Panther","Black Widow","Captain America","Cloak & Dagger","Daredevil","Doctor Strange","Groot","Hawkeye","Hela","Hulk","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Psylocke","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Punisher","Thor","Venom","Winter Soldier","Wolverine"],"lordgilgamesh":["Adam Warlock","Black Panther","Doctor Strange","Hela","Hulk","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Psylocke","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","The Punisher","Thor","Venom","Winter Soldier","Wolverine"],"monarchhealer":["Adam Warlock","Black Cat","Black Widow","Blade","Cloak & Dagger","Cyclops","Daredevil","Devil Dinosaur","Doctor Strange","Emma Frost","Gambit","Groot","Hela","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magneto","Mantis","Moon Knight","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Hood","Ultron","Venom","White Fox"],"hiraganja":["Black Widow","Cloak & Dagger","Deadpool (Strategist)","Doctor Strange","Emma Frost","Hela","Invisible Woman","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Peni Parker","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","White Fox"],"savier":["Adam Warlock","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Ultron","Venom","Winter Soldier","Wolverine"],"snakeknees":["Adam Warlock","Cloak & Dagger","Doctor Strange","Jeff the Land Shark","Jubilee","Luna Snow","Scarlet Witch","The Punisher","Thor"],"nbkhello":["Adam Warlock","Black Widow","Blade","Captain America","Cloak & Dagger","Daredevil","Doctor Strange","Emma Frost","Gambit","Gorr","Groot","Hawkeye","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magneto","Mantis","Mister Fantastic","Moon Knight","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Star-Lord","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","Winter Soldier"],"dmandamn":["Angela","Black Widow","Blade","Captain America","Cloak & Dagger","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Emma Frost","Gambit","Groot","Hela","Hulk","Invisible Woman","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magneto","Mister Fantastic","Moon Knight","Namor","Peni Parker","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","The Punisher","The Thing","Thor","Venom","White Fox","Wolverine"],"shaboogalie":["Adam Warlock","Angela","Black Panther","Blade","Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Ultron","Venom","Winter Soldier","Wolverine"],"ryanwing":["Black Panther","Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Hela","Hulk","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Rocket Raccoon","Spider-Man","Squirrel Girl","Star-Lord","The Punisher","The Thing","Thor","Venom","Winter Soldier","Wolverine"],"sydokux":["Black Widow","Captain America","Cloak & Dagger","Cyclops","Doctor Strange","Emma Frost","Hawkeye","Hela","Invisible Woman","Jubilee","Luna Snow","Magneto","Mantis","Mister Fantastic","Namor","Phoenix","Psylocke","Squirrel Girl","The Punisher","White Fox"],"sugahstrap":["Adam Warlock","Angela","Black Cat","Black Widow","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Strategist)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hela","Hulk","Human Torch","Invisible Woman","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Nightcrawler","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier"],"jameswick007":["Black Widow","Blade","Cloak & Dagger","Cyclops","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Hulk","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Luna Snow","Magneto","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Ultron","Venom","Winter Soldier"],"gerrant":["Adam Warlock","Angela","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Gorr","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"rightexcellent":["Black Cat","Black Widow","Blade","Cloak & Dagger","Cyclops","Doctor Strange","Emma Frost","Gambit","Invisible Woman","Iron Fist","Jeff the Land Shark","Jubilee","Luna Snow","Magik","Magneto","Mantis","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Storm","The Hood","Thor","White Fox"],"shadowxana":["Cloak & Dagger","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Emma Frost","Groot","Hulk","Invisible Woman","Iron Man","Jeff the Land Shark","Jubilee","Luna Snow","Magneto","Mantis","Moon Knight","Peni Parker","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing"],"themoohawkman":["Adam Warlock","Angela","Black Panther","Black Widow","Captain America","Cloak & Dagger","Doctor Strange","Groot","Hela","Hulk","Invisible Woman","Loki","Magik","Magneto","Mister Fantastic","Moon Knight","Peni Parker","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","The Punisher","The Thing","Thor","Venom","Winter Soldier","Wolverine"],"kingbrucemode":["Adam Warlock","Angela","Black Panther","Captain America","Cloak & Dagger","Cyclops","Deadpool (Strategist)","Deadpool (Vanguard)","Doctor Strange","Emma Frost","Gambit","Hawkeye","Hulk","Human Torch","Iron Fist","Iron Man","Loki","Magneto","Mister Fantastic","Moon Knight","Namor","Rocket Raccoon","Rogue","Spider-Man","Star-Lord","Storm","The Hood","The Thing","Thor","Ultron","Venom","Wolverine"],"sulicgamingttv":["Adam Warlock","Angela","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Deadpool (Strategist)","Deadpool (Vanguard)","Doctor Strange","Gambit","Groot","Hela","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magneto","Moon Knight","Namor","Peni Parker","Phoenix","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","The Punisher","Thor","Venom","Winter Soldier","Wolverine"],"angoosee":["Adam Warlock","Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magneto","Mantis","Moon Knight","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","The Punisher","Ultron","Winter Soldier"],"dance4udaddie":["Angela","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Duelist)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hawkeye","Hela","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Namor","Peni Parker","Phoenix","Psylocke","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Storm","The Hood","The Punisher","The Thing","Thor","White Fox","Winter Soldier","Wolverine"],"sinsayplay":["Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Gambit","Invisible Woman","Jubilee","Psylocke","Rogue","Scarlet Witch","Thor"],"relistic":["Angela","Captain America","Cloak & Dagger","Devil Dinosaur","Emma Frost","Groot","Hawkeye","Invisible Woman","Iron Fist","Moon Knight","Namor","Nightcrawler","Rocket Raccoon","Scarlet Witch","Storm","The Hood","Thor","Ultron"],"cap818":["Adam Warlock","Captain America","Cloak & Dagger","Doctor Strange","Groot","Hulk","Iron Fist","Jeff the Land Shark","Magneto","Mantis","Mister Fantastic","Namor","Rocket Raccoon","The Punisher","The Thing","Thor","Venom","Wolverine"],"ttokdessibooxo":["Black Widow","Blade","Captain America","Cloak & Dagger","Doctor Strange","Gambit","Groot","Hawkeye","Hela","Hulk","Invisible Woman","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Venom","Winter Soldier","Wolverine"],"baconapoclypse":["Captain America","Cloak & Dagger","Doctor Strange","Groot","Hulk","Invisible Woman","Jeff the Land Shark","Loki","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Storm","Thor","Venom","Wolverine"],"bxsneaker":["Cloak & Dagger","Doctor Strange","Groot","Hulk","Invisible Woman","Iron Man","Jeff the Land Shark","Loki","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl","The Punisher","Thor","Venom","Wolverine"],"zarian":["Iron Man","Loki","Scarlet Witch","The Punisher"],"nuance":["Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Hulk","Magik","Mister Fantastic","Moon Knight","Psylocke","Squirrel Girl","Star-Lord","The Thing","Thor","Ultron","Venom"],"cheefy4":["Deadpool (Vanguard)","Doctor Strange","Emma Frost","Groot","Hawkeye","Invisible Woman","Jeff the Land Shark","Phoenix","Thor","Venom"],"mightymeju":["Devil Dinosaur","Hulk","Iron Fist","Jeff the Land Shark","Mantis","Rocket Raccoon","Squirrel Girl","Storm","The Punisher","Thor","Venom"],"randallzinho":["Adam Warlock","Black Panther","Blade","Captain America","Cyclops","Deadpool (Vanguard)","Doctor Strange","Emma Frost","Gambit","Groot","Hulk","Human Torch","Invisible Woman","Iron Fist","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Phoenix","Rocket Raccoon","Rogue","Spider-Man","Star-Lord","The Thing","Ultron","Winter Soldier"],"stormsrain":["Adam Warlock","Angela","Black Panther","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Groot","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Nightcrawler","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"ducky212012":["Black Widow","Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Gambit","Groot","Hawkeye","Hela","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Rocket Raccoon","Rogue","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Punisher","Venom","White Fox","Winter Soldier","Wolverine"],"pumaapants":["Black Widow","Cloak & Dagger","Doctor Strange","Emma Frost","Gambit","Groot","Hulk","Invisible Woman","Jeff the Land Shark","Luna Snow","Magik","Magneto","Moon Knight","Namor","Peni Parker","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher"],"gareddboi":["Adam Warlock","Angela","Black Cat","Black Widow","Blade","Captain America","Cloak & Dagger","Cyclops","Daredevil","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Elsa Bloodstone","Emma Frost","Gambit","Gorr","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Loki","Luna Snow","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Nightcrawler","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","Storm","The Hood","The Punisher","The Thing","Thor","Ultron","Venom","White Fox","Winter Soldier","Wolverine"],"sailormooon30":["Black Widow","Blade","Cloak & Dagger","Cyclops","Devil Dinosaur","Elsa Bloodstone","Emma Frost","Gambit","Hawkeye","Hela","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Jubilee","Luna Snow","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Phoenix","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher","White Fox","Winter Soldier"],"lotustile":["Adam Warlock","Captain America","Cloak & Dagger","Emma Frost","Gambit","Groot","Hawkeye","Invisible Woman","Jubilee","Magik","Magneto","Mantis","Moon Knight","Peni Parker","Rogue","Scarlet Witch","Storm","The Thing","White Fox"],"itsamuslim":["Adam Warlock","Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Hela","Hulk","Invisible Woman","Iron Man","Luna Snow","Magneto","Mantis","Peni Parker","Psylocke","Rocket Raccoon","Scarlet Witch","Spider-Man","Storm","The Thing","Thor","Venom","Wolverine"],"thecalicobeard":["Adam Warlock","Angela","Blade","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Emma Frost","Gambit","Groot","Hulk","Human Torch","Invisible Woman","Jeff the Land Shark","Magneto","Moon Knight","Namor","Rocket Raccoon","Rogue","Scarlet Witch","Squirrel Girl","The Thing","Ultron","White Fox","Wolverine"],"asiantroll":["Adam Warlock","Black Panther","Black Widow","Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Hawkeye","Hela","Hulk","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Magik","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Psylocke","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl","The Punisher","The Thing","Thor","Venom","Winter Soldier","Wolverine"],"ban9aran9":["Adam Warlock","Black Panther","Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Hawkeye","Hela","Hulk","Invisible Woman","Iron Man","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Psylocke","Rocket Raccoon","Scarlet Witch","Star-Lord","Storm","The Punisher","The Thing","Thor","Ultron","Venom","Winter Soldier","Wolverine"],"cbear13":["Black Widow","Hawkeye","Hulk","Iron Man","Jeff the Land Shark","Mister Fantastic","Scarlet Witch","Star-Lord","The Punisher","Winter Soldier"],"filthyfreaker":["Black Widow","Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Hawkeye","Hela","Hulk","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Rocket Raccoon","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Venom","Winter Soldier"],"fyrepyro12":["Black Widow","Cloak & Dagger","Hela","Iron Fist","Luna Snow","Mantis","Moon Knight","Scarlet Witch","Squirrel Girl","The Punisher","Ultron"],"gingerskittlez":["Groot"],"gyurg":["Black Panther","Captain America","Cloak & Dagger","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Gambit","Hawkeye","Hulk","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Luna Snow","Moon Knight","Namor","Peni Parker","Rocket Raccoon","Rogue","Squirrel Girl","The Punisher","The Thing","Thor","Ultron","Venom","White Fox"],"iamesi":["Cloak & Dagger","Devil Dinosaur","Doctor Strange","Mister Fantastic","Peni Parker","Rocket Raccoon","Scarlet Witch","Spider-Man","Squirrel Girl"],"iuniverse":["Blade","Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Hela","Human Torch","Invisible Woman","Jeff the Land Shark","Loki","Luna Snow","Magik","Magneto","Peni Parker","Psylocke","Star-Lord","The Punisher","The Thing","Thor"],"jackdesfeux":["Black Widow","Hawkeye","Hela","Iron Man","Jeff the Land Shark","Magik","Moon Knight","Peni Parker","Scarlet Witch","Spider-Man","The Punisher","Thor","Winter Soldier"],"jg414":["Captain America","Cloak & Dagger","Doctor Strange","Hawkeye","Hulk","Invisible Woman","Iron Fist","Luna Snow","Magneto","Mister Fantastic","Namor","Rocket Raccoon","Squirrel Girl","The Punisher","The Thing","Thor","Wolverine"],"justkev24":["Adam Warlock","Black Widow","Cloak & Dagger","Doctor Strange","Groot","Hawkeye","Hela","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magik","Mantis","Moon Knight","Namor","Peni Parker","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher","Venom","Wolverine"],"kiwiiiiiiiiiis":["Devil Dinosaur","Jeff the Land Shark","Spider-Man","White Fox"],"kingrunar":["Black Panther","Captain America","Hawkeye","Hulk","Iron Man","Loki","Spider-Man","Star-Lord","The Punisher","Thor","Venom","Winter Soldier","Wolverine"],"kumomalek":["Black Panther","Blade","Captain America","Cloak & Dagger","Gambit","Hawkeye","Iron Fist","Venom"],"leonbae":["Adam Warlock","Black Panther","Black Widow","Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Hawkeye","Hela","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magneto","Mantis","Moon Knight","Namor","Peni Parker","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher","Venom","Winter Soldier"],"mbeatz":["Adam Warlock","Angela","Black Widow","Captain America","Deadpool (Vanguard)","Devil Dinosaur","Doctor Strange","Emma Frost","Groot","Hawkeye","Hela","Hulk","Invisible Woman","Iron Fist","Iron Man","Loki","Luna Snow","Magik","Magneto","Mantis","Mister Fantastic","Peni Parker","Psylocke","Rocket Raccoon","Rogue","Scarlet Witch","Spider-Man","Squirrel Girl","Star-Lord","The Punisher","The Thing","Thor","Venom","White Fox","Wolverine"],"meticulouswolf":["Adam Warlock","Black Panther","Captain America","Doctor Strange","Emma Frost","Groot","Hawkeye","Iron Fist","Magneto","Mantis","Moon Knight","Namor","The Punisher","The Thing","Thor","Winter Soldier"],"negriel":["Adam Warlock","Black Panther","Cloak & Dagger","Human Torch","Magneto","Moon Knight","Psylocke","Storm","Venom","Winter Soldier"],"notogenex":["Black Panther","Hela","Jubilee","Luna Snow","Mantis","Namor","Psylocke","Star-Lord","Storm","The Punisher","Thor","Venom","White Fox","Winter Soldier","Wolverine"],"phosadra":["Cloak & Dagger","Invisible Woman","Jeff the Land Shark","Luna Snow","Mantis","Squirrel Girl","Storm"],"pixela7e":["Adam Warlock","Captain America","Doctor Strange","Emma Frost","Gambit","Groot","Hulk","Invisible Woman","Iron Fist","Jeff the Land Shark","Loki","Luna Snow","Magneto","Mantis","Mister Fantastic","Moon Knight","Namor","Peni Parker","Rocket Raccoon","The Thing","Thor","Wolverine"],"roughiel":["Adam Warlock","Angela","Black Panther","Captain America","Cyclops","Doctor Strange","Groot","Hawkeye","Hela","Hulk","Invisible Woman","Iron Fist","Iron Man","Luna Snow","Magneto","Mantis","Moon Knight","Namor","Psylocke","Rocket Raccoon","Spider-Man","Star-Lord","Storm","The Punisher","The Thing","Thor","Winter Soldier","Wolverine"],"sonyangel":["Cloak & Dagger","Elsa Bloodstone","Hela","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Jubilee","Luna Snow","Magik","Mantis","Namor","Phoenix","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Storm","The Punisher","White Fox","Winter Soldier"],"stvlin":["Adam Warlock","Black Widow","Captain America","Cloak & Dagger","Doctor Strange","Emma Frost","Groot","Hawkeye","Hela","Hulk","Human Torch","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Magik","Moon Knight","Namor","Peni Parker","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher","The Thing","Thor","Ultron","Venom","Winter Soldier","Wolverine"],"spookyricee":["Cloak & Dagger","Hela","Jeff the Land Shark","Mantis","Peni Parker","Scarlet Witch"],"starlord179":["Adam Warlock","Doctor Strange","Hulk","Loki","Moon Knight","Rocket Raccoon","Star-Lord","Thor","Winter Soldier"],"tirtty":["Black Widow","Cloak & Dagger","Daredevil","Devil Dinosaur","Doctor Strange","Emma Frost","Hulk","Human Torch","Invisible Woman","Iron Man","Jeff the Land Shark","Jubilee","Luna Snow","Moon Knight","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Star-Lord","The Thing","White Fox"],"tug\u0e54":["Black Widow","Devil Dinosaur","Doctor Strange","Emma Frost","Groot","Hela","Hulk","Human Torch","Iron Man","Jeff the Land Shark","Luna Snow","Magneto","Moon Knight","Namor","Peni Parker","Phoenix","Rocket Raccoon","Squirrel Girl","The Punisher","The Thing","Thor","Venom","Wolverine"],"zaleslight":["Adam Warlock","Black Widow","Cloak & Dagger","Doctor Strange","Groot","Hawkeye","Hela","Hulk","Invisible Woman","Iron Fist","Jeff the Land Shark","Loki","Luna Snow","Magneto","Moon Knight","Namor","Peni Parker","Psylocke","Scarlet Witch","Squirrel Girl","Star-Lord","Storm","The Punisher","Thor","Venom","Winter Soldier"],"assemperor":["Black Widow","Hela","Human Torch","Iron Man","Magik","Moon Knight","Scarlet Witch","Squirrel Girl","The Punisher","Venom"],"cailycat":["Cloak & Dagger","Emma Frost","Gambit","Invisible Woman","Jeff the Land Shark","Luna Snow","Mantis","Psylocke","Rocket Raccoon","Scarlet Witch","Squirrel Girl"],"marv3lslayerof":["Cloak & Dagger","Daredevil","Deadpool (Duelist)","Deadpool (Strategist)","Deadpool (Vanguard)","Devil Dinosaur","Elsa Bloodstone","Emma Frost","Gambit","Gorr","Hela","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Loki","Luna Snow","Peni Parker","Phoenix","Rocket Raccoon","Scarlet Witch","Storm","Ultron","Venom","White Fox"],"morgie":["Adam Warlock","Cloak & Dagger","Hela","Invisible Woman","Jeff the Land Shark","Luna Snow","Mantis","Moon Knight","Peni Parker","Rocket Raccoon","Scarlet Witch","Squirrel Girl","Storm"],"simonass":["Adam Warlock","Cloak & Dagger","Doctor Strange","Groot","Hawkeye","Hela","Invisible Woman","Iron Fist","Iron Man","Jeff the Land Shark","Luna Snow","Moon Knight","Namor","Psylocke","Rocket Raccoon","Star-Lord","The Punisher","Thor","Winter Soldier","Wolverine"],"w0wudi3d":["Black Panther","Groot","Hulk","Magneto","Moon Knight","Peni Parker","Squirrel Girl","Star-Lord","The Punisher"],"x6lucky":["Adam Warlock","Cloak & Dagger","Doctor Strange","Groot","Hulk","Invisible Woman","Iron Fist","Loki","Luna Snow","Mantis","Peni Parker","Rocket Raccoon","Star-Lord","Venom","Winter Soldier"]};window.SEASON_DEF=Object.assign(window.SEASON_DEF||{},{'Accuracy':{n:'acchits',d:'shots',s:100,r:1,suf:"%"},'Assists / 10min':{n:'assists',d:'t10',s:1,r:1,suf:""},'Damage / 10min':{n:'damage',d:'t10',s:1,r:1,suf:""},'Damage Taken / 10min':{n:'dtaken',d:'t10',s:1,r:1,suf:""},'Deaths / 10min':{n:'deaths',d:'t10',s:1,r:1,suf:"",lo:1},'Final Hits / 10min':{n:'final_hits',d:'t10',s:1,r:1,suf:""},'Healing / 10min':{n:'healing',d:'t10',s:1,r:1,suf:""},'KOs / 10min':{n:'kills',d:'t10',s:1,r:1,suf:""},'KOs per Life':{n:'kills',d:'deaths',s:1,r:2,suf:""},'Solo KOs / 10min':{n:'solo_kos',d:'t10',s:1,r:1,suf:""},'Win %':{n:'wins',d:'matches',s:100,r:1,suf:"%"},'Assists':{n:'assists',d:null,s:1,r:0,suf:""},'Damage':{n:'damage',d:null,s:1,r:0,suf:""},'Damage Taken':{n:'dtaken',d:null,s:1,r:0,suf:""},'Deaths':{n:'deaths',d:null,s:1,r:0,suf:""},'Final Hits':{n:'final_hits',d:null,s:1,r:0,suf:""},'Healing':{n:'healing',d:null,s:1,r:0,suf:""},'Hours':{n:'hours',d:null,s:1,r:1,suf:" h"},'KOs':{n:'kills',d:null,s:1,r:0,suf:""},'Matches':{n:'matches',d:null,s:1,r:0,suf:""},'Solo KOs':{n:'solo_kos',d:null,s:1,r:0,suf:""},'Wins':{n:'wins',d:null,s:1,r:0,suf:""}});window.SEASON_AXIS={"1":"S0","2":"S1","3":"S1.5","4":"S2","5":"S2.5","6":"S3","7":"S3.5","8":"S4","9":"S4.5","10":"S5","11":"S5.5","12":"S6","13":"S6.5","14":"S7","15":"S7.5","16":"S8","17":"S8.5","18":"S9","19":"S9.5","20":"S10","21":"S10.5","22":"S11","23":"S11.5"};window.SEASON_CUR=23;window.PRSEASON=window.PRSEASON||{};function ensurePR(slug,cb){if(!window.PRSEASON[slug])loadAsset('prseason/'+slug+'.js',cb);else if(cb)cb();}function prSel(slug,src){ensurePR(slug,function(){renderSeason(slug,src);});}['pointerover','touchstart','focusin'].forEach(function(ev){document.addEventListener(ev,function(e){var s=e.target,p=s&&s.tagName==='SELECT'&&(s.getAttribute('onchange')||'').indexOf('prSel(')===0?s.closest('.hero-panel'):null;if(p)ensurePR(p.id.slice(6));},{passive:true});});function resizeHero(slug){var panel=document.getElementById('panel-'+slug);var act=(panel&&panel.getAttribute('data-active'))||'qm';var gd=document.getElementById(slug+'-radar-'+act);if(gd&&window.Plotly&&gd.classList.contains('drawn'))Plotly.Plots.resize(gd);}var _heroMode='qm';function _hhash(slug){_hpush('#h-'+slug+(_heroMode!=='qm'?'/'+_heroMode:''));}function _holder(n){var a=/^[^ _-]*[_-]?/.exec(n)[0],r=n.slice(a.length);return "<span class='hld'>"+_CROWN+'&nbsp;'+_esch(a)+'</span>'+(/[_-]$/.test(a)?'<wbr>':'')+_esch(r).replace(/_/g,'_<wbr>');}function _tabCrown(slug,mode){var tab=document.getElementById('tab-'+slug);if(!tab)return;var w=tab.getAttribute('data-'+mode+'-winner')||'',of=mode,fb='';if(!w){w=tab.getAttribute('data-qm-winner')||'';of='qm';if(w)fb="<em>Quick Match</em>";}if(fb)tab.setAttribute('title',"No Competitive ranking on this hero yet \u2014 this crown is its Quick Match winner.");else if(tab.getAttribute('title')==="No Competitive ranking on this hero yet \u2014 this crown is its Quick Match winner.")tab.removeAttribute('title');var sm=tab.getElementsByTagName('small')[0];if(sm){sm.innerHTML=w?_holder(w)+fb:'';sm.style.cssText=w?tab.getAttribute('data-'+of+'-fit'):'';}}function _allCrowns(mode){var ts=document.getElementById('hero-tabs').getElementsByClassName('tab');for(var i=0;i<ts.length;i++)_tabCrown(ts[i].id.slice(4),mode);_heroSwitchSync();}function applyHeroMode(slug,mode){ensurePanel(slug);var req=mode;if(!document.getElementById(slug+'-view-'+mode+'-top'))mode='qm';var vw;for(var i=0;i<_VIEWS.length;i++)for(var s=0;s<_VSUF.length;s++){var el=document.getElementById(slug+'-view-'+_VIEWS[i]+'-'+_VSUF[s]);if(el){el.style.display=(_VIEWS[i]===mode)?'':'none';if(_VIEWS[i]===mode&&_VSUF[s]==='bot')vw=el;}}var note=document.getElementById(slug+'-viewnote');if(note){if(req!==mode){note.textContent="Not enough Competitive data to rank this hero's players against each other yet \u2014 it takes 2+ tracked players with 25+ competitive games. Showing Quick Match.";note.style.display='';}else{note.style.display='none';}}var panel=document.getElementById('panel-'+slug);if(panel)panel.setAttribute('data-active',mode);if(panel)heroFront(panel,mode,req);if(window.heroTabsInit)heroTabsInit(panel);drawLazyIn(document.getElementById(slug+'-view-'+mode+'-top'));if(vw)drawLazyIn(vw);var gd=document.getElementById(slug+'-radar-'+mode);if(gd&&window.Plotly&&gd.classList.contains('drawn')){Plotly.Plots.resize(gd);fitRadar(gd);}if(window.syncRadarAll)syncRadarAll(slug+'-'+mode+'-');markTableOverflow();if(window.heroKpis)heroKpis(slug,mode);}function showView(slug,src,btn){_heroMode=src;applyHeroMode(slug,src);_allCrowns(src);_hhash(slug);}function showScale(s){_scale.v=s==='score'?'score':'pct';try{localStorage.setItem('mrpr-scale',_scale.v);}catch(e){/* no storage: this visit only */}document.documentElement.setAttribute('data-scale',_scale.v);_scaleSync();var ws=document.querySelectorAll("[id^='dnawrap-']");for(var i=0;i<ws.length;i++)drawDna(ws[i].id.slice(8));_scaleResort();}function _scaleSync(){var sb=document.querySelectorAll('.scalesw .bbtn'),pc=_scale()==='pct';for(var i=0;i<sb.length;i++){var on=(sb[i].getAttribute('data-scale')==='pct')===pc;sb[i].classList.toggle('active',on);sb[i].setAttribute('aria-pressed',on?'true':'false');}}function _scaleResort(){var ts=document.querySelectorAll('table.srt-table[data-col]');for(var i=0;i<ts.length;i++){var t=ts[i],c=+t.getAttribute('data-col'),b=t.tBodies[0],r=b&&b.rows[0];if(!r||!r.cells[c]||!r.cells[c].hasAttribute('data-sort-sc'))continue;t.setAttribute('data-dir',t.getAttribute('data-dir')==='desc'?'asc':'desc');sortTable(t.id,c);}}function _dnaPct(v){return scalePct(v,50,15);}function _dnaEsc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}function _dnaOrd(v){var t=v%100;return v+((t>10&&t<14)?'th':({1:'st',2:'nd',3:'rd'}[v%10]||'th'));}function _dnaSvg(ax,al){var nar=window.innerWidth<641,n=ax.length,cx=280,R=nar?100:128,off=nar?118:146,H=nar?350:368,cy=H/2,g='',pts=[],lab='',dots='',hits='',i,q,a,sx,sy,rings=[25,50,75,100];for(q=0;q<rings.length;q++){var rr=R*rings[q]/100,pp=[];for(i=0;i<n;i++){a=2*Math.PI*i/n;pp.push((cx+rr*Math.sin(a)).toFixed(1)+','+(cy-rr*Math.cos(a)).toFixed(1));}g+="<polygon points='"+pp.join(' ')+"' class='"+(rings[q]===100?'rim':(rings[q]===50?'ring avg':'ring'))+"'/>";}for(i=0;i<n;i++){a=2*Math.PI*i/n;sx=Math.sin(a);sy=-Math.cos(a);g+="<line x1='"+cx+"' y1='"+cy+"' x2='"+(cx+R*sx).toFixed(1)+"' y2='"+(cy+R*sy).toFixed(1)+"'/>";var r=R*Math.min(Math.max(ax[i][2],4),100)/100,px=(cx+r*sx).toFixed(1),py=(cy+r*sy).toFixed(1);pts.push(px+','+py);dots+="<circle class='dot' cx='"+px+"' cy='"+py+"' r='3.5'/>";hits+="<circle class='hit' data-k='"+i+"' cx='"+px+"' cy='"+py+"' r='16'/>";var lx=(cx+off*sx).toFixed(1),ly=cy+off*sy+6,an=Math.abs(sx)<0.3?'middle':(sx>0?'start':'end'),t=ax[i][1],sp=t.indexOf(' ');lab+=(sp>0&&t.length>=12)?"<text x='"+lx+"' y='"+(ly-10).toFixed(1)+"' text-anchor='"+an+"'>"+_dnaEsc(t.slice(0,sp))+"<tspan x='"+lx+"' dy='1.15em'>"+_dnaEsc(t.slice(sp+1))+'</tspan></text>':"<text x='"+lx+"' y='"+ly.toFixed(1)+"' text-anchor='"+an+"'>"+_dnaEsc(t)+'</text>';}return "<svg class='dnx-svg' viewBox='0 0 560 "+H+"' role='img' aria-label='"+_dnaEsc(al)+"'>"+g+"<polygon class='poly' points='"+pts.join(' ')+"'/>"+dots+lab+hits+'</svg>';}function _dnaRow(lbl,v,mark,right,sub,drill){var lf=Math.min(Math.max(v,4),96),bw=Math.min(Math.max(v,0),100);var c="<span class='l'><span class='dn'>"+_dnaEsc(lbl)+'</span>'+(sub?'<small>'+sub+'</small>':'')+'</span>'+"<span class='dnx-trk'><i style='width:"+bw.toFixed(1)+"%'></i>"+"<b style='left:"+lf.toFixed(1)+"%'>"+mark+'</b></span>'+"<span class='dnx-pct'>"+right+'</span>';return drill?"<details class='dnx-row'><summary>"+c+"</summary><div class='dnx-sub'>"+drill+'</div></details>':"<div class='dnx-row'>"+c+'</div>';}function drawDna(ps){var w=document.getElementById('dnawrap-'+ps),out=document.getElementById('dnaout-'+ps);var P=window.PDNA&&window.PDNA[ps];if(!w||!out||!P)return;var role=w.getAttribute('data-role'),hero=w.getAttribute('data-hero')||'all',i,j,k;var pc=_scale()==='pct',sb=w.querySelectorAll('.scalesw .bbtn');for(i=0;i<sb.length;i++){var on=(sb[i].getAttribute('data-scale')==='pct')===pc;sb[i].classList.toggle('active',on);sb[i].setAttribute('aria-pressed',on?'true':'false');}var fmt=function(x){return pc?_dnaOrd(x):String(Math.round(x));};var hr=w.getElementsByClassName('dnaheroes');for(i=0;i<hr.length;i++)hr[i].style.display=hr[i].getAttribute('data-role')===role?'':'none';var R=P[role];out.setAttribute('data-role',role);if(!R){out.innerHTML='';return;}var hi=-1;for(j=0;j<R.h.length;j++)if(R.h[j][0]===hero)hi=j;out.classList.toggle('wide',hi>=0);var who=hi<0?null:R.h[hi],vals=hi<0?R.v:R.hv[hi],ax=[];for(k=0;k<R.l.length;k++){if(vals[k]==null)continue;ax.push([k,R.l[k],pc?_dnaPct(vals[k]):vals[k],vals[k]]);}var name=who?who[1]:role;if(ax.length<3){out.innerHTML="<p class='sec-note dnx-none'>"+_dnaEsc(name)+' has too few scored stats to chart against the average player.</p>';return;}var ch='',lo='',v,chip=function(cls,a){return "<span class='dnx-chip"+cls+"'>"+_dnaEsc(a[1])+' · '+fmt(a[2])+(pc?' percentile':'')+'</span>';};if(who){for(k=0;k<ax.length;k++){var rk=R.hr[hi][ax[k][0]];if(rk===1&&who[4]>1)ch+="<span class='dnx-chip'>Best of "+who[4]+' · '+_dnaEsc(ax[k][1])+'</span>';}}for(k=0;k<ax.length;k++){v=ax[k][3];if(v>=72.5)ch+=chip('',ax[k]);}for(k=0;k<ax.length;k++){v=ax[k][3];if(v<42.5)lo+=chip(' lo',ax[k]);}ch=(ch?'<b>Strong</b>'+ch:'')+(lo?'<b>Weak</b>'+lo:'');var rows='';for(k=0;k<ax.length;k++){var ki=ax[k][0],sub,drill='',mark,right;v=ax[k][2];mark=Math.round(v);right=who?(R.hr[hi][ki]?_dnaOrd(R.hr[hi][ki])+' of '+who[4]:''):'';if(!who){var cnt=0;for(j=0;j<R.h.length;j++){var hv=R.hv[j][ki];if(hv==null)continue;cnt++;drill+="<span><i class='hi hi-"+R.h[j][3]+"' aria-hidden='true'></i>"+_dnaEsc(R.h[j][1])+' <em>'+fmt(pc?_dnaPct(hv):hv)+'</em></span>';}sub=cnt<R.h.length?cnt+' of '+R.h.length+' heroes':'';if(cnt<2)drill='';}else sub='';rows+=_dnaRow(ax[k][1],v,mark,right,sub,drill);}var al=name+(pc?' DNA, percentile among players: ':' DNA, vs the average player: ')+ax.map(function(x){var xv=who?R.x[hi][x[0]]:null;return x[1]+' '+fmt(x[2])+(xv==null?'':' ('+_dnaFmt(xv,R.u[x[0]])+')');}).join(', ');var hd=who?_dnaEsc(who[1]):'As a '+role;var sb=who?who[2].toLocaleString('en-US')+' game'+(who[2]===1?'':'s')+(who[4]>1?', and their place among the '+who[4]+' ranked on the hero':''):(pc?'50th is the average player':'50 is the average player');var ft=who?'':'Open a stat to see it hero by hero.';var nh=R.h.length;out.innerHTML=(ch?"<div class='dnx-chips'>"+ch+'</div>':'')+"<div class='dnx-grid'><div class='dnx-box dnx-fp'><div class='dnx-h'>Fingerprint<small>"+(who?_dnaEsc(who[1]):nh+' hero'+(nh===1?'':'es'))+'</small></div>'+_dnaSvg(ax,al)+"<div class='dnx-tip' role='status' hidden></div></div>"+"<div class='dnx-box'><div class='dnx-h'>"+hd+'<small>'+sb+'</small></div>'+rows+(ft?"<p class='dnx-foot'>"+ft+'</p>':'')+'</div></div>';out._dc={R:R,hi:hi,ax:ax,pc:pc};out._dpin=null;_dnaTipWire(out);}function _dnaFmt(v,u){var s=u[0]==='n'?Math.round(v).toLocaleString('en-US'):(u[0]==='p'?v.toFixed(1)+'%':v.toFixed(1));return s+(u[1]?' '+u[1]:'');}function _dnaTipHtml(c,i){var R=c.R,a=c.ax[i],k=a[0],X=R.x,u=R.u[k],j,n=0,o="<b>"+_dnaEsc(a[1])+'</b>',where=(c.pc?_dnaOrd(a[2])+' percentile':Math.round(a[2])+' vs the average player (50)')+(c.hi>=0&&R.hr[c.hi][k]?' · '+_dnaOrd(R.hr[c.hi][k])+' of '+R.h[c.hi][4]:'');if(c.hi>=0){var x=X[c.hi][k];return o+(x==null?'':"<span class='tv'>"+_dnaEsc(_dnaFmt(x,u))+'</span>')+'<span>'+where+'</span>';}o+='<span>'+where+'</span>';for(j=0;j<R.h.length;j++){var xv=X[j][k];if(xv==null)continue;if(n<4)o+="<span class='th'><i class='hi hi-"+R.h[j][3]+"' aria-hidden='true'></i>"+_dnaEsc(R.h[j][1])+'<em>'+_dnaEsc(_dnaFmt(xv,[u[0],'']))+'</em></span>';n++;}if(n>4)o+="<span class='tm'>+"+(n-4)+' more hero'+(n-4===1?'':'es')+'</span>';return o+(n&&u[1]?"<span class='tm'>"+_dnaEsc(u[1])+'</span>':'');}function _dnaTipShow(out,i,pin){var tip=out.querySelector('.dnx-tip'),svg=out.querySelector('.dnx-svg');if(!tip||!svg||!out._dc)return;out._dpin=pin?i:null;var ds=svg.querySelectorAll('circle.dot');for(var j=0;j<ds.length;j++)ds[j].classList.toggle('on',i!==null&&j===i);if(i===null){tip.hidden=true;return;}tip.innerHTML=_dnaTipHtml(out._dc,i);tip.hidden=false;var box=tip.parentNode.getBoundingClientRect(),c=ds[i].getBoundingClientRect(),x=c.left+c.width/2-box.left,y=c.top-box.top,l=Math.max(6,Math.min(x-tip.offsetWidth/2,box.width-tip.offsetWidth-6)),t=y-tip.offsetHeight-10;if(t<6)t=y+c.height+10;tip.style.left=l+'px';tip.style.top=t+'px';}function _dnaTipWire(out){if(out._dnaw)return;out._dnaw=1;out.addEventListener('mouseover',function(e){var t=e.target;if(t.classList&&t.classList.contains('hit')&&out._dpin==null)_dnaTipShow(out,+t.getAttribute('data-k'),false);});out.addEventListener('mouseout',function(e){var t=e.target;if(t.classList&&t.classList.contains('hit')&&out._dpin==null)_dnaTipShow(out,null,false);});out.addEventListener('click',function(e){var t=e.target;if(!t.classList||!t.classList.contains('hit'))return;var i=+t.getAttribute('data-k');_dnaTipShow(out,out._dpin===i?null:i,out._dpin!==i);});}function _dnaTipClose(e){var os=document.querySelectorAll('.dnx');for(var i=0;i<os.length;i++){var o=os[i];if(o._dpin==null||(e.type==='click'&&e.target.classList&&e.target.classList.contains('hit')&&o.contains(e.target)))continue;_dnaTipShow(o,null,false);}}document.addEventListener('click',_dnaTipClose);document.addEventListener('keydown',function(e){if(e.key==='Escape')_dnaTipClose(e);});function _duoTip(box,row,pin){var tip=box.querySelector('.duo-tip');if(!tip)return;var on=box.querySelectorAll('.duo-hit.on');for(var i=0;i<on.length;i++)on[i].classList.remove('on');box._dpin=pin&&row?row:null;if(!row){tip.hidden=true;return;}row.classList.add('on');var src=row.querySelector('.duo-tipc');tip.innerHTML=src?src.innerHTML:'';tip.hidden=false;var b=box.getBoundingClientRect(),dot=row.querySelector('.duo-track b,.tip-at'),d=(dot||row).getBoundingClientRect(),x=d.left+d.width/2-b.left,y=d.top-b.top,l=Math.max(8,Math.min(x-tip.offsetWidth/2,b.width-tip.offsetWidth-8)),t=y-tip.offsetHeight-12;if(t<8)t=y+d.height+12;tip.style.left=l+'px';tip.style.top=t+'px';}function _duoRow(e){return e.target&&e.target.closest?e.target.closest('.duo-hit'):null;}function _duoToggle(r){var bx=r.closest('.duo-tipbox');if(bx)_duoTip(bx,bx._dpin===r?null:r,bx._dpin!==r);}document.addEventListener('mouseover',function(e){var r=_duoRow(e),bx=r&&r.closest('.duo-tipbox');if(bx&&!bx._dpin)_duoTip(bx,r,false);});document.addEventListener('mouseout',function(e){var r=_duoRow(e);if(!r||(e.relatedTarget&&r.contains(e.relatedTarget)))return;var bx=r.closest('.duo-tipbox');if(bx&&!bx._dpin)_duoTip(bx,null,false);});document.addEventListener('focusin',function(e){var r=_duoRow(e),bx=r&&r.closest('.duo-tipbox');if(bx&&!bx._dpin)_duoTip(bx,r,false);});document.addEventListener('focusout',function(e){var r=_duoRow(e),bx=r&&r.closest('.duo-tipbox');if(bx&&!bx._dpin)_duoTip(bx,null,false);});document.addEventListener('click',function(e){var r=_duoRow(e),bs=document.querySelectorAll('.duo-tipbox');for(var i=0;i<bs.length;i++){if(r&&bs[i].contains(r))continue;_duoTip(bs[i],null,false);}if(r)_duoToggle(r);});document.addEventListener('keydown',function(e){var r=_duoRow(e);if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();_duoToggle(r);return;}if(e.key!=='Escape')return;var bs=document.querySelectorAll('.duo-tipbox');for(var i=0;i<bs.length;i++)_duoTip(bs[i],null,false);});function applyDna(ps){drawDna(ps);}function resizeDna(ps){drawDna(ps);}document.addEventListener('DOMContentLoaded',function(){_scaleSync();var ws=document.querySelectorAll("[id^='dnawrap-']");for(var i=0;i<ws.length;i++)drawDna(ws[i].id.slice(8));});window.SEASONAL=window.SEASONAL||{};function ensureSeasonal(ps,cb){if(window.SEASONAL[ps])cb();else loadAsset('seasonal/'+encodeURIComponent(ps)+'.js',cb);}function showDna(ps,role,btn){var w=document.getElementById('dnawrap-'+ps);w.setAttribute('data-role',role);w.setAttribute('data-hero','all');setPressed(btn.parentNode.getElementsByClassName('dbtn'),btn);var hr=w.getElementsByClassName('dnaheroes');for(var i=0;i<hr.length;i++)if(hr[i].getAttribute('data-role')===role){var b=hr[i].getElementsByClassName('dhero');setPressed(b,b[0]);}applyDna(ps);}function showDnaHero(ps,slug,btn){document.getElementById('dnawrap-'+ps).setAttribute('data-hero',slug);setPressed(btn.parentNode.getElementsByClassName('dhero'),btn);applyDna(ps);}function showRolePane(wrap,role,btn){var w=document.getElementById(wrap);if(!w)return;var ps=w.getElementsByClassName('role-pane');for(var i=0;i<ps.length;i++)ps[i].style.display=(ps[i].getAttribute('data-role')===role)?'':'none';setPressed(btn.parentNode.getElementsByClassName('dbtn'),btn);}function _heroSwitchSync(){var hm=document.getElementById('heroes-mode'),sw=document.getElementById('hero-switch');if(!hm||!sw)return;var t=document.getElementById('tab-'+hm.getAttribute('data-active'));if(!t)return;var ti=t.getElementsByTagName('i')[0],si=sw.getElementsByTagName('i')[0];if(ti&&si&&si.className!==ti.className)si.className=ti.className;var nm='',c=t.childNodes;for(var i=0;i<c.length;i++)if(c[i].nodeType===3)nm+=c[i].nodeValue;var r=t.getAttribute('data-role')||'',sm=t.getElementsByTagName('small')[0],cr=sm?sm.innerHTML.replace("<em>Quick Match</em>"," \u00b7 QM"):'';var q=function(s){return sw.getElementsByClassName(s)[0];};if(q('hsw-nm').textContent!==nm)q('hsw-nm').textContent=nm;if(q('hsw-role').textContent!==r)q('hsw-role').textContent=r;if(q('hsw-crown').innerHTML!==cr)q('hsw-crown').innerHTML=cr;if(sw.getAttribute('data-role')!==r)sw.setAttribute('data-role',r);var tt=t.getAttribute('title');if(tt!==sw.getAttribute('title')){if(tt)sw.setAttribute('title',tt);else sw.removeAttribute('title');}}function heroPicker(open){var pn=document.getElementById('hero-panel'),sw=document.getElementById('hero-switch');if(!pn||!sw)return;if(open===undefined)open=pn.hidden;if(open===!pn.hidden)return;var sc=document.getElementById('hero-scrim');if(open&&!sc){sc=document.createElement('div');sc.id='hero-scrim';sc.className='hp-scrim';sc.hidden=true;document.body.appendChild(sc);}var had=pn.contains(document.activeElement);pn.hidden=!open;if(sc)sc.hidden=!open;sw.setAttribute('aria-expanded',open?'true':'false');if(open){_hpFit();window.addEventListener('resize',_hpFit);window.addEventListener('scroll',_hpFit);var a=pn.querySelector("[role='tab'][aria-selected='true']");if(!a||!a.offsetParent){var ts=pn.querySelectorAll("[role='tab']");a=null;for(var i=0;i<ts.length;i++)if(ts[i].offsetParent){a=ts[i];break;}}if(a){a.focus({preventScroll:true});_hpReveal(a);}}else{window.removeEventListener('resize',_hpFit);window.removeEventListener('scroll',_hpFit);if(had)sw.focus({preventScroll:true});}}function _hpFit(){var pn=document.getElementById('hero-panel');if(!pn||pn.hidden)return;var op=pn.offsetParent,top=(op?op.getBoundingClientRect().top:0)+pn.offsetTop;pn.style.maxHeight=Math.max(200,window.innerHeight-Math.max(0,top)-(window.innerWidth<=640?0:12))+'px';}function heroPickRole(role){var pn=document.getElementById('hero-panel');if(!pn)return;var next=(pn.getAttribute('data-filter')===role)?'':role;_hpFilter(next);try{localStorage.setItem('heroPickRole',next);}catch(e){}pn.scrollTop=0;_hpFit();}function _hpFilter(role){var pn=document.getElementById('hero-panel');if(!pn)return;if(role)pn.setAttribute('data-filter',role);else pn.removeAttribute('data-filter');var bs=pn.getElementsByClassName('hp-rbtn');for(var i=0;i<bs.length;i++){var on=bs[i].getAttribute('data-role')===role;bs[i].setAttribute('aria-pressed',on?'true':'false');if(on)bs[i].setAttribute('title','Show every hero');else bs[i].removeAttribute('title');}}(function(){var pn=document.getElementById('hero-panel');if(!pn)return;var r='';try{r=localStorage.getItem('heroPickRole')||'';}catch(e){}if(r==='Vanguard'||r==='Duelist'||r==='Strategist')_hpFilter(r);pn.addEventListener('scroll',function(){pn.classList.toggle('hp-scrolled',pn.scrollTop>2);});})();function _jumpPanel(){var pm=document.getElementById('players-mode');if(pm&&pm.style.display!=='none')return pview()==='roster'?null:document.getElementById('pp-'+pm.getAttribute('data-active'));var hm=document.getElementById('heroes-mode');return hm?document.getElementById('panel-'+hm.getAttribute('data-active')):null;}function heroJump(btn,key,now){var p=btn&&btn.closest?btn.closest('.hero-panel,.player-panel'):null;if(!p)p=_jumpPanel();var ts=p?p.querySelectorAll("[data-jump='"+key+"']"):[],t=null;for(var i=0;i<ts.length;i++)if(ts[i].offsetParent){t=ts[i];break;}if(!t)return;if(now&&window._hsubNow)_hsubNow();var sub=document.getElementById('hero-sub');barJump(t,now,sub&&getComputedStyle(sub).display!=='none'?sub.offsetHeight:0);}function barJump(t,now,more){var bar=document.querySelector('.topbar'),h=more||0;if(bar){var st=parseFloat(getComputedStyle(bar).top);h+=Math.max(0,isNaN(st)?bar.getBoundingClientRect().bottom:bar.offsetHeight+st);}var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;window.scrollTo({top:Math.max(0,t.getBoundingClientRect().top+window.pageYOffset-h-10),behavior:rm||now?'auto':'smooth'});}(function(){var bar=document.querySelector('.topbar');if(!bar||!document.querySelector('.hjump'))return;var sub=document.createElement('div');sub.id='hero-sub';sub.className='hsub';sub.setAttribute('aria-hidden','true');var inner=document.createElement('div');inner.className='hsub-in';sub.appendChild(inner);bar.parentNode.insertBefore(sub,bar.nextSibling);var mq=window.matchMedia?window.matchMedia('(min-width:641px)'):null,src,raf=0;function row(){var p=_jumpPanel();return p?p.getElementsByClassName('hjump')[0]||null:null;}function lit(g,cur){if(!g)return;var bs=g.getElementsByTagName('button'),pm=document.getElementById('players-mode');for(var j=0;j<bs.length;j++){var k=(bs[j].getAttribute('onclick')||'').split("'")[1],one=bs[j].getAttribute('data-in');if(one&&pm)bs[j].hidden=one!==pm.getAttribute('data-pmode');if(k===cur)bs[j].setAttribute('aria-current','true');else bs[j].removeAttribute('aria-current');}}function tick(){raf=0;var r=row();if(r!==src){src=r;inner.innerHTML='';if(r)inner.appendChild(r.cloneNode(true));}var b=Math.max(0,bar.getBoundingClientRect().bottom),wide=!mq||mq.matches,on=!!(r&&r.offsetParent&&wide&&r.getBoundingClientRect().bottom<b);sub.style.top=b+'px';if(sub.classList.contains('on')!==on){sub.classList.toggle('on',on);if(on)sub.removeAttribute('aria-hidden');else sub.setAttribute('aria-hidden','true');}var cur='';if(r&&r.offsetParent&&wide){var ms=r.parentNode.querySelectorAll('.hjump-t'),vis=[],line=b+(on?sub.offsetHeight:0)+40;for(var i=0;i<ms.length;i++)if(ms[i].offsetParent)vis.push(ms[i]);for(i=0;i<vis.length;i++)if(vis[i].getBoundingClientRect().top<=line)cur=vis[i].getAttribute('data-jump');if(cur&&vis.length&&window.innerHeight+window.pageYOffset>=document.documentElement.scrollHeight-2)cur=vis[vis.length-1].getAttribute('data-jump');}lit(r,cur);lit(inner.firstChild,cur);}function req(){if(!raf)raf=requestAnimationFrame(tick);}window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',req);window._hsubSync=req;window._hsubNow=tick;req();})();(function(){var s=document.getElementById('data-stamp'),m=document.getElementById('main-content'),d=s?s.getAttribute('data-through'):'';if(!d||!m||document.getElementById('data-stale'))return;var p=d.split('-'),t=Date.UTC(+p[0],+p[1]-1,+p[2]),n=new Date(),age=Math.round((Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())-t)/864e5);if(!(age>3))return;var o={month:'short',day:'numeric',timeZone:'UTC'};if(+p[0]!==n.getUTCFullYear())o.year='numeric';var e=document.createElement('p');e.className='stale';e.id='data-stale';e.innerHTML="<svg class='ic' aria-hidden='true'><use href='#i-alert'/></svg><span>These numbers only "+"run through <b>"+new Date(t).toLocaleDateString('en-US',o)+"</b>, "+age+" days ago.</span>";m.insertBefore(e,m.firstChild);})();function _hpReveal(t){var pn=document.getElementById('hero-panel');if(!pn||!t)return;var p=pn.getBoundingClientRect(),r=t.getBoundingClientRect(),hh=pn.getElementsByClassName('hp-head')[0],top=p.top+(hh?hh.offsetHeight:0)+8;if(r.top<top)pn.scrollTop-=top-r.top;else if(r.bottom>p.bottom-8)pn.scrollTop+=r.bottom-p.bottom+8;}document.addEventListener('click',function(e){var pk=document.getElementById('hero-pick'),pn=document.getElementById('hero-panel');if(!pk||!pn||pn.hidden)return;if(!pk.contains(e.target))heroPicker(false);},true);document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var pn=document.getElementById('hero-panel');if(!pn||pn.hidden)return;e.preventDefault();heroPicker(false);var sw=document.getElementById('hero-switch');if(sw)sw.focus();});document.addEventListener('focusout',function(e){var pk=document.getElementById('hero-pick'),pn=document.getElementById('hero-panel');if(!pk||!pn||pn.hidden||!e.relatedTarget)return;if(pk.contains(e.target)&&!pk.contains(e.relatedTarget))heroPicker(false);});(function(){var g=document.getElementById('hero-tabs');if(!g)return;g.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest("[role='tab']"):null;if(!t)return;heroPicker(false);if(e.isTrusted&&t.getAttribute('aria-selected')==='true'){var p=document.getElementById(t.getAttribute('aria-controls'));if(p&&p.style.display!=='none'){e.stopPropagation();e.preventDefault();}}},true);})();window.addEventListener('pageshow',function(e){if(e.persisted)heroPicker(false);});function ensureTpl(pid,tid){if(document.getElementById(pid))return true;var t=document.getElementById(tid);if(!t||!t.content)return false;var f=document.importNode(t.content,true);if(window.hydrateFold)hydrateFold(f);var sc=f.querySelectorAll('script');for(var i=0;i<sc.length;i++){var o=sc[i],n=document.createElement('script');for(var a=0;a<o.attributes.length;a++)n.setAttribute(o.attributes[a].name,o.attributes[a].value);n.textContent=o.textContent;o.parentNode.replaceChild(n,o);}t.parentNode.replaceChild(f,t);if(window.tuckNotes)tuckNotes(document.getElementById(pid));if(window.drawCareers)drawCareers();if(window.drawRankArcs)drawRankArcs();if(window.heroTablesDecorate)heroTablesDecorate(document.getElementById(pid));if(window._scaleSync)_scaleSync();return true;}function ensurePanel(slug){return ensureTpl('panel-'+slug,'tpl-'+slug);}function ensurePlayer(ps){return ensureTpl('pp-'+ps,'tpl-pp-'+ps);}function showHero(slug,btn){ensurePanel(slug);var ps=document.getElementsByClassName('hero-panel');for(var i=0;i<ps.length;i++)ps[i].style.display=(ps[i].id==='panel-'+slug)?'':'none';var ho=document.getElementById('hero-home');if(ho)ho.style.display='none';setPressed(document.getElementById('hero-tabs').getElementsByClassName('tab'),btn);document.getElementById('heroes-mode').setAttribute('data-active',slug);_heroBar(true);_heroSwitchSync();applyHeroMode(slug,_heroMode);_hhash(slug);markTableOverflow();fitRadars();if(window.kitSync)kitSync();window.scrollTo(0,0);}function pmode(){return document.getElementById('players-mode').getAttribute('data-pmode')||'qm';}function pressModebar(mode){var mb=document.querySelectorAll('#proster .pmodes .vbtn,#pm-all .vbtn');for(var k=0;k<mb.length;k++){var on=mb[k].getAttribute('data-m')===mode;mb[k].classList.toggle('active',on);mb[k].setAttribute('aria-pressed',on?'true':'false');}}function _playerSwitchSync(){var pm=document.getElementById('players-mode'),sw=document.getElementById('player-switch');if(!pm||!sw)return;var ps=pm.getAttribute('data-active');var v=document.getElementById('pp-'+ps+'-view-'+pmode())||document.getElementById('pp-'+ps+'-view-qm')||document.getElementById('pp-'+ps+'-view-comp');if(!v)return;var q=function(c){return sw.getElementsByClassName(c)[0];},g=function(a){return v.getAttribute('data-sw-'+a)||'';};var i=sw.getElementsByTagName('i')[0];if(i&&i.className!==g('hi'))i.className=g('hi');if(sw.getAttribute('data-role')!==g('role'))sw.setAttribute('data-role',g('role'));var n=+g('crowns'),cr=n?_CROWN+' '+n+' crown'+(n===1?'':'s'):'';if(q('hsw-nm').textContent!==g('name'))q('hsw-nm').textContent=g('name');if(q('hsw-role').textContent!==g('rank'))q('hsw-role').textContent=g('rank');if(q('hsw-crown').innerHTML!==cr)q('hsw-crown').innerHTML=cr;}function applyPanelMode(ps,mode){ensurePlayer(ps);for(var i=0;i<_VIEWS.length;i++){var el=document.getElementById('pp-'+ps+'-view-'+_VIEWS[i]);if(el)el.style.display=(_VIEWS[i]===mode)?'':'none';}var pp=document.getElementById('pp-'+ps);if(pp)pp.setAttribute('data-mode',mode);}function showActivePanel(ps,mode){ensurePlayer(ps);var pp=document.querySelectorAll('.player-panel:not(.map-panel)');for(var i=0;i<pp.length;i++)pp[i].style.display=(pp[i].id==='pp-'+ps)?'':'none';var _rw=document.querySelectorAll('#proster tbody tr');for(var i=0;i<_rw.length;i++){var on=_rw[i].getAttribute('data-ps')===ps;_rw[i].classList.toggle('prow-on',on);if(on)_rw[i].setAttribute('aria-current','true');else _rw[i].removeAttribute('aria-current');}_playerSwitchSync();if(window._hsubSync)_hsubSync();resizeDna(ps+'-'+mode);resizeSeason(ps);drawRankArc(ps);markTableOverflow();fitRadars();requestAnimationFrame(function(){requestAnimationFrame(function(){resizeDna(ps+'-'+mode);resizeSeason(ps);drawRankArc(ps);markTableOverflow();fitRadars();});});}function applyPlayerMode(mode){document.getElementById('players-mode').setAttribute('data-pmode',mode);pressModebar(mode);for(var i=0;i<_VIEWS.length;i++){var bd=document.getElementById('proster-'+_VIEWS[i]);if(bd)bd.style.display=(_VIEWS[i]===mode)?'':'none';}var ph=document.getElementById('players-home');if(ph){heroFront(ph,mode,mode);pwAgain();}var active=document.getElementById('players-mode').getAttribute('data-active');var lst=(window.PROSTER&&window.PROSTER[mode])||[];var pp=document.querySelectorAll('.player-panel:not(.map-panel)');for(var i=0;i<pp.length;i++)applyPanelMode(pp[i].id.slice(3),mode);var sel=(lst.indexOf(active)>=0)?active:(pview()==='roster'?null:(lst.length?lst[0]:null));if(sel){document.getElementById('players-mode').setAttribute('data-active',sel);showActivePanel(sel,mode);if(document.getElementById('players-mode').style.display!=='none'&&pview()!=='roster')_phash(sel,mode);}if(pview()==='roster'&&document.getElementById('players-mode').style.display!=='none')_hpush(_allHash());_playerSwitchSync();markTableOverflow();}function pview(){var p=document.getElementById('players-mode');return (p&&p.getAttribute('data-view'))||'profile';}function rosterView(on){var p=document.getElementById('players-mode');if(!p)return;p.setAttribute('data-view',on?'roster':'profile');var sw=document.getElementById('player-switch');if(sw){sw.setAttribute('aria-expanded',on?'true':'false');var a=sw.getElementsByClassName('hsw-all')[0];if(a)a.textContent=on?'Back to profile':'All players';}var al=document.getElementById('pm-all'),one=document.getElementById('pm-one');if(al)al.hidden=!on;if(one)one.hidden=!!(on&&al);if(window._hsubSync)_hsubSync();markTableOverflow();fitRadars();}function _allHash(){return '#p'+(pmode()==='comp'?'/comp':'');}function rosterOpen(){if(pview()==='roster'||!document.getElementById('proster-body'))return;rosterView(true);_hpush(_allHash());window.scrollTo(0,0);var s=document.getElementById('proster');if(s&&s.focus)s.focus({preventScroll:true});}function rosterClose(){var p=document.getElementById('players-mode');if(!p)return;showPlayer(p.getAttribute('data-active'));}var _ppLens='qm';function playerSwitch(){if(pview()==='roster')rosterClose();else playerPick();}function playerPick(open){var pn=document.getElementById('player-panel'),sw=document.getElementById('player-switch');if(!pn||!sw)return;if(open===undefined)open=pn.hidden;if(open===!pn.hidden)return;var sc=document.getElementById('player-scrim');if(open&&!sc){sc=document.createElement('div');sc.id='player-scrim';sc.className='hp-scrim';sc.hidden=true;document.body.appendChild(sc);}var had=pn.contains(document.activeElement);pn.hidden=!open;if(sc)sc.hidden=!open;sw.setAttribute('aria-expanded',open?'true':'false');if(open){_ppLens=pmode();var f=document.getElementById('qp-search');if(f)f.value='';_ppRender();pn.scrollTop=0;_ppFit();window.addEventListener('resize',_ppFit);window.addEventListener('scroll',_ppFit);var on=pn.querySelector('.pp-row.on');if(on)_ppReveal(on);if(f&&window.innerWidth>640)f.focus({preventScroll:true});}else{window.removeEventListener('resize',_ppFit);window.removeEventListener('scroll',_ppFit);if(had)sw.focus({preventScroll:true});}}function _ppFit(){var pn=document.getElementById('player-panel');if(!pn||pn.hidden)return;var op=pn.offsetParent,top=(op?op.getBoundingClientRect().top:0)+pn.offsetTop;pn.style.maxHeight=Math.max(200,window.innerHeight-Math.max(0,top)-(window.innerWidth<=640?0:12))+'px';}function _ppReveal(t){var pn=document.getElementById('player-panel');if(!pn||!t)return;var p=pn.getBoundingClientRect(),r=t.getBoundingClientRect(),hh=pn.getElementsByClassName('hp-head')[0],top=p.top+(hh?hh.offsetHeight:0)+8;if(r.top<top)pn.scrollTop-=top-r.top;else if(r.bottom>p.bottom-8)pn.scrollTop+=r.bottom-p.bottom+8;}function _ppRows(m){var t=document.getElementById('proster-'+m+'-tbl'),out=[];if(!t||!t.tBodies[0])return out;var rs=t.tBodies[0].rows;for(var i=0;i<rs.length;i++){var r=rs[i],a=r.querySelector('a.dlink');out.push({ps:r.getAttribute('data-ps')||'',nm:(a||r.cells[0]).textContent,rk:+(r.getAttribute('data-rk')||0),cr:+(r.getAttribute('data-cr')||0),aa:r.getAttribute('data-aa')||'',hi:r.getAttribute('data-hi')||'hi',mh:r.getAttribute('data-mh')||'',role:r.getAttribute('data-role')||''});}return out;}function _ppEsc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}function _ppMark(s,q){if(!q)return _ppEsc(s);var i=s.toLowerCase().indexOf(q);if(i<0)return _ppEsc(s);return _ppEsc(s.slice(0,i))+'<mark>'+_ppEsc(s.slice(i,i+q.length))+'</mark>'+_ppEsc(s.slice(i+q.length));}function _ppRender(){var pn=document.getElementById('player-panel'),ls=document.getElementById('qp-list');if(!pn||!ls)return;var f=document.getElementById('qp-search'),q=((f&&f.value)||'').trim().toLowerCase(),rows=_ppRows(_ppLens),pm=document.getElementById('players-mode'),act=pm?pm.getAttribute('data-active'):'',L=_ppLens==='comp'?'Competitive':'Quick Match';var hit=function(r){return !q||r.nm.toLowerCase().indexOf(q)>=0||r.mh.toLowerCase().indexOf(q)>=0;};var rk=rows.filter(function(r){return r.rk&&hit(r);}).sort(function(a,b){return a.rk-b.rk;});var nr=rows.filter(function(r){return !r.rk&&hit(r);}).sort(function(a,b){var x=a.nm.toLowerCase(),y=b.nm.toLowerCase();return x<y?-1:(x>y?1:0);});var hd="<div class='pp-colhead' aria-hidden='true'><span>#</span><span>Player</span><span>Crowns</span><span>All-around</span></div>";var row=function(r){var me=r.ps===act;return "<button type='button' class='pp-row"+(me?" on":"")+"' data-ps='"+_ppEsc(r.ps)+"' data-role='"+_ppEsc(r.role)+"'"+(me?" aria-current='true'":"")+">"+"<span class='rk"+(r.rk&&r.rk<=3?" g":"")+"'>"+(r.rk?"#"+r.rk:"\u2014")+"</span>"+"<span class='who'><i class='"+_ppEsc(r.hi)+"' aria-hidden='true'></i><span class='nm'><b>"+_ppMark(r.nm,q)+"</b><small>"+_ppMark(r.mh,q)+"</small></span></span>"+"<span class='cr'>"+(r.cr?_CROWN+r.cr:"")+"</span>"+"<span class='pb"+(r.aa?"":" mut")+"'>"+(r.aa||"\u2014")+"</span></button>";};var grp=function(t,n,note,list){return list.length?"<div class='pp-grp'>"+t+" <small>"+n+"</small>"+note+"</div><div class='pp-rows'>"+hd+list.map(row).join("")+"</div>":"";};ls.innerHTML=(rk.length+nr.length)?grp("Ranked in "+L,rk.length,"",rk)+grp("Not ranked yet",nr.length,"<em>\u00b7 too few games to place, A to Z</em>",nr):"<div class='pp-empty'>No player or main hero matches \u201c"+_ppEsc(q)+"\u201d</div>";var c=document.getElementById('qp-count');if(c)c.textContent=(q?(rk.length+nr.length)+" of ":"")+rows.length+" players";var bs=pn.querySelectorAll('.pp-lens .vbtn');for(var i=0;i<bs.length;i++){var o=bs[i].getAttribute('data-m')===_ppLens;bs[i].classList.toggle('active',o);bs[i].setAttribute('aria-pressed',o?'true':'false');}}function ppFilter(){_ppRender();var pn=document.getElementById('player-panel');if(pn)pn.scrollTop=0;}function ppLens(m){if(m===_ppLens)return;_ppLens=m;_ppRender();var pn=document.getElementById('player-panel');if(pn)pn.scrollTop=0;}function ppPick(ps){var m=_ppLens,pm=document.getElementById('players-mode');playerPick(false);if(!pm||!ps)return;if(ps===pm.getAttribute('data-active')&&m===pmode())return;if(m!==pmode()){if(document.getElementById('pp-'+ps)||document.getElementById('tpl-pp-'+ps)){pm.setAttribute('data-active',ps);applyPlayerMode(m);}else pm.setAttribute('data-pmode',m);}showPlayer(ps);}function ppBoard(){playerPick(false);rosterOpen();}(function(){var pn=document.getElementById('player-panel');if(!pn)return;pn.addEventListener('click',function(e){var b=e.target&&e.target.closest?e.target.closest('.pp-row'):null;if(b)ppPick(b.getAttribute('data-ps'));});pn.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target&&e.target.id==='qp-search'){var f0=pn.querySelector('.pp-row');if(f0){e.preventDefault();ppPick(f0.getAttribute('data-ps'));}return;}if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;var rs=pn.querySelectorAll('.pp-row'),i=-1;for(var k=0;k<rs.length;k++)if(rs[k]===document.activeElement){i=k;break;}e.preventDefault();var t=e.key==='ArrowDown'?(rs[i+1]||rs[0]):(i>0?rs[i-1]:document.getElementById('qp-search'));if(t){t.focus({preventScroll:true});if(t.classList.contains('pp-row'))_ppReveal(t);else pn.scrollTop=0;}});pn.addEventListener('scroll',function(){pn.classList.toggle('hp-scrolled',pn.scrollTop>2);});})();document.addEventListener('click',function(e){var pk=document.getElementById('player-pick'),pn=document.getElementById('player-panel');if(!pk||!pn||pn.hidden)return;if(!pk.contains(e.target))playerPick(false);},true);document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var pn=document.getElementById('player-panel');if(!pn||pn.hidden)return;e.preventDefault();playerPick(false);var sw=document.getElementById('player-switch');if(sw)sw.focus();});document.addEventListener('focusout',function(e){var pk=document.getElementById('player-pick'),pn=document.getElementById('player-panel');if(!pk||!pn||pn.hidden||!e.relatedTarget)return;if(pk.contains(e.target)&&!pk.contains(e.relatedTarget))playerPick(false);});function _phash(ps,m,to){_hpush('#p-'+encodeURIComponent(ps)+(m!=='qm'?'/'+m:'')+(to?'/'+to:''));}function _pdec(s){if(s.indexOf('%')<0)return s;try{return decodeURIComponent(s);}catch(e){return s;}}function showPlayerMode(mode,btn){applyPlayerMode(mode);}function _ptrophy(ps){var v=document.getElementById('pp-'+ps+'-view-'+pmode()),c=v?v.querySelector('.tpq-sec'):null;if(c&&c.scrollIntoView)c.scrollIntoView({block:'start'});return c;}function showPlayer(ps,to){if(!ensurePlayer(ps))return;var m=pmode();if(!document.getElementById('pp-'+ps+'-view-'+m)){m=document.getElementById('pp-'+ps+'-view-qm')?'qm':'comp';}document.getElementById('players-mode').setAttribute('data-active',ps);var _wasRoster=(pview()==='roster');if(_wasRoster)rosterView(false);if(m!==pmode()){applyPlayerMode(m);}else{applyPanelMode(ps,m);showActivePanel(ps,m);}var _tc=(to==='trophies')?_ptrophy(ps):null;_phash(ps,m,_tc?to:'');var _pn=document.getElementById('pp-'+ps);if(!_tc){if(_pn&&_pn.scrollIntoView)_pn.scrollIntoView({block:'start'});else window.scrollTo(0,0);}var _fe=_tc||_pn;if(_wasRoster&&_fe&&_fe.focus)_fe.focus({preventScroll:true});}function showMode(m,btn){var sec={heroes:'heroes-mode',players:'players-mode',maps:'maps-mode',leaderboard:'leaderboard-mode',hall:'hall-mode',teammates:'teammates-mode',changelog:'changelog-mode'};var _tgt=document.getElementById(sec[m]),_wasOn=!!(_tgt&&_tgt.style.display!=='none');for(var k in sec){var el=document.getElementById(sec[k]);if(el)el.style.display=(k===m)?'':'none';}_heroBar(m==='heroes');document.getElementById('player-modebar').style.display=(m==='players')?'':'none';_mapSwitchSync();var mmb=document.getElementById('map-modebar');if(mmb)mmb.style.display=(m==='maps')?'':'none';var lmb=document.getElementById('lead-modebar');if(lmb)lmb.style.display=(m==='leaderboard')?'':'none';var hmb=document.getElementById('hall-modebar');if(hmb)hmb.style.display=(m==='hall')?'':'none';setPressed(btn.parentNode.getElementsByClassName('mbtn'),btn);if(_wasOn){if(m==='heroes'&&!_navRestoring&&_tgt.getAttribute('data-active'))heroHome();if(m==='leaderboard'&&!_navRestoring&&_tgt.getAttribute('data-who')){crEverybody();window.scrollTo(0,0);}if(m==='hall'&&!_navRestoring&&(_tgt.getAttribute('data-view')==='board'||_hlBox().value))hofGo({who:'',v:'front'});if(m==='maps'&&!_navRestoring&&_tgt.getAttribute('data-active')){atEverybody();window.scrollTo(0,0);}if(m==='teammates'&&!_navRestoring&&_tgt.getAttribute('data-one'))mtEverybody();if(m==='players'&&!_navRestoring&&pview()!=='roster')rosterOpen();return;}if(m==='heroes'){var _ha=_tgt.getAttribute('data-active');if(_ha){_hhash(_ha);resizeHero(_ha);}else _homeHash();}else if(m==='players'){applyPlayerMode(pmode());if(pview()==='roster')_hpush(_allHash());else _phash(document.getElementById('players-mode').getAttribute('data-active'),pmode());}else if(m==='maps'){atShow();_hpush(atAddr());}else if(m==='leaderboard'){crShow();_hpush(crAddr());}else if(m==='hall'){hofShow();_hpush(_hlAddr());}else if(m==='teammates'){mtShow();_hpush(mtAddr());}else if(m==='changelog'){_clogSeen();_hpush('#c');}markTableOverflow();fitRadars();if(window.kitSync)kitSync();window.scrollTo(0,0);}function _hofD(){return document.getElementById('hall-mode');}function _hofJumpPlayer(e,q){if(e&&e.preventDefault)e.preventDefault();var mb=document.getElementById('mode-hall');if(mb)mb.click();hofGo({s:'fame',m:'qm',v:'front',who:decodeURIComponent(q)});return false;}function hofSection(s){hofGo({s:s,v:'front'});}function hofMode(m){hofGo({m:m});}function hofStat(sec,k){hofGo({s:sec,k:k,v:'board'});}function _hofCards(sec){var d=_hofD();if(!d)return;var k=d.getAttribute('data-'+sec),cs=document.querySelectorAll('#hof-pick-'+sec+' .hl-st');for(var i=0;i<cs.length;i++){var on=cs[i].getAttribute('data-k')===k;cs[i].classList.toggle('active',on);cs[i].setAttribute('aria-pressed',on?'true':'false');if(on&&cs[i].parentNode.scrollWidth>cs[i].parentNode.clientWidth)cs[i].parentNode.scrollLeft=cs[i].offsetLeft-60;}}function _hofTitle(){var d=_hofD(),t=document.getElementById('hof-bt');if(!d||!t)return;var s=d.getAttribute('data-section');if(s==='signature'){var h=_HLH[d.getAttribute('data-hero')];t.textContent=h?h[0]:'';return;}var c=document.querySelector('#hof-pick-'+s+" .hl-st[data-k='"+d.getAttribute('data-'+s)+"']");t.textContent=c?(c.getAttribute('data-t')||''):'';}function hofHero(v,tile){hofGo({s:'signature',k:v,v:'board'});if(tile){var sw=document.getElementById('hof-sigsw');if(sw)sw.focus();}}function _hofHeroOn(){var d=_hofD(),v=d.getAttribute('data-hero');var ts=document.querySelectorAll('#hof-sigpanel .hof-sigtile'),t=null;for(var i=0;i<ts.length;i++){var on=ts[i].getAttribute('data-hs')===v;ts[i].classList.toggle('on',on);ts[i].setAttribute('aria-pressed',on?'true':'false');if(on)t=ts[i];}var sw=document.getElementById('hof-sigsw');if(sw&&t){var n=+t.getAttribute('data-n')||0,ic=t.querySelector('i');sw.innerHTML=(ic?ic.outerHTML:'')+"<span class='hof-sigsw-t'><b>"+_hofEsc(t.getAttribute('data-name')||'')+"</b><small>"+_hofEsc(t.getAttribute('data-role')||'')+' · '+n+' signature stat'+(n===1?'':'s')+"</small></span><span class='hof-sigsw-c' aria-hidden='true'></span>";}hofSigPick(false);}function hofSigPick(open){var sw=document.getElementById('hof-sigsw'),pn=document.getElementById('hof-sigpanel');if(!sw||!pn)return;if(open===undefined)open=pn.hidden;pn.hidden=!open;sw.setAttribute('aria-expanded',open?'true':'false');if(!open)return;var f=pn.querySelector('.hof-sigfind');if(f&&f.value){f.value='';hofSigFind(f);}if(f&&window.matchMedia&&window.matchMedia('(hover:hover)').matches)f.focus({preventScroll:true});}function hofSigFind(f){var q=(f.value||'').trim().toLowerCase(),pn=document.getElementById('hof-sigpanel');if(!pn)return;var any=false;var gs=pn.getElementsByClassName('hof-sigrole');for(var i=0;i<gs.length;i++){var ts=gs[i].getElementsByClassName('hof-sigtile'),n=0;for(var j=0;j<ts.length;j++){var hit=!q||(ts[j].getAttribute('data-name')||'').toLowerCase().indexOf(q)>=0;ts[j].hidden=!hit;if(hit)n++;}gs[i].hidden=!n;if(n)any=true;}var none=pn.getElementsByClassName('hof-signone')[0];if(none)none.hidden=any;}function hofRole(r,btn){var d=_hofD();d.setAttribute('data-role',r);var bs=btn.parentNode.getElementsByClassName('hrole');for(var i=0;i<bs.length;i++){var on=bs[i]===btn;bs[i].classList.toggle('active',on);bs[i].setAttribute('aria-pressed',on?'true':'false');}hofApply();}function _hofActive(){var d=_hofD();if(!d)return null;var s=d.getAttribute('data-section'),m=d.getAttribute('data-hmode');var k=(s==='fame')?d.getAttribute('data-fame'):(s==='shame')?d.getAttribute('data-shame'):d.getAttribute('data-hero');return _hofPanel('hof-'+s+'-'+m+'-'+k);}var _hofPH={};function _hofPanel(id){ensureTpl(id,'tpl-'+id);var e=document.getElementById(id),k;if(!e&&_hofPH[id]&&(k=document.querySelector('#hall-board .hof-key'))){k.insertAdjacentHTML('beforebegin',_hofPH[id]);delete _hofPH[id];e=document.getElementById(id);}return e;}function _hofFar(hs,m){var f='signature-'+hs;if(!_HOFSB||_hofPanel('hof-signature-'+m+'-'+hs))return 1;if(_hofPF[f]===false){_hofPF[f]=undefined;return -1;}if(_hofPF[f]===undefined)_hofFetch(f);return 0;}function hofShow(){var d=_hofD();if(!d)return;if(_HOFSB)d.classList.add('hof-sb');var s=d.getAttribute('data-section'),m=d.getAttribute('data-hmode'),bs=d.querySelectorAll('.hsec'),i;for(i=0;i<bs.length;i++)if(bs[i].getAttribute('data-s')===s)setPressed(bs,bs[i]);bs=document.querySelectorAll('#hall-modebar .vbtn');for(i=0;i<bs.length;i++)if(bs[i].getAttribute('data-m')===m)setPressed(bs,bs[i]);if(s==='signature')_hofHeroOn();else _hofCards(s);var rb=document.getElementById('hof-rolebar');if(rb)rb.style.display=(s==='signature')?'none':'';var fb=document.getElementById('hof-filter');if(fb){var byHero=s!=='signature';fb.placeholder='Filter by '+(byHero?'hero or player':'player')+'…';fb.setAttribute('aria-label','Filter records by '+(byHero?'hero or player':'player'));}if(d.getAttribute('data-view')!=='board'){ensureTpl('hl-'+s+'-'+m,'tpl-hl-'+s+'-'+m);hlWhose();return;}var bt=document.getElementById('hl-back-t');if(bt)bt.textContent=s==='signature'?'All heroes':'All records';var far=s==='signature'?_hofFar(d.getAttribute('data-hero'),m):1;d.classList.toggle('hof-far',!far);if(far<1){_hofFail(far<0,'These feats could not be loaded. Check your connection, then pick the hero again.');}var want=_hofActive();var ps=d.getElementsByClassName('hof-panel');for(i=0;i<ps.length;i++){ps[i].style.display=(ps[i]===want)?'':'none';}hofNames(want);hofApply();_hofTitle();markTableOverflow();}function hofNames(p){var dl=document.getElementById('hof-names');if(!dl)return;dl.innerHTML='';if(!p)return;var hn=p.getAttribute('data-hnames'),pn=p.getAttribute('data-pnames');var opts=[];if(hn||pn){opts=(hn?hn.split('|'):[]).concat(pn?pn.split('|'):[]);}else{var seen={},rows=p.querySelectorAll('tr[data-player]');for(var i=0;i<rows.length;i++){var h=rows[i].getAttribute('data-hero')||'',q=rows[i].getAttribute('data-player')||'';if(h&&!seen['h:'+h]){seen['h:'+h]=1;opts.push(h);}if(q&&!seen['p:'+q]){seen['p:'+q]=1;opts.push(q);}}}opts=opts.filter(Boolean);opts.sort();for(var j=0;j<opts.length;j++){var o=document.createElement('option');o.value=opts[j];dl.appendChild(o);}}var _HOFART={"adam_warlock":"bgp158","angela":"bgp52","black_cat":"bgp124","black_panther":"bgp128","black_widow":"bgp130","blade":"bgp131","captain_america":"bgp64","cloak_and_dagger":"bgp157","cyclops":"bgp134","daredevil":"bgp136","deadpool":"bgp74","deadpool_duelist":"bgp74","deadpool_vanguard":"bgp74","devil_dinosaur":"bgp83","doctor_strange":"bgp66","dracula":"bgp95","elsa_bloodstone":"bgp138","emma_frost":"bgp98","gambit":"bgp159","gorr":"bgp140","groot":"bgp107","hawkeye":"bgp120","hela":"bgp129","hulk":"bgp109","human_torch":"bgp142","invisible_woman":"bgp160","iron_fist":"bgp144","iron_man":"bgp145","jeff":"bgp161","jubilee":"bgp162","loki":"bgp163","luna":"bgp84","magik":"bgp111","magneto":"bgp110","mantis":"bgp164","mister_fantastic":"bgp146","moon_knight":"bgp147","namor":"bgp143","nightcrawler":"bgp2","peni_parker":"bgp113","phoenix":"bgp148","psylocke":"bgp149","rocket":"bgp54","rogue":"bgp114","scarlet_witch":"bgp151","spider_man":"bgp127","squirrel_girl":"bgp152","star_lord":"bgp153","storm":"bgp154","the_hood":"bgp116","the_punisher":"bgp132","the_thing":"bgp121","thor":"bgp103","ultron":"bgp165","venom":"bgp122","white_fox":"bgp150","winter_soldier":"bgp155","wolverine":"bgp156"};var _HLH={"adam_warlock":["Adam Warlock","Strategist","205,156,77","0.48","0.17","24","bgp100","adam_warlock","0.499","0.335"],"angela":["Angela","Vanguard","227,178,74","0.54","0.25","0","bgp57","angela","0.499","0.335"],"black_cat":["Black Cat","Duelist","195,169,238","0.72","0.24","24","bgp91","black_cat","0.600","0.334"],"black_panther":["Black Panther","Duelist","121,95,226","0.70","0.36","0","bgp102","black_panther","0.593","0.335"],"black_widow":["Black Widow","Duelist","188,56,88","0.52","0.21","24","bgp63","black_widow","0.500","0.335"],"blade":["Blade","Duelist","152,56,30","0.62","0.22","0","bgp81","blade","0.549","0.296"],"captain_america":["Captain America","Vanguard","47,125,243","0.69","0.18","24","bgp42","captain_america","0.600","0.334"],"cloak_and_dagger":["Cloak & Dagger","Strategist","125,138,216","0.57","0.25","0","bgp112","cloak_and_dagger","0.570","0.283"],"cyclops":["Cyclops","Duelist","53,166,235","0.60","0.22","0","bgp71","cyclops","0.553","0.278"],"daredevil":["Daredevil","Duelist","224,0,102","0.57","0.23","0","bgp141","daredevil","0.546","0.275"],"deadpool":["Deadpool (Strategist)","Strategist","251,43,67","0.65","0.21","24","bgp59","deadpool","0.600","0.335"],"deadpool_duelist":["Deadpool (Duelist)","Duelist","251,43,67","0.65","0.21","24","bgp59","deadpool","0.600","0.335"],"deadpool_vanguard":["Deadpool (Vanguard)","Vanguard","251,43,67","0.65","0.21","24","bgp59","deadpool","0.600","0.335"],"devil_dinosaur":["Devil Dinosaur","Vanguard","209,81,111","0.64","0.22","0","bgp49","devil_dinosaur","0.600","0.277"],"doctor_strange":["Doctor Strange","Vanguard","244,122,0","0.53","0.20","0","bgp88","doctor_strange","0.499","0.253"],"dracula":["Dracula","Vanguard","154,41,57","0.62","0.21","0","bgp58","dracula","0.599","0.251"],"elsa_bloodstone":["Elsa Bloodstone","Duelist","236,143,104","0.63","0.24","0","bgp80","elsa_bloodstone","0.587","0.303"],"emma_frost":["Emma Frost","Vanguard","190,228,252","0.53","0.22","0","bgp70","emma_frost","0.504","0.263"],"gambit":["Gambit","Strategist","234,72,172","0.64","0.20","24","bgp51","gambit","0.600","0.335"],"gorr":["Gorr","Duelist","198,182,140","0.56","0.21","24","bgp87","gorr","0.535","0.335"],"groot":["Groot","Vanguard","120,166,66","0.61","0.20","24","bgp119","groot","0.564","0.335"],"hawkeye":["Hawkeye","Duelist","125,52,210","0.65","0.26","0","bgp44","hawkeye","0.584","0.335"],"hela":["Hela","Duelist","55,206,156","0.54","0.31","0","bgp65","hela","0.499","0.335"],"hulk":["Hulk","Vanguard","61,220,116","0.51","0.27","24","bgp78","hulk","0.510","0.335"],"human_torch":["Human Torch","Duelist","255,146,6","0.60","0.25","0","bgp50","human_torch","0.600","0.283"],"invisible_woman":["Invisible Woman","Strategist","85,191,242","0.63","0.28","0","bgp73","invisible_woman","0.600","0.335"],"iron_fist":["Iron Fist","Duelist","186,191,41","0.64","0.30","24","bgp135","iron_fist","0.598","0.335"],"iron_man":["Iron Man","Duelist","232,33,8","0.70","0.18","24","bgp45","iron_man","0.600","0.335"],"jeff":["Jeff the Land Shark","Strategist","75,112,209","0.45","0.26","24","bgp41","jeff","0.450","0.335"],"jubilee":["Jubilee","Strategist","250,220,64","0.63","0.20","0","bgp82","jubilee","0.587","0.253"],"loki":["Loki","Strategist","62,180,79","0.63","0.28","0","bgp0","loki","0.531","0.335"],"luna":["Luna Snow","Strategist","136,220,254","0.58","0.26","24","bgp96","luna","0.580","0.335"],"magik":["Magik","Duelist","252,188,90","0.62","0.24","0","bgp126","magik","0.599","0.287"],"magneto":["Magneto","Vanguard","160,67,223","0.48","0.16","24","bgp101","magneto","0.480","0.294"],"mantis":["Mantis","Strategist","178,222,11","0.63","0.29","24","bgp97","mantis","0.531","0.335"],"mister_fantastic":["Mister Fantastic","Duelist","66,137,216","0.72","0.27","0","bgp105","mister_fantastic","0.600","0.334"],"moon_knight":["Moon Knight","Duelist","208,212,221","0.66","0.19","24","bgp115","moon_knight","0.600","0.336"],"namor":["Namor","Duelist","1,165,163","0.62","0.19","24","bgp108","namor","0.549","0.335"],"nightcrawler":["Nightcrawler","Strategist","33,87,219","0.57","0.26","0","bgp46","nightcrawler","0.570","0.294"],"peni_parker":["Peni Parker","Vanguard","255,110,108","0.52","0.33","0","bgp48","peni_parker","0.520","0.335"],"phoenix":["Phoenix","Duelist","255,191,0","0.73","0.25","24","bgp47","phoenix","0.603","0.334"],"psylocke":["Psylocke","Duelist","215,73,233","0.59","0.23","24","bgp60","psylocke","0.513","0.335"],"rocket":["Rocket Raccoon","Strategist","224,123,71","0.65","0.42","0","bgp72","rocket","0.600","0.335"],"rogue":["Rogue","Vanguard","212,210,60","0.62","0.22","24","bgp86","rogue","0.575","0.335"],"scarlet_witch":["Scarlet Witch","Duelist","190,0,55","0.57","0.21","24","bgp93","scarlet_witch","0.520","0.335"],"spider_man":["Spider-Man","Duelist","252,90,94","0.65","0.20","24","bgp123","spider_man","0.600","0.335"],"squirrel_girl":["Squirrel Girl","Duelist","173,120,71","0.67","0.28","24","bgp92","squirrel_girl","0.600","0.335"],"star_lord":["Star-Lord","Duelist","211,165,0","0.63","0.23","0","bgp1","star_lord","0.561","0.309"],"storm":["Storm","Duelist","141,163,253","0.59","0.27","24","bgp69","storm","0.513","0.335"],"the_hood":["The Hood","Vanguard","209,29,33","0.60","0.20","0","bgp62","the_hood","0.600","0.226"],"the_punisher":["The Punisher","Duelist","155,151,143","0.62","0.14","24","bgp75","the_punisher","0.575","0.303"],"the_thing":["The Thing","Vanguard","195,118,39","0.49","0.17","24","bgp61","the_thing","0.501","0.335"],"thor":["Thor","Vanguard","129,167,217","0.55","0.23","0","bgp43","thor","0.525","0.275"],"ultron":["Ultron","Strategist","247,75,0","0.54","0.14","24","bgp106","ultron","0.499","0.303"],"venom":["Venom","Vanguard","114,116,159","0.64","0.17","24","bgp94","venom","0.572","0.335"],"white_fox":["White Fox","Strategist","81,217,224","0.70","0.26","0","bgp85","white_fox","0.600","0.335"],"winter_soldier":["Winter Soldier","Duelist","195,82,60","0.60","0.16","24","bgp53","winter_soldier","0.553","0.329"],"wolverine":["Wolverine","Duelist","240,211,4","0.58","0.22","24","bgp79","wolverine","0.580","0.335"]},_HLN={"black_cat":"Felicia Hardy","black_panther":"T'Challa, BP","black_widow":"Natasha Romanoff","captain_america":"Steve Rogers","cloak_and_dagger":"Cloak and Dagger, C&D, CnD","cyclops":"Scott Summers","daredevil":"Matt Murdock","deadpool":"Wade Wilson","deadpool_duelist":"Wade Wilson","deadpool_vanguard":"Wade Wilson","doctor_strange":"Dr Strange, Stephen Strange","emma_frost":"White Queen","gambit":"Remy LeBeau","gorr":"God Butcher","hawkeye":"Clint Barton","hulk":"Bruce Banner","human_torch":"Johnny Storm","invisible_woman":"Sue Storm, IW","iron_fist":"Lin Lie","iron_man":"Tony Stark","jubilee":"Jubilation Lee","luna":"Seol Hee","magik":"Illyana Rasputina","magneto":"Erik Lehnsherr","mister_fantastic":"Mr Fantastic, Reed Richards","moon_knight":"Marc Spector, MK","namor":"Sub-Mariner","nightcrawler":"Kurt Wagner","phoenix":"Jean Grey","rogue":"Anna Marie","scarlet_witch":"Wanda Maximoff","spider_man":"Peter Parker","squirrel_girl":"Doreen Green","star_lord":"Peter Quill","storm":"Ororo Munroe","the_hood":"Parker Robbins","the_punisher":"Frank Castle","the_thing":"Ben Grimm","venom":"Eddie Brock","white_fox":"Ami Han","winter_soldier":"Bucky Barnes","wolverine":"Logan"},_HLO={"fame":[["kills-t","KOs","in one game"],["final_hits-t","Final Hits","in one game"],["solo_kills-t","Solo Kills","in one game"],["assists-t","Assists","in one game"],["damage-t","Hero Damage","in one game"],["healing-t","Healing","in one game"],["kills-p","KOs","per 10 minutes"],["final_hits-p","Final Hits","per 10 minutes"],["solo_kills-p","Solo Kills","per 10 minutes"],["assists-p","Assists","per 10 minutes"],["damage-p","Hero Damage","per 10 minutes"],["healing-p","Healing","per 10 minutes"],["damage_taken-t","Damage Taken","in one game"],["damage_taken-p","Damage Taken","per 10 minutes"],["damage_avoided-r","Least Damage Taken",""],["kos_per_life-r","KOs per Life",""],["damage_efficiency-r","Damage Efficiency",""]],"shame":[["deaths-t","Most Deaths","in one game"],["deaths-p","Most Deaths","per 10 minutes"],["won_anyway-r","Won Anyway",""],["all_deaths_no_glory-r","All Deaths, No Glory",""],["tag_no_finish-r","All Tag, No Finish",""],["low_acc_mvp-r","Carried on Vibes",""],["healers_day_off-r","Healer's Day Off",""],["tanks_day_off-r","Tank's Day Off",""],["pacifist-r","Pacifist",""],["identity_crisis-r","Identity Crisis",""]]},_HLW={"i":0.3,"j":0.3,"l":0.3,"I":0.3," ":0.3,"f":0.35,"t":0.35,".":0.35,"'":0.35,"r":0.4,"(":0.4,")":0.4,"1":0.45,"-":0.45,"_":0.5,"s":0.55,"L":0.55,"a":0.6,"c":0.6,"e":0.6,"k":0.6,"o":0.6,"v":0.6,"x":0.6,"y":0.6,"z":0.6,"E":0.6,"F":0.6,"J":0.6,"7":0.6,"D":0.7,"Z":0.7,"0":0.7,"4":0.7,"&":0.7,"C":0.75,"G":0.75,"H":0.75,"K":0.75,"N":0.75,"O":0.75,"U":0.75,"X":0.75,"Y":0.75,"A":0.8,"Q":0.8,"V":0.8,"w":0.85,"m":0.9,"M":0.95,"W":1.05},_HLA={"fame":["gold","silver","bronze"],"shame":["worst","second worst","third worst"],"signature":["gold","silver","bronze"]};var _HOFQU="https://tracker.gg/marvel-rivals/matches/",_HOFQC="11001",_HOFQA=3;function _hofMU(q){var a=(''+(typeof q==='string'?q:_HOFQX[q])).split('_');if(a.length===4)a.splice(_HOFQA,0,_HOFQC);return _HOFQU+a.join('_');}function _hofWhen(P,i,dv){var q=_hofF(P,'qi',i);if(q==null)return "<span class='hof-when'>"+_hofEsc(dv)+'</span>';return "<a class='hof-when hof-glink' href='"+_hofEsc(_hofMU(q))+"' "+"target='_blank' rel='noopener noreferrer' title='See this game'>"+_hofEsc(dv)+'</a>';}var _HOFSWAPGEN="Played more than one hero this game \u2014 the total is across all of them; the hero shown is the one played longest";function _hofEsc(s){return (''+s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#x27;');}function _hofMMSS(t){t=Math.floor(t||0);var m=Math.floor(t/60),s=t%60;return m+':'+(s<10?'0'+s:s);}function _hofNum(v,d){var s=v.toFixed(d);var sp=s.split('.');var ip=sp[0],neg='';if(ip.charAt(0)==='-'){neg='-';ip=ip.slice(1);}var out='';for(var i=0;i<ip.length;i++){if(i>0&&(ip.length-i)%3===0)out+=',';out+=ip.charAt(i);}return neg+out+(sp[1]!==undefined?'.'+sp[1]:'');}function _hofFmtCv(v,fmt){if(fmt!=='rate')return _hofNum(Math.round(v),0);var a=Math.abs(v);return +a.toFixed(2)<10?_hofNum(v,2):+a.toFixed(1)<1000?_hofNum(v,1):_hofNum(v,0);}var _HOFK={"pi":0,"hx":1,"dv":2,"t":3,"di":4,"mi":5,"cv":6,"w":7,"mvp":8,"svp":9,"sw":10,"ow":11,"nl":12,"qi":13,"nv":14,"gd":15};var _HOFKN={"mi":1,"cv":1,"qi":1};function _hofF(P,k,i){var c=P.c[_HOFK[k]];return c?c[i]:(_HOFKN[k]?null:0);}function _hofTi(P,i){var bits=[];var mi=_hofF(P,'mi',i);if(mi!=null)bits.push(_hofEsc(_HOFMX[mi]));var t=_hofF(P,'t',i);if(t!=null)bits.push(_hofMMSS(t)+' played');var cv=_hofF(P,'cv',i);if(cv!=null&&P&&P.cl)bits.push(P.cl+': '+_hofFmtCv(cv,P.cf));return bits.join(' · ');}function _hofSwapBadge(P,i){if(!_hofF(P,'sw',i))return'';var ow=_hofF(P,'ow',i)||[];var title,label;if(ow.length){var parts=[];for(var j=0;j<ow.length;j++){parts.push(ow[j][1]==null?ow[j][0]:ow[j][0]+' ('+_hofMMSS(ow[j][1])+')');}title='Also played this game — folded into the total above: '+parts.join('; ');label='+'+ow.length;}else{title=_HOFSWAPGEN;label='⇄';}return "<sup class='hof-swap' title=\""+_hofEsc(title)+"\">"+label+"</sup>";}function _hofPos(l){var c={'1':'g','2':'s','3':'b'}[''+l];return c?"<span class='hof-med "+c+"'>"+l+'</span>':''+l;}function _hofNew(P,i){return _HOFDN[_hofF(P,'di',i)]?"<span class='hof-new' title='"+_HOFNT+"'>New</span>":'';}function _hofGPs(P){if(P.gp)return P.gp;var a=[],t=0;for(var r=0;r<P.n;r++){t+=_hofF(P,'gd',r)||0;a.push(t);}P.gp=a;return a;}function _hofPlace(P,i){var g=_hofG(P);if(i<g.length)return g[i];var v=_hofGPs(P)[i];return v>0?_hofNum(v,0):'';}function _hofSpotIn(P,i,unit,tieN,tieName,pl,sh,ic,how){var bw=sh?'Their worst':'Their best';var hv=_HOFHX[_hofF(P,'hx',i)]||['','','',''],pn=_HOFPX[_hofF(P,'pi',i)],hh=_HLH[hv[0]]||[];var _pgs=window.PSLUG&&window.PSLUG[pn];var plk=(_hofF(P,'nl',i)||!_pgs)?_hofEsc(pn):"<a class='dlink' href='#p-"+_pgs+"'>"+_hofEsc(pn)+"</a>";var mi=_hofF(P,'mi',i),mp=mi!=null?_HOFMX[mi]:'',ma=mp?(_HOFMART[mp]||''):'';var w=_hofF(P,'w',i),rs=w===2?'draw':w?'win':'loss',nv=_hofF(P,'nv',i),q=_hofF(P,'qi',i);var aw=_hofF(P,'mvp',i)?"<i class='hof-spot-aw hof-spot-mvp'>MVP</i>":_hofF(P,'svp',i)?"<i class='hof-spot-aw hof-spot-svp'>SVP</i>":'';var ov=how?_hofEsc(how)+(pl?' · #'+pl+' of all games':''):pl===undefined?"<span class='hof-med g'>1</span>"+(tieN>1?'Shared record':'Record'):(pl==='1'?"<span class='hof-med g'>1</span>Group record":(pl?(pl==='2'||pl==='3'?_hofMed(pl):'')+bw+' · #'+pl+' of all games':bw));var tied=((pl!==undefined&&!how)||tieN<2)?'':(tieN===2?"<div class='hof-spot-t'>Tied with <b>"+_hofEsc(tieName)+"</b>, listed below</div>":"<div class='hof-spot-t'>Tied with "+(tieN-1)+" more games, listed below</div>");return "<i class='hof-spot-bg' style='--hc:"+(hh[2]||'150,160,190')+"' aria-hidden='true'></i>"+(ma?"<i class='hof-spot-map "+ma+"' aria-hidden='true'></i>":'')+(ic?"<i class='hof-spot-kit kimg "+ic+"' aria-hidden='true'></i>":hh[6]?"<i class='hof-spot-art "+hh[6]+"' aria-hidden='true'></i>":'')+"<div class='hof-spot-b'><div class='hof-spot-o'>"+ov+"</div>"+"<div class='hof-spot-f'><b>"+_hofF(P,'dv',i)+"</b><span>"+_hofEsc(unit)+(nv?' · '+nv:'')+"</span></div>"+"<div class='hof-spot-w'><b class='hof-spot-p'>"+plk+"</b>"+(P.sig?'':"<span class='hof-spot-on'> on "+_hofEsc(hv[1])+"</span>")+"</div>"+"<div class='hof-spot-m'><span class='hof-spot-r "+rs+"'>"+({win:'Victory',loss:'Defeat',draw:'Draw'})[rs]+"</span>"+aw+"<span>"+_hofEsc(_HOFDX[_hofF(P,'di',i)]||'')+_hofNew(P,i)+'</span>'+(mp?'<span>'+_hofEsc(mp)+'</span>':'')+(_hofF(P,'t',i)==null?'':'<span>'+_hofMMSS(_hofF(P,'t',i))+' played</span>')+"</div>"+tied+(q!=null?"<a class='hof-spot-go hof-glink' href='"+_hofEsc(_hofMU(q))+"' target='_blank' rel='noopener noreferrer' title='See this game'>View game ›</a>":'')+"</div>";}function _hofSpotEl(tbl){if(tbl._hofsp===undefined)tbl._hofsp=document.querySelector(".hof-spot[data-for='"+tbl.id+"']");return tbl._hofsp;}function _hofSpotSet(tbl,P,idx,L,foc,how){var sp=_hofSpotEl(tbl);if(!sp)return;if(sp._def===undefined)sp._def=sp.innerHTML;if(!idx.length){sp.hidden=true;sp.parentNode.classList.remove('hof-spotted');return;}var n=0;if(!foc){for(var k=0;k<L.length;k++){if(L[k]==='1')n++;}}sp.innerHTML=_hofSpotIn(P,idx[0],sp.getAttribute('data-u')||'',n,n===2?_HOFPX[_hofF(P,'pi',idx[1])]:'',(foc||how)?_hofPlace(P,idx[0]):undefined,tbl.id.indexOf('hof-shame-')===0,sp.getAttribute('data-ic')||'',how);sp.hidden=false;sp.parentNode.classList.add('hof-spotted');}function _hofSpotDef(tbl,on){var sp=_hofSpotEl(tbl);if(!sp)return;if(sp._def!==undefined)sp.innerHTML=sp._def;sp.hidden=!on;sp.parentNode.classList.toggle('hof-spotted',!!on);}function _hofRow(P,i,lab,foc){var hv=_HOFHX[_hofF(P,'hx',i)]||['','','',''],hs=hv[0],hn=hv[1];var pn=_HOFPX[_hofF(P,'pi',i)];var rf=_HOFRX[hv[2]||'']||'';var dv=_HOFDX[_hofF(P,'di',i)]||'';var _pgs=window.PSLUG&&window.PSLUG[pn];var pl=(_hofF(P,'nl',i)||!_pgs)?_hofEsc(pn):"<a class='dlink' href='#p-"+_pgs+"'>"+_hofEsc(pn)+"</a>";var gl=foc?_hofPlace(P,i):'',gb=gl?"<span class='hof-g'>"+_hofGB(gl)+'</span>':'';var he=(hv[3]?"<i class='"+hv[3]+"' aria-hidden='true'></i>":'')+"<a class='dlink' href='#h-"+hs+"'>"+_hofEsc(hn)+"</a>"+_hofSwapBadge(P,i);var g="<span>"+_hofWhen(P,i,dv)+_hofNew(P,i)+"</span>";return "<tr data-role='"+_hofEsc(rf)+"' data-hero='"+_hofEsc((''+hn).toLowerCase())+"' data-player='"+_hofEsc((''+pn).toLowerCase())+"'>"+"<td class='pos'>"+(foc?''+lab:_hofPos(lab))+"</td>"+"<td>"+pl+(P.sig?_hofSwapBadge(P,i):'')+gb+"</td>"+(P.sig?'':"<td>"+he+"</td>")+"<td><span title='"+_hofTi(P,i)+"'>"+_hofF(P,'dv',i)+"</span>"+(_hofF(P,'nv',i)?"<span class='hof-usual'>"+_hofF(P,'nv',i)+'</span>':'')+"</td>"+"<td>"+g+"</td></tr>";}function _hofPool(tbl){if(tbl._hofpool!==undefined)return tbl._hofpool;var sc=document.querySelector("script.hof-pooljson[data-for='"+tbl.id+"']");if(!sc){tbl._hofpool=null;return null;}var f=sc.getAttribute('data-src'),c=f?(_hofPF[f]||{})[tbl.id]:JSON.parse(sc.textContent);if(!c)return {far:f};tbl._hofpool={c:c,n:(c[0]&&c[0].length)||0,cl:sc.getAttribute('data-cpl')||'',cf:sc.getAttribute('data-cpf')||'',sig:!!(tbl.tHead&&tbl.tHead.rows[0]&&tbl.tHead.rows[0].cells.length===4),flat:sc.getAttribute('data-flat')==='1'};return tbl._hofpool;}var _hofPF={},_hofPW=0,_hofLate=false;function _hofCame(){_hofLate=!!document.querySelector('.sb-backdrop');if(_hofLate)return;if(_hofD().classList.contains('hof-far'))hofShow();else hofApply();}function _hofPLoad(f,d,h){_hofPF[f]=d;for(var id in h||{})_hofPH[id]=h[id];}function _hofFetch(f){_hofPF[f]=null;_hofPW++;loadAsset('hof/p/'+f+'.js',function(){if(!_hofPF[f])_hofPF[f]=false;if(!--_hofPW)_hofCame();});}function _hofReady(tbs){var ok=1,i,P,f;for(i=0;i<tbs.length;i++){P=_hofPool(tbs[i]);f=P&&P.far;if(!f)continue;if(_hofPF[f]===false){ok=-1;_hofPF[f]=undefined;}else{if(_hofPF[f]===undefined)_hofFetch(f);if(ok>0)ok=0;}}return ok;}function _hofTables(p){return p?[].slice.call(p.getElementsByTagName('table')):[];}function _hofFail(on,say){var e=document.getElementById('hof-fail'),r=document.getElementById('hof-filterrow');if(!on){if(e)e.remove();return;}if(e||!r)return;e=document.createElement('p');e.id='hof-fail';e.className='sec-note';e.setAttribute('role','status');e.textContent=say||'These games could not be loaded. Check your connection, then set the filter again.';r.insertAdjacentElement('afterend',e);}function _hofSets(p){var hs={},ps={};var hn=p.getAttribute('data-hnames'),pn=p.getAttribute('data-pnames');if(hn||pn){var ha=hn?hn.split('|'):[],pa=pn?pn.split('|'):[];for(var i=0;i<ha.length;i++){if(ha[i])hs[ha[i].toLowerCase()]=1;}for(var j=0;j<pa.length;j++){if(pa[j])ps[pa[j].toLowerCase()]=1;}}else{var rows=p.querySelectorAll('tr[data-player]');for(var k=0;k<rows.length;k++){var h=rows[k].getAttribute('data-hero');if(h)hs[h]=1;var pl=rows[k].getAttribute('data-player');if(pl)ps[pl]=1;}}return{h:hs,p:ps};}function _hofLabs(ks){var o=[],i=0;while(i<ks.length){var j=i;while(j+1<ks.length&&ks[j+1]===ks[i])j++;for(var k=i;k<=j;k++)o.push(''+(i+1));i=j+1;}return o;}function _hofG(P){if(P.g)return P.g;var ks=[],n=P.flat?P.n:Math.min(P.n,10);for(var r=0;r<n;r++)ks.push(_hofF(P,'dv',r));P.g=_hofLabs(ks);return P.g;}function _hofGB(g){return '#'+g+' overall';}function _hofStats(){var d=_hofD();if(d._st)return d._st;var e=document.getElementById('hof-stats'),S=null;try{S=e?JSON.parse(e.textContent):null;}catch(x){S=null;}d._st=S||{s:{},f:{},fc:{}};return d._st;}function _hofWho(q){var d=_hofD();if(!d._who){var W={},i,k,n;for(i=0;i<_HOFPX.length;i++)W[(''+_HOFPX[i]).toLowerCase()]=_HOFPX[i];var S=_hofStats().s;for(k in S){for(n in S[k])W[n.toLowerCase()]=n;}d._who=W;}return d._who[q]||'';}function _hofWhoAll(){_hofWho('');var o={},W=_hofD()._who,k;for(k in W)o[W[k]]=1;return o;}function _hofNil(tbl,msg){var c=(tbl.tHead&&tbl.tHead.rows[0])?tbl.tHead.rows[0].cells.length:5;return "<tr class='hof-nil'><td colspan='"+c+"'>"+_hofEsc(msg)+'</td></tr>';}function hofApply(){var d=_hofD();if(!d)return;var p=_hofActive();if(!p)return;_hofLate=false;_hofSBClose(true);var sec=d.getAttribute('data-section'),m=d.getAttribute('data-hmode');var role=(sec==='signature')?'':(d.getAttribute('data-role')||'');var fb=document.getElementById('hof-filter');var q=fb?fb.value.trim().toLowerCase():'';var exact='';if(q){var s=_hofSets(p);if(s.h[q])exact='h';else if(s.p[q])exact='p';}var who=q?_hofWho(q):'';if(!exact&&who)exact='p';var foc=exact==='p';if(foc&&!who)who=fb.value.trim();var one=!foc&&d.getAttribute('data-oneper')==='1';var nil=foc?'No games by '+who+' on this board':'No games match this filter';var tbs=_hofTables(p),ok=(q||role||one)?_hofReady(tbs):1;_hofFSum();d.classList.toggle('hof-wait',!ok);_hofFail(ok<0);if(ok<1)return;for(var t=0;t<tbs.length;t++){var tbl=tbs[t];var tb=tbl.tBodies[0];if(!tb)continue;var pool=_hofPool(tbl);if(pool){if(tbl._hofdef===undefined)tbl._hofdef=tb.innerHTML;if(!q&&!role&&!one){tb.innerHTML=tbl._hofdef;_hofSpotDef(tbl,true);continue;}var idx=[],ks=[],seen={};for(var r=0;r<pool.n&&idx.length<10;r++){var ok;var recHv=_HOFHX[_hofF(pool,'hx',r)]||['','',''],recH=recHv[1];var recP=_HOFPX[_hofF(pool,'pi',r)];var recR=_HOFRX[recHv[2]||'']||'';if(exact){ok=(exact==='h'?(''+recH).toLowerCase():(''+recP).toLowerCase())===q;}else{var okR=(!role)||recR===role;var hp=(''+recP).toLowerCase()+' '+(''+recH).toLowerCase();ok=okR&&((!q)||hp.indexOf(q)>=0);}if(ok&&one){if(seen[recP])ok=false;else seen[recP]=1;}if(ok){idx.push(r);ks.push(_hofF(pool,'dv',r));}}var L=_hofLabs(ks),out=[];for(var k=0;k<idx.length;k++)out.push(_hofRow(pool,idx[k],L[k],foc));tb.innerHTML=out.length?out.join(''):_hofNil(tbl,nil);var top=idx.length?_hofPlace(pool,idx[0]):'',hn=idx.length?(_HOFHX[_hofF(pool,'hx',idx[0])]||['',''])[1]:'';_hofSpotSet(tbl,pool,idx,L,foc,(foc||top==='1')?'':exact==='h'?'Record on '+hn:role?'Record by a '+role:q?'First of these':'');}else{var old=tb.getElementsByClassName('hof-nil')[0];if(old)tb.removeChild(old);var rows=tb.rows,shown=[],seen2={};for(var r2=0;r2<rows.length;r2++){var tr=rows[r2];if(tr._g===undefined)tr._g=tr.cells[0].textContent;var ok2;if(exact){ok2=(tr.getAttribute('data-'+(exact==='h'?'hero':'player'))||'')===q;}else{var okR2=(!role)||tr.getAttribute('data-role')===role;var hp2=(tr.getAttribute('data-player')||'')+' '+(tr.getAttribute('data-hero')||'');ok2=okR2&&((!q)||hp2.indexOf(q)>=0);}if(ok2&&one){var pk=tr.getAttribute('data-player')||'';if(seen2[pk])ok2=false;else seen2[pk]=1;}if(ok2&&shown.length<10){tr.style.display='';shown.push(tr);}else{tr.style.display='none';}}var L2=_hofLabs(shown.map(function(x){return x.cells[x.cells.length-2].textContent;}));for(var k2=0;k2<shown.length;k2++){var x=shown[k2];x.cells[0].innerHTML=foc?L2[k2]:_hofPos(L2[k2]);if(foc&&!x.cells[1].getElementsByClassName('hof-g').length){var b=document.createElement('span');b.className='hof-g';b.textContent=_hofGB(x._g);x.cells[1].appendChild(b);}}if(!shown.length)tb.insertAdjacentHTML('beforeend',_hofNil(tbl,nil));_hofSpotDef(tbl,!(q||role||one));}}d.classList.toggle('hof-filtered',!!(q||role||one));_hofFocusBar(d,sec,m,foc?who:'');}var _HOFSL={fame:'Hall of Fame',shame:'Hall of Shame',signature:'Signature Feats'},_HOFML={qm:'Quick Match',comp:'Competitive'};function _hofFocusBar(d,sec,m,nm){d.classList.toggle('hof-focused',!!nm);var bar=document.getElementById('hof-focus');if(!bar)return;if(!nm){bar.hidden=true;bar.innerHTML='';return;}var S=_hofStats(),t=(S.s[sec+'-'+m]||{})[nm]||[0,0,0,0],fc=(m==='comp'&&S.fc&&S.fc[nm])||(S.f&&S.f[nm])||'';var aw=_HLA[sec],bad=sec==='shame',md=[[t[0],'g',aw[0]],[t[1],'s',aw[1]],[t[2],'b',aw[2]]].filter(function(x){return x[0];}).map(function(x){return bad?x[0]+'× '+x[2]:"<span class='hof-mc' title='"+x[0]+' '+x[2]+"'><i class='hof-dot "+x[1]+"' aria-hidden='true'></i>"+x[0]+'</span>';}).join(bad?', ':'');var sp=bad?(t[3]||'no')+' game'+(t[3]===1?'':'s')+' among the ten worst':t[3]?t[3]+' top-ten spot'+(t[3]>1?'s':''):'no top-ten spots';bar.innerHTML=(fc?"<i class='"+fc+"' aria-hidden='true'></i>":'')+'<b>'+_hofEsc(nm)+'</b>'+"<span class='hof-focus-n'>"+_HOFSL[sec]+', '+_HOFML[m]+"</span><span class='hof-focus-m'>"+(md||(bad?'None of the three worst places':'No medals'))+' · '+sp+'</span>'+"<button type='button' class='hof-focus-x' onclick='hofClear()'>Everyone ×</button>";bar.hidden=false;}function hofClear(){hofGo({who:''});}function hofOne(b){var d=_hofD();var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on?'true':'false');d.setAttribute('data-oneper',on?'1':'');hofApply();}function hofFilters(b){var r=document.getElementById('hof-filterrow');if(!r)return;var on=!r.classList.contains('open');r.classList.toggle('open',on);b.setAttribute('aria-expanded',on?'true':'false');if(on&&window.matchMedia&&window.matchMedia('(hover:hover)').matches){var f=document.getElementById('hof-filter');if(f)f.focus();}}function _hofFSum(){var el=document.getElementById('hof-fsum'),d=_hofD();if(!el||!d)return;var fb=document.getElementById('hof-filter');var q=fb?fb.value.trim():'',r=d.getAttribute('data-section')==='signature'?'':(d.getAttribute('data-role')||''),bits=[];if(q)bits.push(q);if(r)bits.push(r+'s');if(d.getAttribute('data-oneper')==='1')bits.push('One per player');el.textContent=bits.length?bits.join(' · '):'All';}function _hofSBShard(id){var h=0x811c9dc5;for(var i=0;i<id.length;i++){h=Math.imul(h^id.charCodeAt(i),0x01000193)>>>0;}var s=(h%_HOFSBN).toString(16);return s.length<2?'0'+s:s;}var _hofSBC={},_hofSBLast=null,_hofSBCtx=null;var _hofSBPushed=false,_hofSBPrev='',_hofSBBack=null;function _hofSBHash(id,who,bk){return '#fg/'+id+(who?'/'+encodeURIComponent(who)+(bk?'/'+bk:''):'');}function _hofSBIsGame(){return location.hash.lastIndexOf('#fg/',0)===0;}function _hofSBSet(h){try{history.replaceState(null,'',h||(location.pathname+location.search));}catch(e){}}function _hofSBLoad(s,data){_hofSBC[s]=data;}function _hofSBGet(id,cb){var s=_hofSBShard(id),say=function(){var d=_hofSBC[s];cb(d?d[id]||null:false);};if(_hofSBC[s])say();else loadAsset('hof/g/'+s+'.js',say);}function _hofSBNum(v){return _hofNum(Math.round(v||0),0);}function _hofSBHeroes(x,dur){return typeof x==='string'?[[x,dur]]:(x||[]);}function _hofSBFace(slug){var h=_HOFSBH[slug];return (h&&h[0])?"<i class='"+h[0]+"' aria-hidden='true'></i>":"<i class='sb-noface' aria-hidden='true'></i>";}function _hofSBHN(slug){var h=_HOFSBH[slug];return h?h[1]:slug;}function _hofSBRank(p,dur){var H=_hofSBHeroes(p[4],dur),h=H.length?_HOFSBH[H[0][0]]:null,r={V:0,D:1,S:2}[h?h[2]:''];return r===undefined?3:r;}function _hofSBWhen(ts,dur){if(!ts)return '';var t0=new Date(ts*1000),t1=new Date(t0.getTime()+dur*1000);var day=t0.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'});var o={hour:'numeric',minute:'2-digit'},a=t0.toLocaleTimeString('en-US',o),b=t1.toLocaleTimeString('en-US',o);if(a.slice(-2)===b.slice(-2))a=a.slice(0,-3);return day+' · '+a+'–'+b+' · '+Math.max(1,Math.round(dur/60))+' min';}function _hofMed(l){var c={'1':'g','2':'s','3':'b'}[(''+l).replace('=','')]||'n';return "<span class='hof-med "+c+"'>"+_hofEsc(l)+'</span>';}function _hofSBLink(id,who,bk){try{return location.href.split('#')[0]+_hofSBHash(id,who,bk);}catch(e){return '';}}function _hofSBTools(id,link){return "<div class='sb-tools'>"+(link?"<button type='button' class='sb-btn' data-sbcopy='"+_hofEsc(link)+"' title='Copy a link to this game'><span class='sb-lbl'>Copy link</span></button>":'')+"<a class='sb-btn' href='"+_hofEsc(_HOFQU+id)+"' target='_blank' rel='noopener noreferrer' title='Open on tracker.gg'>tracker.gg ↗</a>"+"<button type='button' class='sb-btn sb-x' title='Close' aria-label='Close'>×</button></div>";}var _HOFSBUNIT={kos_per_life:'KOs per life',damage_efficiency:'damage efficiency',damage_avoided:'damage taken',low_acc_mvp:'of the usual accuracy',tag_no_finish:'KOs without the final hit',healers_day_off:'healing',all_deaths_no_glory:'deaths',won_anyway:'deaths',tanks_day_off:'damage soaked per 10 min',pacifist:'hero damage per 10 min',identity_crisis:'heroes'};var _HOFSBCOL={kills:[5],deaths:[6],assists:[7],final_hits:[8],damage:[9],damage_taken:[10],damage_avoided:[10],healing:[11],kos_per_life:[5,6],damage_efficiency:[9,10],tag_no_finish:[5,8],healers_day_off:[11],all_deaths_no_glory:[5,6],won_anyway:[6],tanks_day_off:[10],pacifist:[9]};function _hofCtx(tr){var tbl=tr&&tr.closest?tr.closest('table'):null,m=tbl&&/^hof-(fame|shame|signature)-(qm|comp)-([a-z0-9_-]+)-(t|p|r)$/.exec(tbl.id||'');if(!m||!tbl.tBodies[0])return null;var c=tr.cells,d=_hofD(),sec=m[1],kind=m[4],key=m[3],lab=(tbl.getAttribute('aria-label')||'').replace(/ \/ 10 min$/,''),hero='';var vc=c[c.length-2],val=((vc.querySelector('span')||vc).textContent||'').trim();var pa=c[1].querySelector('a'),who=((pa?pa.textContent:(c[1].firstChild?c[1].firstChild.textContent:''))||'').trim();if(sec==='signature'){var hs=key.split('-')[0];hero=_HOFSBH[hs]?_HOFSBH[hs][1]:'';key='';}else if(c.length===5){var ha=c[2].querySelector('a');hero=ha?ha.textContent.trim():'';}var most=/^(Most|Least|Best) /.test(lab),board,unit='';if(kind==='r')board=(sec==='fame'&&!most)?'Best '+lab:lab;else board=(most?lab:'Most '+lab)+(kind==='t'?' in one game':' per 10 minutes');if(kind==='r')unit=_HOFSBUNIT[key]||'';else{unit=lab.replace(/^Most /,'');if(sec!=='signature'&&!/^KO/.test(unit))unit=unit.toLowerCase();if(kind==='p')unit+=' per 10 min';}var rk=c[0].textContent.trim(),gb=c[1].querySelector('.hof-g');if(d&&d.classList.contains('hof-filtered'))rk=gb?gb.textContent.replace(/[^0-9,]/g,''):'';var rows=[].filter.call(tbl.tBodies[0].rows,function(r){return !r.classList.contains('hof-nil')&&r.style.display!=='none';});return {bk:tbl.id.slice(4),sec:sec,mode:m[2],rank:rk,val:val,who:who,hero:hero,board:board,unit:unit,tr:tr,rows:rows,cols:_HOFSBCOL[key]||[]};}function _hofSBHtml(id,g,holder,phone){var dur=g[3]||0,sc=g[4]||[0,0],win=g[5],P=g[6]||[],me=null,i,c=_hofSBCtx;var decided=(win===0||win===1),RW={win:'Victory',loss:'Defeat',draw:'Draw'};for(i=0;i<P.length;i++){var ig=P[i][3]===1?P[i][0]:(P[i][3]||'');if(ig&&(''+ig).toLowerCase()===holder){me=P[i];break;}}var mt=me?me[1]:(decided?win:0),res=decided?(mt===win?'win':'loss'):'draw',mm=_HOFSBM[g[1]];var mine=me?(me[3]===1?me[0]:(me[3]||me[0])):'',cols=(c&&me)?c.cols:[];var ma=_HOFMART[g[1]]||'',h="<div class='sb-head sb-r-"+res+"'>"+(ma?"<i class='sb-art "+ma+"' aria-hidden='true'></i>":'')+"<div><div class='sb-eye'>"+(g[0]==='c'?'Competitive':'Quick Match')+' · '+(g[1]?_mapLink(g[1],g[0]==='c'):'')+(mm?' · '+_hofEsc(mm):'')+"</div>"+"<div class='sb-res'><span class='sb-word'>"+RW[res]+"</span>"+((sc[0]||sc[1])?"<span class='sb-score'>"+sc[mt]+"<i>–</i>"+sc[1-mt]+"</span>":'')+(mine?"<span class='sb-side'>"+_hofEsc(mine)+"&#x27;s team</span>":'')+"</div><div class='sb-when'>"+_hofSBWhen(g[2],dur)+"</div></div>"+_hofSBTools(id,_hofSBLink(id,mine||(c?c.who:''),c?c.bk:''))+"</div>";var rec='';if(c){var n=c.rows.indexOf(c.tr);rec="<div class='sb-rec'>"+(c.rank?_hofMed(c.rank):'')+"<div class='sb-rec-t'><div class='sb-rec-b'>"+_hofEsc(c.board)+"<span class='sb-where'> · "+_HOFSL[c.sec]+', '+_HOFML[c.mode]+"</span></div>"+"<div class='sb-rec-w'><b>"+_hofEsc(c.who)+"</b> · <span class='sb-big'>"+_hofEsc(c.val)+"</span>"+(c.unit?' '+_hofEsc(c.unit):'')+(c.hero?' on '+_hofEsc(c.hero):'')+"</div></div>"+((n>=0&&c.rows.length>1)?"<div class='sb-step'><button type='button' class='sb-btn sb-prev' aria-label='Previous game on this board'"+(n>0?'':' disabled')+">‹</button><span>"+(n+1)+' of '+c.rows.length+"</span><button type='button' class='sb-btn sb-next' aria-label='Next game on this board'"+(n<c.rows.length-1?'':' disabled')+">›</button></div>":'')+"</div>";}var best={};[5,7,8,9,11,12].forEach(function(k){var mx=0;for(var q=0;q<P.length;q++){if(P[q][k]!=null&&P[q][k]>mx)mx=P[q][k];}best[k]=mx;});var cell=function(p,k,txt){var v=(p===me&&cols.indexOf(k)>=0)?"<span class='sb-rc'>"+txt+'</span>':txt;return [(best[k]&&p[k]===best[k])?'sb-best':'',v];};var body='',order=me?[mt,1-mt]:(decided?[win,1-win]:[0,1]);for(var t=0;t<2;t++){var tm=order[t],rows=P.filter(function(p){return p[1]===tm;});if(!rows.length)continue;rows.sort(function(a,b){return _hofSBRank(a,dur)-_hofSBRank(b,dur)||b[9]-a[9];});var tres=decided?(tm===win?'win':'loss'):'draw',tn=me?(t===0?mine+"'s team":'Opponents'):'Team '+(tm+1),tot=[0,0,0,0,0,0,0],out='';for(var r=0;r<rows.length;r++){var p=rows[r],H=_hofSBHeroes(p[4],dur),hot=p===me?' sb-me':'';for(var q=0;q<7;q++)tot[q]+=p[5+q]||0;var ign=p[3]===1?p[0]:(p[3]||''),ps=ign&&window.PSLUG&&window.PSLUG[ign];var nm=ps?"<a class='dlink' href='#p-"+ps+"'>"+_hofEsc(p[0])+"</a>":_hofEsc(p[0]);var aw=p[2]===1?"<span class='sb-aw sb-mvp'>MVP</span>":p[2]===2?"<span class='sb-aw sb-svp'>SVP</span>":'';var pt=0,unk=false;for(var k=0;k<H.length;k++){if(H[k][1]==null)unk=true;else pt+=H[k][1];}var left=(!unk&&dur&&pt<0.9*dur)?"<span class='sb-t' title='Played "+_hofMMSS(pt)+" of "+_hofMMSS(dur)+"'>played "+_hofMMSS(pt)+"</span>":'';var hn=H.length?_hofEsc(_hofSBHN(H[0][0]))+(H.length>1?" <span class='sb-also'>+ "+H.slice(1).map(function(x){return _hofEsc(_hofSBHN(x[0]));}).join(', ')+'</span>':''):'';var htip=H.length>1?" title='"+_hofEsc('Played '+H.map(function(x){return _hofSBHN(x[0])+(x[1]==null?'':' '+_hofMMSS(x[1]));}).join(', '))+"'":'';var face=_hofSBFace(H.length?H[0][0]:''),acc=p[12]==null?'—':p[12]+'%';var C=[cell(p,5,p[5]),cell(p,6,p[6]),cell(p,7,p[7]),cell(p,8,p[8]),cell(p,9,_hofSBNum(p[9])),cell(p,10,_hofSBNum(p[10])),cell(p,11,_hofSBNum(p[11])),cell(p,12,acc)];if(phone){var st=[[4,'Damage'],[5,'Taken'],[6,'Healing'],[3,'Finals'],[7,'Acc']],kd=function(x){return x[0]?"<span class='"+x[0]+"'>"+x[1]+'</span>':x[1];};out+="<div class='sbc"+hot+"'>"+face+"<div class='sbc-m'><div class='sb-nl'><span class='sb-n'>"+nm+"</span>"+aw+"</div><div class='sb-hero'"+htip+">"+hn+(left?' '+left:'')+"</div></div>"+"<div class='sbc-kda'>"+kd(C[0])+"<i>/</i>"+kd(C[1])+"<i>/</i>"+kd(C[2])+"<small>K / D / A</small></div><div class='sbc-st'>"+st.map(function(x){var y=C[x[0]];return "<div"+(y[0]?" class='"+y[0]+"'":'')+">"+y[1]+"<small>"+x[1]+"</small></div>";}).join('')+"</div></div>";}else out+="<tr"+(hot?" class='sb-me'":'')+"><td><div class='sb-pl'>"+face+"<div class='sb-pt'><div class='sb-nl'><span class='sb-n'>"+nm+"</span>"+aw+left+"</div><div class='sb-hero'"+htip+">"+hn+"</div></div></div></td>"+C.map(function(x){return "<td"+(x[0]?" class='"+x[0]+"'":'')+">"+x[1]+"</td>";}).join('')+"</tr>";}if(!phone)out="<table class='sb-tbl' aria-label='"+_hofEsc(tn)+"'><colgroup><col class='sb-c-pl'><col span='8'></colgroup><thead><tr><th scope='col'>Player</th><th scope='col'>KOs</th>"+"<th scope='col'>Deaths</th><th scope='col'>Assists</th><th scope='col'>Final hits</th><th scope='col'>Damage</th><th scope='col'>Taken</th><th scope='col'>Healing</th><th scope='col'>Accuracy</th></tr></thead><tbody>"+out+"<tr class='sb-tot'><td>Team total</td><td>"+tot[0]+"</td><td>"+tot[1]+"</td><td>"+tot[2]+"</td><td>"+tot[3]+"</td><td>"+_hofSBNum(tot[4])+"</td><td>"+_hofSBNum(tot[5])+"</td><td>"+_hofSBNum(tot[6])+"</td><td></td></tr></tbody></table>";body+="<section class='sb-team' aria-label='"+_hofEsc(tn)+"'><div class='sb-team-h'>"+_hofEsc(tn)+"<span class='sb-chip sb-r-"+tres+"'>"+RW[tres]+"</span></div>"+out+"</section>";}var rcv=(me&&cols.length)?(cols[0]>=9&&cols[0]<=11?_hofSBNum(me[cols[0]]):''+me[cols[0]]):'';var foot="<div class='sb-foot'><div class='sb-key'><span><b>Bold</b> best in this game</span>"+(rcv?"<span><span class='sb-rc'>"+rcv+"</span> the record</span>":'')+"<span><span class='sb-aw sb-mvp'>MVP</span> <span class='sb-aw sb-svp'>SVP</span> the game's own awards</span></div>"+"<div class='sb-idl'>Match <span class='sb-id'>"+_hofEsc(id)+"</span><button type='button' class='sb-btn' data-sbcopy='"+_hofEsc(id)+"' title='Copy the match ID'><span class='sb-lbl'>Copy ID</span></button></div></div>";return h+rec+body+foot;}function _hofSBFail(id){return "<div class='sb-head'><div><div class='sb-eye'>Scoreboard unavailable</div><div class='sb-when'>This game's scoreboard couldn't be loaded; tracker.gg has it.</div></div>"+_hofSBTools(id,'')+"</div>";}function _hofSBClose(quiet){var bd=document.querySelector('.sb-backdrop'),open=!!bd;if(bd){bd.parentNode.removeChild(bd);document.documentElement.classList.remove('sb-lock');}var os=document.querySelectorAll('#hall-mode tr.sb-open');for(var j=0;j<os.length;j++){os[j].classList.remove('sb-open');}var back=_hofSBLast;_hofSBLast=null;_hofSBCtx=null;if(open&&!_navRestoring&&_hofSBIsGame()){if(!quiet&&_hofSBPushed){_hofSBPushed=false;_hofSBBack=back;history.back();return;}_hofSBPushed=false;_hofSBSet(_hofSBPrev);}if(!quiet){if(_hofLate)_hofCame();back=_hofSBSame(back);if(back&&back.focus)back.focus();}}function _hofSBSame(a){if(!a||document.contains(a))return a;var h=a.getAttribute('href');return [].filter.call(document.querySelectorAll('#hall-mode a'),function(x){return x.getAttribute('href')===h&&x.getClientRects().length>0;})[0]||null;}function _hofSBRowGame(tr){var g=tr.querySelector('a.hof-glink');if(!g)return null;var href=g.getAttribute('href')||'';return {g:g,id:href.slice(href.lastIndexOf('/')+1),holder:(tr.getAttribute('data-player')||'').toLowerCase()};}function hofGame(tr,trig){var x=_hofSBRowGame(tr);if(!x||!_HOFSB)return false;_hofSBClose(true);_hofSBCtx=_hofCtx(tr);tr.classList.add('sb-open');_hofSBOverlay(x.id,x.holder,trig||x.g);_hofSBAddr(x.id,x.holder,_hofSBCtx?_hofSBCtx.bk:'');return true;}function _hofSBOverlay(id,holder,trig){var phone=!!(window.matchMedia&&window.matchMedia('(max-width:640px)').matches);var bd=document.createElement('div');bd.className='sb-backdrop';bd.innerHTML="<div class='sb"+(phone?' sb-phone':'')+"' role='dialog' aria-modal='true' aria-label='Game scoreboard' tabindex='-1'><p class='sb-load'>Loading the scoreboard…</p></div>";bd.addEventListener('mousedown',function(e){if(e.target===bd)_hofSBClose();});document.body.appendChild(bd);document.documentElement.classList.add('sb-lock');_hofSBLast=trig;var box=bd.querySelector('.sb');box.focus();_hofSBFill(box,id,holder,'.sb-x');}function _hofSBFill(box,id,holder,fsel){box.classList.add('sb-busy');_hofSBGet(id,function(gm){box.classList.remove('sb-busy');if(!box.parentNode||!box.parentNode.parentNode)return;box.innerHTML=gm?_hofSBHtml(id,gm,holder,box.classList.contains('sb-phone')):_hofSBFail(id);box.scrollTop=0;var f=box.querySelector(fsel);if(!f||f.disabled)f=box.querySelector('.sb-x');if(f)f.focus();});}function _hofSBStep(dir){var c=_hofSBCtx,box=document.querySelector('.sb-backdrop .sb');if(!c||!box)return;var i=c.rows.indexOf(c.tr)+dir;if(i<0||i>=c.rows.length)return;var tr=c.rows[i],x=_hofSBRowGame(tr);if(!x)return;c.tr.classList.remove('sb-open');tr.classList.add('sb-open');_hofSBCtx=_hofCtx(tr);_hofSBLast=x.g;_hofSBFill(box,x.id,x.holder,dir<0?'.sb-prev':'.sb-next');if(_hofSBIsGame()&&!_navRestoring)_hofSBSet(_hofSBHash(x.id,_hofWho(x.holder)||'',_hofSBCtx?_hofSBCtx.bk:''));}function _hofSBAddr(id,holder,bk){if(_navRestoring)return;if(!_hofSBIsGame())_hofSBPrev=location.hash;var h=_hofSBHash(id,_hofWho(holder)||'',bk);if(_hofSBIsGame()){_hofSBSet(h);return;}_hpush(h);_hofSBPushed=(location.hash===h);}function _hofGoBoard(bk){var m=/^(fame|shame|signature)-(qm|comp)-([a-z0-9_-]+)-(t|p|r)$/.exec(bk||''),d=_hofD();if(!m||!d)return null;var sig=m[1]==='signature',hs=m[3].split('-')[0];_hofPanel('hof-'+m[1]+'-'+m[2]+'-'+(sig?hs:m[3]));var tbl=document.getElementById('hof-'+bk);if(!tbl)return null;hofGo({s:m[1],m:m[2],k:sig?hs:m[3],v:'board'},true);return tbl;}function hofOpenGame(id,who,bk){if(!_HOFSB||!id)return;var sg=/^signature-(qm|comp)-([a-z0-9_]+)-/.exec(bk||''),f=sg&&'signature-'+sg[2];if(sg&&_hofPF[f]===undefined&&!_hofPanel('hof-signature-'+sg[1]+'-'+sg[2])){_hofPF[f]=null;loadAsset('hof/p/'+f+'.js',function(){if(!_hofPF[f])_hofPF[f]=false;if(location.hash.indexOf('#fg/'+id)===0)hofOpenGame(id,who,bk);});return;}_hofSBClose(true);_hofSBPushed=false;var tbl=_hofGoBoard(bk),lw=(who||'').toLowerCase(),tr=null;_hofSBPrev=_hlAddr();if(window.SITE_NAV&&SITE_NAV.canon)_hofSBPrev=SITE_NAV.canon(_hofSBPrev);if(tbl&&tbl.tBodies[0]){var rs=tbl.tBodies[0].rows;for(var i=0;i<rs.length;i++){var x=_hofSBRowGame(rs[i]);if(x&&x.id===id&&x.holder===lw&&rs[i].style.display!=='none'){tr=rs[i];break;}}}_hofSBCtx=tr?_hofCtx(tr):null;if(tr)tr.classList.add('sb-open');_hofSBOverlay(id,lw,tr?tr.querySelector('a.hof-glink'):null);}function _hofSBCopy(b){var v=b.getAttribute('data-sbcopy')||'',l=b.querySelector('.sb-lbl')||b;var done=function(){var o=l.textContent;l.textContent='Copied ✓';setTimeout(function(){l.textContent=o;},1400);};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(done,function(){});return;}var ta=document.createElement('textarea');ta.value=v;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done();}catch(x){}document.body.removeChild(ta);}document.addEventListener('click',function(e){var pn=document.getElementById('hof-sigpanel');if(!pn||pn.hidden)return;var t=e.target;if(t&&t.closest&&t.closest('.hof-sigpick'))return;hofSigPick(false);});document.addEventListener('keydown',function(e){var pn=document.getElementById('hof-sigpanel');if(!pn||pn.hidden||e.altKey||e.ctrlKey||e.metaKey)return;var a=document.activeElement;if(!a||!pn.contains(a))return;if(e.key==='Escape'){e.preventDefault();hofSigPick(false);var sw=document.getElementById('hof-sigsw');if(sw)sw.focus();return;}var vis=[].filter.call(pn.querySelectorAll('.hof-sigtile'),function(x){return !x.hidden&&x.getClientRects().length>0;});if(!vis.length)return;if(a.classList.contains('hof-sigfind')){if(e.key==='ArrowDown'){e.preventDefault();vis[0].focus();}else if(e.key==='Enter'){e.preventDefault();if(vis.length===1)vis[0].click();else vis[0].focus();}return;}var cur=vis.indexOf(a);if(cur<0)return;var k=e.key,nx=-1;if(k==='ArrowRight')nx=Math.min(cur+1,vis.length-1);else if(k==='ArrowLeft')nx=Math.max(cur-1,0);else if(k==='ArrowDown'||k==='ArrowUp')nx=(typeof _gridRow==='function')?_gridRow(vis,cur,k==='ArrowDown'):-1;else if(k==='Home')nx=0;else if(k==='End')nx=vis.length-1;if(k==='ArrowUp'&&nx<0){e.preventDefault();var f=pn.querySelector('.hof-sigfind');if(f)f.focus();return;}if(nx<0)return;e.preventDefault();vis[nx].focus();});var _HOFSB=!!window.SITE_NAV;['pointerover','touchstart','focusin'].forEach(function(ev){document.addEventListener(ev,function(e){var d=_hofD(),t=e.target,c;if(!d||!_HOFSB||!t.closest||!d.contains(t))return;if(t.closest('#hof-filterrow')){_hofReady(_hofTables(_hofActive()));return;}c=t.closest("a[data-b^='signature-'],.hof-sigtile");if(c&&(c=c.getAttribute('data-hs')||c.getAttribute('data-b').split('-')[2])&&_hofPF['signature-'+c]!==false)_hofFar(c,d.getAttribute('data-hmode'));},{passive:true});});document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;if(t.closest('.sb .sb-x')){e.preventDefault();_hofSBClose();return;}if(t.closest('.sb .sb-prev')){e.preventDefault();_hofSBStep(-1);return;}if(t.closest('.sb .sb-next')){e.preventDefault();_hofSBStep(1);return;}var cp=t.closest('[data-sbcopy]');if(cp){e.preventDefault();_hofSBCopy(cp);return;}if(t.closest('.sb a.dlink')){_hofSBPushed=false;var bk=document.querySelector('.sb-backdrop');if(bk){bk.parentNode.removeChild(bk);document.documentElement.classList.remove('sb-lock');}return;}if(!_HOFSB||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var sp=t.closest('#hall-mode .hof-spot');if(sp){if(t.closest('a.dlink'))return;var st=document.getElementById(sp.getAttribute('data-for')||''),r0=(st&&st.tBodies[0])?st.tBodies[0].rows[0]:null;if(r0&&!r0.classList.contains('hof-nil')&&hofGame(r0,sp.querySelector('a.hof-spot-go')))e.preventDefault();return;}var tr=t.closest('#hall-mode .hoftbl>tbody>tr');if(!tr||tr.classList.contains('hof-nil'))return;var a=t.closest('a');if(a&&!a.classList.contains('hof-glink'))return;if(hofGame(tr))e.preventDefault();});document.addEventListener('keydown',function(e){var bd=document.querySelector('.sb-backdrop');if(!bd)return;if(e.key==='Escape'){e.preventDefault();_hofSBClose();return;}if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();_hofSBStep(e.key==='ArrowLeft'?-1:1);return;}if(e.key!=='Tab')return;var f=[].filter.call(bd.querySelectorAll('a[href],button'),function(x){return !x.disabled&&x.getClientRects().length>0;});if(!f.length){e.preventDefault();return;}var first=f[0],last=f[f.length-1],inside=bd.contains(document.activeElement);if(e.shiftKey&&(document.activeElement===first||!inside)){e.preventDefault();last.focus();}else if(!e.shiftKey&&(document.activeElement===last||!inside)){e.preventDefault();first.focus();}});
function _br(x,d){
  if(!isFinite(x))return x;
  var neg=x<0,a=Math.abs(x),s=Number(a.toFixed(d)),p2=Math.pow(2,d+1),t=a*p2;
  if(t===Math.floor(t)&&Math.floor(t)%2===1){var m=Math.pow(10,d),lo=Math.floor(a*m);
    s=((lo%2===0)?lo:lo+1)/m;}
  return neg?-s:s;}
function _sfmt(v,suf,fixed,colInt){suf=suf||'';if(v===''||v==null)return '';v=+v;if(isNaN(v))return '';
  if(colInt)return _br(v,0).toLocaleString('en-US')+suf;
  if(fixed)return _br(v,1).toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1})+suf;
  if(Math.abs(v)>=100)return _br(v,0).toLocaleString('en-US')+suf;
  var r=_br(v,1);return (r%1===0?r.toFixed(0):r.toFixed(1))+suf;}
function _esch(s){return (''+s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function _plink(p){var ps=window.PSLUG&&window.PSLUG[p];
  return ps?"<a class='dlink' href='#p-"+ps+"'>"+_esch(p)+"</a>":_esch(p);}
function _face(p){var f=window.PFACE&&window.PFACE[p];
  return f?"<i class='hi hi-"+f+" hx-f' aria-hidden='true'></i>"
          :"<i class='hi tmpi-none hx-f' data-i='"+_esch((Array.from(p)[0]||'').toUpperCase()).replace(/'/g,'&#x27;')+"' aria-hidden='true'></i>";}
function _who(p,tail){return "<span class='hx-who'>"+_face(p)+_plink(p)+(tail||'')+'</span>';}
function _shareMark(s){return "<span class='hx-w' style='--wc:"+s.wc+"'>"+s.w+"%<span class='sr-only'> of the Power Score</span></span>";}
function _rgba(h,a){h=(''+h).replace('#','');return 'rgba('+parseInt(h.substr(0,2),16)+','+parseInt(h.substr(2,2),16)+','+parseInt(h.substr(4,2),16)+','+a+')';}
function _invh(c){return c.label+(c.dir==='lower_better'?" <span class='inv' title='fewer is better' aria-label='fewer is better'>↓</span>":'');}
function _rankNote(n){
  return n<=1?"There is one player on this board so far. The score and the bars are against the hero's average player all the same.":'';}
function _moreNote(n,miss,hasInv,unscaled){
  var m=miss?" A dash (—) means that there is no number for that player or season.":'';
  var u=unscaled?" A number without a bar has no average to be held against.":'';
  var inv=hasInv?" Where fewer is better a column is marked ↓, and a longer bar means fewer.":'';
  var order=n>1?" The rows stand in the order of the <b>Power Score</b>, as on the Power Ranking tab; click a stat to sort by it, and the <b>#</b> counts the new order.":'';
  return "These stats do not count toward the Power Score. The bars read as on the Power Ranking tab: against this hero's average player, the longer the better."+order+inv+u+m;}
function _radarAria(labels,rows){
  if(!rows.length||!labels.length)return 'Radar: no scored statistics plotted yet.';
  var byRank=rows.slice().sort(function(a,b){return a.rnk-b.rnk;});
  var n=rows.length,shown=0,i;
  if(n===1){var one=rows[0];return 'Radar: one tracked player, '+one.p+', on '+labels.length+' scored statistics, '
    + 'each a standing against this hero\'s average player, where 50 is the average and further out is better: '
    + labels.map(function(l,xi){return l+' '+Math.round(one.no[xi]);}).join('; ')+'.';}
  for(i=0;i<rows.length;i++)if(rows[i].rnk<=RADAR_DEFAULT_SHOWN)shown++;
  var leads={},clauses=[];
  for(var xi=0;xi<labels.length;xi++){
    var ord=byRank.slice().sort(function(a,b){return b.no[xi]-a.no[xi];});
    var best=ord[0];
    var topN0=Math.round(best.no[xi]),tied=[];
    for(var ti=0;ti<ord.length;ti++)if(Math.round(ord[ti].no[xi])>=topN0)tied.push(ord[ti]);
    if(tied.length===1)leads[best.p]=(leads[best.p]||0)+1;
    if(tied.length>1){
      if(tied.length-2>0)
        clauses.push(labels[xi]+', '+tied.length+' players level at the top including '
                     +tied[0].p+', '+tied[1].p);
      else clauses.push(labels[xi]+', '+tied[0].p+' tied with '+tied[1].p);
    }
    else if(ord.length<2)clauses.push(labels[xi]+', '+best.p+' at '+topN0);
    else clauses.push(labels[xi]+', '+best.p+' at '+topN0+', next closest '+Math.round(ord[1].no[xi]));
  }
  var topP='',topN=0;
  for(var k in leads)if(leads[k]>topN){topN=leads[k];topP=k;}
  var drawn=shown<n?(' Top '+shown+' of them drawn by default.'):'';
  var head='Radar: '+n+' tracked player'+(n===1?'':'s')+' on '+labels.length+' scored statistics, '
         + 'each a standing against this hero\'s average player, where 50 is the average and further out is better.'+drawn
         + ' Leading each \u2014 ';
  if(topN===0)return head+clauses.join('; ')+'. No statistic has an outright leader.';
  var most=topN>1?(' '+topP+' leads on '+topN+' of the '+labels.length+'.')
                 :' No player leads more than one.';
  return head+clauses.join('; ')+'.'+most;
}
function _radarCap(invLabels,n,drawn){
  if(drawn==null)drawn=Math.min(n,RADAR_DEFAULT_SHOWN);
  return n>drawn?"Only the best "+drawn+" of "+n+" are drawn, the others are dimmed in the list. <b>Draw all</b> shows everybody. Where the list is longer than the chart, scroll inside it.":'';}
function _powerCell(p,cg){var f=p.toFixed(1);if(!cg)return f;
  return "<span class='pwr' title='Better than about "+scalePct(p,cg[0],cg[1])+"% of the hero&#x27;s players in our games'>"+f+'</span>';}
function _prTable(tid,cols,rows,numbered,ds,rowAttrs){var tbl=document.getElementById(tid);if(!tbl)return;
  var th='';for(var i=0;i<cols.length;i++){var lbl=cols[i][0];
    if(cols[i][1]){
      var dsOn=!!ds&&i===ds[0],aria=dsOn?(ds[1]==='asc'?'ascending':'descending'):'none';
      th+="<th class='srt' scope='col' tabindex='0' aria-sort='"+aria+"' data-col='"+i+"'>"+lbl+"<span class='ind'>"+(dsOn?(ds[1]==='asc'?' ▲':' ▼'):'')+'</span></th>';}
    else th+="<th scope='col'>"+lbl+'</th>';}
  var body='';for(var ri=0;ri<rows.length;ri++){var tds='';for(var ci=0;ci<rows[ri].length;ci++){var c=rows[ri][ci];
    var sc=(ds&&ci===ds[0]&&!(numbered&&ci===0))?' sorted':'';
    if(numbered&&ci===0){tds+="<td class='pos'>"+c+'</td>';}
    else if(Object.prototype.toString.call(c)==='[object Array]'){var st='',bc=sc?" class='"+sc.trim()+"'":'';
      if(c.length>=4){var pct=Math.max(8,Math.min(100,+c[2])),col=c[3];
        st=" style='--c0:"+col+";--pct:"+pct.toFixed(1)+"%;background:linear-gradient(90deg,"+col+'cc 0,'+col+'99 '+pct.toFixed(1)+'%,transparent '+pct.toFixed(1)+"%) left center / calc(100% - var(--lane)) 60% no-repeat,linear-gradient(#ffffff0a,#ffffff0a) left center / calc(100% - var(--lane)) 60% no-repeat'";
        bc=" class='barcell"+sc+"'";}
      tds+='<td'+bc+" data-sort='"+c[1]+"'"+st+'>'+c[0]+'</td>';}
    else tds+='<td'+(sc?" class='"+sc.trim()+"'":'')+'>'+c+'</td>';}
    body+='<tr'+((rowAttrs&&rowAttrs[ri])?' '+rowAttrs[ri]:'')+'>'+tds+'</tr>';}
  if(ds){tbl.setAttribute('data-col',ds[0]);tbl.setAttribute('data-dir',ds[1]==='asc'?'asc':'desc');}
  else{tbl.removeAttribute('data-col');tbl.removeAttribute('data-dir');}
  tbl.innerHTML='<thead><tr>'+th+'</tr></thead><tbody>'+body+'</tbody>';
  if(window.heroTableDecorate&&tbl.closest&&tbl.closest('.htabs:not(.ptabs)'))heroTableDecorate(tbl);   // leaders + podium, re-derived
  _clipSync(tid);}
var _TEN_FROM=15;
function _clipSync(tid){var box=document.getElementById(tid+'-box'),t=document.getElementById(tid);if(!box||!t)return;
  var n=t.tBodies[0]?t.tBodies[0].rows.length:0,on=n>=_TEN_FROM&&!box.hasAttribute('data-expanded'),
      b=box.querySelector(':scope>.tbl-more');
  box.classList.toggle('tbl-clip',on);box.classList.toggle('tbl-clip-ten',on);
  if(on){if(!b){b=document.createElement('button');b.className='dbtn tbl-more';
      b.setAttribute('onclick',"mapMore('"+box.id+"',this)");box.appendChild(b);}
    b.textContent='Show all '+n+' players';}
  else if(b)b.parentNode.removeChild(b);
  var f=document.getElementById(tid+'-filter');if(f&&f.value&&window.filterTable)filterTable(f);}
function heroKpis(slug,src){var k=document.getElementById('kpis-'+slug);if(!k)return;
  var s=k.getAttribute('data-'+src)||k.getAttribute('data-qm');if(!s)return;
  var p=s.split('|'),v=k.querySelectorAll('.kpi > .v');if(v.length<3)return;
  v[0].textContent=(+p[0]).toLocaleString('en-US');v[1].textContent=(+p[1]).toLocaleString('en-US');
  v[2].textContent=p[2]===''?'—':(+p[2]).toFixed(1)+'%';
  k.querySelector('.kpi > .l').textContent=+p[0]===1?'player':'players';}
function _bestIn(a){return a.length>3?a.slice(0,3).join(', ')+' and '+(a.length-3)+' more':a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:a[0];}
function _top3(slug,src,d,M){var box=document.getElementById('top3-'+slug+'-'+src),R=d.rows;if(!box||!R.length)return;
  var one=R[0],g=d.g?d.g[0].toLocaleString('en-US')+'&nbsp;games · '+d.g[1].toFixed(1)+'%&nbsp;won':'',best=[],k,i,h;
  if(R.length===1)g=g?g+' · the only one yet':'the only one yet';
  if(d.d)g='led the first season, not crowned';
  else if(d.h)g="<span title='The board is worked out from everything on file today. The crown went to whoever led it as the season ended: some have joined since, and the formula has changed.'>the crown was "+_esch(d.h+(/s$/i.test(d.h)?"'":"'s"))+' then</span>';
  function bar(r){return +Math.max(8,Math.min(100,r.no[k])).toFixed(1);}
  function said(r){return _sfmt(+r.rw[k],M.stat[k].suf,1,R.some(function(x){return Math.abs(+x.rw[k])>=100;}));}
  if(R.length>1)for(k=0;k<M.stat.length;k++){var far=R.reduce(function(a,r){return bar(r)>bar(a)?r:a;});
    if(bar(one)===bar(far)||said(one)===said(far))best.push(M.stat[k].label.replace(' / 10min',''));}
  h="<p class='hb-ph'><span>"+(src==='qm'?'Quick Match':'Competitive')+'</span><span>through '+_esch(d.lbl)+"</span></p><div class='hb-p1'><span class='hb-f1'>"+_face(one.p)
    +(d.d||d.h?'':"<svg class='ic ic-crown' aria-hidden='true'><use href='#i-crown'/></svg>")+"</span><div class='hb-w'><b class='n' style='"+d.e+"' id='winner-"+slug+'-'+src+"'>"+_plink(one.p)+"</b><span class='s'>"+g+"</span></div><div class='v'>"+one.sc.toFixed(1)+'<small>Power</small></div>'
    +(best.length?"<p class='l'><b>Best in</b> "+_esch(_bestIn(best))+'</p>':'')+'</div>';
  for(i=1;i<Math.min(3,R.length);i++)h+="<div class='hb-pn'><span class='hb-m g"+(i+1)+"'>"+(i+1)+'</span>'+_face(R[i].p)+"<span class='n'>"+_plink(R[i].p)
    +"</span><span class='b'>"+(i<=d.tw?'tied':'−'+(one.sc-R[i].sc).toFixed(1))+"</span><span class='v'>"+R[i].sc.toFixed(1)+'</span></div>';
  box.innerHTML=h;}
function renderSeason(slug,src){var B=window.PRSEASON&&window.PRSEASON[slug];if(!B||!B[src])return;
  var sel=document.getElementById('season-'+slug+'-'+src+'-sel');if(!sel)return;
  var d=B[src][sel.value];if(!d)return;var M=B.meta,pre=slug+'-'+src+'-',rows=d.rows,i,j,m,s,v,r,row,cols,R;
  var nl=document.getElementById(pre+'nowlines');if(nl)nl.style.display=(sel.selectedIndex===0)?'':'none';
  var tie=!!d.t,RA=[];
  var cInt=M.stat.map(function(s,si){return rows.some(function(r){var x=+r.rw[si];return !isNaN(x)&&Math.abs(x)>=100;});});
  cols=[['#',false],['Player',false],['Power',true]];for(i=0;i<M.stat.length;i++)
    cols.push([_shareMark(M.stat[i])+_invh({label:M.stat[i].label.replace(' / 10min',''),dir:M.stat[i].dir}),true]);
  R=[];for(i=0;i<rows.length;i++){r=rows[i];var win=r.p===d.w,p=r.sc;
    row=[(i+1)+'',_who(r.p,(r.pr?_PFLOOR:'')+(win?' '+_CROWN+(tie?_CROWNTIE:''):'')),[_powerCell(p,M.pg&&M.pg[src]),p,Math.max(0,Math.min(100,p)),r.c]];
    RA.push((win&&tie)?"data-state='tie'":'');
    for(j=0;j<M.stat.length;j++){s=M.stat[j];v=r.rw[j];row.push([_sfmt(v,s.suf,1,cInt[j]),s.dir==='lower_better'?-v:v,r.no[j],r.c]);}
    R.push(row);}
  _prTable(pre+'ranking',cols,R,true,[2,'desc'],RA);
  var ck=document.getElementById(pre+'ranking-ctie');if(ck)ck.innerHTML=tie?_CTIEKEY:'';
  if(M.disp.length){cols=[['#',false],['Player',false]];for(i=0;i<M.disp.length;i++)cols.push([_invh(M.disp[i]),true]);
    var dInt=M.disp.map(function(s,si){return rows.some(function(r){var x=+r.dr[si];return r.dr[si]!=null&&!isNaN(x)&&Math.abs(x)>=100;});});
    var miss=false,unsc=false;
    R=[];for(i=0;i<rows.length;i++){r=rows[i];row=[(i+1)+'',_who(r.p)];for(j=0;j<M.disp.length;j++){s=M.disp[j];v=r.dr[j];
      if(v==null){miss=true;row.push(['—','']);}
      else if(r.dn[j]==null){unsc=true;row.push([_sfmt(v,s.suf,1,dInt[j]),s.dir==='lower_better'?-v:v]);}
      else row.push([_sfmt(v,s.suf,1,dInt[j]),s.dir==='lower_better'?-v:v,r.dn[j],r.c]);}
      R.push(row);}
    _prTable(pre+'morestats',cols,R,true,null);
    var dInv=M.disp.some(function(s){return s.dir==='lower_better';});
    var msn=document.getElementById(pre+'morestats-note');if(msn)msn.innerHTML=_moreNote(d.n,miss,dInv,unsc);}
  var gd=document.getElementById(slug+'-radar-'+src);
  var rcap=document.getElementById(pre+'radarcap'),rwrap=document.getElementById(pre+'radarwrap');
  if(d.n<1){if(rwrap)rwrap.classList.add('norad');
    if(rcap)rcap.innerHTML='No tracked player to draw on this hero yet.';}
  else{if(rwrap)rwrap.classList.remove('norad');if(rcap)rcap.innerHTML=_radarCap(M.stat.filter(function(x){return x.dir==='lower_better';}).map(function(x){return (x.rl||x.label).replace(' / 10min','');}),d.n,rows.reduce(function(a,r){return a+(r.rnk<=RADAR_DEFAULT_SHOWN?1:0);},0));
    if(gd){var labels=M.stat.map(function(x){return (x.rl||x.label).replace(' / 10min','');}),tr=[];
      var rr=rows.slice().sort(function(a,b){return b.rnk-a.rnk;});   // worst-first so #1 paints on top
      var _avg=M.stat.map(function(){return 50;}),_mv=_avg.map(function(v){return 8+0.92*v;});
      tr.push({type:'scatterpolar',r:_mv.concat([_mv[0]]),theta:labels.concat([labels[0]]),customdata:_avg.concat([_avg[0]]),name:'Average player',legend:'legend2',mode:'lines',line:{color:(window.RIVALS_TOK&&RIVALS_TOK.muted)||'#afafaf',width:1.6,dash:'dot'},hovertemplate:'%{theta}: %{customdata:.0f}<extra>Average player</extra>'});
      for(i=0;i<rr.length;i++){r=rr[i];var tv=M.stat.map(function(x,xi){return r.no[xi];});var vals=tv.map(function(v){return 8+0.92*Math.max(0,Math.min(100,v));});
        tr.push({type:'scatterpolar',r:vals.concat([vals[0]]),theta:labels.concat([labels[0]]),customdata:tv.concat([tv[0]]),name:'#'+r.rnk+' '+r.p,meta:r.c,showlegend:true,visible:(r.rnk<=RADAR_DEFAULT_SHOWN)?true:'legendonly',hovertemplate:'%{theta}: %{customdata:.0f}<extra>'+r.p+'</extra>'});}
      _radarApply(tr);
      if(!gd.classList.contains('drawn')){var _sp=document.getElementById(gd.id+'-spec');
        if(_sp){try{var _spec=JSON.parse(_sp.textContent);_spec.data=tr;_sp.textContent=JSON.stringify(_spec);}catch(e){/* an unreadable spec keeps its own data */}}}
      else{gd._rpin=null;Plotly.react(gd,tr,gd.layout||{},{displayModeBar:false,responsive:true});gd._rmode=null;}
      var _fb=gd.closest?gd.closest('.figbox'):null;
      if(_fb&&_fb.getAttribute('role')==='img')_fb.setAttribute('aria-label',_radarAria(labels,rows));
      var _rw=gd.closest?gd.closest('.radarwrap'):null;
      if(_rw&&_rw.id&&window.syncRadarAll)syncRadarAll(_rw.id.replace(/radarwrap$/,''));}}
  var cap=document.getElementById('cap-'+slug+'-'+src+'-');
  if(cap)cap.textContent=d.n+(d.n===1?' player':' players');
  var nn=document.getElementById(pre+'ranking-note');
  if(nn)nn.innerHTML=_rankNote(d.n);
  var nk=document.getElementById('kpis-'+slug),np=document.getElementById('panel-'+slug);if(nk&&d.k){nk.setAttribute('data-'+src,d.k);heroKpis(slug,np&&np.getAttribute('data-active')||src);}
  _top3(slug,src,d,M);markTableOverflow();fitRadars();}
function _mesc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function _mapLink(nm,comp){var s=(''+nm).toLowerCase().replace(/[^a-z0-9]/g,'');
  return !s||(!window.SITE_NAV&&!document.getElementById('mtab-'+s))?_mesc(nm):"<a class='dlink' href='#m-"+s+(comp?'/comp':'')+"'>"+_mesc(nm)+'</a>';}
function mapMore(id,btn){var b=document.getElementById(id);b.setAttribute('data-expanded','1');b.classList.remove('tbl-clip');btn.parentNode.removeChild(btn);markTableOverflow();}
var TMK=10;                                                // how strongly a difference is pulled towards nothing (pageteam.TEAMMATE_SHRINK_K)
var TM_MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function _tmGroups(){
  var el=window.TMGRP?null:document.getElementById('tmgrp-data');
  if(el){try{window.TMGRP=JSON.parse(el.textContent);}catch(e){window.TMGRP=[];}}
  return window.TMGRP||[];
}
function _tmdHero(nm){var s=window.HSLUG&&HSLUG[nm],ic=s&&window.HICON&&HICON[s];if(!s)return _mesc(nm);
  return (ic?"<i class='hi hi-"+ic+"' aria-hidden='true'></i>":'')+"<a class='dlink' href='#h-"+s+"'>"+_mesc((window.HNAME&&HNAME[s])||nm)+'</a>';}
function _tmSlug(n){return n.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');}       // pagefmt._pslug's twin: letters and digits of any script
function _tmJump(e,s1,s2){
  if(e&&e.preventDefault)e.preventDefault();
  _navRestoring=true;
  try{var mb=document.getElementById('mode-teammates');if(mb)mb.click();}finally{_navRestoring=false;}
  var r=_mtOf(s1+'+'+s2);mtGo(r?_mtKey(r[0]):'');
  return false;
}
var _gmPin=null;
function _gmShow(p){
  var m=document.getElementById('tm-gmap'),cap=document.getElementById('tm-gmap-cap');if(!m)return;
  var ls=m.querySelectorAll('line'),ns=m.querySelectorAll('.gnode'),i,mates=[],near={},self=null;
  m.classList.toggle('focus',!!p);
  for(i=0;i<ls.length;i++){var a=ls[i].getAttribute('data-a'),b=ls[i].getAttribute('data-b'),on=!!p&&(a===p||b===p);
    ls[i].classList.toggle('on',on);if(on){mates.push([a===p?b:a,+ls[i].getAttribute('data-g')]);near[a===p?b:a]=1;}}
  for(i=0;i<ns.length;i++){var q=ns[i].getAttribute('data-p');
    ns[i].classList.toggle('on',!!p&&(q===p||near[q]===1));
    ns[i].setAttribute('aria-pressed',_gmPin!==null&&q===_gmPin?'true':'false');if(q===p)self=ns[i];}
  if(!cap)return;
  if(!p){cap.innerHTML="<span class='gmap-swipe'>Swipe sideways for the whole map. </span>"
    +_mesc(cap.getAttribute('data-def')||'');return;}
  mates.sort(function(x,y){return y[1]-x[1]||(x[0]<y[0]?-1:x[0]>y[0]?1:0);});
  var top=mates.slice(0,3).map(function(x){return _mesc(x[0])+' ('+x[1].toLocaleString()+')';}).join(', ');
  cap.innerHTML="<b>"+_mesc(p)+"</b>: "+mates.length+(mates.length===1?' partner':' partners')+" with "
    +(m.getAttribute('data-min')||'')+"+ games together"+(top?" — most with "+top:'')+". "
    +(self&&self.getAttribute('data-s')?"<a class='dlink' href='#p-"+self.getAttribute('data-s')+"'>Open profile</a>":'');
}
document.addEventListener('mouseover',function(e){var n=e.target.closest&&e.target.closest('#tm-gmap .gnode');
  if(n&&_gmPin===null)_gmShow(n.getAttribute('data-p'));});
document.addEventListener('mouseout',function(e){var m=e.target.closest&&e.target.closest('#tm-gmap');
  if(m&&_gmPin===null&&!(e.relatedTarget&&m.contains(e.relatedTarget)))_gmShow(null);});
document.addEventListener('focusin',function(e){var n=e.target.closest&&e.target.closest('#tm-gmap .gnode');
  if(n&&_gmPin===null)_gmShow(n.getAttribute('data-p'));});
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
  var n=t.closest('#tm-gmap .gnode');
  if(n){var p=n.getAttribute('data-p');_gmPin=_gmPin===p?null:p;_gmShow(_gmPin===null?p:_gmPin);return;}
  if(_gmPin!==null&&t.closest('#tm-gmap')){_gmPin=null;_gmShow(null);}});
var TMC={w:940,h:640,cx:470,cy:334,r:222,ph:8},_tmcSel=-1,_tmcAt=[];
function _tmcData(){
  if(window.TMCIR===undefined){var el=document.getElementById('tmcir-data');
    try{window.TMCIR=el?JSON.parse(el.textContent):null;}catch(e){window.TMCIR=null;}}
  return window.TMCIR;
}
function _tmcFace(p){return p[2]?"<i class='hi hi-"+p[2]+"' aria-hidden='true'></i>"
  :"<i class='hi tmpi-none' data-i='"+_mesc((Array.from(p[0])[0]||'').toUpperCase())+"' aria-hidden='true'></i>";}
function tmCircle(i){
  var D=_tmcData(),main=document.getElementById('tm-circle-main'),ph=document.getElementById('tm-circle-phone');
  if(!D||!D.p[i]||!main)return;
  _tmcSel=i;
  var me=D.p[i],ps=[],k;
  for(k=0;k<D.e.length;k++){var e=D.e[k];
    if(e[0]===i)ps.push([e[1],e[2],e[3]]);else if(e[1]===i)ps.push([e[0],e[2],e[3]]);}
  ps.sort(function(a,b){var x=D.p[a[0]][0],y=D.p[b[0]][0];return b[1]-a[1]||(x<y?-1:x>y?1:0);});
  var n=ps.length,gmax=n?ps[0][1]:1,hot=0,L='',N='',B='',f=n>22?22/n:1;
  _tmcAt=[];
  for(k=0;k<n;k++){
    var p=ps[k],q=D.p[p[0]],th=-Math.PI/2+k*2*Math.PI/n,co=Math.cos(th),si=Math.sin(th),
      x=TMC.cx+TMC.r*co,y=TMC.cy+TMC.r*si,s=Math.sqrt(p[1]/gmax),rr=(15+11*s)*f;
    hot+=p[2];
    L+="<line x1='"+TMC.cx+"' y1='"+TMC.cy+"' x2='"+x.toFixed(1)+"' y2='"+y.toFixed(1)+"' class='"
      +(p[2]?'hot':'old')+"' data-i='"+p[0]+"' stroke-width='"+(1.2+7*s).toFixed(1)+"'/>";
    N+="<button type='button' class='txc-node"+(p[2]?' hot':'')+"' data-i='"+p[0]+"' style='left:"+x.toFixed(1)
      +"px;top:"+y.toFixed(1)+"px;--d:"+Math.round(2*rr)+"px' aria-label='"+_mesc(q[0])+", "
      +p[1].toLocaleString()+" games together: open their circle'>"+_tmcFace(q)+"</button>";
    var px=x+(rr+7)*co,py=y+(rr+7)*si,hx=co>0.3?'0':co<-0.3?'-100%':'-50%',vy=si>0.3?'0':si<-0.3?'-100%':'-50%';
    _tmcAt.push([px,py,parseFloat(hx)/100,parseFloat(vy)/100,x,y,rr]);
    B+="<span class='txc-lab txc-lab-"+(co>0.3?'l':co<-0.3?'r':'c')+"' aria-hidden='true' style='left:"
      +px.toFixed(1)+"px;top:"+py.toFixed(1)+"px;transform:translate("+hx+","+vy+")'><b>"+_mesc(q[0])
      +"</b><em>"+p[1].toLocaleString()+"</em></span>";
  }
  var line=n+(n===1?' partner':' partners')+" with "+D.min+"+ games together · "+hot+(n===1?'':' of them')
    +" played together in the last "+D.days+" days";
  var at="' style='left:"+TMC.cx+"px;top:"+TMC.cy+"px'";           // whoever has no profile (an empty slug) stands there without a link
  main.innerHTML="<div class='txc-sum'><span class='txc-st'><b>"+_mesc(me[0])+"</b>"
    +(me[1]?"<a class='dlink' href='#p-"+me[1]+"'>Open profile</a>":'')+"</span><span>"+n+(n===1?' partner':' partners')+" with "+D.min
    +"+ games together</span></div><div class='txc-canvas"+(n>30?' many':'')+"'><svg viewBox='0 0 "+TMC.w+" "+TMC.h+"' width='"
    +TMC.w+"' height='"+TMC.h+"' aria-hidden='true'>"+L+"</svg>"+N
    +(me[1]?"<a class='dlink txc-me' href='#p-"+me[1]+at+" aria-label='Open "+_mesc(me[0])+"&#39;s profile'>"+_tmcFace(me)+"</a>"
      :"<span class='txc-me"+at+" aria-hidden='true'>"+_tmcFace(me)+"</span>")
    +B+"</div><div class='txc-key' aria-hidden='true'><span><i class='k-hot'></i>"
    +"Played together in the last "+D.days+" days: "+hot+"</span><span><i class='k-old'></i>Earlier: "+(n-hot)
    +"</span></div>";
  _tmcApart();
  if(ph){var o="<p class='txc-psum'>"+line+".</p>";
    for(k=0;k<n;k++){var p2=ps[k],q2=D.p[p2[0]];
      o+="<button type='button' class='txc-pl"+(k>=TMC.ph?' txc-later':'')+"' data-i='"+p2[0]+"'>"+_tmcFace(q2)
        +"<span class='txc-pn'>"+_mesc(q2[0])+"</span><span class='txc-pt' aria-hidden='true'><i"
        +(p2[2]?" class='hot'":"")+" style='width:"+(p2[1]/gmax*100).toFixed(1)+"%'></i></span><span class='txc-pg'>"
        +p2[1].toLocaleString()+"</span></button>";}
    if(n>TMC.ph)o+="<button type='button' class='dbtn txc-plmore'>All "+n+" partners</button>";
    ph.classList.remove('txc-all');ph.innerHTML=o;}
  var bs=document.querySelectorAll('#tm-circle-list .txc-p');
  for(k=0;k<bs.length;k++){var on=+bs[k].getAttribute('data-i')===i;bs[k].classList.toggle('on',on);
    bs[k].setAttribute('aria-pressed',on?'true':'false');}
  var sel=document.getElementById('tm-circle-sel');if(sel)sel.value=String(i);
}
function _tmcApart(){
  var main=document.getElementById('tm-circle-main'),ls=main?main.getElementsByClassName('txc-lab'):[],n=ls.length,B=[],home,i,j,k,t,met=1;
  if(!n||n!==_tmcAt.length||!ls[0].offsetWidth)return;             // not on screen yet: see the end
  for(k=0;k<n;k++){var a=_tmcAt[k],w=ls[k].offsetWidth,h=ls[k].offsetHeight;B.push([a[0]+a[2]*w,a[1]+a[3]*h,w,h]);}
  home=B.map(function(x){return x.slice();});
  for(t=0;t<400&&met>.5;t++)for(met=0,i=0;i<n;i++){
    var p=B[i],q,mx,my,far,by;
    for(j=i+1;j<n;j++){
      q=B[j];
      var ox=Math.min(p[0]+p[2],q[0]+q[2])-Math.max(p[0],q[0])+6,oy=Math.min(p[1]+p[3],q[1]+q[3])-Math.max(p[1],q[1])+1;
      if(ox<=0||oy<=0)continue;
      var d=ox<oy?0:1;by=(d?oy:ox)/2*(p[d]+p[d+2]/2<=q[d]+q[d+2]/2?-1:1);
      p[d]+=by;q[d]-=by;met+=Math.abs(by);}
    for(j=0;j<n;j++){
      q=_tmcAt[j];mx=Math.max(p[0],Math.min(q[4],p[0]+p[2]))-q[4];my=Math.max(p[1],Math.min(q[5],p[1]+p[3]))-q[5];
      far=Math.sqrt(mx*mx+my*my);by=q[6]+5-far;
      if(by<=0)continue;
      if(!far){mx=q[4]-TMC.cx;my=q[5]-TMC.cy;far=TMC.r;}
      p[0]+=mx/far*by;p[1]+=my/far*by;met+=by;}}
  for(k=0;k<n;k++)ls[k].style.transform='translate('+[0,1].map(function(d){
    return 'calc('+100*_tmcAt[k][d+2]+'% + '+(B[k][d]-home[k][d]).toFixed(1)+'px)';}).join(',')+')';
  var c=main.querySelector('.txc-canvas'),low=Math.max(TMC.h,Math.ceil(Math.max.apply(null,B.map(function(x){return x[1]+x[3];}))+4))+'px';if((c.style.height||TMC.h+'px')!==low)c.style.height=low;
}
function tmCircleFind(inp){
  var q=inp.value.trim().toLowerCase(),bs=document.querySelectorAll('#tm-circle-list .txc-p'),k;
  for(k=0;k<bs.length;k++){var nm=bs[k].querySelector('span');
    bs[k].style.display=(!q||(nm&&nm.textContent.toLowerCase().indexOf(q)>=0))?'':'none';}
}
function tmCircleView(btn){
  var all=btn.getAttribute('data-v')==='all',c=document.getElementById('tm-circle'),ev=document.getElementById('tm-everyone');
  setPressed(btn.parentNode.getElementsByClassName('vbtn'),btn);
  if(c){if(all)c.setAttribute('hidden','');else c.removeAttribute('hidden');}
  if(ev){if(all)ev.removeAttribute('hidden');else ev.setAttribute('hidden','');}
  var w=ev&&all?ev.querySelector('.gmap-wrap'):null,D=w&&_tmcData(),me=D&&D.p[_tmcSel]&&w.querySelector(".gnode[data-p='"+D.p[_tmcSel][0].replace(/['\\]/g,'\\$&')+"']");
  if(me)w.scrollLeft=me.offsetLeft-w.clientWidth/2;
}
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
  var b=t.closest('#tm-circle .txc-p, #tm-circle .txc-node, #tm-circle .txc-pl');
  if(b){var i=+b.getAttribute('data-i');tmCircle(i);
    if(!b.classList.contains('txc-p')){var lb=document.querySelector("#tm-circle-list .txc-p[data-i='"+i+"']");
      if(lb&&lb.offsetParent&&lb.scrollIntoView)lb.scrollIntoView({block:'nearest'});}
    return;}
  if(t.closest('#tm-circle .txc-plmore')){var ph=document.getElementById('tm-circle-phone');if(ph)ph.classList.add('txc-all');}
});
document.addEventListener('keydown',function(e){
  if(e.key!=='Enter'||!e.target||e.target.id!=='tm-circle-q')return;
  var bs=document.querySelectorAll('#tm-circle-list .txc-p'),k;
  for(k=0;k<bs.length;k++)if(bs[k].style.display!=='none'){tmCircle(+bs[k].getAttribute('data-i'));break;}
});
(function(){var c=document.getElementById('tm-circle'),m=document.getElementById('tm-circle-main');if(c&&_tmcSel<0)tmCircle(+(c.getAttribute('data-def')||0));
  if(m&&window.ResizeObserver)new ResizeObserver(_tmcApart).observe(m);            // the single page draws it before anybody can see it
  if(m&&document.fonts&&document.fonts.ready)document.fonts.ready.then(_tmcApart);})();         // and the names are as wide as their letters
function _tmcLight(n){var c=n&&n.closest('.txc-canvas');if(!c)return;var i=n.getAttribute('data-i'),ls=c.getElementsByTagName('line'),k;
  c.classList.add('hl');for(k=0;k<ls.length;k++)ls[k].classList.toggle('on',ls[k].getAttribute('data-i')===i);}
function _tmcDark(c){if(!c)return;c.classList.remove('hl');var ls=c.getElementsByTagName('line');for(var k=0;k<ls.length;k++)ls[k].classList.remove('on');}
document.addEventListener('mouseover',function(e){var n=e.target.closest&&e.target.closest('#tm-circle-main .txc-node');if(n)_tmcLight(n);});
document.addEventListener('mouseout',function(e){var n=e.target.closest&&e.target.closest('#tm-circle-main .txc-node');
  if(n&&!(e.relatedTarget&&n.contains(e.relatedTarget)))_tmcDark(n.closest('.txc-canvas'));});
document.addEventListener('focusin',function(e){var n=e.target.closest&&e.target.closest('#tm-circle-main .txc-node');if(n)_tmcLight(n);});
document.addEventListener('focusout',function(e){var n=e.target.closest&&e.target.closest('#tm-circle-main .txc-node');if(n)_tmcDark(n.closest('.txc-canvas'));});
var CRX_ROWS = 12;        // desktop hero rows before the rest fold into "+N more heroes"
var CRX_COLS = 8;         // phone hero columns before the same fold
var CRX_ROLE = {Vanguard: 'v', Duelist: 'd', Strategist: 's'};

function _crxEsc(s){
  return String(s).replace(/[&<>"']/g, function(c){
    return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c];
  });
}
function _crxK(n){
  return n >= 1000 ? (n / 1000).toFixed(n >= 9950 ? 0 : 1).replace(/\.0$/, '') + 'k' : String(n);
}
function _crxPct(w, g){ return Math.round(100 * w / g) + '%'; }
function _crxIcon(h, cls){ return "<i class='hi hi-" + h[3] + ' ' + cls + "' aria-hidden='true'></i>"; }
function _crxFold(P, cap){
  var all = [], i;
  for(i = 0; i < P.h.length; i++) all.push(i);
  if(all.length <= cap + 2) return {shown: all, more: []};
  return {shown: all.slice(0, cap), more: all.slice(cap)};
}
function _crxMore(P, more, i){
  var g = 0;
  for(var k = 0; k < more.length; k++) g += P.c[more[k]][i];
  return g;
}
function _crxDot(g, gmax, main, cls){
  if(!g) return '';
  var f = Math.min(1, Math.sqrt(g / gmax));
  return "<i class='dt " + cls + (main ? ' m' : '') + "' style='--f:" + f.toFixed(3) + "'></i>";
}
function _crxGmax(P){
  var mx = 1;
  for(var j = 0; j < P.c.length; j++) for(var i = 0; i < P.c[j].length; i++) mx = Math.max(mx, P.c[j][i]);
  return mx;
}
function _crxEmblem(P, i){
  return P.e[i] ? "<i class='crx-emb ri-" + P.e[i] + "' title='" + _crxEsc(P.r[i]) + "'></i>" : '';
}
function _crxAria(P, i){
  var g = P.sg[i];
  if(!g) return P.s[i] + ': no games';
  var t = P.s[i] + ': ' + g.toLocaleString('en-US') + ' game' + (g === 1 ? '' : 's') + ', ' + _crxPct(P.sw[i], g) + ' won';
  if(P.r[i]) t += ', peak ' + P.r[i];
  if(P.m[i] >= 0) t += '; main ' + P.h[P.m[i]][1];
  return _crxEsc(t);
}
function _crxBreak(P, i, n){
  var g = P.sg[i], top = [], j, o;
  o = "<div class='crx-tt'><b>" + _crxEsc(P.s[i]) + (P.r[i] ? '<small>peak ' + _crxEsc(P.r[i]) + '</small>' : '') + '</b>';
  if(!g) return o + '<span>No games this season</span></div>';
  o += '<span>' + g.toLocaleString('en-US') + ' game' + (g === 1 ? '' : 's') + ' · ' + _crxPct(P.sw[i], g) + ' won</span></div>';
  for(j = 0; j < P.h.length; j++) if(P.c[j][i] > 0) top.push(j);
  top.sort(function(a, b){ return P.c[b][i] - P.c[a][i] || a - b; });
  for(j = 0; j < Math.min(n, top.length); j++){
    var h = P.h[top[j]];
    o += "<span class='crx-tp'>" + _crxIcon(h, 'crx-ti') + _crxEsc(h[1]) + '<b>' + P.c[top[j]][i] + '</b></span>';
  }
  if(top.length > n) o += "<span class='crx-tm'>+" + (top.length - n) + ' more hero' + (top.length - n === 1 ? '' : 'es') + '</span>';
  return o;
}

function _crxDesk(P){
  var n = P.s.length, last = n - 1, f = _crxFold(P, CRX_ROWS), gmax = _crxGmax(P), smax = 1, i, j, o;
  for(i = 0; i < n; i++) smax = Math.max(smax, P.sg[i]);
  var x = function(i, cls, inner){
    return "<span class='crx-x" + (cls ? ' ' + cls : '') + "' data-c='" + i + "'>" + (inner || '') + '</span>';
  };
  o = "<div class='crx-desk' style='--n:" + n + "'>";
  o += "<span class='crx-lab'></span>";
  for(i = 0; i < n; i++)
    o += x(i, 'crx-hd', "<button type='button' class='crx-sb" + (i === last ? ' now' : '') + "' data-c='" + i
      + "' aria-expanded='false' aria-label='" + _crxAria(P, i) + "'>" + _crxEsc(P.s[i]) + '</button>');
  o += "<span class='crx-r crx-h'>Games<em> · won</em></span>";
  o += "<span class='crx-lab crx-rowh'>Main</span>";
  for(i = 0; i < n; i++){
    var m = P.m[i];
    if(m < 0){ o += x(i, 'crx-mn'); continue; }
    var cont = i > 0 && P.m[i - 1] === m;
    o += "<span class='crx-x crx-mn" + (cont ? ' cont' : '') + "' data-c='" + i + "' data-role='" + P.h[m][2]
      + "' title='" + _crxEsc(P.h[m][1]) + "'>" + _crxIcon(P.h[m], 'crx-mi') + '</span>';
  }
  o += "<span class='crx-r'></span>";
  for(j = 0; j < f.shown.length; j++){
    var hj = P.h[f.shown[j]], rc = CRX_ROLE[hj[2]] || 's';
    o += "<span class='crx-lab' title='" + _crxEsc(hj[1]) + "'>" + _crxIcon(hj, 'crx-li') + "<span class='nm'>" + _crxEsc(hj[1]) + '</span></span>';
    for(i = 0; i < n; i++) o += x(i, '', _crxDot(P.c[f.shown[j]][i], gmax, P.m[i] === f.shown[j], rc));
    o += "<span class='crx-r'>" + hj[4].toLocaleString('en-US') + '<em> · ' + _crxPct(hj[5], hj[4]) + '</em></span>';
  }
  if(f.more.length){
    var mg = 0, mw = 0;
    for(j = 0; j < f.more.length; j++){ mg += P.h[f.more[j]][4]; mw += P.h[f.more[j]][5]; }
    o += "<span class='crx-lab crx-more'><span class='crx-plus'>+" + f.more.length + "</span><span class='nm'>more hero"
      + (f.more.length === 1 ? '' : 'es') + '</span></span>';
    for(i = 0; i < n; i++) o += x(i, '', _crxDot(_crxMore(P, f.more, i), gmax, f.more.indexOf(P.m[i]) >= 0, 'o'));
    o += "<span class='crx-r'>" + mg.toLocaleString('en-US') + '<em> · ' + _crxPct(mw, mg) + '</em></span>';
  }
  o += "<span class='crx-lab crx-rowh crx-gl'>Games</span>";
  for(i = 0; i < n; i++){
    var g = P.sg[i];
    o += x(i, 'crx-gs', g ? "<span class='crx-bar' style='--h:" + Math.max(2, 44 * g / smax).toFixed(1) + "px'></span>"
      + "<span class='crx-gn'>" + _crxK(g) + '</span>' : '');
  }
  o += "<span class='crx-r'></span>";
  o += "<span class='crx-lab crx-rowh'>Peak rank</span>";
  for(i = 0; i < n; i++) o += x(i, 'crx-rk', _crxEmblem(P, i));
  o += "<span class='crx-r'></span>";
  return o + "<div class='crx-tip' role='status' hidden></div></div>";
}

function _crxPhone(P){
  var n = P.s.length, last = n - 1, f = _crxFold(P, CRX_COLS), gmax = _crxGmax(P), i, j, o;
  var k = f.shown.length + (f.more.length ? 1 : 0);
  o = "<div class='crx-phone' style='--k:" + k + "'>";
  o += "<span class='crx-pl crx-ph'></span><span class='crx-pm crx-ph'>Main</span>";
  for(j = 0; j < f.shown.length; j++){
    var hj = P.h[f.shown[j]];
    o += "<span class='crx-pc crx-ph' title='" + _crxEsc(hj[1]) + "'>" + _crxIcon(hj, 'crx-pi') + '</span>';
  }
  if(f.more.length)
    o += "<span class='crx-pc crx-ph' title='" + f.more.length + " more heroes'><span class='crx-plus sm'>+" + f.more.length + '</span></span>';
  o += "<span class='crx-pg crx-ph'>Games</span>";
  for(i = last; i >= 0; i--){
    var m = P.m[i], r = " data-r='" + i + "'";
    o += "<span class='crx-pl'" + r + "><button type='button' class='crx-sb" + (i === last ? ' now' : '') + "'" + r
      + " aria-expanded='false' aria-label='" + _crxAria(P, i) + "'>" + _crxEsc(P.s[i]) + '</button>' + _crxEmblem(P, i) + '</span>';
    o += "<span class='crx-pm'" + r + (m >= 0 ? " data-role='" + P.h[m][2] + "'>" + _crxIcon(P.h[m], 'crx-pi') : '>') + '</span>';
    for(j = 0; j < f.shown.length; j++)
      o += "<span class='crx-c'" + r + '>' + _crxDot(P.c[f.shown[j]][i], gmax, m === f.shown[j], CRX_ROLE[P.h[f.shown[j]][2]] || 's') + '</span>';
    if(f.more.length)
      o += "<span class='crx-c'" + r + '>' + _crxDot(_crxMore(P, f.more, i), gmax, f.more.indexOf(m) >= 0, 'o') + '</span>';
    o += "<span class='crx-pg'" + r + '>' + (P.sg[i] ? P.sg[i].toLocaleString('en-US') : '') + '</span>';
  }
  return o + '</div>';
}

function _crxShow(out, i, pin){
  var P = window.PCAR[out._crx], d = out.querySelector('.crx-desk'), tip = d.querySelector('.crx-tip'), k;
  var cells = d.querySelectorAll('.crx-x');
  for(k = 0; k < cells.length; k++) cells[k].classList.toggle('hl', i !== null && cells[k].getAttribute('data-c') === String(i));
  var bs = d.querySelectorAll('.crx-sb');
  for(k = 0; k < bs.length; k++) bs[k].setAttribute('aria-expanded', pin && String(i) === bs[k].getAttribute('data-c') ? 'true' : 'false');
  out._pin = pin ? i : null;
  out._cur = i;
  if(i === null){ tip.hidden = true; return; }
  tip.innerHTML = _crxBreak(P, i, 4);
  tip.hidden = false;
  var hd = d.querySelector(".crx-hd[data-c='" + i + "']"), mn = d.querySelector(".crx-mn[data-c='" + i + "']");
  var left = hd.offsetLeft - tip.offsetWidth - 10;
  if(left < 4) left = hd.offsetLeft + hd.offsetWidth + 10;
  left = Math.max(4, Math.min(left, d.clientWidth - tip.offsetWidth - 4));
  tip.style.left = left + 'px';
  tip.style.top = (mn.offsetTop + mn.offsetHeight + 4) + 'px';
}
function _crxOpen(out, i){
  var P = window.PCAR[out._crx], ph = out.querySelector('.crx-phone'), k;
  var was = ph.querySelector('.crx-pdet'), same = was && was.getAttribute('data-r') === String(i);
  if(was) was.parentNode.removeChild(was);
  var rows = ph.querySelectorAll('[data-r]');
  for(k = 0; k < rows.length; k++){
    var on = !same && rows[k].getAttribute('data-r') === String(i);
    if(rows[k].classList.contains('crx-sb')) rows[k].setAttribute('aria-expanded', on ? 'true' : 'false');
    else rows[k].classList.toggle('open', on);
  }
  if(same) return;
  var end = ph.querySelector(".crx-pg[data-r='" + i + "']"), det = document.createElement('div');
  det.className = 'crx-pdet';
  det.setAttribute('data-r', String(i));
  det.innerHTML = _crxBreak(P, i, 3);
  end.parentNode.insertBefore(det, end.nextSibling);
}
function _crxWire(out){
  var d = out.querySelector('.crx-desk'), ph = out.querySelector('.crx-phone');
  d.addEventListener('mouseover', function(ev){
    var c = ev.target.closest && ev.target.closest('.crx-x');
    if(c && out._pin === null && +c.getAttribute('data-c') !== out._cur) _crxShow(out, +c.getAttribute('data-c'), false);
  });
  d.addEventListener('mouseleave', function(){ if(out._pin === null) _crxShow(out, null, false); });
  d.addEventListener('click', function(ev){
    var c = ev.target.closest && ev.target.closest('.crx-x');
    if(!c) return;
    var i = +c.getAttribute('data-c');
    _crxShow(out, out._pin === i ? null : i, out._pin !== i);
  });
  d.addEventListener('focusin', function(ev){
    if(ev.target.classList.contains('crx-sb') && out._pin === null) _crxShow(out, +ev.target.getAttribute('data-c'), false);
  });
  d.addEventListener('focusout', function(ev){
    if(out._pin === null && !d.contains(ev.relatedTarget)) _crxShow(out, null, false);
  });
  ph.addEventListener('click', function(ev){
    var c = ev.target.closest && ev.target.closest('[data-r]');
    if(c && !c.classList.contains('crx-pdet')) _crxOpen(out, +c.getAttribute('data-r'));
  });
}
function drawCareer(ps){
  var out = document.getElementById('crxout-' + ps), P = window.PCAR && window.PCAR[ps];
  if(!out || !P || out._crx) return;
  out._crx = ps;
  out._pin = out._cur = null;
  out.innerHTML = _crxDesk(P) + _crxPhone(P);
  _crxWire(out);
}
function _crxCloseAll(ev){
  var os = document.querySelectorAll('.crx-out');
  for(var i = 0; i < os.length; i++){
    var o = os[i];
    if(!o._crx || (ev.type === 'click' && o.contains(ev.target))) continue;
    if(o._cur !== null) _crxShow(o, null, false);
    var d = o.querySelector('.crx-pdet');
    if(d) _crxOpen(o, +d.getAttribute('data-r'));
  }
}
document.addEventListener('keydown', function(ev){ if(ev.key === 'Escape') _crxCloseAll(ev); });
document.addEventListener('click', _crxCloseAll);
function drawCareers(){
  var ws = document.querySelectorAll("[id^='crxout-']");
  for(var i = 0; i < ws.length; i++) drawCareer(ws[i].id.slice(7));
}
document.addEventListener('DOMContentLoaded', drawCareers);
var SB_K = 30;        // a season of n games keeps n/(n+SB_K) of its distance from the career (set 2026-10-09)
var SB_THIN = 10;     // a season under this many games is drawn hollow
var SB_MODE = {qm: 'Quick Match', comp: 'Competitive'};
var SB_SPAN_PCT = 4, SB_SPAN_REL = 0.08;

function _sbEsc(s){
  return String(s).replace(/[&<>"']/g, function(c){
    return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c];
  });
}
function _sbVal(v, def){
  var r = def.r || 0;
  return (+v).toLocaleString('en-US', {minimumFractionDigits: r, maximumFractionDigits: r}) + (def.suf || '');
}
function _sbF(v){ return (+v).toFixed(1); }

function _sbModel(hd, def, mode){
  var FI = window.SEASON_FIDX, ni = _sfIdx(hd, def.n), di = def.d ? _sfIdx(hd, def.d) : -1, mi = FI.matches;
  var rate = !!def.d, rows = ((hd && hd[mode]) || []).slice().sort(function(a, b){ return a[0] - b[0]; });
  var pts = [], cn = 0, cd = 0, games = 0;
  rows.forEach(function(r){
    var nv = ni >= 0 ? r[ni] : null;
    if(nv == null) return;
    var dv = rate ? (r[di] || 0) : 0;
    cn += nv; cd += dv; games += r[mi] || 0;
    if(rate && !(dv > 0)) return;
    pts.push({id: r[0], s: r[1], n: Math.round(r[mi] || 0), raw: rate ? nv / dv * def.s : nv * def.s,
              cv: rate ? cn / cd * def.s : cn * def.s, cg: Math.round(games)});
  });
  var car = !pts.length ? null : (rate ? cn / cd * def.s : cn * def.s);
  pts.forEach(function(q){
    q.keep = rate ? q.n / (q.n + SB_K) : 1;
    q.v = rate ? car + (q.raw - car) * q.keep : q.raw;
  });
  return {pts: pts, rate: rate, career: car};
}
function _sbCareer(m){
  return {pts: m.pts.map(function(q){ return {id: q.id, s: q.s, n: q.n, raw: q.raw, cv: q.cv, cg: q.cg, keep: 1, v: q.cv}; }),
          rate: m.rate, career: m.career};
}
function _sbBetter(a, b, def){ return def.lo ? a < b : a > b; }
function _sbBusier(hd){
  var mi = window.SEASON_FIDX.matches, g = function(m){
    return ((hd && hd[m]) || []).reduce(function(a, r){ return a + (r[mi] || 0); }, 0); };
  return g('comp') > g('qm') ? 'comp' : 'qm';
}

function _sbTicks(a, b, n){
  var raw = (b - a) / n, mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), st = mag * 10;
  [1, 2, 2.5, 5, 10].some(function(x){ if(x * mag >= raw){ st = x * mag; return true; } return false; });
  var out = [], v = Math.ceil(a / st - 1e-9) * st;
  while(v <= b + 1e-9){ out.push(+v.toFixed(6)); v += st; }
  return {ticks: out, step: st};
}
function _sbTick(v, def, step, top){
  var pct = def.suf === '%' ? '%' : '';
  if(v === 0) return '0' + pct;
  if(top >= 1e6) return +(v / 1e6).toFixed(step % 1e6 ? 1 : 0) + 'M';
  if(top >= 1e4) return +(v / 1e3).toFixed(step % 1e3 ? 1 : 0) + 'k';
  return v.toLocaleString('en-US', {maximumFractionDigits: step < 1 ? 1 : 0}) + pct;
}
function _sbTangents(p){
  var n = p.length, s = [], t = [], i;
  var sg = function(v){ return v > 0 ? 1 : v < 0 ? -1 : 0; };
  for(i = 0; i < n - 1; i++) s.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
  for(i = 1; i < n - 1; i++){
    var h0 = p[i][0] - p[i - 1][0], h1 = p[i + 1][0] - p[i][0], q = (s[i - 1] * h1 + s[i] * h0) / (h0 + h1);
    t[i] = (sg(s[i - 1]) + sg(s[i])) * Math.min(Math.abs(s[i - 1]), Math.abs(s[i]), 0.5 * Math.abs(q)) || 0;
  }
  t[0] = (3 * s[0] - t[1]) / 2;
  t[n - 1] = (3 * s[n - 2] - t[n - 2]) / 2;
  return t;
}
function _sbSeg(p, t, i){
  var dx = (p[i + 1][0] - p[i][0]) / 3;
  return ' C' + _sbF(p[i][0] + dx) + ',' + _sbF(p[i][1] + dx * t[i]) + ' ' + _sbF(p[i + 1][0] - dx) + ','
    + _sbF(p[i + 1][1] - dx * t[i + 1]) + ' ' + _sbF(p[i + 1][0]) + ',' + _sbF(p[i + 1][1]);
}
function _sbCurve(p){
  var n = p.length, d = 'M' + _sbF(p[0][0]) + ',' + _sbF(p[0][1]);
  if(n < 3) return n === 2 ? d + ' L' + _sbF(p[1][0]) + ',' + _sbF(p[1][1]) : d;
  var t = _sbTangents(p);
  for(var i = 0; i < n - 1; i++) d += _sbSeg(p, t, i);
  return d;
}

function _sbFigure(W, m, cm, def, mode, nameA, nameB, gid, view){
  var car = view === 'career';
  var phone = W < 520, H = phone ? 210 : 270, strip = !(def.n === 'matches' && !def.d), SH = strip ? (phone ? 38 : 42) : 0;
  var ML = phone ? 36 : 48, MR = phone ? 12 : 18, MT = 14, MB = 24;
  var AX = window.SEASON_AXIS || {}, CUR = +(window.SEASON_CUR || 0), all = m.pts.concat(cm ? cm.pts : []);
  var first = Math.min.apply(null, all.map(function(q){ return q.id; }));
  var last = Math.max(CUR, Math.max.apply(null, all.map(function(q){ return q.id; })));
  var ids = Object.keys(AX).map(Number).concat(all.map(function(q){ return q.id; }))
    .filter(function(i, k, a){ return i >= first && i <= last && a.indexOf(i) === k; }).sort(function(a, b){ return a - b; });
  var lab = function(id){ return AX[id] || ('S' + id); };
  var pw = W - ML - MR, step = ids.length > 1 ? pw / (ids.length - 1) : pw, X = {};
  ids.forEach(function(id, k){ X[id] = ML + (ids.length > 1 ? k * step : pw / 2); });
  var byA = {}, byB = {};
  m.pts.forEach(function(q){ byA[q.id] = q; });
  if(cm) cm.pts.forEach(function(q){ byB[q.id] = q; });
  var win = def.n === 'wins' && def.d === 'matches', vals = all.map(function(q){ return q.v; });
  if(!car) [m, cm].forEach(function(mm){ if(mm && mm.rate && mm.career != null) vals.push(mm.career); });
  if(win) vals.push(50);
  var y0 = Math.min.apply(null, vals), y1 = Math.max.apply(null, vals);
  if(car && m.rate){
    var mid = (y0 + y1) / 2, span = def.suf === '%' ? SB_SPAN_PCT : Math.abs(mid) * SB_SPAN_REL;
    if(y1 - y0 < span){ y0 = mid - span / 2; y1 = mid + span / 2; }
  }
  if(y1 - y0 < 1e-9){ y0 -= 1; y1 += 1; }
  var pad = (y1 - y0) * 0.18;
  y0 = m.rate ? y0 - pad : 0; y1 += pad;
  if(def.suf === '%'){ y0 = Math.max(0, y0); y1 = Math.min(100, y1); }
  var Y = function(v){ return MT + (y1 - Math.max(y0, Math.min(y1, v))) / (y1 - y0) * (H - MT - MB); };
  var g = ["<defs><linearGradient id='" + gid + "' x1='0' y1='0' x2='0' y2='1'><stop offset='0' class='sb-gs1'/>"
    + "<stop offset='1' class='sb-gs2'/></linearGradient></defs>"];
  var tk = _sbTicks(y0, y1, phone ? 3 : 4), top = Math.max.apply(null, tk.ticks.map(Math.abs).concat([0]));
  tk.ticks.forEach(function(t){
    g.push("<line class='sb-grid' x1='" + ML + "' x2='" + (W - MR) + "' y1='" + _sbF(Y(t)) + "' y2='" + _sbF(Y(t)) + "'/>"
      + "<text class='sb-tk' x='" + (ML - 7) + "' y='" + _sbF(Y(t) + 4) + "' text-anchor='end'>" + _sbTick(t, def, tk.step, top) + "</text>");
  });
  if(win) g.push("<line class='sb-50' x1='" + ML + "' x2='" + (W - MR) + "' y1='" + _sbF(Y(50)) + "' y2='" + _sbF(Y(50)) + "'/>");
  if(!car && cm && cm.rate && cm.career != null) g.push("<line class='sb-car2' x1='" + ML + "' x2='" + (W - MR) + "' y1='" + _sbF(Y(cm.career)) + "' y2='" + _sbF(Y(cm.career)) + "'/>");
  if(!car && m.rate && m.career != null) g.push("<line class='sb-car' x1='" + ML + "' x2='" + (W - MR) + "' y1='" + _sbF(Y(m.career)) + "' y2='" + _sbF(Y(m.career)) + "'/>");
  var base = H - MB;
  [[cm, byB, 'sb-ln2', false], [m, byA, 'sb-ln ' + mode, true]].forEach(function(t){
    var mm = t[0], by = t[1];
    if(!mm || !mm.pts.length) return;
    var runs = [], cur = [];
    ids.forEach(function(id){
      if(by[id]) cur.push(id); else if(cur.length){ runs.push(cur); cur = []; }
    });
    if(cur.length) runs.push(cur);
    runs.forEach(function(run){
      if(run.length < 2) return;
      var p = run.map(function(id){ return [X[id], Y(by[id].v)]; }), c = _sbCurve(p);
      if(t[3]) g.push("<path class='sb-area' d='" + c + " L" + _sbF(p[p.length - 1][0]) + "," + base + " L" + _sbF(p[0][0]) + "," + base
        + " Z' fill='url(#" + gid + ")'/>");
      g.push("<path class='" + t[2] + "' d='" + c + "'/>");
    });
  });
  var maxA = Math.max.apply(null, m.pts.map(function(q){ return q.n; }).concat([1]));
  var maxB = cm ? Math.max.apply(null, cm.pts.map(function(q){ return q.n; }).concat([1])) : 1;
  var rad = function(n, mx){ return (phone ? 2.6 : 3) + (phone ? 3.4 : 4.2) * Math.sqrt(Math.max(0, n) / mx); };
  var few = function(mm, q){ return mm.rate && (car ? q.cg : q.n) < SB_THIN; };
  var size = function(mm, q, mx){ return car ? (phone ? 3.4 : 4) : rad(q.n, mx); };
  if(cm) cm.pts.forEach(function(q){
    g.push("<circle class='sb-dot2" + (few(cm, q) ? ' thin' : '') + "' cx='" + _sbF(X[q.id]) + "' cy='" + _sbF(Y(q.v))
      + "' r='" + _sbF(few(cm, q) ? 3.2 : size(cm, q, maxB)) + "'/>");
  });
  m.pts.forEach(function(q){
    var thin = few(m, q);
    g.push("<circle class='sb-dot " + mode + (thin ? ' thin' : '') + "' cx='" + _sbF(X[q.id]) + "' cy='" + _sbF(Y(q.v))
      + "' r='" + _sbF(thin ? (phone ? 3 : 3.6) : size(m, q, maxA)) + "'/>");
  });
  var gap = phone ? 26 : 30, shown = {}, newest = ids.slice().reverse();
  [true, false].forEach(function(whole){
    newest.forEach(function(id){
      var l = lab(id);
      if((l.indexOf('.') < 0) !== whole || shown[id] || (phone && !whole)) return;
      if(Object.keys(shown).some(function(k){ return Math.abs(X[k] - X[id]) < gap; })) return;
      shown[id] = 1;
    });
  });
  ids.forEach(function(id){
    if(shown[id]) g.push("<text class='sb-tk' x='" + _sbF(X[id]) + "' y='" + (H - 6) + "' text-anchor='middle'>" + _sbEsc(lab(id)) + "</text>");
  });
  if(strip){
    var sb = H + SH - 3;
    g.push("<text class='sb-tk2' x='" + ML + "' y='" + (H + 11) + "'>games per season</text>");
    ids.forEach(function(id){
      var q = byA[id];
      if(!q){ g.push("<rect class='sb-gs none' x='" + _sbF(X[id] - 3.5) + "' y='" + _sbF(sb - 1.5) + "' width='7' height='1.5' rx='1'/>"); return; }
      var h = Math.max(2, (SH - 19) * q.n / maxA);
      g.push("<rect class='sb-gs " + mode + "' x='" + _sbF(X[id] - 3.5) + "' y='" + _sbF(sb - h) + "' width='7' height='" + _sbF(h) + "' rx='2'/>");
    });
  }
  var hits = [], hw = Math.max(16, Math.min(44, step));
  ids.forEach(function(id){
    var a = byA[id], b = byB[id];
    if(!a && !b) return;
    var card = _sbCard(id, a, b, m, cm, def, nameA, nameB, view);
    hits.push("<span class='sb-hit duo-hit' tabindex='0' role='button' aria-label='" + _sbEsc(card.label) + "' style='left:"
      + _sbF(X[id] - hw / 2) + "px;width:" + _sbF(hw) + "px;height:" + (H + SH) + "px'><span class='tip-at' style='top:"
      + _sbF(Y((a || b).v)) + "px'></span><span class='duo-tipc' hidden>" + card.html + "</span></span>");
  });
  return "<svg class='sb-svg' width='" + W + "' height='" + (H + SH) + "' viewBox='0 0 " + W + " " + (H + SH)
    + "' aria-hidden='true'>" + g.join('') + "</svg><div class='sb-hits'>" + hits.join('') + "</div>";
}

function _sbCard(id, a, b, m, cm, def, nameA, nameB, view){
  var AX = window.SEASON_AXIS || {}, l = AX[id] || ('S' + id), rows = [], words = [l];
  var games = function(n){ return n.toLocaleString('en-US') + ' game' + (n === 1 ? '' : 's'); };
  var one = function(q, mm, who){
    if(!q) return;
    var head = (a && b) ? _sbEsc(who) + ' · ' : '';
    if(view === 'career'){
      rows.push("<span class='th'><b>" + head + _sbEsc(l) + "</b><em>" + games(q.n) + "</em></span>"
        + "<span class='tv'>" + _sbVal(q.cv, def) + "<small> " + (mm.rate ? 'career through ' + _sbEsc(l) : 'to date') + "</small></span>"
        + "<span>" + (mm.rate ? games(q.cg) + ' so far · ' : '') + "this season " + _sbVal(q.raw, def) + "</span>");
      words.push((a && b ? who + ': ' : '') + (mm.rate ? 'career ' : 'to date ') + _sbVal(q.cv, def)
        + (mm.rate ? ' over ' + q.cg + ' games' : ''), 'this season ' + _sbVal(q.raw, def) + ' over ' + q.n + ' games');
      return;
    }
    rows.push("<span class='th'><b>" + head + _sbEsc(l) + "</b><em>" + q.n.toLocaleString('en-US') + " game" + (q.n === 1 ? '' : 's') + "</em></span>"
      + "<span class='tv'>" + _sbVal(q.raw, def) + "<small> this season</small></span>");
    words.push((a && b ? who + ': ' : '') + _sbVal(q.raw, def) + ' over ' + q.n + ' games');
    if(!mm.rate) return;
    var keep = Math.round(q.keep * 100);
    rows.push("<span>Line at " + _sbVal(q.v, def) + " — " + q.n.toLocaleString('en-US') + " game" + (q.n === 1 ? '' : 's')
      + " keep " + keep + "% of " + (q.n === 1 ? 'its' : 'their') + " own value</span>"
      + "<span class='tm'>career " + _sbVal(mm.career, def) + "</span>");
    words.push('the line shows ' + _sbVal(q.v, def), 'career ' + _sbVal(mm.career, def));
  };
  one(a, m, nameA);
  if(b) one(b, cm, nameB);
  return {html: rows.join(''), label: words.join('; ')};
}

function _sbKpis(m, def, view){
  var AX = window.SEASON_AXIS || {}, l = function(q){ return AX[q.id] || q.s; }, pts = m.pts, last = pts[pts.length - 1];
  var k = function(cap, val, sub){ return "<div><small>" + cap + "</small><b>" + val + "</b>" + (sub ? "<i>" + _sbEsc(sub) + "</i>" : '') + "</div>"; };
  if(!m.rate){
    var busy = pts.reduce(function(a, q){ return q.raw > a.raw ? q : a; }, pts[0]);
    return k('Total', _sbVal(m.career, def)) + k('Busiest season', _sbVal(busy.raw, def), l(busy)) + k('Latest', _sbVal(last.raw, def), l(last));
  }
  var best = pts.reduce(function(a, q){ return _sbBetter(q.v, a.v, def) ? q : a; }, pts[0]);
  if(view === 'career')
    return k('Career', _sbVal(m.career, def)) + k(def.lo ? 'Career low' : 'Career high', _sbVal(best.v, def), l(best))
      + k('Started at', _sbVal(pts[0].v, def), l(pts[0]));
  return k('Career', _sbVal(m.career, def)) + k('Best season', _sbVal(best.v, def), l(best)) + k('Latest', _sbVal(last.v, def), l(last));
}

function _sbLegend(m, cm, mode, nameB, view){
  var it = function(cls, t){ return "<span><i class='" + cls + "'></i>" + t + "</span>"; }, out = [];
  if(m.pts.length && view === 'career'){
    out.push(it('lg-dot ' + mode, m.rate ? 'the career through each season' : 'the total through each season'));
    if(m.rate && m.pts.some(function(q){ return q.cg < SB_THIN; })) out.push(it('lg-thin ' + mode, 'under ' + SB_THIN + ' games so far'));
  }
  else if(m.pts.length){
    if(m.rate) out.push(it('lg-dot ' + mode, 'a season (bigger = more games)'), it('lg-thin ' + mode, 'under ' + SB_THIN + ' games'), it('lg-car', 'career'));
    else out.push(it('lg-dot ' + mode, 'a season'));
  }
  if(cm) out.push(it('lg-b', _sbEsc(nameB)));
  return out.join('');
}

function drawSeason(ps){
  var cmpEl = document.getElementById('seasoncmp-' + ps), cv = cmpEl ? cmpEl.value : '';
  ensureSeasonal(ps, function(){
    if(cv && cv !== ps) ensureSeasonal(cv, function(){ _drawSeason(ps); });
    else _drawSeason(ps);
  });
}
function _drawSeason(ps){
  var d = window.SEASONAL && window.SEASONAL[ps], box = document.getElementById('scbox-' + ps);
  var hs = document.getElementById('seasonhero-' + ps), ss = document.getElementById('seasonstat-' + ps);
  if(!d || !box || !hs || !ss) return;
  var hero = hs.value, hd = d[hero], stat = ss.value, def = window.SEASON_DEF && window.SEASON_DEF[stat];
  if(!hd || !def) return;
  var mode = box.getAttribute('data-mode') || 'qm';
  if(!(hd[mode] || []).length && (hd[mode === 'qm' ? 'comp' : 'qm'] || []).length){ mode = mode === 'qm' ? 'comp' : 'qm'; box.setAttribute('data-mode', mode); }
  var view = box.getAttribute('data-view') === 'career' ? 'career' : 'season';
  var bs = box.querySelectorAll('[data-sbmode]');
  for(var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', bs[i].getAttribute('data-sbmode') === mode ? 'true' : 'false');
  var vs = box.querySelectorAll('[data-sbview]');
  for(var j = 0; j < vs.length; j++) vs[j].setAttribute('aria-pressed', vs[j].getAttribute('data-sbview') === view ? 'true' : 'false');
  var NM = window.SEASONAL_NAMES || {}, nameA = NM[ps] || 'This player';
  var cmpEl = document.getElementById('seasoncmp-' + ps), cv = cmpEl ? cmpEl.value : '';
  var od = (cv && cv !== ps && window.SEASONAL[cv]) ? window.SEASONAL[cv][hero] : null, nameB = NM[cv] || 'Compared';
  var m = _sbModel(hd, def, mode), cm = od ? _sbModel(od, def, mode) : null;
  if(cm && !cm.pts.length) cm = null;
  if(view === 'career'){ m = _sbCareer(m); if(cm) cm = _sbCareer(cm); }
  var fig = document.getElementById('sc-' + ps), title = document.getElementById('sctitle-' + ps);
  var empty = document.getElementById('scempty-' + ps), kpi = document.getElementById('sckpi-' + ps);
  var leg = document.getElementById('sclegend-' + ps), sub = document.getElementById('scsub-' + ps);
  var st = document.getElementById('scstat-' + ps), av = document.getElementById('scav-' + ps);
  if(window._duoTip) _duoTip(box, null, false);
  var ic = document.querySelector("#scicons-" + ps + " [data-h='" + hero.replace(/'/g, "\\'") + "']");
  if(av) av.innerHTML = ic ? ic.innerHTML : '';
  if(av) av.style.setProperty('--rc', hd._rc || 'transparent');
  if(st) st.textContent = stat;
  var cmpTxt = '';
  if(od && cm && m.pts.length) cmpTxt = ' · vs ' + nameB;
  else if(od && m.pts.length) cmpTxt = ' · ' + nameA + ' only — no ' + stat + ' data for ' + nameB + ' on this hero';
  else if(od && cm) cmpTxt = ' · ' + nameB + ' only — no ' + stat + ' data for ' + nameA + ' on this hero';
  if(sub) sub.textContent = hero + cmpTxt;
  var t = hero + ' — ' + stat + ' · ' + SB_MODE[mode] + (view === 'career' ? ', career through each season' : ', season by season') + cmpTxt;
  if(title) title.textContent = t;
  if(!m.pts.length && !cm){
    [fig, kpi, leg].forEach(function(e){ if(e) e.style.display = 'none'; });
    if(empty){ empty.style.display = ''; empty.textContent = 'No ' + stat + ' data for ' + hero + ' in ' + SB_MODE[mode]
      + ' yet — try the other mode, another statistic or another hero.'; }
    return;
  }
  [fig, kpi, leg].forEach(function(e){ if(e) e.style.display = ''; });
  if(empty) empty.style.display = 'none';
  if(kpi){ kpi.innerHTML = m.pts.length ? _sbKpis(m, def, view) : ''; kpi.style.display = m.pts.length ? '' : 'none'; }
  if(fig) fig.innerHTML = _sbFigure(Math.max(280, fig.clientWidth || box.clientWidth - 28), m, cm, def, mode, nameA, nameB, 'sbg-' + ps, view);
  if(leg) leg.innerHTML = _sbLegend(m, cm, mode, nameB, view);
  if(fig) fig.setAttribute('aria-label', t);
}
function seasonHeroChanged(ps){ ensureSeasonal(ps, function(){ _seasonHeroChanged(ps); }); }
function _seasonHeroChanged(ps){
  var d = window.SEASONAL && window.SEASONAL[ps];
  if(!d) return;
  var hs = document.getElementById('seasonhero-' + ps), sel = document.getElementById('seasonstat-' + ps);
  var grp = document.getElementById('hsgrp-' + ps), hd = hs && d[hs.value], was = sel ? sel.value : '';
  if(grp){
    var hl = (hd && hd._hs) || [];
    grp.innerHTML = hl.map(function(x){ var e = _sbEsc(x); return "<option value='" + e + "'>" + e + "</option>"; }).join('');
    grp.style.display = hl.length ? '' : 'none';
    if(sel){ sel.value = was; if(!sel.value) sel.value = 'KOs / 10min'; }
  }
  var box = document.getElementById('scbox-' + ps);
  if(box && hd && box.getAttribute('data-hero') !== hs.value){ box.setAttribute('data-hero', hs.value); box.setAttribute('data-mode', _sbBusier(hd)); }
  var cmp = document.getElementById('seasoncmp-' + ps);
  if(cmp && hs){
    var h = hs.value, NM = window.SEASONAL_NAMES || {}, IDX = window.SEASONAL_IDX || {}, cands = [];
    for(var k in IDX){ if(k !== ps && IDX[k] && IDX[k].indexOf(h) >= 0) cands.push(k); }
    cands.sort(function(a, b){ return (NM[a] || a).localeCompare(NM[b] || b); });
    var cwas = cmp.value;
    cmp.innerHTML = "<option value=''>— none —</option>" + cands.map(function(c){
      return "<option value='" + _sbEsc(c) + "'>" + _sbEsc(NM[c] || c) + "</option>"; }).join('');
    cmp.value = cands.indexOf(cwas) >= 0 ? cwas : '';
  }
  drawSeason(ps);
}
function resizeSeason(ps){ seasonHeroChanged(ps); }
document.addEventListener('click', function(e){
  var b = e.target && e.target.closest ? e.target.closest('[data-sbmode],[data-sbview]') : null;
  if(!b) return;
  var box = b.closest('.sb-card');
  if(!box) return;
  if(b.hasAttribute('data-sbview')) box.setAttribute('data-view', b.getAttribute('data-sbview'));
  else box.setAttribute('data-mode', b.getAttribute('data-sbmode'));
  drawSeason(box.id.slice(6));
});
var _sbResizeT = null;
window.addEventListener('resize', function(){
  clearTimeout(_sbResizeT);
  _sbResizeT = setTimeout(function(){
    var bs = document.querySelectorAll('.sb-card[id^="scbox-"]');
    for(var i = 0; i < bs.length; i++){
      var ps = bs[i].id.slice(6);
      if(bs[i].offsetParent !== null && window.SEASONAL && window.SEASONAL[ps]) drawSeason(ps);
    }
  }, 150);
});
var RK_THIN = 10;   // under this many comp games a season is hollow (pageplayer.RANK_THIN, set 2026-10-10)

function _rkFigure(W, P){
  var phone = W < 520, H = phone ? 230 : 262, SH = phone ? 38 : 42;
  var ML = phone ? 30 : 52, MR = phone ? 10 : 128, MT = 14, MB = 26;
  var ids = P.a.map(function(a){ return a[0]; }), lab = {}, by = {};
  P.a.forEach(function(a){ lab[a[0]] = a[1]; });
  P.p.forEach(function(q){ by[q[0]] = q; });
  var step = ids.length > 1 ? (W - ML - MR) / (ids.length - 1) : 0, X = {};
  ids.forEach(function(id, k){ X[id] = ML + k * step; });
  var vals = P.p.map(function(q){ return q[1]; }).concat(P.pj ? [P.pj.s] : []);
  var y0 = Math.floor((Math.min.apply(null, vals) - 60) / 100) * 100;
  var y1 = Math.ceil((Math.max.apply(null, vals) + 60) / 100) * 100;
  var Y = function(v){ return MT + (y1 - v) / (y1 - y0) * (H - MT - MB); };
  var g = [], ov = [];
  P.c.forEach(function(c, i){
    var mn = c[1], top = i + 1 < P.c.length ? P.c[i + 1][1] : mn + 300, a = Math.max(mn, y0), b = Math.min(top, y1);
    if(b <= a) return;
    g.push("<rect x='" + ML + "' y='" + _sbF(Y(b)) + "' width='" + _sbF(W - MR - ML) + "' height='" + _sbF(Y(a) - Y(b))
      + "' fill='" + c[2] + "' fill-opacity='.1'/>");
    if(c[4]) [100, 200].forEach(function(d){
      if(a < mn + d && mn + d < b) g.push("<line class='rk-div' x1='" + ML + "' x2='" + (W - MR) + "' y1='" + _sbF(Y(mn + d))
        + "' y2='" + _sbF(Y(mn + d)) + "'/>");
    });
    if(top <= y1) g.push("<line class='rk-sep' x1='" + ML + "' x2='" + (W - MR) + "' y1='" + _sbF(Y(top)) + "' y2='" + _sbF(Y(top))
      + "' stroke='" + c[2] + "'/>");
    if(!phone && y0 < mn) g.push("<text class='sb-tk' x='" + (ML - 8) + "' y='" + _sbF(Y(mn) + 4) + "' text-anchor='end'>"
      + mn.toLocaleString('en-US') + "</text>");
    if((b - a) >= (top - mn) * 0.45) ov.push("<span class='rk-tl" + (phone ? " e" : "") + "' style='left:"
      + (phone ? 4 : W - MR + 12) + "px;top:" + _sbF(Y((a + b) / 2)) + "px'><span class='rankimg ri-" + c[3] + "'></span>"
      + (phone ? '' : _sbEsc(c[0])) + "</span>");
  });
  if(P.pj) g.push("<line class='rk-proj' x1='" + ML + "' x2='" + (W - MR) + "' y1='" + _sbF(Y(P.pj.s)) + "' y2='" + _sbF(Y(P.pj.s)) + "'/>");
  var few = function(q){ return q[4] !== null && q[4] < RK_THIN; };
  var runs = [], cur = [];
  ids.forEach(function(id){
    if(by[id]) cur.push(id); else if(cur.length){ runs.push(cur); cur = []; }
  });
  if(cur.length) runs.push(cur);
  runs.forEach(function(run){
    if(run.length < 2) return;
    var p = run.map(function(id){ return [X[id], Y(by[id][1])]; }), t = p.length > 2 ? _sbTangents(p) : null;
    for(var k = 0; k < p.length - 1; k++){
      var d = 'M' + _sbF(p[k][0]) + ',' + _sbF(p[k][1]) + (t ? _sbSeg(p, t, k) : ' L' + _sbF(p[k + 1][0]) + ',' + _sbF(p[k + 1][1]));
      g.push("<path class='rk-ln" + (few(by[run[k]]) || few(by[run[k + 1]]) ? " thin" : "") + "' d='" + d + "'/>");
    }
  });
  var mx = Math.max.apply(null, P.p.map(function(q){ return q[4] || 0; }).concat([1]));
  P.p.forEach(function(q){
    var thin = few(q), r = thin ? (phone ? 3 : 3.6) : q[4] === null ? (phone ? 3 : 3.4)
      : (phone ? 2.6 : 3) + (phone ? 3.2 : 4.2) * Math.sqrt(q[4] / mx);
    g.push("<circle class='rk-dot" + (thin ? " thin" : "") + "' cx='" + _sbF(X[q[0]]) + "' cy='" + _sbF(Y(q[1])) + "' r='" + _sbF(r) + "'/>");
  });
  var gap = phone ? 26 : 30, shown = {}, newest = ids.slice().reverse();
  [true, false].forEach(function(whole){
    newest.forEach(function(id){
      var l = lab[id] || ('S' + id);
      if((l.indexOf('.') < 0) !== whole || shown[id] || (phone && !whole)) return;
      if(Object.keys(shown).some(function(k){ return Math.abs(X[k] - X[id]) < gap; })) return;
      shown[id] = 1;
    });
  });
  ids.forEach(function(id){
    if(shown[id]) g.push("<text class='sb-tk' x='" + _sbF(X[id]) + "' y='" + (H - 7) + "' text-anchor='middle'>" + _sbEsc(lab[id]) + "</text>");
  });
  var sb = H + SH - 3;
  g.push("<text class='sb-tk2' x='" + ML + "' y='" + (H + 11) + "'>ranked games per season</text>");
  ids.forEach(function(id){
    var q = by[id];
    if(!q || q[4] === null){ g.push("<rect class='sb-gs none' x='" + _sbF(X[id] - 3.5) + "' y='" + _sbF(sb - 1.5) + "' width='7' height='1.5' rx='1'/>"); return; }
    var h = Math.max(2, (SH - 19) * Math.sqrt(q[4] / mx));
    g.push("<rect class='rk-gs" + (few(q) ? " thin" : "") + "' x='" + _sbF(X[id] - 3.5) + "' y='" + _sbF(sb - h) + "' width='7' height='"
      + _sbF(h) + "' rx='2'/>");
  });
  var hits = [], hw = Math.max(16, Math.min(44, step || 44));
  P.p.forEach(function(q){
    var card = _rkCard(q, lab[q[0]] || ('S' + q[0]));
    hits.push("<span class='sb-hit duo-hit' tabindex='0' role='button' aria-label='" + _sbEsc(card.label) + "' style='left:"
      + _sbF(X[q[0]] - hw / 2) + "px;width:" + _sbF(hw) + "px;height:" + (H + SH) + "px'><span class='tip-at' style='top:"
      + _sbF(Y(q[1])) + "px'></span><span class='duo-tipc' hidden>" + card.html + "</span></span>");
  });
  return "<svg class='sb-svg rk-svg' width='" + W + "' height='" + (H + SH) + "' viewBox='0 0 " + W + " " + (H + SH)
    + "' aria-hidden='true'>" + g.join('') + "</svg><div class='rk-ov'>" + ov.join('') + "</div><div class='sb-hits'>"
    + hits.join('') + "</div>";
}

function _rkCard(q, l){
  var n = q[4], thin = n !== null && n < RK_THIN;
  var games = n === null ? 'number of games not known' : n.toLocaleString('en-US') + ' ranked game' + (n === 1 ? '' : 's');
  return {html: "<span class='th'><b>" + _sbEsc(l) + "</b><em>" + games + "</em></span>"
    + "<span class='rk-tv'><span class='rankimg ri-" + q[3] + "'></span><span><b>" + _sbEsc(q[2]) + "</b><small>"
    + q[1].toLocaleString('en-US') + " Rank Score · the season's peak</small></span></span>"
    + (thin ? "<span class='tm'>Too few games to climb far from where the season started</span>" : ''),
    label: l + ': ' + q[2] + ', ' + q[1] + ' Rank Score at its peak, ' + games + (thin ? ' (too few to climb far)' : '')};
}

function drawRankArc(ps){
  var fig = document.getElementById('rkfig-' + ps), P = window.RANKARC && window.RANKARC[ps];
  if(!fig || !P || !fig.offsetParent) return;
  var W = Math.round(fig.clientWidth);
  if(W < 200 || fig._rkW === W) return;
  fig._rkW = W;
  var box = fig.closest ? fig.closest('.duo-tipbox') : null;
  if(box && window._duoTip) _duoTip(box, null, false);
  fig.innerHTML = _rkFigure(W, P);
}
function drawRankArcs(){
  var fs = document.querySelectorAll("[id^='rkfig-']");
  for(var i = 0; i < fs.length; i++) drawRankArc(fs[i].id.slice(6));
}
document.addEventListener('DOMContentLoaded', drawRankArcs);
var _rkResizeT = null;
window.addEventListener('resize', function(){
  clearTimeout(_rkResizeT);
  _rkResizeT = setTimeout(drawRankArcs, 150);
});
function _kitBar(){var b=document.querySelector('.topbar'),h=b?Math.max(0,b.getBoundingClientRect().bottom):0;
  var sub=document.getElementById('hero-sub');if(sub&&getComputedStyle(sub).display!=='none')h=Math.max(h,sub.getBoundingClientRect().bottom);
  return h;}
function _kitTo(el){var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({top:Math.max(0,el.getBoundingClientRect().top+window.pageYOffset-_kitBar()-12),behavior:rm?'auto':'smooth'});}
function kitShow(h,k,day,stay){var r=document.getElementById(h+'-kit');if(!r)return;var i,j;
  if(k!=='all'||day)kitAll(h);      // what is asked for may stand among the patches that are not shown yet
  var fs=r.querySelectorAll('.kf');
  for(i=0;i<fs.length;i++){var on=fs[i].getAttribute('data-k')===k;fs[i].classList.toggle('on',on);fs[i].setAttribute('aria-pressed',on?'true':'false');}
  var rs=r.querySelectorAll('.kglance tbody tr');
  for(i=0;i<rs.length;i++){var sel=k!=='all'&&rs[i].getAttribute('data-k')===k;rs[i].classList.toggle('kon',sel);
    var rb=rs[i].querySelector('button.krh');if(rb)rb.setAttribute('aria-pressed',sel?'true':'false');}
  var ps=r.querySelectorAll('.kpatch');
  for(i=0;i<ps.length;i++){var ks=(ps[i].getAttribute('data-k')||'').split(' ');
    ps[i].hidden=k!=='all'&&ks.indexOf(k)<0;
    var gs=ps[i].querySelectorAll('.kgrp');
    for(j=0;j<gs.length;j++)gs[j].hidden=k!=='all'&&(gs[j].getAttribute('data-k')||'').split(' ').indexOf(k)<0;}
  if(stay)return;    /* a row's name: the reader stays in the grid, comparing rows */
  var t=day?r.querySelector(".kpatch[data-day='"+day+"']"):r.querySelector('.kfilt');
  if(!t)return;
  if(day||Math.abs(t.getBoundingClientRect().top-_kitBar()-12)>4)_kitTo(t);}
function kitGo(h,id){var r=document.getElementById(h+'-kit');if(!r)return;
  var c=r.querySelector(".kmove[data-move='"+id+"']");if(!c)return;_kitTo(c);
  c.classList.add('kflash');setTimeout(function(){c.classList.remove('kflash');},1800);}
function kitAll(h){var r=document.getElementById(h+'-kit'),o=r&&r.querySelector('.kpatches'),b=r&&r.querySelector('.hx-patches');
  if(o)o.classList.remove('cut');if(b)b.parentNode.removeChild(b);}
function tuLens(b){var h=b.getAttribute('data-h'),p=b.getAttribute('data-p'),i;
  var bs=document.querySelectorAll(".tu-lb[data-h='"+h+"']"),ps=document.querySelectorAll(".tu-period[data-h='"+h+"']");
  for(i=0;i<bs.length;i++)bs[i].setAttribute('aria-pressed',bs[i].getAttribute('data-p')===p?'true':'false');
  for(i=0;i<ps.length;i++)ps[i].hidden=ps[i].getAttribute('data-p')!==p;}
function tuEnh(b){var h=b.getAttribute('data-h'),e=b.getAttribute('data-e'),i;
  var bs=document.querySelectorAll(".tu-eb[data-h='"+h+"']"),vs=document.querySelectorAll(".tu-ev[data-h='"+h+"']");
  for(i=0;i<bs.length;i++)bs[i].setAttribute('aria-pressed',bs[i].getAttribute('data-e')===e?'true':'false');
  for(i=0;i<vs.length;i++)vs[i].hidden=vs[i].getAttribute('data-e')!==e;}
function kitForm(h,f){var r=document.getElementById(h+'-kit');if(!r)return;var i,s=String(f);
  var bs=r.querySelectorAll('.kfm'),fs=r.querySelectorAll('.kform');
  for(i=0;i<bs.length;i++)bs[i].setAttribute('aria-pressed',bs[i].getAttribute('data-f')===s?'true':'false');
  for(i=0;i<fs.length;i++)fs[i].hidden=fs[i].getAttribute('data-f')!==s;}
function kitCard(b,h,k){var c=b.closest('.kmove'),p=c&&c.querySelector('.kch');if(!p)return;
  if(!p.getAttribute('data-built')){var r=document.getElementById(h+'-kit'),ps=r.querySelectorAll('.kpatch');
    var ol=document.createElement('ol');
    for(var i=0;i<ps.length;i++){var gs=ps[i].querySelectorAll('.kgrp');
      for(var j=0;j<gs.length;j++){if((gs[j].getAttribute('data-k')||'').split(' ').indexOf(k)<0)continue;
        var li=document.createElement('li'),w=ps[i].querySelector('.kwhen'),u=gs[j].querySelector('ul');
        if(w)li.appendChild(w.cloneNode(true));
        var was=gs[j].getAttribute('data-was');
        if(was){var q=document.createElement('p');q.className='kchwas';q.textContent='As '+was;li.appendChild(q);}
        if(u)li.appendChild(u.cloneNode(true));ol.appendChild(li);}}
    var a=document.createElement('button');a.type='button';a.className='kchall';a.textContent='See it in the full history';
    a.onclick=function(){kitShow(h,k);};p.appendChild(ol);p.appendChild(a);p.setAttribute('data-built','1');}
  var open=p.hidden;p.hidden=!open;b.setAttribute('aria-expanded',open?'true':'false');}
function kitSync(){var gs=document.querySelectorAll('.kgsc');
  for(var i=0;i<gs.length;i++){var g=gs[i];if(g.getAttribute('data-x')||!g.offsetParent)continue;
    g.scrollLeft=g.scrollWidth;g.setAttribute('data-x','1');}}
function _kitClear(e){var c=e.target&&e.target.closest?e.target.closest('.kgsc td'):null;if(!c)return;
  var g=c.closest('.kgsc'),th=c.parentNode.querySelector('th');if(!th)return;
  var d=c.getBoundingClientRect().left-th.getBoundingClientRect().right;if(d<0)g.scrollLeft+=d;}
document.addEventListener('focusin',_kitClear);
function _kitEnd(){var gs=document.querySelectorAll(".kgsc[data-x='1']");
  for(var i=0;i<gs.length;i++){var g=gs[i];if(g.scrollWidth-g.clientWidth-g.scrollLeft<24)g.scrollLeft=g.scrollWidth;}}
(function(){function go(){kitSync();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(_kitEnd);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
function heroGo(slug){var t=document.getElementById('tab-'+slug);if(t)t.click();}
function _homeHash(){_hpush('#h'+(_heroMode==='comp'?'/comp':''));}
(function(){
  var b=null,box=null,due=false;
  function see(){
    due=false;var all=document.querySelectorAll('.hb .hw-find input'),i;box=null;
    for(i=0;i<all.length&&!box;i++)if(all[i].getClientRects().length)box=all[i];
    var on=!!box&&box.getBoundingClientRect().bottom<0;
    if(on&&!b){b=document.createElement('button');b.type='button';b.className='find-up';b.onclick=up;document.body.appendChild(b);}
    if(!b)return;b.classList.toggle('on',on);b.tabIndex=on?0:-1;
    if(on){var s=box.placeholder.replace('\u2026','');if(b._s!==s){b._s=s;b.setAttribute('aria-label',s);b.innerHTML="<svg class='ic' aria-hidden='true'><use href='#i-search'/></svg><span>"+s+'</span>';}}}
  function up(){if(!box)return;box.focus({preventScroll:true});box.select();window.scrollTo(0,0);}
  function ask(){if(!due){due=true;requestAnimationFrame(see);}}
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('hashchange',ask);})();
function _heroBar(on){
  var pk=document.getElementById('hero-pick'),mb=document.getElementById('home-modebar'),ho=document.getElementById('hero-home');
  var home=on&&!!ho&&!document.getElementById('heroes-mode').getAttribute('data-active');
  if(pk)pk.style.display=on&&!home?'':'none';if(mb)mb.style.display=home?'':'none';}
function _homeLens(){
  var ho=document.getElementById('hero-home'),mb=document.getElementById('home-modebar');if(!ho)return;
  heroFront(ho,_heroMode,_heroMode);if(mb)heroFront(mb,_heroMode,_heroMode);
  var f=document.getElementById('hw-find');if(f&&f.value)hwFind(f);}
function homeMode(m){_heroMode=m;_allCrowns(m);_homeLens();_homeHash();}
function heroHome(){
  var ho=document.getElementById('hero-home'),hm=document.getElementById('heroes-mode'),i;if(!ho||!hm)return;
  var ps=document.getElementsByClassName('hero-panel'),ts=document.getElementById('hero-tabs').getElementsByClassName('tab');
  for(i=0;i<ps.length;i++)ps[i].style.display='none';
  for(i=0;i<ts.length;i++){ts[i].classList.remove('active');ts[i].setAttribute('aria-selected','false');ts[i].tabIndex=i?-1:0;}
  hm.setAttribute('data-active','');ho.style.display='';_heroBar(true);_hwAgain();_homeLens();_homeHash();
  if(window._hsubSync)_hsubSync();window.scrollTo(0,0);}

function _hwKeep(q,only,one){try{if(q||only||one)sessionStorage.setItem('hw',JSON.stringify([q,only,one]));else sessionStorage.removeItem('hw');}catch(e){/* no storage here */}}
function _hwAgain(){
  if(_hwAgain.done)return;_hwAgain.done=1;
  var n=window.performance&&performance.getEntriesByType?performance.getEntriesByType('navigation')[0]:null,was=null;
  if(!n||n.type!=='back_forward'){_hwKeep('',false,'');return;}
  try{was=JSON.parse(sessionStorage.getItem('hw'));}catch(e){/* nor here */}
  if(!was)return;
  var ho=document.getElementById('hero-home'),f=document.getElementById('hw-find'),b=ho.querySelector(".hx-tile[onclick^='hwPatch']");
  f.value=was[0];if(was[1]&&b){ho.setAttribute('data-only','');b.setAttribute('aria-pressed','true');}
  if(was[2])_hwOne(was[2]);
  hwFind(f);}

function _hwKey(s){return s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]/gu,'');}
var _HWR={Vanguard:['vanguards','tanks'],Duelist:['duelists','dps','damage'],Strategist:['strategists','supports','healers']};
function _hwIsRole(role,q){return q.length>2&&(_HWR[role]||[]).some(function(w){return w.indexOf(q)===0;});}
function _hwOnce(s){return _hwKey(s).replace(/(.)\1+/gu,'$1');}
function _hwLike(name,q){q=_hwOnce(q);return q.length>2&&_hwOnce(name).indexOf(q)>=0;}
function _hwWord(text,q){q=_hwOnce(q);return q.length>1&&text.split(' ').some(function(w,i,ws){return _hwOnce(ws.slice(i).join('')).indexOf(q)===0;});}
function _hwMeans(q){
  var all=[],of={},s;if(!q)return {all:all,is:function(){return false;}};
  for(s in _HLH)if(_hwKey(_HLH[s][0]).indexOf(q)>=0)all.push(s);
  if(all.length)return {all:all,is:function(name){return _hwKey(name||'').indexOf(q)>=0;}};
  for(s in _HLH)if(_hwLike(_HLH[s][0],q)||(_HLN[s]&&_hwWord(_HLN[s],q))){all.push(s);of[_HLH[s][0]]=of[_HLH[s][0].split(' (')[0]]=1;}          // a card of Heroes says Deadpool, and has the role above it
  return {all:all,is:function(name){return !!of[name];}};}
function hwFind(box){
  var ho=document.getElementById('hero-home'),q=_hwKey(box.value),H=_hwMeans(q),cs=ho.getElementsByClassName('hw-c'),only=ho.hasAttribute('data-only'),one=ho.getAttribute('data-role')||'',i,n=0;
  if(q)ho.setAttribute('data-q','');else ho.removeAttribute('data-q');_hwKeep(q?box.value:'',only,one);
  for(i=0;i<cs.length;i++){var c=cs[i],w=c.querySelector(".hw-w[data-fm='"+_heroMode+"'] em"),role=c.closest('.hw-r').getAttribute('data-role'),
      on=(!q||H.is(c.getAttribute('data-n'))||(w&&_hwKey(w.textContent).indexOf(q)>=0)||_hwIsRole(role,q))&&(!only||c.hasAttribute('data-new'))&&(!one||role===one);
    c.hidden=!on;if(on)n++;}
  if(q&&one&&!n){_hwOne('');hwFind(box);return;}          // Hulk is no Strategist: who types a name wants to find it
  var rs=ho.getElementsByClassName('hw-r');
  for(i=0;i<rs.length;i++){var left=rs[i].querySelectorAll('.hw-c:not([hidden])').length;rs[i].hidden=!left;rs[i].querySelector('.hw-h small').textContent=left;}
  var who=document.getElementById('hw-who'),hits=[],name;
  if(q&&window.PSLUG)for(name in PSLUG)if(_hwKey(name).indexOf(q)>=0)hits.push(name);
  hits.sort(function(a,b){return (_hwKey(b).indexOf(q)===0)-(_hwKey(a).indexOf(q)===0)||a.toLowerCase().localeCompare(b.toLowerCase());});
  who.hidden=!hits.length;
  who.innerHTML=hits.length?'<span>'+(hits.length===1?'Player':'Players')+'</span>'+hits.slice(0,8).map(function(p){
    return "<a class='dlink' href='#p-"+PSLUG[p]+"'>"+_face(p)+_esch(p)+'</a>';}).join('')+(hits.length>8?'<span>and '+(hits.length-8)+' more</span>':''):'';
  document.getElementById('hw-none').hidden=n>0||hits.length>0;}
function hwEnter(e,box){
  if(e.key==='Escape'&&box.value){e.preventDefault();box.value='';hwFind(box);return;}
  if(e.key!=='Enter'||!_hwKey(box.value))return;e.preventDefault();
  var ho=document.getElementById('hero-home'),H=_hwMeans(_hwKey(box.value)),cs=[].slice.call(ho.querySelectorAll('.hw-c:not([hidden])')).filter(function(c){return H.is(c.getAttribute('data-n'));});
  var to=cs[0]||document.querySelector('#hw-who a')||ho.querySelector('.hw-c:not([hidden])');if(to)to.click();}
function _hwOne(role){
  var ho=document.getElementById('hero-home');if(role)ho.setAttribute('data-role',role);else ho.removeAttribute('data-role');
  rolePressed(ho.querySelector('.hw-cap .hp-roles'),role);}
function hwRole(role){_hwOne(document.getElementById('hero-home').getAttribute('data-role')===role?'':role);hwFind(document.getElementById('hw-find'));}
function hwPatch(b){
  var ho=document.getElementById('hero-home'),on=!ho.hasAttribute('data-only');if(on)ho.setAttribute('data-only','');else ho.removeAttribute('data-only');
  b.setAttribute('aria-pressed',on?'true':'false');hwFind(document.getElementById('hw-find'));
  if(on)document.getElementById('hw-said').scrollIntoView({block:'center',behavior:window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}

function pwFind(box){
  var ho=document.getElementById('players-home'),q=_hwKey(box.value),H=_hwMeans(q),bs=ho.querySelectorAll('.hw-find input'),cs=ho.getElementsByClassName('pw-card'),rs=ho.getElementsByClassName('hw-r'),i,n=0;
  for(i=0;i<bs.length;i++)if(bs[i]!==box)bs[i].value=box.value;
  if(q)ho.setAttribute('data-q','');else ho.removeAttribute('data-q');
  for(i=0;i<cs.length;i++)cs[i].hidden=!!q&&_hwKey(cs[i].getAttribute('data-n')).indexOf(q)<0&&!H.is(cs[i].getAttribute('data-h'));
  for(i=0;i<rs.length;i++){var left=rs[i].querySelectorAll('.pw-card:not([hidden])').length;rs[i].classList.toggle('none',!left);rs[i].querySelector('.hw-h small').textContent=left;
    if(!rs[i].hidden)n+=left;}
  var ps=document.getElementById('proster'),tr=ps.querySelectorAll('.prostertbl tbody tr');ps.classList.toggle('filtering',!!q);
  for(i=0;i<tr.length;i++)tr[i].style.display=q&&_hwKey(tr[i].cells[1].textContent).indexOf(q)<0&&!H.is(tr[i].getAttribute('data-mh'))?'none':'';
  document.getElementById('pw-none').hidden=n>0;ho.classList.toggle('none',!n);}
function pwEnter(e,box){
  if(e.key==='Escape'&&box.value){e.preventDefault();box.value='';pwFind(box);return;}
  if(e.key!=='Enter'||!_hwKey(box.value))return;e.preventDefault();
  var q=_hwKey(box.value),as=document.getElementById('pw-wall').hidden?'#proster .proster-view tbody tr':'#pw-wall .pw-card';      // the first of what is on screen, by name if one has it
  var cs=[].slice.call(document.querySelectorAll(as)).filter(function(c){return c.offsetParent;});
  var to=cs.filter(function(c){return _hwKey(c.getAttribute('data-n')||c.cells[1].textContent).indexOf(q)>=0;})[0]||cs[0];
  if(to)(to.cells?to.cells[1].querySelector('a'):to).click();}
function _pwKeep(){
  var ho=document.getElementById('players-home');if(!ho)return;
  try{var b=ho.querySelector('.hw-find input'),t=document.getElementById('proster-'+((document.getElementById('players-mode')||ho).getAttribute('data-pmode')||'qm')+'-tbl');
    sessionStorage.setItem('pw',JSON.stringify([b?b.value:'',!document.getElementById('pw-wall').hidden,!ho.querySelector('.tbl-clip'),t?t.getAttribute('data-col'):null,t?t.getAttribute('data-dir'):null]));
  }catch(e){/* no storage here */}}
window.addEventListener('pagehide',_pwKeep);
function pwAgain(){
  var ho=document.getElementById('players-home'),b=ho&&ho.querySelector('.hw-find input'),was=null,n;if(!ho)return;
  if(!pwAgain.done){pwAgain.done=1;n=window.performance&&performance.getEntriesByType?performance.getEntriesByType('navigation')[0]:null;
    if(n&&n.type==='back_forward')try{was=JSON.parse(sessionStorage.getItem('pw'));}catch(e){/* nor here */}
    if(was){if(b)b.value=was[0];if(was[1])pwAs('cards',document.querySelectorAll('.pw-as .vbtn')[1]);if(was[2])pwAll();if(was[3])_pwOrder(+was[3],was[4]);}}
  if(b&&b.value)pwFind(b);}
function pwAll(){
  document.querySelectorAll('#proster .tbl-clip').forEach(function(x){x.classList.remove('tbl-clip');var b=x.querySelector('.tbl-more');if(b)b.remove();});
  if(window.markTableOverflow)markTableOverflow();}
function _pwOrder(c,dir){
  ['qm','comp'].forEach(function(m){var id='proster-'+m+'-tbl',t=document.getElementById(id),i;if(!t)return;
    for(i=0;i<2&&!(t.getAttribute('data-col')===String(c)&&t.getAttribute('data-dir')===dir);i++)sortTable(id,c);});
  var s=document.querySelector('.pw-sort select');if(s&&s.querySelector("option[value='"+c+"']"))s.value=c;}
function pwSort(s){_pwOrder(+s.value,+s.value?'desc':'asc');}
function pwAs(what,btn){
  document.getElementById('pw-wall').hidden=what!=='cards';document.getElementById('pw-table').hidden=what!=='table';
  document.querySelectorAll('#players-home [data-as]').forEach(function(e){e.hidden=e.getAttribute('data-as')!==what;});
  setPressed(btn.parentNode.getElementsByClassName('vbtn'),btn);if(window.markTableOverflow)markTableOverflow();}
function _hlSay(s){try{return decodeURIComponent(s);}catch(e){return '';}}
function _hlBox(){return document.getElementById('hof-filter');}
function _hlName(q){q=(q||'').trim().toLowerCase();if(!q)return '';var s;for(s in _HLH)if(_HLH[s][0].toLowerCase()===q)return _HLH[s][0];return _hofWho(q);}
function _hlHero(n){for(var s in _HLH)if(_HLH[s][0]===n)return s;return '';}
function _hlAddr(){
  var d=_hofD(),s=d.getAttribute('data-section'),m=d.getAttribute('data-hmode'),open=d.getAttribute('data-view')==='board',w=_hlName(_hlBox().value),as=w?encodeURIComponent(w):'';
  if(!open&&s==='fame'&&m==='qm')return '#f'+(as?'/'+as:'');
  return '#fb/'+s+'-'+m+(open?'/'+d.getAttribute(s==='signature'?'data-hero':'data-'+s):'')+(as?'/@'+as:'');}
var _hlY=0;
function hofGo(o,quiet){
  var d=_hofD(),was=d.getAttribute('data-view'),side=d.getAttribute('data-section'),y=window.scrollY,s,h;
  if(o.s)d.setAttribute('data-section',o.s);if(o.m)d.setAttribute('data-hmode',o.m);s=d.getAttribute('data-section');
  if(o.who!==undefined)_hlBox().value=o.who;
  h=s==='signature'&&(o.v||was)==='front'?_hlHero(_hlName(_hlBox().value)):'';
  if(h&&document.querySelector("#hof-sigpanel [data-hs='"+h+"']")){o={s:o.s,k:h,v:'board'};_hlBox().value='';}
  if(o.k)d.setAttribute(s==='signature'?'data-hero':'data-'+s,o.k);
  if(o.v)d.setAttribute('data-view',o.v);
  if(was==='front'&&o.v==='board')_hlY=y;
  if(!quiet)_hpush(_hlAddr());
  hofShow();if(quiet||_navRestoring)return;
  if(o.v==='front'&&was==='board'&&(!o.s||o.s===side))window.scrollTo(0,_hlY);
  else if(o.v||o.s)window.scrollTo(0,0);}
function _hlIs(where,k){return /^[a-z0-9_]+$/.test(k||'')&&!!(document.getElementById('hof-'+where+'-'+k)||document.getElementById('tpl-hof-'+where+'-'+k)||(/^signature/.test(where)&&document.querySelector("#hof-sigpanel [data-hs='"+k+"']")));}
function hofRoute(h){
  var o={s:'fame',m:'qm',v:'front',who:''},p=h.split('/'),x,i;
  if(p[0]==='#fb'){
    x=/^(fame|shame|signature)-(qm|comp)$/.exec(p[1]||'');if(x){o.s=x[1];o.m=x[2];}
    for(i=2;i<p.length;i++){if(/^(@|%40)/.test(p[i]))o.who=_hlSay(p[i].replace(/^(@|%40)/,''));else if(_hlIs(p[1],p[i])){o.k=p[i];o.v='board';}}}
  else if(h.length>3)o.who=_hlSay(h.slice(3));
  hofGo(o);}
function hofOpen(b){var x=/^(fame|shame|signature)-(qm|comp)-(.+)-[tpr]$/.exec(b);if(x)hofGo({s:x[1],m:x[2],k:x[1]==='signature'?x[3].split('-')[0]:x[3],v:'board'});}
function hofBack(e){if(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return true;e.preventDefault();}hofGo({v:'front'});return false;}
function hofWho(n){hofGo({who:n,v:'front'});}
function hofMedals(){var d=_hofD(),t=document.getElementById('hl-medals-'+d.getAttribute('data-section')+'-'+d.getAttribute('data-hmode'));
  if(t)barJump(t);}
function hlAll(b){b.closest('.hl-tbl').classList.add('all');b.remove();}
document.addEventListener('click',function(e){
  var t=e.target;if(!t||!t.closest||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var c=t.closest('#hall-mode a[data-b]'),w=c?null:t.closest('#hall-mode a.hl-who');
  if(c){e.preventDefault();hofOpen(c.getAttribute('data-b'));}
  else if(w){e.preventDefault();hofWho(_hlSay(w.getAttribute('href').slice(3)));}});

function hlFind(box){
  var f=box.closest('.hl-front'),q=_hwKey(box.value),one=f.getAttribute('data-role')||'',hits=f.querySelector('.hl-hits'),cs=f.getElementsByClassName('hl-f'),rs=f.getElementsByClassName('hw-r'),P=[],H=[],i,n,left=0;
  var M=_hwMeans(q);if(q){for(n in _hofWhoAll())if(_hwKey(n).indexOf(q)>=0)P.push(n);H=M.all;}
  function first(a,b){return (_hwKey(b).indexOf(q)===0)-(_hwKey(a).indexOf(q)===0)||a.toLowerCase().localeCompare(b.toLowerCase());}
  P.sort(first);H.sort(function(a,b){return first(_HLH[a][0],_HLH[b][0]);});
  hits.hidden=!P.length&&!H.length;
  hits.innerHTML=(H.length?'<span>'+(H.length>1?'Heroes':'Hero')+'</span>'+H.slice(0,6).map(function(x){return "<a class='hl-who' href='#f/"+encodeURIComponent(_HLH[x][0])+"'><i class='hi hi-"+_HLH[x][7]+" hx-f'></i>"+_hofEsc(_HLH[x][0])+'</a>';}).join(''):'')
    +(P.length?'<span>'+(P.length>1?'Players':'Player')+'</span>'+P.slice(0,8).map(function(x){return "<a class='hl-who' href='#f/"+encodeURIComponent(x)+"'>"+_hlFace(x)+_hofEsc(x)+'</a>';}).join('')+(P.length>8?'<span>and '+(P.length-8)+' more</span>':''):'');
  if(q&&cs.length)f.setAttribute('data-q','');else f.removeAttribute('data-q');
  for(i=0;i<cs.length;i++){var role=cs[i].closest('.hw-r').getAttribute('data-role');
    cs[i].hidden=(!!one&&role!==one)||(!!q&&!M.is(cs[i].getAttribute('data-n'))&&_hwKey(cs[i].getAttribute('data-w')).indexOf(q)<0&&!_hwIsRole(role,q));}
  for(i=0;i<rs.length;i++){n=rs[i].querySelectorAll('.hl-f:not([hidden])').length;rs[i].hidden=!n;rs[i].querySelector('.hw-h small').textContent=n;left+=n;}
  if(q&&one&&!left){_hlOne(f,'');hlFind(box);return;}          // as on Heroes: who types a name of another role wants to find it
  f.querySelector('.hw-none').hidden=!q||left>0||P.length>0||H.length>0;}
function _hlOne(f,role){if(role)f.setAttribute('data-role',role);else f.removeAttribute('data-role');rolePressed(f.querySelector('.hl-roles'),role);}
function hlRole(b,role){var f=b.closest('.hl-front');_hlOne(f,f.getAttribute('data-role')===role?'':role);hlFind(f.querySelector('.hw-find input'));}
function hlEnter(e,box){
  if(e.key==='Escape'&&box.value){e.preventDefault();box.value='';hlFind(box);return;}
  if(e.key!=='Enter')return;e.preventDefault();var a=box.closest('.hl-front').querySelector('.hl-hits a.hl-who');if(a)a.click();}

var _hlOwn={},_hlWait='';
function _hlLoad(s,d){_hlOwn[s]=d;}
function _hlGet(n){
  var q=n.toLowerCase(),e=document.getElementById('hl-own'),s;
  if(e){if(!_hlOwn.all)_hlOwn.all=JSON.parse(e.textContent);return _hlOwn.all[q]||null;}
  s=_hofSBShard(q);if(_hlOwn[s])return _hlOwn[s][q]||null;
  if(_hlWait!==s){_hlWait=s;loadAsset('hof/w/'+s+'.js',function(){_hlWait='';if(!_hlOwn[s])_hlOwn[s]={};hofShow();});}
  return undefined;}
function _hlNum(n){return (+n).toLocaleString('en-US');}
function _hlTh(n){var t=n%100;return _hlNum(n)+(t>10&&t<14?'th':['th','st','nd','rd'][n%10]||'th');}
function _hlFace(n){var f=_hofStats().f[n];return f&&!(window.PFACE&&PFACE[n])?"<i class='"+f+" hx-f' aria-hidden='true'></i>":_face(n);}
function _hlEm(s){var t=0,i;for(i=0;i<s.length;i++)t+=_HLW[s[i]]||.65;return (Math.round(t*10)/10)||1;}
function _hlFit(s){var w=s.split(' ').filter(Boolean).map(_hlEm);return '--em:'+Math.max.apply(null,w)+(w.length>1?';--all:'+_hlEm(s):'');}
function _hlArt(slug,cls){var h=_HLH[slug];return h&&_HOFART[slug]?"<div class='"+cls+' '+_HOFART[slug]+"' style='--fx:"+h[3]+';--fy:'+h[4]+';--tf:'+h[5]+"px'></div>":'';}
function _hlPanel(slug){var a=_hlArt(slug,'hb-art p0');return a&&"<div class='hb-3 one'><div class='hb-cut c0' style='--pc:"+_HLH[slug][2]+"'>"+a+'</div></div>';}
function _hlCard(b,x,hero,side,mode){
  var h=_HLH[x[2]]||['','','150,160,190'],at=side+'-'+mode+'-'+b[0],top=x[1]&&x[1]<4;
  return "<a class='hl-c"+(x[1]===1?' top':'')+"' href='#fb/"+side+'-'+mode+'/'+b[0].slice(0,-2)+'/@'+encodeURIComponent(_hlName(_hlBox().value))+"' data-b='"+at+"' style='--hc:"+h[2]+"'>"+(hero&&_HOFMART[x[5]]?"<i class='hl-map "+_HOFMART[x[5]]+"'></i>":"<i class='hw-a "+h[6]+"'"+(h[9]?" style='--cx:"+h[8]+";--cy:"+h[9]+"'":'')+'></i>')
    +"<span class='hl-k'>"+b[1]+(b[2]?'<small>'+b[2]+'</small>':'')+"</span><span class='hl-b'><span class='hl-v'>"+x[0]+"</span><span class='hl-w'>"
    +(hero?_hlFace(x[3])+"<em style='--em:"+_hlEm(x[3])+"'>"+_hofEsc(x[3])+'</em>':"<em style='--em:"+_hlEm(h[0])+"'>"+_hofEsc(h[0])+'</em>')+"</span><span class='hl-s'>"+(hero&&x[5]?'<span>'+_hofEsc(x[5])+"</span><span class='d'>"+x[4]+'</span>':x[4])+'</span></span>'
    +"<span class='hl-n'><span class='hl-at'><b>"+_hlTh(x[6])+'</b> of '+x[7]+'<i> '+(hero?'heroes':'players')+"</i></span><span class='hl-at"+(top?' g'+x[1]:'')+"'>"
    +(x[1]===1?'Group record':x[1]?'<b>#'+_hlNum(x[1])+'</b><i> of all games</i><u> overall</u>':'')+'</span></span></a>';}
function hlWhose(){
  var d=_hofD(),el=document.getElementById('hl-mine'),n=_hlName(_hlBox().value),side=d.getAttribute('data-section'),mode=d.getAttribute('data-hmode'),X=n?_hlGet(n):null,hero,main,out,mine,best,k,bad=side==='shame';
  if(X===undefined){d.classList.add('hl-soon');return;}d.classList.remove('hl-soon');
  d.classList.toggle('hl-whose',!!X);if(!X){el.innerHTML='';return;}
  hero=X[1]==='h';el.setAttribute('data-s',side);el.setAttribute('data-k',X[1]);
  main=hero?_hlHero(X[0]):'';
  if(!hero){var ic=_hofStats().f[X[0]]||'',m=/hi-(\S+)/.exec(ic);if(m)for(k in _HLH)if(_HLH[k][7]===m[1]){main=k;break;}}
  mine=side==='signature'?(X[2]['feats-'+mode]||[]):(X[2][side+'-'+mode]||{});best=[];
  if(side==='signature')best=mine.map(function(f){return [f[4],f[3],f[1],(_HLH[f[0]]?_HLH[f[0]][0]:'')+(f[2]==='per 10 minutes'?', per 10 min':''),f[0]];});
  else _HLO[side].forEach(function(b){var x=mine[b[0]];if(x&&x[1])best.push([x[1],x[0].split('<')[0],b[1]+(b[2]==='per 10 minutes'?' per 10 min':''),hero?x[3]:_HLH[x[2]]?_HLH[x[2]][0]:'',x[2]]);});
  best.sort(function(a,b){return a[0]-b[0];});
  var t=(_hofStats().s[side+'-'+mode]||{})[X[0]]||[0,0,0,0],nums=hero?[]:[[t[0],t[0]===1?'record':'records'],[t[1],bad?'2nd worst':'silver'],[t[2],bad?'3rd worst':'bronze'],[t[3],(bad?'worst ten':'top ten')+(t[3]===1?'':'s')]];
  if(hero){var who={},c=0;best.forEach(function(b){who[b[3]]=1;c+=b[0]<=10;});nums=[[best.filter(function(b){return b[0]===1;}).length,'group records'],[c,bad?'in a worst ten':'in a top ten'],[Object.keys(who).length,Object.keys(who).length===1?'holder':'holders']];}
  var c0=_HLH[main]||['','','150,160,190'],pod='',page=hero?'#h-'+main:window.PSLUG&&PSLUG[X[0]]?'#p-'+PSLUG[X[0]]:'';
  best.slice(0,3).forEach(function(b,j){
    pod+=j?"<div class='hb-pn'><span class='hb-m g"+b[0]+"'>"+_hlNum(b[0])+"</span>"+(hero?_hlFace(b[3]):"<i class='hi hi-"+(_HLH[b[4]]||[])[7]+" hx-f'></i>")+"<span class='n'>"+_hofEsc(b[2])+"<small>"+_hofEsc(b[3])+"</small></span><span class='v'>"+b[1]+'</span></div>'
      :"<div class='hb-p1'><span class='hb-f1'>"+(hero?_hlFace(b[3]):"<i class='hi hi-"+(_HLH[b[4]]||[])[7]+" hx-f'></i>")+"</span><div class='hb-w'><b class='n' style='"+_hlFit(b[2])+"'>"+_hofEsc(b[2])+"</b><span class='s'>"+_hofEsc(b[3])+' · '+b[1]+"</span></div><div class='v'>#"+_hlNum(b[0])+'<small>of all games</small></div></div>';});
  k=best[2]?best[2][0]:0;out="<section class='hb hw-top hl-top hl-one' style='--hc:"+c0[2]+';--pl:'+(k<100?24:k<1000?31:k<1e4?41:48)+"px'>"+_hlPanel(main)+"<div class='hb-id'><p class='hb-kick'><a class='hl-back' href='#f' onclick=\"hofGo({who:'',v:'front'});return false\"><span aria-hidden='true'>‹</span> Everybody</a>"
    +(page?"<a class='hl-back dlink' href='"+page+"'>"+(hero?'Hero page':'Profile')+" <span aria-hidden='true'>›</span></a>":'')+'</p>'
    +"<h2 class='hero-title'>"+_hofEsc(X[0])+"</h2><p class='hw-lead'>"+(side==='signature'?'Their best game in every feat they are up here with.':(bad?hero?'The worst game on '+_hofEsc(X[0]):'Their worst game':hero?'The best game on '+_hofEsc(X[0]):'Their best game')+' in every stat, and where it stands.')+'</p>'
    +"<div class='hb-nums'>"+nums.map(function(x){return "<div class='kpi'><span class='v'>"+x[0]+"</span><span class='l'>"+x[1]+'</span></div>';}).join('')+"</div><div class='hw-find'><svg class='ic' aria-hidden='true'><use href='#i-search'/></svg><input type='search' autocomplete='off' placeholder='Find somebody else…' aria-label='Find another player or hero' oninput='hlFind(this)' onkeydown='hlEnter(event,this)'></div></div>"
    +(pod?"<div class='hb-pod'><p class='hb-ph'><span>"+(bad?'Lowest points':'Best places')+'</span><span>'+_HOFML[mode]+'</span></p>'+pod+'</div>':'')+"</section><div class='hw-who hl-hits' aria-live='polite' hidden></div>";
  if(side==='signature')out+=mine.length?"<h2 class='sec-title hx-t'>Their feats</h2><div class='hx-cap'><p class='hx-p'>Every hero with a game of theirs among the 25 best of a feat, the highest place first.</p></div><div class='hw-g'>"+mine.map(function(f){var h=_HLH[f[0]];
      return "<a class='hw-c hl-f' href='#fb/signature-"+mode+'/'+f[0]+'/@'+encodeURIComponent(X[0])+"' data-b='signature-"+mode+'-'+f[0]+"-x-t' style='--hc:"+h[2]+"' data-n='' data-w=''><i class='hw-a "+h[6]+"'></i><span class='hw-n'>"+_hofEsc(h[0])+"</span><span class='hl-t'><b>"+f[3]+"</b> "+_hofEsc(f[1])+(f[2]==='per 10 minutes'?' per 10 min':'')+"</span><span class='hw-b hl-at"+(f[4]<4?' g'+f[4]:'')+"'>#"+f[4]+'</span></a>';}).join('')+'</div>'
    :"<p class='hw-none'>No game of theirs among the 25 best of a feat in "+_HOFML[mode]+'.</p>';
  else{var all=_HLO[side].filter(function(b){return mine[b[0]];});
    out+=all.length?"<h2 class='sec-title hx-t'>"+(hero?'All records on '+_hofEsc(X[0]):bad?'Their worst':'Their best')+"</h2><div class='hx-cap'><p class='hx-p'>A card opens the ten "+(bad?'worst':'best')+' of '+(hero?'these games':'their games')+' in that stat.</p></div>'
      +"<div class='hl-wall'><div class='hl-g "+side+"'>"+all.map(function(b){return _hlCard(b,mine[b[0]],hero,side,mode);}).join('')+'</div></div>'
    :"<p class='hw-none'>No game of theirs in "+_HOFML[mode]+' yet.</p>';}
  el.innerHTML=out+"<p class='hw-none' hidden>No hero and no player by that name.</p>";}
function _crD(){return document.getElementById('leaderboard-mode');}
function _crAt(k){var d=_crD();return d&&d.getAttribute('data-'+k)||'';}
function _crSet(k,v){if(v)_crD().setAttribute('data-'+k,v);else _crD().removeAttribute('data-'+k);}
function _crMode(){return _crAt('lmode')||'qm';}
function _crAll(){var e=document.getElementById('cr-data');if(!_crAll.d&&e)_crAll.d=JSON.parse(e.textContent);return _crAll.d||{p:[]};}
function _crName(q){var ps=_crAll().p,i;q=(q||'').trim().toLowerCase();for(i=0;i<ps.length;i++)if(ps[i].toLowerCase()===q)return ps[i];return '';}
function crAddr(){var m=_crMode(),w=_crAt('who');return '#l'+(w?'/'+m+'/'+encodeURIComponent(w):m==='comp'?'/comp':'');}
var _crY=0;
function crGo(who,mode){
  var was=_crAt('who'),y=window.scrollY;
  if(mode)_crSet('lmode',mode);
  if(who!==undefined){if(!was&&who)_crY=y;_crSet('who',who);}
  if(_crD().style.display!=='none')_hpush(crAddr());
  crShow();if(_navRestoring||who===undefined)return;
  window.scrollTo(0,who?0:_crY);}
function crRoute(h){
  var p=h.slice(3).split('/'),m=p[0]==='comp'?'comp':'qm',w='',b;
  if(p.length>1){try{w=decodeURIComponent(p.slice(1).join('/'));}catch(e){w='';}}
  b=document.querySelector("#lead-modebar [data-m='"+m+"']");if(b)setPressed(b.parentNode.getElementsByClassName('vbtn'),b);
  crGo(_crName(w),m);}
function showLeaderMode(m,btn){setPressed(btn.parentNode.getElementsByClassName('vbtn'),btn);crGo(undefined,m);}
function crShow(){
  var ho=document.getElementById('cr-home'),mine=document.getElementById('cr-mine'),who=_crAt('who'),m=_crMode();if(!ho)return;
  heroFront(ho,m,m);ho.hidden=!!who;mine.hidden=!who;
  if(who)_crMine(who,m);else{mine.innerHTML='';_crSift();}
  if(window.markTableOverflow)markTableOverflow();if(window.swipeBars)swipeBars();}
function crTo(id){var e=document.getElementById(id)||document.getElementById(id+'-'+_crMode());if(e)barJump(e);}
document.addEventListener('click',function(e){
  var t=e.target;if(!t||!t.closest||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=t.closest("#leaderboard-mode a[href^='#l']");if(!a)return;e.preventDefault();
  var p=a.getAttribute('href').split('/'),who=p.length>2?decodeURIComponent(p.slice(2).join('/')):'';
  if(who)crGo(who);else crEverybody();});
function crEverybody(){_crBox().value='';crFind(_crBox());crGo('');}

function _crBox(){var bs=document.querySelectorAll('#cr-home .hw-find input'),i;for(i=0;i<bs.length;i++)if(bs[i].offsetParent)return bs[i];return bs[0];}
function _crSift(){
  var ho=document.getElementById('cr-home'),q=_hwKey(_crBox().value),H=_hwMeans(q),one=_crAt('role'),only=_crAt('only'),m=_crMode(),cs=ho.querySelectorAll('.cr-c,.cr-f'),rs=ho.querySelectorAll('.cr-tbl tbody tr'),n=0,i,on;
  function hit(name,role,a,b){return (!q||H.is(name)||_hwKey(a).indexOf(q)>=0||_hwKey(b).indexOf(q)>=0||_hwIsRole(role,q))&&(!one||role===one);}
  for(i=0;i<cs.length;i++){var c=cs[i];on=hit(c.getAttribute('data-n'),c.getAttribute('data-role'),c.getAttribute('data-1')||'',c.getAttribute('data-2')||'')&&(!only||c.hasAttribute('data-new'));
    c.hidden=!on;if(on&&c.closest('[data-fm]').getAttribute('data-fm')===m)n++;}
  for(i=0;i<rs.length;i++){var r=rs[i];on=hit(r.getAttribute('data-n'),r.getAttribute('data-role'),r.getAttribute('data-1'),r.getAttribute('data-2'))&&(!only||r.hasAttribute('data-new'));r.style.display=on?'':'none';}
  ho.classList.toggle('filtering',!!(q||one||only));ho.classList.toggle('only',!!only);if(q)ho.setAttribute('data-q','');else ho.removeAttribute('data-q');
  ho.querySelectorAll('.cr-free').forEach(function(f){f.classList.toggle('none',!f.querySelector('.cr-f:not([hidden])'));});
  return n;}
function crFind(box){
  var bs=document.querySelectorAll('#cr-home .hw-find input'),i,q=_hwKey(box.value),P=[],hits=document.getElementById('cr-hits'),n,x;
  for(i=0;i<bs.length;i++)if(bs[i]!==box)bs[i].value=box.value;
  if(q&&_crAt('role')&&!_crSift())_crRole('');
  if(q)_crOnly('');
  n=_crSift();
  if(q){P=_crAll().p.filter(function(p){return _hwKey(p).indexOf(q)>=0;});if(window.PSLUG)for(x in PSLUG)if(P.indexOf(x)<0&&_hwKey(x).indexOf(q)>=0)P.push(x);}
  P.sort(function(a,b){return (_hwKey(b).indexOf(q)===0)-(_hwKey(a).indexOf(q)===0)||a.toLowerCase().localeCompare(b.toLowerCase());});
  hits.hidden=!P.length;
  hits.innerHTML=P.length?'<span>'+(P.length>1?'Players':'Player')+'</span>'+P.slice(0,8).map(function(p){
    var a=_crName(p);return "<a class='dlink' href='"+(a?'#l/'+_crMode()+'/'+encodeURIComponent(p):'#p-'+PSLUG[p])+"'>"+_face(p)+_esch(p)+'</a>';}).join('')+(P.length>8?'<span>and '+(P.length-8)+' more</span>':''):'';
  document.getElementById('cr-none').hidden=!q||n>0||P.length>0;}
function crEnter(e,box){
  if(e.key==='Escape'&&box.value){e.preventDefault();box.value='';crFind(box);return;}
  if(e.key!=='Enter'||!_hwKey(box.value))return;e.preventDefault();
  var a=document.querySelector('#cr-hits a')||[].slice.call(document.querySelectorAll('#cr-home .cr-c:not([hidden]),#cr-home .cr-f:not([hidden])')).filter(function(c){return c.offsetParent;})[0];if(a)a.click();}
function _crRole(role){_crSet('role',role);rolePressed(document.querySelector('#cr-home .cr-roles'),role);}
function crRole(role){_crRole(_crAt('role')===role?'':role);_crSift();}
function _crOnly(on){_crSet('only',on);document.querySelectorAll("#cr-home .hx-tiles [onclick^='crNew']").forEach(function(t){t.setAttribute('aria-pressed',on?'true':'false');});}
function crNew(){_crOnly(_crAt('only')?'':'1');_crSift();if(_crAt('only')){crAs('cards');crTo('cr-races');}}
var _CRS={close:function(c){return +c.getAttribute('data-close');},lead:function(c){var x=+c.getAttribute('data-close');return x===99?1e3:-x;},held:function(c){return -c.getAttribute('data-held');},
  rank:function(c){return -c.getAttribute('data-rank');},name:function(){return 0;}};
function crSort(how,go){
  var f=_CRS[how]||_CRS.close,sel=document.querySelector('.cr-sort select');_crSet('sort',how==='close'?'':how);if(sel)sel.value=how;
  document.querySelectorAll('#cr-wall .cr-g').forEach(function(g){
    [].slice.call(g.children).sort(function(a,b){return f(a)-f(b)||a.getAttribute('data-n').toLowerCase().localeCompare(b.getAttribute('data-n').toLowerCase());}).forEach(function(c){g.appendChild(c);});});
  if(go){crAs('cards');crTo('cr-races');}}
function crAll(b){
  if(_crAt('only')){_crOnly('');_crSift();}
  var both=b.closest('#cr-wall,#cr-holders')||b.parentNode;
  both.querySelectorAll('.cut').forEach(function(g){g.classList.remove('cut');});both.querySelectorAll('.cr-all').forEach(function(x){x.remove();});}
function crHero(slug){_heroMode=_crMode();heroGo(slug);}
function crAs(what,btn){
  _crSet('as',what==='table'?'table':'');document.getElementById('cr-wall').hidden=what==='table';document.getElementById('cr-table').hidden=what!=='table';
  document.querySelectorAll("#cr-home [data-as]").forEach(function(e){e.hidden=e.getAttribute('data-as')!==what;});
  btn=btn||document.querySelectorAll('.cr-as .vbtn')[what==='table'?1:0];setPressed(btn.parentNode.getElementsByClassName('vbtn'),btn);if(window.markTableOverflow)markTableOverflow();}

function _crMine(who,m){
  var A=_crAll(),me=A.p.indexOf(who),R=A[m]||{},own=[],to=[],have={},place=1,s,k,b,out,pod='',hero='',nums,far,box=document.getElementById('cr-mine');
  for(s in R){b=R[s];have[b[0][0]]=(have[b[0][0]]||0)+1;for(k=0;k<b.length;k++)if(b[k][0]===me){(k?to:own).push({s:s,k:k,b:b,by:Math.round((b[0][1]-(k?b[k][1]:b[1]?b[1][1]:0))*10)/10});break;}}
  for(k in have)if(have[k]>own.length)place++;
  function card(x){return document.querySelector("#cr-wall [data-fm='"+m+"'] .cr-c[data-slug='"+x.s+"']");}
  function close(x){return +card(x).getAttribute('data-close');}
  function by(a,b){return (a.k?a.by:close(a))-(b.k?b.by:close(b))||_HLH[a.s][0].localeCompare(_HLH[b.s][0]);}
  own.sort(by);to.sort(by);
  for(s in _HLH)if(window.PFACE&&_HLH[s][7]===PFACE[who]){hero=s;break;}
  var open=[].slice.call(document.querySelectorAll("#cr-home .cr-free[data-fm='"+m+"'] .cr-f")).filter(function(c){return c.getAttribute('data-1')===who||c.getAttribute('data-2')===who;}),
    alone=open.filter(function(c){return c.getAttribute('data-1')===who&&+c.getAttribute('data-in');}).length;
  var c0=_HLH[hero]||['','','150,160,190'],next=to.filter(function(x){return x.k===1;}).length,page=window.PSLUG&&PSLUG[who]?'#p-'+PSLUG[who]:'',lens=m==='comp'?'/comp':'',all=own.length+to.length+alone;
  nums=all?[[own.length,own.length===1?'crown':'crowns']]:[];
  if(own.length)nums.push([_hlTh(place),'of '+Object.keys(have).length+' holders','of']);
  if(next)nums.push([next,'next in line']);
  if(all)nums.push([all,all===1?'hero ranked':'heroes ranked']);
  far=to.length?to:own;
  far.slice(0,3).forEach(function(x,j){
    var h=_HLH[x.s],tied=close(x)===-1&&x.k<2,said=x.k?(tied?'tied with ':'behind ')+A.p[x.b[0][0]]:x.b[1]?(tied?'tied with ':'ahead of ')+A.p[x.b[1][0]]:'nobody else is ranked',
      v=x.b.length<2?'':tied?'Tied':(x.k?'−':'+')+x.by.toFixed(1),icon="<i class='hi hi-"+h[7]+" hx-f'></i>";
    if(x.k)said=_hlTh(x.k+1)+', '+said;
    pod+=j?"<div class='hb-pn'>"+icon+"<span class='n'>"+_hofEsc(h[0])+'<small>'+_hofEsc(said)+"</small></span><span class='v'>"+v+'</span></div>'
      :"<div class='hb-p1'><span class='hb-f1'>"+icon+"</span><div class='hb-w'><b class='n' style='"+_hlFit(h[0])+"'>"+_hofEsc(h[0])+"</b><span class='s'>"+_hofEsc(said)+"</span></div><div class='v"+(x.k?' far':'')+"'>"+v+(v&&!tied?'<small>points</small>':'')+'</div></div>';});
  out="<section class='hb hw-top hl-one cr-top' style='--hc:"+c0[2]+"'>"+_hlPanel(hero)+"<div class='hb-id'><p class='hb-kick'><a class='hl-back' href='#l/"+m+"'><span aria-hidden='true'>‹</span> Everybody</a>"
    +(page?"<a class='hl-back dlink' href='"+page+lens+"'>Profile <span aria-hidden='true'>›</span></a>":'')+"</p><h2 class='hero-title'>"+_hofEsc(who)+"</h2><p class='hw-lead'>"
    +(!all?'Not ranked on any hero in '+_HOFML[m]+' yet'+(open.length?', but close to a free crown.':'.'):!(own.length+to.length)?'No crown yet: it takes a second player there.':!own.length?'No crown yet. These are the closest.'
      :to.length?'The crowns they hold, and the ones they are closest to.':'They hold the crown on every hero they are ranked on.')+'</p>'
    +"<div class='hb-nums'>"+nums.map(function(x){return "<div class='kpi "+(x[2]||'')+"'><span class='v'>"+x[0]+"</span><span class='l'>"+x[1]+'</span></div>';}).join('')+'</div></div>'
    +(pod?"<div class='hb-pod'><p class='hb-ph'><span>"+(to.length?'Closest to a crown':'Closest races')+'</span><span>'+_HOFML[m]+'</span></p>'+pod+'</div>':'')+'</section>';
  function part(of,title,said,n){return n?"<div><h2 class='sec-title hx-t'>"+title+"</h2><div class='hx-cap'><p class='hx-p'>"+said+"</p></div><div class='cr-g"+(of==='to'&&n>10?' cut'+(n<16?' ph':''):'')+"' data-of='"+of+"'></div>"
    +(of==='to'&&n>10?"<button type='button' class='dbtn cr-all"+(n<16?' ph':'')+"' onclick='crAll(this)'>Show all "+n+'</button>':'')+'</div>':'';}
  out+=part('own','Their crowns','The closest race first.',own.length)+part('to','Closest to a crown','How far they are behind the holder, the smallest gap first.',to.length)
    +part('open','Up for grabs','Nobody holds these yet, and they are among the closest.',open.length);
  box.innerHTML=out;
  function put(of,c){c.hidden=false;box.querySelector("[data-of='"+of+"']").appendChild(c);}
  own.forEach(function(x){put('own',card(x).cloneNode(true));});
  to.forEach(function(x){
    var c=card(x).cloneNode(true),l=c.querySelector('.cr-l'),t=c.querySelector('.cr-2'),tied=close(x)===-1&&x.k<2;
    if(x.k>1)c.removeAttribute('title');          // it is about the second
    l.className='cr-l far'+(tied?' wd':'');l.innerHTML=tied?'Tied':'−'+x.by.toFixed(1)+'<small>points</small>';
    t.className='cr-2 me';t.innerHTML="<i class='hb-m'>"+_hlTh(x.k+1)+'</i>'+_face(who)+"<em style='--em:"+_hlEm(who)+"'>"+_hofEsc(who)+'</em><u>'+x.b[x.k][1].toFixed(1)+'</u>';
    put('to',c);});
  open.forEach(function(c){put('open',c.cloneNode(true));});}
window.MAPD=window.MAPD||{};
function _atD(){return document.getElementById('maps-mode');}
function _atMap(){var d=_atD();return d&&d.getAttribute('data-active')||'';}
function _atMode(){var d=_atD();return d&&d.getAttribute('data-mmode')||'qm';}
function _atAll(){var e=document.getElementById('at-data');if(!_atAll.d&&e)_atAll.d=JSON.parse(e.textContent);return _atAll.d||{maps:{},heroes:{}};}
function atAddr(){var s=_atMap();return '#m'+(s?'-'+s:'')+(_atMode()==='comp'?'/comp':'');}
var _atY=0;
function atGo(slug,mode){
  var d=_atD(),was=_atMap(),y=window.scrollY;if(!d)return;
  if(mode)d.setAttribute('data-mmode',mode);
  if(slug!==undefined){if(!was&&slug)_atY=y;d.setAttribute('data-active',slug);}
  if(d.style.display!=='none')_hpush(atAddr());
  atShow(function(){if(slug!==undefined&&!_navRestoring)window.scrollTo(0,slug?0:_atY);});}
function atRoute(h){
  var p=h.slice(1).split('/'),m=p[1]==='comp'?'comp':'qm',s=p[0].slice(2),b=document.querySelector("#map-modebar [data-m='"+m+"']");
  if(b)setPressed(b.parentNode.getElementsByClassName('vbtn'),b);
  atGo(_atAll().maps[s]?s:'',m);          // a map nobody knows: all of them, never the one that was open before
  document.documentElement.classList.remove('at-deep');}          // only now: the section opens on all maps first, whatever the address says, and their pictures would be on their way (pagesite.py)
function showMapMode(m,btn){setPressed(btn.parentNode.getElementsByClassName('vbtn'),btn);atGo(undefined,m);}
function atShow(then){
  var ho=document.getElementById('map-home'),one=document.getElementById('map-one'),s=_atMap(),m=_atMode(),x=s&&window.MAPD[s];if(!ho)return;
  heroFront(ho,m,m);_mapSwitchSync();
  if(s&&!x){
    if(_navRestoring)ho.hidden=true;_atD().classList.add('at-soon');
    loadAsset('mapd/'+s+'.js',function(){if(!window.MAPD[s])window.MAPD[s]={};if(_atMap()===s)atShow(then);});return;}
  _atD().classList.remove('at-soon');ho.hidden=!!s;one.hidden=!s;_atTitle(s);
  if(s){one.innerHTML=x[m]?x[m].html:"<p class='hw-none'>This map did not load. Please try again.</p>";one.setAttribute('aria-labelledby','mtab-'+s);
    if(!x[m])delete window.MAPD[s];else _atUs(x[m].us,'');}
  else{one.innerHTML='';atFind(_atBox());}
  if(window.markTableOverflow)markTableOverflow();if(window.swipeBars)swipeBars();
  if(then)then();}
var _atT=document.title;
function _atTitle(s){if(window.SITE_NAV)document.title=s?document.querySelector('#mtab-'+s+' .mtile-n').textContent+_atT.slice(_atT.indexOf(' \u2014 ')):_atT;}
function atEverybody(){var b=_atBox();b.value='';atFind(b);_atY=0;atGo('');}
function atTo(id){var e=document.getElementById(id);if(e)barJump(e);}
document.addEventListener('click',function(e){
  var t=e.target;if(!t||!t.closest||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=t.closest("#maps-mode a[href='#m'],#maps-mode a[href='#m/comp']");if(!a)return;e.preventDefault();atGo('');});

function _atBox(){var bs=document.querySelectorAll('#map-home .hw-find input'),i;for(i=0;i<bs.length;i++)if(!bs[i].closest('[hidden]'))return bs[i];return bs[0];}
function atFind(box){
  var ho=document.getElementById('map-home'),m=_atMode(),q=_hwKey(box.value),M=_atAll(),cs=ho.querySelectorAll('#at-wall [data-m]'),hits=document.getElementById('at-hits'),H=_hwMeans(q).all.filter(function(s){return M.heroes[s];}),n=0,i,one='',bs=ho.querySelectorAll('.hw-find input');
  function sift(is){n=0;for(i=0;i<cs.length;i++){var on=is(cs[i]);cs[i].hidden=!on;if(on&&cs[i].closest('[data-fm]').getAttribute('data-fm')===m)n++;}}
  for(i=0;i<bs.length;i++)if(bs[i]!==box)bs[i].value=box.value;
  sift(function(c){return !q||_hwKey(c.getAttribute('data-n')).indexOf(q)>=0||(q.length>3&&_hwKey(c.getAttribute('data-k')).indexOf(q)>=0);});
  if(q&&!n&&!H.length)sift(function(c){return _hwLike(c.getAttribute('data-n'),q)||_hwWord(c.getAttribute('data-w')||'',q);});
  H.sort(function(a,b){return (_hwKey(_HLH[b][0]).indexOf(q)===0)-(_hwKey(_HLH[a][0]).indexOf(q)===0)||_HLH[a][0].localeCompare(_HLH[b][0]);});
  if(H.length&&(!n||_hwKey(_HLH[H[0]][0])===q))one=H[0];
  ho.classList.toggle('filtering',!!q);if(q)ho.setAttribute('data-q','');else ho.removeAttribute('data-q');
  hits.hidden=!H.length;
  hits.innerHTML=H.length?'<span>'+(H.length>1?'Heroes':'Hero')+'</span>'+H.slice(0,8).map(function(x){
    return "<button type='button' aria-pressed='"+(x===one)+"' onclick=\"atHero('"+x+"')\"><i class='hi hi-"+_HLH[x][7]+" hx-f' aria-hidden='true'></i>"+_esch(_HLH[x][0])+'</button>';}).join('')+(H.length>8?'<span>and '+(H.length-8)+' more</span>':''):'';
  _atHero(one,m);ho.querySelectorAll('.at-k').forEach(function(k){k.hidden=!k.querySelector('[data-m]:not([hidden])');});
  document.getElementById('at-none').hidden=!q||n>0||H.length>0;if(window.swipeBars)swipeBars();}
function atHero(slug){var b=_atBox();b.value=_HLH[slug][0];atFind(b);}
function atEnter(e,box){
  if(e.key==='Escape'&&box.value){e.preventDefault();box.value='';atFind(box);return;}
  if(e.key!=='Enter'||!_hwKey(box.value))return;e.preventDefault();
  var a=[].slice.call(document.querySelectorAll('#at-hero .at-c,#at-wall [data-m]:not([hidden])')).filter(function(c){return c.offsetParent;})[0];if(a)a.click();}
function atBy(by,btn){setPressed(btn.parentNode.getElementsByClassName('vbtn'),btn);document.getElementById('at-wall').setAttribute('data-by',by);}
function _atHero(slug,m){
  var box=document.getElementById('at-hero'),wall=document.getElementById('at-wall'),of=slug?(_atAll().heroes[slug]||{})[m]||{}:{},h=_HLH[slug],at=[],k,out;
  wall.classList.toggle('off',!!slug);box.hidden=!slug;if(!slug){box.innerHTML='';return;}
  for(k in of){var c=wall.querySelector("[data-fm='"+m+"'] .at-c[data-m='"+k+"']");if(c)at.push([c,of[k]]);}
  at.sort(function(a,b){return a[1][4]-b[1][4]||b[1][0]-a[1][0]||b[1][2]-a[1][2];});
  out="<h2 class='sec-title hx-t'>"+_esch(h[0])+" on every map</h2><div class='hx-cap'><p class='hx-p'>"+(at.length?"How often they win there, the best map first, and how much that is more or less than usual. Over <b>everybody's "+_HOFML[m]+" games</b>.":"No "+_HOFML[m]+" games with them yet.")
    +"</p><a class='hl-back dlink' href='#h-"+slug+(m==='comp'?'/comp':'')+"'>Hero page <span aria-hidden='true'>›</span></a></div>"+(m==='qm'?wall.querySelector('.at-win').outerHTML:'')+"<div class='at-g'></div>";
  box.innerHTML=out;var g=box.querySelector('.at-g');
  at.forEach(function(x){
    var c=x[0].cloneNode(true),r=x[1],t=r[4]?'mut':r[3]?(r[1]>0?'up':'dn'):'nv';c.hidden=false;c.classList.add('at-h1');
    c.querySelectorAll('.at-l').forEach(function(l){l.remove();});
    c.insertAdjacentHTML('beforeend',"<span class='at-hw'>"+r[0].toFixed(1)+"%</span><span class='at-hd'><b class='"+t+"'>"+_atSigned(r[1])+'</b>'+_atGames(r[2])+(r[4]?', too few':'')+'</span>');
    g.appendChild(c);});}
function _atSigned(v){return (v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(1);}

function atPairs(b,role){
  var by=b.closest('.at-by'),now=b.getAttribute('aria-pressed')==='true'?'':role,t=document.getElementById(by.getAttribute('data-table'));
  by.querySelectorAll('.at-2').forEach(function(x){x.hidden=x.getAttribute('data-r')!==now;});rolePressed(by.querySelector('.hp-roles'),now);
  t.setAttribute('data-rolefilter',now);filterTable(_chipOnlyInput(t));if(window.swipeBars)swipeBars();}

function atOther(){document.querySelector("#map-modebar [data-m='"+(_atMode()==='comp'?'qm':'comp')+"']").click();}

function atHeroes(){
  var b=document.querySelector('#map-one .at-ht .hx-all');if(!b)return;if(b.getAttribute('aria-expanded')!=='true')hxAll(b);barJump(b);}
function _atSay(p,x){
  var ds=p.querySelectorAll('i'),tip=p.querySelector('.at-tip'),b=p.getBoundingClientRect(),n=0,i,far=function(d){return Math.abs(d.getBoundingClientRect().left+4.5-x);};
  for(i=1;i<ds.length;i++)if(far(ds[i])<far(ds[n]))n=i;
  for(i=0;i<ds.length;i++)ds[i].classList.toggle('on',i===n);
  tip.innerHTML="<b>"+ds[n].getAttribute('data-s')+'</b>'+ds[n].getAttribute('data-v')+'<small>'+ds[n].getAttribute('data-g')+'</small>';tip.hidden=false;
  var w=tip.offsetWidth/2,at=ds[n].offsetLeft+4.5,y=ds[n].offsetTop;tip.style.left=Math.max(w-28,Math.min(b.width+28-w,at))+'px';tip.style.top=(y<34?y+20:y-34)+'px';}
function _atHush(p){p.querySelector('.at-tip').hidden=true;p.querySelectorAll('i.on').forEach(function(d){d.classList.remove('on');});}
['pointerdown','pointermove'].forEach(function(k){document.addEventListener(k,function(e){
  var t=e.target,p=t&&t.closest?t.closest('#map-one .at-plot'):null,o=document.querySelector('#map-one .at-tip:not([hidden])');
  if(p)_atSay(p,e.clientX);else if(o&&(k==='pointerdown'||e.pointerType==='mouse'))_atHush(o.parentNode);});});

var _atUsD=null,_atUsR='';
function _atOf(p){return (_atUsD.h[p]||[]).filter(function(r){return !_atUsR||(_HLH[r[0]]||[])[1]===_atUsR;});}
function _atUs(d,role){
  var box=document.querySelector('#map-one .at-us'),rs=d&&d[role||'all'],n=0,most,least=d&&d.least&&d.least[role||'all'];_atUsD=d;_atUsR=role||'';if(!box)return;
  document.getElementById('at-least').textContent=least||d.least.all;
  if(!rs||!rs.length){box.innerHTML="<p class='hx-none'>Nobody of us has played a "+(role||'hero')+' here enough yet.</p>';return;}
  most=Math.max.apply(null,rs.map(function(r){return r[1]>=least?r[2]:0;}));
  function cell(v,sort,cls){return '<td'+(cls?" class='"+cls+"'":'')+" data-sort='"+sort+"'>"+v+'</td>';}
  function num(r){return cell(r[3].toFixed(1),r[3])+cell(r[4].toFixed(1),-r[4])+cell(r[5].toFixed(1),r[5])+cell(_atK(r[6]),r[6])+cell(_atK(r[7]),r[7])+cell(_atK(r[8]),r[8]);}
  _atUs.num=num;_atUs.cell=cell;
  var th=['Won','Games','KOs','Deaths','Assists','Healing','Damage','Taken'],head="<th scope='col'>#</th><th class='srt' scope='col' tabindex='0' aria-sort='none' data-col='1'>Player<span class='ind'></span></th>"
    +th.map(function(t,i){return "<th class='srt' scope='col' tabindex='0' aria-sort='none' data-col='"+(i+2)+"'>"+t+"<span class='ind'></span></th>";}).join('')+"<th scope='col'><span class='sr-only'>Heroes</span></th>";
  box.innerHTML="<div class='tbl-scroll'><div class='tbl-wrap'><table class='srt-table num' id='at-us-t' aria-label='Our players on this map'><thead><tr>"+head+'</tr></thead><tbody>'+rs.map(function(r){
    var who=d.n[r[0]],few=r[1]<least,has=_atOf(r[0]).length,page=window.PSLUG&&PSLUG[who];if(!few)n++;
    return "<tr"+(few?" class='few'":'')+" data-p='"+r[0]+"'><td class='pos'>"+(few?"<span class='nopos'>·</span>":n)+"</td><td data-sort='"+_mesc(who.toLowerCase())+"'><span class='hx-who'>"+_face(who)+(page?"<a class='dlink' href='#p-"+page+"'>"+_mesc(who)+'</a>':'<span>'+_mesc(who)+'</span>')+"<small class='hx-ph'>"+_atGames(r[1])+'</small></span></td>'
      +cell(r[2].toFixed(1)+'%',r[2],!few&&r[2]===most?'w best':'w')+cell(r[1].toLocaleString('en-US'),r[1])+num(r)+'<td>'+(has?"<button type='button' class='at-car' aria-expanded='false' title='Their heroes here' aria-label='"+_mesc(who)+": their heroes here'></button>":'')+'</td></tr>';}).join('')
    +'</tbody></table></div></div>'+(rs.length>15?"<button type='button' class='dbtn at-more' onclick='atMore(this)'>Show all "+rs.length+' players</button>':'');
  box.classList.toggle('cut',rs.length>15);if(window.markTableOverflow)markTableOverflow();}
function _atK(v){return Math.round(v).toLocaleString('en-US');}
function atMore(b){b.closest('.at-us').classList.remove('cut');b.remove();}
function atRole(b,role){var now=b.getAttribute('aria-pressed')==='true'?'':role;rolePressed(b.parentNode,now);_atUs(_atUsD,now);atWho(document.querySelector('#map-one .at-ff input'));}
function _atWhom(){return [].slice.call(document.querySelectorAll('#at-us-t tbody tr:not(.at-sub):not([hidden])'));}
function atWho(box){
  var us=document.querySelector('#map-one .at-us'),q=_hwKey(box.value);_atClose();us.classList.toggle('sift',!!q);
  us.querySelectorAll('tbody tr').forEach(function(r){r.hidden=!!q&&_hwKey(_atUsD.n[+r.getAttribute('data-p')]).indexOf(q)<0;});
  document.getElementById('at-nobody').hidden=!q||_atWhom().length>0;us.hidden=!!q&&!_atWhom().length;if(window.markTableOverflow)markTableOverflow();}
function atWhoKey(e,box){
  if(e.key==='Escape'&&box.value){e.preventDefault();box.value='';atWho(box);return;}
  if(e.key!=='Enter'||!_hwKey(box.value))return;e.preventDefault();var r=_atWhom()[0];if(r&&!r.classList.contains('open'))_atRow(r);}
function _atGames(n){return n.toLocaleString('en-US')+(n===1?'\u00a0game':'\u00a0games');}
function _atClose(){
  document.querySelectorAll('#map-one tr.at-sub').forEach(function(r){r.remove();});
  document.querySelectorAll("#map-one .at-car[aria-expanded='true']").forEach(function(b){b.setAttribute('aria-expanded','false');b.closest('tr').classList.remove('open');});}
function _atRow(tr){
  var b=tr.querySelector('.at-car');if(!b||!b.offsetParent)return;
  var open=b.getAttribute('aria-expanded')==='true',hs=tr.hasAttribute('data-p')?_atOf(tr.getAttribute('data-p')):[],heads=tr.closest('table').tHead.rows[0].cells,html='',i;
  _atClose();if(open)return;b.setAttribute('aria-expanded','true');tr.classList.add('open');
  for(i=0;i<heads.length;i++)if(/^(KOs|Deaths|Assists|Healing|Damage|Taken)/.test(heads[i].textContent))html+='<div><dt>'+heads[i].textContent.replace(/[^A-Za-z]/g,'')+'</dt><dd>'+tr.cells[i].textContent+'</dd></div>';
  html="<tr class='tm-detail at-sub at-fig'><td colspan='"+heads.length+"'><dl>"+html+'</dl><p>per 10 minutes</p></td></tr>';
  hs.forEach(function(r){var h=_HLH[r[0]];if(!h)return;
    html+="<tr class='tm-detail at-sub'><td></td><td><span class='hx-who'><i class='hi hi-"+h[7]+" hx-f' aria-hidden='true'></i><a class='dlink' href='#h-"+r[0]+"'>"+_mesc(h[0])+"</a><small class='hx-ph'>"+_atGames(r[1])+'</small></span></td>'
      +_atUs.cell(r[2].toFixed(1)+'%',0,'w')+_atUs.cell(r[1].toLocaleString('en-US'),0)+_atUs.num(r)+'<td></td></tr>';});
  tr.insertAdjacentHTML('afterend',html);}
document.addEventListener('click',function(e){
  var t=e.target;if(!t||!t.closest)return;var tr=t.closest('#map-one :is(.at-us,.at-ht) tbody tr:not(.at-sub)');if(tr&&!t.closest('a'))_atRow(tr);});
['click','keydown'].forEach(function(k){document.addEventListener(k,function(e){
  if(k==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;var t=e.target&&e.target.closest?e.target.closest('#map-one :is(th.srt,.hp-rbtn)'):null;if(!t)return;_atClose();
  var us=t.closest('.at-us');if(us){us.classList.remove('cut');var b=us.querySelector('.at-more');if(b)b.remove();}},true);});

function _mapSwitchSync(){
  var sw=document.getElementById('map-switch'),pk=document.getElementById('map-pick'),mm=_atD();if(!sw||!mm)return;
  var s=_atMap(),m=_atMode(),M=_atAll().maps,ts=document.querySelectorAll('#map-tabs .tab'),i,t=document.getElementById('mtab-'+s);
  pk.style.display=s&&mm.style.display!=='none'?'':'none';pk.parentNode.classList.toggle('one',!!s);if(!s)mapPicker(false);
  for(i=0;i<ts.length;i++){var k=ts[i].id.slice(5),on=k===s,g=M[k]&&M[k][m]||0;ts[i].classList.toggle('active',on);ts[i].setAttribute('aria-selected',on?'true':'false');ts[i].tabIndex=on||(!t&&!i)?0:-1;
    ts[i].classList.toggle('tab-empty',!g);ts[i].querySelector('small').textContent=g?_atGames(g):'No games';}
  if(!t)return;
  sw.querySelector('.mth').className='mth '+t.querySelector('.mtile-art').className.replace('mtile-art','').trim();
  sw.querySelector('.hsw-nm').textContent=t.querySelector('.mtile-n').textContent;
  sw.querySelector('.hsw-sub').textContent=M[s].kind;}
function mapPicker(open){
  var pn=document.getElementById('map-panel'),sw=document.getElementById('map-switch');if(!pn||!sw)return;
  if(open===undefined)open=pn.hidden;if(open===!pn.hidden)return;
  var sc=document.getElementById('map-scrim');
  if(open&&!sc){sc=document.createElement('div');sc.id='map-scrim';sc.className='hp-scrim';sc.hidden=true;document.body.appendChild(sc);}
  var had=pn.contains(document.activeElement);
  pn.hidden=!open;if(sc)sc.hidden=!open;sw.setAttribute('aria-expanded',open?'true':'false');
  if(open){_mpFit();addEventListener('resize',_mpFit);addEventListener('scroll',_mpFit);
    var a=pn.querySelector("[role='tab'][aria-selected='true']")||pn.querySelector("[role='tab']");
    if(a){a.focus({preventScroll:true});_mpReveal(a);}}
  else{removeEventListener('resize',_mpFit);removeEventListener('scroll',_mpFit);
    if(had)sw.focus({preventScroll:true});}}
function _mpFit(){var pn=document.getElementById('map-panel');if(!pn||pn.hidden)return;
  var op=pn.offsetParent,top=(op?op.getBoundingClientRect().top:0)+pn.offsetTop;
  pn.style.maxHeight=Math.max(200,window.innerHeight-Math.max(0,top)-(window.innerWidth<=640?0:12))+'px';}
function _mpReveal(t){var pn=document.getElementById('map-panel');if(!pn||!t)return;
  var p=pn.getBoundingClientRect(),r=t.getBoundingClientRect(),hh=pn.getElementsByClassName('hp-head')[0],top=p.top+(hh?hh.offsetHeight:0)+8;
  if(r.top<top)pn.scrollTop-=top-r.top;else if(r.bottom>p.bottom-8)pn.scrollTop+=r.bottom-p.bottom+8;}
(function(){
  document.addEventListener('click',function(e){var pk=document.getElementById('map-pick'),pn=document.getElementById('map-panel');
    if(!pk||!pn||pn.hidden)return;if(!pk.contains(e.target))mapPicker(false);},true);
  document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var pn=document.getElementById('map-panel');
    if(!pn||pn.hidden)return;e.preventDefault();mapPicker(false);var sw=document.getElementById('map-switch');if(sw)sw.focus();});
  document.addEventListener('focusout',function(e){var pk=document.getElementById('map-pick'),pn=document.getElementById('map-panel');
    if(!pk||!pn||pn.hidden||!e.relatedTarget)return;if(pk.contains(e.target)&&!pk.contains(e.relatedTarget))mapPicker(false);});
  var g=document.getElementById('map-tabs');
  if(g)g.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest("[role='tab']"):null;
    if(!t)return;mapPicker(false);if(e.isTrusted&&t.getAttribute('aria-selected')==='true'){e.stopPropagation();e.preventDefault();}},true);
  addEventListener('pageshow',function(e){if(e.persisted)mapPicker(false);});
})();
var _mt={n:2,by:'g',as:'cards',all:false,who:-1,gone:false,h:'g',m:'g',up:{},dn:{}},_mp={by:'g',as:'cards',all:false,who:-1},_mtY=0,MT_FIRST=12;
var MT_ONE={2:'Duo',3:'Trio',4:'Quad',5:'5\u2011stack',6:'6\u2011stack'},MT_MANY={2:'duos',3:'trios',4:'quads',5:'5\u2011stacks',6:'6\u2011stacks'};
function _mtEl(){return document.getElementById('teammates-mode');}
function _mtD(){
  var e=document.getElementById('mt-data'),D=_mtD.d,n,i,r;if(D||!e)return D||{p:[],h:{},hs:[],g:{},m:{},won:{},two:[]};
  D=_mtD.d=JSON.parse(e.textContent);D.of={};D.all=D.p.map(function(){return 0;});
  for(n in D.g)for(i=0;i<D.g[n].length;i++){r=D.g[n][i];D.of[_mtKey(r[0]).split('+').sort().join('+')]=r;if(n==='2'){D.all[r[0][0]]+=r[2];D.all[r[0][1]]+=r[2];}}
  return D;}
function _mtKey(ids){return ids.map(function(i){return _tmSlug(_mtD().p[i][0]);}).join('+');}
function _mtOf(key){return _mtD().of[key.split('+').sort().join('+')];}
function _mtOneKey(){var d=_mtEl();return d&&d.getAttribute('data-one')||'';}
function mtAddr(){var k=_mtOneKey();return k?'#tp-'+k:'#t'+(_mt.n>2?'-'+_mt.n:'');}
function _mtWon(r){return r[3]+r[5];}
function _mtPct(w,g){return (Math.round(w/g*1000)/10).toFixed(1)+'%';}
function _mtN(n,one,many){var w=n===1?one:many||one+'s';return n?n.toLocaleString()+' '+w.replace(/^\d\u2011/,''):'No '+w;}
function _mtSign(v){return (v>0?'+':v<0?'\u2212':'')+Math.abs(v).toFixed(1);}
function _mtDay(day){if(!day)return '';var p=day.split('-');return TM_MONTHS[p[1]-1]+' '+(new Date(_mtD().ref||day)-new Date(day)<335*864e5?+p[2]:p[0]);}
function _mtApart(r){var f=r[7];if(!f||f==='x')return null;var v=+((f[0]-f[1])*(r[2]/(r[2]+TMK))).toFixed(1);return [v,f[2],f[3]===1&&v!==0,f[1]];}
function _mtTone(v,sure){return sure?v>0?'up':'dn':'nv';}

function mtGo(key){
  var d=_mtEl(),y=window.scrollY;if(!d)return;
  if(!_mtOneKey()&&key)_mtY=y;d.setAttribute('data-one',key);
  if(d.style.display!=='none')_hpush(mtAddr());
  mtShow(function(){if(!_navRestoring)window.scrollTo(0,key?0:_mtY);});}
function mtOpen(key){mtGo(key);}
function mtRoute(h){
  var key=h.lastIndexOf('#tp-',0)===0?h.slice(4):'',r=key&&_mtOf(key),n=parseInt(h.slice(3),10);
  if(!key){_mt.n=n>=3&&n<=6?n:2;_mtSizes();}
  mtGo(r?_mtKey(r[0]):'');                                      // a group nobody knows: all of them
  if(h==='#t-enemies')mtTo('tx-foes',true);}                    // the link on every hero's page: at once, for whoever comes from there has nothing to glide from
function mtShow(then){
  var ho=document.getElementById('tm-home'),one=document.getElementById('tm-one'),k=_mtOneKey(),r=k&&_mtOf(k),s;if(!ho||!one)return;
  if(r&&r[1]>=0&&!_mt.gone&&!_tmGroups().length){               // their heroes, maps and seasons: one file for all groups, and without it the page says so
    if(_navRestoring)ho.hidden=true;
    loadAsset('tm/groups.js',function(){_mt.gone=!_tmGroups().length;if(_mtOneKey()===k)mtShow(then);});return;}
  ho.hidden=!!r;one.hidden=!r;_mtTitle(r);
  if(r){_mt.h=_mt.m='g';_mt.up={};_mt.dn={};one.innerHTML=_mtPage(r);_mt.gone=false;s=one.querySelector('.mt-ss');if(s)s.scrollLeft=s.scrollWidth;}          // on a phone the newest seasons first
  else{one.innerHTML='';mtWall();mpWall();}
  if(window.markTableOverflow)markTableOverflow();if(window.swipeBars)swipeBars();
  if(then)then();}
var _mtT=document.title;
function _mtTitle(r){if(window.SITE_NAV&&SITE_PAGE.kind==='teammates')document.title=r?r[0].map(function(i){return _mtD().p[i][0];}).join(' + ')+_mtT.slice(_mtT.indexOf(' \u2014 ')):_mtT;}
function mtEverybody(){var b=document.getElementById('mt-find');if(b&&b.value){b.value='';mtFind(b);}_mtY=0;mtGo('');}
function mtTo(id,now){var e=document.getElementById(id);if(e)barJump(e,now);}
document.addEventListener('click',function(e){
  var t=e.target;if(!t||!t.closest||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=t.closest("#teammates-mode a[href^='#tp-'],#teammates-mode a[href='#t']");
  if(a){e.preventDefault();mtGo(a.getAttribute('href')==='#t'?'':a.getAttribute('href').slice(4));return;}
  var tr=t.closest('#mt-tbl tbody tr');if(tr&&!t.closest('a,button')){a=tr.querySelector("a[href^='#tp-']");if(a)mtGo(a.getAttribute('href').slice(4));}});
document.addEventListener('pointerover',function(e){
  if(e.pointerType==='mouse'&&window.SITE_NAV&&e.target.closest&&e.target.closest("#teammates-mode a[href^='#tp-'],#mt-tbl tbody tr")&&!_tmGroups().length)loadAsset('tm/groups.js');},{passive:true});

function _mtFirst(name){return (Array.from(name)[0]||'').toUpperCase();}
function _mtPanels(heroes,names,big){
  var H=_mtD().h;return "<span class='mt-ps n"+heroes.length+"' aria-hidden='true'>"+heroes.map(function(s,k){var h=H[s],art=big&&h&&_hlArt(s,'mt-big');
    return art?"<i style='--pc:"+h[3]+"'>"+art+'</i>':h&&h[0]?"<i style='--pc:"+h[3]+"'><u class='"+h[0]+"' style='--cx:"+h[1]+";--cy:"+h[2]+"'></u></i>":"<i class='no' data-i='"+_mesc(_mtFirst(names[k]))+"'></i>";}).join('')+'</span>';}
function _mtPlus(xs){return xs.map(function(x,k){return "<span class='nb'>"+x+(k<xs.length-1?' +':'')+'</span>';}).join(' ');}
function _mtNames(ids){var D=_mtD();return _mtPlus(ids.map(function(i){return _mesc(D.p[i][0]);}));}
function _mtEm(words,names){return "style='--em:"+Math.max.apply(null,words.map(function(x){return _hlEm(x+' +');}))+(names.length===2?';--one:'+_hlEm(names.join(' + ')):'')+"'";}
function _mtOfAll(ids,k){var D=_mtD();return ids.map(function(i){return D.p[i][k];});}
function _mtFace(i){var p=_mtD().p[i],f=window.HICON&&HICON[p[2]];return f?"<i class='hi hi-"+f+" hx-f' aria-hidden='true'></i>":"<i class='hi tmpi-none hx-f' data-i='"+_mesc(_mtFirst(p[0]))+"' aria-hidden='true'></i>";}
function _mtFaces(ids){return "<span class='mt-fs'>"+ids.map(_mtFace).join('')+'</span>';}
function _mtSmall(xs){return "<span class='mt-s2'>"+xs.filter(Boolean).map(function(x){return "<span class='nb'>"+x+'</span>';}).join("<u> \u00b7 </u>")+'</span>';}
function _mtCard(r,by){
  var won="<b>"+_mtPct(_mtWon(r),r[2])+"</b> won",g="<b>"+r[2].toLocaleString()+"</b> "+(r[2]===1?'game':'games'),day=r[8]?'last '+_mtDay(r[8]):'',who=_mtOfAll(r[0],0);
  return "<a class='mt-c n"+r[0].length+"' href='#tp-"+_mesc(_mtKey(r[0]))+"'>"+_mtPanels(_mtOfAll(r[0],2),who)+"<span class='mt-w' "+_mtEm(who,who)+'>'+_mtNames(r[0])+"</span><span class='mt-v'>"
    +(by==='w'?won:by==='t'?"last <b>"+(_mtDay(r[8])||'\u2014')+'</b>':by==='m'?"<b>"+r[10].toLocaleString()+"</b> in 30 days":g)+'</span>'+_mtSmall(by==='w'?[g,day]:by==='g'?[won,day]:[g,won])+'</a>';}
function _mtWallOf(R,all,card,what,press,first){
  var top=all?R:(first||R).slice(0,MT_FIRST);
  return "<div class='mt-g"+(top.length<R.length?' few':'')+"'>"+top.map(card).join('')+'</div>'+(top.length<R.length?"<button type='button' class='dbtn mt-all' onclick='"+press+"'>Show all "+_mtN(R.length,what,what)+'</button>':'');}
function _mtTab(id,label,cols,on,rows,what){
  var th=cols.map(function(c,i){return "<th class='srt' scope='col' tabindex='0' aria-sort='"+(i===on?'descending':'none')+"' data-col='"+i+"'>"+c+"<span class='ind'>"+(i===on?' \u25bc':'')+'</span></th>';}).join(''),cut=rows.length>25;
  return "<div class='mt-tb"+(cut?' cut':'')+"'><div class='tbl-scroll'><div class='tbl-wrap'><table class='srt-table num' id='"+id+"' aria-label='"+label+"' data-col='"+on+"' data-dir='desc'><thead><tr>"+th+'</tr></thead><tbody>'
    +rows.map(function(cs){return '<tr>'+cs.map(function(c,i){return "<td"+(i===on?" class='sorted'":'')+" data-sort='"+_mesc(c[1])+"'>"+c[0]+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div></div>'
    +(cut?"<button type='button' class='dbtn mt-all' onclick=\"this.parentNode.classList.remove('cut');this.remove()\">Show all "+_mtN(rows.length,what,what)+'</button>':'')+'</div>';}
var _mtUpright=window.matchMedia&&matchMedia('(max-width:767px)');
function _mtPhone(){return !!_mtUpright&&_mtUpright.matches;}
if(_mtUpright&&_mtUpright.addEventListener)_mtUpright.addEventListener('change',function(){if(_mt.as==='table')mtWall();if(_mp.as==='table')mpWall();});
function _mtNo(why){return ["<span class='mut' title='"+why+"'>\u2014</span>",''];}
function _mtRate(w,g){return g<5?_mtNo(g?'Fewer than 5 games':'No games'):[_mtPct(w,g)+"<small class='tmg'>"+g.toLocaleString()+'</small>',(w/g*100).toFixed(2)];}

function mtSize(n,btn){_mt.n=n;_mt.all=false;_mtSizes();_hpush(mtAddr());mtWall();}
function _mtSizes(){var b=document.querySelector("#tm-modebar [data-n='"+_mt.n+"']"),d=_mtEl();if(d)d.setAttribute('data-active',_mt.n);if(b)setPressed(b.parentNode.getElementsByClassName('vbtn'),b);}
function mtBy(v){_mt.by=v;_mt.all=false;var s=document.getElementById('mt-by');if(s&&s.value!==v)s.value=v;mtWall();}
function mtAs(v,btn){_mt.as=v;setPressed(btn.parentNode.getElementsByClassName('vbtn'),btn);mtWall();}
function mtAll(){_mt.all=true;mtWall();}
function _mtFew(){var D=_mtD(),w=D.won[_mt.n];return _mt.who>=0?Math.min(w,D.wonof):w;}
function _mtRows(n){
  var D=_mtD(),w=_mt.who,by=_mt.by,few=_mtFew(),R=(D.g[n]||[]).filter(function(r){return (w<0||r[0].indexOf(w)>=0)&&(by!=='w'||r[2]>=few)&&(by!=='m'||r[10]>0);}),
    v=by==='w'?function(r){return _mtWon(r)/r[2];}:by==='t'?function(r){return r[8]||'';}:by==='m'?function(r){return r[10];}:function(r){return r[2];};
  return R.sort(function(a,b){var x=v(a),y=v(b);return x<y?1:x>y?-1:b[2]-a[2];});}
function mtWall(){
  var D=_mtD(),box=document.getElementById('mt-wall'),w=_mt.who,bs=document.querySelectorAll('#tm-modebar .vbtn'),i,ns=[2,3,4,5,6],have={},n;if(!box)return;
  ns.forEach(function(n){have[n]=(D.g[n]||[]).filter(function(r){return w<0||r[0].indexOf(w)>=0;}).length;});
  if(w>=0&&!have[_mt.n]){_mt.n=ns.filter(function(n){return have[n];})[0]||2;_mtSizes();}
  for(i=0;i<bs.length;i++){n=+bs[i].getAttribute('data-n');bs[i].disabled=!have[n];bs[i].querySelector('small').textContent=have[n].toLocaleString();}
  document.getElementById('mt-title').innerHTML=w>=0?_mesc(D.p[w][0])+" <span class='nb'>and who they play with</span>":'Every group';
  var R=_mtRows(_mt.n),many=MT_MANY[_mt.n],one=many.slice(0,-1),table=_mt.as==='table'&&!_mtPhone();
  var note=_mt.by==='w'?_mtN(R.length,one,many)+' with '+_mtFew()+' games or more':_mt.by==='m'?_mtN(R.length,one,many)+' that played together in the last 30 days':'';
  box.innerHTML=!R.length?"<p class='hw-none'>"+(_mt.by==='g'||_mt.by==='t'?'No '+many+' here.':note+'.')+'</p>'
    :(note?"<p class='mt-note'>"+note+'.</p>':'')+(table?_mtTable(R):_mtWallOf(R,_mt.all,function(r){return _mtCard(r,_mt.by);},many,'mtAll()'));
  if(window.markTableOverflow)markTableOverflow();if(window.swipeBars)swipeBars();}
function _mtTable(R){
  var month=_mt.by==='m';          // the figure it goes by has a column
  return _mtTab('mt-tbl','Every '+MT_ONE[_mt.n].toLowerCase(),['Players','Games','Won together','Vs apart','Quick Match','Competitive',month?'Last 30\u00a0days':'Last played'],_mt.by==='w'?2:_mt.by==='t'||month?6:1,R.map(function(r){
    var a=_mtApart(r);
    return [["<a class='mt-tn' href='#tp-"+_mesc(_mtKey(r[0]))+"'>"+_mtFaces(r[0])+'<span>'+_mtNames(r[0])+'</span></a>',_mtOfAll(r[0],0).join(' ').toLowerCase()],[r[2].toLocaleString(),r[2]],
      [_mtPct(_mtWon(r),r[2]),(_mtWon(r)/r[2]*100).toFixed(2)],
      a?["<span class='"+_mtTone(a[0],a[2])+"'>"+_mtSign(a[0])+"</span><small class='tmg'>\u00b1"+a[1].toFixed(1)+'</small>',a[0]]:_mtNo(r[2]<10?'Fewer than 10 games together':'One of them has no games without the others'),
      _mtRate(r[3],r[4]),_mtRate(r[5],r[6]),month?[r[10].toLocaleString(),r[10]]:[_mtDay(r[8])||'\u2014',r[8]?r[8].replace(/-/g,''):'']];}),MT_MANY[_mt.n]);}

function mtFind(box){
  var D=_mtD(),q=_hwKey(box.value),ho=document.getElementById('tm-home'),hits=document.getElementById('mt-hits'),H=[],i;
  if(q)for(i=0;i<D.p.length;i++){var k=_hwKey(D.p[i][0]),at=k.indexOf(q);if(at>=0&&D.all[i])H.push([i,k===q?0:at?2:1]);}
  if(q&&!H.length)for(i=0;i<D.p.length;i++)if(D.all[i]&&_hwLike(D.p[i][0],q))H.push([i,3]);
  H.sort(function(a,b){return a[1]-b[1]||D.all[b[0]]-D.all[a[0]];});
  if(q)ho.setAttribute('data-q','');else ho.removeAttribute('data-q');
  ho.classList.toggle('none',!!q&&!H.length);document.getElementById('mt-none').hidden=!q||H.length>0;hits.hidden=!H.length;
  _mtHits(hits,H.map(function(x){return x[0];}),'mtWho',function(i){return _mtFace(i)+_mesc(D.p[i][0]);});mtWho(H.length?H[0][0]:-1);}
function _mtHits(box,ids,press,label){
  box.innerHTML=ids.slice(0,8).map(function(i){return "<button type='button' data-i='"+i+"' onclick='"+press+'('+i+")'>"+label(i)+'</button>';}).join('')+(ids.length>8?'<span>and '+(ids.length-8)+' more</span>':'');}
function _mtHit(box,i){for(var bs=box.getElementsByTagName('button'),k=0;k<bs.length;k++)bs[k].setAttribute('aria-pressed',String(+bs[k].getAttribute('data-i')===i));}
function mtWho(i){
  _mt.who=i;_mt.all=false;_mtHit(document.getElementById('mt-hits'),i);mtWall();
  var c=_tmcData(),n=i>=0?_mtD().p[i][0]:'',has=i<0,k;
  for(k=0;n&&c&&k<c.p.length;k++)if(c.p[k][0]===n){tmCircle(k);has=true;break;}
  document.getElementById('tm-home').classList.toggle('few',!has);}          // nobody they have 50 games with: no circle, and not somebody else's
function mtEnter(e,box){
  if(e.key==='Escape'&&box.value){e.preventDefault();box.value='';mtFind(box);return;}
  if(e.key!=='Enter'||!_hwKey(box.value))return;e.preventDefault();var a=document.querySelector('#mt-wall .mt-c');if(a)a.focus();}

function mpBy(v){_mp.by=v;_mp.all=false;mpWall();}
function mpAs(v,btn){_mp.as=v;setPressed(btn.parentNode.getElementsByClassName('vbtn'),btn);mpWall();}
function mpAll(){_mp.all=true;mpWall();}
function mpFind(box){
  var D=_mtD(),q=_hwKey(box.value),all=q?_hwMeans(q).all:[],hits=document.getElementById('mp-hits'),n={},H;
  function first(i){return _hwKey(D.h[D.hs[i]][4]).indexOf(q)===0;}
  D.two.forEach(function(r){n[r[0]]=(n[r[0]]||0)+r[2];n[r[1]]=(n[r[1]]||0)+r[2];});
  H=D.hs.map(function(s,i){return i;}).filter(function(i){return n[i]&&all.indexOf(D.hs[i])>=0;}).sort(function(a,b){return first(b)-first(a)||n[b]-n[a];});
  _mp.none=!!q&&!H.length;hits.hidden=H.length<2;_mtHits(hits,H,'mpWho',function(i){var s=D.hs[i];return (window.HICON&&HICON[s]?"<i class='hi hi-"+HICON[s]+" hx-f' aria-hidden='true'></i>":'')+_mesc(D.h[s][4]);});
  mpWho(H.length?H[0]:-1);}
function mpWho(i){_mp.who=i;_mp.all=false;_mtHit(document.getElementById('mp-hits'),i);mpWall();}
function _mpTurn(r){return _mp.who<0||r[0]===_mp.who?r:[r[1],r[0],r[2],r[3],r[4]].concat([r[5],r[6]].map(function(m){return m&&[m[1],m[0],m[2],m[3]];}));}
function _mpHero(i){var D=_mtD(),s=D.hs[i];return "<a class='dlink' href='#h-"+s+"'>"+_mesc(D.h[s][4])+'</a>';}
function mpWall(){
  var D=_mtD(),box=document.getElementById('mp-wall'),w=_mp.who,few=(D.pwon||[])[w<0?0:1];if(!box)return;
  var R=_mp.none?[]:D.two.filter(function(r){return (w<0||r[0]===w||r[1]===w)&&(_mp.by!=='w'||r[2]>=few);}).map(_mpTurn),v=_mp.by==='w'?function(r){return r[3]/r[2];}:function(r){return r[2];},hero=w<0?'':D.h[D.hs[w]][4];
  R.sort(function(a,b){return v(b)-v(a)||b[2]-a[2];});
  var table=_mp.as==='table'&&!_mtPhone(),most=_mp.by==='w'?'win':'play';
  document.getElementById('mp-title').innerHTML=hero?'Beside '+_mesc(hero):'The heroes we play together';
  document.getElementById('mp-said').textContent=hero?(most==='win'?'The heroes who win the most beside them.':'Every hero with 10 games or more beside them.')
    :(_mp.none?'':'The pairs '+(most==='win'?'that win':'we play')+' the most'+(table||_mp.all?'':', each hero at most twice')+'. ')+'Look for a hero to see everybody beside them.';
  var seen={},first=w<0?R.filter(function(r){var a=seen[r[0]]||0,b=seen[r[1]]||0;if(a>1||b>1)return false;seen[r[0]]=a+1;seen[r[1]]=b+1;return true;}):R;          // or eleven of the first twelve are Cloak & Dagger and somebody
  var note=_mp.by==='w'?_mtN(R.length,'pair')+' with '+few+' games or more':'';
  box.innerHTML=!R.length?"<p class='hw-none'>"+(_mp.none?'No hero by that name.':'No pairs with '+(note?few+' games':'enough games')+' here.')+'</p>'
    :(note?"<p class='mt-note'>"+note+'.</p>':'')+(table?_mpTable(R):_mtWallOf(R,_mp.all,_mpCard,'pairs','mpAll()',first));
  if(window.markTableOverflow)markTableOverflow();if(window.swipeBars)swipeBars();}
function _mpCard(r){
  var D=_mtD(),two=[D.hs[r[0]],D.hs[r[1]]],who=two.map(function(s){return D.h[s][4];}),won="<b>"+_mtPct(r[3],r[2])+"</b> won",g="<b>"+r[2].toLocaleString()+"</b> games";
  return "<div class='mt-c n2 mp'>"+_mtPanels(two,two)+"<span class='mt-w' "+_mtEm(who.join(' ').split(' '),who)+'>'+_mtPlus([_mpHero(r[0]),_mpHero(r[1])])+"</span><span class='mt-v'>"+(_mp.by==='w'?won:g)+'</span>'
    +_mtSmall([_mp.by==='w'?g:won])+"<span class='mp-w'>"+_mtFaces([r[5][0],r[5][1]])+"<span><small>Most games by</small>"+_mtNames([r[5][0],r[5][1]])+'</span><b>'+r[5][2].toLocaleString()+'</b></span></div>';}
function _mpTable(R){
  function who(m){return m?["<span class='mp-t'>"+_mtNames([m[0],m[1]])+"<small class='tmg'>"+m[3].toLocaleString()+' of '+m[2].toLocaleString()+'</small></span>',_mtOfAll([m[0],m[1]],0).join(' ').toLowerCase()]:_mtNo('Nobody else with 10 games');}
  return _mtTab('mp-tbl','Two heroes beside each other',['Heroes','Games','Won','Vs apart','Plays them the most','Wins the most'],_mp.by==='w'?2:1,R.map(function(r){
    var D=_mtD(),l=r[4],two=[D.hs[r[0]],D.hs[r[1]]];
    return [["<span class='mt-tn'>"+two.map(function(s,k){return "<span class='nb'>"+(window.HICON&&HICON[s]?"<i class='hi hi-"+HICON[s]+"' aria-hidden='true'></i>":'')+_mpHero(r[k])+(k?'':'<u>+</u>')+'</span>';}).join('')+'</span>',two.map(function(s){return D.h[s][4];}).join(' ').toLowerCase()],
      [r[2].toLocaleString(),r[2]],[_mtPct(r[3],r[2]),(r[3]/r[2]*100).toFixed(2)],
      l?["<span class='"+_mtTone(l[0],l[3]&&l[0])+"'>"+_mtSign(l[0])+"</span><small class='tmg'>\u00b1"+l[2].toFixed(1)+'</small>',l[0]]:_mtNo('One of them has no games beside others'),who(r[5]),who(r[6]||r[5])];}),'pairs');}

function _mtNum(v,l,cls,tip){return "<div class='kpi'"+(tip?" title='"+_mesc(tip)+"'":'')+"><span class='v"+(cls?' '+cls:'')+"'>"+v+"</span><span class='l'>"+l+'</span></div>';}
function _mtPage(r){
  var D=_mtD(),n=r[0].length,d=r[1]>=0?_tmGroups()[r[1]]:null,w=_mtWon(r),a=_mtApart(r),R=D.g[n],at=R.indexOf(r)+1,
    names=_mtPlus(r[0].map(function(i){var p=D.p[i];return p[1]?"<a class='dlink' href='#p-"+_mesc(p[1])+"'>"+_mesc(p[0])+'</a>':_mesc(p[0]);})),
    long=r[0].reduce(function(s,i){return s+D.p[i][0].length;},0)+3*(n-1),hc=_mtColor(r),run=(D.runs||{})[_mtKey(r[0])],gap=a?Math.round(w/r[2]*1000)/10-+a[3].toFixed(1):0,said='',small=[];
  gap=Math.round(gap*10)/10;                                    // the two rates stand beside each other, and so it is their difference; the table's is pulled towards nothing where there are few games
  if(a)said="<p class='mt-said"+(gap?' '+_mtTone(gap,a[2]):'')+"' title='Give or take "+a[1].toFixed(1)+' points'+(Math.abs(gap)-Math.abs(a[0])>.15?'. In the table it is '+_mtSign(a[0])+', because there are few games':'')+".'>"
    +(gap?Math.abs(gap).toFixed(1)+' points '+(gap>0?'more':'less')+' together than apart'+(a[2]?'.':', which could still be luck.'):'The same together as apart.')+'</p>';
  small.push(r[4]&&r[6]?['Quick Match <b>'+_mtPct(r[3],r[4])+'</b> of '+r[4].toLocaleString(),'Competitive <b>'+_mtPct(r[5],r[6])+'</b> of '+r[6].toLocaleString()]:['All in <b>'+(r[4]?'Quick Match':'Competitive')+'</b>']);          // what goes together stays on one line
  if(r[8])small.push(['Last played <b>'+_mtDay(r[8])+'</b>'].concat(r[10]?['Last 30 days <b>'+_mtN(r[10],'game')+'</b>']:[]));
  if(run)small.push(["<b"+(run[0]?" class='gd'":'')+">"+run[1]+(run[0]?' wins':' losses')+' in a row</b>, the '+['','second ','third '][run[2]]+'longest of all']);
  var pod='',top=d?d.h.slice(0,3):[];
  if(top.length)pod="<div class='hb-pod'><p class='hb-ph'><span>"+(n===2?'The heroes they play':'Their line-ups')+"</span><span>Games</span></p>"+top.map(function(x,i){
    return "<div class='"+(i?'hb-pn':'hb-p1')+" mt-l'><span class='n'>"+(n>3?x.slice(0,n).map(function(h){return "<span class='nb'>"+_tmdHero(h)+'</span>';}).join(' '):_mtPlus(x.slice(0,n).map(_tmdHero)))+"<small>"+_mtPct(x[n+1],x[n])+" won</small></span><span class='v'>"+x[n].toLocaleString()+'</span></div>';}).join('')+'</div>';
  var out="<section class='hb hw-top mt-one n"+n+(pod?'':' nopod')+"' style='--hc:"+hc+"'>"+_mtPanels(_mtOfAll(r[0],2),_mtOfAll(r[0],0),true)+"<div class='hb-id'><p class='hb-kick'><a class='hl-back' href='#t'><span aria-hidden='true'>\u2039</span> All groups</a><span class='mt-k'>"
    +MT_ONE[n]+', #'+at.toLocaleString()+' of '+R.length.toLocaleString()+" by games</span></p><h2 class='hero-title"+(long>26?long>48?' xl':' lg':'')+"'>"+names+"</h2><div class='hb-nums'>"
    +_mtNum(r[2].toLocaleString(),r[2]===1?'game':'games')+_mtNum(_mtPct(w,r[2]),'won together')+(a?_mtNum(a[3].toFixed(1)+'%','won apart','','What each of them wins in the games without the others, on average'):'')+'</div>'+said
    +"<p class='mt-more'>"+small.map(function(xs){return '<span>'+xs.map(function(x){return "<span class='nb'>"+x+'</span>';}).join('')+'</span>';}).join('')+'</p></div>'+pod+'</section>';
  if(!d)return out+(r[1]>=0?"<p class='hw-none'>Their heroes and maps did not load. Please try again.</p>":'')+_mtOthers(r,'up')+_mtOthers(r,'dn');
  return out+_mtSeasons(d,hc)+"<div class='mt-two"+(n>3||!d.m.length?' one':'')+"'>"+_mtLineups(d,r)+_mtMaps(d,r)+'</div>'+_mtOthers(r,'up')+_mtOthers(r,'dn');}
function _mtSeasons(d,hc){
  var s=d.s||[],ax=window.SEASON_AXIS||{},max=Math.max.apply(null,s.map(function(x){return x[1];}));if(s.length<2)return '';
  return "<section class='mt-sec' style='--hc:"+hc+"'><h3 class='sec-title hx-t'>Season by season</h3><div class='hx-cap'><p class='hx-p'>A taller bar is more games together, and the bright part is what they won of them.</p></div><div class='mt-ss' style='--n:"+s.length+"'>"
    +s.map(function(x){var l=ax[x[0]]||'S'+x[0];return "<span title='"+l+': '+_mtN(x[1],'game')+', '+_mtPct(x[2],x[1])+" won'><b>"+(x[1]>=10?Math.round(x[2]/x[1]*100)+'%':'')+"</b><i style='--h:"+Math.max(3,x[1]/max*100).toFixed(1)
      +';--w:'+(x[2]/x[1]*100).toFixed(1)+"%'></i><em>"+x[1].toLocaleString()+"</em><small>"+l+'</small></span>';}).join('')+'</div></section>';}
function _mtRest(btn){btn.previousElementSibling.classList.remove('cut');btn.remove();}
function _mtList(xs){return xs.length<2?xs.join(''):xs.slice(0,-1).join(', ')+' and '+xs[xs.length-1];}
function _mtRoles(d){
  var r=d.r;if(!r||!r[3])return '';
  return 'Most often '+_mtList(r[0].split(', ').map(function(x){return x.replace(/^1 /,'a ');}))+': '+Math.round(r[1]/r[3]*100)+'% of their games, '+_mtPct(r[2],r[1])+' won.';}
var MT_TEN=10;
function _mtSortBy(which,rows,g){
  if(rows.filter(function(x){return x[g]>=MT_TEN;}).length<3)return '';
  return "<div class='viewtoggle mt-bw' role='group' aria-label='Sort by'>"+[['g','Most games'],['w','Won the most']].map(function(x){var on=_mt[which]===x[0];
    return "<button type='button' class='vbtn"+(on?' active':'')+"' aria-pressed='"+on+"' onclick=\"_mtSort('"+which+"','"+x[0]+"')\">"+x[1]+'</button>';}).join('')+'</div>';}
function _mtSorted(which,rows,g){return _mt[which]==='g'?rows:rows.filter(function(x){return x[g]>=MT_TEN;}).sort(function(a,b){return b[g+1]/b[g]-a[g+1]/a[g]||b[g]-a[g];});}
function _mtSort(which,by){
  var r=_mtOf(_mtOneKey()),box=document.getElementById('mt-'+which),b;_mt[which]=by;if(!r||!box)return;
  box.outerHTML=(which==='h'?_mtLineups:_mtMaps)(_tmGroups()[r[1]],r);b=document.querySelector('#mt-'+which+' .vbtn.active');if(b)b.focus({preventScroll:true});}
function _mtColor(r){var D=_mtD(),i=r[0].filter(function(i){return D.p[i][2];})[0],h=i===undefined?null:D.h[D.p[i][2]];return h?h[3]:'150,160,190';}
function _mtLineups(d,r){
  function name(p){return "<em style='--em:"+_hlEm(p)+"'>"+_mesc(p)+'</em>';}          // as large as there is room for: a name is not broken in two
  var n=r[0].length,once=d.ho[0],all=once+d.h.reduce(function(s,x){return s+x[n];},0),no=r[2]-all,who=_mtOfAll(r[0],0),L=_mtSorted('h',d.h,n),max=Math.max.apply(null,L.map(function(x){return x[n];}));if(!all)return '';
  var rows=L.map(function(x){return '<li>'+x.slice(0,n).map(function(h,k){return "<span class='c'>"+_tmdHero(h)+"<small>"+name(who[k])+'</small></span>';}).join('')+"<span class='b'><i style='width:"+(x[n]/max*100).toFixed(0)+"%'></i></span><span class='v'>"
    +x[n].toLocaleString()+(n>2?"<small> "+(x[n]===1?'game':'games')+'</small>':'')+"</span><span class='g'>"+_mtPct(x[n+1],x[n])+' won</span></li>';}).join('');
  var rest=[once?(rows?'And ':'')+_mtN(once,'game')+' with heroes they had together only once'+(rows?', '+_mtPct(d.ho[1],once)+' won':', so there is nothing to compare')+'.':'',no>0?_mtN(no,'game')+' '+(no===1?'has':'have')+' no heroes on file.':''].filter(Boolean).join(' ');
  if(_mt.h==='w')rest='Only what they played '+MT_TEN+' times or more.';
  return "<section class='mt-sec' id='mt-h' style='--hc:"+_mtColor(r)+"'><h3 class='sec-title hx-t'>"+(n===2?'The heroes they play':'Their line-ups')+"</h3><div class='hx-cap'><p class='hx-p'>"+_mtRoles(d)+'</p>'+_mtSortBy('h',d.h,n)+'</div>'
    +(rows?"<ul class='hx-list mt-hl n"+n+(L.length>8?' cut':'')+"' style='--n:"+n+"'><li class='h'>"+who.map(function(p){return "<span class='c'>"+name(p)+'</span>';}).join('')+"<span class='b'></span><span class='v'>Games</span><span class='g'></span></li>"+rows+'</ul>'
      +(L.length>8?"<button type='button' class='dbtn' onclick='_mtRest(this)'>All "+L.length.toLocaleString()+' line-ups</button>':''):'')+(rest?"<p class='mt-note'>"+rest+'</p>':'')+'</section>';}
function _mtMaps(d,r){
  if(!d.m.length)return '';var M=_mtD().m,R=_mtSorted('m',d.m,1),cut=R.length>10;
  return "<section class='mt-sec' id='mt-m'><h3 class='sec-title hx-t'>Their maps</h3><div class='hx-cap'><p class='hx-p'>"+(_mt.m==='g'?'The most played first.':'With '+MT_TEN+' games or more.')+'</p>'+_mtSortBy('m',d.m,1)+"</div><div class='mt-ms"+(cut?' cut':'')+"'>"+R.map(function(x){
    var s=_tmSlug(x[0]);return "<a class='dlink mt-m "+(M[s]||'')+"' href='#m-"+s+"'><b>"+_mesc(x[0])+"</b><span>"+_mtN(x[1],'game')+' \u00b7 '+_mtPct(x[2],x[1])+' won</span></a>';}).join('')+'</div>'
    +(cut?"<button type='button' class='dbtn' onclick='_mtRest(this)'>All "+R.length+' maps</button>':'')+'</section>';}
function _mtOthers(r,id){
  var n=r[0].length,up=id==='up',G=_mtD().g,S=_mt[id],sizes=(up?[3,4,5,6]:[5,4,3,2]).filter(function(k){return up?k>n:k<n;}).map(function(k){
      return [k,(G[k]||[]).filter(function(x){var few=up?r[0]:x[0],many=up?x[0]:r[0];return few.every(function(i){return many.indexOf(i)>=0;});})];}).filter(function(x){return x[1].length;}),
    at=sizes.filter(function(x){return x[0]===S.n;})[0]||sizes[0],by=S.by||'g',R,what;
  if(!at)return '';R=at[1].slice();what=MT_MANY[at[0]];if(by==='t')R.sort(function(a,b){return a[8]<b[8]?1:a[8]>b[8]?-1:b[2]-a[2];});
  function pick(on,does,said){return "<button type='button' class='vbtn"+(on?' active':'')+"' aria-pressed='"+on+"' onclick=\"_mtOther('"+id+"',"+does+")\">"+said+'</button>';}
  return "<section class='mt-sec' id='mt-"+id+"'><h3 class='sec-title hx-t'>"+(up?'In bigger groups':'Smaller groups among them')+"</h3><div class='hx-cap'><p class='hx-p'>"
    +(up?'Every group with '+(n===2?'both':'all '+['three','four','five'][n-3])+' of them in it, however long ago they played.':'The same players without one of them'+(n>3?', or without more.':'.'))+"</p></div><div class='mt-ctl'><div class='viewtoggle mt-sz' role='group' aria-label='How many play together'>"
    +sizes.map(function(x){return pick(x===at,"'n',"+x[0],MT_ONE[x[0]]+'s<small>'+x[1].length.toLocaleString()+'</small>');}).join('')+'</div>'
    +(R.length>2?"<div class='mt-by'><div class='viewtoggle mt-bw' role='group' aria-label='Sort by'>"+pick(by==='g',"'by','g'",'Most games')+pick(by==='t',"'by','t'",'Played last')+'</div></div>':'')
    +"</div><div class='mt-g"+(R.length>8?' cut':'')+"'>"+R.map(function(x){return _mtCard(x,by);}).join('')+'</div>'+(R.length>8?"<button type='button' class='dbtn mt-all' onclick='_mtRest(this)'>All "+_mtN(R.length,what,what)+'</button>':'')+'</section>';}
function _mtOther(id,what,v){
  var r=_mtOf(_mtOneKey()),box=document.getElementById('mt-'+id),b;if(!r||!box)return;_mt[id][what]=v;
  box.outerHTML=_mtOthers(r,id);b=document.querySelector('#mt-'+id+(what==='n'?' .mt-sz':' .mt-bw')+' .vbtn.active');if(b)b.focus({preventScroll:true});if(window.swipeBars)swipeBars();}
var _nw={page:'',month:'',q:'',seen:''};          // page: the key of one, '' for all of them, 'new' for the lines somebody has not seen
function _nwHome(){return document.getElementById('nw-home');}
function nwGo(to){var a=document.createElement('a');a.className='dlink';a.href=to;a.hidden=true;document.body.appendChild(a);a.click();a.remove();}
function nwTo(id){var e=document.getElementById(id);if(e)barJump(e);}
function _nwAll(box,btn,what){
  var f=btn&&[].filter.call(box.querySelectorAll(what),function(e){return !e.getClientRects().length;})[0];box.classList.remove('few');if(btn)btn.remove();if(!f)return;
  f=f.matches('a')?f:f.querySelector('a,button')||f;if(f.tabIndex<0)f.tabIndex=-1;f.focus({preventScroll:true});}
function nwOpen(btn){_nwAll(btn.previousElementSibling,btn,':scope>*');}
function nwOlder(){var l=document.getElementById('nw-list');if(l)_nwAll(l,document.getElementById('nw-older'),'.nw-dy');}
function nwMore(btn){var g=btn.closest('.nw-pg'),on=g.classList.toggle('open');btn.setAttribute('aria-expanded',String(on));btn.textContent=on?'Show less':btn.getAttribute('data-n');}
function nwPage(key){_nw.page=key;nwShow();var l=document.getElementById('nw-every');if(l&&l.getBoundingClientRect().top<0||!_nwSeen(l))nwTo('nw-every');}
function _nwSeen(e){return !!e&&e.getBoundingClientRect().top<window.innerHeight*.7;}
function nwMonth(ym){_nw.month=ym;nwShow();}
function nwDay(day){_nw.page=_nw.month='';nwOlder();nwShow();nwTo('nw-'+day);}
function nwFind(box){_nw.q=box.value.trim();nwShow();}
function nwEnter(e,box){if(e.key==='Escape'&&box.value){e.preventDefault();box.value='';nwFind(box);}}
function _nwSays(q){
  q=q.toLowerCase();var all=[q],H;if(!_hwKey(q))return [];
  if(/[^aeiou]y$/.test(q))all.push(q.slice(0,-1)+'ies');else if(/ies$/.test(q))all.push(q.slice(0,-3)+'y');else if(/[^s]s$/.test(q))all.push(q.slice(0,-1));
  H=_hwMeans(_hwKey(q)).all.map(function(s){return _HLH[s][0].split(' (')[0].toLowerCase();});if(H.length<4&&!H.some(function(n){return _hwKey(n).indexOf(_hwKey(q))>=0;}))all=all.concat(H);
  return all;}
function _nwMark(li,says){
  li.querySelectorAll('mark').forEach(function(m){m.replaceWith(m.firstChild);});li.normalize();
  says.forEach(function(q){var w=document.createTreeWalker(li,NodeFilter.SHOW_TEXT),n,hit=[];
    while((n=w.nextNode())){var at=n.parentNode.nodeName==='MARK'?-1:n.data.toLowerCase().indexOf(q);if(at>=0)hit.push([n,at]);}
    hit.forEach(function(h){var t=h[0].splitText(h[1]),m=document.createElement('mark');t.splitText(q.length);t.replaceWith(m);m.appendChild(t);});});}
function nwShow(){
  var ho=_nwHome();if(!ho)return;var says=_nwSays(_nw.q),keys=says.map(_hwKey),k=keys.length>0,all=0,per={},list=document.getElementById('nw-list'),alone=k||!!(_nw.page||_nw.month);
  if(k)ho.setAttribute('data-q','');else ho.removeAttribute('data-q');
  list.classList.toggle('few',!alone&&!!document.getElementById('nw-older'));
  list.querySelectorAll('.nw-m').forEach(function(m){
    var n=0,month=!_nw.month||m.getAttribute('data-ym')===_nw.month;
    m.querySelectorAll('.nw-dy').forEach(function(d){
      var here=0;
      d.querySelectorAll('.nw-pg').forEach(function(g){
        var a=g.getAttribute('data-a'),c=0,lines=g.querySelectorAll('li');
        lines.forEach(function(li){if(li._k===undefined)li._k=_hwKey(li.textContent+' '+g.querySelector('.nw-h').textContent);
          var hit=month&&(!k||keys.some(function(x){return li._k.indexOf(x)>=0;})),fresh=li.classList.contains('fresh'),on=hit&&(_nw.page!=='new'||fresh);
          li.hidden=(k||_nw.page==='new')&&!on;if(k||li.querySelector('mark'))_nwMark(li,hit?says:[]);if(hit){per[a]=(per[a]||0)+1;if(fresh)per['new']=(per['new']||0)+1;}if(on)c++;});
        g.classList.toggle('part',_nw.page==='new'&&c<lines.length);          // of a page with some new lines all of these are seen
        var show=c>0&&(!_nw.page||a===_nw.page||_nw.page==='new');g.hidden=!show;if(show)here+=c;});
      d.hidden=!here;n+=here;});
    m.hidden=!n;m.querySelector('h3 small').textContent=n+(n===1?' change':' changes');all+=n;});
  var sum=0,x;for(x in per)if(x!=='new')sum+=per[x];
  ho.querySelectorAll('.nw-b').forEach(function(b){var a=b.getAttribute('data-a'),n=a?per[a]||0:sum;b.setAttribute('aria-pressed',String(a===_nw.page));b.querySelector('small').textContent=n;b.hidden=!n&&a!==_nw.page;});
  document.getElementById('nw-head').textContent=k?(all?all+(all===1?' change says':' changes say')+' \u201c'+_nw.q+'\u201d':'Nothing found'):'Every change';
  document.getElementById('nw-none').hidden=all>0;document.getElementById('nw-every').classList.toggle('nil',!all);
  var o=document.getElementById('nw-older');if(o)o.hidden=alone;
  if(window.swipeBars)swipeBars();}
function _nwKey(li){var s=li.textContent,h=5381,i;for(i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36);}
function nwSaw(){
  var d=document.querySelector('#nw-list .nw-dy');if(!d)return;
  try{localStorage.setItem('mrpr-clog-lines',d.getAttribute('data-day')+' '+[].map.call(d.querySelectorAll('li'),_nwKey).join(' '));}catch(e){/* no storage: nothing is ever new */}}
function nwNew(seen){
  var ho=_nwHome(),b=document.getElementById('mode-changelog'),day=(seen||'').slice(0,10),had='',fresh=[],n=0;if(!ho||!seen||!b||seen===b.getAttribute('data-latest'))return;
  try{had=localStorage.getItem('mrpr-clog-lines')||'';}catch(e){/* no storage: then there is no `seen` either */}
  had=had.slice(0,10)===day?had.slice(10)+' ':'';
  ho.querySelectorAll('.nw-dy').forEach(function(d,i){
    var at=d.getAttribute('data-day'),k=0;if(at<day||at===day&&!had&&i)return;          // a visit before 2026-12-31 left the day and nothing else: that one is new only if it is still the newest, for it has grown
    d.querySelectorAll('li').forEach(function(li){if(at===day&&had.indexOf(' '+_nwKey(li)+' ')>=0)return;li.classList.add('fresh');k++;fresh.push((li.querySelector('b')||li).textContent);});
    if(k){d.classList.add('is-new');n+=k;}});
  if(!n)return;
  ho.querySelectorAll('.nw-c,.nw-n,.nw-w>li').forEach(function(e){
    var t=e.querySelector('b'),who=t?'':e.querySelector('.nw-pl').textContent;
    if(e.getAttribute('data-day')>=day&&fresh.some(function(x){return t?x===t.textContent:x.indexOf(who)===0;}))e.classList.add('is-new');});
  document.getElementById('nw-since').innerHTML="<button type='button' onclick=\"nwPage('new')\">"+n+(n===1?' change':' changes')+' since your last visit</button>';
  nwShow();}
var _navRestoring=false;function _hpush(h){if(_navRestoring||location.hash===h)return;history.pushState(null,'',h);}function _canonh(h){return (h.lastIndexOf('#h-',0)===0&&h.indexOf('/')<0&&_heroMode!=='qm')?h+'/'+_heroMode:h.replace(/^(#h-[^\/]+)\/qm$/,'$1');}function _focusTop(){var a=document.activeElement;if(a&&a!==document.body&&a.getClientRects&&a.getClientRects().length)return;if(!document.body.scrollIntoView)return;var _x=window.pageXOffset,_y=window.pageYOffset;document.body.scrollIntoView({block:'start'});window.scrollTo(_x,_y);}function _nav(a,mid,tid){_navRestoring=true;try{if(mid){var m=document.getElementById(mid);if(m)m.click();}var t=document.getElementById(tid);if(t)t.click();}finally{_navRestoring=false;}_hpush(_canonh(a.getAttribute('href')));_focusTop();}var _NAVMODE={p:'mode-players',h:'mode-heroes',m:'mode-maps'};function _pgo(ps,to){var mb=document.getElementById('mode-players');_navRestoring=true;try{if(mb)mb.click();}finally{_navRestoring=false;}showPlayer(ps,to);_focusTop();}function _mgo(h){var mb=document.getElementById('mode-maps');_navRestoring=true;try{if(mb)mb.click();}finally{_navRestoring=false;}atRoute(h);_focusTop();}addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a.dlink'):null;if(!a)return;var h=a.getAttribute('href')||'';if(h.charAt(0)!=='#'||h.charAt(2)!=='-')return;var k=h.charAt(1),mid=_NAVMODE[k];if(!mid)return;e.preventDefault();if(k==='p'){var _sg=h.slice(3).split('/');_pgo(_pdec(_sg[0]),(_sg.length>1&&_sg[_sg.length-1]==='trophies')?'trophies':'');return;}if(k==='m'){_mgo(h);return;}var _hs=h.slice(3).split('/');if(_hs[1]&&_hs[1]!==_heroMode){_heroMode=_hs[1]==='comp'?'comp':'qm';_allCrowns(_heroMode);}_nav(a,mid,'tab-'+_hs[0]);});var _pm0=document.getElementById('players-mode'),_defPlr=_pm0?_pm0.getAttribute('data-active'):'';var _skipA=document.querySelector('a.skip-link');var _skipHash=(_skipA&&_skipA.getAttribute('href'))||'';function routeHash(){var h=location.hash;if(_skipHash&&h===_skipHash)return;if(h==='#p'||h==='#p/comp'){var mb=document.getElementById('mode-players');if(mb)mb.click();rosterOpen();showPlayerMode(h==='#p'?'qm':'comp');}else if(h.lastIndexOf('#p-',0)===0){var mb=document.getElementById('mode-players');if(mb)mb.click();var pm=h.slice(3).split('/');var ps=_pdec(pm[0]);if(!ensurePlayer(ps)&&_defPlr)ps=_defPlr;showPlayer(ps);var pl=(pm[1]==='comp')?'comp':'qm';if(document.getElementById('pp-'+ps+'-view-'+pl)){showPlayerMode(pl);}if(pm.length>1&&pm[pm.length-1]==='trophies')_ptrophy(ps);}else if(h==='#m'||h==='#m/comp'||h.lastIndexOf('#m-',0)===0){var mb=document.getElementById('mode-maps');if(mb)mb.click();atRoute(h);}else if(h.lastIndexOf('#h-',0)===0){var mb=document.getElementById('mode-heroes');if(mb)mb.click();var hp=h.slice(3).split('/');var b=document.getElementById('tab-'+hp[0]);if(b)b.click();else heroHome();if(b){var hl=(hp[1]==='comp')?'comp':'qm';var hn=document.getElementById('panel-'+b.id.slice(4));var hv=hn?hn.querySelector(".viewtoggle:not(.charttoggle) [data-m='"+hl+"']"):null;if(hv)hv.click();else if(_heroMode!==hl){_heroMode=hl;_allCrowns(hl);}}}else if(h==='#l'||h.lastIndexOf('#l/',0)===0){var mb=document.getElementById('mode-leaderboard');if(mb)mb.click();crRoute(h);}else if(h.lastIndexOf('#fg/',0)===0){var gmb=document.getElementById('mode-hall');if(gmb)gmb.click();var gp=h.slice(4).split('/'),gw='';if(gp.length>1){try{gw=decodeURIComponent(gp[1]);}catch(e){gw='';}}if(typeof hofOpenGame==='function')hofOpenGame(gp[0],gw,gp[2]||'');}else if(h==='#f'||h.lastIndexOf('#f/',0)===0||h.lastIndexOf('#fb/',0)===0){var mb=document.getElementById('mode-hall');if(mb)mb.click();if(typeof _hofSBClose==='function')_hofSBClose(true);hofRoute(h);}else if(h==='#t'||h.lastIndexOf('#t-',0)===0||h.lastIndexOf('#tp-',0)===0){var mb=document.getElementById('mode-teammates');if(mb)mb.click();mtRoute(h);}else if(h==='#c'){var mb=document.getElementById('mode-changelog');if(mb)mb.click();}else{var mb=document.getElementById('mode-heroes');if(mb)mb.click();var hl=(h==='#h/comp')?'comp':'qm';if(_heroMode!==hl){_heroMode=hl;_allCrowns(hl);}heroHome();}}function _clogSeen(){var b=document.getElementById('mode-changelog');if(!b)return;b.classList.remove('clog-new');try{localStorage.setItem('mrpr-clog-seen',b.getAttribute('data-latest')||'');}catch(e){/* no storage: the dot returns next visit */}nwSaw();}(function(){var b=document.getElementById('mode-changelog');if(!b)return;var s='';try{s=localStorage.getItem('mrpr-clog-seen')||'';}catch(e){/* no storage: show the dot */}if((b.getAttribute('data-latest')||'')>s)b.classList.add('clog-new');nwNew(s);})();if(window.SITE_NAV)SITE_NAV.install();(function(){var b=document.querySelector('.topbar'),y=window.pageYOffset,run=0,own=false;if(!b)return;['touchmove','wheel'].forEach(function(e){document.addEventListener(e,function(){own=true;},{passive:true});});['click','keydown'].forEach(function(e){document.addEventListener(e,function(){own=false;},true);});window.addEventListener('scroll',function(){var n=window.pageYOffset,d=n-y;y=n;if(n<90){b.classList.remove('slim');run=0;return;}if(!own||!d)return;run=(d>0)===(run>0)?run+d:d;if(run>24)b.classList.add('slim');else if(run<-24)b.classList.remove('slim');},{passive:true});})();window.addEventListener('popstate',function(){var sbl=window._hofSBLast||null;_navRestoring=true;try{routeHash();}finally{_navRestoring=false;}if(window._hofLate)_hofCame();_focusTop();var hb=window._hofSBBack||(sbl&&!window._hofSBLast&&!document.querySelector('.sb-backdrop')?sbl:null);if(hb){window._hofSBBack=null;hb=_hofSBSame(hb);try{hb.focus({preventScroll:true});}catch(e){}}});if(location.hash&&!(window.SITE_NAV&&SITE_NAV.left)){_navRestoring=true;try{routeHash();}finally{_navRestoring=false;}_focusTop();}if(window.SITE_NAV&&SITE_NAV.after)SITE_NAV.after();if(window._heroLoadInit)_heroLoadInit();