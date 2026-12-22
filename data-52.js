/* ThreadRef patch layer 52 - threads per inch for the TenarisHydril Blue connection.
   Source: TenarisHydril Running Manual, Connection Specific Running Guidelines, TenarisHydril Blue
   Connection, IDM Code GDL00387/6, issued 27/Jun/2025, PDF page 4, heading "Blue Configuration", which
   prints "5 TPI at 5 1/2 in and smaller" and "4 TPI above 5 1/2 in" beside the connection diagram (printed
   on the page as 5 TPI <= 5 1/2 in and 4 TPI > 5 1/2 in). The page was rendered and read as an image before
   use. The bands meet exactly at 5-1/2 in with no gap and no overlap, and every Blue size in this catalogue
   falls inside one of them, so nothing here is interpolated.
   https://www.tenaris.com/umbraco/surface/downloads/pdf?url=%2Fmedia%2Fhwepvmpw%2Frg-blue-r6.pdf
   Applied to both catalogue families that are this same connection: "Tenaris Blue" (403 rows) and
   "Tenaris Blue (2018 torque reference)" (798 rows, whose own source is the TenarisHydril Blue brochure
   TSH/PC Version 05 October 2018 pages 18 and 29, so it is the same connection with an older document behind
   its other fields). The existing per-row caveat on the 2018 family is left untouched; this layer only adds
   the pitch sentence and the tpi mark.
   Wedge 563, 521, 523, 625 and 511 were checked in the same round and their configuration pages print no
   pitch, so they stay blank. No other family is touched. */
(function(){
  var URL="https://www.tenaris.com/umbraco/surface/downloads/pdf?url=%2Fmedia%2Fhwepvmpw%2Frg-blue-r6.pdf";
  var R=window.TR_ROWS||[];
  var set=0, s1=0, s2=0;
  R.forEach(function(r){
    var fam=r.thread;
    if(fam!=="Tenaris Blue" && fam!=="Tenaris Blue (2018 torque reference)") return;
    var o=Number(r.od), t=null;
    if(!isFinite(o)) return;
    if(o<=5.500) t=5; else t=4;
    if(r.tpi!=null) return;
    r.tpi=t;
    var v=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(v.indexOf("tpi")<0) v.push("tpi");
    r.ver=v;
    var band=(t===5)?"5 TPI at 5-1/2 in and smaller":"4 TPI above 5-1/2 in";
    var sent=" Threads per inch "+t+" from the TenarisHydril Running Manual, Connection Specific Running Guidelines, TenarisHydril Blue Connection, IDM Code GDL00387/6, issued 27/Jun/2025, PDF page 4, Blue Configuration, which prints "+band+"; this row at "+o+" in falls in the "+t+" TPI band. "+URL;
    var note=(r.notes||"");
    if(note.indexOf("GDL00387")<0) note=note.replace(/\s+$/,"")+sent;
    r.notes=note;
    set++; if(fam==="Tenaris Blue") s1++; else s2++;
  });
  window.TR_LAYER52_TPI=set;
  window.TR_LAYER52_BLUE=s1;
  window.TR_LAYER52_REF=s2;
})();
