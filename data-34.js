/* ThreadRef patch layer 34 - make-up loss for the API NU and API EUE tubing rows.
   Each of these rows already names the table it was built from and already prints that table's L1 (thread
   length, shown in the app) and L2 in its note. The same table rows carry L4, the make-up loss, which the app
   showed as not published. L4 depends only on the pipe size and the thread type, so every row of one size takes
   the same figure; nothing is derived, averaged or inferred.
     API Spec 5B Table 6, non-upset tubing thread dimensions: L4 1.094 in at 1.050, 1.125 at 1.315, 1.250 at
     1.660, 1.375 at 1.900, 1.625 at 2.375, 2.063 at 2.875, 2.313 at 3.500, 2.375 at 4.000, 2.563 at 4.500.
     API Spec 5B Table 7, external-upset tubing thread dimensions: L4 1.125 in at 1.050, 1.250 at 1.315, 1.375
     at 1.660, 1.438 at 1.900, 1.938 at 2.375, 2.125 at 2.875, 2.375 at 3.500, 2.500 at 4.000, 2.625 at 4.500.
   L4 is the length from the end of the pipe to the centre face of the coupling at hand-tight make-up. The figures
   were checked against the API 5B tables as reproduced in the Pro Pipe thread dimension sheet, page 1, and against
   the L4 values each row's own note already records. No other value on these rows is touched. */
(function(){
  var R=window.TR_ROWS||[];
  var L4={
    'API NU (NUE) tubing':{1.05:1.094,1.315:1.125,1.66:1.25,1.9:1.375,2.375:1.625,2.875:2.063,3.5:2.313,4:2.375,4.5:2.563},
    'API EUE tubing':{1.05:1.125,1.315:1.25,1.66:1.375,1.9:1.438,2.375:1.938,2.875:2.125,3.5:2.375,4:2.5,4.5:2.625}
  };
  var TBL={
    'API NU (NUE) tubing':'Table 6, non-upset tubing thread dimensions',
    'API EUE tubing':'Table 7, external-upset tubing thread dimensions'
  };
  var n=0,left=[];
  R.forEach(function(r){
    var m=L4[r.thread];
    if(!m) return;
    if(r.makeupLoss!=null) return;
    var v=m[Number(r.od)];
    if(v==null){left.push(r.thread+' '+r.od);return;}
    r.makeupLoss=v;
    var vv=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(vv.indexOf('makeupLoss')<0) vv.push('makeupLoss');
    r.ver=vv;
    var note=(r.notes||'').replace(/\s+$/,'');
    r.notes=note+' Make-up loss '+v+' in is the L4 figure for this pipe size in API Spec 5B '+TBL[r.thread]+' (end of pipe to centre face of coupling at hand-tight make-up), the same table and page the row already cites for L1 and L2.';
    n++;
  });
  window.TR_MLOSS_34=n;
  window.TR_MLOSS_34_LEFT=left.join(', ');
})();
