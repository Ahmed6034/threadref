/* ThreadRef patch layer 51 - threads per inch for VAM TOP HC and VAM TOP HT.
   Source 1: Sumitomo Metals VAM TOP HC product flyer, document VAM_TOPHC_3v_USA_1009 (third edition, USA,
   October 2009; PDF created 10 Dec 2009), PDF page 2: the Thread form callout on the connection diagram
   prints "O 5 in to 7 3/4 in - 5 TPI, Taper 1:16". Every VAM TOP HC row in this catalogue lies between
   5.000 in and 7.750 in, so the stated band covers all of them.
   https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TOPHC_sumitomo_1209.pdf
   Source 2: Sumitomo Metals VAM TOP HT product flyer, document VAM_TopHT_sumitomo_1209 (December 2009
   edition; PDF created 18 Mar 2010), PDF page 2: the Thread form callout prints
   "O 4 1/2 in to 7 in - 5 TPI, Taper 1:16". Every VAM TOP HT row in this catalogue lies between 4.500 in and
   7.000 in, so the stated band covers all of them.
   https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TopHT_sumitomo_1209.pdf
   Both pages were rendered and read as images before use. The 2023 Vallourec VAM TOP brochure was checked
   first and prints no pitch for these variants, only their names, so the licensee flyers above are the exact
   source. Nothing here is carried over from the standard VAM TOP bands in layer 48; each variant is filled
   from its own document. No other family is touched. */
(function(){
  var URLHC="https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TOPHC_sumitomo_1209.pdf";
  var URLHT="https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TopHT_sumitomo_1209.pdf";
  var R=window.TR_ROWS||[];
  var set=0, sethc=0, setht=0, outside=0;
  R.forEach(function(r){
    var o=Number(r.od), t=null, sent=null, lo=null, hi=null;
    if(r.thread==="VAM TOP HC"){ lo=5.000; hi=7.750; }
    else if(r.thread==="VAM TOP HT"){ lo=4.500; hi=7.000; }
    else return;
    if(!(o>=lo-0.001 && o<=hi+0.001)){ outside++; return; }
    t=5;
    if(r.thread==="VAM TOP HC"){
      sent=" Threads per inch 5 from the Sumitomo Metals VAM TOP HC flyer, document VAM_TOPHC_3v_USA_1009 (third edition, USA, October 2009), PDF page 2, Thread form callout: O 5 in to 7 3/4 in, 5 TPI, taper 1:16; this row at "+o+" in falls inside that stated band. "+URLHC;
    } else {
      sent=" Threads per inch 5 from the Sumitomo Metals VAM TOP HT flyer, document VAM_TopHT_sumitomo_1209 (December 2009), PDF page 2, Thread form callout: O 4 1/2 in to 7 in, 5 TPI, taper 1:16; this row at "+o+" in falls inside that stated band. "+URLHT;
    }
    if(r.tpi!=null) return;
    r.tpi=t;
    var v=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(v.indexOf("tpi")<0) v.push("tpi");
    r.ver=v;
    var note=(r.notes||"");
    var guard=(r.thread==="VAM TOP HC")?"VAM_TOPHC_3v_USA_1009":"VAM_TopHT_sumitomo_1209";
    if(note.indexOf(guard)<0) note=note.replace(/\s+$/,"")+sent;
    r.notes=note;
    set++; if(r.thread==="VAM TOP HC") sethc++; else setht++;
  });
  window.TR_LAYER51_TPI=set;
  window.TR_LAYER51_HC=sethc;
  window.TR_LAYER51_HT=setht;
  window.TR_LAYER51_OUTSIDE=outside;
})();
