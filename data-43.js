/* ThreadRef patch layer 43 - correction to layer 42.
   Layer 42 matched the JFE Steel JFEBEAR catalogue table (e1c-007.pdf, PDF pages 6 and 7) on size alone, so it set
   threads per inch to 5 on every JFE Bear row whose outside diameter is one of the eight sizes the table covers.
   The table does not print every weight for those sizes: it has 47 size/weight rows in all, each with its own wall.
   104 of the rows layer 42 touched are not among them, so they carry a figure the table never states for that row.
   This layer restricts the correction to the 47 exact size, weight and wall combinations. The 1,631 rows that are
   exact keep threads per inch 5, marked source-stated. The 104 rows layer 42 set by size alone lose the figure and
   its note sentence, and join the 858 rows the table does not cover at all, which read "not published".
   No other field is touched. */
(function(){
  var T="4.5,11.6,0.25;4.5,12.6,0.271;4.5,13.5,0.29;4.5,17,0.38;4.5,18.9,0.43;4.5,21.5,0.5;4.5,23.7,0.56;5,13,0.253;5,15,0.296;5,18,0.362;5,21.4,0.437;5,23.2,0.478;5,24.1,0.5;5.5,15.5,0.275;5.5,17,0.304;5.5,20,0.361;5.5,23,0.415;5.5,26.8,0.5;6.625,20,0.288;6.625,24,0.352;6.625,28,0.417;6.625,32,0.475;7,23,0.317;7,26,0.362;7,29,0.408;7,32,0.453;7,35,0.498;7,38,0.54;7,42.7,0.625;7,46.4,0.687;7.625,29.7,0.375;7.625,33.7,0.43;7.625,39,0.5;7.625,42.8,0.562;7.625,45.3,0.595;8.625,32,0.352;8.625,36,0.4;8.625,40,0.45;8.625,44,0.5;8.625,49,0.557;9.625,36,0.352;9.625,40,0.395;9.625,43.5,0.435;9.625,47,0.472;9.625,53.5,0.545;9.625,58.4,0.595;9.625,59.4,0.609";
  var K={}; T.split(';').forEach(function(s){K[s]=1;});
  var SENT=' Threads per inch 5 from the JFE Steel JFEBEAR catalogue data table (e1c-007.pdf), PDF pages 6 and 7, threads-per-inch column, for this exact size, weight and wall.';
  var NOTE=' Threads per inch is not shown: the maker\u2019s JFEBEAR data table prints a threads-per-inch figure only for its own 47 size, weight and wall rows, and this is not one of them, so the figure this row carried has no source and is withheld from the row, kept only in the data layer\u2019s revision record.';
  var R=window.TR_ROWS||[];
  var kept=0, cleared=0;
  R.forEach(function(r){
    if(r.thread!=='JFE Bear (JFEBEAR)') return;
    var k=Number(r.od).toFixed(3).replace(/\.?0+$/,'')+','+String(Number(r.weight))+','+String(Number(r.wall));
    var note=(r.notes||'');
    if(K[k]){
      if(r.tpi===5){ kept++; }
      return;
    }
    if(r.tpi!=null){
      delete r.tpi;
      if(r.ver&&r.ver.length) r.ver=r.ver.filter(function(f){return f!=='tpi';});
      note=note.split(SENT).join('');
      if(note.indexOf('Threads per inch is not shown')<0) note=note.replace(/\s+$/,'')+NOTE;
      r.notes=note;
      cleared++;
    } else if(note.indexOf(SENT)>=0){
      r.notes=note.split(SENT).join('');
    }
  });
  window.TR_BEAR43_EXACT=kept;
  window.TR_BEAR43_CLEARED=cleared;
})();
