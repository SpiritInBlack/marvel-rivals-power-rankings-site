window.RIVALS_TPL={"layout":{"colorscale":{"diverging":[[0,"#FF8FB1"],[0.5,"#afafaf"],[1,"#7CE7B0"]],"sequential":[[0,"#1b1b1b"],[0.4,"#b07cff"],[0.7,"#FF8FB1"],[1,"#ffd166"]],"sequentialminus":[[0,"#ffd166"],[0.3,"#FF8FB1"],[0.6,"#b07cff"],[1,"#1b1b1b"]]},"colorway":["#7CC4FF","#FF8FB1","#7CE7B0","#ffd166","#b07cff"],"font":{"color":"#cccccc","family":"InterMRPR, system-ui, 'Segoe UI', Arial, sans-serif","size":12},"hoverlabel":{"bgcolor":"#1e1e1e","bordercolor":"#414141","font":{"color":"#e9e9e9","family":"InterMRPR, system-ui, 'Segoe UI', Arial, sans-serif","size":12}},"modebar":{"activecolor":"#e9e9e9","bgcolor":"rgba(0,0,0,0)","color":"#929292"},"paper_bgcolor":"rgba(0,0,0,0)","plot_bgcolor":"rgba(0,0,0,0)","polar":{"angularaxis":{"gridcolor":"#414141","linecolor":"#2f2f2f"},"bgcolor":"rgba(0,0,0,0)","radialaxis":{"gridcolor":"#414141","linecolor":"#2f2f2f"}},"xaxis":{"gridcolor":"#2f2f2f","linecolor":"#2f2f2f","tickcolor":"#2f2f2f","zerolinecolor":"#414141"},"yaxis":{"gridcolor":"#2f2f2f","linecolor":"#2f2f2f","tickcolor":"#2f2f2f","zerolinecolor":"#414141"}}};window.RIVALS_TOK={"good":"#7CE7B0","gold":"#ffd166","vanguard":"#7CC4FF","duelist":"#FF8FB1","borderhi":"#414141","muted":"#afafaf"};
function numpos(tbl){var rs=tbl.tBodies[0].rows,on=_podOn(tbl),k=0;
  for(var i=0;i<rs.length;i++){
    var c=rs[i].querySelector('.pos');if(c&&!c.querySelector('.nopos')){k++;c.textContent=k;_podium(c,k,on);}}}
function _podium(c,n,on){c.classList.remove('m1','m2','m3');if(on&&n>=1&&n<=3)c.classList.add('m'+n);}
function _podOn(t){return t.hasAttribute('data-col')&&!t.classList.contains('wrtbl')
  &&!(t.closest&&t.closest('.instabs'));}   // nor in More insights' card (2026-10-05): see below
function heroTableDecorate(t){
  if(!t||!t.tBodies||!t.tBodies[0])return;
  var rows=t.tBodies[0].rows,best={},who={},i,j,c,m,p,
      lead=!t.classList.contains('wrtbl')&&rows.length>1,on=_podOn(t);          // one alone leads nobody
  for(i=0;i<rows.length;i++){var cs=rows[i].cells;
    for(j=0;j<cs.length;j++){c=cs[j];c.classList.remove('lead');
      if(!c.classList.contains('barcell'))continue;
      m=/\bp(\d+)-(\d)\b/.exec(c.className);
      if(m)p=+m[1]+m[2]/10;else{p=parseFloat(c.style.getPropertyValue('--pct'));if(isNaN(p))continue;}
      if(!(j in best)||p>best[j]){best[j]=p;who[j]=[c];}else if(p===best[j])who[j].push(c);}
    var pos=rows[i].querySelector('.pos');if(pos)_podium(pos,+pos.textContent,on);}
  if(lead)for(j in who)for(i=0;i<rows.length;i++){c=rows[i].cells[j];
    if(c&&c.classList.contains('barcell')&&c.textContent===who[j][0].textContent)c.classList.add('lead');}
}
function heroTablesDecorate(root){
  if(!root||!root.querySelectorAll)return;
  var ts=root.querySelectorAll('.htabs:not(.instabs):not(.ptabs) table.srt-table');
  for(var i=0;i<ts.length;i++)heroTableDecorate(ts[i]);
}
function _cellHay(el) {
  if (el.nodeType === 1 && el.getAttribute('data-nofilter') !== null) return "";
  var s = "";
  for (var n = el.firstChild; n; n = n.nextSibling) {
    if (n.nodeType === 3) s += n.nodeValue;
    else if (n.nodeType === 1) s += _cellHay(n);
  }
  return s;
}
function _filterHay(row, cix) {
  var s = "";
  for (var j = 0; j < cix.length; j++) {
    var c = row.cells[cix[j]]; if (!c) continue;
    s += " " + (c.querySelector && c.querySelector('[data-nofilter]') ? _cellHay(c) : c.textContent);
  }
  return s;
}
function roleHit(row,ro){
  if(!ro)return true;
  var rr=row.getAttribute('data-role');
  return !rr||rr===ro;
}
function _detSet(det,want){
  if(det.open===want)return;
  det._fprog=(det._fprog||0)+1;
  det.open=want;
}
function filterTable(inp){
  var d=document.getElementById(inp.getAttribute('data-target')); if(!d)return;
  var q=inp.value.trim().toLowerCase();
  var ro=d.getAttribute('data-rolefilter')||''; // one role alone (filterRole)
  var cix=[],_fc=inp.getAttribute('data-filtercols');
  if(_fc){var _p=_fc.split(',');for(var _i=0;_i<_p.length;_i++){var _n=parseInt(_p[_i],10);
    if(!isNaN(_n))cix.push(_n);}}
  d.classList.toggle('filtering',!!q||!!ro);
  var tbls=d.querySelectorAll('table');
  var shown=0,total=0;
  for(var t=0;t<tbls.length;t++){
    var vis=tbls[t].offsetParent!==null||d.offsetParent===null,rs=tbls[t].tBodies[0].rows;
    var tcix=cix,_tfc=tbls[t].getAttribute('data-filtercols');
    if(_tfc!==null){tcix=[];var _tp=_tfc.split(',');
      for(var _j=0;_j<_tp.length;_j++){var _tn=parseInt(_tp[_j],10);if(!isNaN(_tn))tcix.push(_tn);}}
    for(var i=0;i<rs.length;i++){
      var hay=tcix.length?_filterHay(rs[i],tcix):rs[i].textContent;
      var hit=(!q||hay.toLowerCase().indexOf(q)>=0)
              &&roleHit(rs[i],ro);
      rs[i].style.display=hit?'':'none';
      if(vis){total++;if(hit)shown++;}
    }
    numpos(tbls[t]);
    var _anyHit=false,_rs2=tbls[t].tBodies[0].rows;
    for(var _k=0;_k<_rs2.length;_k++)if(_rs2[_k].style.display!=='none'){_anyHit=true;break;}
    if(tbls[t].tHead)tbls[t].tHead.style.display=((q||ro)&&!_anyHit)?'none':'';
    var _det=tbls[t].closest?tbls[t].closest('details'):null;
    if(_det&&!d.contains(_det))_det=null;
    if(_det){
      var _sm=_det.querySelector('summary[data-flabel]');
      if(_sm&&_sm.parentNode===_det){
        var _fl=_sm.getAttribute('data-flabel');
        if(q||ro){
          var _sn=0;for(var _s2=0;_s2<rs.length;_s2++)if(rs[_s2].style.display!=='none')_sn++;
          _sm.textContent=_sn+' of '+rs.length+' '+_fl;
        }else _sm.textContent=rs.length+' '+_fl;
      }
    }
    if(_det){
      if(q){
        if(_det.getAttribute('data-fhold')===null&&_det.open!==_anyHit){
          if(_det.getAttribute('data-fbase')===null)
            _det.setAttribute('data-fbase',_det.open?'open':'closed');
          _detSet(_det,_anyHit);
        }
      }else{
        var _b=_det.getAttribute('data-fbase');
        if(_b!==null)_detSet(_det,_b==='open');
        _det.removeAttribute('data-fbase');_det.removeAttribute('data-fhold');
      }
    }
  }
  var n=document.getElementById(inp.id+'-count');
  if(n)n.textContent=(q||ro)?shown+' of '+total:'';
  var es=document.getElementById(inp.id+'-empty');
  var _chip=!!ro&&!(shown&&!q);
  if((q||_chip)&&(shown===0||_chip)){
    if(!es){es=document.createElement('p');es.id=inp.id+'-empty';es.className='sec-note';
      var anchor=d.querySelector('.tbl-scroll');
      if(anchor&&anchor.parentNode===d)d.insertBefore(es,anchor);
      else if(anchor&&anchor.parentNode&&anchor.parentNode.parentNode===d)d.insertBefore(es,anchor.parentNode);
      else d.appendChild(es);}
    var parts=(ro?ro+' ':'')+(d.getAttribute('data-rownoun')||'heroes'),_clr=' — clear the '+(q&&ro?'filters':'filter')+' to see every row.';
    if(shown===0)
      es.textContent=q?('No '+(ro?parts+' match':'rows match')+' “'+inp.value.trim()+'”'+_clr)
                    :('No '+parts+' in this mode'+_clr);
    else
      es.textContent='Showing '+shown+' of '+total+' '+parts
                     +(q?(' matching “'+inp.value.trim()+'”'):'')
                     +_clr;
    es.style.display='';
  }else if(es){es.style.display='none';}
  markTableOverflow();
}
function filterRole(btn){
  var d=document.getElementById(btn.getAttribute('data-target')); if(!d)return;
  var want=btn.getAttribute('data-role'),cur=d.getAttribute('data-rolefilter')||'';
  var next=(cur===want)?'':want;
  d.setAttribute('data-rolefilter',next);
  var chips=btn.parentNode.querySelectorAll('[data-role]');
  for(var i=0;i<chips.length;i++){var on=chips[i].getAttribute('data-role')===next;
    chips[i].setAttribute('aria-pressed',on?'true':'false');chips[i].classList.toggle('on',on);}
  var f=d.querySelector('.tbl-filter input');
  filterTable(f||_chipOnlyInput(d));
}
function _chipOnlyInput(d){
  return {value:'',id:d.id,getAttribute:function(a){return a==='data-target'?d.id:null;}};
}
function _loadIx(tb){
  var rs=tb.rows,fresh=true;
  for(var i=0;i<rs.length;i++){if(rs[i]._srtIx!==undefined){fresh=false;break;}}
  if(fresh)for(var j=0;j<rs.length;j++)rs[j]._srtIx=j;
  return function(r){return r._srtIx===undefined?1e9:r._srtIx;};
}
function sortTable(id, col){
  var tbl=document.getElementById(id), tb=tbl.tBodies[0];
  var ix=_loadIx(tb);
  var rows=Array.prototype.slice.call(tb.rows).filter(function(r){return !r.classList.contains('tm-detail');});
  var cur=(tbl.getAttribute('data-col')==col)?tbl.getAttribute('data-dir'):null;
  var sk=(document.documentElement.getAttribute('data-scale')==='score'&&rows.length&&rows[0].cells[col]
          &&rows[0].cells[col].hasAttribute('data-sort-sc'))?'data-sort-sc':'data-sort';
  function key(r){var k=r.cells[col].getAttribute(sk);return k===null?r.cells[col].textContent:k;}
  var names=0,first;rows.forEach(function(r){var k=(''+key(r)).trim();if(k!=='')names+=isNaN(parseFloat(k))?1:-1;});
  first=names>0?'asc':'desc';
  var asc=cur?cur==='desc':first==='asc';
  rows.sort(function(a,b){
    var ax=key(a), bx=key(b);
    var av=names>0?NaN:parseFloat(ax), bv=names>0?NaN:parseFloat(bx), r;
    if(!isNaN(av)||!isNaN(bv)){          // numeric column: non-numbers (blanks) sink to the bottom
      if(isNaN(av))return 1; if(isNaN(bv))return -1; r=av-bv;
    }else{                               // text column: case-insensitive alphabetical
      ax=(''+ax).trim().toLowerCase(); bx=(''+bx).trim().toLowerCase();
      if(ax===''&&bx!=='')return 1; if(bx===''&&ax!=='')return -1;
      r=ax<bx?-1:(ax>bx?1:0);
    }
    if(r===0)return ix(a)-ix(b);
    return asc?r:-r;
  });
  rows.forEach(function(r){tb.appendChild(r);});
  tbl.setAttribute('data-col',col); tbl.setAttribute('data-dir',asc?'asc':'desc');
  numpos(tbl);                          // renumber the position column to the new order
  for(var ri=0;ri<rows.length;ri++){var cs=rows[ri].cells;
    for(var ci=0;ci<cs.length;ci++)cs[ci].classList.toggle('sorted',ci===col);}
  var ths=tbl.tHead.rows[0].cells;
  for(var i=0;i<ths.length;i++){if(!ths[i].classList.contains('srt'))continue;
    var s=ths[i].querySelector('.ind'); if(s)s.textContent=''; ths[i].setAttribute('aria-sort','none');}
  var ind=ths[col].querySelector('.ind'); if(ind)ind.textContent=asc?' ▲':' ▼';
  ths[col].setAttribute('aria-sort',asc?'ascending':'descending');
}
function ovf1(w){if(w&&w.parentNode){w.parentNode.classList.toggle('ovf',(w.scrollWidth-w.clientWidth-w.scrollLeft)>1);
    _ovl(w);}
  if(w&&w.classList&&w.classList.contains('tbl-wrap')){_wrapKbd(w);_wrapSortCue(w);}}
var _ovlRange=null;
function _ovl(w){var p=w.parentNode,fw=0,i,j,st=0,hs,pr,b,rs,c,r,vis,cut;
  if(w.scrollLeft>1){hs=w.querySelectorAll('thead th');pr=p.getBoundingClientRect();
    for(i=0;i<hs.length&&i<2;i++)if(getComputedStyle(hs[i]).position==='sticky')
      st=Math.max(st,hs[i].getBoundingClientRect().right-pr.left);
    for(i=2;i<hs.length;i++){b=hs[i].getBoundingClientRect();
      if(b.right-pr.left<=st+1)continue;          // wholly under the pinned columns
      if(b.left-pr.left>=st-1)break;              // starts clear of the edge: nothing is cut
      vis=b.right-pr.left-st;cut=false;rs=w.querySelectorAll('tbody tr');
      _ovlRange=_ovlRange||document.createRange();
      for(j=0;j<rs.length&&!cut;j++){c=rs[j].cells[i];if(!c||!c.offsetParent)continue;
        _ovlRange.selectNodeContents(c);r=_ovlRange.getBoundingClientRect();
        cut=r.width>0&&r.left-pr.left<st-.5&&r.right-pr.left>st+.5;}
      if(cut)fw=vis;
      break;}
    p.style.setProperty('--stick',st+'px');p.style.setProperty('--fadew',fw+'px');}
  p.classList.toggle('ovl',fw>0);}
function _wrapSortCue(w){
  if(!w)return;
  if((w.scrollWidth-w.clientWidth)<=1)return;                // nothing is off-screen, or hidden
  var tb=w.querySelector('table.srt-table'); if(!tb)return;
  var col=tb.getAttribute('data-col'); if(col===null)return; // no declared sort
  if(tb.getAttribute('data-sortcue')===col)return;           // already handled for THIS column
  var th=tb.querySelector("thead th[data-col='"+col+"']"); if(!th)return;
  tb.setAttribute('data-sortcue',col);
  if(w.scrollLeft>0)return;                                  // the reader is driving; leave it
  var wr=w.getBoundingClientRect(),tr=th.getBoundingClientRect();
  var hs=tb.querySelectorAll('thead th'),stick=0,i,cs;
  for(i=0;i<hs.length&&i<2;i++){
    cs=getComputedStyle(hs[i]);
    if(cs.position==='sticky')stick=Math.max(stick,hs[i].getBoundingClientRect().right-wr.left);
  }
  var left=wr.left+stick,usable=wr.right-left,max=w.scrollWidth-w.clientWidth,target;
  var ind=th.querySelector('.ind');
  if(tr.width<=usable){
    var over=tr.right-wr.right;
    if(over<=1)return;                                       // already fully visible
    target=w.scrollLeft+over+Math.max(0,Math.min(12,usable-tr.width));
  }else{
    if(!ind)return;                                          // no cue to aim at; leave it alone
    var ir=ind.getBoundingClientRect();
    if(ir.right<=wr.right-1&&ir.left>=left-1)return;          // the cue is already on screen
    target=w.scrollLeft+(ir.right-wr.right)+8;
  }
  target=Math.max(0,Math.min(max,target));
  if(Math.abs(target-w.scrollLeft)<=1)return;
  w.scrollLeft=target;
}
function _wrapKbd(w){
  var over=(w.scrollWidth-w.clientWidth)>1;
  if(over===(w.getAttribute('tabindex')==='0'))return;      // already in the right state
  if(over){
    var tb=w.querySelector('table'),lab=tb&&tb.getAttribute('aria-label');
    w.setAttribute('tabindex','0');w.setAttribute('role','group');
    w.setAttribute('aria-label',(lab?lab+' — ':'')+'scrollable table');
  }else{
    w.removeAttribute('tabindex');w.removeAttribute('role');w.removeAttribute('aria-label');
  }
}
function ovfy1(w){if(w&&w.parentNode)w.parentNode.classList.toggle('ovfy',(w.scrollHeight-w.clientHeight-w.scrollTop)>1);}
function markTableOverflow(){
  var ws=document.getElementsByClassName('tbl-wrap');
  for(var i=0;i<ws.length;i++)ovf1(ws[i]);
  ws=document.getElementsByClassName('tabbar');
  for(i=0;i<ws.length;i++){ovf1(ws[i]);ovfy1(ws[i]);}
  swipeBars();
}
var SWIPES='.tbl-wrap,.mt-sz,.hx-tiles,.hb-tl,.tu-lens,.kgrid,.kfilt,.kgsc,.kforms,.pf-duos,.ps-tiles,.lb-census,.nw-bs,.hl-picks,.at-g,.gmap-wrap,.mt-ss';
var _swSeen=window.ResizeObserver?new ResizeObserver(function(es){for(var i=0;i<es.length;i++)_swBar(es[i].target);}):null;
function swipeBars(){
  var ws=document.querySelectorAll(SWIPES);
  for(var i=0;i<ws.length;i++){if(_swSeen&&!ws[i]._sw){ws[i]._sw=1;_swSeen.observe(ws[i]);}_swBar(ws[i]);}}
function _swBar(w){
  var b=w._bar;
  if(!w.clientWidth){if(b&&b.offsetParent)b.hidden=true;return;}
  if(!(w.scrollWidth-w.clientWidth>8&&w.offsetHeight-w.clientHeight<5)){if(b)b.hidden=true;return;}
  if(!b){
    b=w._bar=document.createElement('i');b.className='swb';b.setAttribute('aria-hidden','true');b.appendChild(document.createElement('b'));
    b.addEventListener('pointerdown',function(e){
      var all=b.getBoundingClientRect(),t=b.firstChild.getBoundingClientRect(),at=e.clientX>=t.left&&e.clientX<=t.right?e.clientX-t.left:t.width/2;
      function go(x){w.scrollLeft=(x-at-all.left)/(all.width-t.width)*(w.scrollWidth-w.clientWidth);}
      e.preventDefault();b.setPointerCapture(e.pointerId);go(e.clientX);
      b.onpointermove=function(m){go(m.clientX);};b.onpointerup=b.onpointercancel=function(){b.onpointermove=null;};});
    (w.parentNode.classList.contains('tbl-scroll')?w.parentNode:w).insertAdjacentElement('afterend',b);}
  b.hidden=false;_swAt(w);}
function _swAt(w){
  var b=w._bar;if(!b||b.hidden)return;
  var part=w.clientWidth/w.scrollWidth,t=b.firstChild;
  t.style.width=(100*part).toFixed(2)+'%';t.style.left=(100*(1-part)*Math.min(1,Math.max(0,w.scrollLeft/(w.scrollWidth-w.clientWidth)))).toFixed(2)+'%';}
function fitRadar(gd){
  if(!gd||!window.Plotly)return;
  var m=(innerWidth<=640)?'m':'d';
  if(gd._rmode!==m){
    gd._rmode=m; gd._sfitKey=null;
    var p=Plotly.relayout(gd, m==='m'
      ? {'polar.domain.x':[0,1],'margin.l':80,'margin.r':80,'legend.orientation':'h','legend.x':0.5,'legend.xanchor':'center','legend.y':-0.12,'legend.yanchor':'top',
         'legend2.xref':'container','legend2.yref':'container','legend2.x':0,'legend2.y':1,'legend2.yanchor':'top'}
      : {'polar.domain.x':[0,0.62],'margin.l':130,'margin.r':16,'legend.orientation':'v','legend.x':0.80,'legend.xanchor':'left','legend.y':1,'legend.yanchor':'top',
         'legend2.xref':'paper','legend2.yref':'paper','legend2.x':0.80,'legend2.y':1,'legend2.yanchor':'bottom'});
    if(m==='m'&&p&&p.then){p.then(function(){fitSpokes(gd,0);});return;}
  }
  if(m==='m')fitSpokes(gd,0);
}
var SPOKE_PAD=4,        // clearance to leave between the longest label and the svg edge
    SPOKE_MIN=8,        // never collapse a margin entirely -- the polygon would touch the edge
    SPOKE_PLOT_MIN=100, // ...and never squeeze the polar below this, however long the label
    SPOKE_M0=80;        // the phone branch's opening margins -- keep IDENTICAL to fitRadar's pair
function _spokeSlack(gd){
  var svg=gd.querySelector('svg.main-svg'); if(!svg)return null;
  var sr=svg.getBoundingClientRect(); if(!sr.width)return null;
  var ts=gd.querySelectorAll('.angularaxistick text'); if(!ts.length)return null;
  var L=1e9,R=1e9,i,r,any=false;
  for(i=0;i<ts.length;i++){
    r=ts[i].getBoundingClientRect(); if(!r.width)continue;
    any=true; L=Math.min(L,r.left-sr.left); R=Math.min(R,sr.right-r.right);
  }
  return any?{L:L,R:R,w:sr.width}:null;
}
function fitSpokes(gd,pass){
  if(!gd||!window.Plotly||!gd.layout||!gd.layout.margin)return;
  if(!pass){
    if(gd._sfitBusy)return;
    var s0=_spokeSlack(gd); if(!s0)return;
    var key='m:'+Math.round(s0.w);
    if(gd._sfitKey===key)return;                 // already fitted at this svg width
    gd._sfitKey=key;
    var mg0=gd.layout.margin;
    if((mg0.l!==SPOKE_M0||mg0.r!==SPOKE_M0)&&gd._sfitReset!==key){
      gd._sfitReset=key;
      var p0=Plotly.relayout(gd,{'margin.l':SPOKE_M0,'margin.r':SPOKE_M0});
      if(p0&&p0.then){p0.then(function(){gd._sfitKey=null;fitSpokes(gd,0);});return;}
    }
  }
  var s=_spokeSlack(gd); if(!s){gd._sfitBusy=false;return;}
  if(s.L>=SPOKE_PAD&&s.R>=SPOKE_PAD){gd._sfitBusy=false;return;}   // both sides clear: nothing to do
  if(pass>=3){gd._sfitBusy=false;return;}
  var mg=gd.layout.margin,l=mg.l,r=mg.r;
  var grow=Math.max(0,Math.ceil(2*SPOKE_PAD-(s.L+s.R)));           // widen both margins by grow/2 each
  var room=Math.max(0,(s.w-SPOKE_PLOT_MIN)-(l+r));
  grow=Math.min(grow,room);
  var nl=l+grow/2,nr=r+grow/2,dl=s.L+grow/2,dr=s.R+grow/2;
  var shift=(dr-dl)/2;                                             // equalize the two sides 1:1
  nl=Math.round(Math.max(SPOKE_MIN,nl+shift));
  nr=Math.round(Math.max(SPOKE_MIN,nr-shift));
  if(Math.abs(nl-l)<1&&Math.abs(nr-r)<1){gd._sfitBusy=false;return;}
  gd._sfitBusy=true;
  var q=Plotly.relayout(gd,{'margin.l':nl,'margin.r':nr});
  if(q&&q.then)q.then(function(){fitSpokes(gd,(pass||0)+1);});
  else gd._sfitBusy=false;
}
var _assetQ={};
function loadAsset(path,done){
  var q=_assetQ[path];if(q){q.push(done);return;}
  q=_assetQ[path]=[done];
  var end=function(){delete _assetQ[path];for(var i=0;i<q.length;i++)if(q[i])q[i]();};
  (function ask(last){
    var s=document.createElement('script');
    s.src=(window.ASSET_BASE||'')+'assets/'+path+(window.ASSET_V?'?v='+window.ASSET_V:'');
    s.onload=end;s.onerror=last?end:function(){setTimeout(ask,400,true);};
    document.head.appendChild(s);
  })();
}
function needPlotly(){
  if(window.Plotly||needPlotly.on)return;needPlotly.on=1;
  var h=document.documentElement,t=document.getElementById('plotly-src'),s=document.createElement('script');
  var done=function(){h.classList.remove('plotly-wait');if(window.Plotly)fitRadars();else needPlotly.on=0;};
  var inline=function(){var n=document.createElement('script');n.textContent=t.textContent;h.appendChild(n);done();};
  h.classList.add('plotly-wait');
  if(t){try{s.src=URL.createObjectURL(new Blob([t.textContent],{type:'text/javascript'}));}catch(e){inline();return;}}
  else s.src=(window.ASSET_BASE||'')+'assets/plotly.min.js';
  s.onload=done;s.onerror=t?inline:done;document.head.appendChild(s);
}
function drawFig(gd){
  if(!gd||gd.classList.contains('drawn'))return;
  if(!window.Plotly){needPlotly();return;}
  if(document.fonts&&document.fonts.status==='loading'&&!drawFig._late){
    if(!drawFig._held){drawFig._held=1;
      var go=function(){if(!drawFig._held)return;drawFig._held=0;fitRadars();};
      document.fonts.ready.then(go);
      setTimeout(function(){if(drawFig._held){drawFig._late=1;go();}},1500);}
    return;}
  var sp=document.getElementById(gd.id+'-spec');
  if(!sp)return;
  var spec;
  try{spec=JSON.parse(sp.textContent);}catch(e){return;}
  gd.classList.add('drawn');
  try{Plotly.newPlot(gd,spec.data,spec.layout,{displayModeBar:false,responsive:true});}
  catch(e){gd.classList.remove('drawn');console.error(e);return;}
  sp.parentNode.removeChild(sp);
  if(gd.on&&gd.closest){
    var _rwrap=gd.closest('.radarwrap');
    if(_rwrap&&_rwrap.id&&gd.closest('.radarpane')){
      if(window.radarFocus)radarFocus(gd);
      gd.on('plotly_legendclick',function(ev){return window.radarPick?radarPick(gd,ev.curveNumber):false;});
      gd.on('plotly_legenddoubleclick',function(){return false;});
      gd.on('plotly_restyle',function(){
        if(window.radarFocus)radarFocus(gd);
        if(window.syncRadarAll)syncRadarAll(_rwrap.id.replace(/radarwrap$/,''));});
    }
  }
  if(gd.id.indexOf('-scatter-')>0&&gd.on){
    rolemapTokens(gd);
    gd.on('plotly_afterplot',function(){rolemapTokens(gd);});
    gd.on('plotly_click',function(d){
      var pt=d&&d.points&&d.points[0],s=pt&&pt.customdata&&pt.customdata[3];
      var t=s&&document.getElementById('tab-'+s);if(t)t.click();});
    gd.on('plotly_hover',function(d){var dr=gd.querySelector('.nsewdrag');if(dr)dr.style.cursor='pointer';
      _rmLoupe(gd,d);});
    gd.on('plotly_unhover',function(){var dr=gd.querySelector('.nsewdrag');if(dr)dr.style.cursor='';
      _rmLoupe(gd,null);});
  }
}
var _RM_TOK={};
function _rmIconSrc(hs){
  var el=document.createElement('i');el.className='hi hi-'+hs;
  el.style.cssText='position:absolute;left:-9999px;top:0';document.body.appendChild(el);
  var bg=getComputedStyle(el).backgroundImage;el.parentNode.removeChild(el);
  var m=/^url\(\s*(['"]?)(.*)\1\s*\)$/.exec(bg||'');return m?m[2]:'';
}
function _rmToken(hs,done){
  var t=_RM_TOK[hs];
  if(typeof t==='string'){done(t);return;}
  if(t){t.push(done);return;}                 // already baking: queue behind it
  var src=_rmIconSrc(hs);if(!src){_RM_TOK[hs]='';done('');return;}
  _RM_TOK[hs]=[done];
  var img=new Image(),fin=function(uri){var q=_RM_TOK[hs];_RM_TOK[hs]=uri;for(var i=0;i<q.length;i++)q[i](uri);};
  img.onload=function(){try{
    var S=96,c=document.createElement('canvas');c.width=c.height=S;var x=c.getContext('2d');
    x.beginPath();x.arc(S/2,S/2,S/2,0,2*Math.PI);x.closePath();x.fillStyle='#2a2a2a';x.fill();x.clip();
    x.drawImage(img,-S*0.175,-S*0.06,S*1.35,S*1.35);fin(c.toDataURL('image/png'));}catch(e){fin('');}};
  img.onerror=function(){fin('');};img.src=src;
}
function _rmLoupe(gd,d){
  var old=gd.querySelector('.rm-loupe');if(old)old.parentNode.removeChild(old);
  var pt=d&&d.points&&d.points[0],cd=pt&&pt.customdata;if(!cd)return;
  var src=cd[4]&&_RM_TOK[cd[4]];if(typeof src!=='string'||!src)return;
  var xa=pt.xaxis,ya=pt.yaxis;if(!xa||!ya||!xa.l2p||!ya.l2p)return;
  var px=xa._offset+xa.l2p(pt.x),py=ya._offset+ya.l2p(pt.y);
  var mk=pt.data&&pt.data.marker||{},sz=Array.isArray(mk.size)?mk.size[pt.pointNumber]:mk.size;
  var r=(+sz||30)/2,below=py-r-104<0;
  var el=document.createElement('div');el.className='rm-loupe'+(below?' below':'');
  el.style.setProperty('--ring',(mk.line&&mk.line.color)||'#888');
  el.style.left=px+'px';el.style.top=(below?py+r+6:py-r-6)+'px';
  var im=document.createElement('img');im.alt='';im.src=src;
  var nm=document.createElement('b');nm.textContent=cd[0];
  el.appendChild(im);el.appendChild(nm);gd.appendChild(el);
}
function _rmFill(c){
  var h=String(c).replace('#','');if(h.length===3)h=h.replace(/(.)/g,'$1$1');
  if(!/^[0-9a-fA-F]{6}$/.test(h))return 'rgba(128,128,128,0.55)';
  return 'rgba('+parseInt(h.slice(0,2),16)+','+parseInt(h.slice(2,4),16)+','+parseInt(h.slice(4,6),16)+',0.55)';
}
function rolemapTokens(gd){
  var fl=gd&&gd._fullLayout;if(!fl||!gd.data||!window.Plotly)return;
  var xa=fl.xaxis,ya=fl.yaxis;if(!xa||!ya||!xa._m||!ya._m)return;
  var narrow=xa._length<440,idx=[],sizes=[],fills=[],imgs=[],miss=[],i,j;
  for(i=0;i<gd.data.length;i++){var tr=gd.data[i],cd=tr.customdata;if(!cd||!tr.x)continue;
    var D=(tr.meta==='this')?(narrow?34:42):(narrow?24:30),mk=tr.marker||{},fill=[],same=true;
    var disc=_rmFill((mk.line&&mk.line.color)||'');
    for(j=0;j<tr.x.length;j++){var hs=cd[j]&&cd[j][4],t=hs&&_RM_TOK[hs];
      var f=(!hs||t==='')?disc:'rgba(0,0,0,0)';fill.push(f);
      if(f!==(Array.isArray(mk.color)?mk.color[j]:mk.color))same=false;
      if(!hs)continue;
      if(typeof t!=='string'){miss.push(hs);continue;}
      if(t)imgs.push({source:t,xref:'x',yref:'y',x:tr.x[j],y:tr.y[j],xanchor:'center',yanchor:'middle',
                      sizex:D/Math.abs(xa._m),sizey:D/Math.abs(ya._m),sizing:'contain',layer:'below'});}
    if(mk.size!==D||!same){idx.push(i);sizes.push(D);fills.push(fill);}}
  if(idx.length){Plotly.restyle(gd,{'marker.size':sizes,'marker.color':fills},idx);return;}
  var an=fl.annotations||[],fs=narrow?10:13,upd={},nu=0;
  for(i=0;i<an.length;i++){if(an[i].xref==='paper'&&an[i].yref==='paper'&&an[i].font&&an[i].font.size!==fs){
    upd['annotations['+i+'].font.size']=fs;nu++;}}
  if(miss.length){var left=miss.length;
    for(i=0;i<miss.length;i++)_rmToken(miss[i],function(){if(--left===0)rolemapTokens(gd);});}
  var key=xa._m+'|'+ya._m+'|'+imgs.length;
  if(gd._rmKey!==key&&(imgs.length||(fl.images&&fl.images.length))){gd._rmKey=key;upd.images=imgs;nu++;}
  if(nu)Plotly.relayout(gd,upd);else _rmNames(gd);
}
function _rmNames(gd){
  var old=gd.querySelector('.rm-names');if(old)old.parentNode.removeChild(old);
  var fl=gd._fullLayout,xa=fl.xaxis,ya=fl.yaxis,ps=[],taken=[],i,j;
  for(i=0;i<gd.data.length;i++){var tr=gd.data[i],cd=tr.customdata;if(!cd||!tr.x)continue;
    for(j=0;j<tr.x.length;j++)ps.push({x:xa._offset+xa.l2p(tr.x[j]),y:ya._offset+ya.l2p(tr.y[j]),r:(+tr.marker.size||30)/2+1,n:String(cd[j][0]).replace(/ \(.*\)$/,''),me:tr.meta==='this'});}
  for(i=0;i<ps.length;i++){var p=ps[i];taken.push([p.x-p.r,p.y-p.r,p.x+p.r,p.y+p.r]);}
  function free(b){if(b[0]<xa._offset-4||b[2]>xa._offset+xa._length+4||b[1]<ya._offset-2||b[3]>ya._offset+ya._length+2)return false;
    for(var k=0;k<taken.length;k++){var t=taken[k];if(b[0]<t[2]&&b[2]>t[0]&&b[1]<t[3]&&b[3]>t[1])return false;}return true;}
  var box=document.createElement('div');box.className='rm-names';box.setAttribute('aria-hidden','true');gd.appendChild(box);
  var made=gd.querySelectorAll('.annotation-text-g rect.bg'),g=gd.getBoundingClientRect();
  for(i=0;i<made.length;i++){var q=made[i].getBoundingClientRect();if(q.width)taken.push([q.left-g.left,q.top-g.top,q.right-g.left,q.bottom-g.top]);}
  for(i=0;i<ps.length;i++){var o=ps[i];if(o.me)continue;
    var s=document.createElement('span');s.textContent=o.n;box.appendChild(s);var w=s.offsetWidth,h=s.offsetHeight,at=[[o.x-w/2,o.y+o.r],[o.x-w/2,o.y-o.r-h],[o.x+o.r+3,o.y-h/2],[o.x-o.r-3-w,o.y-h/2]];
    for(j=0;j<4;j++){var b=[at[j][0],at[j][1],at[j][0]+w,at[j][1]+h];if(free(b))break;}
    if(j===4){box.removeChild(s);continue;}
    s.style.left=b[0]+'px';s.style.top=b[1]+'px';taken.push(b);}
}
function drawLazyIn(root){
  if(!root)return;
  var els=root.querySelectorAll('.lazyfig:not(.drawn)');
  for(var i=0;i<els.length;i++){if(els[i].offsetParent!==null){
    try{drawFig(els[i]);}catch(e){console.error(e);}}}
}
function fitRadars(){drawLazyIn(document);
  var gs=document.querySelectorAll('.radarpane .js-plotly-plot');
  for(var i=0;i<gs.length;i++){if(gs[i].offsetParent!==null)fitRadar(gs[i]);}
  if(window.syncRadarAll){
    var ws=document.querySelectorAll('.radarwrap');
    for(var j=0;j<ws.length;j++){if(ws[j].id)syncRadarAll(ws[j].id.replace(/radarwrap$/,''));}
  }}
function _srtTh(el){return el&&el.closest?el.closest('th.srt'):null;}
function _srtFire(th){
  var tbl=th.closest('table'); if(!tbl)return;
  var col=th.getAttribute('data-col'); if(col===null)return;
  sortTable(tbl.id,+col);
}
addEventListener('click',function(e){var th=_srtTh(e.target);if(th)_srtFire(th);});
addEventListener('keydown',function(e){
  if(e.key!=='Enter'&&e.key!==' ')return;
  var th=_srtTh(e.target);if(!th)return;
  e.preventDefault();_srtFire(th);
});
(function(){var _late=[];
  function pass(){markTableOverflow();fitRadars();}
  function tick(){pass();
    for(var i=0;i<_late.length;i++)clearTimeout(_late[i]);
    _late=[setTimeout(pass,240),setTimeout(pass,800)];}
  function bind(){
  addEventListener('scroll',function(e){var t=e.target;if(!t||!t.classList)return;
    var isbar=t.classList.contains('tabbar');
    if(isbar||t.classList.contains('tbl-wrap'))ovf1(t);
    if(isbar)ovfy1(t);if(t._bar)_swAt(t);},{passive:true,capture:true});
  ['click','change'].forEach(function(k){addEventListener(k,function(){requestAnimationFrame(swipeBars);});});
  addEventListener('toggle',function(e){
    var el=e.target; if(!el||el.tagName!=='DETAILS'){return;}
    if(el._fprog){el._fprog--;}
    else if(el.closest&&el.closest('.filtering')){
      el.setAttribute('data-fbase',el.open?'open':'closed');
      el.setAttribute('data-fhold','1');
    }
    markTableOverflow();},{capture:true});
  addEventListener('resize',tick);addEventListener('load',tick);tick();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(tick);}
  if(document.readyState!=='loading')bind();else document.addEventListener('DOMContentLoaded',bind);})();

var _CROWN="<svg class='ic ic-crown' role='img' aria-label='crown'><use href='#i-crown'/></svg>";
var _CROWNTIE="<sup class='ctie' aria-hidden='true' title='A tie: the crown holder leads the runner-up "
  +"by under 0.3 Power Score points, too close for their games to separate them. The higher score keeps the crown.'>=</sup>";
var _CTIEKEY=" The <b>=</b> beside the crown marks a tie: a lead under 0.3 points.";
function _scale(){if(!_scale.v){var s=null;
  try{s=localStorage.getItem('mrpr-scale');}catch(e){/* no storage: the default scale */}
  _scale.v=s==='score'?'score':'pct';}return _scale.v;}
document.documentElement.setAttribute('data-scale',_scale());
function scalePct(v,mid,g){var z=(v-mid)/g,x=Math.abs(z)/Math.SQRT2,t=1/(1+0.3275911*x),
  e=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);
  return Math.min(99,Math.max(1,Math.round(50*(1+(z<0?-e:e)))));}
var _PFLOOR=" <span class='bprov chelp' title='A private profile: put together from the games we hold, so a floor and not a full career'>&#8225;</span>";
function setPressed(list,btn){
  for(var i=0;i<list.length;i++){var el=list[i],on=el===btn;el.classList.toggle('active',on);
    if(el.getAttribute('role')==='tab'){el.setAttribute('aria-selected',on?'true':'false');
      el.setAttribute('tabindex',on?'0':'-1');}
    else el.setAttribute('aria-pressed',on?'true':'false');}
}
function _gridRow(vis,cur,down){
  var r0=vis[cur].getBoundingClientRect(),cx=r0.left+r0.width/2,row=null,best=-1,bd=1e9,i,r,d;
  for(i=0;i<vis.length;i++){r=vis[i].getBoundingClientRect();
    if(down?r.top>r0.top+2:r.top<r0.top-2){if(row===null||(down?r.top<row:r.top>row))row=r.top;}}
  if(row===null)return -1;
  for(i=0;i<vis.length;i++){r=vis[i].getBoundingClientRect();
    if(Math.abs(r.top-row)<3){d=Math.abs(r.left+r.width/2-cx);if(d<bd){bd=d;best=i;}}}
  return best;
}
document.addEventListener('keydown',function(e){
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  var t=e.target;if(!t||!t.getAttribute||t.getAttribute('role')!=='tab'||!t.closest)return;
  var bar=t.closest("[role='tablist']");if(!bar)return;
  var all=bar.querySelectorAll("[role='tab']"),vis=[],i;
  for(i=0;i<all.length;i++)if(all[i].offsetParent!==null)vis.push(all[i]);
  var cur=vis.indexOf(t);if(cur<0)return;var nxt=-1,k=e.key;
  if(bar.getAttribute('data-nav')==='grid'){
    if(k==='ArrowRight')nxt=Math.min(cur+1,vis.length-1);
    else if(k==='ArrowLeft')nxt=Math.max(cur-1,0);
    else if(k==='ArrowDown'||k==='ArrowUp')nxt=_gridRow(vis,cur,k==='ArrowDown');
    else if(k==='Home')nxt=0;
    else if(k==='End')nxt=vis.length-1;
    if(nxt<0)return;
    e.preventDefault();vis[nxt].focus({preventScroll:true});
    if(typeof window._hpReveal==='function')window._hpReveal(vis[nxt]);
    return;
  }
  if(k==='ArrowRight'||k==='ArrowDown')nxt=(cur+1)%vis.length;
  else if(k==='ArrowLeft'||k==='ArrowUp')nxt=(cur-1+vis.length)%vis.length;
  else if(k==='Home')nxt=0;
  else if(k==='End')nxt=vis.length-1;
  if(nxt<0)return;
  e.preventDefault();vis[nxt].focus();vis[nxt].click();
});
var _VIEWS=['qm','comp'];
var _VSUF=['top','bot'];
function heroFront(p,mode,asked){
  var e=p.querySelectorAll('[data-fm]'),b=p.querySelectorAll('.viewtoggle:not(.charttoggle) .vbtn[data-m]'),i,on,a=document.activeElement;
  for(i=0;i<e.length;i++)e[i].hidden=e[i].getAttribute('data-fm')!==mode;
  for(i=0;i<b.length;i++){on=b[i].getAttribute('data-m')===asked;b[i].classList.toggle('active',on);b[i].setAttribute('aria-pressed',on?'true':'false');}
  if(a&&a.getAttribute&&a.getAttribute('data-m')&&p.contains(a)&&!a.offsetParent)
    for(i=0;i<b.length;i++)if(b[i].getAttribute('data-m')===asked&&b[i].offsetParent){b[i].focus({preventScroll:true});break;}
}
function hxAll(b){
  var t=document.getElementById(b.getAttribute('aria-controls')),open=b.getAttribute('aria-expanded')!=='true'; if(!t)return;
  t.hidden=!open; b.setAttribute('aria-expanded',open?'true':'false'); b.textContent=open?'Hide the table':b.getAttribute('data-l');
  if(open&&window.markTableOverflow)markTableOverflow();
}
function rolePressed(box,role){
  var bs=box.getElementsByClassName('hp-rbtn');
  for(var i=0;i<bs.length;i++){var on=bs[i].getAttribute('data-role')===role;bs[i].setAttribute('aria-pressed',on?'true':'false');
    if(on)bs[i].setAttribute('title','Show every hero');else bs[i].removeAttribute('title');}}
function hxRole(b,role){
  var by=b.closest('.hx-by'),was=b.getAttribute('aria-pressed')==='true',now=was?'':role,hs=by.querySelectorAll('.hx-2'),i;
  for(i=0;i<hs.length;i++)hs[i].hidden=hs[i].getAttribute('data-r')!==now;
  rolePressed(by,now);
  var t=document.getElementById(by.getAttribute('data-table'));if(!t)return;
  t.setAttribute('data-rolefilter',now);filterTable(t.querySelector('.tbl-filter input')||_chipOnlyInput(t));}
function hxTo(b,slug,tab){insTab(slug+'-ins-',tab);heroJump(b,'insights');}
function showView(slug,src,btn){
  for(var s=0;s<_VSUF.length;s++)for(var i=0;i<_VIEWS.length;i++){
    var el=document.getElementById(slug+'-view-'+_VIEWS[i]+'-'+_VSUF[s]);
    if(el)el.style.display=(_VIEWS[i]===src)?'':'none';}
  var panel=document.getElementById('panel-'+slug); if(panel)panel.setAttribute('data-active',src);
  heroFront(panel||document,src,src);
  if(window.heroTabsInit)heroTabsInit(panel||document);             // the remembered tab card tab
  drawLazyIn(document.getElementById(slug+'-view-'+src+'-top'));
  drawLazyIn(document.getElementById(slug+'-view-'+src+'-bot'));
  var gd=document.getElementById(slug+'-radar-'+src);
  if(gd&&window.Plotly&&gd.classList.contains('drawn')){Plotly.Plots.resize(gd);fitRadar(gd);}   // width-fit a radar drawn while hidden
  if(window.syncRadarAll)syncRadarAll(slug+'-'+src+'-');
  markTableOverflow();   // newly-shown tables can now be measured for the fade
}
function showChart(pfx,kind,btn){
  var w=document.getElementById(pfx+'radarwrap'); if(!w)return;
  var panes=w.getElementsByClassName('chartpane');
  for(var i=0;i<panes.length;i++){var on=panes[i].getAttribute('data-chart')===kind;
    panes[i].style.display=on?'':'none';
    if(on){drawLazyIn(panes[i]);   // first reveal of this pane draws its figure, or asks for the library (sort.js needPlotly)
      var gd=window.Plotly&&panes[i].querySelector('.js-plotly-plot');
      if(gd){Plotly.Plots.resize(gd); if(kind==='radar'){fitRadar(gd);syncRadarAll(pfx);}}}}
  if(btn)setPressed(btn.parentNode.getElementsByClassName('vbtn'),btn);
}

var _HT_KEY = 'mrpr-herotab';
function _htStored(){ try { return localStorage.getItem(_HT_KEY) || ''; } catch(e){ return ''; } }
function _htSet(card, tab){
  var bs = card.querySelectorAll('.htab'), pane = '', i;
  for(i = 0; i < bs.length; i++) if(bs[i].getAttribute('data-tab') === tab) pane = bs[i].getAttribute('aria-controls');
  if(!pane){                         // a tab this view does not carry (no display stats, or a retired
    if(!bs.length) return;
    tab = bs[0].getAttribute('data-tab'); pane = bs[0].getAttribute('aria-controls');
  }
  for(i = 0; i < bs.length; i++){
    var on = bs[i].getAttribute('data-tab') === tab;
    bs[i].classList.toggle('active', on); bs[i].setAttribute('aria-selected', on ? 'true' : 'false');
    bs[i].tabIndex = on ? 0 : -1;
  }
  for(i = 0; i < card.children.length; i++){
    var p = card.children[i]; if(p.classList.contains('htpane')) p.hidden = (p.id !== pane);
    else if(p.hasAttribute('data-cap')) p.hidden = p.getAttribute('data-cap') !== tab;     // the tab's own line, with its drawer and its filter
  }
  card.setAttribute('data-tab', tab);
  var pfx = card.id.replace(/htabs$/, '');
  if(tab === 'radar' || tab === 'rolemap') showChart(pfx, tab === 'radar' ? 'radar' : 'scatter', null);
  else if(window.markTableOverflow) markTableOverflow();   // a table revealed now can be measured
}
function heroTab(pfx, tab){
  var card = document.getElementById(pfx + 'htabs'); if(!card) return;
  try { localStorage.setItem(_HT_KEY, tab); } catch(e){ /* no storage (a private window): not remembered */ }
  var scope = (card.closest && card.closest('.hero-panel')) || document;
  var cs = scope.querySelectorAll('.htabs:not(.instabs):not(.ptabs)');
  for(var i = 0; i < cs.length; i++) _htSet(cs[i], tab);
}
function heroTabsInit(root){
  insTabsInit(root);                 // first: the main card's early return must not skip them
  plTabsInit(root);
  var t = _htStored(); if(!t || !root || !root.querySelectorAll) return;
  var cs = root.querySelectorAll('.htabs:not(.instabs):not(.ptabs)');
  for(var i = 0; i < cs.length; i++) if(cs[i].getAttribute('data-tab') !== t) _htSet(cs[i], t);
}
var _IT_KEY = 'mrpr-instab';
function insTab(pfx, tab){
  var card = document.getElementById(pfx + 'itabs'); if(!card) return;
  try { localStorage.setItem(_IT_KEY, tab); } catch(e){ /* no storage: not remembered */ }
  _htSet(card, tab);
}
function insTabsInit(root){
  var t = ''; try { t = localStorage.getItem(_IT_KEY) || ''; } catch(e){ t = ''; }
  if(!t || !root || !root.querySelectorAll) return;
  var cs = root.querySelectorAll('.instabs');
  for(var i = 0; i < cs.length; i++) if(cs[i].getAttribute('data-tab') !== t) _htSet(cs[i], t);
}
var _PT_KEY = 'mrpr-pltab-';
function plTab(pfx, tab){
  var card = document.getElementById(pfx + 'ptabs'); if(!card) return;
  var kind = card.getAttribute('data-kind') || '';
  try { localStorage.setItem(_PT_KEY + kind, tab); } catch(e){ /* no storage: not remembered */ }
  var scope = (card.closest && card.closest('.player-panel')) || document;
  var cs = scope.querySelectorAll('.ptabs');
  for(var i = 0; i < cs.length; i++) if(cs[i].getAttribute('data-kind') === kind) _htSet(cs[i], tab);
  _ptShown(card);
}
function plTabsInit(root){
  if(!root || !root.querySelectorAll) return;
  var cs = root.querySelectorAll('.ptabs');
  for(var i = 0; i < cs.length; i++){
    var t = ''; try { t = localStorage.getItem(_PT_KEY + (cs[i].getAttribute('data-kind') || '')) || ''; } catch(e){ t = ''; }
    if(t && cs[i].getAttribute('data-tab') !== t) _htSet(cs[i], t);
  }
}
function _ptShown(card){
  var pp = card.closest && card.closest('.player-panel'); if(!pp || !pp.offsetParent) return;
  var ps = pp.id.slice(3), v = card.closest('.player-view'), m = v ? v.id.slice(v.id.lastIndexOf('-') + 1) : '';
  var dw = m && document.getElementById('dnawrap-' + ps + '-' + m);
  if(dw && card.contains(dw) && dw.offsetParent && window.resizeDna) resizeDna(ps + '-' + m);
  var sc = document.getElementById('sc-' + ps);
  if(sc && card.contains(sc) && sc.offsetParent && window.resizeSeason) resizeSeason(ps);
  var rk = document.getElementById('rkfig-' + ps);
  if(rk && card.contains(rk) && rk.offsetParent && window.drawRankArc) drawRankArc(ps);
  if(window.Plotly){
    var gs = card.querySelectorAll('.js-plotly-plot');
    for(var j = 0; j < gs.length; j++) if(gs[j].offsetParent) Plotly.Plots.resize(gs[j]);
  }
  if(window.markTableOverflow) markTableOverflow();
  if(window.fitRadars) fitRadars();   // draws a figure shown for the first time, then fits and syncs
}
['pointerover', 'touchstart', 'focusin'].forEach(function(ev){
  document.addEventListener(ev, function(e){
    if(e.target.closest && e.target.closest(".htab[data-tab='radar'],.htab[data-tab='rolemap']")) needPlotly();
  }, {passive: true});
});


var RADAR_DEFAULT_SHOWN=10;

function _radarDefaultOn(tr){
  var m = /^#(\d+)\b/.exec((tr && tr.name) || '');
  return m ? (parseInt(m[1], 10) <= RADAR_DEFAULT_SHOWN) : true;
}

function _radarRank(tr){
  var m = /^#(\d+)\b/.exec((tr && tr.name) || '');
  return m ? parseInt(m[1], 10) : null;
}

var RADAR_FOCUS_W = 3, RADAR_FOCUS_DOT = 6, RADAR_CTX_FEW = [0.8, 2], RADAR_CTX_MANY = [0.42, 1.4];
function _radarOn(tr){ return tr.visible === undefined || tr.visible === true; }
function _radarRgba(hex, a){
  var h = String(hex).replace('#', '');
  if(h.length === 3) h = h.replace(/(.)/g, '$1$1');   // '#rgb' short form, as pagefmt._rgba
  return 'rgba(' + parseInt(h.slice(0, 2), 16) + ',' + parseInt(h.slice(2, 4), 16) + ','
       + parseInt(h.slice(4, 6), 16) + ',' + a + ')';
}
function _radarName(tr){ return String((tr && tr.name) || '').replace(/^#\d+\s+/, ''); }
function _radarLooks(data, pin){
  var i, rk, best = null, focus = -1, drawn = 0, out = [];
  for(i = 0; i < data.length; i++){
    rk = _radarRank(data[i]); if(rk === null || !_radarOn(data[i])) continue;
    drawn++; if(best === null || rk <= best){ best = rk; focus = i; }
  }
  if(pin) for(i = 0; i < data.length; i++){
    if(_radarRank(data[i]) !== null && _radarOn(data[i]) && _radarName(data[i]) === pin){ focus = i; break; }
  }
  var ctx = drawn <= 3 ? RADAR_CTX_FEW : RADAR_CTX_MANY;
  for(i = 0; i < data.length; i++){
    var c = data[i].meta;
    if(_radarRank(data[i]) === null || !c){ out.push(null); continue; }
    out.push(i === focus ? {mode: 'lines+markers', color: c, width: RADAR_FOCUS_W, dot: true}
                         : {mode: 'lines', color: _radarRgba(c, ctx[0]), width: ctx[1]});
  }
  return out;
}
function _radarApply(data){
  var L = _radarLooks(data);
  for(var i = 0; i < data.length; i++){
    var l = L[i]; if(!l) continue;
    data[i].mode = l.mode;
    data[i].line = {color: l.color, width: l.width};
    if(l.dot) data[i].marker = {size: RADAR_FOCUS_DOT, color: l.color};
  }
  return data;
}
function radarFocus(gd){
  if(!gd || !gd.data || !window.Plotly) return;
  if(gd._rpin){
    var held = false;
    for(var k = 0; k < gd.data.length; k++){
      var tk = gd.data[k];
      if(_radarRank(tk) !== null && _radarOn(tk) && _radarName(tk) === gd._rpin.name){ held = true; break; }
    }
    if(!held) gd._rpin = null;
  }
  var L = _radarLooks(gd.data, gd._rpin && gd._rpin.name), idx = [], mo = [], lc = [], lw = [], mc = [], ms = [];
  for(var i = 0; i < gd.data.length; i++){
    var l = L[i], t = gd.data[i]; if(!l) continue;
    if(t.mode === l.mode && t.line && t.line.color === l.color && t.line.width === l.width) continue;
    idx.push(i); mo.push(l.mode); lc.push(l.color); lw.push(l.width);
    mc.push(t.meta); ms.push(RADAR_FOCUS_DOT);
  }
  if(idx.length) Plotly.restyle(gd, {'mode': mo, 'line.color': lc, 'line.width': lw,
                                     'marker.color': mc, 'marker.size': ms}, idx);
}

function radarPick(gd, i){
  var t = gd && gd.data && gd.data[i];
  if(!t || _radarRank(t) === null || !window.Plotly) return false;   // the median's key takes no clicks
  var name = _radarName(t), pin = gd._rpin, back = [], j;
  if(pin && pin.added){                      // the previous pick drew a dimmed player: dim them again
    for(j = 0; j < gd.data.length; j++)
      if(_radarRank(gd.data[j]) !== null && _radarName(gd.data[j]) === pin.name && (j !== i || pin.name === name))
        back.push(j);
  }
  gd._rpin = (pin && pin.name === name) ? null : {name: name, added: !_radarOn(t)};
  if(back.length) Plotly.restyle(gd, {visible: 'legendonly'}, back);
  if(gd._rpin && !_radarOn(t)) Plotly.restyle(gd, {visible: true}, [i]);
  radarFocus(gd);
  return false;
}

function _radarGd(pfx){
  var w = document.getElementById(pfx + 'radarwrap'); if(!w) return null;
  var pane = w.querySelector(".chartpane[data-chart='radar']"); if(!pane) return null;
  return pane.querySelector('.js-plotly-plot');
}

function syncRadarAll(pfx){
  var w = document.getElementById(pfx + 'radarwrap'); if(!w) return;
  var btn = w.querySelector('.radarall'); if(!btn) return;
  var gd = _radarGd(pfx);
  if(!gd || !gd.data || !gd.data.length){ btn.hidden = true; return; }
  var collapsible = 0, players = 0, drawnAll = true;
  for(var i = 0; i < gd.data.length; i++){
    if(_radarRank(gd.data[i]) === null) continue;
    players++;
    if(!_radarDefaultOn(gd.data[i])) collapsible++;
    if(gd.data[i].visible === 'legendonly') drawnAll = false;
  }
  btn.hidden = (collapsible === 0);
  btn.textContent = drawnAll ? ('Back to top ' + (players - collapsible))
                             : ('Draw all ' + players);
}

function radarDrawAll(pfx, btn){
  var w = document.getElementById(pfx + 'radarwrap'); if(!w || !window.Plotly) return;
  var pane = w.querySelector(".chartpane[data-chart='radar']"); if(!pane) return;
  drawLazyIn(pane);                          // the pane may never have been revealed
  var gd = _radarGd(pfx); if(!gd || !gd.data) return;
  var drawnAll = true;
  for(var i = 0; i < gd.data.length; i++){
    if(gd.data[i].visible === 'legendonly'){ drawnAll = false; break; }
  }
  var want = gd.data.map(function(tr){
    return drawnAll ? (_radarDefaultOn(tr) ? true : 'legendonly') : true;
  });
  Plotly.restyle(gd, {visible: want});
  syncRadarAll(pfx);
}

function _tkSplit(p){
  var kids=Array.prototype.filter.call(p.childNodes,function(n){return n.nodeType===1||n.textContent.trim();});
  if(kids.length===1&&kids[0].tagName==='SPAN'){
    var inner=_tkSplit(kids[0]),vs=kids[0].cloneNode(false),rs=kids[0].cloneNode(false);
    rs.removeAttribute('id');vs.appendChild(inner.vis);rs.appendChild(inner.rest);
    var v=document.createDocumentFragment(),r=document.createDocumentFragment();
    v.appendChild(vs);r.appendChild(rs);return {vis:v,rest:r,split:inner.split};}
  var nodes=Array.prototype.slice.call(p.childNodes),vis=document.createDocumentFragment(),
      rest=document.createDocumentFragment(),done=false,armed=false;
  nodes.forEach(function(node,i){
    if(done){rest.appendChild(node);return;}
    if(node.nodeType===3){var s=node.textContent,m,nx;
      if(armed&&/^\s+[A-Z\u201c"(]/.test(s)){rest.appendChild(document.createTextNode(s.replace(/^\s+/,'')));done=true;return;}
      m=s.match(/^([\s\S]*?[.!?])\s+(?=[A-Z\u201c"(])([\s\S]*)$/);
      if(m){vis.appendChild(document.createTextNode(m[1]));rest.appendChild(document.createTextNode(m[2]));done=true;return;}
      nx=nodes[i+1];m=s.match(/^([\s\S]*[.!?])\s+$/);
      if(m&&nx&&nx.nodeType===1&&(nx.tagName==='B'||/^[A-Z\u201c"(]/.test(nx.textContent.trim()))){vis.appendChild(document.createTextNode(m[1]));done=true;return;}
      if(s.trim())armed=false;vis.appendChild(node);return;}
    vis.appendChild(node);
    if(node.nodeType===1&&node.textContent.trim())armed=/[.!?]\s*$/.test(node.textContent);});
  return {vis:vis,rest:rest,split:done};}
function _tkOwn(el){
  if(!el||!el.hasAttribute||!el.hasAttribute('data-rb'))return el;
  var c=el.cloneNode(true);c.removeAttribute('data-rb');el.parentNode.replaceChild(c,el);return c;}
function _tkRest(cap){
  if(cap._tkr)return cap._tkr;
  var sec=cap.parentNode,own=cap.closest('section'),d=null,
      ds=sec.querySelectorAll('details.explainer:not(.own)');
  for(var i=0;i<ds.length;i++)if(ds[i].closest('section')===own){d=_tkOwn(ds[i]);break;}
  if(!d){d=document.createElement('details');d.className='explainer';
    d.innerHTML="<summary></summary><div class='expl-body'></div>";
    d.firstChild.textContent=(sec.getAttribute&&sec.getAttribute('data-tk-label'))||'More on this section';
    sec.insertBefore(d,cap.nextSibling);cap._tkMade=d;}
  var b=d.querySelector('.expl-body')||d,r=document.createElement('p');
  r.className='tk-rest';b.insertBefore(r,b.firstChild);cap._tkr=r;return r;}
function _tkShow(cap){var d=cap._tkMade;if(!d)return;
  d.hidden=cap._tkr.hidden&&!d.querySelector('.tk-moved');}
function _tkApply(cap){var r=_tkRest(cap),s=_tkSplit(cap);
  cap.textContent='';cap.appendChild(s.vis);r.textContent='';r.appendChild(s.rest);r.hidden=!s.split;
  _tkShow(cap);}
function _tkScripted(ps){for(var k=0;k<ps.length;k++){var n=ps[k];if(n&&(n.id||n.querySelector('[id]')))return true;}
  return false;}
function tuckNotes(root){
  if(!root||!root.querySelectorAll)return;
  var ss=root.querySelectorAll('.hero-panel section, .player-panel section');
  for(var i=0;i<ss.length;i++){var sec=ss[i];if(sec._tk)continue;sec._tk=1;
    var box=sec.querySelector(':scope > details.sec-collapse')||sec.querySelector(':scope > .hx-full')||sec;
    var disc=box.querySelector(':scope > p.disclaimer'),
        notes=Array.prototype.slice.call(box.querySelectorAll(':scope > p.sec-note'));
    if(sec.closest('.player-panel')&&_tkScripted([disc].concat(notes)))continue;
    var cap=_tkOwn(disc||notes.shift());
    if(!cap)continue;
    cap.classList.add('tucked');_tkApply(cap);
    var after=cap._tkr;
    for(var j=0;j<notes.length;j++){var nt=_tkOwn(notes[j]);nt.classList.add('tk-moved');
      after.parentNode.insertBefore(nt,after.nextSibling);after=nt;}
    _tkShow(cap);}}
function retuck(el){var c=el&&el.closest?el.closest('.tucked'):null;if(c)_tkApply(c);}
function _heroLoadInit(){tuckNotes(document);heroTabsInit(document);
  if(window.heroTablesDecorate)heroTablesDecorate(document);}
if(document.readyState!=='loading')_heroLoadInit();
else document.addEventListener('DOMContentLoaded',_heroLoadInit);
