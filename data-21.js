/* ThreadRef patch layer 21 - TenarisHydril Blue coupling dimensions at the three large sizes.
   Layer 14 matched the Blue brochure's technical data tables to the Blue rows by size and weight,
   and left three sizes alone because the torque reference the rows came from names them 7-3/4,
   11-7/8 and 13-1/2 in while the part of the brochure table I had read stopped at 7-5/8, 11-3/4 and
   13-3/8. The brochure does print those three sizes, in the same technical data tables, further
   down: the 7-3/4 in rows sit in the 5-1/2 to 9-5/8 table and the 11-7/8 and 13-1/2 in rows in the
   9-5/8 to 13-5/8 table. Each value is read from those rows and matched by size and weight; nothing
   is inferred and rows already carrying a value are untouched.
   Source: TenarisHydril Blue brochure, technical data tables pages 14 and 16,
   https://www.tenaris.com/umbraco/surface/downloads/pdf?url=%2Fmedia%2Feqljxkqm%2Fbluebrochure.pdf */
(function(){
  var R=window.TR_ROWS||[];
  /* size|weight : [coupling OD, connection inside diameter, coupling length, brochure page] */
  var BIG={"7.750|46.10":[8.740,6.691,11.496,14],"7.750|47.60":[8.740,6.632,11.496,14],"7.750|48.60":[8.772,6.600,11.496,14],"7.750|51.80":[8.843,6.506,11.496,14],"7.750|56.10":[8.937,6.380,11.496,14],
           "11.875|58.80":[12.854,10.973,12.283,16],"11.875|71.80":[12.854,10.879,12.283,16],
           "13.500|81.40":[14.488,12.400,12.992,16]};
  var n=0;
  R.forEach(function(r){
    if(r.thread!=='Tenaris Blue (2018 torque reference)') return;
    var od=Number(r.od), w=Number(r.weight);
    if(!isFinite(od)||!isFinite(w)) return;
    var v=BIG[od.toFixed(3)+'|'+w.toFixed(2)];
    if(!v) return;
    var touched=false;
    if(r.cplOD===undefined||r.cplOD===null||r.cplOD===''){r.cplOD=v[0];touched=true;}
    if(r.cplID===undefined||r.cplID===null||r.cplID===''){r.cplID=v[1];touched=true;}
    if(r.cplLen===undefined||r.cplLen===null||r.cplLen===''){r.cplLen=v[2];touched=true;}
    if(!touched) return;
    if(!r.ver) r.ver=[];
    ['cplOD','cplID','cplLen'].forEach(function(f){ if(r[f]!==undefined&&r[f]!==null&&r[f]!==''&&r.ver.indexOf(f)<0) r.ver.push(f); });
    r.notes=(r.notes?r.notes+' ':'')+'Coupling dimensions from the TenarisHydril Blue brochure, technical data table p. '+v[3]+'.';
    n++;
  });
  window.TR_BLUE_21=n;
})();
