/* ThreadRef patch layer 50 - threads per inch for TenarisHydril Blue Max and DINO VAM.
   Source 1: TenarisHydril Running Manual, Connection Specific Running Guidelines, TenarisHydril Blue Max
   Connection, IDM Code GDL00367/5, issued 04/Jun/2025, PDF page 4, heading "Blue Max Configuration":
   the page prints "Designed with Dopeless Technology / Twin Start Thread / 4 TPI Hooked Thread" beside the
   connection diagram. The statement carries no size qualification, and the document scope says these
   guidelines apply to Blue Max connections, all variants. The page was rendered and read as an image before
   use. Every Blue Max row here takes 4.
   https://www.tenaris.com/umbraco/surface/downloads/pdf?url=%2Fmedia%2Fvojottqs%2Frg-bluemax.pdf
   Source 2: Vallourec DINO VAM brochure (file Vallourec_DINO_VAM_Brochure.pdf, PDF created 19 Nov 2024),
   PDF page 2: the connection is described as having "coarse 3 TPI tapered hooked threads", and the PRODUCT
   RANGE block on the same page gives OD 7 in to 16 in, which covers every DINO VAM size in this catalogue.
   The page was rendered and read as an image before use. Every DINO VAM row here takes 3.
   https://www.vallourec.com/app/uploads/sites/2/2023/09/Vallourec_DINO_VAM_Brochure.pdf
   A 2021 Nippon Steel DINO VAM flyer states the same 3 TPI but prints the range as 9-5/8 in to 16 in; the
   Vallourec brochure is newer, states the 7 in to 16 in range, and does not qualify the pitch by size.
   No other family is touched. */
(function(){
  var URLBM="https://www.tenaris.com/umbraco/surface/downloads/pdf?url=%2Fmedia%2Fvojottqs%2Frg-bluemax.pdf";
  var URLDV="https://www.vallourec.com/app/uploads/sites/2/2023/09/Vallourec_DINO_VAM_Brochure.pdf";
  var R=window.TR_ROWS||[];
  var set=0, setbm=0, setdv=0;
  R.forEach(function(r){
    var t=null, sent=null;
    if(r.thread==="TenarisHydril Blue Max"){
      t=4;
      sent=" Threads per inch 4 from the TenarisHydril Running Manual, Connection Specific Running Guidelines, TenarisHydril Blue Max Connection, IDM Code GDL00367/5, issued 04/Jun/2025, PDF page 4, Blue Max Configuration, which prints a twin start 4 TPI hooked thread with no size qualification and covers all Blue Max variants. "+URLBM;
    } else if(r.thread==="DINO VAM"){
      t=3;
      sent=" Threads per inch 3 from the Vallourec DINO VAM brochure, PDF page 2, which describes the connection as having coarse 3 TPI tapered hooked threads and gives the product range as OD 7 in to 16 in on the same page. "+URLDV;
    }
    if(t==null) return;
    if(r.tpi!=null) return;
    r.tpi=t;
    var v=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(v.indexOf("tpi")<0) v.push("tpi");
    r.ver=v;
    var note=(r.notes||"");
    var guard=(r.thread==="DINO VAM")?"Vallourec DINO VAM brochure":"GDL00367";
    if(note.indexOf(guard)<0) note=note.replace(/\s+$/,"")+sent;
    r.notes=note;
    set++; if(r.thread==="DINO VAM") setdv++; else setbm++;
  });
  window.TR_LAYER50_TPI=set;
  window.TR_LAYER50_BM=setbm;
  window.TR_LAYER50_DV=setdv;
})();
