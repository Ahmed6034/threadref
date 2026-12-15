/* ThreadRef patch layer 15 - API thread length.
   He asked for the thread length on its own, apart from pipe length and coupling length. API 5B
   Table 1 "Casing Short-thread Dimensions" prints it per size and weight as L1, the length from
   the end of the pipe to the hand-tight plane; the same table also gives L2 (effective thread
   length) and L4 (total length to the vanish point), and those go in the row note so the three
   are never confused. The table states a single row for every weight of a size ("All") or for
   every weight it does not list separately ("Others"); those rows are applied as the table
   states them. Where the table prints two rows for one size, split by coupling grade (footnotes
   b/c and d/e of Table 1), the value is chosen by the row's own grade and never assumed.
   Sizes the table does not cover keep "not published".
   Source: API Specification 5B, Table 1, pages 27-28 of the PDF,
   https://energy-steel.com/wp-content/uploads/2024/11/API-Spec-5B.pdf */
(function(){
  var R=window.TR_ROWS||[];
  var SPEC={"4.500|9.50":{"L1":0.921,"L2":1.715,"L4":2.0},"5.000|11.50":{"L1":1.421,"L2":2.215,"L4":2.5},"7.000|17.00":{"L1":1.296,"L2":2.09,"L4":2.375},"8.625|24.00":{"L1":1.854,"L2":2.715,"L4":3.0},"10.750|32.75":{"L1":1.604,"L2":2.465,"L4":2.75}};
  var ALL={"5.5":{"L1":1.796,"L2":2.59,"L4":2.875},"6.625":{"L1":2.046,"L2":2.84,"L4":3.125},"7.625":{"L1":2.104,"L2":2.965,"L4":3.25},"9.625":{"L1":2.162,"L2":3.09,"L4":3.375},"16":{"L1":2.854,"L2":3.715,"L4":4.0},"18.625":{"L1":2.854,"L2":3.715,"L4":4.0}};
  var OTHERS={"4.5":{"L1":1.546,"L2":2.34,"L4":2.625},"5":{"L1":1.671,"L2":2.465,"L4":2.75},"7":{"L1":2.046,"L2":2.84,"L4":3.125},"8.625":{"L1":2.229,"L2":3.09,"L4":3.375},"10.75":{"L1":2.287,"L2":3.215,"L4":3.5}};
  var DEF='API 5B L1, end of pipe to hand-tight plane';
  function gnum(g){var m=String(g||'').match(/(\d{2,3})/);return m?Number(m[1]):null;}
  function n(v){return (v===undefined||v===null||v==='')?null:Number(v);}
  var n15=0;
  R.forEach(function(r){
    if(r.thread!=='API 8-Round STC') return;
    if(r.threadLen!==undefined&&r.threadLen!==null&&r.threadLen!=='') return;
    var od=n(r.od), w=n(r.weight);
    if(od===null) return;
    var row=null, how=null;
    if(w!==null && SPEC[od.toFixed(3)+'|'+w.toFixed(2)]){row=SPEC[od.toFixed(3)+'|'+w.toFixed(2)];how='this size and weight';}
    if(!row && (od===11.75||od===13.375)){
      var g=gnum(r.grade);
      if(g===null) return;
      if(g>=110){row={L1:2.287,L2:3.215,L4:3.5};how='coupling grade P110 and higher (Table 1 footnote c)';}
      else {row={L1:2.354,L2:3.215,L4:3.5};how='coupling grade lower than P110 (Table 1 footnote b)';}
    }
    if(!row && od===20){
      var g2=gnum(r.grade);
      if(g2===null) return;
      if(g2>=55){row={L1:2.787,L2:3.715,L4:4.0};how='coupling grade J55 and K55 and higher (Table 1 footnote e)';}
      else {row={L1:2.854,L2:3.715,L4:4.0};how='coupling grade lower than J55 and K55 (Table 1 footnote d)';}
    }
    if(!row && ALL[String(od)]){row=ALL[String(od)];how='all weights of this size';}
    if(!row && OTHERS[String(od)]){row=OTHERS[String(od)];how='the weights the table does not list separately';}
    if(!row) return;
    r.threadLen=row.L1;
    r.threadLenDef=DEF;
    if(!r.ver) r.ver=[];
    ['threadLen','threadLenDef'].forEach(function(f){ if(r.ver.indexOf(f)<0) r.ver.push(f); });
    r.notes=(r.notes?r.notes+' ':'')+'Thread length from API 5B Table 1 (L1, end of pipe to hand-tight plane) for '+how+'; the same table gives L2 '+row.L2+' in and L4 '+row.L4+' in.';
    n15++;
  });
  window.TR_THREADLEN_15=n15;
})();
