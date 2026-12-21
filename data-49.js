/* ThreadRef patch layer 49 - threads per inch for TenarisHydril Blue Riser.
   Source: TenarisHydril Running Manual, Connection Specific Running Guidelines, TenarisHydril Blue Riser Connection,
   IDM Code GDL00368/5, March 2020, PDF page 4, under the heading "Blue Riser Configuration": the connection is
   printed as 4 TPI at 11-7/8 in and smaller, and 3 TPI at 12-3/4 in and larger. The page was rendered and read as an
   image before use, so the figures are taken from the Blue Riser page itself.
   https://www.tenaris.com/umbraco/surface/downloads/pdf?url=%2Fmedia%2Fgv0lwhwp%2Fthblueriserrunningguidelines.pdf
   (this URL returns a file byte-identical to the copy the layer was built from, sha256 5a6442bc...)
   Every Blue Riser size in the catalogue falls inside one of the two stated bands and both band edges (11-7/8 and
   12-3/4) are the exact sizes the document names, so nothing here is interpolated: 7-5/8, 8-5/8, 9-5/8, 9-7/8,
   10-3/4, 11, 11-3/4 and 11-7/8 take 4; 12-3/4, 13-3/8, 13-5/8, 14 and 16 take 3.
   No other family is touched. */
(function(){
  var URL='https://www.tenaris.com/umbraco/surface/downloads/pdf?url=%2Fmedia%2Fgv0lwhwp%2Fthblueriserrunningguidelines.pdf';
  var R=window.TR_ROWS||[];
  var set=0;
  R.forEach(function(r){
    if(r.thread!=='TenarisHydril Blue Riser') return;
    var o=Number(r.od), t=null;
    if(o<=11.875) t=4; else if(o>=12.75) t=3;
    if(t==null) return;
    if(r.tpi!=null) return;
    r.tpi=t;
    var v=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(v.indexOf('tpi')<0) v.push('tpi');
    r.ver=v;
    var note=(r.notes||'');
    var sent=' Threads per inch '+t+' from the TenarisHydril Running Manual, Connection Specific Running Guidelines, TenarisHydril Blue Riser Connection, IDM Code GDL00368/5, March 2020, PDF page 4, Blue Riser Configuration, which prints 4 TPI at 11-7/8 in and smaller and 3 TPI at 12-3/4 in and larger; this row\u2019s size falls in the '+t+' TPI band. '+URL;
    if(note.indexOf('GDL00368')<0) note=note.replace(/\s+$/,'')+sent;
    r.notes=note;
    set++;
  });
  window.TR_LAYER49_TPI=set;
})();
