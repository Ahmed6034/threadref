/* ThreadRef patch layer 53 - threads per inch for TenarisHydril PH6, PH4 and CS.
   Source: TenarisHydril Running Manual, Connection Specific Running Guidelines, TenarisHydril PH6 / PH4 / CS
   Connections, IDM Code GDL23376/2, October 2019, PDF page 3, heading "PH6 / PH4 / CS Configuration", which
   prints on the page:
     PH6 = 6 TPI
     PH4 = 4 TPI
     CS = 8 TPI <= 4 1/2 in
     CS = 4 TPI >= 5 in
   The page was rendered and read as an image before use. PH6 and PH4 carry no size condition, so every row of
   those two families takes the stated figure. For CS the two bands leave 4-1/2 in to 5 in uncovered; this
   catalogue has no CS size strictly between those two, so every CS row falls in a stated band and nothing is
   extrapolated. No CS row carried a pitch before this layer, so nothing is overwritten.
   https://www.tenaris.com/umbraco/surface/downloads/pdf?url=%2Fmedia%2Fylqagj44%2Fthph6ph4csrunningguidelines.pdf
   Wedge 613 / 623 / 624 were checked in the same round (rg-w613_623_624-v8.pdf) and print no pitch, so those
   families stay blank. No other family is touched. */
(function(){
  var URL="https://www.tenaris.com/umbraco/surface/downloads/pdf?url=%2Fmedia%2Fylqagj44%2Fthph6ph4csrunningguidelines.pdf";
  var R=window.TR_ROWS||[];
  var set=0, ph6=0, ph4=0, cs=0, skip=0;
  R.forEach(function(r){
    var fam=r.thread, o=Number(r.od), t=null, said=null;
    if(fam==="TenarisHydril PH6"){ t=6; said="PH6 = 6 TPI, printed with no size condition"; }
    else if(fam==="TenarisHydril PH4"){ t=4; said="PH4 = 4 TPI, printed with no size condition"; }
    else if(fam==="TenarisHydril CS"){
      if(o<=4.500){ t=8; said="CS = 8 TPI at 4-1/2 in and smaller; this row at "+o+" in falls in that band"; }
      else if(o>=5.000){ t=4; said="CS = 4 TPI at 5 in and larger; this row at "+o+" in falls in that band"; }
      else { skip++; return; }
    }
    else return;
    if(r.tpi!=null) return;
    r.tpi=t;
    var v=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(v.indexOf("tpi")<0) v.push("tpi");
    r.ver=v;
    var sent=" Threads per inch "+t+" from the TenarisHydril Running Manual, Connection Specific Running Guidelines, TenarisHydril PH6 / PH4 / CS Connections, IDM Code GDL23376/2, October 2019, PDF page 3, PH6 / PH4 / CS Configuration, which prints "+said+". "+URL;
    var note=(r.notes||"");
    if(note.indexOf("GDL23376")<0) note=note.replace(/\s+$/,"")+sent;
    r.notes=note;
    set++; if(fam==="TenarisHydril PH6") ph6++; else if(fam==="TenarisHydril PH4") ph4++; else cs++;
  });
  window.TR_LAYER53_TPI=set;
  window.TR_LAYER53_PH6=ph6;
  window.TR_LAYER53_PH4=ph4;
  window.TR_LAYER53_CS=cs;
  window.TR_LAYER53_SKIP=skip;
})();
