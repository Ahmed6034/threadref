/* ThreadRef patch layer 13 - coupling outside diameter for TenarisHydril CS and PH-4, and for
   API 8-Round STC and LTC. This file changes no existing value: it adds one field, cplOD, to rows
   that had none, and names the document each number came from in the row note.
   TenarisHydril CS and PH-4: World Oil 2014 Tubing Reference Tables, CS table on p. T-126 and
   PH-4 table on p. T-127, column Dc (pin coupling outside diameter). That table prints no value
   in the coupling inside diameter column (Ac) for these connections, so cplID stays "not published".
   API 8-Round: Joy Pipe casing and tubing data, 8 round thread table, column "Coupling OD". The
   API coupling outside diameter depends on pipe size only, so it is matched by size.
   Rows the sources do not cover are left exactly as they were, with cplOD empty ("not published"). */
(function(){
  var R=window.TR_ROWS||[];
  var CS_SRC='World Oil 2014 Tubing Reference Tables, TenarisHydril CS table, p. T-126';
  var CS_URL='https://worldoil.com/media/1060/tubing_tables.pdf';
  var P4_SRC='World Oil 2014 Tubing Reference Tables, TenarisHydril PH-4 table, p. T-127';
  var API_SRC='Joy Pipe casing and tubing data, 8 round thread table, coupling OD column';
  var API_URL='https://joypipe.com/wp-content/uploads/2018/07/casing.pdf';
  var WO={"1.050|1.20":1.327,"1.050|1.50":1.327,"1.315|1.80":1.552,"1.315|2.25":1.6,"1.660|2.40":1.883,"1.660|3.02":1.927,"1.660|3.24":1.927,"2.063|3.25":2.33,"2.063|4.50":2.46,"2.375|4.70":2.7,"2.375|5.30":2.75,"2.875|6.50":3.21,"3.500|9.20":3.915,"3.500|10.30":3.915,"4.000|11.00":4.417,"4.500|12.75":4.92,"4.500|13.50":4.955,"5.000|18.00":5.515,"5.000|20.30":5.585,"5.000|21.40":5.63,"5.000|23.20":5.7,"5.000|24.10":5.735,"5.000|27.00":5.835,"2.875|11.00":3.75,"2.875|11.65":3.75,"3.500|16.70":4.5,"3.500|17.05":4.563,"4.000|19.00":5.0,"4.000|21.10":5.09,"4.000|22.50":5.188,"4.500|21.60":5.5,"4.500|24.00":5.563,"4.500|26.50":5.688};
  var JOY={"4.500":5.0,"5.000":5.563,"5.500":6.05,"6.625":7.39,"7.000":7.656,"7.625":8.5,"8.625":9.625,"9.625":10.625,"10.750":11.75,"11.750":12.75};
  var i,r,k,od,w,n1=0,n2=0;
  function key2(od,w){return od.toFixed(3)+'|'+w.toFixed(2);}
  function key1(od){return od.toFixed(3);}
  function note(r,txt,url){
    r.notes=(r.notes?r.notes+' ':'')+txt;
    if(!r.sourceUrl&&url){r.sourceUrl=url;}
    if(!r.ver)r.ver=[];
    if(r.ver.indexOf('cplOD')<0)r.ver.push('cplOD');
  }
  for(i=0;i<R.length;i++){
    r=R[i]; if(r.cplOD!==undefined&&r.cplOD!==null&&r.cplOD!=='') continue;
    od=Number(r.od); w=Number(r.weight);
    if(!isFinite(od)||!isFinite(w)) continue;
    if(r.thread==='TenarisHydril CS'||r.thread==='TenarisHydril PH4'){
      k=key2(od,w);
      if(WO[k]!==undefined){
        r.cplOD=WO[k];
        note(r,'Coupling OD '+WO[k]+' in from '+((r.thread==='TenarisHydril PH4')?P4_SRC:CS_SRC)+'.',CS_URL);
        n1++;
      }
    }else if(r.thread==='API 8-Round STC'||r.thread==='API 8-Round LTC'){
      k=key1(od);
      if(JOY[k]!==undefined){
        r.cplOD=JOY[k];
        note(r,'Coupling OD '+JOY[k]+' in from '+API_SRC+'.',API_URL);
        n2++;
      }
    }
  }
  window.TR_CPLOD_13={tenaris:n1,api:n2};
})();
