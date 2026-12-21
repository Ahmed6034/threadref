/* ThreadRef patch layer 48 - threads per inch for VAM TOP, from the manufacturer's own product page.
   Source: Vallourec VAM product-line brochure covering VAM 21, VAM TOP, VAM TOP HC, VAM TOP HT and the rest
   (PDF titled Collapse_5v_1011, dated 22 May 2012, held at
   https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TOP_4v_sumitomo_0512_BAT2.pdf).
   Its VAM TOP page is PDF page 2, headed VAM TOP, and the thread-form annotation on that page states the pitch by
   size band: 2-3/8 and 2-7/8 in 8 TPI; 3-1/2 to 4-1/2 in 6 TPI; 5 to 7-3/4 in 5 TPI; 8-5/8 in and above 4 TPI;
   taper 1:16. The page was rendered and read as an image before use, so the bands are taken from the VAM TOP page
   itself and not from a neighbouring product.
   This is a band statement, not a per-row table, and the row notes say so. Every VAM TOP size in the catalogue
   (2-3/8, 2-7/8, 3-1/2, 4, 4-1/2, 5, 5-1/2, 5-3/4, 6-5/8, 7 in) falls inside one of the stated bands, and none sits
   in a gap between them. Two rows already carried a figure (3-1/2 and 4-1/2 at 6); they agree with the bands and only
   take the source-stated mark.
   VAM TOP HC, VAM TOP HT, VAM 21, VAM 21 HT and DINO VAM are different connections and are not touched here. */
(function(){
  function band(od){
    var o=Number(od);
    if(o===2.375||o===2.875) return 8;
    if(o>=3.5&&o<=4.5) return 6;
    if(o>=5&&o<=7.75) return 5;
    if(o>=8.625) return 4;
    return null;
  }
  var URL='https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TOP_4v_sumitomo_0512_BAT2.pdf';
  var R=window.TR_ROWS||[];
  var set=0, marked=0;
  R.forEach(function(r){
    if(r.thread!=='VAM TOP') return;
    var t=band(r.od);
    if(t==null) return;
    var note=(r.notes||'');
    var sent=' Threads per inch '+t+' from the manufacturer\u2019s VAM TOP product page (VAM 21 / VAM TOP product-line brochure, PDF page 2, thread-form annotation), which states the pitch by size band: 2-3/8 and 2-7/8 in 8 TPI, 3-1/2 to 4-1/2 in 6 TPI, 5 to 7-3/4 in 5 TPI, 8-5/8 in and above 4 TPI. This row\u2019s size falls in the '+t+' TPI band; the document prints no per-row table. '+URL;
    if(r.tpi==null){
      r.tpi=t;
      var v=(r.ver&&r.ver.length)?r.ver.slice():[];
      if(v.indexOf('tpi')<0) v.push('tpi');
      r.ver=v;
      if(note.indexOf('VAM TOP product page')<0) note=note.replace(/\s+$/,'')+sent;
      r.notes=note; set++;
    } else if(r.tpi===t){
      var v2=(r.ver&&r.ver.length)?r.ver.slice():[];
      if(v2.indexOf('tpi')<0){
        v2.push('tpi'); r.ver=v2;
        if(note.indexOf('VAM TOP product page')<0) note=note.replace(/\s+$/,'')+sent;
        r.notes=note; marked++;
      }
    }
  });
  window.TR_LAYER48_TPI=set;
  window.TR_LAYER48_MARKED=marked;
})();
