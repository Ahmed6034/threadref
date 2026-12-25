/* ThreadRef patch layer 61 - joint yield strength for the Tenaris Blue (2018 torque reference) rows that had none.
   Source: TenarisHydril Blue brochure, TSH / PC / Version 05, October 2018, the performance table on printed page 13
   (the same document the family rows already cite, held locally as /downloads/blue_brochure.pdf), block headed
   "JOINT YIELD STRENGTH" with columns 55, 80, 90, 95, 110 and 125 ksi and the unit line "x 1000 lb".
   https://www.tenaris.com/media/eqljxkqm/bluebrochure.pdf
   The performance block prints no size or weight on its own lines; each line belongs to the dimensional line above it
   on the facing page. The two blocks were read together: 48 dimensional lines and 48 performance lines on the same
   page, matched one for one in order, and each dimensional line was then sized from its own weight and wall thickness
   against the app rows for this connection (weight plus wall is unique per size here). All 48 resolved with no
   ambiguity.
   How the mapping was checked before use: the sibling Tenaris Blue family already carries joint yield strength on 400
   rows from this same brochure. Running this table against those gave 64 matches and 0 disagreements, allowing 600 lb
   for the fact that the older layer stored whole thousands (104.3 thousand lb was stored as 104,000). This layer
   stores the printed figure exactly, so 104.3 becomes 104,300 lbf.
   Coverage: this page prints sizes 2-3/8 through 5 in only, and only the 55 and 90 ksi columns are used here because
   those are the classes this family carries at those sizes. 96 rows filled; the larger sizes are on later pages and
   are not covered by this layer. No other family is touched. */
(function(){
  var MAP={"2.375|4.6|55": 71700, "2.375|4.6|90": 117300, "2.375|5.1|55": 81200, "2.375|5.1|90": 132900, "2.375|5.8|55": 93100, "2.375|5.8|90": 152300, "2.375|6.3|55": 101400, "2.375|6.3|90": 165900, "2.375|6.6|55": 106100, "2.375|6.6|90": 173500, "2.375|7.35|55": 118400, "2.375|7.35|90": 193800, "2.875|6.4|55": 99700, "2.875|6.4|90": 163100, "2.875|7.8|55": 124000, "2.875|7.8|90": 202800, "2.875|8.6|55": 136600, "2.875|8.6|90": 223500, "2.875|9.35|55": 148900, "2.875|9.35|90": 243700, "2.875|9.8|55": 157200, "2.875|9.8|90": 257200, "2.875|10.5|55": 168200, "2.875|10.5|90": 275200, "2.875|10.7|55": 172900, "2.875|10.7|90": 282900, "3.5|7.7|55": 122600, "3.5|7.7|90": 200600, "3.5|9.2|55": 142500, "3.5|9.2|90": 233100, "3.5|10.2|55": 160400, "3.5|10.2|90": 262400, "3.5|12.7|55": 202500, "3.5|12.7|90": 331300, "3.5|13.7|55": 220300, "3.5|13.7|90": 360500, "3.5|14.3|55": 228100, "3.5|14.3|90": 373300, "3.5|14.7|55": 236700, "3.5|14.7|90": 387400, "3.5|15.5|55": 248700, "3.5|15.5|90": 406900, "4|8.2|55": 125100, "4|8.2|90": 204600, "4|9.5|55": 147400, "4|9.5|90": 241200, "4|10.9|55": 169200, "4|10.9|90": 276900, "4|13.2|55": 209300, "4|13.2|90": 342500, "4|14.85|55": 237700, "4|14.85|90": 388900, "4|16.1|55": 257000, "4|16.1|90": 420600, "4|16.5|55": 265200, "4|16.5|90": 434000, "4|18.9|55": 302400, "4|18.9|90": 494800, "4.5|10.5|55": 165500, "4.5|10.5|90": 270800, "4.5|11.6|55": 183600, "4.5|11.6|90": 300500, "4.5|12.6|55": 198000, "4.5|12.6|90": 324100, "4.5|13.5|55": 211000, "4.5|13.5|90": 345300, "4.5|15.2|55": 242500, "4.5|15.2|90": 396700, "4.5|16.6|55": 267300, "4.5|16.6|90": 437400, "4.5|17|55": 270500, "4.5|17|90": 442600, "4.5|17.7|55": 284700, "4.5|17.7|90": 465800, "4.5|18.9|55": 302400, "4.5|18.9|90": 494800, "4.5|21.5|55": 345600, "4.5|21.5|90": 565500, "5|13|55": 207500, "5|13|90": 339500, "5|15|55": 240600, "5|15|90": 393700, "5|18|55": 290100, "5|18|90": 474700, "5|20.3|55": 323700, "5|20.3|90": 529700, "5|20.8|55": 333800, "5|20.8|90": 546300, "5|21.4|55": 344600, "5|21.4|90": 563900, "5|23.2|55": 373500, "5|23.2|90": 611200, "5|24.1|55": 388700, "5|24.1|90": 636100, "5|26.7|55": 430900, "5|26.7|90": 705200};
  var R=window.TR_ROWS||[];
  var set=0;
  R.forEach(function(r){
    if(r.thread!=="Tenaris Blue (2018 torque reference)") return;
    if(r.jointStrength!=null) return;
    var my=r.minYield;
    if(my==null){var g=String(r.grade||"").match(/^(\d+)\s*ksi/);if(g)my=Number(g[1]);}
    if(my==null) return;
    var v=MAP[r.od+"|"+r.weight+"|"+Number(my)];
    if(v==null) return;
    r.jointStrength=v;
    var ver=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(ver.indexOf("jointStrength")<0) ver.push("jointStrength");
    r.ver=ver;
    var sent=" Joint yield strength "+v.toLocaleString("en-US")+" lbf from the TenarisHydril Blue brochure (TSH / PC / Version 05, October 2018), printed page 13, block headed JOINT YIELD STRENGTH, "+Number(my)+" ksi column, the unit line reading x 1000 lb; the printed figure is "+(v/1000)+" thousand lb. https://www.tenaris.com/media/eqljxkqm/bluebrochure.pdf";
    var note=(r.notes||"");
    if(note.indexOf("block headed JOINT YIELD STRENGTH")<0) note=note.replace(/\s+$/,"")+sent;
    r.notes=note;
    set++;
  });
  window.TR_LAYER61_JOINT=set;
})();
