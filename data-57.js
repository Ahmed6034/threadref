/* ThreadRef patch layer 57 - thread length for the ten API 8-Round LTC rows that had none.
   The LTC family carries thread length on 160 of its 170 rows, defined in the app as "API 5B L1, end of pipe
   to hand-tight plane (long-thread casing)". The ten rows at 9-5/8 in (36, 40, 43.5 and 47 lb/ft across
   grades) and 20 in 94 lb/ft had no value, because the copy those rows were filled from does not print those
   two sizes.
   Source: Joypipe casing threading data sheet, a pipe mill's reproduction of the API 5B casing thread tables
   and not the standard's own pages, PDF page 4, table "CASING LONG - THREAD DIMENSIONS", column L1:
   9-5/8 in 3.604 and 20 in 4.104.
   https://joypipe.com/wp-content/uploads/2018/07/casing.pdf
   The column was identified before use: on the seven sizes that already carry a value, this sheet's L1 is
   identical to the figure the app holds on every one of those rows (4-1/2 1.921, 5 2.296, 5-1/2 2.421,
   6-5/8 2.796, 7 2.921, 7-5/8 2.979, 8-5/8 3.354), so the same column is used for the two sizes that were
   missing. The page was rendered and read as an image before use. No other family is touched. */
(function(){
  var URL="https://joypipe.com/wp-content/uploads/2018/07/casing.pdf";
  var MAP={"9.625":3.604,"20":4.104};
  var R=window.TR_ROWS||[];
  var set=0;
  R.forEach(function(r){
    if(r.thread!=="API 8-Round LTC") return;
    if(r.threadLen!=null) return;
    var k=String(Number(r.od));
    var v=MAP[k];
    if(v==null) return;
    r.threadLen=v;
    r.threadLenDef="API 5B L1, end of pipe to hand-tight plane (long-thread casing)";
    var ver=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(ver.indexOf("threadLen")<0) ver.push("threadLen");
    if(ver.indexOf("threadLenDef")<0) ver.push("threadLenDef");
    r.ver=ver;
    var sent=" Thread length "+v+" in from the Joypipe casing threading data sheet, a pipe mill's reproduction of the API 5B casing thread tables and not the standard's own pages, PDF page 4, Casing Long-Thread Dimensions, column L1 for "+r.od+" in; that column matches the figure already held on every other LTC size. "+URL;
    var note=(r.notes||"");
    if(note.indexOf("column L1 for")<0) note=note.replace(/\s+$/,"")+sent;
    r.notes=note;
    set++;
  });
  window.TR_LAYER57_THREADLEN=set;
})();
