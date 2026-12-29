/* ThreadRef patch layer 71 - threads per inch for the 41 JFE Lion rows at 7-5/8 in 35.80 lb/ft that
   layer 53 left blank.
   Source: JFE Steel JFELION catalogue (E1E-017), size table, PDF page 4. The printed row reads
   "7 5/8 ... SD52 35.80 0.460 11.68 6.705 5 ..." - the Thrds/in column prints 5 for this size and
   weight, and every other row of this family at 7-5/8 in already carries that 5 from the same row.
   Why layer 53 skipped these: that fill matched a row to the printed table only when size, weight AND
   wall all agreed. These rows carry the wall the JFE connection generator prints (0.465 in), while the
   catalogue prints 0.460 in for the same 35.80 lb/ft weight, so the wall test failed and the pitch was
   left blank. Thread pitch is set by the connection size, not by the wall.
   Nothing else is touched: no other family, size or field, and no row that already carries a pitch. */
(function(){
  var R=window.TR_ROWS||[];
  var set=0;
  R.forEach(function(r){
    if(r.thread!=="JFE Lion (JFELION)") return;
    if(Number(r.od)!==7.625) return;
    if(Number(r.weight)!==35.8) return;
    if(r.tpi!==undefined&&r.tpi!==null&&r.tpi!=="") return;
    r.tpi=5;
    var note=(r.notes||"");
    var sent=" Threads per inch 5 from the JFE Steel JFELION size table, PDF page 4, Thrds/in column, for the 7-5/8 in 35.80 lb/ft row. This row carries the wall the JFE generator prints (0.465 in) where the catalogue prints 0.460 in for the same weight; the pitch is set by the size, so the printed row is used.";
    if(note.indexOf("Thrds/in")<0) note=note.replace(/s+$/,"")+sent;
    r.notes=note;
    set++;
  });
  window.TR_LAYER71_TPI=set;
})();
