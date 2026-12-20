/* ThreadRef patch layer 40 - puts the right coupling outside diameter back on the nine JFE Bear rows and marks
   the figures that source states.
   Layer 39 withdrew a coupling outside diameter of 5.000 in from these rows because it is the 4-1/2 in size's
   figure and smaller than the pipe. The maker's own JFEBEAR data table has now been checked directly: the JFE
   Steel JFEBEAR catalogue (e1c-007.pdf) prints, per size and weight, the pipe inside diameter, the drift, the
   coupling outside diameter, the coupling length and the make-up length. Read against it, those nine rows carry
   the correct drift, coupling length and make-up loss already, and only the coupling outside diameter was wrong.
   The column reading was checked before use: on the 1,584 JFE Bear rows whose drift, coupling length and make-up
   loss are already marked as source-stated, every one equals this table's corresponding column exactly, with no
   mismatches, which is what identifies those columns.
     7 in 23.00 and 32.00: coupling OD 7.693, coupling length 11.369, make-up loss 5.030, drift 6.241 / 5.969
     8-5/8 in 32.00 and 40.00: coupling OD 9.318, coupling length 11.769, make-up loss 5.230, drift 7.796 / 7.600
     9-5/8 in 40.00, 43.50, 47.00 and 53.50: coupling OD 10.485, coupling length 11.769, make-up loss 5.230
     9-5/8 in 58.40: coupling OD 10.625, coupling length 11.769, make-up loss 5.230
   Coupling outside diameter, coupling length, make-up loss and drift are added to each row's list of source-stated
   fields because this table prints them for these exact rows. The coupling inside diameter is left as it was and
   stays unverified: this table prints no connection inside diameter, so nothing here establishes that figure or
   what it measures. No other value is touched. */
(function(){
  var R=window.TR_ROWS||[];
  var T={
    '7.000|23.00':{od:7.693,len:11.369,ml:5.030,drift:6.241},
    '7.000|32.00':{od:7.693,len:11.369,ml:5.030,drift:5.969},
    '8.625|32.00':{od:9.318,len:11.769,ml:5.230,drift:7.796},
    '8.625|40.00':{od:9.318,len:11.769,ml:5.230,drift:7.600},
    '9.625|40.00':{od:10.485,len:11.769,ml:5.230,drift:8.679},
    '9.625|43.50':{od:10.485,len:11.769,ml:5.230,drift:8.599},
    '9.625|47.00':{od:10.485,len:11.769,ml:5.230,drift:8.525},
    '9.625|53.50':{od:10.485,len:11.769,ml:5.230,drift:8.379},
    '9.625|58.40':{od:10.625,len:11.769,ml:5.230,drift:8.279}
  };
  var n=0;
  R.forEach(function(r){
    if(r.thread!=='JFE Bear (JFEBEAR)') return;
    var k=Number(r.od).toFixed(3)+'|'+Number(r.weight).toFixed(2);
    var t=T[k];
    if(!t) return;
    if(r.cplLen!=null&&Math.abs(r.cplLen-t.len)>1e-6) return;
    if(r.makeupLoss!=null&&Math.abs(r.makeupLoss-t.ml)>1e-6) return;
    r.cplOD=t.od;
    r.cplLen=t.len;
    r.makeupLoss=t.ml;
    if(r.drift==null) r.drift=t.drift;
    var v=(r.ver&&r.ver.length)?r.ver.slice():[];
    ['cplOD','cplLen','makeupLoss','drift'].forEach(function(f){ if(v.indexOf(f)<0) v.push(f); });
    r.ver=v;
    var note=(r.notes||'').replace(/\s+$/,'');
    if(note.indexOf('Coupling outside diameter '+t.od)!=-1){ r.notes=note; n++; return; }
    note=note+' Coupling outside diameter '+t.od+' in, coupling length '+t.len+' in, make-up loss '+t.ml+' in and drift '+t.drift+' in are the figures this size and weight carry in the JFE Steel JFEBEAR catalogue data table (e1c-007.pdf), PDF page 7, read from its coupling outside diameter, coupling length, make-up length and drift columns; that column reading was checked against the 1,584 JFE Bear rows already carrying these values and every one agrees. The coupling outside diameter recorded here earlier, 5.000 in, was the 4-1/2 in size figure and has been replaced. Coupling inside diameter is not printed by that table and stays unverified.';
    r.notes=note;
    n++;
  });
  window.TR_BEAR40=n;
})();
