/* ThreadRef patch layer 47 - the JFE Lion 4-1/2 in SD51 exception.
   Main asked whether the handbook's explicit exception is present in the app and whether the variant is recorded there.
   It is, on both counts. The JFE OCTG Field Service Handbook, September 2021, section 2.1 JFELION, printed page 6,
   prints bands 2-7/8 to 2-7/8 at 8, 3-1/2 to 4-1/2 at 6, 5 to 9-5/8 at 5 and 9-7/8 to 14 at 4, and carries the note
   "4 1/2 in SD 51 (21.5 lb/ft & 23.7 lb/ft) are 5 threads per inch".
   The app's JFE Lion rows at 4-1/2 in record the SD classification in their own field: 21.5 lb/ft and 23.7 lb/ft both
   carry SD 51, 33 rows each. Those 66 rows are exactly the combination the exception names, so the manufacturer's
   exception applies to them directly and is applied here. The remaining 4-1/2 in rows carry SD 29, SD 32 or SD 35,
   are outside the exception, and are left exactly as they were - no value where the catalogue prints none.
   Nothing else is touched: the 5 in quarantine from layer 46 stays as it is, and no other size changes.
   Source: https://jfetc.com/brochures/OCTG-Field-Service-Handbook_Sept-2021_PRINT.pdf */
(function(){
  var NOTE=' Threads per inch 5 from the JFE OCTG Field Service Handbook, September 2021, section 2.1 JFELION, printed page 6, which states that 4-1/2 in SD 51 at 21.5 and 23.7 lb/ft are 5 threads per inch. This row carries SD 51 at that size and weight, so the exception applies to it.';
  var R=window.TR_ROWS||[];
  var n=0;
  R.forEach(function(r){
    if(r.thread!=='JFE Lion (JFELION)') return;
    if(Number(r.od)!==4.5) return;
    var w=Number(r.weight);
    if(w!==21.5 && w!==23.7) return;
    if(String(r.sd)!=='51') return;
    if(r.tpi!=null) return;
    r.tpi=5;
    var v=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(v.indexOf('tpi')<0) v.push('tpi');
    r.ver=v;
    var note=(r.notes||'');
    if(note.indexOf('SD 51 at 21.5 and 23.7 lb/ft are 5 threads per inch')<0) note=note.replace(/\s+$/,'')+NOTE;
    r.notes=note;
    n++;
  });
  window.TR_LAYER47_SD51=n;
})();
