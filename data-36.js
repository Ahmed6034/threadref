/* ThreadRef patch layer 36 - drift and make-up loss for the five Tenaris Blue sizes that were still blank.
   Layer 31 filled the TenarisHydril Blue 2018 torque-reference rows from the brochure technical data tables, but
   missed the 11-3/4 in group and the single 13-1/2 in row: on PDF page 16 the 11-3/4 heading appears once and the
   remaining three weights continue under it with the size column left empty, so a parser keyed on a printed size
   skipped them. The page prints, for each of these rows, a STANDARD DRIFT DIAMETER column, a SPECIAL DRIFT
   DIAMETER column, a CONNECTION INSIDE DIAMETER column and a MAKE-UP LOSS column. The app's field names match
   those headings, and the coupling outside diameter, coupling length and connection inside diameter already on
   these rows agree with the same printed rows (12.752 / 11.693 / 10.950 at 11-3/4 54.00, and so on), which
   confirms the rows being filled are the rows on that page.
     11-3/4 54.00: standard drift 10.724, special drift dash, make-up loss 5.065
     11-3/4 60.00: standard drift 10.616, special drift 10.625, make-up loss 5.065
     11-3/4 65.00: standard drift 10.526, special drift 10.625, make-up loss 5.065
     11-3/4 71.00: standard drift 10.430, special drift dash, make-up loss 5.065
     13-1/2 81.40: standard drift 12.153, special drift 12.250, make-up loss 5.719
   The drift taken is the standard column, labelled drift type Standard, and where the row also prints a special
   drift figure the note says so and says it is not the default. No other value is touched. */
(function(){
  var R=window.TR_ROWS||[];
  var T={
    '11.750|54.00':{d:10.724,s:null,l:5.065},
    '11.750|60.00':{d:10.616,s:10.625,l:5.065},
    '11.750|65.00':{d:10.526,s:10.625,l:5.065},
    '11.750|71.00':{d:10.430,s:null,l:5.065},
    '13.500|81.40':{d:12.153,s:12.250,l:5.719}
  };
  var n=0,missed=[];
  R.forEach(function(r){
    if(r.thread!=='Tenaris Blue (2018 torque reference)') return;
    if(r.drift!=null) return;
    var k=Number(r.od).toFixed(3)+'|'+Number(r.weight).toFixed(2);
    var t=T[k];
    if(!t){missed.push(k);return;}
    r.drift=t.d;
    r.driftType='Standard';
    r.makeupLoss=t.l;
    var v=(r.ver&&r.ver.length)?r.ver.slice():[];
    ['drift','driftType','makeupLoss'].forEach(function(f){ if(v.indexOf(f)<0) v.push(f); });
    r.ver=v;
    var note=(r.notes||'').replace(/\s+$/,'');
    note=note+' Drift '+t.d+' in is the brochure standard drift diameter for this size and weight, TenarisHydril Blue brochure technical data table, PDF page 16, standard drift column.';
    if(t.s!=null) note=note+' The special drift column prints '+t.s+' in for the same row; that is not the default and is not the figure shown.';
    note=note+' Make-up loss '+t.l+' in is the brochure make-up loss column on the same page and row.';
    r.notes=note;
    n++;
  });
  window.TR_BLUE16_36=n;
  window.TR_BLUE16_36_MISSED=missed.join(',');
})();
