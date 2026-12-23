/* ThreadRef patch layer 55 - threads per inch for API 8-Round LTC (long-thread casing).
   Source: Joypipe casing threading data sheet (Joypipe, OCTG manufacturer), PDF page 4, table headed
   "CASING LONG - THREAD DIMENSIONS", whose column "No. of Threads" prints 8 for every size in the table:
   4-1/2, 5, 5-1/2, 6-5/8, 7, 7-5/8, 8-5/8, 9-5/8 and 20. The catalogue's API 8-Round LTC family has exactly
   those nine sizes and no other, so every row is covered by a printed row of that table.
   https://joypipe.com/wp-content/uploads/2018/07/casing.pdf
   Why this document is used rather than API 5B itself: every reachable copy of API Spec 5B stops at printed
   page 22 and the long-thread table is printed page 24. This mill sheet reproduces the API casing thread
   tables, and it was checked against the standard where the standard is held: its short-thread table on
   PDF page 3 reproduces API 5B Table 1 (printed pages 19-20) value for value on the sizes that appear in
   both, for example 7 in All L1 1.296, L2 2.090, L4 2.375 and 8-5/8 24.00 lb L1 1.854, L2 2.715, L4 3.000,
   which are the same figures the standard prints. So the same sheet's long-thread table is treated as a
   faithful reproduction of API 5B Table 4.
   The page was rendered and read as an image before use. No other family is touched; API Buttress stays
   blank because this sheet prints no buttress table. */
(function(){
  var URL="https://joypipe.com/wp-content/uploads/2018/07/casing.pdf";
  var SIZES=[4.500,5.000,5.500,6.625,7.000,7.625,8.625,9.625,20.000];
  var R=window.TR_ROWS||[];
  var set=0, skip=0;
  R.forEach(function(r){
    if(r.thread!=="API 8-Round LTC") return;
    var o=Number(r.od);
    var inTable=SIZES.some(function(s){return Math.abs(s-o)<0.001;});
    if(!inTable){ skip++; return; }
    if(r.tpi!=null) return;
    r.tpi=8;
    var v=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(v.indexOf("tpi")<0) v.push("tpi");
    r.ver=v;
    var sent=" Threads per inch 8 from the Joypipe casing threading data sheet, PDF page 4, Casing Long-Thread Dimensions, whose No. of Threads column prints 8 for this "+o+" in size. That sheet reproduces the API casing thread tables and its short-thread table on PDF page 3 matches API 5B Table 1 value for value where both can be compared. "+URL;
    var note=(r.notes||"");
    if(note.indexOf("joypipe")<0) note=note.replace(/\s+$/,"")+sent;
    r.notes=note;
    set++;
  });
  window.TR_LAYER55_TPI=set;
  window.TR_LAYER55_SKIP=skip;
})();
