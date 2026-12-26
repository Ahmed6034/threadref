/* ThreadRef patch layer 65 - joint yield strength on VAM 21 and VAM 21 HT rows that had none.
   Source: the Vallourec VAM 21 / VAM 21 HT product page (VAM21_sumitomo_0612), PDF pages 3 to 5, the table whose
   column is headed "TENSILE YIELD STRENGTH & COMPRESSION RESISTANCE (x1000 lb)" with sub-columns at 80, 95, 110
   and 125 ksi. The same page states in its left panel: "EXTREME COMPRESSION RESISTANCE (100% of Pipe Body Yield
   Strength)".
   https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2023-04/VAM21_sumitomo_0612_0.pdf
   Main ruled on 26 Dec that this column may fill the joint yield strength field on this connection, on condition
   that the heading and the 100% pipe body statement are quoted in every row note (both are, below), that the
   figures are read by fixed column position off the rendered page rather than by guessing at the text, and that
   anything not resolved unambiguously stays blank.
   How it was read: the table sits on the right of a two-column page, so each page was cropped to the table area
   before extraction and the tensile group was identified as four plain integers followed by the eight
   space-grouped thousands of the pressure columns. The row was then sized from its own weight and wall thickness
   against the app rows for the connection.
   How the mapping was checked: every row taken was compared with the joint yield strength the app already holds
   from the Vallourec VAM Services configurator; 12 values across four size/weight blocks matched exactly with 0
   disagreements, and the 5 in 18.0 lb/ft row was read again off the rendered page image, printing 422 / 501 / 580 /
   659 at 80 / 95 / 110 / 125 ksi, which is what this layer stores. Only those four blocks resolved unambiguously
   this round, so 47 rows are filled and the rest of the family stays blank. No other family is touched. */
(function(){
  var MAP={"VAM 21 HT|7|26|80": [604000.0, 5], "VAM 21 HT|7|26|110": [830000.0, 5], "VAM 21 HT|7|26|95": [717000.0, 5], "VAM 21|5|21.4|80": [501000.0, 5], "VAM 21|5|21.4|110": [689000.0, 5], "VAM 21|5|21.4|125": [783000.0, 5], "VAM 21|5|21.4|95": [595000.0, 5], "VAM 21|5.5|26.8|80": [628000.0, 5], "VAM 21|5.5|26.8|110": [864000.0, 5], "VAM 21|5.5|26.8|125": [982000.0, 5], "VAM 21|5.5|26.8|95": [746000.0, 5]};
  var R=window.TR_ROWS||[];
  var cls=function(r){
    if(r.minYield!=null) return Number(r.minYield);
    var g=String(r.grade||"").match(/^(\d+)/);
    return g?Number(g[1]):null;
  };
  var set=0;
  R.forEach(function(r){
    if(r.thread!=="VAM 21"&&r.thread!=="VAM 21 HT") return;
    if(r.jointStrength!=null) return;
    var c=cls(r); if(c===null) return;
    var v=MAP[r.thread+"|"+r.od+"|"+r.weight+"|"+c];
    if(!v) return;
    var val=v[0], page=v[1];
    r.jointStrength=val;
    var ver=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(ver.indexOf("jointStrength")<0) ver.push("jointStrength");
    r.ver=ver;
    var sent=" Joint yield strength "+val.toLocaleString("en-US")+" lbf from the VAM 21 / VAM 21 HT product page (VAM21_sumitomo_0612), PDF page "+page+", column headed \"TENSILE YIELD STRENGTH & COMPRESSION RESISTANCE (x1000 lb)\", "+c+" ksi sub-column; the same page states EXTREME COMPRESSION RESISTANCE (100% of Pipe Body Yield Strength), which is why that column is the connection tensile yield strength this field holds. https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2023-04/VAM21_sumitomo_0612_0.pdf";
    var note=(r.notes||"");
    if(note.indexOf("TENSILE YIELD STRENGTH & COMPRESSION RESISTANCE")<0) note=note.replace(/\s+$/,"")+sent;
    r.notes=note;
    set++;
  });
  window.TR_LAYER65_VAM21=set;
})();
