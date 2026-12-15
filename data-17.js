/* ThreadRef patch layer 17 - API casing coupling outside diameter for the large sizes, and Buttress.
   Layer 13 filled coupling outside diameter for API 8-round casing from a mill table that stops at
   11-3/4 in, so the 13-3/8, 16, 18-5/8 and 20 in rows kept "not published". A coupling maker's
   catalogue prints the same column for the full range, and it agrees with the mill table on every
   size they both print (4-1/2 through 11-3/4), which is why it is safe to use for the sizes the
   other table does not reach. The same catalogue prints the Buttress casing coupling outside
   diameter, which the app had nowhere. Coupling outside diameter for these API connections is
   fixed by pipe size, so it is matched by size and by nothing else; rows that already carry a
   value are left alone, and a size the table does not print keeps "not published".
   Source: Keddco Oilfield Couplings catalogue, page 2, "API Round Thread Casing Couplings" and
   page 1, "API Buttress Thread Casing Couplings",
   https://keddco.com/wp-content/uploads/2022/08/OilCountry-Catalog-OilfieldCouplings.pdf */
(function(){
  var R=window.TR_ROWS||[];
  /* pipe size : coupling outside diameter, API round thread casing (both STC and LTC) */
  var ROUND={"4.500":5.000,"5.000":5.563,"5.500":6.050,"6.625":7.390,"7.000":7.656,"7.625":8.500,"8.625":9.625,"9.625":10.625,"10.750":11.750,"11.750":12.750,"13.375":14.375,"16.000":17.000,"18.625":20.000,"20.000":21.000};
  /* pipe size : [regular coupling OD, special clearance coupling OD or null], API Buttress casing */
  var BTC={"4.500":[5.000,4.875],"5.000":[5.563,5.375],"5.500":[6.050,5.875],"6.625":[7.390,7.000],"7.000":[7.656,7.375],"7.625":[8.500,8.125],"8.625":[9.625,9.125],"9.625":[10.625,10.125],"10.750":[11.750,11.250],"11.750":[12.750,null],"13.375":[14.375,null],"16.000":[17.000,null],"18.625":[20.000,null],"20.000":[21.000,null]};
  var n=0;
  R.forEach(function(r){
    if(r.cplOD!==undefined&&r.cplOD!==null&&r.cplOD!=='') return;
    var od=Number(r.od);
    if(!isFinite(od)) return;
    var key=od.toFixed(3), val=null, note=null;
    if(r.thread==='API 8-Round STC'||r.thread==='API 8-Round LTC'){
      val=ROUND[key];
      if(val===undefined){return;}
      note='Coupling outside diameter '+val+' in from the Keddco couplings catalogue, page 2, API Round Thread Casing Couplings table, for '+od+' in pipe (that table prints the same figure for short and long thread).';
    } else if(r.thread==='API Buttress'){
      var v=BTC[key];
      if(!v) return;
      val=v[0];
      note='Coupling outside diameter '+val+' in from the Keddco couplings catalogue, page 1, API Buttress Thread Casing Couplings table, for '+od+' in pipe';
      note+=(v[1]!==null)?'; the same table prints '+v[1]+' in for the special-clearance coupling.':'.';
    } else return;
    if(val===null) return;
    r.cplOD=val;
    if(!r.ver) r.ver=[];
    if(r.ver.indexOf('cplOD')<0) r.ver.push('cplOD');
    r.notes=(r.notes?r.notes+' ':'')+note;
    n++;
  });
  window.TR_CPLOD_17=n;
})();
