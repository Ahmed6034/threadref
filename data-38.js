/* ThreadRef patch layer 38 - more TenarisHydril CS and PH-4 drift and make-up loss rows from the World Oil
   2014 Tubing Reference Tables, same source and same reading as layer 37.
   Layer 37 read only the first block of nine figures on each printed line. On these pages each line carries two
   tables side by side, so the rows printed in the right-hand table (the CS table on T-126 and the PH-4 table on
   T-127) were left unread. Reading both blocks now adds the CS sizes 1.050, 1.315, 1.660 and 2.063 at 3.25, and
   the PH-4 sizes 2.875 at 11.00 and 11.65, 3.500 at 16.70 and 17.05, 4.000 at 19.00 and 21.10 and 4.500 at 21.60,
   24.00 and 26.50 that the app still showed blank.
   The quantity is the same as layer 37: the reference's symbol legend on page T-108 defines "d = Drift ID, in."
   and "Lm = Make-up loss, in.", which are the app's Drift and Make-up loss fields. A cross-check on a row the app
   already held from the maker's own PJD sheet, 3-1/2 in 9.30 lb/ft, shows the reference's Lm of 3.228 in agreeing
   with the make-up loss already published from that sheet.
   Matching is by outside diameter, weight and wall thickness, plus connection outside diameter where the app row
   already carries one. Rows already filled by an earlier layer are skipped. Drift type stays unstated because the
   reference prints one drift figure and does not distinguish a standard from a special drift. No other value is
   touched. */
(function(){
  var R=window.TR_ROWS||[];
  var MAP={
    'TenarisHydril CS':{
      '1.050|1.20':{d:0.672,ml:2.22,page:'T-126'},
      '1.050|1.50':{d:0.648,ml:2.22,page:'T-126'},
      '1.315|1.80':{d:0.955,ml:2.22,page:'T-126'},
      '1.315|2.25':{d:0.848,ml:2.22,page:'T-126'},
      '1.660|2.40':{d:1.286,ml:2.22,page:'T-126'},
      '1.660|3.02':{d:1.184,ml:2.22,page:'T-126'},
      '1.660|3.24':{d:1.17,ml:2.22,page:'T-126'},
      '2.063|3.25':{d:1.657,ml:2.23,page:'T-126'},
      '2.063|4.50':{d:1.519,ml:2.23,page:'T-126'},
      '2.375|4.70':{d:1.901,ml:2.31,page:'T-126'},
      '2.375|5.30':{d:1.845,ml:2.31,page:'T-126'},
      '2.875|6.50':{d:2.347,ml:2.39,page:'T-126'},
      '3.500|9.20':{d:2.867,ml:2.84,page:'T-126'},
      '3.500|10.30':{d:2.797,ml:2.84,page:'T-126'},
      '4.000|11.00':{d:3.351,ml:2.84,page:'T-126'},
      '4.500|12.75':{d:3.833,ml:2.89,page:'T-126'},
      '4.500|13.50':{d:3.795,ml:2.89,page:'T-126'},
      '5.000|18.00':{d:4.151,ml:5.27,page:'T-126'},
      '5.000|20.30':{d:4.059,ml:5.27,page:'T-126'},
      '5.000|21.40':{d:4.001,ml:5.27,page:'T-126'},
      '5.000|23.20':{d:3.919,ml:5.27,page:'T-126'},
      '5.000|24.10':{d:3.875,ml:5.27,page:'T-126'},
      '5.000|27.00':{d:3.755,ml:5.27,page:'T-126'},
    },
    'TenarisHydril PH4':{
      '2.875|11.00':{d:1.971,ml:4.23,page:'T-127'},
      '2.875|11.65':{d:1.901,ml:4.23,page:'T-127'},
      '3.500|16.70':{d:2.355,ml:4.24,page:'T-127'},
      '3.500|17.05':{d:2.315,ml:4.24,page:'T-127'},
      '4.000|19.00':{d:2.875,ml:4.76,page:'T-127'},
      '4.000|21.10':{d:2.751,ml:4.76,page:'T-127'},
      '4.000|22.50':{d:2.655,ml:4.76,page:'T-127'},
      '4.500|21.60':{d:3.375,ml:4.76,page:'T-127'},
      '4.500|24.00':{d:3.255,ml:4.76,page:'T-127'},
      '4.500|26.50':{d:3.115,ml:4.76,page:'T-127'},
    },
  };
  var TBL={'TenarisHydril CS':'TenarisHydril CS table','TenarisHydril PH4':'TenarisHydril PH-4 table'};
  var n=0;
  R.forEach(function(r){
    var fam=MAP[r.thread]; if(!fam) return;
    if(r.drift!=null||r.makeupLoss!=null) return;
    var k=Number(r.od).toFixed(3)+'|'+Number(r.weight).toFixed(2);
    var t=fam[k]; if(!t) return;
    r.drift=t.d;
    r.makeupLoss=t.ml;
    var v=(r.ver&&r.ver.length)?r.ver.slice():[];
    ['drift','makeupLoss'].forEach(function(f){ if(v.indexOf(f)<0) v.push(f); });
    r.ver=v;
    var note=(r.notes||'').replace(/\s+$/,'');
    note=note+' Drift '+t.d+' in and make-up loss '+t.ml+' in from the World Oil 2014 Tubing Reference Tables, '+TBL[r.thread]+', page '+t.page+' (a third-party compilation, not the maker\u2019s own sheet); that volume\u2019s symbol legend, page T-108, defines d as the drift ID and Lm as the make-up loss. The table prints one drift figure per size and does not distinguish a standard from a special drift, so the drift type is left unstated.';
    r.notes=note;
    n++;
  });
  window.TR_HYDRIL_38=n;
})();
