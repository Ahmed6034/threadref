/* ThreadRef patch layer 54 - thread taper for the VAM TOP family (VAM TOP, VAM TOP HC, VAM TOP HT).
   The taper field has been empty on every row; these three flyers print it for the connection.
   Source 1: VAM TOP product page, Sumitomo Metals, PDF Collage_5v_1011 dated 22 May 2012, PDF page 2, the
   Thread form callout prints the four size bands for threads per inch and then "Taper 1:16" with no size
   qualification, so it applies to every VAM TOP size.
   https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TOP_4v_sumitomo_0512_BAT2.pdf
   Source 2: Sumitomo Metals VAM TOP HC flyer, document VAM_TOPHC_3v_USA_1009 (third edition, USA, October
   2009), PDF page 2, Thread form callout: "O 5 in to 7 3/4 in - 5 TPI, Taper 1:16". Every VAM TOP HC row lies
   inside that band.
   https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TOPHC_sumitomo_1209.pdf
   Source 3: Sumitomo Metals VAM TOP HT flyer, document VAM_TopHT_sumitomo_1209 (December 2009), PDF page 2,
   Thread form callout: "O 4 1/2 in to 7 in - 5 TPI, Taper 1:16". Every VAM TOP HT row lies inside that band.
   https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TopHT_sumitomo_1209.pdf
   The taper field is in/in, so the printed ratio 1:16 is stored as its exact decimal 0.0625 in/in (1 divided by
   16, the same number written another way, not a derived or averaged quantity). All three pages were rendered
   and read as images in earlier rounds; this layer only adds the taper and its note. No other family is
   touched, and the families whose documents print no taper stay blank. */
(function(){
  var URLTOP="https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TOP_4v_sumitomo_0512_BAT2.pdf";
  var URLHC="https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TOPHC_sumitomo_1209.pdf";
  var URLHT="https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TopHT_sumitomo_1209.pdf";
  var TAPER=0.0625;
  var R=window.TR_ROWS||[];
  var set=0, a=0, b=0, c=0;
  R.forEach(function(r){
    var fam=r.thread, sent=null, guard=null;
    if(fam==="VAM TOP"){
      sent=" Thread taper 1:16, stored as 0.0625 in/in, from the VAM TOP product page (Sumitomo Metals, Collage_5v_1011, 22 May 2012), PDF page 2, Thread form callout, which prints Taper 1:16 with no size qualification. "+URLTOP;
      guard="Collage_5v_1011";
    } else if(fam==="VAM TOP HC"){
      sent=" Thread taper 1:16, stored as 0.0625 in/in, from the Sumitomo Metals VAM TOP HC flyer, document VAM_TOPHC_3v_USA_1009 (third edition, USA, October 2009), PDF page 2, Thread form callout: O 5 in to 7 3/4 in, 5 TPI, Taper 1:16. "+URLHC;
      guard="VAM_TOPHC_3v_USA_1009";
    } else if(fam==="VAM TOP HT"){
      sent=" Thread taper 1:16, stored as 0.0625 in/in, from the Sumitomo Metals VAM TOP HT flyer, document VAM_TopHT_sumitomo_1209 (December 2009), PDF page 2, Thread form callout: O 4 1/2 in to 7 in, 5 TPI, Taper 1:16. "+URLHT;
      guard="VAM_TopHT_sumitomo_1209";
    } else return;
    if(r.taper!=null) return;
    r.taper=TAPER;
    var v=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(v.indexOf("taper")<0) v.push("taper");
    r.ver=v;
    var note=(r.notes||"");
    if(note.indexOf(guard)<0) note=note.replace(/\s+$/,"")+sent;
    r.notes=note;
    set++; if(fam==="VAM TOP") a++; else if(fam==="VAM TOP HC") b++; else c++;
  });
  window.TR_LAYER54_TAPER=set;
  window.TR_LAYER54_TOP=a;
  window.TR_LAYER54_HC=b;
  window.TR_LAYER54_HT=c;
})();
