/* ThreadRef patch layer 18 - thread length for API tubing and API long-thread casing.
   Layer 15 gave the API 8-round short-thread casing rows their thread length from API 5B Table 1.
   The same standard prints the tubing and long-thread casing tables the same way, and two
   independent reproductions of those tables agree value for value: a steel pipe supplier's API 5B
   dimension tables and a pipe mill's thread dimension sheet. Their figures for the short-thread
   casing table also match the figures layer 15 read from the standard itself, which is why these
   two are trusted for the tables the standard copy at hand stops short of.
   The value is L1, the length from the end of the pipe to the hand-tight plane, and the row note
   also carries L2 and L4 so the three are never confused. API tubing thread length is fixed by
   pipe size, so it is matched by size; nothing is inferred.
   Left alone: long-thread casing at 9-5/8 and 20 in, where both tables print two different figures
   for one size and this reproduction does not print the footnote that says which grade each row
   belongs to. Buttress is left alone too, because API 5B gives it a complete-thread length L7
   rather than the L1 the field means.
   Sources: API 5B Tables 4, 6 and 7 as tabulated at https://zc-steel-pipe.com/specs/api-5b/ and
   https://www.propipecanada.com/wp-content/uploads/2018/07/Pro-Pipe-Thread-Dimensions.pdf */
(function(){
  var R=window.TR_ROWS||[];
  /* pipe size : [L1, L2, L4] */
  var NU={"1.050":[0.448,0.925,1.094],"1.315":[0.479,0.956,1.125],"1.660":[0.604,1.081,1.250],"1.900":[0.729,1.206,1.375],"2.375":[0.979,1.456,1.625],"2.875":[1.417,1.894,2.063],"3.500":[1.667,2.144,2.313],"4.000":[1.591,2.140,2.375],"4.500":[1.779,2.328,2.563]};
  var EUE={"1.050":[0.479,0.956,1.125],"1.315":[0.604,1.081,1.250],"1.660":[0.729,1.206,1.375],"1.900":[0.792,1.269,1.438],"2.375":[1.154,1.703,1.938],"2.875":[1.341,1.890,2.125],"3.500":[1.591,2.140,2.375],"4.000":[1.716,2.265,2.500],"4.500":[1.841,2.390,2.625]};
  var LTC={"4.500":[1.921,2.715,3.000],"5.000":[2.296,3.090,3.375],"5.500":[2.421,3.215,3.500],"6.625":[2.796,3.590,3.875],"7.000":[2.921,3.715,4.000],"7.625":[2.979,3.840,4.125],"8.625":[3.354,4.215,4.500]};
  var n=0;
  R.forEach(function(r){
    if(r.threadLen!==undefined&&r.threadLen!==null&&r.threadLen!=='') return;
    var od=Number(r.od);
    if(!isFinite(od)) return;
    var key=od.toFixed(3), v=null, def=null, tab=null;
    if(r.thread==='API NU (NUE) tubing'){v=NU[key];def='API 5B L1, end of pipe to hand-tight plane (non-upset tubing)';tab='Table 6, non-upset tubing thread dimensions';}
    else if(r.thread==='API EUE tubing'){v=EUE[key];def='API 5B L1, end of pipe to hand-tight plane (external-upset tubing)';tab='Table 7, external-upset tubing thread dimensions';}
    else if(r.thread==='API 8-Round LTC'){v=LTC[key];def='API 5B L1, end of pipe to hand-tight plane (long-thread casing)';tab='Table 4, casing long-thread dimensions';}
    else return;
    if(!v) return;
    r.threadLen=v[0];
    r.threadLenDef=def;
    if(!r.ver) r.ver=[];
    ['threadLen','threadLenDef'].forEach(function(f){ if(r.ver.indexOf(f)<0) r.ver.push(f); });
    r.notes=(r.notes?r.notes+' ':'')+'Thread length '+v[0]+' in from API 5B '+tab+' for '+od+' in pipe (L1, end of pipe to hand-tight plane); the same table gives L2 '+v[1]+' in and L4 '+v[2]+' in.';
    n++;
  });
  window.TR_THREADLEN_18=n;
})();
