/* ThreadRef patch layer 41 - hides the untraceable coupling inside diameter on the nine JFE Bear size/weights,
   and corrects the threads-per-inch figure on the same rows from the maker's table.
   Reading the maker's JFEBEAR catalogue header directly (rendered page 7) shows the column headings: outside
   diameter D, nominal weight, wall t, nominal inside diameter d, threads per inch, drift diameter (API), coupling
   outside diameter with its tensile efficiency, the 101% efficiency coupling, coupling length (jie gu chang du)
   and, last, "shang kou chang du sun shi" - make-up length LOSS, with the diagram dimension marked LL. The word
   loss is in the maker's own heading, so that column is the make-up loss this app shows, and the sourced badge
   added in layer 40 stands.
   Two things follow for the same rows:
   1. Coupling inside diameter. That table prints no connection inside diameter at all, and the figures the app
      carried (6.305, 6.130, 8.078, 7.890, 9.006, 8.931, 8.862, 8.730, 8.680 in for the nine size/weights) cannot
      be traced to it or to any other source in the build. They are removed from the displayed row so the field
      reads "not published"; the figures are recorded here and in this file's revision history rather than
      displayed: 7.000|23.00 6.305, 7.000|32.00 6.130, 8.625|32.00 8.078, 8.625|40.00 7.890, 9.625|40.00 9.006,
      9.625|43.50 8.931, 9.625|47.00 8.862, 9.625|53.50 8.730, 9.625|58.40 8.680.
   2. Threads per inch. The same table prints 5 for every one of these rows; the app showed 8, which is the API
      8-round figure and is not what the maker prints for this connection. Corrected to 5 and marked source-stated.
   No other value is touched. */
(function(){
  var R=window.TR_ROWS||[];
  var KEY={'7.000|23.00':1,'7.000|32.00':1,'8.625|32.00':1,'8.625|40.00':1,'9.625|40.00':1,'9.625|43.50':1,'9.625|47.00':1,'9.625|53.50':1,'9.625|58.40':1};
  var n=0, tpi=0;
  R.forEach(function(r){
    if(r.thread!=='JFE Bear (JFEBEAR)') return;
    var k=Number(r.od).toFixed(3)+'|'+Number(r.weight).toFixed(2);
    if(!KEY[k]) return;
    var note=(r.notes||'').replace(/\s+$/,'');
    if(r.cplID!=null){
      delete r.cplID;
      if(r.ver&&r.ver.length) r.ver=r.ver.filter(function(f){return f!=='cplID';});
      if(note.indexOf('Coupling inside diameter is not shown')<0){
        note=note+' Coupling inside diameter is not shown: the maker\u2019s JFEBEAR data table prints no connection inside diameter, and the figure this row carried could not be traced to any source, so it is withheld from the row and kept only in the data layer\u2019s revision record.';
      }
      n++;
    }
    if(r.tpi!==5){
      r.tpi=5;
      var v=(r.ver&&r.ver.length)?r.ver.slice():[];
      if(v.indexOf('tpi')<0) v.push('tpi');
      r.ver=v;
      if(note.indexOf('Threads per inch 5')<0){
        note=note+' Threads per inch 5 from the same maker table, whose threads-per-inch column prints 5 for this connection; the earlier figure of 8 was the API 8-round value, not this connection\u2019s.';
      }
      tpi++;
    }
    r.notes=note;
  });
  window.TR_BEAR41_CPLID_HIDDEN=n;
  window.TR_BEAR41_TPI=tpi;
})();
