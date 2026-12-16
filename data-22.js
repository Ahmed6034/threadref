/* ThreadRef patch layer 22 - the outside diameter label for the integral connections.
   The reference table these rows take their outside diameter from heads the column Dc and defines it
   as the connection outside diameter, and it classifies CS, PH-6, PH-4, PJD, Wedge 503 and Wedge 511
   as integral, not threaded and coupled. Tenaris's own finished-dimension documents label the same
   figure on the box end, not on a coupling. So on those families the field is not a coupling outside
   diameter and is not labelled as one any more: it reads "Connection OD (Dc)", the column and the
   meaning the source gives it, and the row note still names the document and page. Threaded and
   coupled families keep "Coupling OD" because a separate coupling is what the figure describes.
   Values are unchanged by this layer: it sets a label only.
   Sources: World Oil 2014 Tubing Reference Tables, the type line and column Dc of each table
   (https://worldoil.com/media/1060/tubing_tables.pdf); TenarisHydril CS and PH6 blanking dimensions
   (TSH-BD-40.0001 and TSH-BD-40.0003), which label the figure on the BOX side. */
(function(){
  var R=window.TR_ROWS||[];
  var INTEGRAL={'TenarisHydril CS':1,'TenarisHydril PH6':1,'TenarisHydril PH4':1,'TenarisHydril PJD':1,'TenarisHydril Wedge 503':1,'TenarisHydril Wedge 511':1};
  var LABEL='Connection OD (Dc)';
  var n=0;
  R.forEach(function(r){
    if(!INTEGRAL[r.thread]) return;
    if(r.odLabel===LABEL) return;
    r.odLabel=LABEL;
    n++;
  });
  window.TR_ODLABEL_22=n;
})();
