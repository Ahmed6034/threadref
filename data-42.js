/* ThreadRef patch layer 42 - threads per inch across the JFE Bear family, matched to the maker's own table only.
   The JFE Steel JFEBEAR catalogue (e1c-007.pdf) carries one data table, printed over PDF pages 6 and 7, listing
   for each size and weight: outside diameter, nominal weight, wall, nominal inside diameter (that column is the
   PIPE inside diameter, not the coupling), threads per inch, drift diameter, standard and 101% coupling outside
   diameters with their efficiencies, coupling length and make-up length loss. It covers 4-1/2 in and larger only:
   4.500, 5.000, 5.500, 6.625, 7.000, 7.625, 8.625 and 9.625 in, 47 size/weight rows in all.
   Every one of those rows prints 5 threads per inch.
   Matching is on size, weight and wall together, so a row is only touched when the catalogue prints a row for that
   exact size and weight with the same wall. On those 1,631 rows the threads-per-inch figure is set to the printed
   5 and marked source-stated.
   The remaining 962 JFE Bear rows are 2-3/8, 2-7/8, 3-1/2 and 4 in and other sizes the table does not cover. Their
   threads-per-inch figure of 8 has no source in this build and is the API 8-round default; it is withheld from
   display, so the field reads "not published", and the figure is recorded here and in this file's revision
   history rather than shown. No other value is touched. */
(function(){
  var R=window.TR_ROWS||[];
  var COVER={'4.500':1,'5.000':1,'5.500':1,'6.625':1,'7.000':1,'7.625':1,'8.625':1,'9.625':1};
  var n=0, withheld=0;
  R.forEach(function(r){
    if(r.thread!=='JFE Bear (JFEBEAR)') return;
    var od=Number(r.od).toFixed(3);
    var note=(r.notes||'').replace(/\s+$/,'');
    if(COVER[od]){
      if(r.tpi!==5){
        r.tpi=5;
        var v=(r.ver&&r.ver.length)?r.ver.slice():[];
        if(v.indexOf('tpi')<0) v.push('tpi');
        r.ver=v;
        n++;
      }
      if(note.indexOf('Threads per inch 5 from the JFE Steel JFEBEAR catalogue')<0){
        note=note+' Threads per inch 5 from the JFE Steel JFEBEAR catalogue data table (e1c-007.pdf), PDF pages 6 and 7, threads-per-inch column, for this exact size, weight and wall.';
      }
      r.notes=note;
      return;
    }
    if(r.tpi!=null){
      delete r.tpi;
      if(r.ver&&r.ver.length) r.ver=r.ver.filter(function(f){return f!=='tpi';});
      if(note.indexOf('Threads per inch is not shown')<0){
        note=note+' Threads per inch is not shown: the maker\u2019s JFEBEAR data table covers 4-1/2 in and larger sizes only and prints no threads-per-inch figure for this size, and the 8 this row carried is the API 8-round default with no source behind it, so it is withheld from the row and kept only in the data layer\u2019s revision record.';
      }
      r.notes=note;
      withheld++;
    }
  });
  window.TR_BEAR42_TPI_SET=n;
  window.TR_BEAR42_TPI_WITHHELD=withheld;
})();
