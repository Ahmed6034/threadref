/* ThreadRef patch layer 19 - a single coupling outside diameter for TenarisHydril CS and PH6.
   Both connections print their box outside diameter in a maker's document only as a tolerance band,
   which is not a value that belongs in a field that holds one number. A published tubing reference
   table prints a single coupling outside diameter for each size and weight of both connections,
   in its column headed Dc, which is exactly the figure this field wants. That is the number used
   here: no band, no midpoint, no endpoint. Where the reference prints no row for a size and weight,
   the row keeps "not published". Rows that already carry a coupling outside diameter are untouched.
   Source: World Oil 2014 Tubing Reference Tables, TenarisHydril CS table and TenarisHydril PH-6
   table, page T-126 (CS) and page T-127 (PH-6), column Dc,
   https://worldoil.com/media/1060/tubing_tables.pdf */
(function(){
  var R=window.TR_ROWS||[];
  var CS={"1.050|1.20":1.327,"1.050|1.50":1.327,"1.315|1.80":1.552,"1.315|2.25":1.600,"1.660|2.40":1.883,"1.660|3.02":1.927,"1.660|3.24":1.927,"1.660|2.90":2.113,"1.660|3.64":2.162,"1.660|4.19":2.162,"2.063|3.25":2.330,"2.063|4.50":2.460,"2.375|4.70":2.700,"2.375|5.30":2.750,"2.375|5.95":2.913,"2.875|6.50":3.210,"2.875|7.90":3.260,"2.875|8.70":3.260,"3.500|9.20":3.915,"3.500|10.30":3.915,"4.000|11.00":4.417,"4.500|12.75":4.920,"4.500|13.50":4.921,"5.000|18.00":5.515,"5.000|20.30":5.585,"5.000|21.40":5.630,"5.000|23.20":5.700,"5.000|24.10":5.735,"5.000|27.00":5.835};
  var PH6={"2.375|5.95":2.906,"2.375|6.20":2.938,"2.375|6.60":3.032,"2.375|7.70":3.125,"2.875|7.90":3.438,"2.875|8.70":3.500,"2.875|9.50":3.625,"2.875|10.70":3.688,"3.500|12.95":4.313,"3.500|14.30":4.410,"3.500|15.80":4.500,"4.000|13.40":4.625,"4.000|16.10":4.765,"4.500|15.50":5.125,"4.500|17.00":5.210,"4.500|19.20":5.313};
  var n=0;
  R.forEach(function(r){
    if(r.cplOD!==undefined&&r.cplOD!==null&&r.cplOD!=='') return;
    var od=Number(r.od), w=Number(r.weight);
    if(!isFinite(od)||!isFinite(w)) return;
    var key=od.toFixed(3)+'|'+w.toFixed(2), map=null, page=null, name=null;
    if(r.thread==='TenarisHydril CS'){map=CS;page='T-126';name='CS';}
    else if(r.thread==='TenarisHydril PH6'){map=PH6;page='T-127';name='PH-6';}
    else return;
    var v=map[key];
    if(v===undefined) return;
    r.cplOD=v;
    if(!r.ver) r.ver=[];
    if(r.ver.indexOf('cplOD')<0) r.ver.push('cplOD');
    r.notes=(r.notes?r.notes+' ':'')+'Coupling outside diameter '+v+' in from the World Oil 2014 Tubing Reference Tables, TenarisHydril '+name+' table, page '+page+', column Dc, for '+od+' in '+w+' lb/ft.';
    n++;
  });
  window.TR_CPLOD_19=n;
})();
