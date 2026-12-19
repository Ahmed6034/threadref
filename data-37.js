/* ThreadRef patch layer 37 - drift and make-up loss for the TenarisHydril CS, PH-6 and PH-4 rows, from the
   World Oil 2014 Tubing Reference Tables that these rows already cite for coupling outside diameter.
   That reference prints, for each connection and size, a column headed "d" and one headed "Lm", and its symbol
   legend on page T-108 defines them: "d = Drift ID, in." and "Lm = Make-up loss, in." The app's fields are Drift
   and Make-up loss, so the quantity and the label agree at the source; nothing is relabelled or computed here.
   The figures are printed per size and weight, so every grade of one size and weight takes the same value.
   Only size and weight combinations whose row in the reference matches the app row on outside diameter, weight
   and wall thickness (and, where the app already carries one, on the connection outside diameter) are filled;
   the rest stay "not published". The reference is a third-party compilation, not the maker's own sheet, so the
   row note says so and the rows keep their existing unconfirmed-for-field-use wording. The drift type is left
   unstated because this table prints one drift figure and does not distinguish a standard from a special drift.
   No other value is touched. */
(function(){
  var R=window.TR_ROWS||[];
  var MAP={
    'TenarisHydril CS':{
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
    'TenarisHydril PH6':{
      '3.500|12.95':{d:2.625,ml:3.35,page:'T-127'},
      '2.875|7.90':{d:2.229,ml:3.04,page:'T-127'},
      '2.875|9.50':{d:2.101,ml:3.03,page:'T-127'},
      '2.375|5.95':{d:1.773,ml:3.05,page:'T-127'},
      '2.375|6.20':{d:1.759,ml:3.05,page:'T-127'},
      '2.375|6.60':{d:1.691,ml:3.05,page:'T-127'},
      '2.375|7.70':{d:1.609,ml:3.05,page:'T-127'},
      '2.875|8.70':{d:2.165,ml:3.04,page:'T-127'},
      '2.875|10.70':{d:1.997,ml:3.02,page:'T-127'},
      '3.500|14.30':{d:2.515,ml:3.35,page:'T-127'},
      '3.500|15.80':{d:2.423,ml:3.34,page:'T-127'},
      '4.000|13.40':{d:3.215,ml:3.32,page:'T-127'},
      '4.000|16.10':{d:3.045,ml:3.31,page:'T-127'},
      '4.500|15.50':{d:3.701,ml:3.34,page:'T-127'},
      '4.500|17.00':{d:3.615,ml:3.34,page:'T-127'},
      '4.500|19.20':{d:3.515,ml:3.34,page:'T-127'},
    },
    'TenarisHydril PH4':{
      '2.875|11.00':{d:1.971,ml:4.23,page:'T-127'},
      '2.875|11.65':{d:1.901,ml:4.23,page:'T-127'},
      '3.500|16.70':{d:2.355,ml:4.24,page:'T-127'},
      '3.500|17.05':{d:2.315,ml:4.24,page:'T-127'},
      '4.000|19.00':{d:2.875,ml:4.76,page:'T-127'},
      '4.000|21.10':{d:2.751,ml:4.76,page:'T-127'},
    },
  };
  var TBL={'TenarisHydril CS':'TenarisHydril CS table','TenarisHydril PH6':'TenarisHydril PH-6 table','TenarisHydril PH4':'TenarisHydril PH-4 table'};
  var n=0,left=[];
  R.forEach(function(r){
    var fam=MAP[r.thread]; if(!fam) return;
    if(r.drift!=null||r.makeupLoss!=null) return;
    var k=Number(r.od).toFixed(3)+'|'+Number(r.weight).toFixed(2);
    var t=fam[k]; if(!t){left.push(r.thread+' '+k);return;}
    r.drift=t.d;
    r.makeupLoss=t.ml;
    var v=(r.ver&&r.ver.length)?r.ver.slice():[];
    ['drift','makeupLoss'].forEach(function(f){ if(v.indexOf(f)<0) v.push(f); });
    r.ver=v;
    var note=(r.notes||'').replace(/\s+$/,'');
    note=note+' Drift '+t.d+' in and make-up loss '+t.ml+' in from the World Oil 2014 Tubing Reference Tables, '+TBL[r.thread]+', page '+t.page+' (a third-party compilation, not the maker\u2019s own sheet); that page\u2019s symbol legend, page T-108, defines d as the drift ID and Lm as the make-up loss. The table prints one drift figure per size and does not distinguish a standard from a special drift, so the drift type is left unstated.';
    r.notes=note;
    n++;
  });
  window.TR_HYDRIL_37=n;
  window.TR_HYDRIL_37_LEFT=left.slice(0,20).join(', ');
})();
