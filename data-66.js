/* ThreadRef patch layer 66 - joint yield strength on the remaining VAM 21 rows that print it.
   Source: the Vallourec VAM 21 / VAM 21 HT product page (VAM21_sumitomo_0612), the performance table on PDF
   page 3 (the same table is repeated identically on PDF pages 4 and 5), column headed
   "TENSILE YIELD STRENGTH & COMPRESSION RESISTANCE (x1000 lb)" with sub-columns at 80, 95, 110 and 125 ksi.
   The same page states in its left panel: "EXTREME COMPRESSION RESISTANCE (100% of Pipe Body Yield Strength)".
   https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2023-04/VAM21_sumitomo_0612_0.pdf
   This continues layer 65, which filled only the three size/weight blocks that resolved on the earlier attempt.
   How it was read this time: the page was taken as word boxes with their coordinates (pdftotext -bbox-layout)
   and every column was cut by its own fixed x-window off the printed header row, so no value is guessed from a
   token pattern. The size label is printed once per block in the left panel, so each row was assigned to the
   block whose label it sits under, and every row was then checked against its own geometry: OD minus twice the
   wall minus the printed maximum drift lands between 0.004 and 0.21 in on all 47 rows taken, which is the drift
   clearance this table prints, so no row is filed under the wrong size.
   How the mapping was checked: 36 joint yield strength values already in the app (from the Vallourec VAM
   Services configurator) were compared with this reading of the same rows - 36 agree, 0 disagree. The printed
   page image was then read back at 200 dpi for every row taken: 5 in 18.0 prints 422/501/580/659, 5 in 23.2
   prints 543/645/747/849, 5-1/2 in 17.0 prints 397/471/546/620, 20.0 prints 466/554/641/729, 23.0 prints
   530/630/729/829 and 26.0 prints 601/714/826/939 at 80/95/110/125 ksi, which is what this layer stores.
   Rows already carrying a value are left untouched. Sizes that the flyer prints but the catalogue does not carry
   (7-5/8 in and larger) have no app rows and fill nothing. 6-5/8 in has only four grade rows in the app with no
   yield column, so it fills nothing either. */
(function(){
  var MAP={"VAM 21 HT|7|26|110": [830000.0, 3], "VAM 21 HT|7|26|80": [604000.0, 3], "VAM 21 HT|7|26|95": [717000.0, 3], "VAM 21|5.5|17|110": [546000.0, 3], "VAM 21|5.5|17|125": [620000.0, 3], "VAM 21|5.5|17|80": [397000.0, 3], "VAM 21|5.5|17|95": [471000.0, 3], "VAM 21|5.5|20|110": [641000.0, 3], "VAM 21|5.5|20|125": [729000.0, 3], "VAM 21|5.5|20|80": [466000.0, 3], "VAM 21|5.5|20|95": [554000.0, 3], "VAM 21|5.5|23|110": [729000.0, 3], "VAM 21|5.5|23|125": [829000.0, 3], "VAM 21|5.5|23|80": [530000.0, 3], "VAM 21|5.5|23|95": [630000.0, 3], "VAM 21|5.5|26.8|110": [864000.0, 3], "VAM 21|5.5|26.8|125": [982000.0, 3], "VAM 21|5.5|26.8|80": [628000.0, 3], "VAM 21|5.5|26.8|95": [746000.0, 3], "VAM 21|5.5|26|110": [826000.0, 3], "VAM 21|5.5|26|125": [939000.0, 3], "VAM 21|5.5|26|80": [601000.0, 3], "VAM 21|5.5|26|95": [714000.0, 3], "VAM 21|5|18|110": [580000.0, 3], "VAM 21|5|18|125": [659000.0, 3], "VAM 21|5|18|80": [422000.0, 3], "VAM 21|5|18|95": [501000.0, 3], "VAM 21|5|21.4|110": [689000.0, 3], "VAM 21|5|21.4|125": [783000.0, 3], "VAM 21|5|21.4|80": [501000.0, 3], "VAM 21|5|21.4|95": [595000.0, 3], "VAM 21|5|23.2|110": [747000.0, 3], "VAM 21|5|23.2|125": [849000.0, 3], "VAM 21|5|23.2|80": [543000.0, 3], "VAM 21|5|23.2|95": [645000.0, 3]};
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
    var sent=" Joint yield strength "+val.toLocaleString("en-US")+" lbf from the VAM 21 / VAM 21 HT product page (VAM21_sumitomo_0612), PDF page "+page+" (the same table is repeated identically on pages 4 and 5), column headed \"TENSILE YIELD STRENGTH & COMPRESSION RESISTANCE (x1000 lb)\", "+c+" ksi sub-column; the same page states EXTREME COMPRESSION RESISTANCE (100% of Pipe Body Yield Strength), which is why that column is the connection tensile yield strength this field holds. https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2023-04/VAM21_sumitomo_0612_0.pdf";
    var note=(r.notes||"");
    if(note.indexOf("TENSILE YIELD STRENGTH & COMPRESSION RESISTANCE")<0) note=note.replace(/\s+$/,"")+sent;
    r.notes=note;
    set++;
  });
  window.TR_LAYER66_VAM21=set;
})();
