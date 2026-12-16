/* ThreadRef patch layer 24 - correction to the CS band note at 5-1/2 in.
   Layer 20 keyed one band to the wrong weight: it carried the 5-1/2 in row for 28.40 lb/ft under
   26.80 lb/ft. The blanking document prints 5-1/2 in at 17.00, 20.00, 23.00, 26.00 and 28.40 lb/ft
   and has no 26.80 row at all, so a row at 26.80 was quoting a band the document does not give it
   while the 28.40 row went without. This layer strips the band sentence wherever it was set on that
   size and sets it again from the document, weight by weight. Nothing else is touched and no
   diameter value is changed.
   Source: TenarisHydril CS blanking dimensions, document TSH-BD-40.0001, page 1, box regular outside
   diameter min/max, https://www.tenaris.com/media/wxelr55r/tenarishydril_cs.pdf */
(function(){
  var R=window.TR_ROWS||[];
  var BAND={"5.500|17.00":"5.910 to 5.930","5.500|20.00":"5.995 to 6.015","5.500|23.00":"6.080 to 6.100","5.500|26.00":"6.175 to 6.195","5.500|28.40":"6.265 to 6.285"};
  var RE=/The maker prints the box outside diameter for this size and weight only as a band, [^.]*\./g;
  var n=0,stripped=0;
  R.forEach(function(r){
    if(r.thread!=='TenarisHydril CS') return;
    if(Number(r.od)!==5.5) return;
    var before=r.notes||'';
    var after=before.replace(RE,'').replace(/\s+/g,' ').replace(/\s+$/,'');
    if(after!==before){stripped++;}
    var w=Number(r.weight);
    var b=isFinite(w)?BAND['5.500|'+w.toFixed(2)]:null;
    if(b){
      after=(after?after+' ':'')+'The maker prints the box outside diameter for this size and weight only as a band, '+b+' in (TenarisHydril CS blanking dimensions TSH-BD-40.0001, page 1, box regular outside diameter min/max), with no single nominal figure, so the coupling OD stays not published.';
    }
    r.notes=after;
    n++;
  });
  window.TR_CSFIX_24=n;
  window.TR_CSFIX_24_STRIPPED=stripped;
})();
