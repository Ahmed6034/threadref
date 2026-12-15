/* ThreadRef patch layer 16 - API NU and EUE tubing coupling outside diameter.
   The 89 non-upset and 71 external-upset tubing rows built from API RP 5C1 carry thread data but no
   coupling dimensions. A coupling maker's catalogue prints the coupling outside diameter for both
   families, size by size, in its API EUE and API NUE tubing couplings tables. Coupling outside
   diameter for these API connections is fixed by size, not by weight, so it is applied by size and
   nothing else. The same table also prints a special-clearance outside diameter for 2-3/8, 2-7/8
   and 3-1/2 in; the regular figure is the one applied and the special clearance figure is named in
   the row note so the two are not confused. The table prints no coupling inside diameter for these
   connections, so coupling ID stays "not published". A size the table does not print keeps
   "not published" too.
   Source: Keddco Oilfield Couplings catalogue, page 1, "API External Upset End (EUE) Tubing
   Couplings" and "API Nonupset End (NUE) Tubing Couplings" tables,
   https://keddco.com/wp-content/uploads/2022/08/OilCountry-Catalog-OilfieldCouplings.pdf */
(function(){
  var R=window.TR_ROWS||[];
  /* coupling outside diameter by pipe size: [regular, special clearance or null] */
  var EUE={"1.050":[1.660,null],"1.315":[1.990,null],"1.660":[2.200,null],"1.900":[2.500,null],"2.375":[3.063,2.910],"2.875":[3.668,3.460],"3.500":[4.500,4.180],"4.000":[5.000,null],"4.500":[5.563,null]};
  var NUE={"1.315":[1.660,null],"1.660":[2.054,null],"1.900":[2.200,null],"2.375":[2.875,null],"2.875":[3.500,null],"3.500":[4.250,null],"4.000":[4.750,null],"4.500":[5.200,null]};
  var n=0;
  R.forEach(function(r){
    var fam=null;
    if(r.thread==='API EUE tubing') fam=EUE;
    else if(r.thread==='API NU (NUE) tubing') fam=NUE;
    if(!fam) return;
    if(r.cplOD!==undefined&&r.cplOD!==null&&r.cplOD!=='') return;
    var od=Number(r.od);
    if(!isFinite(od)) return;
    var v=fam[od.toFixed(3)];
    if(!v) return;
    r.cplOD=v[0];
    if(!r.ver) r.ver=[];
    if(r.ver.indexOf('cplOD')<0) r.ver.push('cplOD');
    var which=(r.thread==='API EUE tubing')?'EUE':'NUE';
    var note='Coupling outside diameter from the Keddco couplings catalogue, page 1, API '+which+' tubing couplings table, for the '+od+' in coupling size';
    note+=(v[1]!==null)?'; the same table prints '+v[1]+' in for the special-clearance coupling.':'.';
    note+=' That table prints no coupling inside diameter for these connections.';
    r.notes=(r.notes?r.notes+' ':'')+note;
    n++;
  });
  window.TR_CPLOD_16=n;
})();
