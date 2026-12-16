/* ThreadRef patch layer 20 - the CS box outside diameter band, in the note, where no nominal exists.
   Layer 19 gave CS its coupling outside diameter wherever a published tubing reference prints a
   single figure. Four CS sizes are not in that reference at all, and the maker's own blanking
   dimensions document prints their box outside diameter only as a minimum and a maximum. A band is
   not a value for a field that holds one number, so those rows keep "not published" and the note
   carries the band exactly as the document states it. No figure is derived from the band.
   Source: TenarisHydril CS blanking dimensions, document TSH-BD-40.0001, page 1, columns
   "Box, Regular Outside Diameter, min/max",
   https://www.tenaris.com/media/wxelr55r/tenarishydril_cs.pdf */
(function(){
  var R=window.TR_ROWS||[];
  var BAND={"1.900|2.90":"2.108 to 2.118","1.900|3.64":"2.157 to 2.167","1.900|4.19":"2.174 to 2.184",
            "5.500|17.00":"5.910 to 5.930","5.500|20.00":"5.995 to 6.015","5.500|23.00":"6.080 to 6.100","5.500|26.00":"6.175 to 6.195","5.500|26.80":"6.265 to 6.285",
            "6.625|28.00":"7.200 to 7.220","6.625|32.00":"7.290 to 7.310","6.625|35.00":"7.370 to 7.390",
            "7.000|29.00":"7.560 to 7.580","7.000|32.00":"7.630 to 7.650","7.000|35.00":"7.700 to 7.720","7.000|38.00":"7.765 to 7.785"};
  var n=0;
  R.forEach(function(r){
    if(r.thread!=='TenarisHydril CS') return;
    if(r.cplOD!==undefined&&r.cplOD!==null&&r.cplOD!=='') return;
    var od=Number(r.od), w=Number(r.weight);
    if(!isFinite(od)||!isFinite(w)) return;
    var b=BAND[od.toFixed(3)+'|'+w.toFixed(2)];
    if(!b) return;
    if((r.notes||'').indexOf('only as a band')>=0) return;
    r.notes=(r.notes?r.notes+' ':'')+'The maker prints the box outside diameter for this size and weight only as a band, '+b+' in (TenarisHydril CS blanking dimensions TSH-BD-40.0001, page 1, box regular outside diameter min/max), with no single nominal figure, so the coupling OD stays not published.';
    n++;
  });
  window.TR_CSBAND_20=n;
})();
