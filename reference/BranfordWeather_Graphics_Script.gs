/**
 * Branford Weather - Graphics slideshow helper (Travel, Christmas, New Year's, Impact graphics, Snow Type, Heat & Cold Risk, Super Bowl Forecast)
 * Paste this whole file into Extensions > Apps Script (replace everything there), save, then reload the presentation.
 * A "Branford Weather" menu appears: it asks what you're updating (Travel Conditions, Christmas Forecast,
 * New Year's Midnight Forecast), or pick one directly from the menu.
 */
var BW = {"cities":[{"n":"Hartford","lat":41.76,"lon":-72.68},{"n":"Boston","lat":42.36,"lon":-71.06},{"n":"Portland, ME","lat":43.66,"lon":-70.26},{"n":"New York City","lat":40.71,"lon":-74.01},{"n":"Philadelphia","lat":39.95,"lon":-75.17},{"n":"Washington, DC","lat":38.91,"lon":-77.04},{"n":"Charlotte","lat":35.23,"lon":-80.84},{"n":"Nashville","lat":36.16,"lon":-86.78},{"n":"Atlanta","lat":33.75,"lon":-84.39},{"n":"Orlando","lat":28.54,"lon":-81.38},{"n":"Miami","lat":25.76,"lon":-80.19},{"n":"New Orleans","lat":29.95,"lon":-90.07},{"n":"Houston","lat":29.76,"lon":-95.37},{"n":"Chicago","lat":41.88,"lon":-87.63},{"n":"Detroit","lat":42.33,"lon":-83.05},{"n":"Minneapolis","lat":44.98,"lon":-93.27},{"n":"Kansas City","lat":39.1,"lon":-94.58},{"n":"Dallas","lat":32.78,"lon":-96.8},{"n":"Denver","lat":39.74,"lon":-104.99},{"n":"Salt Lake City","lat":40.76,"lon":-111.89},{"n":"Albuquerque","lat":35.08,"lon":-106.65},{"n":"Phoenix","lat":33.45,"lon":-112.07},{"n":"Las Vegas","lat":36.17,"lon":-115.14},{"n":"Los Angeles","lat":34.05,"lon":-118.24},{"n":"San Francisco","lat":37.77,"lon":-122.42},{"n":"Seattle","lat":47.61,"lon":-122.33}],"local":[{"code":"HVN","name":"Tweed-New Haven","lat":41.2637,"lon":-72.8868},{"code":"BDL","name":"Bradley Intl","lat":41.9389,"lon":-72.6832},{"code":"JFK","name":"JFK","lat":40.6413,"lon":-73.7781},{"code":"LGA","name":"LaGuardia","lat":40.7769,"lon":-73.874}],"icons":["Clear","Cloudy","Flurries","Flurries_Day","Flurries_Night","Fog","Freezing_Rain","Heavy_Rain","Heavy_Snow","Mostly_Clear","Mostly_Cloudy","Mostly_Cloudy_Night","Mostly_Sunny","Partly_Cloudy","Partly_Cloudy_Night","Rain","Rain_Day","Rain_Night","Showers","Showers_Day","Showers_Night","Smoke","Snow","Snow_Day","Snow_Night","Sunny","TStorms","TStorms_Day","TStorms_Night","TStorms_and_Rain","TStorms_and_Rain_Day","TStorms_and_Rain_Night","Tropical_System","Windy","Wintry_Mix","Wintry_Mix_Day","Wintry_Mix_Night","Blizzard","Sleet","Sleet_Day","Sleet_Night"],"layout":{"bw:subtitle":[30.0,80.0,400.0,30.0],"bw:date":[28.0,124.0,340.0,32.0],"bw:issued":[1660.0,6.0,240.0,36.0],"bw:stripe:Hartford":[44.0,247.0,5.0,32.0],"bw:city:Hartford":[62.0,238.0,205.0,50.0],"bw:icon:Hartford":[272.0,241.0,44.0,44.0],"bw:reason:Hartford":[326.0,238.0,158.0,50.0],"bw:pill:Hartford":[484.0,248.0,176.0,31.0],"bw:stripe:Boston":[44.0,297.0,5.0,32.0],"bw:city:Boston":[62.0,288.0,205.0,50.0],"bw:icon:Boston":[272.0,291.0,44.0,44.0],"bw:reason:Boston":[326.0,288.0,158.0,50.0],"bw:pill:Boston":[484.0,298.0,176.0,31.0],"bw:stripe:Portland, ME":[44.0,347.0,5.0,32.0],"bw:city:Portland, ME":[62.0,338.0,205.0,50.0],"bw:icon:Portland, ME":[272.0,341.0,44.0,44.0],"bw:reason:Portland, ME":[326.0,338.0,158.0,50.0],"bw:pill:Portland, ME":[484.0,348.0,176.0,31.0],"bw:stripe:New York City":[44.0,397.0,5.0,32.0],"bw:city:New York City":[62.0,388.0,205.0,50.0],"bw:icon:New York City":[272.0,391.0,44.0,44.0],"bw:reason:New York City":[326.0,388.0,158.0,50.0],"bw:pill:New York City":[484.0,398.0,176.0,31.0],"bw:stripe:Philadelphia":[44.0,447.0,5.0,32.0],"bw:city:Philadelphia":[62.0,438.0,205.0,50.0],"bw:icon:Philadelphia":[272.0,441.0,44.0,44.0],"bw:reason:Philadelphia":[326.0,438.0,158.0,50.0],"bw:pill:Philadelphia":[484.0,448.0,176.0,31.0],"bw:stripe:Washington, DC":[44.0,497.0,5.0,32.0],"bw:city:Washington, DC":[62.0,488.0,205.0,50.0],"bw:icon:Washington, DC":[272.0,491.0,44.0,44.0],"bw:reason:Washington, DC":[326.0,488.0,158.0,50.0],"bw:pill:Washington, DC":[484.0,498.0,176.0,31.0],"bw:stripe:Charlotte":[44.0,599.0,5.0,32.0],"bw:city:Charlotte":[62.0,590.0,205.0,50.0],"bw:icon:Charlotte":[272.0,593.0,44.0,44.0],"bw:reason:Charlotte":[326.0,590.0,158.0,50.0],"bw:pill:Charlotte":[484.0,600.0,176.0,31.0],"bw:stripe:Nashville":[44.0,649.0,5.0,32.0],"bw:city:Nashville":[62.0,640.0,205.0,50.0],"bw:icon:Nashville":[272.0,643.0,44.0,44.0],"bw:reason:Nashville":[326.0,640.0,158.0,50.0],"bw:pill:Nashville":[484.0,650.0,176.0,31.0],"bw:stripe:Atlanta":[44.0,699.0,5.0,32.0],"bw:city:Atlanta":[62.0,690.0,205.0,50.0],"bw:icon:Atlanta":[272.0,693.0,44.0,44.0],"bw:reason:Atlanta":[326.0,690.0,158.0,50.0],"bw:pill:Atlanta":[484.0,700.0,176.0,31.0],"bw:stripe:Orlando":[44.0,749.0,5.0,32.0],"bw:city:Orlando":[62.0,740.0,205.0,50.0],"bw:icon:Orlando":[272.0,743.0,44.0,44.0],"bw:reason:Orlando":[326.0,740.0,158.0,50.0],"bw:pill:Orlando":[484.0,750.0,176.0,31.0],"bw:stripe:Miami":[44.0,799.0,5.0,32.0],"bw:city:Miami":[62.0,790.0,205.0,50.0],"bw:icon:Miami":[272.0,793.0,44.0,44.0],"bw:reason:Miami":[326.0,790.0,158.0,50.0],"bw:pill:Miami":[484.0,800.0,176.0,31.0],"bw:stripe:New Orleans":[44.0,849.0,5.0,32.0],"bw:city:New Orleans":[62.0,840.0,205.0,50.0],"bw:icon:New Orleans":[272.0,843.0,44.0,44.0],"bw:reason:New Orleans":[326.0,840.0,158.0,50.0],"bw:pill:New Orleans":[484.0,850.0,176.0,31.0],"bw:stripe:Houston":[44.0,899.0,5.0,32.0],"bw:city:Houston":[62.0,890.0,205.0,50.0],"bw:icon:Houston":[272.0,893.0,44.0,44.0],"bw:reason:Houston":[326.0,890.0,158.0,50.0],"bw:pill:Houston":[484.0,900.0,176.0,31.0],"bw:stripe:Chicago":[706.0,247.0,5.0,32.0],"bw:city:Chicago":[724.0,238.0,205.0,50.0],"bw:icon:Chicago":[934.0,241.0,44.0,44.0],"bw:reason:Chicago":[988.0,238.0,158.0,50.0],"bw:pill:Chicago":[1146.0,248.0,176.0,31.0],"bw:stripe:Detroit":[706.0,297.0,5.0,32.0],"bw:city:Detroit":[724.0,288.0,205.0,50.0],"bw:icon:Detroit":[934.0,291.0,44.0,44.0],"bw:reason:Detroit":[988.0,288.0,158.0,50.0],"bw:pill:Detroit":[1146.0,298.0,176.0,31.0],"bw:stripe:Minneapolis":[706.0,347.0,5.0,32.0],"bw:city:Minneapolis":[724.0,338.0,205.0,50.0],"bw:icon:Minneapolis":[934.0,341.0,44.0,44.0],"bw:reason:Minneapolis":[988.0,338.0,158.0,50.0],"bw:pill:Minneapolis":[1146.0,348.0,176.0,31.0],"bw:stripe:Kansas City":[706.0,397.0,5.0,32.0],"bw:city:Kansas City":[724.0,388.0,205.0,50.0],"bw:icon:Kansas City":[934.0,391.0,44.0,44.0],"bw:reason:Kansas City":[988.0,388.0,158.0,50.0],"bw:pill:Kansas City":[1146.0,398.0,176.0,31.0],"bw:stripe:Dallas":[706.0,447.0,5.0,32.0],"bw:city:Dallas":[724.0,438.0,205.0,50.0],"bw:icon:Dallas":[934.0,441.0,44.0,44.0],"bw:reason:Dallas":[988.0,438.0,158.0,50.0],"bw:pill:Dallas":[1146.0,448.0,176.0,31.0],"bw:stripe:Denver":[706.0,549.0,5.0,32.0],"bw:city:Denver":[724.0,540.0,205.0,50.0],"bw:icon:Denver":[934.0,543.0,44.0,44.0],"bw:reason:Denver":[988.0,540.0,158.0,50.0],"bw:pill:Denver":[1146.0,550.0,176.0,31.0],"bw:stripe:Salt Lake City":[706.0,599.0,5.0,32.0],"bw:city:Salt Lake City":[724.0,590.0,205.0,50.0],"bw:icon:Salt Lake City":[934.0,593.0,44.0,44.0],"bw:reason:Salt Lake City":[988.0,590.0,158.0,50.0],"bw:pill:Salt Lake City":[1146.0,600.0,176.0,31.0],"bw:stripe:Albuquerque":[706.0,649.0,5.0,32.0],"bw:city:Albuquerque":[724.0,640.0,205.0,50.0],"bw:icon:Albuquerque":[934.0,643.0,44.0,44.0],"bw:reason:Albuquerque":[988.0,640.0,158.0,50.0],"bw:pill:Albuquerque":[1146.0,650.0,176.0,31.0],"bw:stripe:Phoenix":[706.0,699.0,5.0,32.0],"bw:city:Phoenix":[724.0,690.0,205.0,50.0],"bw:icon:Phoenix":[934.0,693.0,44.0,44.0],"bw:reason:Phoenix":[988.0,690.0,158.0,50.0],"bw:pill:Phoenix":[1146.0,700.0,176.0,31.0],"bw:stripe:Las Vegas":[706.0,749.0,5.0,32.0],"bw:city:Las Vegas":[724.0,740.0,205.0,50.0],"bw:icon:Las Vegas":[934.0,743.0,44.0,44.0],"bw:reason:Las Vegas":[988.0,740.0,158.0,50.0],"bw:pill:Las Vegas":[1146.0,750.0,176.0,31.0],"bw:stripe:Los Angeles":[706.0,799.0,5.0,32.0],"bw:city:Los Angeles":[724.0,790.0,205.0,50.0],"bw:icon:Los Angeles":[934.0,793.0,44.0,44.0],"bw:reason:Los Angeles":[988.0,790.0,158.0,50.0],"bw:pill:Los Angeles":[1146.0,800.0,176.0,31.0],"bw:stripe:San Francisco":[706.0,849.0,5.0,32.0],"bw:city:San Francisco":[724.0,840.0,205.0,50.0],"bw:icon:San Francisco":[934.0,843.0,44.0,44.0],"bw:reason:San Francisco":[988.0,840.0,158.0,50.0],"bw:pill:San Francisco":[1146.0,850.0,176.0,31.0],"bw:stripe:Seattle":[706.0,899.0,5.0,32.0],"bw:city:Seattle":[724.0,890.0,205.0,50.0],"bw:icon:Seattle":[934.0,893.0,44.0,44.0],"bw:reason:Seattle":[988.0,890.0,158.0,50.0],"bw:pill:Seattle":[1146.0,900.0,176.0,31.0],"bw:card:status":[1360.0,294.0,524.0,82.0],"bw:card:sub":[1360.0,374.0,524.0,28.0],"bw:card:bar":[1480.0,406.0,284.0,6.0],"bw:pill:HVN":[1708.0,434.0,156.0,27.0],"bw:pill:BDL":[1708.0,467.0,156.0,27.0],"bw:pill:JFK":[1708.0,500.0,156.0,27.0],"bw:pill:LGA":[1708.0,533.0,156.0,27.0],"bw:dot:Hartford":[1757.6,695.5,17.0,17.0],"bw:dot:Boston":[1765.0,686.5,17.0,17.0],"bw:dot:Portland, ME":[1765.4,670.9,17.0,17.0],"bw:dot:New York City":[1752.9,709.1,17.0,17.0],"bw:dot:Philadelphia":[1748.1,719.2,17.0,17.0],"bw:dot:Washington, DC":[1739.4,733.2,17.0,17.0],"bw:dot:Charlotte":[1723.1,779.2,17.0,17.0],"bw:dot:Nashville":[1683.2,773.5,17.0,17.0],"bw:dot:Atlanta":[1702.0,799.3,17.0,17.0],"bw:dot:Orlando":[1731.3,855.8,17.0,17.0],"bw:dot:Miami":[1745.3,885.9,17.0,17.0],"bw:dot:New Orleans":[1666.4,846.5,17.0,17.0],"bw:dot:Houston":[1628.1,850.0,17.0,17.0],"bw:dot:Chicago":[1671.9,708.5,17.0,17.0],"bw:dot:Detroit":[1697.6,700.4,17.0,17.0],"bw:dot:Minneapolis":[1638.3,674.8,17.0,17.0],"bw:dot:Kansas City":[1632.2,742.5,17.0,17.0],"bw:dot:Dallas":[1618.0,815.3,17.0,17.0],"bw:dot:Denver":[1569.2,732.7,17.0,17.0],"bw:dot:Salt Lake City":[1529.7,715.7,17.0,17.0],"bw:dot:Albuquerque":[1553.2,784.9,17.0,17.0],"bw:dot:Phoenix":[1514.6,798.4,17.0,17.0],"bw:dot:Las Vegas":[1500.3,763.9,17.0,17.0],"bw:dot:Los Angeles":[1475.0,783.3,17.0,17.0],"bw:dot:San Francisco":[1459.4,735.1,17.0,17.0],"bw:dot:Seattle":[1490.8,626.3,17.0,17.0],"bw:xm:dates":[28.0,124.0,460.0,32.0],"bw:xm:d1:card":[50.0,192.0,384.0,658.0],"bw:xm:d1:head":[50.0,192.0,384.0,86.0],"bw:xm:d1:snowcap":[48.0,168.0,388.0,40.0],"bw:xm:d1:day":[50.0,202.0,384.0,50.0],"bw:xm:d1:date":[50.0,250.0,384.0,22.0],"bw:xm:d1:dayicon":[80.0,296.0,170.0,170.0],"bw:xm:d1:high":[246.0,322.0,170.0,120.0],"bw:xm:d1:div":[74.0,492.0,336.0,0.0],"bw:xm:d1:nighticon":[80.0,504.0,110.0,110.0],"bw:xm:d1:tonight":[200.0,522.0,210.0,20.0],"bw:xm:d1:low":[200.0,540.0,210.0,66.0],"bw:xm:d1:wind":[122.0,632.0,240.0,40.0],"bw:xm:d1:summary":[72.0,692.0,340.0,130.0],"bw:xm:d2:card":[456.0,192.0,384.0,658.0],"bw:xm:d2:head":[456.0,192.0,384.0,86.0],"bw:xm:d2:snowcap":[454.0,168.0,388.0,40.0],"bw:xm:d2:day":[456.0,202.0,384.0,50.0],"bw:xm:d2:date":[456.0,250.0,384.0,22.0],"bw:xm:d2:dayicon":[486.0,296.0,170.0,170.0],"bw:xm:d2:high":[652.0,322.0,170.0,120.0],"bw:xm:d2:div":[480.0,492.0,336.0,0.0],"bw:xm:d2:nighticon":[486.0,504.0,110.0,110.0],"bw:xm:d2:tonight":[606.0,522.0,210.0,20.0],"bw:xm:d2:low":[606.0,540.0,210.0,66.0],"bw:xm:d2:wind":[528.0,632.0,240.0,40.0],"bw:xm:d2:summary":[478.0,692.0,340.0,130.0],"bw:xm:d3:card":[862.0,192.0,384.0,658.0],"bw:xm:d3:head":[862.0,192.0,384.0,86.0],"bw:xm:d3:snowcap":[860.0,168.0,388.0,40.0],"bw:xm:d3:day":[862.0,202.0,384.0,50.0],"bw:xm:d3:date":[862.0,250.0,384.0,22.0],"bw:xm:d3:dayicon":[892.0,296.0,170.0,170.0],"bw:xm:d3:high":[1058.0,322.0,170.0,120.0],"bw:xm:d3:div":[886.0,492.0,336.0,0.0],"bw:xm:d3:nighticon":[892.0,504.0,110.0,110.0],"bw:xm:d3:tonight":[1012.0,522.0,210.0,20.0],"bw:xm:d3:low":[1012.0,540.0,210.0,66.0],"bw:xm:d3:wind":[934.0,632.0,240.0,40.0],"bw:xm:d3:summary":[884.0,692.0,340.0,130.0],"bw:xm:rudolph:answer":[1456.0,292.0,390.0,100.0],"bw:xm:rudolph:why":[1456.0,388.0,390.0,70.0],"bw:xm:white:pct":[1288.0,606.0,260.0,110.0],"bw:xm:white:why":[1560.0,612.0,282.0,90.0],"bw:xm:white:bar":[1288.0,732.0,222.0,26.0],"bw:xm:santa:temperature":[538.0,912.0,280.0,54.0],"bw:xm:santa:skies":[868.0,912.0,280.0,54.0],"bw:xm:santa:winds":[1198.0,912.0,280.0,54.0],"bw:xm:santa:visibility":[1528.0,912.0,280.0,54.0],"bw:ny:dates":[28.0,124.0,460.0,32.0],"bw:ny:mid:temp":[350.0,288.0,400.0,210.0],"bw:ny:mid:feels":[350.0,492.0,400.0,36.0],"bw:ny:mid:icon":[110.0,584.0,150.0,150.0],"bw:ny:mid:sky":[290.0,592.0,440.0,56.0],"bw:ny:mid:note":[290.0,648.0,440.0,60.0],"bw:ny:mid:wind":[110.0,762.0,240.0,40.0],"bw:ny:mid:precip":[380.0,762.0,330.0,40.0],"bw:ny:slot0:time":[828.0,286.0,191.6,30.0],"bw:ny:slot0:icon":[873.8,320.0,100.0,100.0],"bw:ny:slot0:temp":[828.0,422.0,191.6,66.0],"bw:ny:slot1:time":[1033.6,286.0,191.6,30.0],"bw:ny:slot1:icon":[1079.4,320.0,100.0,100.0],"bw:ny:slot1:temp":[1033.6,422.0,191.6,66.0],"bw:ny:slot2:time":[1239.2,286.0,191.6,30.0],"bw:ny:slot2:icon":[1285.0,320.0,100.0,100.0],"bw:ny:slot2:temp":[1239.2,422.0,191.6,66.0],"bw:ny:slot3:time":[1444.8,286.0,191.6,30.0],"bw:ny:slot3:icon":[1490.6,320.0,100.0,100.0],"bw:ny:slot3:temp":[1444.8,422.0,191.6,66.0],"bw:ny:slot4:time":[1650.4,286.0,191.6,30.0],"bw:ny:slot4:icon":[1696.2,320.0,100.0,100.0],"bw:ny:slot4:temp":[1650.4,422.0,191.6,66.0],"bw:ny:card0:title":[826.0,558.0,473.0,34.0],"bw:ny:card0:sub":[826.0,592.0,473.0,22.0],"bw:ny:card0:big":[826.0,628.0,473.0,100.0],"bw:ny:card0:line":[826.0,732.0,473.0,34.0],"bw:ny:card0:note":[826.0,770.0,473.0,50.0],"bw:ny:card1:title":[1371.0,558.0,473.0,34.0],"bw:ny:card1:sub":[1371.0,592.0,473.0,22.0],"bw:ny:card1:big":[1371.0,628.0,473.0,100.0],"bw:ny:card1:line":[1371.0,732.0,473.0,34.0],"bw:ny:card1:note":[1371.0,770.0,473.0,50.0],"bw:ny:year":[700.0,868.0,520.0,200.0],"bw:imp:winter:band":[28.0,124.0,370.0,32.0],"bw:imp:winter:issued":[1270.0,1022.0,600.0,36.0],"bw:imp:winter:overall:level":[50.0,276.0,560.0,120.0],"bw:imp:winter:overall:bar":[160.0,400.0,340.0,8.0],"bw:imp:winter:scale0":[80.0,436.0,78.3,20.0],"bw:imp:winter:scalelab0":[72.0,460.0,94.3,22.0],"bw:imp:winter:scale1":[164.3,436.0,78.3,20.0],"bw:imp:winter:scalelab1":[156.3,460.0,94.3,22.0],"bw:imp:winter:scale2":[248.7,436.0,78.3,20.0],"bw:imp:winter:scalelab2":[240.7,460.0,94.3,22.0],"bw:imp:winter:scale3":[333.0,436.0,78.3,20.0],"bw:imp:winter:scalelab3":[325.0,460.0,94.3,22.0],"bw:imp:winter:scale4":[417.3,436.0,78.3,20.0],"bw:imp:winter:scalelab4":[409.3,460.0,94.3,22.0],"bw:imp:winter:scale5":[501.7,436.0,78.3,20.0],"bw:imp:winter:scalelab5":[493.7,460.0,94.3,22.0],"bw:imp:winter:expect":[80.0,556.0,500.0,330.0],"bw:imp:winter:confbox:low":[200.0,944.0,96.0,26.0],"bw:imp:winter:conf:low":[200.0,944.0,96.0,26.0],"bw:imp:winter:confbox:medium":[304.0,944.0,96.0,26.0],"bw:imp:winter:conf:medium":[304.0,944.0,96.0,26.0],"bw:imp:winter:confbox:high":[408.0,944.0,96.0,26.0],"bw:imp:winter:conf:high":[408.0,944.0,96.0,26.0],"bw:imp:winter:row0:name":[736.0,266.0,236.0,147.2],"bw:imp:winter:row0:seg0":[980.0,319.6,91.7,40.0],"bw:imp:winter:row0:seg1":[1079.7,319.6,91.7,40.0],"bw:imp:winter:row0:seg2":[1179.3,319.6,91.7,40.0],"bw:imp:winter:row0:seg3":[1279.0,319.6,91.7,40.0],"bw:imp:winter:row0:seg4":[1378.7,319.6,91.7,40.0],"bw:imp:winter:row0:seg5":[1478.3,319.6,91.7,40.0],"bw:imp:winter:row0:level":[1586.0,305.6,280.0,30.0],"bw:imp:winter:row0:detail":[1586.0,335.6,270.0,40.0],"bw:imp:winter:row1:name":[736.0,413.2,236.0,147.2],"bw:imp:winter:row1:seg0":[980.0,466.8,91.7,40.0],"bw:imp:winter:row1:seg1":[1079.7,466.8,91.7,40.0],"bw:imp:winter:row1:seg2":[1179.3,466.8,91.7,40.0],"bw:imp:winter:row1:seg3":[1279.0,466.8,91.7,40.0],"bw:imp:winter:row1:seg4":[1378.7,466.8,91.7,40.0],"bw:imp:winter:row1:seg5":[1478.3,466.8,91.7,40.0],"bw:imp:winter:row1:level":[1586.0,452.8,280.0,30.0],"bw:imp:winter:row1:detail":[1586.0,482.8,270.0,40.0],"bw:imp:winter:row2:name":[736.0,560.4,236.0,147.2],"bw:imp:winter:row2:seg0":[980.0,614.0,91.7,40.0],"bw:imp:winter:row2:seg1":[1079.7,614.0,91.7,40.0],"bw:imp:winter:row2:seg2":[1179.3,614.0,91.7,40.0],"bw:imp:winter:row2:seg3":[1279.0,614.0,91.7,40.0],"bw:imp:winter:row2:seg4":[1378.7,614.0,91.7,40.0],"bw:imp:winter:row2:seg5":[1478.3,614.0,91.7,40.0],"bw:imp:winter:row2:level":[1586.0,600.0,280.0,30.0],"bw:imp:winter:row2:detail":[1586.0,630.0,270.0,40.0],"bw:imp:winter:row3:name":[736.0,707.6,236.0,147.2],"bw:imp:winter:row3:seg0":[980.0,761.2,91.7,40.0],"bw:imp:winter:row3:seg1":[1079.7,761.2,91.7,40.0],"bw:imp:winter:row3:seg2":[1179.3,761.2,91.7,40.0],"bw:imp:winter:row3:seg3":[1279.0,761.2,91.7,40.0],"bw:imp:winter:row3:seg4":[1378.7,761.2,91.7,40.0],"bw:imp:winter:row3:seg5":[1478.3,761.2,91.7,40.0],"bw:imp:winter:row3:level":[1586.0,747.2,280.0,30.0],"bw:imp:winter:row3:detail":[1586.0,777.2,270.0,40.0],"bw:imp:winter:row4:name":[736.0,854.8,236.0,147.2],"bw:imp:winter:row4:seg0":[980.0,908.4,91.7,40.0],"bw:imp:winter:row4:seg1":[1079.7,908.4,91.7,40.0],"bw:imp:winter:row4:seg2":[1179.3,908.4,91.7,40.0],"bw:imp:winter:row4:seg3":[1279.0,908.4,91.7,40.0],"bw:imp:winter:row4:seg4":[1378.7,908.4,91.7,40.0],"bw:imp:winter:row4:seg5":[1478.3,908.4,91.7,40.0],"bw:imp:winter:row4:level":[1586.0,894.4,280.0,30.0],"bw:imp:winter:row4:detail":[1586.0,924.4,270.0,40.0],"bw:imp:storm:band":[28.0,124.0,370.0,32.0],"bw:imp:storm:issued":[1270.0,1022.0,600.0,36.0],"bw:imp:storm:overall:level":[50.0,276.0,560.0,120.0],"bw:imp:storm:overall:bar":[160.0,400.0,340.0,8.0],"bw:imp:storm:scale0":[80.0,436.0,78.3,20.0],"bw:imp:storm:scalelab0":[72.0,460.0,94.3,22.0],"bw:imp:storm:scale1":[164.3,436.0,78.3,20.0],"bw:imp:storm:scalelab1":[156.3,460.0,94.3,22.0],"bw:imp:storm:scale2":[248.7,436.0,78.3,20.0],"bw:imp:storm:scalelab2":[240.7,460.0,94.3,22.0],"bw:imp:storm:scale3":[333.0,436.0,78.3,20.0],"bw:imp:storm:scalelab3":[325.0,460.0,94.3,22.0],"bw:imp:storm:scale4":[417.3,436.0,78.3,20.0],"bw:imp:storm:scalelab4":[409.3,460.0,94.3,22.0],"bw:imp:storm:scale5":[501.7,436.0,78.3,20.0],"bw:imp:storm:scalelab5":[493.7,460.0,94.3,22.0],"bw:imp:storm:expect":[80.0,556.0,500.0,330.0],"bw:imp:storm:confbox:low":[200.0,944.0,96.0,26.0],"bw:imp:storm:conf:low":[200.0,944.0,96.0,26.0],"bw:imp:storm:confbox:medium":[304.0,944.0,96.0,26.0],"bw:imp:storm:conf:medium":[304.0,944.0,96.0,26.0],"bw:imp:storm:confbox:high":[408.0,944.0,96.0,26.0],"bw:imp:storm:conf:high":[408.0,944.0,96.0,26.0],"bw:imp:storm:row0:name":[736.0,266.0,236.0,147.2],"bw:imp:storm:row0:seg0":[980.0,319.6,91.7,40.0],"bw:imp:storm:row0:seg1":[1079.7,319.6,91.7,40.0],"bw:imp:storm:row0:seg2":[1179.3,319.6,91.7,40.0],"bw:imp:storm:row0:seg3":[1279.0,319.6,91.7,40.0],"bw:imp:storm:row0:seg4":[1378.7,319.6,91.7,40.0],"bw:imp:storm:row0:seg5":[1478.3,319.6,91.7,40.0],"bw:imp:storm:row0:level":[1586.0,305.6,280.0,30.0],"bw:imp:storm:row0:detail":[1586.0,335.6,270.0,40.0],"bw:imp:storm:row1:name":[736.0,413.2,236.0,147.2],"bw:imp:storm:row1:seg0":[980.0,466.8,91.7,40.0],"bw:imp:storm:row1:seg1":[1079.7,466.8,91.7,40.0],"bw:imp:storm:row1:seg2":[1179.3,466.8,91.7,40.0],"bw:imp:storm:row1:seg3":[1279.0,466.8,91.7,40.0],"bw:imp:storm:row1:seg4":[1378.7,466.8,91.7,40.0],"bw:imp:storm:row1:seg5":[1478.3,466.8,91.7,40.0],"bw:imp:storm:row1:level":[1586.0,452.8,280.0,30.0],"bw:imp:storm:row1:detail":[1586.0,482.8,270.0,40.0],"bw:imp:storm:row2:name":[736.0,560.4,236.0,147.2],"bw:imp:storm:row2:seg0":[980.0,614.0,91.7,40.0],"bw:imp:storm:row2:seg1":[1079.7,614.0,91.7,40.0],"bw:imp:storm:row2:seg2":[1179.3,614.0,91.7,40.0],"bw:imp:storm:row2:seg3":[1279.0,614.0,91.7,40.0],"bw:imp:storm:row2:seg4":[1378.7,614.0,91.7,40.0],"bw:imp:storm:row2:seg5":[1478.3,614.0,91.7,40.0],"bw:imp:storm:row2:level":[1586.0,600.0,280.0,30.0],"bw:imp:storm:row2:detail":[1586.0,630.0,270.0,40.0],"bw:imp:storm:row3:name":[736.0,707.6,236.0,147.2],"bw:imp:storm:row3:seg0":[980.0,761.2,91.7,40.0],"bw:imp:storm:row3:seg1":[1079.7,761.2,91.7,40.0],"bw:imp:storm:row3:seg2":[1179.3,761.2,91.7,40.0],"bw:imp:storm:row3:seg3":[1279.0,761.2,91.7,40.0],"bw:imp:storm:row3:seg4":[1378.7,761.2,91.7,40.0],"bw:imp:storm:row3:seg5":[1478.3,761.2,91.7,40.0],"bw:imp:storm:row3:level":[1586.0,747.2,280.0,30.0],"bw:imp:storm:row3:detail":[1586.0,777.2,270.0,40.0],"bw:imp:storm:row4:name":[736.0,854.8,236.0,147.2],"bw:imp:storm:row4:seg0":[980.0,908.4,91.7,40.0],"bw:imp:storm:row4:seg1":[1079.7,908.4,91.7,40.0],"bw:imp:storm:row4:seg2":[1179.3,908.4,91.7,40.0],"bw:imp:storm:row4:seg3":[1279.0,908.4,91.7,40.0],"bw:imp:storm:row4:seg4":[1378.7,908.4,91.7,40.0],"bw:imp:storm:row4:seg5":[1478.3,908.4,91.7,40.0],"bw:imp:storm:row4:level":[1586.0,894.4,280.0,30.0],"bw:imp:storm:row4:detail":[1586.0,924.4,270.0,40.0],"bw:imp:tropical:band":[28.0,124.0,370.0,32.0],"bw:imp:tropical:issued":[1270.0,1022.0,600.0,36.0],"bw:imp:tropical:event":[490.0,128.0,480.0,34.0],"bw:imp:tropical:overall:level":[50.0,276.0,560.0,120.0],"bw:imp:tropical:overall:bar":[160.0,400.0,340.0,8.0],"bw:imp:tropical:scale0":[80.0,436.0,78.3,20.0],"bw:imp:tropical:scalelab0":[72.0,460.0,94.3,22.0],"bw:imp:tropical:scale1":[164.3,436.0,78.3,20.0],"bw:imp:tropical:scalelab1":[156.3,460.0,94.3,22.0],"bw:imp:tropical:scale2":[248.7,436.0,78.3,20.0],"bw:imp:tropical:scalelab2":[240.7,460.0,94.3,22.0],"bw:imp:tropical:scale3":[333.0,436.0,78.3,20.0],"bw:imp:tropical:scalelab3":[325.0,460.0,94.3,22.0],"bw:imp:tropical:scale4":[417.3,436.0,78.3,20.0],"bw:imp:tropical:scalelab4":[409.3,460.0,94.3,22.0],"bw:imp:tropical:scale5":[501.7,436.0,78.3,20.0],"bw:imp:tropical:scalelab5":[493.7,460.0,94.3,22.0],"bw:imp:tropical:expect":[80.0,556.0,500.0,330.0],"bw:imp:tropical:confbox:low":[200.0,944.0,96.0,26.0],"bw:imp:tropical:conf:low":[200.0,944.0,96.0,26.0],"bw:imp:tropical:confbox:medium":[304.0,944.0,96.0,26.0],"bw:imp:tropical:conf:medium":[304.0,944.0,96.0,26.0],"bw:imp:tropical:confbox:high":[408.0,944.0,96.0,26.0],"bw:imp:tropical:conf:high":[408.0,944.0,96.0,26.0],"bw:imp:tropical:row0:name":[736.0,266.0,236.0,175.0],"bw:imp:tropical:row0:seg0":[980.0,333.5,91.7,40.0],"bw:imp:tropical:row0:seg1":[1079.7,333.5,91.7,40.0],"bw:imp:tropical:row0:seg2":[1179.3,333.5,91.7,40.0],"bw:imp:tropical:row0:seg3":[1279.0,333.5,91.7,40.0],"bw:imp:tropical:row0:seg4":[1378.7,333.5,91.7,40.0],"bw:imp:tropical:row0:seg5":[1478.3,333.5,91.7,40.0],"bw:imp:tropical:row0:level":[1586.0,319.5,280.0,30.0],"bw:imp:tropical:row0:detail":[1586.0,349.5,270.0,40.0],"bw:imp:tropical:row1:name":[736.0,441.0,236.0,175.0],"bw:imp:tropical:row1:seg0":[980.0,508.5,91.7,40.0],"bw:imp:tropical:row1:seg1":[1079.7,508.5,91.7,40.0],"bw:imp:tropical:row1:seg2":[1179.3,508.5,91.7,40.0],"bw:imp:tropical:row1:seg3":[1279.0,508.5,91.7,40.0],"bw:imp:tropical:row1:seg4":[1378.7,508.5,91.7,40.0],"bw:imp:tropical:row1:seg5":[1478.3,508.5,91.7,40.0],"bw:imp:tropical:row1:level":[1586.0,494.5,280.0,30.0],"bw:imp:tropical:row1:detail":[1586.0,524.5,270.0,40.0],"bw:imp:tropical:row2:name":[736.0,616.0,236.0,175.0],"bw:imp:tropical:row2:seg0":[980.0,683.5,91.7,40.0],"bw:imp:tropical:row2:seg1":[1079.7,683.5,91.7,40.0],"bw:imp:tropical:row2:seg2":[1179.3,683.5,91.7,40.0],"bw:imp:tropical:row2:seg3":[1279.0,683.5,91.7,40.0],"bw:imp:tropical:row2:seg4":[1378.7,683.5,91.7,40.0],"bw:imp:tropical:row2:seg5":[1478.3,683.5,91.7,40.0],"bw:imp:tropical:row2:level":[1586.0,669.5,280.0,30.0],"bw:imp:tropical:row2:detail":[1586.0,699.5,270.0,40.0],"bw:imp:tropical:row3:name":[736.0,791.0,236.0,175.0],"bw:imp:tropical:row3:seg0":[980.0,858.5,91.7,40.0],"bw:imp:tropical:row3:seg1":[1079.7,858.5,91.7,40.0],"bw:imp:tropical:row3:seg2":[1179.3,858.5,91.7,40.0],"bw:imp:tropical:row3:seg3":[1279.0,858.5,91.7,40.0],"bw:imp:tropical:row3:seg4":[1378.7,858.5,91.7,40.0],"bw:imp:tropical:row3:seg5":[1478.3,858.5,91.7,40.0],"bw:imp:tropical:row3:level":[1586.0,844.5,280.0,30.0],"bw:imp:tropical:row3:detail":[1586.0,874.5,270.0,40.0],"bw:imp:hurricane:band":[28.0,124.0,370.0,32.0],"bw:imp:hurricane:issued":[1270.0,1022.0,600.0,36.0],"bw:imp:hurricane:event":[490.0,128.0,480.0,34.0],"bw:imp:hurricane:overall:level":[50.0,276.0,560.0,120.0],"bw:imp:hurricane:overall:bar":[160.0,400.0,340.0,8.0],"bw:imp:hurricane:scale0":[80.0,436.0,78.3,20.0],"bw:imp:hurricane:scalelab0":[72.0,460.0,94.3,22.0],"bw:imp:hurricane:scale1":[164.3,436.0,78.3,20.0],"bw:imp:hurricane:scalelab1":[156.3,460.0,94.3,22.0],"bw:imp:hurricane:scale2":[248.7,436.0,78.3,20.0],"bw:imp:hurricane:scalelab2":[240.7,460.0,94.3,22.0],"bw:imp:hurricane:scale3":[333.0,436.0,78.3,20.0],"bw:imp:hurricane:scalelab3":[325.0,460.0,94.3,22.0],"bw:imp:hurricane:scale4":[417.3,436.0,78.3,20.0],"bw:imp:hurricane:scalelab4":[409.3,460.0,94.3,22.0],"bw:imp:hurricane:scale5":[501.7,436.0,78.3,20.0],"bw:imp:hurricane:scalelab5":[493.7,460.0,94.3,22.0],"bw:imp:hurricane:expect":[80.0,556.0,500.0,330.0],"bw:imp:hurricane:confbox:low":[200.0,944.0,96.0,26.0],"bw:imp:hurricane:conf:low":[200.0,944.0,96.0,26.0],"bw:imp:hurricane:confbox:medium":[304.0,944.0,96.0,26.0],"bw:imp:hurricane:conf:medium":[304.0,944.0,96.0,26.0],"bw:imp:hurricane:confbox:high":[408.0,944.0,96.0,26.0],"bw:imp:hurricane:conf:high":[408.0,944.0,96.0,26.0],"bw:imp:hurricane:row0:name":[736.0,266.0,236.0,175.0],"bw:imp:hurricane:row0:seg0":[980.0,333.5,91.7,40.0],"bw:imp:hurricane:row0:seg1":[1079.7,333.5,91.7,40.0],"bw:imp:hurricane:row0:seg2":[1179.3,333.5,91.7,40.0],"bw:imp:hurricane:row0:seg3":[1279.0,333.5,91.7,40.0],"bw:imp:hurricane:row0:seg4":[1378.7,333.5,91.7,40.0],"bw:imp:hurricane:row0:seg5":[1478.3,333.5,91.7,40.0],"bw:imp:hurricane:row0:level":[1586.0,319.5,280.0,30.0],"bw:imp:hurricane:row0:detail":[1586.0,349.5,270.0,40.0],"bw:imp:hurricane:row1:name":[736.0,441.0,236.0,175.0],"bw:imp:hurricane:row1:seg0":[980.0,508.5,91.7,40.0],"bw:imp:hurricane:row1:seg1":[1079.7,508.5,91.7,40.0],"bw:imp:hurricane:row1:seg2":[1179.3,508.5,91.7,40.0],"bw:imp:hurricane:row1:seg3":[1279.0,508.5,91.7,40.0],"bw:imp:hurricane:row1:seg4":[1378.7,508.5,91.7,40.0],"bw:imp:hurricane:row1:seg5":[1478.3,508.5,91.7,40.0],"bw:imp:hurricane:row1:level":[1586.0,494.5,280.0,30.0],"bw:imp:hurricane:row1:detail":[1586.0,524.5,270.0,40.0],"bw:imp:hurricane:row2:name":[736.0,616.0,236.0,175.0],"bw:imp:hurricane:row2:seg0":[980.0,683.5,91.7,40.0],"bw:imp:hurricane:row2:seg1":[1079.7,683.5,91.7,40.0],"bw:imp:hurricane:row2:seg2":[1179.3,683.5,91.7,40.0],"bw:imp:hurricane:row2:seg3":[1279.0,683.5,91.7,40.0],"bw:imp:hurricane:row2:seg4":[1378.7,683.5,91.7,40.0],"bw:imp:hurricane:row2:seg5":[1478.3,683.5,91.7,40.0],"bw:imp:hurricane:row2:level":[1586.0,669.5,280.0,30.0],"bw:imp:hurricane:row2:detail":[1586.0,699.5,270.0,40.0],"bw:imp:hurricane:row3:name":[736.0,791.0,236.0,175.0],"bw:imp:hurricane:row3:seg0":[980.0,858.5,91.7,40.0],"bw:imp:hurricane:row3:seg1":[1079.7,858.5,91.7,40.0],"bw:imp:hurricane:row3:seg2":[1179.3,858.5,91.7,40.0],"bw:imp:hurricane:row3:seg3":[1279.0,858.5,91.7,40.0],"bw:imp:hurricane:row3:seg4":[1378.7,858.5,91.7,40.0],"bw:imp:hurricane:row3:seg5":[1478.3,858.5,91.7,40.0],"bw:imp:hurricane:row3:level":[1586.0,844.5,280.0,30.0],"bw:imp:hurricane:row3:detail":[1586.0,874.5,270.0,40.0],"bw:heat:band":[28.0,124.0,370.0,32.0],"bw:heat:issued":[1270.0,1022.0,600.0,36.0],"bw:heat:peak:level":[50.0,272.0,560.0,120.0],"bw:heat:peak:bar":[160.0,396.0,340.0,8.0],"bw:heat:peak:when":[50.0,414.0,560.0,36.0],"bw:heat:tips":[80.0,520.0,500.0,360.0],"bw:heat:d1:card":[640.0,200.0,230.0,700.0],"bw:heat:d1:head":[640.0,200.0,230.0,86.0],"bw:heat:d1:day":[640.0,208.0,230.0,54.0],"bw:heat:d1:date":[640.0,258.0,230.0,22.0],"bw:heat:d1:mainlab":[640.0,304.0,230.0,24.0],"bw:heat:d1:main":[640.0,326.0,230.0,110.0],"bw:heat:d1:div":[664.0,452.0,182.0,0.0],"bw:heat:d1:feelslab":[640.0,468.0,230.0,24.0],"bw:heat:d1:feels":[640.0,490.0,230.0,90.0],"bw:heat:d1:night":[640.0,592.0,230.0,30.0],"bw:heat:d1:riskbox":[658.0,720.0,194.0,120.0],"bw:heat:d1:risklab":[658.0,728.0,194.0,24.0],"bw:heat:d1:risk":[658.0,750.0,194.0,80.0],"bw:heat:d2:card":[885.0,200.0,230.0,700.0],"bw:heat:d2:head":[885.0,200.0,230.0,86.0],"bw:heat:d2:day":[885.0,208.0,230.0,54.0],"bw:heat:d2:date":[885.0,258.0,230.0,22.0],"bw:heat:d2:mainlab":[885.0,304.0,230.0,24.0],"bw:heat:d2:main":[885.0,326.0,230.0,110.0],"bw:heat:d2:div":[909.0,452.0,182.0,0.0],"bw:heat:d2:feelslab":[885.0,468.0,230.0,24.0],"bw:heat:d2:feels":[885.0,490.0,230.0,90.0],"bw:heat:d2:night":[885.0,592.0,230.0,30.0],"bw:heat:d2:riskbox":[903.0,720.0,194.0,120.0],"bw:heat:d2:risklab":[903.0,728.0,194.0,24.0],"bw:heat:d2:risk":[903.0,750.0,194.0,80.0],"bw:heat:d3:card":[1130.0,200.0,230.0,700.0],"bw:heat:d3:head":[1130.0,200.0,230.0,86.0],"bw:heat:d3:day":[1130.0,208.0,230.0,54.0],"bw:heat:d3:date":[1130.0,258.0,230.0,22.0],"bw:heat:d3:mainlab":[1130.0,304.0,230.0,24.0],"bw:heat:d3:main":[1130.0,326.0,230.0,110.0],"bw:heat:d3:div":[1154.0,452.0,182.0,0.0],"bw:heat:d3:feelslab":[1130.0,468.0,230.0,24.0],"bw:heat:d3:feels":[1130.0,490.0,230.0,90.0],"bw:heat:d3:night":[1130.0,592.0,230.0,30.0],"bw:heat:d3:riskbox":[1148.0,720.0,194.0,120.0],"bw:heat:d3:risklab":[1148.0,728.0,194.0,24.0],"bw:heat:d3:risk":[1148.0,750.0,194.0,80.0],"bw:heat:d4:card":[1375.0,200.0,230.0,700.0],"bw:heat:d4:head":[1375.0,200.0,230.0,86.0],"bw:heat:d4:day":[1375.0,208.0,230.0,54.0],"bw:heat:d4:date":[1375.0,258.0,230.0,22.0],"bw:heat:d4:mainlab":[1375.0,304.0,230.0,24.0],"bw:heat:d4:main":[1375.0,326.0,230.0,110.0],"bw:heat:d4:div":[1399.0,452.0,182.0,0.0],"bw:heat:d4:feelslab":[1375.0,468.0,230.0,24.0],"bw:heat:d4:feels":[1375.0,490.0,230.0,90.0],"bw:heat:d4:night":[1375.0,592.0,230.0,30.0],"bw:heat:d4:riskbox":[1393.0,720.0,194.0,120.0],"bw:heat:d4:risklab":[1393.0,728.0,194.0,24.0],"bw:heat:d4:risk":[1393.0,750.0,194.0,80.0],"bw:heat:d5:card":[1620.0,200.0,230.0,700.0],"bw:heat:d5:head":[1620.0,200.0,230.0,86.0],"bw:heat:d5:day":[1620.0,208.0,230.0,54.0],"bw:heat:d5:date":[1620.0,258.0,230.0,22.0],"bw:heat:d5:mainlab":[1620.0,304.0,230.0,24.0],"bw:heat:d5:main":[1620.0,326.0,230.0,110.0],"bw:heat:d5:div":[1644.0,452.0,182.0,0.0],"bw:heat:d5:feelslab":[1620.0,468.0,230.0,24.0],"bw:heat:d5:feels":[1620.0,490.0,230.0,90.0],"bw:heat:d5:night":[1620.0,592.0,230.0,30.0],"bw:heat:d5:riskbox":[1638.0,720.0,194.0,120.0],"bw:heat:d5:risklab":[1638.0,728.0,194.0,24.0],"bw:heat:d5:risk":[1638.0,750.0,194.0,80.0],"bw:heat:key":[1050.0,928.0,800.0,76.0],"bw:cold:band":[28.0,124.0,370.0,32.0],"bw:cold:issued":[1270.0,1022.0,600.0,36.0],"bw:cold:peak:level":[50.0,272.0,560.0,120.0],"bw:cold:peak:bar":[160.0,396.0,340.0,8.0],"bw:cold:peak:when":[50.0,414.0,560.0,36.0],"bw:cold:tips":[80.0,520.0,500.0,360.0],"bw:cold:d1:card":[640.0,200.0,230.0,700.0],"bw:cold:d1:head":[640.0,200.0,230.0,86.0],"bw:cold:d1:day":[640.0,208.0,230.0,54.0],"bw:cold:d1:date":[640.0,258.0,230.0,22.0],"bw:cold:d1:mainlab":[640.0,304.0,230.0,24.0],"bw:cold:d1:main":[640.0,326.0,230.0,110.0],"bw:cold:d1:div":[664.0,452.0,182.0,0.0],"bw:cold:d1:feelslab":[640.0,468.0,230.0,24.0],"bw:cold:d1:feels":[640.0,490.0,230.0,90.0],"bw:cold:d1:night":[640.0,592.0,230.0,30.0],"bw:cold:d1:riskbox":[658.0,720.0,194.0,120.0],"bw:cold:d1:risklab":[658.0,728.0,194.0,24.0],"bw:cold:d1:risk":[658.0,750.0,194.0,80.0],"bw:cold:d2:card":[885.0,200.0,230.0,700.0],"bw:cold:d2:head":[885.0,200.0,230.0,86.0],"bw:cold:d2:day":[885.0,208.0,230.0,54.0],"bw:cold:d2:date":[885.0,258.0,230.0,22.0],"bw:cold:d2:mainlab":[885.0,304.0,230.0,24.0],"bw:cold:d2:main":[885.0,326.0,230.0,110.0],"bw:cold:d2:div":[909.0,452.0,182.0,0.0],"bw:cold:d2:feelslab":[885.0,468.0,230.0,24.0],"bw:cold:d2:feels":[885.0,490.0,230.0,90.0],"bw:cold:d2:night":[885.0,592.0,230.0,30.0],"bw:cold:d2:riskbox":[903.0,720.0,194.0,120.0],"bw:cold:d2:risklab":[903.0,728.0,194.0,24.0],"bw:cold:d2:risk":[903.0,750.0,194.0,80.0],"bw:cold:d3:card":[1130.0,200.0,230.0,700.0],"bw:cold:d3:head":[1130.0,200.0,230.0,86.0],"bw:cold:d3:day":[1130.0,208.0,230.0,54.0],"bw:cold:d3:date":[1130.0,258.0,230.0,22.0],"bw:cold:d3:mainlab":[1130.0,304.0,230.0,24.0],"bw:cold:d3:main":[1130.0,326.0,230.0,110.0],"bw:cold:d3:div":[1154.0,452.0,182.0,0.0],"bw:cold:d3:feelslab":[1130.0,468.0,230.0,24.0],"bw:cold:d3:feels":[1130.0,490.0,230.0,90.0],"bw:cold:d3:night":[1130.0,592.0,230.0,30.0],"bw:cold:d3:riskbox":[1148.0,720.0,194.0,120.0],"bw:cold:d3:risklab":[1148.0,728.0,194.0,24.0],"bw:cold:d3:risk":[1148.0,750.0,194.0,80.0],"bw:cold:d4:card":[1375.0,200.0,230.0,700.0],"bw:cold:d4:head":[1375.0,200.0,230.0,86.0],"bw:cold:d4:day":[1375.0,208.0,230.0,54.0],"bw:cold:d4:date":[1375.0,258.0,230.0,22.0],"bw:cold:d4:mainlab":[1375.0,304.0,230.0,24.0],"bw:cold:d4:main":[1375.0,326.0,230.0,110.0],"bw:cold:d4:div":[1399.0,452.0,182.0,0.0],"bw:cold:d4:feelslab":[1375.0,468.0,230.0,24.0],"bw:cold:d4:feels":[1375.0,490.0,230.0,90.0],"bw:cold:d4:night":[1375.0,592.0,230.0,30.0],"bw:cold:d4:riskbox":[1393.0,720.0,194.0,120.0],"bw:cold:d4:risklab":[1393.0,728.0,194.0,24.0],"bw:cold:d4:risk":[1393.0,750.0,194.0,80.0],"bw:cold:d5:card":[1620.0,200.0,230.0,700.0],"bw:cold:d5:head":[1620.0,200.0,230.0,86.0],"bw:cold:d5:day":[1620.0,208.0,230.0,54.0],"bw:cold:d5:date":[1620.0,258.0,230.0,22.0],"bw:cold:d5:mainlab":[1620.0,304.0,230.0,24.0],"bw:cold:d5:main":[1620.0,326.0,230.0,110.0],"bw:cold:d5:div":[1644.0,452.0,182.0,0.0],"bw:cold:d5:feelslab":[1620.0,468.0,230.0,24.0],"bw:cold:d5:feels":[1620.0,490.0,230.0,90.0],"bw:cold:d5:night":[1620.0,592.0,230.0,30.0],"bw:cold:d5:riskbox":[1638.0,720.0,194.0,120.0],"bw:cold:d5:risklab":[1638.0,728.0,194.0,24.0],"bw:cold:d5:risk":[1638.0,750.0,194.0,80.0],"bw:cold:key":[1050.0,928.0,800.0,76.0],"bw:st:band":[28.0,124.0,370.0,32.0],"bw:st:issued":[1270.0,1022.0,600.0,36.0],"bw:st:dim0":[50.0,200.0,586.0,700.0],"bw:st:dim1":[667.0,200.0,586.0,700.0],"bw:st:dim2":[1284.0,200.0,586.0,700.0],"bw:st:frame0":[46.0,196.0,594.0,708.0],"bw:st:ribbon0":[440.0,216.0,176.0,38.0],"bw:st:ribtxt0":[440.0,216.0,176.0,38.0],"bw:st:frame1":[663.0,196.0,594.0,708.0],"bw:st:ribbon1":[1057.0,216.0,176.0,38.0],"bw:st:ribtxt1":[1057.0,216.0,176.0,38.0],"bw:st:frame2":[1280.0,196.0,594.0,708.0],"bw:st:ribbon2":[1674.0,216.0,176.0,38.0],"bw:st:ribtxt2":[1674.0,216.0,176.0,38.0],"bw:st:why":[78.0,952.0,1180.0,50.0],"bw:st:amount":[1300.0,950.0,540.0,54.0],"bw:wsa:date":[28.0,124.0,370.0,32.0],"bw:wsa:happened":[74.0,272.0,976.0,318.0],"bw:wsa:right":[74.0,712.0,450.0,310.0],"bw:wsa:missed":[604.0,712.0,450.0,310.0],"bw:wsa:fc:box":[1120.0,200.0,370.0,320.0],"bw:wsa:fc:fill":[1120.0,260.0,370.0,260.0],"bw:wsa:fc:value":[1120.0,270.0,370.0,190.0],"bw:wsa:fc:note":[1130.0,464.0,350.0,56.0],"bw:wsa:ac:box":[1510.0,200.0,370.0,320.0],"bw:wsa:ac:fill":[1510.0,260.0,370.0,260.0],"bw:wsa:ac:value":[1510.0,270.0,370.0,190.0],"bw:wsa:ac:note":[1520.0,464.0,350.0,56.0],"bw:wsa:verdict":[1120.0,540.0,760.0,58.0],"bw:wsa:score":[1120.0,700.0,760.0,170.0],"bw:wsa:word":[1120.0,870.0,760.0,44.0],"bw:wsa:seg1":[1160.0,930.0,59.0,32.0],"bw:wsa:seg2":[1229.0,930.0,59.0,32.0],"bw:wsa:seg3":[1298.0,930.0,59.0,32.0],"bw:wsa:seg4":[1367.0,930.0,59.0,32.0],"bw:wsa:seg5":[1436.0,930.0,59.0,32.0],"bw:wsa:seg6":[1505.0,930.0,59.0,32.0],"bw:wsa:seg7":[1574.0,930.0,59.0,32.0],"bw:wsa:seg8":[1643.0,930.0,59.0,32.0],"bw:wsa:seg9":[1712.0,930.0,59.0,32.0],"bw:wsa:seg10":[1781.0,930.0,59.0,32.0],"bw:gr:status":[28.0,124.0,440.0,32.0],"bw:gr:t0:date":[60.0,386.0,326.4,46.0],"bw:gr:t0:icon":[138.2,450.0,170.0,170.0],"bw:gr:t0:temp":[50.0,624.0,346.4,84.0],"bw:gr:t0:rain":[50.0,706.0,346.4,28.0],"bw:gr:t0:chiplab":[50.0,742.0,346.4,24.0],"bw:gr:t0:chip":[70.0,766.0,306.4,42.0],"bw:gr:t0:chiptxt":[70.0,766.0,306.4,42.0],"bw:gr:t0:summary":[70.0,822.0,306.4,100.0],"bw:gr:t0:far":[60.0,616.0,326.4,120.0],"bw:gr:t0:stamp":[76.0,646.0,294.4,64.0],"bw:gr:t1:date":[428.4,386.0,326.4,46.0],"bw:gr:t1:icon":[506.6,450.0,170.0,170.0],"bw:gr:t1:temp":[418.4,624.0,346.4,84.0],"bw:gr:t1:rain":[418.4,706.0,346.4,28.0],"bw:gr:t1:chiplab":[418.4,742.0,346.4,24.0],"bw:gr:t1:chip":[438.4,766.0,306.4,42.0],"bw:gr:t1:chiptxt":[438.4,766.0,306.4,42.0],"bw:gr:t1:summary":[438.4,822.0,306.4,100.0],"bw:gr:t1:far":[428.4,616.0,326.4,120.0],"bw:gr:t1:stamp":[444.4,646.0,294.4,64.0],"bw:gr:t2:date":[796.8,386.0,326.4,46.0],"bw:gr:t2:icon":[875.0,450.0,170.0,170.0],"bw:gr:t2:temp":[786.8,624.0,346.4,84.0],"bw:gr:t2:rain":[786.8,706.0,346.4,28.0],"bw:gr:t2:chiplab":[786.8,742.0,346.4,24.0],"bw:gr:t2:chip":[806.8,766.0,306.4,42.0],"bw:gr:t2:chiptxt":[806.8,766.0,306.4,42.0],"bw:gr:t2:summary":[806.8,822.0,306.4,100.0],"bw:gr:t2:far":[796.8,616.0,326.4,120.0],"bw:gr:t2:stamp":[812.8,646.0,294.4,64.0],"bw:gr:t3:date":[1165.2,386.0,326.4,46.0],"bw:gr:t3:icon":[1243.4,450.0,170.0,170.0],"bw:gr:t3:temp":[1155.2,624.0,346.4,84.0],"bw:gr:t3:rain":[1155.2,706.0,346.4,28.0],"bw:gr:t3:chiplab":[1155.2,742.0,346.4,24.0],"bw:gr:t3:chip":[1175.2,766.0,306.4,42.0],"bw:gr:t3:chiptxt":[1175.2,766.0,306.4,42.0],"bw:gr:t3:summary":[1175.2,822.0,306.4,100.0],"bw:gr:t3:far":[1165.2,616.0,326.4,120.0],"bw:gr:t3:stamp":[1181.2,646.0,294.4,64.0],"bw:gr:t4:date":[1533.6,386.0,326.4,46.0],"bw:gr:t4:icon":[1611.8,450.0,170.0,170.0],"bw:gr:t4:temp":[1523.6,624.0,346.4,84.0],"bw:gr:t4:rain":[1523.6,706.0,346.4,28.0],"bw:gr:t4:chiplab":[1523.6,742.0,346.4,24.0],"bw:gr:t4:chip":[1543.6,766.0,306.4,42.0],"bw:gr:t4:chiptxt":[1543.6,766.0,306.4,42.0],"bw:gr:t4:summary":[1543.6,822.0,306.4,100.0],"bw:gr:t4:far":[1533.6,616.0,326.4,120.0],"bw:gr:t4:stamp":[1549.6,646.0,294.4,64.0],"bw:gr:year":[0.0,958.0,1920.0,92.0],"bw:fd:status":[28.0,124.0,440.0,32.0],"bw:fd:t0:date":[60.0,386.0,326.4,46.0],"bw:fd:t0:icon":[143.2,448.0,160.0,160.0],"bw:fd:t0:box1":[60.0,622.0,158.2,128.0],"bw:fd:t0:amlab":[60.0,628.0,158.2,26.0],"bw:fd:t0:am":[60.0,650.0,158.2,92.0],"bw:fd:t0:box2":[228.2,622.0,158.2,128.0],"bw:fd:t0:pmlab":[228.2,628.0,158.2,26.0],"bw:fd:t0:pm":[228.2,650.0,158.2,92.0],"bw:fd:t0:chip":[70.0,766.0,306.4,42.0],"bw:fd:t0:chiptxt":[70.0,766.0,306.4,42.0],"bw:fd:t0:summary":[70.0,822.0,306.4,100.0],"bw:fd:t0:far":[60.0,616.0,326.4,120.0],"bw:fd:t0:stamp":[76.0,646.0,294.4,64.0],"bw:fd:t1:date":[428.4,386.0,326.4,46.0],"bw:fd:t1:icon":[511.6,448.0,160.0,160.0],"bw:fd:t1:box1":[428.4,622.0,158.2,128.0],"bw:fd:t1:amlab":[428.4,628.0,158.2,26.0],"bw:fd:t1:am":[428.4,650.0,158.2,92.0],"bw:fd:t1:box2":[596.6,622.0,158.2,128.0],"bw:fd:t1:pmlab":[596.6,628.0,158.2,26.0],"bw:fd:t1:pm":[596.6,650.0,158.2,92.0],"bw:fd:t1:chip":[438.4,766.0,306.4,42.0],"bw:fd:t1:chiptxt":[438.4,766.0,306.4,42.0],"bw:fd:t1:summary":[438.4,822.0,306.4,100.0],"bw:fd:t1:far":[428.4,616.0,326.4,120.0],"bw:fd:t1:stamp":[444.4,646.0,294.4,64.0],"bw:fd:t2:date":[796.8,386.0,326.4,46.0],"bw:fd:t2:icon":[880.0,448.0,160.0,160.0],"bw:fd:t2:box1":[796.8,622.0,158.2,128.0],"bw:fd:t2:amlab":[796.8,628.0,158.2,26.0],"bw:fd:t2:am":[796.8,650.0,158.2,92.0],"bw:fd:t2:box2":[965.0,622.0,158.2,128.0],"bw:fd:t2:pmlab":[965.0,628.0,158.2,26.0],"bw:fd:t2:pm":[965.0,650.0,158.2,92.0],"bw:fd:t2:chip":[806.8,766.0,306.4,42.0],"bw:fd:t2:chiptxt":[806.8,766.0,306.4,42.0],"bw:fd:t2:summary":[806.8,822.0,306.4,100.0],"bw:fd:t2:far":[796.8,616.0,326.4,120.0],"bw:fd:t2:stamp":[812.8,646.0,294.4,64.0],"bw:fd:t3:date":[1165.2,386.0,326.4,46.0],"bw:fd:t3:icon":[1248.4,448.0,160.0,160.0],"bw:fd:t3:box1":[1165.2,622.0,158.2,128.0],"bw:fd:t3:amlab":[1165.2,628.0,158.2,26.0],"bw:fd:t3:am":[1165.2,650.0,158.2,92.0],"bw:fd:t3:box2":[1333.4,622.0,158.2,128.0],"bw:fd:t3:pmlab":[1333.4,628.0,158.2,26.0],"bw:fd:t3:pm":[1333.4,650.0,158.2,92.0],"bw:fd:t3:chip":[1175.2,766.0,306.4,42.0],"bw:fd:t3:chiptxt":[1175.2,766.0,306.4,42.0],"bw:fd:t3:summary":[1175.2,822.0,306.4,100.0],"bw:fd:t3:far":[1165.2,616.0,326.4,120.0],"bw:fd:t3:stamp":[1181.2,646.0,294.4,64.0],"bw:fd:t4:date":[1533.6,386.0,326.4,46.0],"bw:fd:t4:icon":[1616.8,448.0,160.0,160.0],"bw:fd:t4:box1":[1533.6,622.0,158.2,128.0],"bw:fd:t4:amlab":[1533.6,628.0,158.2,26.0],"bw:fd:t4:am":[1533.6,650.0,158.2,92.0],"bw:fd:t4:box2":[1701.8,622.0,158.2,128.0],"bw:fd:t4:pmlab":[1701.8,628.0,158.2,26.0],"bw:fd:t4:pm":[1701.8,650.0,158.2,92.0],"bw:fd:t4:chip":[1543.6,766.0,306.4,42.0],"bw:fd:t4:chiptxt":[1543.6,766.0,306.4,42.0],"bw:fd:t4:summary":[1543.6,822.0,306.4,100.0],"bw:fd:t4:far":[1533.6,616.0,326.4,120.0],"bw:fd:t4:stamp":[1549.6,646.0,294.4,64.0],"bw:fd:year":[0.0,958.0,1920.0,92.0],"bw:aq:date":[28.0,124.0,440.0,32.0],"bw:aq:num":[50.0,250.0,590.0,230.0],"bw:aq:catchip":[95.0,490.0,500.0,64.0],"bw:aq:cat":[95.0,490.0,500.0,64.0],"bw:aq:threat":[50.0,624.0,590.0,70.0],"bw:aq:alert":[1520.0,218.0,320.0,46.0],"bw:aq:alerttxt":[1520.0,218.0,320.0,46.0],"bw:aq:msg":[706.0,262.0,1128.0,200.0],"bw:aq:d1:bar":[706.0,510.0,14.0,180.0],"bw:aq:d1:day":[746.0,526.0,300.0,34.0],"bw:aq:d1:num":[746.0,562.0,200.0,110.0],"bw:aq:d1:cat":[916.0,562.0,330.0,110.0],"bw:aq:d2:bar":[1278.0,510.0,14.0,180.0],"bw:aq:d2:day":[1318.0,526.0,300.0,34.0],"bw:aq:d2:num":[1318.0,562.0,200.0,110.0],"bw:aq:d2:cat":[1488.0,562.0,330.0,110.0],"bw:aq:seg0":[110.0,852.0,283.3,50.0],"bw:aq:seg1":[393.3,852.0,283.3,50.0],"bw:aq:seg2":[676.7,852.0,283.3,50.0],"bw:aq:seg3":[960.0,852.0,283.3,50.0],"bw:aq:seg4":[1243.3,852.0,283.3,50.0],"bw:aq:seg5":[1526.7,852.0,283.3,50.0],"bw:aq:bubble":[401.3,752.0,120.0,60.0],"bw:aq:bubtxt":[401.3,752.0,120.0,60.0],"bw:aq:ptr":[441.3,810.0,40.0,23.0],"bw:aq:src":[50.0,1022.0,1200.0,36.0],"bw:mr:01:title":[28.0,16.0,560.0,66.0],"bw:mr:01:head":[780.0,24.0,920.0,130.0],"bw:mr:01:s0:label":[80.0,210.0,400.0,28.0],"bw:mr:01:s0:value":[80.0,238.0,400.0,90.0],"bw:mr:01:s0:sub":[80.0,330.0,400.0,36.0],"bw:mr:01:s1:label":[540.0,210.0,400.0,28.0],"bw:mr:01:s1:value":[540.0,238.0,400.0,90.0],"bw:mr:01:s1:sub":[540.0,330.0,400.0,36.0],"bw:mr:01:s2:label":[1000.0,210.0,400.0,28.0],"bw:mr:01:s2:value":[1000.0,238.0,400.0,90.0],"bw:mr:01:s2:sub":[1000.0,330.0,400.0,36.0],"bw:mr:01:s3:label":[1460.0,210.0,400.0,28.0],"bw:mr:01:s3:value":[1460.0,238.0,400.0,90.0],"bw:mr:01:s3:sub":[1460.0,330.0,400.0,36.0],"bw:mr:01:frzkey":[1060.0,418.0,150.0,32.0],"bw:mr:01:g0":[130.0,950.0,1066.0,1.5],"bw:mr:01:y0":[58.0,936.0,60.0,28.0],"bw:mr:01:g1":[130.0,871.3,1066.0,1.5],"bw:mr:01:y1":[58.0,857.3,60.0,28.0],"bw:mr:01:g2":[130.0,792.7,1066.0,1.5],"bw:mr:01:y2":[58.0,778.7,60.0,28.0],"bw:mr:01:g3":[130.0,714.0,1066.0,1.5],"bw:mr:01:y3":[58.0,700.0,60.0,28.0],"bw:mr:01:g4":[130.0,635.3,1066.0,1.5],"bw:mr:01:y4":[58.0,621.3,60.0,28.0],"bw:mr:01:g5":[130.0,556.7,1066.0,1.5],"bw:mr:01:y5":[58.0,542.7,60.0,28.0],"bw:mr:01:g6":[130.0,478.0,1066.0,1.5],"bw:mr:01:y6":[58.0,464.0,60.0,28.0],"bw:mr:01:g7":[130.0,950.0,1066.0,1.5],"bw:mr:01:y7":[58.0,936.0,60.0,28.0],"bw:mr:01:g8":[130.0,950.0,1066.0,1.5],"bw:mr:01:y8":[58.0,936.0,60.0,28.0],"bw:mr:01:nb1":[130.0,635.3,35.0,118.0],"bw:mr:01:nb2":[164.4,643.2,35.0,110.1],"bw:mr:01:nb3":[198.8,643.2,35.0,110.1],"bw:mr:01:nb4":[233.2,643.2,35.0,118.0],"bw:mr:01:nb5":[267.5,643.2,35.0,118.0],"bw:mr:01:nb6":[301.9,643.2,35.0,118.0],"bw:mr:01:nb7":[336.3,643.2,35.0,118.0],"bw:mr:01:nb8":[370.7,651.1,35.0,110.1],"bw:mr:01:nb9":[405.1,651.1,35.0,110.1],"bw:mr:01:nb10":[439.5,651.1,35.0,118.0],"bw:mr:01:nb11":[473.9,651.1,35.0,118.0],"bw:mr:01:nb12":[508.3,651.1,35.0,118.0],"bw:mr:01:nb13":[542.6,651.1,35.0,118.0],"bw:mr:01:nb14":[577.0,651.1,35.0,118.0],"bw:mr:01:nb15":[611.4,651.1,35.0,118.0],"bw:mr:01:nb16":[645.8,651.1,35.0,118.0],"bw:mr:01:nb17":[680.2,651.1,35.0,125.9],"bw:mr:01:nb18":[714.6,651.1,35.0,125.9],"bw:mr:01:nb19":[749.0,651.1,35.0,125.9],"bw:mr:01:nb20":[783.4,651.1,35.0,125.9],"bw:mr:01:nb21":[817.7,651.1,35.0,125.9],"bw:mr:01:nb22":[852.1,651.1,35.0,125.9],"bw:mr:01:nb23":[886.5,651.1,35.0,125.9],"bw:mr:01:nb24":[920.9,651.1,35.0,125.9],"bw:mr:01:nb25":[955.3,651.1,35.0,125.9],"bw:mr:01:nb26":[989.7,651.1,35.0,125.9],"bw:mr:01:nb27":[1024.1,651.1,35.0,125.9],"bw:mr:01:nb28":[1058.5,651.1,35.0,125.9],"bw:mr:01:nb29":[1092.8,651.1,35.0,125.9],"bw:mr:01:nb30":[1127.2,651.1,35.0,125.9],"bw:mr:01:nb31":[1161.6,651.1,35.0,125.9],"bw:mr:01:frz":[130.0,698.3,1066.0,0.0],"bw:mr:01:bar1":[139.2,643.2,16.0,133.7],"bw:mr:01:bar2":[173.6,714.0,16.0,62.9],"bw:mr:01:bar3":[208.0,698.3,16.0,78.7],"bw:mr:01:bar4":[242.4,674.7,16.0,62.9],"bw:mr:01:bar5":[276.7,651.1,16.0,125.9],"bw:mr:01:bar6":[311.1,627.5,16.0,47.2],"bw:mr:01:bar7":[345.5,603.9,16.0,62.9],"bw:mr:01:bar8":[379.9,548.8,16.0,188.8],"bw:mr:01:bar9":[414.3,540.9,16.0,212.4],"bw:mr:01:bar10":[448.7,548.8,16.0,86.5],"bw:mr:01:bar11":[483.1,572.4,16.0,94.4],"bw:mr:01:bar12":[517.5,619.6,16.0,70.8],"bw:mr:01:bar13":[551.8,596.0,16.0,70.8],"bw:mr:01:bar14":[586.2,556.7,16.0,110.1],"bw:mr:01:bar15":[620.6,588.1,16.0,141.6],"bw:mr:01:bar16":[655.0,666.8,16.0,102.3],"bw:mr:01:bar17":[689.4,635.3,16.0,102.3],"bw:mr:01:bar18":[723.8,666.8,16.0,78.7],"bw:mr:01:bar19":[758.2,674.7,16.0,47.2],"bw:mr:01:bar20":[792.5,721.9,16.0,70.8],"bw:mr:01:bar21":[826.9,627.5,16.0,188.8],"bw:mr:01:bar22":[861.3,580.3,16.0,78.7],"bw:mr:01:bar23":[895.7,627.5,16.0,196.7],"bw:mr:01:bar24":[930.1,784.8,16.0,94.4],"bw:mr:01:bar25":[964.5,761.2,16.0,110.1],"bw:mr:01:bar26":[998.9,714.0,16.0,94.4],"bw:mr:01:bar27":[1033.3,706.1,16.0,133.7],"bw:mr:01:bar28":[1067.6,714.0,16.0,118.0],"bw:mr:01:bar29":[1102.0,714.0,16.0,157.3],"bw:mr:01:bar30":[1136.4,776.9,16.0,86.5],"bw:mr:01:bar31":[1170.8,698.3,16.0,220.3],"bw:mr:01:hilab":[382.3,504.9,80.0,30.0],"bw:mr:01:lolab":[1138.8,924.5,80.0,30.0],"bw:mr:01:x0":[117.2,960.0,60.0,28.0],"bw:mr:01:x1":[254.7,960.0,60.0,28.0],"bw:mr:01:x2":[426.7,960.0,60.0,28.0],"bw:mr:01:x3":[598.6,960.0,60.0,28.0],"bw:mr:01:x4":[770.5,960.0,60.0,28.0],"bw:mr:01:x5":[942.5,960.0,60.0,28.0],"bw:mr:01:x6":[1148.8,960.0,60.0,28.0],"bw:mr:01:raintitle":[1268.0,414.0,580.0,40.0],"bw:mr:01:rg0":[1310.0,700.0,536.0,1.5],"bw:mr:01:ry0":[1254.0,686.0,46.0,28.0],"bw:mr:01:rg1":[1310.0,628.7,536.0,1.5],"bw:mr:01:ry1":[1254.0,614.7,46.0,28.0],"bw:mr:01:rg2":[1310.0,557.3,536.0,1.5],"bw:mr:01:ry2":[1254.0,543.3,46.0,28.0],"bw:mr:01:rg3":[1310.0,486.0,536.0,1.5],"bw:mr:01:ry3":[1254.0,472.0,46.0,28.0],"bw:mr:01:cb1":[1311.7,700.0,13.8,0.5],"bw:mr:01:cb2":[1329.0,700.0,13.8,0.5],"bw:mr:01:cb3":[1346.3,700.0,13.8,0.5],"bw:mr:01:cb4":[1363.6,697.6,13.8,2.4],"bw:mr:01:cb5":[1380.9,697.6,13.8,2.4],"bw:mr:01:cb6":[1398.2,697.6,13.8,2.4],"bw:mr:01:cb7":[1415.5,697.6,13.8,2.4],"bw:mr:01:cb8":[1432.8,697.6,13.8,2.4],"bw:mr:01:cb9":[1450.1,697.6,13.8,2.4],"bw:mr:01:cb10":[1467.3,697.6,13.8,2.4],"bw:mr:01:cb11":[1484.6,697.6,13.8,2.4],"bw:mr:01:cb12":[1501.9,697.6,13.8,2.4],"bw:mr:01:cb13":[1519.2,697.6,13.8,2.4],"bw:mr:01:cb14":[1536.5,697.6,13.8,2.4],"bw:mr:01:cb15":[1553.8,697.6,13.8,2.4],"bw:mr:01:cb16":[1571.1,697.6,13.8,2.4],"bw:mr:01:cb17":[1588.4,694.1,13.8,5.9],"bw:mr:01:cb18":[1605.7,664.3,13.8,35.7],"bw:mr:01:cb19":[1623.0,664.3,13.8,35.7],"bw:mr:01:cb20":[1640.2,664.3,13.8,35.7],"bw:mr:01:cb21":[1657.5,664.3,13.8,35.7],"bw:mr:01:cb22":[1674.8,664.3,13.8,35.7],"bw:mr:01:cb23":[1692.1,664.3,13.8,35.7],"bw:mr:01:cb24":[1709.4,664.3,13.8,35.7],"bw:mr:01:cb25":[1726.7,533.6,13.8,166.4],"bw:mr:01:cb26":[1744.0,530.0,13.8,170.0],"bw:mr:01:cb27":[1761.3,530.0,13.8,170.0],"bw:mr:01:cb28":[1778.6,530.0,13.8,170.0],"bw:mr:01:cb29":[1795.9,530.0,13.8,170.0],"bw:mr:01:cb30":[1813.1,530.0,13.8,170.0],"bw:mr:01:cb31":[1830.4,530.0,13.8,170.0],"bw:mr:01:norm":[1310.0,598.9,536.0,101.1],"bw:mr:01:cumlab":[1666.0,496.0,180.0,30.0],"bw:mr:01:normlab":[1726.0,600.9,120.0,24.0],"bw:mr:01:rx0":[1288.6,706.0,60.0,26.0],"bw:mr:01:rx1":[1444.3,706.0,60.0,26.0],"bw:mr:01:rx2":[1617.2,706.0,60.0,26.0],"bw:mr:01:rx3":[1807.4,706.0,60.0,26.0],"bw:mr:01:f0:label":[1276.0,742.0,300.0,52.0],"bw:mr:01:f0:value":[1520.0,742.0,318.0,52.0],"bw:mr:01:f1:label":[1276.0,794.0,300.0,52.0],"bw:mr:01:f1:value":[1520.0,794.0,318.0,52.0],"bw:mr:01:f2:label":[1276.0,846.0,300.0,52.0],"bw:mr:01:f2:value":[1520.0,846.0,318.0,52.0],"bw:mr:01:f3:label":[1276.0,898.0,300.0,52.0],"bw:mr:01:f3:value":[1520.0,898.0,318.0,52.0],"bw:mr:01:f4:label":[1276.0,950.0,300.0,52.0],"bw:mr:01:f4:value":[1520.0,950.0,318.0,52.0],"bw:mr:02:title":[28.0,16.0,560.0,66.0],"bw:mr:02:head":[780.0,24.0,920.0,130.0],"bw:mr:02:s0:label":[80.0,210.0,400.0,28.0],"bw:mr:02:s0:value":[80.0,238.0,400.0,90.0],"bw:mr:02:s0:sub":[80.0,330.0,400.0,36.0],"bw:mr:02:s1:label":[540.0,210.0,400.0,28.0],"bw:mr:02:s1:value":[540.0,238.0,400.0,90.0],"bw:mr:02:s1:sub":[540.0,330.0,400.0,36.0],"bw:mr:02:s2:label":[1000.0,210.0,400.0,28.0],"bw:mr:02:s2:value":[1000.0,238.0,400.0,90.0],"bw:mr:02:s2:sub":[1000.0,330.0,400.0,36.0],"bw:mr:02:s3:label":[1460.0,210.0,400.0,28.0],"bw:mr:02:s3:value":[1460.0,238.0,400.0,90.0],"bw:mr:02:s3:sub":[1460.0,330.0,400.0,36.0],"bw:mr:02:frzkey":[1060.0,418.0,150.0,32.0],"bw:mr:02:g0":[130.0,950.0,1066.0,1.5],"bw:mr:02:y0":[58.0,936.0,60.0,28.0],"bw:mr:02:g1":[130.0,882.6,1066.0,1.5],"bw:mr:02:y1":[58.0,868.6,60.0,28.0],"bw:mr:02:g2":[130.0,815.1,1066.0,1.5],"bw:mr:02:y2":[58.0,801.1,60.0,28.0],"bw:mr:02:g3":[130.0,747.7,1066.0,1.5],"bw:mr:02:y3":[58.0,733.7,60.0,28.0],"bw:mr:02:g4":[130.0,680.3,1066.0,1.5],"bw:mr:02:y4":[58.0,666.3,60.0,28.0],"bw:mr:02:g5":[130.0,612.9,1066.0,1.5],"bw:mr:02:y5":[58.0,598.9,60.0,28.0],"bw:mr:02:g6":[130.0,545.4,1066.0,1.5],"bw:mr:02:y6":[58.0,531.4,60.0,28.0],"bw:mr:02:g7":[130.0,478.0,1066.0,1.5],"bw:mr:02:y7":[58.0,464.0,60.0,28.0],"bw:mr:02:g8":[130.0,950.0,1066.0,1.5],"bw:mr:02:y8":[58.0,936.0,60.0,28.0],"bw:mr:02:nb1":[130.0,626.3,38.7,107.9],"bw:mr:02:nb2":[168.1,626.3,38.7,107.9],"bw:mr:02:nb3":[206.1,626.3,38.7,107.9],"bw:mr:02:nb4":[244.2,626.3,38.7,107.9],"bw:mr:02:nb5":[282.3,619.6,38.7,114.6],"bw:mr:02:nb6":[320.4,619.6,38.7,107.9],"bw:mr:02:nb7":[358.4,619.6,38.7,107.9],"bw:mr:02:nb8":[396.5,619.6,38.7,107.9],"bw:mr:02:nb9":[434.6,619.6,38.7,107.9],"bw:mr:02:nb10":[472.6,619.6,38.7,107.9],"bw:mr:02:nb11":[510.7,612.9,38.7,114.6],"bw:mr:02:nb12":[548.8,612.9,38.7,114.6],"bw:mr:02:nb13":[586.9,612.9,38.7,107.9],"bw:mr:02:nb14":[624.9,612.9,38.7,107.9],"bw:mr:02:nb15":[663.0,612.9,38.7,107.9],"bw:mr:02:nb16":[701.1,612.9,38.7,107.9],"bw:mr:02:nb17":[739.1,612.9,38.7,107.9],"bw:mr:02:nb18":[777.2,606.1,38.7,114.6],"bw:mr:02:nb19":[815.3,606.1,38.7,114.6],"bw:mr:02:nb20":[853.4,606.1,38.7,107.9],"bw:mr:02:nb21":[891.4,606.1,38.7,107.9],"bw:mr:02:nb22":[929.5,599.4,38.7,114.6],"bw:mr:02:nb23":[967.6,599.4,38.7,114.6],"bw:mr:02:nb24":[1005.6,599.4,38.7,114.6],"bw:mr:02:nb25":[1043.7,599.4,38.7,107.9],"bw:mr:02:nb26":[1081.8,599.4,38.7,107.9],"bw:mr:02:nb27":[1119.9,599.4,38.7,107.9],"bw:mr:02:nb28":[1157.9,592.6,38.7,114.6],"bw:mr:02:nb29":[1157.9,592.6,38.7,114.6],"bw:mr:02:nb30":[1157.9,592.6,38.7,114.6],"bw:mr:02:nb31":[1157.9,592.6,38.7,114.6],"bw:mr:02:frz":[130.0,666.8,1066.0,0.0],"bw:mr:02:bar1":[141.0,754.5,16.0,60.7],"bw:mr:02:bar2":[179.1,666.8,16.0,107.9],"bw:mr:02:bar3":[217.2,673.5,16.0,168.6],"bw:mr:02:bar4":[255.3,660.1,16.0,101.1],"bw:mr:02:bar5":[293.3,666.8,16.0,134.9],"bw:mr:02:bar6":[331.4,666.8,16.0,107.9],"bw:mr:02:bar7":[369.5,700.5,16.0,161.8],"bw:mr:02:bar8":[407.5,781.4,16.0,94.4],"bw:mr:02:bar9":[445.6,680.3,16.0,148.3],"bw:mr:02:bar10":[483.7,673.5,16.0,67.4],"bw:mr:02:bar11":[521.8,612.9,16.0,80.9],"bw:mr:02:bar12":[559.8,646.6,16.0,67.4],"bw:mr:02:bar13":[597.9,626.3,16.0,114.6],"bw:mr:02:bar14":[636.0,612.9,16.0,155.1],"bw:mr:02:bar15":[674.0,619.6,16.0,148.3],"bw:mr:02:bar16":[712.1,612.9,16.0,121.4],"bw:mr:02:bar17":[750.2,633.1,16.0,107.9],"bw:mr:02:bar18":[788.3,633.1,16.0,67.4],"bw:mr:02:bar19":[826.3,626.3,16.0,27.0],"bw:mr:02:bar20":[864.4,639.8,16.0,13.5],"bw:mr:02:bar21":[902.5,579.1,16.0,87.7],"bw:mr:02:bar22":[940.5,646.6,16.0,27.0],"bw:mr:02:bar23":[978.6,646.6,16.0,47.2],"bw:mr:02:bar24":[1016.7,666.8,16.0,128.1],"bw:mr:02:bar25":[1054.8,633.1,16.0,175.3],"bw:mr:02:bar26":[1092.8,592.6,16.0,128.1],"bw:mr:02:bar27":[1130.9,633.1,16.0,134.9],"bw:mr:02:bar28":[1169.0,558.9,16.0,202.3],"bw:mr:02:bar29":[1169.0,558.9,16.0,202.3],"bw:mr:02:bar30":[1169.0,558.9,16.0,202.3],"bw:mr:02:bar31":[1169.0,558.9,16.0,202.3],"bw:mr:02:hilab":[1137.0,522.9,80.0,30.0],"bw:mr:02:lolab":[375.5,881.8,80.0,30.0],"bw:mr:02:x0":[119.0,960.0,60.0,28.0],"bw:mr:02:x1":[271.3,960.0,60.0,28.0],"bw:mr:02:x2":[461.7,960.0,60.0,28.0],"bw:mr:02:x3":[652.0,960.0,60.0,28.0],"bw:mr:02:x4":[842.4,960.0,60.0,28.0],"bw:mr:02:x5":[1032.8,960.0,60.0,28.0],"bw:mr:02:x6":[1147.0,960.0,60.0,28.0],"bw:mr:02:raintitle":[1268.0,414.0,580.0,40.0],"bw:mr:02:rg0":[1310.0,700.0,536.0,1.5],"bw:mr:02:ry0":[1254.0,686.0,46.0,28.0],"bw:mr:02:rg1":[1310.0,628.7,536.0,1.5],"bw:mr:02:ry1":[1254.0,614.7,46.0,28.0],"bw:mr:02:rg2":[1310.0,557.3,536.0,1.5],"bw:mr:02:ry2":[1254.0,543.3,46.0,28.0],"bw:mr:02:rg3":[1310.0,486.0,536.0,1.5],"bw:mr:02:ry3":[1254.0,472.0,46.0,28.0],"bw:mr:02:cb1":[1311.9,700.0,15.3,0.5],"bw:mr:02:cb2":[1331.1,700.0,15.3,0.5],"bw:mr:02:cb3":[1350.2,700.0,15.3,0.5],"bw:mr:02:cb4":[1369.3,700.0,15.3,0.5],"bw:mr:02:cb5":[1388.5,700.0,15.3,0.5],"bw:mr:02:cb6":[1407.6,687.9,15.3,12.1],"bw:mr:02:cb7":[1426.8,677.2,15.3,22.8],"bw:mr:02:cb8":[1445.9,677.2,15.3,22.8],"bw:mr:02:cb9":[1465.1,677.2,15.3,22.8],"bw:mr:02:cb10":[1484.2,677.2,15.3,22.8],"bw:mr:02:cb11":[1503.3,677.2,15.3,22.8],"bw:mr:02:cb12":[1522.5,677.2,15.3,22.8],"bw:mr:02:cb13":[1541.6,677.2,15.3,22.8],"bw:mr:02:cb14":[1560.8,677.2,15.3,22.8],"bw:mr:02:cb15":[1579.9,676.5,15.3,23.5],"bw:mr:02:cb16":[1599.1,676.5,15.3,23.5],"bw:mr:02:cb17":[1618.2,676.5,15.3,23.5],"bw:mr:02:cb18":[1637.3,676.5,15.3,23.5],"bw:mr:02:cb19":[1656.5,676.5,15.3,23.5],"bw:mr:02:cb20":[1675.6,676.5,15.3,23.5],"bw:mr:02:cb21":[1694.8,676.5,15.3,23.5],"bw:mr:02:cb22":[1713.9,562.3,15.3,137.7],"bw:mr:02:cb23":[1733.1,544.5,15.3,155.5],"bw:mr:02:cb24":[1752.2,544.5,15.3,155.5],"bw:mr:02:cb25":[1771.3,530.2,15.3,169.8],"bw:mr:02:cb26":[1790.5,530.2,15.3,169.8],"bw:mr:02:cb27":[1809.6,530.2,15.3,169.8],"bw:mr:02:cb28":[1828.8,530.2,15.3,169.8],"bw:mr:02:cb29":[1828.8,530.2,15.3,169.8],"bw:mr:02:cb30":[1828.8,530.2,15.3,169.8],"bw:mr:02:cb31":[1828.8,530.2,15.3,169.8],"bw:mr:02:norm":[1310.0,623.7,536.0,76.3],"bw:mr:02:cumlab":[1666.0,496.2,180.0,30.0],"bw:mr:02:normlab":[1726.0,625.7,120.0,24.0],"bw:mr:02:rx0":[1289.6,706.0,60.0,26.0],"bw:mr:02:rx1":[1461.9,706.0,60.0,26.0],"bw:mr:02:rx2":[1653.3,706.0,60.0,26.0],"bw:mr:02:rx3":[1806.4,706.0,60.0,26.0],"bw:mr:02:f0:label":[1276.0,742.0,300.0,52.0],"bw:mr:02:f0:value":[1520.0,742.0,318.0,52.0],"bw:mr:02:f1:label":[1276.0,794.0,300.0,52.0],"bw:mr:02:f1:value":[1520.0,794.0,318.0,52.0],"bw:mr:02:f2:label":[1276.0,846.0,300.0,52.0],"bw:mr:02:f2:value":[1520.0,846.0,318.0,52.0],"bw:mr:02:f3:label":[1276.0,898.0,300.0,52.0],"bw:mr:02:f3:value":[1520.0,898.0,318.0,52.0],"bw:mr:02:f4:label":[1276.0,950.0,300.0,52.0],"bw:mr:02:f4:value":[1520.0,950.0,318.0,52.0],"bw:mr:03:title":[28.0,16.0,560.0,66.0],"bw:mr:03:head":[780.0,24.0,920.0,130.0],"bw:mr:03:s0:label":[80.0,210.0,400.0,28.0],"bw:mr:03:s0:value":[80.0,238.0,400.0,90.0],"bw:mr:03:s0:sub":[80.0,330.0,400.0,36.0],"bw:mr:03:s1:label":[540.0,210.0,400.0,28.0],"bw:mr:03:s1:value":[540.0,238.0,400.0,90.0],"bw:mr:03:s1:sub":[540.0,330.0,400.0,36.0],"bw:mr:03:s2:label":[1000.0,210.0,400.0,28.0],"bw:mr:03:s2:value":[1000.0,238.0,400.0,90.0],"bw:mr:03:s2:sub":[1000.0,330.0,400.0,36.0],"bw:mr:03:s3:label":[1460.0,210.0,400.0,28.0],"bw:mr:03:s3:value":[1460.0,238.0,400.0,90.0],"bw:mr:03:s3:sub":[1460.0,330.0,400.0,36.0],"bw:mr:03:frzkey":[1060.0,418.0,150.0,32.0],"bw:mr:03:g0":[130.0,950.0,1066.0,1.5],"bw:mr:03:y0":[58.0,936.0,60.0,28.0],"bw:mr:03:g1":[130.0,882.6,1066.0,1.5],"bw:mr:03:y1":[58.0,868.6,60.0,28.0],"bw:mr:03:g2":[130.0,815.1,1066.0,1.5],"bw:mr:03:y2":[58.0,801.1,60.0,28.0],"bw:mr:03:g3":[130.0,747.7,1066.0,1.5],"bw:mr:03:y3":[58.0,733.7,60.0,28.0],"bw:mr:03:g4":[130.0,680.3,1066.0,1.5],"bw:mr:03:y4":[58.0,666.3,60.0,28.0],"bw:mr:03:g5":[130.0,612.9,1066.0,1.5],"bw:mr:03:y5":[58.0,598.9,60.0,28.0],"bw:mr:03:g6":[130.0,545.4,1066.0,1.5],"bw:mr:03:y6":[58.0,531.4,60.0,28.0],"bw:mr:03:g7":[130.0,478.0,1066.0,1.5],"bw:mr:03:y7":[58.0,464.0,60.0,28.0],"bw:mr:03:g8":[130.0,950.0,1066.0,1.5],"bw:mr:03:y8":[58.0,936.0,60.0,28.0],"bw:mr:03:nb1":[130.0,727.5,35.0,114.6],"bw:mr:03:nb2":[164.4,727.5,35.0,107.9],"bw:mr:03:nb3":[198.8,727.5,35.0,107.9],"bw:mr:03:nb4":[233.2,720.7,35.0,114.6],"bw:mr:03:nb5":[267.5,720.7,35.0,114.6],"bw:mr:03:nb6":[301.9,720.7,35.0,107.9],"bw:mr:03:nb7":[336.3,720.7,35.0,107.9],"bw:mr:03:nb8":[370.7,714.0,35.0,114.6],"bw:mr:03:nb9":[405.1,714.0,35.0,114.6],"bw:mr:03:nb10":[439.5,714.0,35.0,114.6],"bw:mr:03:nb11":[473.9,714.0,35.0,107.9],"bw:mr:03:nb12":[508.3,707.3,35.0,114.6],"bw:mr:03:nb13":[542.6,707.3,35.0,114.6],"bw:mr:03:nb14":[577.0,707.3,35.0,107.9],"bw:mr:03:nb15":[611.4,707.3,35.0,107.9],"bw:mr:03:nb16":[645.8,700.5,35.0,114.6],"bw:mr:03:nb17":[680.2,700.5,35.0,114.6],"bw:mr:03:nb18":[714.6,700.5,35.0,114.6],"bw:mr:03:nb19":[749.0,693.8,35.0,114.6],"bw:mr:03:nb20":[783.4,693.8,35.0,114.6],"bw:mr:03:nb21":[817.7,693.8,35.0,114.6],"bw:mr:03:nb22":[852.1,687.0,35.0,114.6],"bw:mr:03:nb23":[886.5,687.0,35.0,114.6],"bw:mr:03:nb24":[920.9,687.0,35.0,114.6],"bw:mr:03:nb25":[955.3,680.3,35.0,121.4],"bw:mr:03:nb26":[989.7,680.3,35.0,114.6],"bw:mr:03:nb27":[1024.1,680.3,35.0,114.6],"bw:mr:03:nb28":[1058.5,673.5,35.0,121.4],"bw:mr:03:nb29":[1092.8,673.5,35.0,114.6],"bw:mr:03:nb30":[1127.2,673.5,35.0,114.6],"bw:mr:03:nb31":[1161.6,666.8,35.0,121.4],"bw:mr:03:frz":[130.0,801.7,1066.0,0.0],"bw:mr:03:bar1":[139.2,741.0,16.0,101.1],"bw:mr:03:bar2":[173.6,835.4,16.0,80.9],"bw:mr:03:bar3":[208.0,788.2,16.0,128.1],"bw:mr:03:bar4":[242.4,693.8,16.0,134.9],"bw:mr:03:bar5":[276.7,747.7,16.0,80.9],"bw:mr:03:bar6":[311.1,754.5,16.0,27.0],"bw:mr:03:bar7":[345.5,741.0,16.0,47.2],"bw:mr:03:bar8":[379.9,646.6,16.0,134.9],"bw:mr:03:bar9":[414.3,585.9,16.0,229.3],"bw:mr:03:bar10":[448.7,592.6,16.0,215.8],"bw:mr:03:bar11":[483.1,612.9,16.0,128.1],"bw:mr:03:bar12":[517.5,660.1,16.0,141.6],"bw:mr:03:bar13":[551.8,754.5,16.0,53.9],"bw:mr:03:bar14":[586.2,700.5,16.0,114.6],"bw:mr:03:bar15":[620.6,734.2,16.0,87.7],"bw:mr:03:bar16":[655.0,646.6,16.0,101.1],"bw:mr:03:bar17":[689.4,660.1,16.0,148.3],"bw:mr:03:bar18":[723.8,781.4,16.0,60.7],"bw:mr:03:bar19":[758.2,761.2,16.0,67.4],"bw:mr:03:bar20":[792.5,687.0,16.0,148.3],"bw:mr:03:bar21":[826.9,660.1,16.0,80.9],"bw:mr:03:bar22":[861.3,693.8,16.0,53.9],"bw:mr:03:bar23":[895.7,687.0,16.0,94.4],"bw:mr:03:bar24":[930.1,707.3,16.0,101.1],"bw:mr:03:bar25":[964.5,693.8,16.0,134.9],"bw:mr:03:bar26":[998.9,619.6,16.0,121.4],"bw:mr:03:bar27":[1033.3,633.1,16.0,161.8],"bw:mr:03:bar28":[1067.6,741.0,16.0,80.9],"bw:mr:03:bar29":[1102.0,693.8,16.0,175.3],"bw:mr:03:bar30":[1136.4,592.6,16.0,168.6],"bw:mr:03:bar31":[1170.8,558.9,16.0,141.6],"bw:mr:03:hilab":[1138.8,522.9,80.0,30.0],"bw:mr:03:lolab":[141.6,922.3,80.0,30.0],"bw:mr:03:x0":[117.2,960.0,60.0,28.0],"bw:mr:03:x1":[254.7,960.0,60.0,28.0],"bw:mr:03:x2":[426.7,960.0,60.0,28.0],"bw:mr:03:x3":[598.6,960.0,60.0,28.0],"bw:mr:03:x4":[770.5,960.0,60.0,28.0],"bw:mr:03:x5":[942.5,960.0,60.0,28.0],"bw:mr:03:x6":[1148.8,960.0,60.0,28.0],"bw:mr:03:raintitle":[1268.0,414.0,580.0,40.0],"bw:mr:03:rg0":[1310.0,700.0,536.0,1.5],"bw:mr:03:ry0":[1254.0,686.0,46.0,28.0],"bw:mr:03:rg1":[1310.0,628.7,536.0,1.5],"bw:mr:03:ry1":[1254.0,614.7,46.0,28.0],"bw:mr:03:rg2":[1310.0,557.3,536.0,1.5],"bw:mr:03:ry2":[1254.0,543.3,46.0,28.0],"bw:mr:03:rg3":[1310.0,486.0,536.0,1.5],"bw:mr:03:ry3":[1254.0,472.0,46.0,28.0],"bw:mr:03:cb1":[1311.7,695.2,13.8,4.8],"bw:mr:03:cb2":[1329.0,695.2,13.8,4.8],"bw:mr:03:cb3":[1346.3,695.2,13.8,4.8],"bw:mr:03:cb4":[1363.6,695.2,13.8,4.8],"bw:mr:03:cb5":[1380.9,695.2,13.8,4.8],"bw:mr:03:cb6":[1398.2,695.2,13.8,4.8],"bw:mr:03:cb7":[1415.5,695.2,13.8,4.8],"bw:mr:03:cb8":[1432.8,695.2,13.8,4.8],"bw:mr:03:cb9":[1450.1,695.2,13.8,4.8],"bw:mr:03:cb10":[1467.3,695.2,13.8,4.8],"bw:mr:03:cb11":[1484.6,695.2,13.8,4.8],"bw:mr:03:cb12":[1501.9,695.2,13.8,4.8],"bw:mr:03:cb13":[1519.2,695.2,13.8,4.8],"bw:mr:03:cb14":[1536.5,695.2,13.8,4.8],"bw:mr:03:cb15":[1553.8,695.2,13.8,4.8],"bw:mr:03:cb16":[1571.1,695.2,13.8,4.8],"bw:mr:03:cb17":[1588.4,695.2,13.8,4.8],"bw:mr:03:cb18":[1605.7,695.2,13.8,4.8],"bw:mr:03:cb19":[1623.0,695.2,13.8,4.8],"bw:mr:03:cb20":[1640.2,695.2,13.8,4.8],"bw:mr:03:cb21":[1657.5,695.2,13.8,4.8],"bw:mr:03:cb22":[1674.8,695.2,13.8,4.8],"bw:mr:03:cb23":[1692.1,695.2,13.8,4.8],"bw:mr:03:cb24":[1709.4,695.2,13.8,4.8],"bw:mr:03:cb25":[1726.7,695.2,13.8,4.8],"bw:mr:03:cb26":[1744.0,695.2,13.8,4.8],"bw:mr:03:cb27":[1761.3,695.2,13.8,4.8],"bw:mr:03:cb28":[1778.6,695.2,13.8,4.8],"bw:mr:03:cb29":[1795.9,695.2,13.8,4.8],"bw:mr:03:cb30":[1813.1,695.2,13.8,4.8],"bw:mr:03:cb31":[1830.4,695.2,13.8,4.8],"bw:mr:03:norm":[1310.0,533.6,536.0,166.4],"bw:mr:03:cumlab":[1666.0,661.2,180.0,30.0],"bw:mr:03:normlab":[1726.0,535.6,120.0,24.0],"bw:mr:03:rx0":[1288.6,706.0,60.0,26.0],"bw:mr:03:rx1":[1444.3,706.0,60.0,26.0],"bw:mr:03:rx2":[1617.2,706.0,60.0,26.0],"bw:mr:03:rx3":[1807.4,706.0,60.0,26.0],"bw:mr:03:f0:label":[1276.0,742.0,300.0,52.0],"bw:mr:03:f0:value":[1520.0,742.0,318.0,52.0],"bw:mr:03:f1:label":[1276.0,794.0,300.0,52.0],"bw:mr:03:f1:value":[1520.0,794.0,318.0,52.0],"bw:mr:03:f2:label":[1276.0,846.0,300.0,52.0],"bw:mr:03:f2:value":[1520.0,846.0,318.0,52.0],"bw:mr:03:f3:label":[1276.0,898.0,300.0,52.0],"bw:mr:03:f3:value":[1520.0,898.0,318.0,52.0],"bw:mr:03:f4:label":[1276.0,950.0,300.0,52.0],"bw:mr:03:f4:value":[1520.0,950.0,318.0,52.0],"bw:mr:04:title":[28.0,16.0,560.0,66.0],"bw:mr:04:head":[780.0,24.0,920.0,130.0],"bw:mr:04:s0:label":[80.0,210.0,400.0,28.0],"bw:mr:04:s0:value":[80.0,238.0,400.0,90.0],"bw:mr:04:s0:sub":[80.0,330.0,400.0,36.0],"bw:mr:04:s1:label":[540.0,210.0,400.0,28.0],"bw:mr:04:s1:value":[540.0,238.0,400.0,90.0],"bw:mr:04:s1:sub":[540.0,330.0,400.0,36.0],"bw:mr:04:s2:label":[1000.0,210.0,400.0,28.0],"bw:mr:04:s2:value":[1000.0,238.0,400.0,90.0],"bw:mr:04:s2:sub":[1000.0,330.0,400.0,36.0],"bw:mr:04:s3:label":[1460.0,210.0,400.0,28.0],"bw:mr:04:s3:value":[1460.0,238.0,400.0,90.0],"bw:mr:04:s3:sub":[1460.0,330.0,400.0,36.0],"bw:mr:04:frzkey":[1060.0,418.0,150.0,32.0],"bw:mr:04:g0":[130.0,950.0,1066.0,1.5],"bw:mr:04:y0":[58.0,936.0,60.0,28.0],"bw:mr:04:g1":[130.0,882.6,1066.0,1.5],"bw:mr:04:y1":[58.0,868.6,60.0,28.0],"bw:mr:04:g2":[130.0,815.1,1066.0,1.5],"bw:mr:04:y2":[58.0,801.1,60.0,28.0],"bw:mr:04:g3":[130.0,747.7,1066.0,1.5],"bw:mr:04:y3":[58.0,733.7,60.0,28.0],"bw:mr:04:g4":[130.0,680.3,1066.0,1.5],"bw:mr:04:y4":[58.0,666.3,60.0,28.0],"bw:mr:04:g5":[130.0,612.9,1066.0,1.5],"bw:mr:04:y5":[58.0,598.9,60.0,28.0],"bw:mr:04:g6":[130.0,545.4,1066.0,1.5],"bw:mr:04:y6":[58.0,531.4,60.0,28.0],"bw:mr:04:g7":[130.0,478.0,1066.0,1.5],"bw:mr:04:y7":[58.0,464.0,60.0,28.0],"bw:mr:04:g8":[130.0,950.0,1066.0,1.5],"bw:mr:04:y8":[58.0,936.0,60.0,28.0],"bw:mr:04:nb1":[130.0,734.2,36.1,114.6],"bw:mr:04:nb2":[165.5,734.2,36.1,114.6],"bw:mr:04:nb3":[201.1,727.5,36.1,121.4],"bw:mr:04:nb4":[236.6,727.5,36.1,114.6],"bw:mr:04:nb5":[272.1,720.7,36.1,121.4],"bw:mr:04:nb6":[307.7,720.7,36.1,121.4],"bw:mr:04:nb7":[343.2,720.7,36.1,121.4],"bw:mr:04:nb8":[378.7,714.0,36.1,121.4],"bw:mr:04:nb9":[414.3,714.0,36.1,121.4],"bw:mr:04:nb10":[449.8,707.3,36.1,128.1],"bw:mr:04:nb11":[485.3,707.3,36.1,121.4],"bw:mr:04:nb12":[520.9,707.3,36.1,121.4],"bw:mr:04:nb13":[556.4,700.5,36.1,128.1],"bw:mr:04:nb14":[591.9,700.5,36.1,121.4],"bw:mr:04:nb15":[627.5,693.8,36.1,128.1],"bw:mr:04:nb16":[663.0,693.8,36.1,128.1],"bw:mr:04:nb17":[698.5,693.8,36.1,121.4],"bw:mr:04:nb18":[734.1,687.0,36.1,128.1],"bw:mr:04:nb19":[769.6,687.0,36.1,128.1],"bw:mr:04:nb20":[805.1,680.3,36.1,128.1],"bw:mr:04:nb21":[840.7,680.3,36.1,128.1],"bw:mr:04:nb22":[876.2,680.3,36.1,121.4],"bw:mr:04:nb23":[911.7,673.5,36.1,128.1],"bw:mr:04:nb24":[947.3,673.5,36.1,128.1],"bw:mr:04:nb25":[982.8,666.8,36.1,134.9],"bw:mr:04:nb26":[1018.3,666.8,36.1,128.1],"bw:mr:04:nb27":[1053.9,666.8,36.1,128.1],"bw:mr:04:nb28":[1089.4,666.8,36.1,121.4],"bw:mr:04:nb29":[1124.9,660.1,36.1,128.1],"bw:mr:04:nb30":[1160.5,660.1,36.1,128.1],"bw:mr:04:nb31":[1160.5,660.1,36.1,128.1],"bw:mr:04:frz":[130.0,869.1,1066.0,0.0],"bw:mr:04:bar1":[139.8,633.1,16.0,121.4],"bw:mr:04:bar2":[175.3,754.5,16.0,67.4],"bw:mr:04:bar3":[210.8,727.5,16.0,94.4],"bw:mr:04:bar4":[246.4,626.3,16.0,188.8],"bw:mr:04:bar5":[281.9,734.2,16.0,74.2],"bw:mr:04:bar6":[317.4,747.7,16.0,87.7],"bw:mr:04:bar7":[353.0,727.5,16.0,141.6],"bw:mr:04:bar8":[388.5,788.2,16.0,114.6],"bw:mr:04:bar9":[424.0,754.5,16.0,148.3],"bw:mr:04:bar10":[459.6,700.5,16.0,128.1],"bw:mr:04:bar11":[495.1,673.5,16.0,114.6],"bw:mr:04:bar12":[530.6,727.5,16.0,141.6],"bw:mr:04:bar13":[566.2,619.6,16.0,168.6],"bw:mr:04:bar14":[601.7,565.7,16.0,202.3],"bw:mr:04:bar15":[637.2,558.9,16.0,168.6],"bw:mr:04:bar16":[672.8,558.9,16.0,161.8],"bw:mr:04:bar17":[708.3,565.7,16.0,182.1],"bw:mr:04:bar18":[743.8,687.0,16.0,94.4],"bw:mr:04:bar19":[779.4,734.2,16.0,80.9],"bw:mr:04:bar20":[814.9,741.0,16.0,134.9],"bw:mr:04:bar21":[850.4,767.9,16.0,114.6],"bw:mr:04:bar22":[886.0,761.2,16.0,40.5],"bw:mr:04:bar23":[921.5,599.4,16.0,242.7],"bw:mr:04:bar24":[957.0,687.0,16.0,114.6],"bw:mr:04:bar25":[992.6,754.5,16.0,101.1],"bw:mr:04:bar26":[1028.1,727.5,16.0,94.4],"bw:mr:04:bar27":[1063.6,653.3,16.0,195.5],"bw:mr:04:bar28":[1099.2,660.1,16.0,175.3],"bw:mr:04:bar29":[1134.7,673.5,16.0,141.6],"bw:mr:04:bar30":[1170.2,720.7,16.0,47.2],"bw:mr:04:bar31":[1170.2,720.7,16.0,47.2],"bw:mr:04:hilab":[605.2,522.9,80.0,30.0],"bw:mr:04:lolab":[356.5,908.8,80.0,30.0],"bw:mr:04:x0":[117.8,960.0,60.0,28.0],"bw:mr:04:x1":[259.9,960.0,60.0,28.0],"bw:mr:04:x2":[437.6,960.0,60.0,28.0],"bw:mr:04:x3":[615.2,960.0,60.0,28.0],"bw:mr:04:x4":[792.9,960.0,60.0,28.0],"bw:mr:04:x5":[970.6,960.0,60.0,28.0],"bw:mr:04:x6":[1148.2,960.0,60.0,28.0],"bw:mr:04:raintitle":[1268.0,414.0,580.0,40.0],"bw:mr:04:rg0":[1310.0,700.0,536.0,1.5],"bw:mr:04:ry0":[1254.0,686.0,46.0,28.0],"bw:mr:04:rg1":[1310.0,628.7,536.0,1.5],"bw:mr:04:ry1":[1254.0,614.7,46.0,28.0],"bw:mr:04:rg2":[1310.0,557.3,536.0,1.5],"bw:mr:04:ry2":[1254.0,543.3,46.0,28.0],"bw:mr:04:rg3":[1310.0,486.0,536.0,1.5],"bw:mr:04:ry3":[1254.0,472.0,46.0,28.0],"bw:mr:04:cb1":[1311.8,692.5,14.3,7.5],"bw:mr:04:cb2":[1329.7,690.0,14.3,10.0],"bw:mr:04:cb3":[1347.5,689.7,14.3,10.3],"bw:mr:04:cb4":[1365.4,687.9,14.3,12.1],"bw:mr:04:cb5":[1383.3,681.8,14.3,18.2],"bw:mr:04:cb6":[1401.1,681.8,14.3,18.2],"bw:mr:04:cb7":[1419.0,681.8,14.3,18.2],"bw:mr:04:cb8":[1436.9,681.8,14.3,18.2],"bw:mr:04:cb9":[1454.7,681.8,14.3,18.2],"bw:mr:04:cb10":[1472.6,681.8,14.3,18.2],"bw:mr:04:cb11":[1490.5,681.8,14.3,18.2],"bw:mr:04:cb12":[1508.3,681.8,14.3,18.2],"bw:mr:04:cb13":[1526.2,679.7,14.3,20.3],"bw:mr:04:cb14":[1544.1,679.7,14.3,20.3],"bw:mr:04:cb15":[1561.9,679.7,14.3,20.3],"bw:mr:04:cb16":[1579.8,679.7,14.3,20.3],"bw:mr:04:cb17":[1597.7,671.5,14.3,28.5],"bw:mr:04:cb18":[1615.5,670.8,14.3,29.2],"bw:mr:04:cb19":[1633.4,668.6,14.3,31.4],"bw:mr:04:cb20":[1651.3,668.6,14.3,31.4],"bw:mr:04:cb21":[1669.1,664.0,14.3,36.0],"bw:mr:04:cb22":[1687.0,659.7,14.3,40.3],"bw:mr:04:cb23":[1704.9,659.7,14.3,40.3],"bw:mr:04:cb24":[1722.7,659.7,14.3,40.3],"bw:mr:04:cb25":[1740.6,629.0,14.3,71.0],"bw:mr:04:cb26":[1758.5,628.7,14.3,71.3],"bw:mr:04:cb27":[1776.3,628.7,14.3,71.3],"bw:mr:04:cb28":[1794.2,628.7,14.3,71.3],"bw:mr:04:cb29":[1812.1,618.0,14.3,82.0],"bw:mr:04:cb30":[1829.9,614.8,14.3,85.2],"bw:mr:04:cb31":[1829.9,614.8,14.3,85.2],"bw:mr:04:norm":[1310.0,550.6,536.0,149.4],"bw:mr:04:cumlab":[1666.0,580.8,180.0,30.0],"bw:mr:04:normlab":[1726.0,552.6,120.0,24.0],"bw:mr:04:rx0":[1288.9,706.0,60.0,26.0],"bw:mr:04:rx1":[1449.7,706.0,60.0,26.0],"bw:mr:04:rx2":[1628.4,706.0,60.0,26.0],"bw:mr:04:rx3":[1807.1,706.0,60.0,26.0],"bw:mr:04:f0:label":[1276.0,742.0,300.0,52.0],"bw:mr:04:f0:value":[1520.0,742.0,318.0,52.0],"bw:mr:04:f1:label":[1276.0,794.0,300.0,52.0],"bw:mr:04:f1:value":[1520.0,794.0,318.0,52.0],"bw:mr:04:f2:label":[1276.0,846.0,300.0,52.0],"bw:mr:04:f2:value":[1520.0,846.0,318.0,52.0],"bw:mr:04:f3:label":[1276.0,898.0,300.0,52.0],"bw:mr:04:f3:value":[1520.0,898.0,318.0,52.0],"bw:mr:04:f4:label":[1276.0,950.0,300.0,52.0],"bw:mr:04:f4:value":[1520.0,950.0,318.0,52.0],"bw:mr:05:title":[28.0,16.0,560.0,66.0],"bw:mr:05:head":[780.0,24.0,920.0,130.0],"bw:mr:05:s0:label":[80.0,210.0,400.0,28.0],"bw:mr:05:s0:value":[80.0,238.0,400.0,90.0],"bw:mr:05:s0:sub":[80.0,330.0,400.0,36.0],"bw:mr:05:s1:label":[540.0,210.0,400.0,28.0],"bw:mr:05:s1:value":[540.0,238.0,400.0,90.0],"bw:mr:05:s1:sub":[540.0,330.0,400.0,36.0],"bw:mr:05:s2:label":[1000.0,210.0,400.0,28.0],"bw:mr:05:s2:value":[1000.0,238.0,400.0,90.0],"bw:mr:05:s2:sub":[1000.0,330.0,400.0,36.0],"bw:mr:05:s3:label":[1460.0,210.0,400.0,28.0],"bw:mr:05:s3:value":[1460.0,238.0,400.0,90.0],"bw:mr:05:s3:sub":[1460.0,330.0,400.0,36.0],"bw:mr:05:frzkey":[1060.0,418.0,150.0,32.0],"bw:mr:05:g0":[130.0,950.0,1066.0,1.5],"bw:mr:05:y0":[58.0,936.0,60.0,28.0],"bw:mr:05:g1":[130.0,882.6,1066.0,1.5],"bw:mr:05:y1":[58.0,868.6,60.0,28.0],"bw:mr:05:g2":[130.0,815.1,1066.0,1.5],"bw:mr:05:y2":[58.0,801.1,60.0,28.0],"bw:mr:05:g3":[130.0,747.7,1066.0,1.5],"bw:mr:05:y3":[58.0,733.7,60.0,28.0],"bw:mr:05:g4":[130.0,680.3,1066.0,1.5],"bw:mr:05:y4":[58.0,666.3,60.0,28.0],"bw:mr:05:g5":[130.0,612.9,1066.0,1.5],"bw:mr:05:y5":[58.0,598.9,60.0,28.0],"bw:mr:05:g6":[130.0,545.4,1066.0,1.5],"bw:mr:05:y6":[58.0,531.4,60.0,28.0],"bw:mr:05:g7":[130.0,478.0,1066.0,1.5],"bw:mr:05:y7":[58.0,464.0,60.0,28.0],"bw:mr:05:g8":[130.0,950.0,1066.0,1.5],"bw:mr:05:y8":[58.0,936.0,60.0,28.0],"bw:mr:05:nb1":[130.0,720.7,35.0,134.9],"bw:mr:05:nb2":[164.4,720.7,35.0,128.1],"bw:mr:05:nb3":[198.8,720.7,35.0,128.1],"bw:mr:05:nb4":[233.2,720.7,35.0,121.4],"bw:mr:05:nb5":[267.5,714.0,35.0,128.1],"bw:mr:05:nb6":[301.9,714.0,35.0,128.1],"bw:mr:05:nb7":[336.3,714.0,35.0,128.1],"bw:mr:05:nb8":[370.7,707.3,35.0,128.1],"bw:mr:05:nb9":[405.1,707.3,35.0,128.1],"bw:mr:05:nb10":[439.5,707.3,35.0,128.1],"bw:mr:05:nb11":[473.9,707.3,35.0,121.4],"bw:mr:05:nb12":[508.3,700.5,35.0,128.1],"bw:mr:05:nb13":[542.6,700.5,35.0,128.1],"bw:mr:05:nb14":[577.0,700.5,35.0,121.4],"bw:mr:05:nb15":[611.4,693.8,35.0,128.1],"bw:mr:05:nb16":[645.8,693.8,35.0,128.1],"bw:mr:05:nb17":[680.2,693.8,35.0,121.4],"bw:mr:05:nb18":[714.6,693.8,35.0,121.4],"bw:mr:05:nb19":[749.0,693.8,35.0,121.4],"bw:mr:05:nb20":[783.4,687.0,35.0,121.4],"bw:mr:05:nb21":[817.7,687.0,35.0,121.4],"bw:mr:05:nb22":[852.1,687.0,35.0,121.4],"bw:mr:05:nb23":[886.5,680.3,35.0,121.4],"bw:mr:05:nb24":[920.9,680.3,35.0,121.4],"bw:mr:05:nb25":[955.3,680.3,35.0,121.4],"bw:mr:05:nb26":[989.7,680.3,35.0,114.6],"bw:mr:05:nb27":[1024.1,673.5,35.0,121.4],"bw:mr:05:nb28":[1058.5,673.5,35.0,121.4],"bw:mr:05:nb29":[1092.8,673.5,35.0,114.6],"bw:mr:05:nb30":[1127.2,666.8,35.0,121.4],"bw:mr:05:nb31":[1161.6,666.8,35.0,121.4],"bw:mr:05:frz":[130.0,936.5,1066.0,0.0],"bw:mr:05:bar1":[139.2,747.7,16.0,114.6],"bw:mr:05:bar2":[173.6,761.2,16.0,67.4],"bw:mr:05:bar3":[208.0,767.9,16.0,107.9],"bw:mr:05:bar4":[242.4,714.0,16.0,175.3],"bw:mr:05:bar5":[276.7,687.0,16.0,161.8],"bw:mr:05:bar6":[311.1,734.2,16.0,53.9],"bw:mr:05:bar7":[345.5,720.7,16.0,128.1],"bw:mr:05:bar8":[379.9,741.0,16.0,101.1],"bw:mr:05:bar9":[414.3,720.7,16.0,94.4],"bw:mr:05:bar10":[448.7,747.7,16.0,53.9],"bw:mr:05:bar11":[483.1,741.0,16.0,101.1],"bw:mr:05:bar12":[517.5,741.0,16.0,107.9],"bw:mr:05:bar13":[551.8,714.0,16.0,94.4],"bw:mr:05:bar14":[586.2,747.7,16.0,47.2],"bw:mr:05:bar15":[620.6,707.3,16.0,101.1],"bw:mr:05:bar16":[655.0,680.3,16.0,168.6],"bw:mr:05:bar17":[689.4,612.9,16.0,148.3],"bw:mr:05:bar18":[723.8,626.3,16.0,148.3],"bw:mr:05:bar19":[758.2,599.4,16.0,141.6],"bw:mr:05:bar20":[792.5,552.2,16.0,182.1],"bw:mr:05:bar21":[826.9,707.3,16.0,80.9],"bw:mr:05:bar22":[861.3,714.0,16.0,94.4],"bw:mr:05:bar23":[895.7,767.9,16.0,60.7],"bw:mr:05:bar24":[930.1,767.9,16.0,60.7],"bw:mr:05:bar25":[964.5,700.5,16.0,80.9],"bw:mr:05:bar26":[998.9,639.8,16.0,134.9],"bw:mr:05:bar27":[1033.3,633.1,16.0,141.6],"bw:mr:05:bar28":[1067.6,633.1,16.0,114.6],"bw:mr:05:bar29":[1102.0,680.3,16.0,94.4],"bw:mr:05:bar30":[1136.4,720.7,16.0,134.9],"bw:mr:05:bar31":[1170.8,666.8,16.0,195.5],"bw:mr:05:hilab":[760.5,516.2,80.0,30.0],"bw:mr:05:lolab":[210.4,895.3,80.0,30.0],"bw:mr:05:x0":[117.2,960.0,60.0,28.0],"bw:mr:05:x1":[254.7,960.0,60.0,28.0],"bw:mr:05:x2":[426.7,960.0,60.0,28.0],"bw:mr:05:x3":[598.6,960.0,60.0,28.0],"bw:mr:05:x4":[770.5,960.0,60.0,28.0],"bw:mr:05:x5":[942.5,960.0,60.0,28.0],"bw:mr:05:x6":[1148.8,960.0,60.0,28.0],"bw:mr:05:raintitle":[1268.0,414.0,580.0,40.0],"bw:mr:05:rg0":[1310.0,700.0,536.0,1.5],"bw:mr:05:ry0":[1254.0,686.0,46.0,28.0],"bw:mr:05:rg1":[1310.0,628.7,536.0,1.5],"bw:mr:05:ry1":[1254.0,614.7,46.0,28.0],"bw:mr:05:rg2":[1310.0,557.3,536.0,1.5],"bw:mr:05:ry2":[1254.0,543.3,46.0,28.0],"bw:mr:05:rg3":[1310.0,486.0,536.0,1.5],"bw:mr:05:ry3":[1254.0,472.0,46.0,28.0],"bw:mr:05:cb1":[1311.7,700.0,13.8,0.5],"bw:mr:05:cb2":[1329.0,700.0,13.8,0.5],"bw:mr:05:cb3":[1346.3,700.0,13.8,0.5],"bw:mr:05:cb4":[1363.6,700.0,13.8,0.5],"bw:mr:05:cb5":[1380.9,700.0,13.8,0.5],"bw:mr:05:cb6":[1398.2,677.9,13.8,22.1],"bw:mr:05:cb7":[1415.5,677.9,13.8,22.1],"bw:mr:05:cb8":[1432.8,677.9,13.8,22.1],"bw:mr:05:cb9":[1450.1,643.6,13.8,56.4],"bw:mr:05:cb10":[1467.3,641.5,13.8,58.5],"bw:mr:05:cb11":[1484.6,641.5,13.8,58.5],"bw:mr:05:cb12":[1501.9,641.5,13.8,58.5],"bw:mr:05:cb13":[1519.2,640.1,13.8,59.9],"bw:mr:05:cb14":[1536.5,636.5,13.8,63.5],"bw:mr:05:cb15":[1553.8,634.4,13.8,65.6],"bw:mr:05:cb16":[1571.1,634.4,13.8,65.6],"bw:mr:05:cb17":[1588.4,634.4,13.8,65.6],"bw:mr:05:cb18":[1605.7,634.4,13.8,65.6],"bw:mr:05:cb19":[1623.0,632.2,13.8,67.8],"bw:mr:05:cb20":[1640.2,618.7,13.8,81.3],"bw:mr:05:cb21":[1657.5,617.3,13.8,82.7],"bw:mr:05:cb22":[1674.8,617.3,13.8,82.7],"bw:mr:05:cb23":[1692.1,602.3,13.8,97.7],"bw:mr:05:cb24":[1709.4,551.6,13.8,148.4],"bw:mr:05:cb25":[1726.7,547.0,13.8,153.0],"bw:mr:05:cb26":[1744.0,547.0,13.8,153.0],"bw:mr:05:cb27":[1761.3,547.0,13.8,153.0],"bw:mr:05:cb28":[1778.6,546.3,13.8,153.7],"bw:mr:05:cb29":[1795.9,546.3,13.8,153.7],"bw:mr:05:cb30":[1813.1,546.3,13.8,153.7],"bw:mr:05:cb31":[1830.4,545.6,13.8,154.4],"bw:mr:05:norm":[1310.0,573.7,536.0,126.3],"bw:mr:05:cumlab":[1666.0,511.6,180.0,30.0],"bw:mr:05:normlab":[1726.0,575.7,120.0,24.0],"bw:mr:05:rx0":[1288.6,706.0,60.0,26.0],"bw:mr:05:rx1":[1444.3,706.0,60.0,26.0],"bw:mr:05:rx2":[1617.2,706.0,60.0,26.0],"bw:mr:05:rx3":[1807.4,706.0,60.0,26.0],"bw:mr:05:f0:label":[1276.0,742.0,300.0,52.0],"bw:mr:05:f0:value":[1520.0,742.0,318.0,52.0],"bw:mr:05:f1:label":[1276.0,794.0,300.0,52.0],"bw:mr:05:f1:value":[1520.0,794.0,318.0,52.0],"bw:mr:05:f2:label":[1276.0,846.0,300.0,52.0],"bw:mr:05:f2:value":[1520.0,846.0,318.0,52.0],"bw:mr:05:f3:label":[1276.0,898.0,300.0,52.0],"bw:mr:05:f3:value":[1520.0,898.0,318.0,52.0],"bw:mr:05:f4:label":[1276.0,950.0,300.0,52.0],"bw:mr:05:f4:value":[1520.0,950.0,318.0,52.0],"bw:mr:06:title":[28.0,16.0,560.0,66.0],"bw:mr:06:head":[780.0,24.0,920.0,130.0],"bw:mr:06:s0:label":[80.0,210.0,400.0,28.0],"bw:mr:06:s0:value":[80.0,238.0,400.0,90.0],"bw:mr:06:s0:sub":[80.0,330.0,400.0,36.0],"bw:mr:06:s1:label":[540.0,210.0,400.0,28.0],"bw:mr:06:s1:value":[540.0,238.0,400.0,90.0],"bw:mr:06:s1:sub":[540.0,330.0,400.0,36.0],"bw:mr:06:s2:label":[1000.0,210.0,400.0,28.0],"bw:mr:06:s2:value":[1000.0,238.0,400.0,90.0],"bw:mr:06:s2:sub":[1000.0,330.0,400.0,36.0],"bw:mr:06:s3:label":[1460.0,210.0,400.0,28.0],"bw:mr:06:s3:value":[1460.0,238.0,400.0,90.0],"bw:mr:06:s3:sub":[1460.0,330.0,400.0,36.0],"bw:mr:06:frzkey":[1060.0,418.0,150.0,32.0],"bw:mr:06:g0":[130.0,950.0,1066.0,1.5],"bw:mr:06:y0":[58.0,936.0,60.0,28.0],"bw:mr:06:g1":[130.0,871.3,1066.0,1.5],"bw:mr:06:y1":[58.0,857.3,60.0,28.0],"bw:mr:06:g2":[130.0,792.7,1066.0,1.5],"bw:mr:06:y2":[58.0,778.7,60.0,28.0],"bw:mr:06:g3":[130.0,714.0,1066.0,1.5],"bw:mr:06:y3":[58.0,700.0,60.0,28.0],"bw:mr:06:g4":[130.0,635.3,1066.0,1.5],"bw:mr:06:y4":[58.0,621.3,60.0,28.0],"bw:mr:06:g5":[130.0,556.7,1066.0,1.5],"bw:mr:06:y5":[58.0,542.7,60.0,28.0],"bw:mr:06:g6":[130.0,478.0,1066.0,1.5],"bw:mr:06:y6":[58.0,464.0,60.0,28.0],"bw:mr:06:g7":[130.0,950.0,1066.0,1.5],"bw:mr:06:y7":[58.0,936.0,60.0,28.0],"bw:mr:06:g8":[130.0,950.0,1066.0,1.5],"bw:mr:06:y8":[58.0,936.0,60.0,28.0],"bw:mr:06:nb1":[130.0,698.3,36.1,133.7],"bw:mr:06:nb2":[165.5,698.3,36.1,133.7],"bw:mr:06:nb3":[201.1,690.4,36.1,141.6],"bw:mr:06:nb4":[236.6,690.4,36.1,133.7],"bw:mr:06:nb5":[272.1,690.4,36.1,133.7],"bw:mr:06:nb6":[307.7,682.5,36.1,141.6],"bw:mr:06:nb7":[343.2,682.5,36.1,133.7],"bw:mr:06:nb8":[378.7,682.5,36.1,133.7],"bw:mr:06:nb9":[414.3,682.5,36.1,133.7],"bw:mr:06:nb10":[449.8,674.7,36.1,133.7],"bw:mr:06:nb11":[485.3,674.7,36.1,133.7],"bw:mr:06:nb12":[520.9,674.7,36.1,133.7],"bw:mr:06:nb13":[556.4,666.8,36.1,133.7],"bw:mr:06:nb14":[591.9,666.8,36.1,133.7],"bw:mr:06:nb15":[627.5,666.8,36.1,133.7],"bw:mr:06:nb16":[663.0,658.9,36.1,133.7],"bw:mr:06:nb17":[698.5,658.9,36.1,133.7],"bw:mr:06:nb18":[734.1,658.9,36.1,133.7],"bw:mr:06:nb19":[769.6,651.1,36.1,141.6],"bw:mr:06:nb20":[805.1,651.1,36.1,133.7],"bw:mr:06:nb21":[840.7,651.1,36.1,133.7],"bw:mr:06:nb22":[876.2,651.1,36.1,133.7],"bw:mr:06:nb23":[911.7,643.2,36.1,133.7],"bw:mr:06:nb24":[947.3,643.2,36.1,133.7],"bw:mr:06:nb25":[982.8,643.2,36.1,133.7],"bw:mr:06:nb26":[1018.3,643.2,36.1,133.7],"bw:mr:06:nb27":[1053.9,635.3,36.1,133.7],"bw:mr:06:nb28":[1089.4,635.3,36.1,133.7],"bw:mr:06:nb29":[1124.9,635.3,36.1,133.7],"bw:mr:06:nb30":[1160.5,635.3,36.1,133.7],"bw:mr:06:nb31":[1160.5,635.3,36.1,133.7],"bw:mr:06:frz":[130.0,950.0,1066.0,0.0],"bw:mr:06:bar1":[139.8,745.5,16.0,149.5],"bw:mr:06:bar2":[175.3,658.9,16.0,243.9],"bw:mr:06:bar3":[210.8,651.1,16.0,188.8],"bw:mr:06:bar4":[246.4,643.2,16.0,228.1],"bw:mr:06:bar5":[281.9,619.6,16.0,228.1],"bw:mr:06:bar6":[317.4,619.6,16.0,196.7],"bw:mr:06:bar7":[353.0,611.7,16.0,157.3],"bw:mr:06:bar8":[388.5,698.3,16.0,125.9],"bw:mr:06:bar9":[424.0,666.8,16.0,180.9],"bw:mr:06:bar10":[459.6,643.2,16.0,165.2],"bw:mr:06:bar11":[495.1,580.3,16.0,173.1],"bw:mr:06:bar12":[530.6,572.4,16.0,149.5],"bw:mr:06:bar13":[566.2,619.6,16.0,149.5],"bw:mr:06:bar14":[601.7,596.0,16.0,196.7],"bw:mr:06:bar15":[637.2,666.8,16.0,118.0],"bw:mr:06:bar16":[672.8,690.4,16.0,125.9],"bw:mr:06:bar17":[708.3,666.8,16.0,157.3],"bw:mr:06:bar18":[743.8,611.7,16.0,141.6],"bw:mr:06:bar19":[779.4,627.5,16.0,102.3],"bw:mr:06:bar20":[814.9,635.3,16.0,165.2],"bw:mr:06:bar21":[850.4,643.2,16.0,188.8],"bw:mr:06:bar22":[886.0,706.1,16.0,110.1],"bw:mr:06:bar23":[921.5,714.0,16.0,62.9],"bw:mr:06:bar24":[957.0,627.5,16.0,157.3],"bw:mr:06:bar25":[992.6,627.5,16.0,204.5],"bw:mr:06:bar26":[1028.1,658.9,16.0,86.5],"bw:mr:06:bar27":[1063.6,635.3,16.0,102.3],"bw:mr:06:bar28":[1099.2,635.3,16.0,118.0],"bw:mr:06:bar29":[1134.7,611.7,16.0,157.3],"bw:mr:06:bar30":[1170.2,603.9,16.0,149.5],"bw:mr:06:bar31":[1170.2,603.9,16.0,149.5],"bw:mr:06:hilab":[498.6,536.4,80.0,30.0],"bw:mr:06:lolab":[143.3,908.8,80.0,30.0],"bw:mr:06:x0":[117.8,960.0,60.0,28.0],"bw:mr:06:x1":[259.9,960.0,60.0,28.0],"bw:mr:06:x2":[437.6,960.0,60.0,28.0],"bw:mr:06:x3":[615.2,960.0,60.0,28.0],"bw:mr:06:x4":[792.9,960.0,60.0,28.0],"bw:mr:06:x5":[970.6,960.0,60.0,28.0],"bw:mr:06:x6":[1148.2,960.0,60.0,28.0],"bw:mr:06:raintitle":[1268.0,414.0,580.0,40.0],"bw:mr:06:rg0":[1310.0,700.0,536.0,1.5],"bw:mr:06:ry0":[1254.0,686.0,46.0,28.0],"bw:mr:06:rg1":[1310.0,628.7,536.0,1.5],"bw:mr:06:ry1":[1254.0,614.7,46.0,28.0],"bw:mr:06:rg2":[1310.0,557.3,536.0,1.5],"bw:mr:06:ry2":[1254.0,543.3,46.0,28.0],"bw:mr:06:rg3":[1310.0,486.0,536.0,1.5],"bw:mr:06:ry3":[1254.0,472.0,46.0,28.0],"bw:mr:06:cb1":[1311.8,700.0,14.3,0.5],"bw:mr:06:cb2":[1329.7,700.0,14.3,0.5],"bw:mr:06:cb3":[1347.5,700.0,14.3,0.5],"bw:mr:06:cb4":[1365.4,700.0,14.3,0.5],"bw:mr:06:cb5":[1383.3,700.0,14.3,0.5],"bw:mr:06:cb6":[1401.1,695.7,14.3,4.3],"bw:mr:06:cb7":[1419.0,695.2,14.3,4.8],"bw:mr:06:cb8":[1436.9,695.2,14.3,4.8],"bw:mr:06:cb9":[1454.7,695.2,14.3,4.8],"bw:mr:06:cb10":[1472.6,695.2,14.3,4.8],"bw:mr:06:cb11":[1490.5,683.4,14.3,16.6],"bw:mr:06:cb12":[1508.3,681.5,14.3,18.5],"bw:mr:06:cb13":[1526.2,681.5,14.3,18.5],"bw:mr:06:cb14":[1544.1,672.9,14.3,27.1],"bw:mr:06:cb15":[1561.9,672.9,14.3,27.1],"bw:mr:06:cb16":[1579.8,672.9,14.3,27.1],"bw:mr:06:cb17":[1597.7,672.9,14.3,27.1],"bw:mr:06:cb18":[1615.5,672.9,14.3,27.1],"bw:mr:06:cb19":[1633.4,672.9,14.3,27.1],"bw:mr:06:cb20":[1651.3,672.9,14.3,27.1],"bw:mr:06:cb21":[1669.1,672.9,14.3,27.1],"bw:mr:06:cb22":[1687.0,639.1,14.3,60.9],"bw:mr:06:cb23":[1704.9,634.8,14.3,65.2],"bw:mr:06:cb24":[1722.7,634.8,14.3,65.2],"bw:mr:06:cb25":[1740.6,618.2,14.3,81.8],"bw:mr:06:cb26":[1758.5,617.7,14.3,82.3],"bw:mr:06:cb27":[1776.3,615.4,14.3,84.6],"bw:mr:06:cb28":[1794.2,615.4,14.3,84.6],"bw:mr:06:cb29":[1812.1,615.4,14.3,84.6],"bw:mr:06:cb30":[1829.9,606.3,14.3,93.7],"bw:mr:06:cb31":[1829.9,606.3,14.3,93.7],"bw:mr:06:norm":[1310.0,535.0,536.0,165.0],"bw:mr:06:cumlab":[1666.0,572.3,180.0,30.0],"bw:mr:06:normlab":[1726.0,537.0,120.0,24.0],"bw:mr:06:rx0":[1288.9,706.0,60.0,26.0],"bw:mr:06:rx1":[1449.7,706.0,60.0,26.0],"bw:mr:06:rx2":[1628.4,706.0,60.0,26.0],"bw:mr:06:rx3":[1807.1,706.0,60.0,26.0],"bw:mr:06:f0:label":[1276.0,742.0,300.0,52.0],"bw:mr:06:f0:value":[1520.0,742.0,318.0,52.0],"bw:mr:06:f1:label":[1276.0,794.0,300.0,52.0],"bw:mr:06:f1:value":[1520.0,794.0,318.0,52.0],"bw:mr:06:f2:label":[1276.0,846.0,300.0,52.0],"bw:mr:06:f2:value":[1520.0,846.0,318.0,52.0],"bw:mr:06:f3:label":[1276.0,898.0,300.0,52.0],"bw:mr:06:f3:value":[1520.0,898.0,318.0,52.0],"bw:mr:06:f4:label":[1276.0,950.0,300.0,52.0],"bw:mr:06:f4:value":[1520.0,950.0,318.0,52.0],"bw:mr:07:title":[28.0,16.0,560.0,66.0],"bw:mr:07:head":[780.0,24.0,920.0,130.0],"bw:mr:07:s0:label":[80.0,210.0,400.0,28.0],"bw:mr:07:s0:value":[80.0,238.0,400.0,90.0],"bw:mr:07:s0:sub":[80.0,330.0,400.0,36.0],"bw:mr:07:s1:label":[540.0,210.0,400.0,28.0],"bw:mr:07:s1:value":[540.0,238.0,400.0,90.0],"bw:mr:07:s1:sub":[540.0,330.0,400.0,36.0],"bw:mr:07:s2:label":[1000.0,210.0,400.0,28.0],"bw:mr:07:s2:value":[1000.0,238.0,400.0,90.0],"bw:mr:07:s2:sub":[1000.0,330.0,400.0,36.0],"bw:mr:07:s3:label":[1460.0,210.0,400.0,28.0],"bw:mr:07:s3:value":[1460.0,238.0,400.0,90.0],"bw:mr:07:s3:sub":[1460.0,330.0,400.0,36.0],"bw:mr:07:frzkey":[1060.0,418.0,150.0,32.0],"bw:mr:07:g0":[130.0,950.0,1066.0,1.5],"bw:mr:07:y0":[58.0,936.0,60.0,28.0],"bw:mr:07:g1":[130.0,871.3,1066.0,1.5],"bw:mr:07:y1":[58.0,857.3,60.0,28.0],"bw:mr:07:g2":[130.0,792.7,1066.0,1.5],"bw:mr:07:y2":[58.0,778.7,60.0,28.0],"bw:mr:07:g3":[130.0,714.0,1066.0,1.5],"bw:mr:07:y3":[58.0,700.0,60.0,28.0],"bw:mr:07:g4":[130.0,635.3,1066.0,1.5],"bw:mr:07:y4":[58.0,621.3,60.0,28.0],"bw:mr:07:g5":[130.0,556.7,1066.0,1.5],"bw:mr:07:y5":[58.0,542.7,60.0,28.0],"bw:mr:07:g6":[130.0,478.0,1066.0,1.5],"bw:mr:07:y6":[58.0,464.0,60.0,28.0],"bw:mr:07:g7":[130.0,950.0,1066.0,1.5],"bw:mr:07:y7":[58.0,936.0,60.0,28.0],"bw:mr:07:g8":[130.0,950.0,1066.0,1.5],"bw:mr:07:y8":[58.0,936.0,60.0,28.0],"bw:mr:07:nb1":[130.0,706.1,35.0,133.7],"bw:mr:07:nb2":[164.4,706.1,35.0,133.7],"bw:mr:07:nb3":[198.8,706.1,35.0,133.7],"bw:mr:07:nb4":[233.2,706.1,35.0,133.7],"bw:mr:07:nb5":[267.5,706.1,35.0,133.7],"bw:mr:07:nb6":[301.9,698.3,35.0,133.7],"bw:mr:07:nb7":[336.3,698.3,35.0,133.7],"bw:mr:07:nb8":[370.7,698.3,35.0,133.7],"bw:mr:07:nb9":[405.1,698.3,35.0,133.7],"bw:mr:07:nb10":[439.5,698.3,35.0,133.7],"bw:mr:07:nb11":[473.9,698.3,35.0,125.9],"bw:mr:07:nb12":[508.3,698.3,35.0,125.9],"bw:mr:07:nb13":[542.6,698.3,35.0,125.9],"bw:mr:07:nb14":[577.0,698.3,35.0,125.9],"bw:mr:07:nb15":[611.4,698.3,35.0,125.9],"bw:mr:07:nb16":[645.8,698.3,35.0,125.9],"bw:mr:07:nb17":[680.2,698.3,35.0,125.9],"bw:mr:07:nb18":[714.6,698.3,35.0,125.9],"bw:mr:07:nb19":[749.0,690.4,35.0,133.7],"bw:mr:07:nb20":[783.4,690.4,35.0,133.7],"bw:mr:07:nb21":[817.7,690.4,35.0,133.7],"bw:mr:07:nb22":[852.1,690.4,35.0,133.7],"bw:mr:07:nb23":[886.5,690.4,35.0,133.7],"bw:mr:07:nb24":[920.9,690.4,35.0,133.7],"bw:mr:07:nb25":[955.3,690.4,35.0,133.7],"bw:mr:07:nb26":[989.7,690.4,35.0,133.7],"bw:mr:07:nb27":[1024.1,698.3,35.0,125.9],"bw:mr:07:nb28":[1058.5,698.3,35.0,125.9],"bw:mr:07:nb29":[1092.8,698.3,35.0,125.9],"bw:mr:07:nb30":[1127.2,698.3,35.0,125.9],"bw:mr:07:nb31":[1161.6,698.3,35.0,125.9],"bw:mr:07:frz":[130.0,950.0,1066.0,0.0],"bw:mr:07:bar1":[139.2,658.9,16.0,149.5],"bw:mr:07:bar2":[173.6,603.9,16.0,173.1],"bw:mr:07:bar3":[208.0,596.0,16.0,141.6],"bw:mr:07:bar4":[242.4,635.3,16.0,149.5],"bw:mr:07:bar5":[276.7,706.1,16.0,118.0],"bw:mr:07:bar6":[311.1,816.3,16.0,31.5],"bw:mr:07:bar7":[345.5,792.7,16.0,78.7],"bw:mr:07:bar8":[379.9,714.0,16.0,141.6],"bw:mr:07:bar9":[414.3,690.4,16.0,141.6],"bw:mr:07:bar10":[448.7,666.8,16.0,110.1],"bw:mr:07:bar11":[483.1,698.3,16.0,125.9],"bw:mr:07:bar12":[517.5,706.1,16.0,141.6],"bw:mr:07:bar13":[551.8,698.3,16.0,118.0],"bw:mr:07:bar14":[586.2,674.7,16.0,110.1],"bw:mr:07:bar15":[620.6,651.1,16.0,141.6],"bw:mr:07:bar16":[655.0,698.3,16.0,118.0],"bw:mr:07:bar17":[689.4,690.4,16.0,165.2],"bw:mr:07:bar18":[723.8,721.9,16.0,94.4],"bw:mr:07:bar19":[758.2,706.1,16.0,125.9],"bw:mr:07:bar20":[792.5,721.9,16.0,133.7],"bw:mr:07:bar21":[826.9,753.3,16.0,70.8],"bw:mr:07:bar22":[861.3,666.8,16.0,133.7],"bw:mr:07:bar23":[895.7,729.7,16.0,125.9],"bw:mr:07:bar24":[930.1,729.7,16.0,141.6],"bw:mr:07:bar25":[964.5,737.6,16.0,133.7],"bw:mr:07:bar26":[998.9,729.7,16.0,133.7],"bw:mr:07:bar27":[1033.3,714.0,16.0,110.1],"bw:mr:07:bar28":[1067.6,698.3,16.0,86.5],"bw:mr:07:bar29":[1102.0,721.9,16.0,78.7],"bw:mr:07:bar30":[1136.4,753.3,16.0,55.1],"bw:mr:07:bar31":[1170.8,682.5,16.0,149.5],"bw:mr:07:hilab":[176.0,560.0,80.0,30.0],"bw:mr:07:lolab":[313.5,877.3,80.0,30.0],"bw:mr:07:x0":[117.2,960.0,60.0,28.0],"bw:mr:07:x1":[254.7,960.0,60.0,28.0],"bw:mr:07:x2":[426.7,960.0,60.0,28.0],"bw:mr:07:x3":[598.6,960.0,60.0,28.0],"bw:mr:07:x4":[770.5,960.0,60.0,28.0],"bw:mr:07:x5":[942.5,960.0,60.0,28.0],"bw:mr:07:x6":[1148.8,960.0,60.0,28.0],"bw:mr:07:raintitle":[1268.0,414.0,580.0,40.0],"bw:mr:07:rg0":[1310.0,700.0,536.0,1.5],"bw:mr:07:ry0":[1254.0,686.0,46.0,28.0],"bw:mr:07:rg1":[1310.0,628.7,536.0,1.5],"bw:mr:07:ry1":[1254.0,614.7,46.0,28.0],"bw:mr:07:rg2":[1310.0,557.3,536.0,1.5],"bw:mr:07:ry2":[1254.0,543.3,46.0,28.0],"bw:mr:07:rg3":[1310.0,486.0,536.0,1.5],"bw:mr:07:ry3":[1254.0,472.0,46.0,28.0],"bw:mr:07:cb1":[1311.7,700.0,13.8,0.5],"bw:mr:07:cb2":[1329.0,700.0,13.8,0.5],"bw:mr:07:cb3":[1346.3,700.0,13.8,0.5],"bw:mr:07:cb4":[1363.6,685.4,13.8,14.6],"bw:mr:07:cb5":[1380.9,676.9,13.8,23.1],"bw:mr:07:cb6":[1398.2,625.5,13.8,74.5],"bw:mr:07:cb7":[1415.5,625.5,13.8,74.5],"bw:mr:07:cb8":[1432.8,625.5,13.8,74.5],"bw:mr:07:cb9":[1450.1,625.5,13.8,74.5],"bw:mr:07:cb10":[1467.3,625.5,13.8,74.5],"bw:mr:07:cb11":[1484.6,625.5,13.8,74.5],"bw:mr:07:cb12":[1501.9,625.5,13.8,74.5],"bw:mr:07:cb13":[1519.2,625.5,13.8,74.5],"bw:mr:07:cb14":[1536.5,625.5,13.8,74.5],"bw:mr:07:cb15":[1553.8,625.5,13.8,74.5],"bw:mr:07:cb16":[1571.1,625.5,13.8,74.5],"bw:mr:07:cb17":[1588.4,625.5,13.8,74.5],"bw:mr:07:cb18":[1605.7,596.3,13.8,103.7],"bw:mr:07:cb19":[1623.0,596.3,13.8,103.7],"bw:mr:07:cb20":[1640.2,596.3,13.8,103.7],"bw:mr:07:cb21":[1657.5,578.6,13.8,121.4],"bw:mr:07:cb22":[1674.8,578.6,13.8,121.4],"bw:mr:07:cb23":[1692.1,578.6,13.8,121.4],"bw:mr:07:cb24":[1709.4,578.6,13.8,121.4],"bw:mr:07:cb25":[1726.7,578.6,13.8,121.4],"bw:mr:07:cb26":[1744.0,578.6,13.8,121.4],"bw:mr:07:cb27":[1761.3,578.6,13.8,121.4],"bw:mr:07:cb28":[1778.6,571.0,13.8,129.0],"bw:mr:07:cb29":[1795.9,546.6,13.8,153.4],"bw:mr:07:cb30":[1813.1,543.1,13.8,156.9],"bw:mr:07:cb31":[1830.4,534.1,13.8,165.9],"bw:mr:07:norm":[1310.0,652.1,536.0,47.9],"bw:mr:07:cumlab":[1666.0,500.1,180.0,30.0],"bw:mr:07:normlab":[1726.0,654.1,120.0,24.0],"bw:mr:07:rx0":[1288.6,706.0,60.0,26.0],"bw:mr:07:rx1":[1444.3,706.0,60.0,26.0],"bw:mr:07:rx2":[1617.2,706.0,60.0,26.0],"bw:mr:07:rx3":[1807.4,706.0,60.0,26.0],"bw:mr:07:f0:label":[1276.0,742.0,300.0,52.0],"bw:mr:07:f0:value":[1520.0,742.0,318.0,52.0],"bw:mr:07:f1:label":[1276.0,794.0,300.0,52.0],"bw:mr:07:f1:value":[1520.0,794.0,318.0,52.0],"bw:mr:07:f2:label":[1276.0,846.0,300.0,52.0],"bw:mr:07:f2:value":[1520.0,846.0,318.0,52.0],"bw:mr:07:f3:label":[1276.0,898.0,300.0,52.0],"bw:mr:07:f3:value":[1520.0,898.0,318.0,52.0],"bw:mr:07:f4:label":[1276.0,950.0,300.0,52.0],"bw:mr:07:f4:value":[1520.0,950.0,318.0,52.0],"bw:mr:08:title":[28.0,16.0,560.0,66.0],"bw:mr:08:head":[780.0,24.0,920.0,130.0],"bw:mr:08:s0:label":[80.0,210.0,400.0,28.0],"bw:mr:08:s0:value":[80.0,238.0,400.0,90.0],"bw:mr:08:s0:sub":[80.0,330.0,400.0,36.0],"bw:mr:08:s1:label":[540.0,210.0,400.0,28.0],"bw:mr:08:s1:value":[540.0,238.0,400.0,90.0],"bw:mr:08:s1:sub":[540.0,330.0,400.0,36.0],"bw:mr:08:s2:label":[1000.0,210.0,400.0,28.0],"bw:mr:08:s2:value":[1000.0,238.0,400.0,90.0],"bw:mr:08:s2:sub":[1000.0,330.0,400.0,36.0],"bw:mr:08:s3:label":[1460.0,210.0,400.0,28.0],"bw:mr:08:s3:value":[1460.0,238.0,400.0,90.0],"bw:mr:08:s3:sub":[1460.0,330.0,400.0,36.0],"bw:mr:08:frzkey":[1060.0,418.0,150.0,32.0],"bw:mr:08:g0":[130.0,950.0,1066.0,1.5],"bw:mr:08:y0":[58.0,936.0,60.0,28.0],"bw:mr:08:g1":[130.0,855.6,1066.0,1.5],"bw:mr:08:y1":[58.0,841.6,60.0,28.0],"bw:mr:08:g2":[130.0,761.2,1066.0,1.5],"bw:mr:08:y2":[58.0,747.2,60.0,28.0],"bw:mr:08:g3":[130.0,666.8,1066.0,1.5],"bw:mr:08:y3":[58.0,652.8,60.0,28.0],"bw:mr:08:g4":[130.0,572.4,1066.0,1.5],"bw:mr:08:y4":[58.0,558.4,60.0,28.0],"bw:mr:08:g5":[130.0,478.0,1066.0,1.5],"bw:mr:08:y5":[58.0,464.0,60.0,28.0],"bw:mr:08:g6":[130.0,950.0,1066.0,1.5],"bw:mr:08:y6":[58.0,936.0,60.0,28.0],"bw:mr:08:g7":[130.0,950.0,1066.0,1.5],"bw:mr:08:y7":[58.0,936.0,60.0,28.0],"bw:mr:08:g8":[130.0,950.0,1066.0,1.5],"bw:mr:08:y8":[58.0,936.0,60.0,28.0],"bw:mr:08:nb1":[130.0,647.9,35.0,151.0],"bw:mr:08:nb2":[164.4,647.9,35.0,151.0],"bw:mr:08:nb3":[198.8,647.9,35.0,151.0],"bw:mr:08:nb4":[233.2,647.9,35.0,151.0],"bw:mr:08:nb5":[267.5,647.9,35.0,151.0],"bw:mr:08:nb6":[301.9,647.9,35.0,151.0],"bw:mr:08:nb7":[336.3,647.9,35.0,151.0],"bw:mr:08:nb8":[370.7,647.9,35.0,151.0],"bw:mr:08:nb9":[405.1,647.9,35.0,151.0],"bw:mr:08:nb10":[439.5,647.9,35.0,151.0],"bw:mr:08:nb11":[473.9,647.9,35.0,151.0],"bw:mr:08:nb12":[508.3,647.9,35.0,151.0],"bw:mr:08:nb13":[542.6,647.9,35.0,160.5],"bw:mr:08:nb14":[577.0,657.4,35.0,151.0],"bw:mr:08:nb15":[611.4,657.4,35.0,151.0],"bw:mr:08:nb16":[645.8,657.4,35.0,151.0],"bw:mr:08:nb17":[680.2,657.4,35.0,151.0],"bw:mr:08:nb18":[714.6,657.4,35.0,151.0],"bw:mr:08:nb19":[749.0,657.4,35.0,160.5],"bw:mr:08:nb20":[783.4,657.4,35.0,160.5],"bw:mr:08:nb21":[817.7,657.4,35.0,160.5],"bw:mr:08:nb22":[852.1,666.8,35.0,151.0],"bw:mr:08:nb23":[886.5,666.8,35.0,151.0],"bw:mr:08:nb24":[920.9,666.8,35.0,151.0],"bw:mr:08:nb25":[955.3,666.8,35.0,160.5],"bw:mr:08:nb26":[989.7,666.8,35.0,160.5],"bw:mr:08:nb27":[1024.1,666.8,35.0,160.5],"bw:mr:08:nb28":[1058.5,666.8,35.0,160.5],"bw:mr:08:nb29":[1092.8,676.2,35.0,160.5],"bw:mr:08:nb30":[1127.2,676.2,35.0,160.5],"bw:mr:08:nb31":[1161.6,676.2,35.0,160.5],"bw:mr:08:frz":[130.0,950.0,1066.0,0.0],"bw:mr:08:bar1":[139.2,610.2,16.0,160.5],"bw:mr:08:bar2":[173.6,647.9,16.0,85.0],"bw:mr:08:bar3":[208.0,629.0,16.0,160.5],"bw:mr:08:bar4":[242.4,638.5,16.0,198.2],"bw:mr:08:bar5":[276.7,647.9,16.0,169.9],"bw:mr:08:bar6":[311.1,581.8,16.0,122.7],"bw:mr:08:bar7":[345.5,563.0,16.0,169.9],"bw:mr:08:bar8":[379.9,572.4,16.0,169.9],"bw:mr:08:bar9":[414.3,563.0,16.0,160.5],"bw:mr:08:bar10":[448.7,629.0,16.0,151.0],"bw:mr:08:bar11":[483.1,610.2,16.0,141.6],"bw:mr:08:bar12":[517.5,629.0,16.0,160.5],"bw:mr:08:bar13":[551.8,638.5,16.0,151.0],"bw:mr:08:bar14":[586.2,657.4,16.0,141.6],"bw:mr:08:bar15":[620.6,666.8,16.0,169.9],"bw:mr:08:bar16":[655.0,647.9,16.0,160.5],"bw:mr:08:bar17":[689.4,714.0,16.0,66.1],"bw:mr:08:bar18":[723.8,657.4,16.0,141.6],"bw:mr:08:bar19":[758.2,629.0,16.0,169.9],"bw:mr:08:bar20":[792.5,647.9,16.0,179.4],"bw:mr:08:bar21":[826.9,723.4,16.0,113.3],"bw:mr:08:bar22":[861.3,751.8,16.0,47.2],"bw:mr:08:bar23":[895.7,685.7,16.0,94.4],"bw:mr:08:bar24":[930.1,666.8,16.0,169.9],"bw:mr:08:bar25":[964.5,685.7,16.0,179.4],"bw:mr:08:bar26":[998.9,695.1,16.0,132.2],"bw:mr:08:bar27":[1033.3,657.4,16.0,94.4],"bw:mr:08:bar28":[1067.6,657.4,16.0,103.8],"bw:mr:08:bar29":[1102.0,695.1,16.0,169.9],"bw:mr:08:bar30":[1136.4,666.8,16.0,207.7],"bw:mr:08:bar31":[1170.8,695.1,16.0,103.8],"bw:mr:08:hilab":[313.5,527.0,80.0,30.0],"bw:mr:08:lolab":[1104.4,880.5,80.0,30.0],"bw:mr:08:x0":[117.2,960.0,60.0,28.0],"bw:mr:08:x1":[254.7,960.0,60.0,28.0],"bw:mr:08:x2":[426.7,960.0,60.0,28.0],"bw:mr:08:x3":[598.6,960.0,60.0,28.0],"bw:mr:08:x4":[770.5,960.0,60.0,28.0],"bw:mr:08:x5":[942.5,960.0,60.0,28.0],"bw:mr:08:x6":[1148.8,960.0,60.0,28.0],"bw:mr:08:raintitle":[1268.0,414.0,580.0,40.0],"bw:mr:08:rg0":[1310.0,700.0,536.0,1.5],"bw:mr:08:ry0":[1254.0,686.0,46.0,28.0],"bw:mr:08:rg1":[1310.0,628.7,536.0,1.5],"bw:mr:08:ry1":[1254.0,614.7,46.0,28.0],"bw:mr:08:rg2":[1310.0,557.3,536.0,1.5],"bw:mr:08:ry2":[1254.0,543.3,46.0,28.0],"bw:mr:08:rg3":[1310.0,486.0,536.0,1.5],"bw:mr:08:ry3":[1254.0,472.0,46.0,28.0],"bw:mr:08:cb1":[1311.7,700.0,13.8,0.5],"bw:mr:08:cb2":[1329.0,696.0,13.8,4.0],"bw:mr:08:cb3":[1346.3,663.4,13.8,36.6],"bw:mr:08:cb4":[1363.6,663.4,13.8,36.6],"bw:mr:08:cb5":[1380.9,662.2,13.8,37.8],"bw:mr:08:cb6":[1398.2,662.2,13.8,37.8],"bw:mr:08:cb7":[1415.5,659.8,13.8,40.2],"bw:mr:08:cb8":[1432.8,659.8,13.8,40.2],"bw:mr:08:cb9":[1450.1,659.8,13.8,40.2],"bw:mr:08:cb10":[1467.3,659.8,13.8,40.2],"bw:mr:08:cb11":[1484.6,652.4,13.8,47.6],"bw:mr:08:cb12":[1501.9,625.1,13.8,74.9],"bw:mr:08:cb13":[1519.2,625.1,13.8,74.9],"bw:mr:08:cb14":[1536.5,624.6,13.8,75.4],"bw:mr:08:cb15":[1553.8,624.6,13.8,75.4],"bw:mr:08:cb16":[1571.1,617.3,13.8,82.7],"bw:mr:08:cb17":[1588.4,616.1,13.8,83.9],"bw:mr:08:cb18":[1605.7,616.1,13.8,83.9],"bw:mr:08:cb19":[1623.0,616.1,13.8,83.9],"bw:mr:08:cb20":[1640.2,587.1,13.8,112.9],"bw:mr:08:cb21":[1657.5,586.8,13.8,113.2],"bw:mr:08:cb22":[1674.8,584.0,13.8,116.0],"bw:mr:08:cb23":[1692.1,539.3,13.8,160.7],"bw:mr:08:cb24":[1709.4,535.9,13.8,164.1],"bw:mr:08:cb25":[1726.7,535.9,13.8,164.1],"bw:mr:08:cb26":[1744.0,535.7,13.8,164.3],"bw:mr:08:cb27":[1761.3,535.7,13.8,164.3],"bw:mr:08:cb28":[1778.6,535.7,13.8,164.3],"bw:mr:08:cb29":[1795.9,535.7,13.8,164.3],"bw:mr:08:cb30":[1813.1,534.5,13.8,165.5],"bw:mr:08:cb31":[1830.4,530.7,13.8,169.3],"bw:mr:08:norm":[1310.0,615.6,536.0,84.4],"bw:mr:08:cumlab":[1666.0,496.7,180.0,30.0],"bw:mr:08:normlab":[1726.0,617.6,120.0,24.0],"bw:mr:08:rx0":[1288.6,706.0,60.0,26.0],"bw:mr:08:rx1":[1444.3,706.0,60.0,26.0],"bw:mr:08:rx2":[1617.2,706.0,60.0,26.0],"bw:mr:08:rx3":[1807.4,706.0,60.0,26.0],"bw:mr:08:f0:label":[1276.0,742.0,300.0,52.0],"bw:mr:08:f0:value":[1520.0,742.0,318.0,52.0],"bw:mr:08:f1:label":[1276.0,794.0,300.0,52.0],"bw:mr:08:f1:value":[1520.0,794.0,318.0,52.0],"bw:mr:08:f2:label":[1276.0,846.0,300.0,52.0],"bw:mr:08:f2:value":[1520.0,846.0,318.0,52.0],"bw:mr:08:f3:label":[1276.0,898.0,300.0,52.0],"bw:mr:08:f3:value":[1520.0,898.0,318.0,52.0],"bw:mr:08:f4:label":[1276.0,950.0,300.0,52.0],"bw:mr:08:f4:value":[1520.0,950.0,318.0,52.0],"bw:mr:09:title":[28.0,16.0,560.0,66.0],"bw:mr:09:head":[780.0,24.0,920.0,130.0],"bw:mr:09:s0:label":[80.0,210.0,400.0,28.0],"bw:mr:09:s0:value":[80.0,238.0,400.0,90.0],"bw:mr:09:s0:sub":[80.0,330.0,400.0,36.0],"bw:mr:09:s1:label":[540.0,210.0,400.0,28.0],"bw:mr:09:s1:value":[540.0,238.0,400.0,90.0],"bw:mr:09:s1:sub":[540.0,330.0,400.0,36.0],"bw:mr:09:s2:label":[1000.0,210.0,400.0,28.0],"bw:mr:09:s2:value":[1000.0,238.0,400.0,90.0],"bw:mr:09:s2:sub":[1000.0,330.0,400.0,36.0],"bw:mr:09:s3:label":[1460.0,210.0,400.0,28.0],"bw:mr:09:s3:value":[1460.0,238.0,400.0,90.0],"bw:mr:09:s3:sub":[1460.0,330.0,400.0,36.0],"bw:mr:09:frzkey":[1060.0,418.0,150.0,32.0],"bw:mr:09:g0":[130.0,950.0,1066.0,1.5],"bw:mr:09:y0":[58.0,936.0,60.0,28.0],"bw:mr:09:g1":[130.0,871.3,1066.0,1.5],"bw:mr:09:y1":[58.0,857.3,60.0,28.0],"bw:mr:09:g2":[130.0,792.7,1066.0,1.5],"bw:mr:09:y2":[58.0,778.7,60.0,28.0],"bw:mr:09:g3":[130.0,714.0,1066.0,1.5],"bw:mr:09:y3":[58.0,700.0,60.0,28.0],"bw:mr:09:g4":[130.0,635.3,1066.0,1.5],"bw:mr:09:y4":[58.0,621.3,60.0,28.0],"bw:mr:09:g5":[130.0,556.7,1066.0,1.5],"bw:mr:09:y5":[58.0,542.7,60.0,28.0],"bw:mr:09:g6":[130.0,478.0,1066.0,1.5],"bw:mr:09:y6":[58.0,464.0,60.0,28.0],"bw:mr:09:g7":[130.0,950.0,1066.0,1.5],"bw:mr:09:y7":[58.0,936.0,60.0,28.0],"bw:mr:09:g8":[130.0,950.0,1066.0,1.5],"bw:mr:09:y8":[58.0,936.0,60.0,28.0],"bw:mr:09:nb1":[130.0,643.2,36.1,133.7],"bw:mr:09:nb2":[165.5,643.2,36.1,133.7],"bw:mr:09:nb3":[201.1,651.1,36.1,133.7],"bw:mr:09:nb4":[236.6,651.1,36.1,133.7],"bw:mr:09:nb5":[272.1,651.1,36.1,133.7],"bw:mr:09:nb6":[307.7,651.1,36.1,141.6],"bw:mr:09:nb7":[343.2,658.9,36.1,133.7],"bw:mr:09:nb8":[378.7,658.9,36.1,133.7],"bw:mr:09:nb9":[414.3,658.9,36.1,133.7],"bw:mr:09:nb10":[449.8,658.9,36.1,141.6],"bw:mr:09:nb11":[485.3,666.8,36.1,133.7],"bw:mr:09:nb12":[520.9,666.8,36.1,133.7],"bw:mr:09:nb13":[556.4,666.8,36.1,141.6],"bw:mr:09:nb14":[591.9,674.7,36.1,133.7],"bw:mr:09:nb15":[627.5,674.7,36.1,133.7],"bw:mr:09:nb16":[663.0,674.7,36.1,141.6],"bw:mr:09:nb17":[698.5,682.5,36.1,133.7],"bw:mr:09:nb18":[734.1,682.5,36.1,133.7],"bw:mr:09:nb19":[769.6,682.5,36.1,141.6],"bw:mr:09:nb20":[805.1,690.4,36.1,133.7],"bw:mr:09:nb21":[840.7,690.4,36.1,133.7],"bw:mr:09:nb22":[876.2,690.4,36.1,141.6],"bw:mr:09:nb23":[911.7,698.3,36.1,133.7],"bw:mr:09:nb24":[947.3,698.3,36.1,141.6],"bw:mr:09:nb25":[982.8,698.3,36.1,141.6],"bw:mr:09:nb26":[1018.3,706.1,36.1,133.7],"bw:mr:09:nb27":[1053.9,706.1,36.1,141.6],"bw:mr:09:nb28":[1089.4,714.0,36.1,133.7],"bw:mr:09:nb29":[1124.9,714.0,36.1,141.6],"bw:mr:09:nb30":[1160.5,714.0,36.1,141.6],"bw:mr:09:nb31":[1160.5,714.0,36.1,141.6],"bw:mr:09:frz":[130.0,950.0,1066.0,0.0],"bw:mr:09:bar1":[139.8,682.5,16.0,86.5],"bw:mr:09:bar2":[175.3,690.4,16.0,78.7],"bw:mr:09:bar3":[210.8,635.3,16.0,102.3],"bw:mr:09:bar4":[246.4,611.7,16.0,118.0],"bw:mr:09:bar5":[281.9,643.2,16.0,133.7],"bw:mr:09:bar6":[317.4,706.1,16.0,110.1],"bw:mr:09:bar7":[353.0,643.2,16.0,212.4],"bw:mr:09:bar8":[388.5,643.2,16.0,180.9],"bw:mr:09:bar9":[424.0,635.3,16.0,165.2],"bw:mr:09:bar10":[459.6,596.0,16.0,133.7],"bw:mr:09:bar11":[495.1,658.9,16.0,149.5],"bw:mr:09:bar12":[530.6,658.9,16.0,157.3],"bw:mr:09:bar13":[566.2,666.8,16.0,78.7],"bw:mr:09:bar14":[601.7,682.5,16.0,78.7],"bw:mr:09:bar15":[637.2,714.0,16.0,141.6],"bw:mr:09:bar16":[672.8,674.7,16.0,165.2],"bw:mr:09:bar17":[708.3,643.2,16.0,125.9],"bw:mr:09:bar18":[743.8,627.5,16.0,133.7],"bw:mr:09:bar19":[779.4,729.7,16.0,62.9],"bw:mr:09:bar20":[814.9,737.6,16.0,47.2],"bw:mr:09:bar21":[850.4,698.3,16.0,118.0],"bw:mr:09:bar22":[886.0,721.9,16.0,133.7],"bw:mr:09:bar23":[921.5,721.9,16.0,149.5],"bw:mr:09:bar24":[957.0,729.7,16.0,165.2],"bw:mr:09:bar25":[992.6,729.7,16.0,133.7],"bw:mr:09:bar26":[1028.1,784.8,16.0,47.2],"bw:mr:09:bar27":[1063.6,753.3,16.0,47.2],"bw:mr:09:bar28":[1099.2,784.8,16.0,31.5],"bw:mr:09:bar29":[1134.7,714.0,16.0,118.0],"bw:mr:09:bar30":[1170.2,721.9,16.0,94.4],"bw:mr:09:bar31":[1170.2,721.9,16.0,94.4],"bw:mr:09:hilab":[427.6,560.0,80.0,30.0],"bw:mr:09:lolab":[925.0,900.9,80.0,30.0],"bw:mr:09:x0":[117.8,960.0,60.0,28.0],"bw:mr:09:x1":[259.9,960.0,60.0,28.0],"bw:mr:09:x2":[437.6,960.0,60.0,28.0],"bw:mr:09:x3":[615.2,960.0,60.0,28.0],"bw:mr:09:x4":[792.9,960.0,60.0,28.0],"bw:mr:09:x5":[970.6,960.0,60.0,28.0],"bw:mr:09:x6":[1148.2,960.0,60.0,28.0],"bw:mr:09:raintitle":[1268.0,414.0,580.0,40.0],"bw:mr:09:rg0":[1310.0,700.0,536.0,1.5],"bw:mr:09:ry0":[1254.0,686.0,46.0,28.0],"bw:mr:09:rg1":[1310.0,628.7,536.0,1.5],"bw:mr:09:ry1":[1254.0,614.7,46.0,28.0],"bw:mr:09:rg2":[1310.0,557.3,536.0,1.5],"bw:mr:09:ry2":[1254.0,543.3,46.0,28.0],"bw:mr:09:rg3":[1310.0,486.0,536.0,1.5],"bw:mr:09:ry3":[1254.0,472.0,46.0,28.0],"bw:mr:09:cb1":[1311.8,698.1,14.3,1.9],"bw:mr:09:cb2":[1329.7,696.2,14.3,3.8],"bw:mr:09:cb3":[1347.5,690.3,14.3,9.7],"bw:mr:09:cb4":[1365.4,690.3,14.3,9.7],"bw:mr:09:cb5":[1383.3,689.5,14.3,10.5],"bw:mr:09:cb6":[1401.1,689.1,14.3,10.9],"bw:mr:09:cb7":[1419.0,689.1,14.3,10.9],"bw:mr:09:cb8":[1436.9,689.1,14.3,10.9],"bw:mr:09:cb9":[1454.7,689.1,14.3,10.9],"bw:mr:09:cb10":[1472.6,689.1,14.3,10.9],"bw:mr:09:cb11":[1490.5,689.1,14.3,10.9],"bw:mr:09:cb12":[1508.3,689.1,14.3,10.9],"bw:mr:09:cb13":[1526.2,586.1,14.3,113.9],"bw:mr:09:cb14":[1544.1,586.1,14.3,113.9],"bw:mr:09:cb15":[1561.9,586.1,14.3,113.9],"bw:mr:09:cb16":[1579.8,586.1,14.3,113.9],"bw:mr:09:cb17":[1597.7,585.6,14.3,114.4],"bw:mr:09:cb18":[1615.5,585.6,14.3,114.4],"bw:mr:09:cb19":[1633.4,585.6,14.3,114.4],"bw:mr:09:cb20":[1651.3,574.0,14.3,126.0],"bw:mr:09:cb21":[1669.1,574.0,14.3,126.0],"bw:mr:09:cb22":[1687.0,574.0,14.3,126.0],"bw:mr:09:cb23":[1704.9,574.0,14.3,126.0],"bw:mr:09:cb24":[1722.7,574.0,14.3,126.0],"bw:mr:09:cb25":[1740.6,564.0,14.3,136.0],"bw:mr:09:cb26":[1758.5,547.8,14.3,152.2],"bw:mr:09:cb27":[1776.3,534.5,14.3,165.5],"bw:mr:09:cb28":[1794.2,528.8,14.3,171.2],"bw:mr:09:cb29":[1812.1,528.8,14.3,171.2],"bw:mr:09:cb30":[1829.9,528.8,14.3,171.2],"bw:mr:09:cb31":[1829.9,528.8,14.3,171.2],"bw:mr:09:norm":[1310.0,604.2,536.0,95.8],"bw:mr:09:cumlab":[1666.0,494.8,180.0,30.0],"bw:mr:09:normlab":[1726.0,606.2,120.0,24.0],"bw:mr:09:rx0":[1288.9,706.0,60.0,26.0],"bw:mr:09:rx1":[1449.7,706.0,60.0,26.0],"bw:mr:09:rx2":[1628.4,706.0,60.0,26.0],"bw:mr:09:rx3":[1807.1,706.0,60.0,26.0],"bw:mr:09:f0:label":[1276.0,742.0,300.0,52.0],"bw:mr:09:f0:value":[1520.0,742.0,318.0,52.0],"bw:mr:09:f1:label":[1276.0,794.0,300.0,52.0],"bw:mr:09:f1:value":[1520.0,794.0,318.0,52.0],"bw:mr:09:f2:label":[1276.0,846.0,300.0,52.0],"bw:mr:09:f2:value":[1520.0,846.0,318.0,52.0],"bw:mr:09:f3:label":[1276.0,898.0,300.0,52.0],"bw:mr:09:f3:value":[1520.0,898.0,318.0,52.0],"bw:mr:09:f4:label":[1276.0,950.0,300.0,52.0],"bw:mr:09:f4:value":[1520.0,950.0,318.0,52.0],"bw:mr:10:title":[28.0,16.0,560.0,66.0],"bw:mr:10:head":[780.0,24.0,920.0,130.0],"bw:mr:10:s0:label":[80.0,210.0,400.0,28.0],"bw:mr:10:s0:value":[80.0,238.0,400.0,90.0],"bw:mr:10:s0:sub":[80.0,330.0,400.0,36.0],"bw:mr:10:s1:label":[540.0,210.0,400.0,28.0],"bw:mr:10:s1:value":[540.0,238.0,400.0,90.0],"bw:mr:10:s1:sub":[540.0,330.0,400.0,36.0],"bw:mr:10:s2:label":[1000.0,210.0,400.0,28.0],"bw:mr:10:s2:value":[1000.0,238.0,400.0,90.0],"bw:mr:10:s2:sub":[1000.0,330.0,400.0,36.0],"bw:mr:10:s3:label":[1460.0,210.0,400.0,28.0],"bw:mr:10:s3:value":[1460.0,238.0,400.0,90.0],"bw:mr:10:s3:sub":[1460.0,330.0,400.0,36.0],"bw:mr:10:frzkey":[1060.0,418.0,150.0,32.0],"bw:mr:10:g0":[130.0,950.0,1066.0,1.5],"bw:mr:10:y0":[58.0,936.0,60.0,28.0],"bw:mr:10:g1":[130.0,871.3,1066.0,1.5],"bw:mr:10:y1":[58.0,857.3,60.0,28.0],"bw:mr:10:g2":[130.0,792.7,1066.0,1.5],"bw:mr:10:y2":[58.0,778.7,60.0,28.0],"bw:mr:10:g3":[130.0,714.0,1066.0,1.5],"bw:mr:10:y3":[58.0,700.0,60.0,28.0],"bw:mr:10:g4":[130.0,635.3,1066.0,1.5],"bw:mr:10:y4":[58.0,621.3,60.0,28.0],"bw:mr:10:g5":[130.0,556.7,1066.0,1.5],"bw:mr:10:y5":[58.0,542.7,60.0,28.0],"bw:mr:10:g6":[130.0,478.0,1066.0,1.5],"bw:mr:10:y6":[58.0,464.0,60.0,28.0],"bw:mr:10:g7":[130.0,950.0,1066.0,1.5],"bw:mr:10:y7":[58.0,936.0,60.0,28.0],"bw:mr:10:g8":[130.0,950.0,1066.0,1.5],"bw:mr:10:y8":[58.0,936.0,60.0,28.0],"bw:mr:10:nb1":[130.0,643.2,35.0,133.7],"bw:mr:10:nb2":[164.4,643.2,35.0,141.6],"bw:mr:10:nb3":[198.8,643.2,35.0,141.6],"bw:mr:10:nb4":[233.2,651.1,35.0,141.6],"bw:mr:10:nb5":[267.5,651.1,35.0,141.6],"bw:mr:10:nb6":[301.9,658.9,35.0,133.7],"bw:mr:10:nb7":[336.3,658.9,35.0,141.6],"bw:mr:10:nb8":[370.7,658.9,35.0,141.6],"bw:mr:10:nb9":[405.1,666.8,35.0,141.6],"bw:mr:10:nb10":[439.5,666.8,35.0,141.6],"bw:mr:10:nb11":[473.9,666.8,35.0,149.5],"bw:mr:10:nb12":[508.3,674.7,35.0,141.6],"bw:mr:10:nb13":[542.6,674.7,35.0,141.6],"bw:mr:10:nb14":[577.0,682.5,35.0,141.6],"bw:mr:10:nb15":[611.4,682.5,35.0,141.6],"bw:mr:10:nb16":[645.8,682.5,35.0,149.5],"bw:mr:10:nb17":[680.2,690.4,35.0,141.6],"bw:mr:10:nb18":[714.6,690.4,35.0,141.6],"bw:mr:10:nb19":[749.0,690.4,35.0,149.5],"bw:mr:10:nb20":[783.4,698.3,35.0,141.6],"bw:mr:10:nb21":[817.7,698.3,35.0,149.5],"bw:mr:10:nb22":[852.1,698.3,35.0,149.5],"bw:mr:10:nb23":[886.5,706.1,35.0,141.6],"bw:mr:10:nb24":[920.9,706.1,35.0,149.5],"bw:mr:10:nb25":[955.3,706.1,35.0,149.5],"bw:mr:10:nb26":[989.7,714.0,35.0,141.6],"bw:mr:10:nb27":[1024.1,714.0,35.0,149.5],"bw:mr:10:nb28":[1058.5,714.0,35.0,149.5],"bw:mr:10:nb29":[1092.8,721.9,35.0,141.6],"bw:mr:10:nb30":[1127.2,721.9,35.0,149.5],"bw:mr:10:nb31":[1161.6,729.7,35.0,141.6],"bw:mr:10:frz":[130.0,934.3,1066.0,0.0],"bw:mr:10:bar1":[139.2,643.2,16.0,125.9],"bw:mr:10:bar2":[173.6,690.4,16.0,102.3],"bw:mr:10:bar3":[208.0,627.5,16.0,180.9],"bw:mr:10:bar4":[242.4,572.4,16.0,220.3],"bw:mr:10:bar5":[276.7,533.1,16.0,204.5],"bw:mr:10:bar6":[311.1,556.7,16.0,188.8],"bw:mr:10:bar7":[345.5,556.7,16.0,86.5],"bw:mr:10:bar8":[379.9,603.9,16.0,188.8],"bw:mr:10:bar9":[414.3,706.1,16.0,149.5],"bw:mr:10:bar10":[448.7,690.4,16.0,188.8],"bw:mr:10:bar11":[483.1,627.5,16.0,110.1],"bw:mr:10:bar12":[517.5,706.1,16.0,31.5],"bw:mr:10:bar13":[551.8,714.0,16.0,39.3],"bw:mr:10:bar14":[586.2,690.4,16.0,78.7],"bw:mr:10:bar15":[620.6,658.9,16.0,118.0],"bw:mr:10:bar16":[655.0,706.1,16.0,110.1],"bw:mr:10:bar17":[689.4,658.9,16.0,180.9],"bw:mr:10:bar18":[723.8,682.5,16.0,173.1],"bw:mr:10:bar19":[758.2,627.5,16.0,188.8],"bw:mr:10:bar20":[792.5,643.2,16.0,94.4],"bw:mr:10:bar21":[826.9,658.9,16.0,110.1],"bw:mr:10:bar22":[861.3,666.8,16.0,62.9],"bw:mr:10:bar23":[895.7,698.3,16.0,78.7],"bw:mr:10:bar24":[930.1,698.3,16.0,173.1],"bw:mr:10:bar25":[964.5,698.3,16.0,188.8],"bw:mr:10:bar26":[998.9,706.1,16.0,173.1],"bw:mr:10:bar27":[1033.3,729.7,16.0,149.5],"bw:mr:10:bar28":[1067.6,721.9,16.0,141.6],"bw:mr:10:bar29":[1102.0,737.6,16.0,78.7],"bw:mr:10:bar30":[1136.4,682.5,16.0,94.4],"bw:mr:10:bar31":[1170.8,690.4,16.0,78.7],"bw:mr:10:hilab":[244.7,497.1,80.0,30.0],"bw:mr:10:lolab":[932.5,893.1,80.0,30.0],"bw:mr:10:x0":[117.2,960.0,60.0,28.0],"bw:mr:10:x1":[254.7,960.0,60.0,28.0],"bw:mr:10:x2":[426.7,960.0,60.0,28.0],"bw:mr:10:x3":[598.6,960.0,60.0,28.0],"bw:mr:10:x4":[770.5,960.0,60.0,28.0],"bw:mr:10:x5":[942.5,960.0,60.0,28.0],"bw:mr:10:x6":[1148.8,960.0,60.0,28.0],"bw:mr:10:raintitle":[1268.0,414.0,580.0,40.0],"bw:mr:10:rg0":[1310.0,700.0,536.0,1.5],"bw:mr:10:ry0":[1254.0,686.0,46.0,28.0],"bw:mr:10:rg1":[1310.0,628.7,536.0,1.5],"bw:mr:10:ry1":[1254.0,614.7,46.0,28.0],"bw:mr:10:rg2":[1310.0,557.3,536.0,1.5],"bw:mr:10:ry2":[1254.0,543.3,46.0,28.0],"bw:mr:10:rg3":[1310.0,486.0,536.0,1.5],"bw:mr:10:ry3":[1254.0,472.0,46.0,28.0],"bw:mr:10:cb1":[1311.7,700.0,13.8,0.5],"bw:mr:10:cb2":[1329.0,700.0,13.8,0.5],"bw:mr:10:cb3":[1346.3,700.0,13.8,0.5],"bw:mr:10:cb4":[1363.6,700.0,13.8,0.5],"bw:mr:10:cb5":[1380.9,700.0,13.8,0.5],"bw:mr:10:cb6":[1398.2,700.0,13.8,0.5],"bw:mr:10:cb7":[1415.5,696.4,13.8,3.6],"bw:mr:10:cb8":[1432.8,690.7,13.8,9.3],"bw:mr:10:cb9":[1450.1,690.7,13.8,9.3],"bw:mr:10:cb10":[1467.3,690.7,13.8,9.3],"bw:mr:10:cb11":[1484.6,690.7,13.8,9.3],"bw:mr:10:cb12":[1501.9,642.9,13.8,57.1],"bw:mr:10:cb13":[1519.2,631.9,13.8,68.1],"bw:mr:10:cb14":[1536.5,631.5,13.8,68.5],"bw:mr:10:cb15":[1553.8,631.5,13.8,68.5],"bw:mr:10:cb16":[1571.1,631.5,13.8,68.5],"bw:mr:10:cb17":[1588.4,631.5,13.8,68.5],"bw:mr:10:cb18":[1605.7,631.5,13.8,68.5],"bw:mr:10:cb19":[1623.0,623.0,13.8,77.0],"bw:mr:10:cb20":[1640.2,621.9,13.8,78.1],"bw:mr:10:cb21":[1657.5,606.9,13.8,93.1],"bw:mr:10:cb22":[1674.8,606.9,13.8,93.1],"bw:mr:10:cb23":[1692.1,606.9,13.8,93.1],"bw:mr:10:cb24":[1709.4,606.9,13.8,93.1],"bw:mr:10:cb25":[1726.7,606.9,13.8,93.1],"bw:mr:10:cb26":[1744.0,606.9,13.8,93.1],"bw:mr:10:cb27":[1761.3,606.9,13.8,93.1],"bw:mr:10:cb28":[1778.6,606.9,13.8,93.1],"bw:mr:10:cb29":[1795.9,606.6,13.8,93.4],"bw:mr:10:cb30":[1813.1,528.1,13.8,171.9],"bw:mr:10:cb31":[1830.4,528.1,13.8,171.9],"bw:mr:10:norm":[1310.0,565.2,536.0,134.8],"bw:mr:10:cumlab":[1666.0,494.1,180.0,30.0],"bw:mr:10:normlab":[1726.0,567.2,120.0,24.0],"bw:mr:10:rx0":[1288.6,706.0,60.0,26.0],"bw:mr:10:rx1":[1444.3,706.0,60.0,26.0],"bw:mr:10:rx2":[1617.2,706.0,60.0,26.0],"bw:mr:10:rx3":[1807.4,706.0,60.0,26.0],"bw:mr:10:f0:label":[1276.0,742.0,300.0,52.0],"bw:mr:10:f0:value":[1520.0,742.0,318.0,52.0],"bw:mr:10:f1:label":[1276.0,794.0,300.0,52.0],"bw:mr:10:f1:value":[1520.0,794.0,318.0,52.0],"bw:mr:10:f2:label":[1276.0,846.0,300.0,52.0],"bw:mr:10:f2:value":[1520.0,846.0,318.0,52.0],"bw:mr:10:f3:label":[1276.0,898.0,300.0,52.0],"bw:mr:10:f3:value":[1520.0,898.0,318.0,52.0],"bw:mr:10:f4:label":[1276.0,950.0,300.0,52.0],"bw:mr:10:f4:value":[1520.0,950.0,318.0,52.0],"bw:mr:11:title":[28.0,16.0,560.0,66.0],"bw:mr:11:head":[780.0,24.0,920.0,130.0],"bw:mr:11:s0:label":[80.0,210.0,400.0,28.0],"bw:mr:11:s0:value":[80.0,238.0,400.0,90.0],"bw:mr:11:s0:sub":[80.0,330.0,400.0,36.0],"bw:mr:11:s1:label":[540.0,210.0,400.0,28.0],"bw:mr:11:s1:value":[540.0,238.0,400.0,90.0],"bw:mr:11:s1:sub":[540.0,330.0,400.0,36.0],"bw:mr:11:s2:label":[1000.0,210.0,400.0,28.0],"bw:mr:11:s2:value":[1000.0,238.0,400.0,90.0],"bw:mr:11:s2:sub":[1000.0,330.0,400.0,36.0],"bw:mr:11:s3:label":[1460.0,210.0,400.0,28.0],"bw:mr:11:s3:value":[1460.0,238.0,400.0,90.0],"bw:mr:11:s3:sub":[1460.0,330.0,400.0,36.0],"bw:mr:11:frzkey":[1060.0,418.0,150.0,32.0],"bw:mr:11:g0":[130.0,950.0,1066.0,1.5],"bw:mr:11:y0":[58.0,936.0,60.0,28.0],"bw:mr:11:g1":[130.0,871.3,1066.0,1.5],"bw:mr:11:y1":[58.0,857.3,60.0,28.0],"bw:mr:11:g2":[130.0,792.7,1066.0,1.5],"bw:mr:11:y2":[58.0,778.7,60.0,28.0],"bw:mr:11:g3":[130.0,714.0,1066.0,1.5],"bw:mr:11:y3":[58.0,700.0,60.0,28.0],"bw:mr:11:g4":[130.0,635.3,1066.0,1.5],"bw:mr:11:y4":[58.0,621.3,60.0,28.0],"bw:mr:11:g5":[130.0,556.7,1066.0,1.5],"bw:mr:11:y5":[58.0,542.7,60.0,28.0],"bw:mr:11:g6":[130.0,478.0,1066.0,1.5],"bw:mr:11:y6":[58.0,464.0,60.0,28.0],"bw:mr:11:g7":[130.0,950.0,1066.0,1.5],"bw:mr:11:y7":[58.0,936.0,60.0,28.0],"bw:mr:11:g8":[130.0,950.0,1066.0,1.5],"bw:mr:11:y8":[58.0,936.0,60.0,28.0],"bw:mr:11:nb1":[130.0,651.1,36.1,141.6],"bw:mr:11:nb2":[165.5,651.1,36.1,149.5],"bw:mr:11:nb3":[201.1,651.1,36.1,149.5],"bw:mr:11:nb4":[236.6,658.9,36.1,141.6],"bw:mr:11:nb5":[272.1,658.9,36.1,149.5],"bw:mr:11:nb6":[307.7,666.8,36.1,141.6],"bw:mr:11:nb7":[343.2,666.8,36.1,141.6],"bw:mr:11:nb8":[378.7,666.8,36.1,141.6],"bw:mr:11:nb9":[414.3,666.8,36.1,149.5],"bw:mr:11:nb10":[449.8,674.7,36.1,141.6],"bw:mr:11:nb11":[485.3,674.7,36.1,141.6],"bw:mr:11:nb12":[520.9,674.7,36.1,141.6],"bw:mr:11:nb13":[556.4,682.5,36.1,141.6],"bw:mr:11:nb14":[591.9,682.5,36.1,141.6],"bw:mr:11:nb15":[627.5,682.5,36.1,141.6],"bw:mr:11:nb16":[663.0,690.4,36.1,133.7],"bw:mr:11:nb17":[698.5,690.4,36.1,141.6],"bw:mr:11:nb18":[734.1,690.4,36.1,141.6],"bw:mr:11:nb19":[769.6,698.3,36.1,133.7],"bw:mr:11:nb20":[805.1,698.3,36.1,133.7],"bw:mr:11:nb21":[840.7,698.3,36.1,141.6],"bw:mr:11:nb22":[876.2,706.1,36.1,133.7],"bw:mr:11:nb23":[911.7,706.1,36.1,133.7],"bw:mr:11:nb24":[947.3,706.1,36.1,133.7],"bw:mr:11:nb25":[982.8,714.0,36.1,125.9],"bw:mr:11:nb26":[1018.3,714.0,36.1,125.9],"bw:mr:11:nb27":[1053.9,714.0,36.1,133.7],"bw:mr:11:nb28":[1089.4,721.9,36.1,125.9],"bw:mr:11:nb29":[1124.9,721.9,36.1,125.9],"bw:mr:11:nb30":[1160.5,721.9,36.1,125.9],"bw:mr:11:nb31":[1160.5,721.9,36.1,125.9],"bw:mr:11:frz":[130.0,855.6,1066.0,0.0],"bw:mr:11:bar1":[139.8,643.2,16.0,157.3],"bw:mr:11:bar2":[175.3,643.2,16.0,196.7],"bw:mr:11:bar3":[210.8,619.6,16.0,173.1],"bw:mr:11:bar4":[246.4,627.5,16.0,188.8],"bw:mr:11:bar5":[281.9,611.7,16.0,220.3],"bw:mr:11:bar6":[317.4,643.2,16.0,188.8],"bw:mr:11:bar7":[353.0,627.5,16.0,236.0],"bw:mr:11:bar8":[388.5,580.3,16.0,173.1],"bw:mr:11:bar9":[424.0,611.7,16.0,165.2],"bw:mr:11:bar10":[459.6,651.1,16.0,149.5],"bw:mr:11:bar11":[495.1,769.1,16.0,62.9],"bw:mr:11:bar12":[530.6,706.1,16.0,78.7],"bw:mr:11:bar13":[566.2,698.3,16.0,70.8],"bw:mr:11:bar14":[601.7,714.0,16.0,94.4],"bw:mr:11:bar15":[637.2,690.4,16.0,204.5],"bw:mr:11:bar16":[672.8,651.1,16.0,125.9],"bw:mr:11:bar17":[708.3,737.6,16.0,62.9],"bw:mr:11:bar18":[743.8,714.0,16.0,149.5],"bw:mr:11:bar19":[779.4,714.0,16.0,157.3],"bw:mr:11:bar20":[814.9,721.9,16.0,157.3],"bw:mr:11:bar21":[850.4,698.3,16.0,180.9],"bw:mr:11:bar22":[886.0,690.4,16.0,157.3],"bw:mr:11:bar23":[921.5,714.0,16.0,188.8],"bw:mr:11:bar24":[957.0,682.5,16.0,173.1],"bw:mr:11:bar25":[992.6,658.9,16.0,212.4],"bw:mr:11:bar26":[1028.1,643.2,16.0,78.7],"bw:mr:11:bar27":[1063.6,682.5,16.0,110.1],"bw:mr:11:bar28":[1099.2,745.5,16.0,70.8],"bw:mr:11:bar29":[1134.7,753.3,16.0,110.1],"bw:mr:11:bar30":[1170.2,721.9,16.0,133.7],"bw:mr:11:bar31":[1170.2,721.9,16.0,133.7],"bw:mr:11:hilab":[356.5,544.3,80.0,30.0],"bw:mr:11:lolab":[889.5,908.8,80.0,30.0],"bw:mr:11:x0":[117.8,960.0,60.0,28.0],"bw:mr:11:x1":[259.9,960.0,60.0,28.0],"bw:mr:11:x2":[437.6,960.0,60.0,28.0],"bw:mr:11:x3":[615.2,960.0,60.0,28.0],"bw:mr:11:x4":[792.9,960.0,60.0,28.0],"bw:mr:11:x5":[970.6,960.0,60.0,28.0],"bw:mr:11:x6":[1148.2,960.0,60.0,28.0],"bw:mr:11:raintitle":[1268.0,414.0,580.0,40.0],"bw:mr:11:rg0":[1310.0,700.0,536.0,1.5],"bw:mr:11:ry0":[1254.0,686.0,46.0,28.0],"bw:mr:11:rg1":[1310.0,628.7,536.0,1.5],"bw:mr:11:ry1":[1254.0,614.7,46.0,28.0],"bw:mr:11:rg2":[1310.0,557.3,536.0,1.5],"bw:mr:11:ry2":[1254.0,543.3,46.0,28.0],"bw:mr:11:rg3":[1310.0,486.0,536.0,1.5],"bw:mr:11:ry3":[1254.0,472.0,46.0,28.0],"bw:mr:11:cb1":[1311.8,700.0,14.3,0.5],"bw:mr:11:cb2":[1329.7,700.0,14.3,0.5],"bw:mr:11:cb3":[1347.5,697.6,14.3,2.4],"bw:mr:11:cb4":[1365.4,697.6,14.3,2.4],"bw:mr:11:cb5":[1383.3,697.6,14.3,2.4],"bw:mr:11:cb6":[1401.1,697.6,14.3,2.4],"bw:mr:11:cb7":[1419.0,694.3,14.3,5.7],"bw:mr:11:cb8":[1436.9,692.4,14.3,7.6],"bw:mr:11:cb9":[1454.7,687.6,14.3,12.4],"bw:mr:11:cb10":[1472.6,681.9,14.3,18.1],"bw:mr:11:cb11":[1490.5,681.9,14.3,18.1],"bw:mr:11:cb12":[1508.3,681.9,14.3,18.1],"bw:mr:11:cb13":[1526.2,681.9,14.3,18.1],"bw:mr:11:cb14":[1544.1,681.5,14.3,18.5],"bw:mr:11:cb15":[1561.9,659.6,14.3,40.4],"bw:mr:11:cb16":[1579.8,658.6,14.3,41.4],"bw:mr:11:cb17":[1597.7,658.6,14.3,41.4],"bw:mr:11:cb18":[1615.5,658.6,14.3,41.4],"bw:mr:11:cb19":[1633.4,658.6,14.3,41.4],"bw:mr:11:cb20":[1651.3,658.6,14.3,41.4],"bw:mr:11:cb21":[1669.1,656.2,14.3,43.8],"bw:mr:11:cb22":[1687.0,650.5,14.3,49.5],"bw:mr:11:cb23":[1704.9,650.5,14.3,49.5],"bw:mr:11:cb24":[1722.7,650.5,14.3,49.5],"bw:mr:11:cb25":[1740.6,622.0,14.3,78.0],"bw:mr:11:cb26":[1758.5,621.1,14.3,78.9],"bw:mr:11:cb27":[1776.3,621.1,14.3,78.9],"bw:mr:11:cb28":[1794.2,621.1,14.3,78.9],"bw:mr:11:cb29":[1812.1,621.1,14.3,78.9],"bw:mr:11:cb30":[1829.9,601.1,14.3,98.9],"bw:mr:11:cb31":[1829.9,601.1,14.3,98.9],"bw:mr:11:norm":[1310.0,551.6,536.0,148.4],"bw:mr:11:cumlab":[1666.0,567.1,180.0,30.0],"bw:mr:11:normlab":[1726.0,553.6,120.0,24.0],"bw:mr:11:rx0":[1288.9,706.0,60.0,26.0],"bw:mr:11:rx1":[1449.7,706.0,60.0,26.0],"bw:mr:11:rx2":[1628.4,706.0,60.0,26.0],"bw:mr:11:rx3":[1807.1,706.0,60.0,26.0],"bw:mr:11:f0:label":[1276.0,742.0,300.0,52.0],"bw:mr:11:f0:value":[1520.0,742.0,318.0,52.0],"bw:mr:11:f1:label":[1276.0,794.0,300.0,52.0],"bw:mr:11:f1:value":[1520.0,794.0,318.0,52.0],"bw:mr:11:f2:label":[1276.0,846.0,300.0,52.0],"bw:mr:11:f2:value":[1520.0,846.0,318.0,52.0],"bw:mr:11:f3:label":[1276.0,898.0,300.0,52.0],"bw:mr:11:f3:value":[1520.0,898.0,318.0,52.0],"bw:mr:11:f4:label":[1276.0,950.0,300.0,52.0],"bw:mr:11:f4:value":[1520.0,950.0,318.0,52.0],"bw:mr:12:title":[28.0,16.0,560.0,66.0],"bw:mr:12:head":[780.0,24.0,920.0,130.0],"bw:mr:12:s0:label":[80.0,210.0,400.0,28.0],"bw:mr:12:s0:value":[80.0,238.0,400.0,90.0],"bw:mr:12:s0:sub":[80.0,330.0,400.0,36.0],"bw:mr:12:s1:label":[540.0,210.0,400.0,28.0],"bw:mr:12:s1:value":[540.0,238.0,400.0,90.0],"bw:mr:12:s1:sub":[540.0,330.0,400.0,36.0],"bw:mr:12:s2:label":[1000.0,210.0,400.0,28.0],"bw:mr:12:s2:value":[1000.0,238.0,400.0,90.0],"bw:mr:12:s2:sub":[1000.0,330.0,400.0,36.0],"bw:mr:12:s3:label":[1460.0,210.0,400.0,28.0],"bw:mr:12:s3:value":[1460.0,238.0,400.0,90.0],"bw:mr:12:s3:sub":[1460.0,330.0,400.0,36.0],"bw:mr:12:frzkey":[1060.0,418.0,150.0,32.0],"bw:mr:12:g0":[130.0,950.0,1066.0,1.5],"bw:mr:12:y0":[58.0,936.0,60.0,28.0],"bw:mr:12:g1":[130.0,871.3,1066.0,1.5],"bw:mr:12:y1":[58.0,857.3,60.0,28.0],"bw:mr:12:g2":[130.0,792.7,1066.0,1.5],"bw:mr:12:y2":[58.0,778.7,60.0,28.0],"bw:mr:12:g3":[130.0,714.0,1066.0,1.5],"bw:mr:12:y3":[58.0,700.0,60.0,28.0],"bw:mr:12:g4":[130.0,635.3,1066.0,1.5],"bw:mr:12:y4":[58.0,621.3,60.0,28.0],"bw:mr:12:g5":[130.0,556.7,1066.0,1.5],"bw:mr:12:y5":[58.0,542.7,60.0,28.0],"bw:mr:12:g6":[130.0,478.0,1066.0,1.5],"bw:mr:12:y6":[58.0,464.0,60.0,28.0],"bw:mr:12:g7":[130.0,950.0,1066.0,1.5],"bw:mr:12:y7":[58.0,936.0,60.0,28.0],"bw:mr:12:g8":[130.0,950.0,1066.0,1.5],"bw:mr:12:y8":[58.0,936.0,60.0,28.0],"bw:mr:12:nb1":[130.0,651.1,35.0,125.9],"bw:mr:12:nb2":[164.4,651.1,35.0,125.9],"bw:mr:12:nb3":[198.8,651.1,35.0,125.9],"bw:mr:12:nb4":[233.2,658.9,35.0,118.0],"bw:mr:12:nb5":[267.5,658.9,35.0,118.0],"bw:mr:12:nb6":[301.9,658.9,35.0,125.9],"bw:mr:12:nb7":[336.3,666.8,35.0,118.0],"bw:mr:12:nb8":[370.7,666.8,35.0,118.0],"bw:mr:12:nb9":[405.1,666.8,35.0,118.0],"bw:mr:12:nb10":[439.5,674.7,35.0,118.0],"bw:mr:12:nb11":[473.9,674.7,35.0,118.0],"bw:mr:12:nb12":[508.3,674.7,35.0,118.0],"bw:mr:12:nb13":[542.6,682.5,35.0,110.1],"bw:mr:12:nb14":[577.0,682.5,35.0,118.0],"bw:mr:12:nb15":[611.4,682.5,35.0,118.0],"bw:mr:12:nb16":[645.8,682.5,35.0,118.0],"bw:mr:12:nb17":[680.2,690.4,35.0,110.1],"bw:mr:12:nb18":[714.6,690.4,35.0,118.0],"bw:mr:12:nb19":[749.0,690.4,35.0,118.0],"bw:mr:12:nb20":[783.4,698.3,35.0,110.1],"bw:mr:12:nb21":[817.7,698.3,35.0,110.1],"bw:mr:12:nb22":[852.1,698.3,35.0,110.1],"bw:mr:12:nb23":[886.5,698.3,35.0,118.0],"bw:mr:12:nb24":[920.9,706.1,35.0,110.1],"bw:mr:12:nb25":[955.3,706.1,35.0,110.1],"bw:mr:12:nb26":[989.7,706.1,35.0,118.0],"bw:mr:12:nb27":[1024.1,706.1,35.0,118.0],"bw:mr:12:nb28":[1058.5,714.0,35.0,110.1],"bw:mr:12:nb29":[1092.8,714.0,35.0,110.1],"bw:mr:12:nb30":[1127.2,714.0,35.0,110.1],"bw:mr:12:nb31":[1161.6,714.0,35.0,118.0],"bw:mr:12:frz":[130.0,776.9,1066.0,0.0],"bw:mr:12:bar1":[139.2,674.7,16.0,141.6],"bw:mr:12:bar2":[173.6,714.0,16.0,102.3],"bw:mr:12:bar3":[208.0,682.5,16.0,141.6],"bw:mr:12:bar4":[242.4,682.5,16.0,165.2],"bw:mr:12:bar5":[276.7,784.8,16.0,133.7],"bw:mr:12:bar6":[311.1,682.5,16.0,133.7],"bw:mr:12:bar7":[345.5,682.5,16.0,173.1],"bw:mr:12:bar8":[379.9,721.9,16.0,149.5],"bw:mr:12:bar9":[414.3,714.0,16.0,204.5],"bw:mr:12:bar10":[448.7,635.3,16.0,110.1],"bw:mr:12:bar11":[483.1,690.4,16.0,102.3],"bw:mr:12:bar12":[517.5,737.6,16.0,86.5],"bw:mr:12:bar13":[551.8,706.1,16.0,110.1],"bw:mr:12:bar14":[586.2,753.3,16.0,118.0],"bw:mr:12:bar15":[620.6,792.7,16.0,86.5],"bw:mr:12:bar16":[655.0,761.2,16.0,47.2],"bw:mr:12:bar17":[689.4,682.5,16.0,125.9],"bw:mr:12:bar18":[723.8,635.3,16.0,220.3],"bw:mr:12:bar19":[758.2,572.4,16.0,180.9],"bw:mr:12:bar20":[792.5,698.3,16.0,70.8],"bw:mr:12:bar21":[826.9,643.2,16.0,133.7],"bw:mr:12:bar22":[861.3,714.0,16.0,94.4],"bw:mr:12:bar23":[895.7,706.1,16.0,31.5],"bw:mr:12:bar24":[930.1,658.9,16.0,149.5],"bw:mr:12:bar25":[964.5,658.9,16.0,165.2],"bw:mr:12:bar26":[998.9,800.5,16.0,70.8],"bw:mr:12:bar27":[1033.3,800.5,16.0,86.5],"bw:mr:12:bar28":[1067.6,729.7,16.0,180.9],"bw:mr:12:bar29":[1102.0,658.9,16.0,110.1],"bw:mr:12:bar30":[1136.4,761.2,16.0,31.5],"bw:mr:12:bar31":[1170.8,761.2,16.0,39.3],"bw:mr:12:hilab":[726.2,536.4,80.0,30.0],"bw:mr:12:lolab":[244.7,924.5,80.0,30.0],"bw:mr:12:x0":[117.2,960.0,60.0,28.0],"bw:mr:12:x1":[254.7,960.0,60.0,28.0],"bw:mr:12:x2":[426.7,960.0,60.0,28.0],"bw:mr:12:x3":[598.6,960.0,60.0,28.0],"bw:mr:12:x4":[770.5,960.0,60.0,28.0],"bw:mr:12:x5":[942.5,960.0,60.0,28.0],"bw:mr:12:x6":[1148.8,960.0,60.0,28.0],"bw:mr:12:raintitle":[1268.0,414.0,580.0,40.0],"bw:mr:12:rg0":[1310.0,700.0,536.0,1.5],"bw:mr:12:ry0":[1254.0,686.0,46.0,28.0],"bw:mr:12:rg1":[1310.0,628.7,536.0,1.5],"bw:mr:12:ry1":[1254.0,614.7,46.0,28.0],"bw:mr:12:rg2":[1310.0,557.3,536.0,1.5],"bw:mr:12:ry2":[1254.0,543.3,46.0,28.0],"bw:mr:12:rg3":[1310.0,486.0,536.0,1.5],"bw:mr:12:ry3":[1254.0,472.0,46.0,28.0],"bw:mr:12:cb1":[1311.7,700.0,13.8,0.5],"bw:mr:12:cb2":[1329.0,700.0,13.8,0.5],"bw:mr:12:cb3":[1346.3,700.0,13.8,0.5],"bw:mr:12:cb4":[1363.6,700.0,13.8,0.5],"bw:mr:12:cb5":[1380.9,700.0,13.8,0.5],"bw:mr:12:cb6":[1398.2,700.0,13.8,0.5],"bw:mr:12:cb7":[1415.5,700.0,13.8,0.5],"bw:mr:12:cb8":[1432.8,700.0,13.8,0.5],"bw:mr:12:cb9":[1450.1,700.0,13.8,0.5],"bw:mr:12:cb10":[1467.3,700.0,13.8,0.5],"bw:mr:12:cb11":[1484.6,700.0,13.8,0.5],"bw:mr:12:cb12":[1501.9,700.0,13.8,0.5],"bw:mr:12:cb13":[1519.2,676.2,13.8,23.8],"bw:mr:12:cb14":[1536.5,644.1,13.8,55.9],"bw:mr:12:cb15":[1553.8,644.1,13.8,55.9],"bw:mr:12:cb16":[1571.1,644.1,13.8,55.9],"bw:mr:12:cb17":[1588.4,644.1,13.8,55.9],"bw:mr:12:cb18":[1605.7,644.1,13.8,55.9],"bw:mr:12:cb19":[1623.0,644.1,13.8,55.9],"bw:mr:12:cb20":[1640.2,644.1,13.8,55.9],"bw:mr:12:cb21":[1657.5,644.1,13.8,55.9],"bw:mr:12:cb22":[1674.8,644.1,13.8,55.9],"bw:mr:12:cb23":[1692.1,641.7,13.8,58.3],"bw:mr:12:cb24":[1709.4,641.7,13.8,58.3],"bw:mr:12:cb25":[1726.7,641.7,13.8,58.3],"bw:mr:12:cb26":[1744.0,558.5,13.8,141.5],"bw:mr:12:cb27":[1761.3,558.5,13.8,141.5],"bw:mr:12:cb28":[1778.6,558.5,13.8,141.5],"bw:mr:12:cb29":[1795.9,558.5,13.8,141.5],"bw:mr:12:cb30":[1813.1,558.5,13.8,141.5],"bw:mr:12:cb31":[1830.4,531.2,13.8,168.8],"bw:mr:12:norm":[1310.0,634.6,536.0,65.4],"bw:mr:12:cumlab":[1666.0,497.2,180.0,30.0],"bw:mr:12:normlab":[1726.0,636.6,120.0,24.0],"bw:mr:12:rx0":[1288.6,706.0,60.0,26.0],"bw:mr:12:rx1":[1444.3,706.0,60.0,26.0],"bw:mr:12:rx2":[1617.2,706.0,60.0,26.0],"bw:mr:12:rx3":[1807.4,706.0,60.0,26.0],"bw:mr:12:f0:label":[1276.0,742.0,300.0,52.0],"bw:mr:12:f0:value":[1520.0,742.0,318.0,52.0],"bw:mr:12:f1:label":[1276.0,794.0,300.0,52.0],"bw:mr:12:f1:value":[1520.0,794.0,318.0,52.0],"bw:mr:12:f2:label":[1276.0,846.0,300.0,52.0],"bw:mr:12:f2:value":[1520.0,846.0,318.0,52.0],"bw:mr:12:f3:label":[1276.0,898.0,300.0,52.0],"bw:mr:12:f3:value":[1520.0,898.0,318.0,52.0],"bw:mr:12:f4:label":[1276.0,950.0,300.0,52.0],"bw:mr:12:f4:value":[1520.0,950.0,318.0,52.0],"bw:yr:title":[28.0,16.0,560.0,66.0],"bw:yr:head":[640.0,24.0,1060.0,130.0],"bw:yr:s0:label":[80.0,226.0,400.0,28.0],"bw:yr:s0:value":[80.0,252.0,400.0,84.0],"bw:yr:s0:sub":[80.0,338.0,400.0,34.0],"bw:yr:s1:label":[540.0,226.0,400.0,28.0],"bw:yr:s1:value":[540.0,252.0,400.0,84.0],"bw:yr:s1:sub":[540.0,338.0,400.0,34.0],"bw:yr:s2:label":[1000.0,226.0,400.0,28.0],"bw:yr:s2:value":[1000.0,252.0,400.0,84.0],"bw:yr:s2:sub":[1000.0,338.0,400.0,34.0],"bw:yr:s3:label":[1460.0,226.0,400.0,28.0],"bw:yr:s3:value":[1460.0,252.0,400.0,84.0],"bw:yr:s3:sub":[1460.0,338.0,400.0,34.0],"bw:yr:t1":[120.0,650.3,36.0,9.7],"bw:yr:tv1":[92.0,620.3,92.0,28.0],"bw:yr:p1":[120.0,949.1,36.0,16.9],"bw:yr:pn1":[112.0,915.6,52.0,3.0],"bw:yr:pv1":[92.0,887.6,92.0,26.0],"bw:yr:t2":[212.0,640.7,36.0,19.3],"bw:yr:tv2":[184.0,610.7,92.0,28.0],"bw:yr:p2":[212.0,906.7,36.0,59.3],"bw:yr:pn2":[204.0,913.4,52.0,3.0],"bw:yr:pv2":[184.0,878.7,92.0,26.0],"bw:yr:t3":[304.0,590.0,36.0,70.0],"bw:yr:tv3":[276.0,560.0,92.0,28.0],"bw:yr:p3":[304.0,879.5,36.0,86.5],"bw:yr:pn3":[296.0,898.2,52.0,3.0],"bw:yr:pv3":[276.0,851.5,92.0,26.0],"bw:yr:t4":[396.0,610.5,36.0,49.5],"bw:yr:tv4":[368.0,580.5,92.0,28.0],"bw:yr:p4":[396.0,909.7,36.0,56.3],"bw:yr:pn4":[388.0,888.4,52.0,3.0],"bw:yr:pv4":[368.0,860.4,92.0,26.0],"bw:yr:t5":[488.0,623.8,36.0,36.2],"bw:yr:tv5":[460.0,593.8,92.0,28.0],"bw:yr:p5":[488.0,817.8,36.0,148.2],"bw:yr:pn5":[480.0,900.4,52.0,3.0],"bw:yr:pv5":[460.0,789.8,92.0,26.0],"bw:yr:t6":[580.0,611.7,36.0,48.3],"bw:yr:tv6":[552.0,581.7,92.0,28.0],"bw:yr:p6":[580.0,933.2,36.0,32.8],"bw:yr:pn6":[572.0,901.7,52.0,3.0],"bw:yr:pv6":[552.0,873.7,92.0,26.0],"bw:yr:t7":[672.0,599.7,36.0,60.3],"bw:yr:tv7":[644.0,569.7,92.0,28.0],"bw:yr:p7":[672.0,909.1,36.0,56.9],"bw:yr:pn7":[664.0,903.8,52.0,3.0],"bw:yr:pv7":[644.0,875.8,92.0,26.0],"bw:yr:t8":[764.0,660.0,36.0,3.0],"bw:yr:tv8":[736.0,663.2,92.0,28.0],"bw:yr:p8":[764.0,949.5,36.0,16.5],"bw:yr:pn8":[756.0,900.2,52.0,3.0],"bw:yr:pv8":[736.0,872.2,92.0,26.0],"bw:yr:t9":[856.0,634.7,36.0,25.3],"bw:yr:tv9":[828.0,604.7,92.0,28.0],"bw:yr:p9":[856.0,900.4,36.0,65.6],"bw:yr:pn9":[848.0,891.3,52.0,3.0],"bw:yr:pv9":[828.0,863.3,92.0,26.0],"bw:yr:t10":[948.0,620.2,36.0,39.8],"bw:yr:tv10":[920.0,590.2,92.0,28.0],"bw:yr:p10":[948.0,876.7,36.0,89.3],"bw:yr:pn10":[940.0,896.0,52.0,3.0],"bw:yr:pv10":[920.0,848.7,92.0,26.0],"bw:yr:t11":[1040.0,655.2,36.0,4.8],"bw:yr:tv11":[1012.0,625.2,92.0,28.0],"bw:yr:p11":[1040.0,927.5,36.0,38.5],"bw:yr:pn11":[1032.0,908.2,52.0,3.0],"bw:yr:pv11":[1012.0,880.2,92.0,26.0],"bw:yr:t12":[1132.0,660.0,36.0,35.0],"bw:yr:tv12":[1104.0,697.0,92.0,28.0],"bw:yr:p12":[1132.0,908.0,36.0,58.0],"bw:yr:pn12":[1124.0,900.6,52.0,3.0],"bw:yr:pv12":[1104.0,872.6,92.0,26.0],"bw:yr:f0:label":[1276.0,466.0,300.0,67.0],"bw:yr:f0:value":[1500.0,466.0,338.0,67.0],"bw:yr:f1:label":[1276.0,533.0,300.0,67.0],"bw:yr:f1:value":[1500.0,533.0,338.0,67.0],"bw:yr:f2:label":[1276.0,600.0,300.0,67.0],"bw:yr:f2:value":[1500.0,600.0,338.0,67.0],"bw:yr:f3:label":[1276.0,667.0,300.0,67.0],"bw:yr:f3:value":[1500.0,667.0,338.0,67.0],"bw:yr:f4:label":[1276.0,734.0,300.0,67.0],"bw:yr:f4:value":[1500.0,734.0,338.0,67.0],"bw:yr:f5:label":[1276.0,801.0,300.0,67.0],"bw:yr:f5:value":[1500.0,801.0,338.0,67.0],"bw:yr:f6:label":[1276.0,868.0,300.0,67.0],"bw:yr:f6:value":[1500.0,868.0,338.0,67.0],"bw:yr:f7:label":[1276.0,935.0,300.0,67.0],"bw:yr:f7:value":[1500.0,935.0,338.0,67.0],"bw:sa:winter:range":[28.0,124.0,400.0,32.0],"bw:sa:winter:title":[650.0,30.0,1050.0,110.0],"bw:sa:winter:r0:label":[76.0,292.0,256.0,110.0],"bw:sa:winter:r0:date":[76.0,408.0,256.0,40.0],"bw:sa:winter:r0:high":[350.0,252.0,172.0,244.0],"bw:sa:winter:r0:low":[522.0,252.0,172.0,244.0],"bw:sa:winter:r0:rise":[694.0,252.0,172.0,244.0],"bw:sa:winter:r0:set":[866.0,252.0,172.0,244.0],"bw:sa:winter:r0:daylight":[1038.0,252.0,172.0,244.0],"bw:sa:winter:r1:label":[76.0,548.0,256.0,110.0],"bw:sa:winter:r1:date":[76.0,664.0,256.0,40.0],"bw:sa:winter:r1:high":[350.0,508.0,172.0,244.0],"bw:sa:winter:r1:low":[522.0,508.0,172.0,244.0],"bw:sa:winter:r1:rise":[694.0,508.0,172.0,244.0],"bw:sa:winter:r1:set":[866.0,508.0,172.0,244.0],"bw:sa:winter:r1:daylight":[1038.0,508.0,172.0,244.0],"bw:sa:winter:r2:label":[76.0,804.0,256.0,110.0],"bw:sa:winter:r2:date":[76.0,920.0,256.0,40.0],"bw:sa:winter:r2:high":[350.0,764.0,172.0,244.0],"bw:sa:winter:r2:low":[522.0,764.0,172.0,244.0],"bw:sa:winter:r2:rise":[694.0,764.0,172.0,244.0],"bw:sa:winter:r2:set":[866.0,764.0,172.0,244.0],"bw:sa:winter:r2:daylight":[1038.0,764.0,172.0,244.0],"bw:sa:winter:t0:label":[1276.0,622.0,260.0,28.0],"bw:sa:winter:t0:value":[1276.0,652.0,260.0,80.0],"bw:sa:winter:t0:note":[1276.0,734.0,260.0,50.0],"bw:sa:winter:t1:label":[1583.0,622.0,260.0,28.0],"bw:sa:winter:t1:value":[1583.0,652.0,260.0,80.0],"bw:sa:winter:t1:note":[1583.0,734.0,260.0,50.0],"bw:sa:winter:t2:label":[1276.0,822.0,260.0,28.0],"bw:sa:winter:t2:value":[1276.0,852.0,260.0,80.0],"bw:sa:winter:t2:note":[1276.0,934.0,260.0,50.0],"bw:sa:winter:t3:label":[1583.0,822.0,260.0,28.0],"bw:sa:winter:t3:value":[1583.0,852.0,260.0,80.0],"bw:sa:winter:t3:note":[1583.0,934.0,260.0,50.0],"bw:sa:spring:range":[28.0,124.0,400.0,32.0],"bw:sa:spring:title":[650.0,30.0,1050.0,110.0],"bw:sa:spring:r0:label":[76.0,292.0,256.0,110.0],"bw:sa:spring:r0:date":[76.0,408.0,256.0,40.0],"bw:sa:spring:r0:high":[350.0,252.0,172.0,244.0],"bw:sa:spring:r0:low":[522.0,252.0,172.0,244.0],"bw:sa:spring:r0:rise":[694.0,252.0,172.0,244.0],"bw:sa:spring:r0:set":[866.0,252.0,172.0,244.0],"bw:sa:spring:r0:daylight":[1038.0,252.0,172.0,244.0],"bw:sa:spring:r1:label":[76.0,548.0,256.0,110.0],"bw:sa:spring:r1:date":[76.0,664.0,256.0,40.0],"bw:sa:spring:r1:high":[350.0,508.0,172.0,244.0],"bw:sa:spring:r1:low":[522.0,508.0,172.0,244.0],"bw:sa:spring:r1:rise":[694.0,508.0,172.0,244.0],"bw:sa:spring:r1:set":[866.0,508.0,172.0,244.0],"bw:sa:spring:r1:daylight":[1038.0,508.0,172.0,244.0],"bw:sa:spring:r2:label":[76.0,804.0,256.0,110.0],"bw:sa:spring:r2:date":[76.0,920.0,256.0,40.0],"bw:sa:spring:r2:high":[350.0,764.0,172.0,244.0],"bw:sa:spring:r2:low":[522.0,764.0,172.0,244.0],"bw:sa:spring:r2:rise":[694.0,764.0,172.0,244.0],"bw:sa:spring:r2:set":[866.0,764.0,172.0,244.0],"bw:sa:spring:r2:daylight":[1038.0,764.0,172.0,244.0],"bw:sa:spring:t0:label":[1276.0,622.0,260.0,28.0],"bw:sa:spring:t0:value":[1276.0,652.0,260.0,80.0],"bw:sa:spring:t0:note":[1276.0,734.0,260.0,50.0],"bw:sa:spring:t1:label":[1583.0,622.0,260.0,28.0],"bw:sa:spring:t1:value":[1583.0,652.0,260.0,80.0],"bw:sa:spring:t1:note":[1583.0,734.0,260.0,50.0],"bw:sa:spring:t2:label":[1276.0,822.0,260.0,28.0],"bw:sa:spring:t2:value":[1276.0,852.0,260.0,80.0],"bw:sa:spring:t2:note":[1276.0,934.0,260.0,50.0],"bw:sa:spring:t3:label":[1583.0,822.0,260.0,28.0],"bw:sa:spring:t3:value":[1583.0,852.0,260.0,80.0],"bw:sa:spring:t3:note":[1583.0,934.0,260.0,50.0],"bw:sa:summer:range":[28.0,124.0,400.0,32.0],"bw:sa:summer:title":[650.0,30.0,1050.0,110.0],"bw:sa:summer:r0:label":[76.0,292.0,256.0,110.0],"bw:sa:summer:r0:date":[76.0,408.0,256.0,40.0],"bw:sa:summer:r0:high":[350.0,252.0,172.0,244.0],"bw:sa:summer:r0:low":[522.0,252.0,172.0,244.0],"bw:sa:summer:r0:rise":[694.0,252.0,172.0,244.0],"bw:sa:summer:r0:set":[866.0,252.0,172.0,244.0],"bw:sa:summer:r0:daylight":[1038.0,252.0,172.0,244.0],"bw:sa:summer:r1:label":[76.0,548.0,256.0,110.0],"bw:sa:summer:r1:date":[76.0,664.0,256.0,40.0],"bw:sa:summer:r1:high":[350.0,508.0,172.0,244.0],"bw:sa:summer:r1:low":[522.0,508.0,172.0,244.0],"bw:sa:summer:r1:rise":[694.0,508.0,172.0,244.0],"bw:sa:summer:r1:set":[866.0,508.0,172.0,244.0],"bw:sa:summer:r1:daylight":[1038.0,508.0,172.0,244.0],"bw:sa:summer:r2:label":[76.0,804.0,256.0,110.0],"bw:sa:summer:r2:date":[76.0,920.0,256.0,40.0],"bw:sa:summer:r2:high":[350.0,764.0,172.0,244.0],"bw:sa:summer:r2:low":[522.0,764.0,172.0,244.0],"bw:sa:summer:r2:rise":[694.0,764.0,172.0,244.0],"bw:sa:summer:r2:set":[866.0,764.0,172.0,244.0],"bw:sa:summer:r2:daylight":[1038.0,764.0,172.0,244.0],"bw:sa:summer:t0:label":[1276.0,622.0,260.0,28.0],"bw:sa:summer:t0:value":[1276.0,652.0,260.0,80.0],"bw:sa:summer:t0:note":[1276.0,734.0,260.0,50.0],"bw:sa:summer:t1:label":[1583.0,622.0,260.0,28.0],"bw:sa:summer:t1:value":[1583.0,652.0,260.0,80.0],"bw:sa:summer:t1:note":[1583.0,734.0,260.0,50.0],"bw:sa:summer:t2:label":[1276.0,822.0,260.0,28.0],"bw:sa:summer:t2:value":[1276.0,852.0,260.0,80.0],"bw:sa:summer:t2:note":[1276.0,934.0,260.0,50.0],"bw:sa:summer:t3:label":[1583.0,822.0,260.0,28.0],"bw:sa:summer:t3:value":[1583.0,852.0,260.0,80.0],"bw:sa:summer:t3:note":[1583.0,934.0,260.0,50.0],"bw:sa:fall:range":[28.0,124.0,400.0,32.0],"bw:sa:fall:title":[650.0,30.0,1050.0,110.0],"bw:sa:fall:r0:label":[76.0,292.0,256.0,110.0],"bw:sa:fall:r0:date":[76.0,408.0,256.0,40.0],"bw:sa:fall:r0:high":[350.0,252.0,172.0,244.0],"bw:sa:fall:r0:low":[522.0,252.0,172.0,244.0],"bw:sa:fall:r0:rise":[694.0,252.0,172.0,244.0],"bw:sa:fall:r0:set":[866.0,252.0,172.0,244.0],"bw:sa:fall:r0:daylight":[1038.0,252.0,172.0,244.0],"bw:sa:fall:r1:label":[76.0,548.0,256.0,110.0],"bw:sa:fall:r1:date":[76.0,664.0,256.0,40.0],"bw:sa:fall:r1:high":[350.0,508.0,172.0,244.0],"bw:sa:fall:r1:low":[522.0,508.0,172.0,244.0],"bw:sa:fall:r1:rise":[694.0,508.0,172.0,244.0],"bw:sa:fall:r1:set":[866.0,508.0,172.0,244.0],"bw:sa:fall:r1:daylight":[1038.0,508.0,172.0,244.0],"bw:sa:fall:r2:label":[76.0,804.0,256.0,110.0],"bw:sa:fall:r2:date":[76.0,920.0,256.0,40.0],"bw:sa:fall:r2:high":[350.0,764.0,172.0,244.0],"bw:sa:fall:r2:low":[522.0,764.0,172.0,244.0],"bw:sa:fall:r2:rise":[694.0,764.0,172.0,244.0],"bw:sa:fall:r2:set":[866.0,764.0,172.0,244.0],"bw:sa:fall:r2:daylight":[1038.0,764.0,172.0,244.0],"bw:sa:fall:t0:label":[1276.0,622.0,260.0,28.0],"bw:sa:fall:t0:value":[1276.0,652.0,260.0,80.0],"bw:sa:fall:t0:note":[1276.0,734.0,260.0,50.0],"bw:sa:fall:t1:label":[1583.0,622.0,260.0,28.0],"bw:sa:fall:t1:value":[1583.0,652.0,260.0,80.0],"bw:sa:fall:t1:note":[1583.0,734.0,260.0,50.0],"bw:sa:fall:t2:label":[1276.0,822.0,260.0,28.0],"bw:sa:fall:t2:value":[1276.0,852.0,260.0,80.0],"bw:sa:fall:t2:note":[1276.0,934.0,260.0,50.0],"bw:sa:fall:t3:label":[1583.0,822.0,260.0,28.0],"bw:sa:fall:t3:value":[1583.0,852.0,260.0,80.0],"bw:sa:fall:t3:note":[1583.0,934.0,260.0,50.0],"bw:srcpill:0":[40.0,106.0,176.0,31.0],"bw:srcpill:1":[240.0,106.0,176.0,31.0],"bw:srcpill:2":[440.0,106.0,176.0,31.0],"bw:srcpill:3":[640.0,106.0,176.0,31.0],"bw:src:Clear":[78.0,200.0,76.0,76.0],"bw:src:Cloudy":[230.0,200.0,76.0,76.0],"bw:src:Flurries":[382.0,200.0,76.0,76.0],"bw:src:Flurries_Day":[534.0,200.0,76.0,76.0],"bw:src:Flurries_Night":[686.0,200.0,76.0,76.0],"bw:src:Fog":[838.0,200.0,76.0,76.0],"bw:src:Freezing_Rain":[990.0,200.0,76.0,76.0],"bw:src:Heavy_Rain":[1142.0,200.0,76.0,76.0],"bw:src:Heavy_Snow":[1294.0,200.0,76.0,76.0],"bw:src:Mostly_Clear":[1446.0,200.0,76.0,76.0],"bw:src:Mostly_Cloudy":[1598.0,200.0,76.0,76.0],"bw:src:Mostly_Cloudy_Night":[1750.0,200.0,76.0,76.0],"bw:src:Mostly_Sunny":[78.0,350.0,76.0,76.0],"bw:src:Partly_Cloudy":[230.0,350.0,76.0,76.0],"bw:src:Partly_Cloudy_Night":[382.0,350.0,76.0,76.0],"bw:src:Rain":[534.0,350.0,76.0,76.0],"bw:src:Rain_Day":[686.0,350.0,76.0,76.0],"bw:src:Rain_Night":[838.0,350.0,76.0,76.0],"bw:src:Showers":[990.0,350.0,76.0,76.0],"bw:src:Showers_Day":[1142.0,350.0,76.0,76.0],"bw:src:Showers_Night":[1294.0,350.0,76.0,76.0],"bw:src:Smoke":[1446.0,350.0,76.0,76.0],"bw:src:Snow":[1598.0,350.0,76.0,76.0],"bw:src:Snow_Day":[1750.0,350.0,76.0,76.0],"bw:src:Snow_Night":[78.0,500.0,76.0,76.0],"bw:src:Sunny":[230.0,500.0,76.0,76.0],"bw:src:TStorms":[382.0,500.0,76.0,76.0],"bw:src:TStorms_Day":[534.0,500.0,76.0,76.0],"bw:src:TStorms_Night":[686.0,500.0,76.0,76.0],"bw:src:TStorms_and_Rain":[838.0,500.0,76.0,76.0],"bw:src:TStorms_and_Rain_Day":[990.0,500.0,76.0,76.0],"bw:src:TStorms_and_Rain_Night":[1142.0,500.0,76.0,76.0],"bw:src:Tropical_System":[1294.0,500.0,76.0,76.0],"bw:src:Windy":[1446.0,500.0,76.0,76.0],"bw:src:Wintry_Mix":[1598.0,500.0,76.0,76.0],"bw:src:Wintry_Mix_Day":[1750.0,500.0,76.0,76.0],"bw:src:Wintry_Mix_Night":[78.0,650.0,76.0,76.0],"bw:src:Sleet":[230.0,650.0,76.0,76.0],"bw:src:Sleet_Day":[382.0,650.0,76.0,76.0],"bw:src:Sleet_Night":[534.0,650.0,76.0,76.0],"bw:src:Blizzard":[686.0,650.0,76.0,76.0],"bw:src:snowtile_0_0":[40.0,806.0,111.0,78.0],"bw:src:snowtile_0_1":[162.0,806.0,111.0,78.0],"bw:src:snowtile_0_2":[284.0,806.0,111.0,78.0],"bw:src:snowtile_0_3":[406.0,806.0,111.0,78.0],"bw:src:snowtile_0_4":[528.0,806.0,111.0,78.0],"bw:src:snowtile_0_5":[650.0,806.0,111.0,78.0],"bw:src:snowtile_0_6":[772.0,806.0,111.0,78.0],"bw:src:snowtile_0_7":[894.0,806.0,111.0,78.0],"bw:src:snowtile_0_8":[1016.0,806.0,111.0,78.0],"bw:src:snowtile_1_1":[1138.0,806.0,111.0,78.0],"bw:src:snowtile_1_2":[1260.0,806.0,111.0,78.0],"bw:src:snowtile_1_3":[1382.0,806.0,111.0,78.0],"bw:src:snowtile_1_4":[1504.0,806.0,111.0,78.0],"bw:src:snowtile_1_5":[1626.0,806.0,111.0,78.0],"bw:src:snowtile_1_6":[1748.0,806.0,111.0,78.0],"bw:src:snowtile_1_7":[40.0,892.0,111.0,78.0],"bw:src:snowtile_1_8":[162.0,892.0,111.0,78.0],"bw:src:snowtile_2_2":[284.0,892.0,111.0,78.0],"bw:src:snowtile_2_3":[406.0,892.0,111.0,78.0],"bw:src:snowtile_2_4":[528.0,892.0,111.0,78.0],"bw:src:snowtile_2_5":[650.0,892.0,111.0,78.0],"bw:src:snowtile_2_6":[772.0,892.0,111.0,78.0],"bw:src:snowtile_2_7":[894.0,892.0,111.0,78.0],"bw:src:snowtile_2_8":[1016.0,892.0,111.0,78.0],"bw:src:snowtile_3_3":[1138.0,892.0,111.0,78.0],"bw:src:snowtile_3_4":[1260.0,892.0,111.0,78.0],"bw:src:snowtile_3_5":[1382.0,892.0,111.0,78.0],"bw:src:snowtile_3_6":[1504.0,892.0,111.0,78.0],"bw:src:snowtile_3_7":[1626.0,892.0,111.0,78.0],"bw:src:snowtile_3_8":[1748.0,892.0,111.0,78.0],"bw:src:snowtile_4_4":[40.0,978.0,111.0,78.0],"bw:src:snowtile_4_5":[162.0,978.0,111.0,78.0],"bw:src:snowtile_4_6":[284.0,978.0,111.0,78.0],"bw:src:snowtile_4_7":[406.0,978.0,111.0,78.0],"bw:src:snowtile_4_8":[528.0,978.0,111.0,78.0],"bw:src:snowtile_5_5":[650.0,978.0,111.0,78.0],"bw:src:snowtile_5_6":[772.0,978.0,111.0,78.0],"bw:src:snowtile_5_7":[894.0,978.0,111.0,78.0],"bw:src:snowtile_5_8":[1016.0,978.0,111.0,78.0],"bw:src:snowtile_6_6":[1138.0,978.0,111.0,78.0],"bw:src:snowtile_6_7":[1260.0,978.0,111.0,78.0],"bw:src:snowtile_6_8":[1382.0,978.0,111.0,78.0],"bw:src:snowtile_7_7":[1504.0,978.0,111.0,78.0],"bw:src:snowtile_7_8":[1626.0,978.0,111.0,78.0],"bw:src:snowtile_8_8":[1748.0,978.0,111.0,78.0]}};

var BW_LV = [
  { label: 'ON TIME', fill: '#2E9E5B', text: '#FFFFFF', card: 'No weather delays expected' },
  { label: 'MINOR DELAYS', fill: '#F2B632', text: '#0E2142', card: 'A few weather slowdowns possible' },
  { label: 'DELAYS LIKELY', fill: '#EF7A24', text: '#FFFFFF', card: 'Weather delays expected' },
  { label: 'MAJOR DELAYS', fill: '#D63A3A', text: '#FFFFFF', card: 'Major delays & cancellations possible' }
];
var BW_TZ = 'America/New_York';

// ---------------------------------------------------------------- menu + panel
function onOpen() {
  SlidesApp.getUi().createMenu('Branford Weather')
    .addItem('Update a graphic...', 'bwOpenChooser')
    .addSeparator()
    .addItem('Travel Conditions', 'bwOpenTravel')
    .addItem('Christmas Forecast', 'bwOpenXmas')
    .addItem('New Year\u2019s Midnight Forecast', 'bwOpenNY')
    .addItem('Impact Graphic', 'bwOpenImpact')
    .addItem('Snow Type', 'bwOpenSnow')
    .addItem('Heat Risk', 'bwOpenHeat')
    .addItem('Cold Risk', 'bwOpenCold')
    .addItem('Seasonal Averages', 'bwOpenSeasonal')
    .addItem('Graduation Forecast', 'bwOpenGrad')
    .addItem('First Day of School', 'bwOpenFirstDay')
    .addItem('Air Quality Forecast', 'bwOpenAir')
    .addItem('Month in Review', 'bwOpenMonth')
    .addItem('Year in Review', 'bwOpenYear')
    .addItem('Winter Storm Analysis', 'bwOpenStorm')
    .addItem('Super Bowl Forecast', 'bwsbOpen')
    .addSeparator()
    .addItem('Set icon pack folder (moon phases, new icons)…', 'bwIconFolderMenu')
    .addToUi();
}
function bwShowSidebar() {
  bwOpenChooser();
}

// ---------------------------------------------------------------- find the tagged shapes
function bwIndex_() {
  var pres = SlidesApp.getActivePresentation(), slides = pres.getSlides(), idx = {};
  slides.forEach(function (sl) {
    sl.getPageElements().forEach(function (el) {
      var d = '';
      try { d = el.getDescription() || ''; } catch (e) { }
      if (d.indexOf('bw:') === 0) idx[d] = el;
    });
  });
  // alt text lost during import? find shapes by their position instead (and re-tag them)
  var need = Object.keys(BW.layout).filter(function (k) { return !idx[k]; });
  if (need.length) {
    var sc = pres.getPageWidth() / 1920, tol = 4 * sc + 1;
    need.forEach(function (k) {
      var b = BW.layout[k], sl = bwKindSlide_(slides, k); if (!sl) return;
      var els = sl.getPageElements(), cands = [];
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (Math.abs(el.getLeft() - b[0] * sc) < tol && Math.abs(el.getTop() - b[1] * sc) < tol && Math.abs(el.getWidth() - b[2] * sc) < tol + 2) cands.push(el);
      }
      if (!cands.length) return;
      var score = function (el) { var s = Math.abs(el.getLeft() - b[0] * sc) + Math.abs(el.getTop() - b[1] * sc) + Math.abs(el.getWidth() - b[2] * sc); try { if (b[3] !== undefined) s += Math.abs(el.getHeight() - b[3] * sc); } catch (e) { } return s; };
      cands.sort(function (p, q) { return score(p) - score(q); });   // closest match first
      // several pieces can sit in the same spot (a chip and its label): pick an image for icons, else the one with text
      var wantImg = /icon|bw:src|:fill$/.test(k), wantBox = /box|:bar$|:seg\d|:scale\d$|stripe|:dot:|ribbon\d|dim\d|frame\d/.test(k), pick = null;
      cands.forEach(function (el) {
        var isImg = false; try { isImg = el.getPageElementType() === SlidesApp.PageElementType.IMAGE; } catch (e) { }
        var hasTxt = !isImg && !!bwText_(el).trim();
        if (wantImg ? isImg : wantBox ? (!isImg && !hasTxt) : hasTxt) pick = pick || el;
      });
      pick = pick || cands[cands.length - 1];
      idx[k] = pick; try { pick.setDescription(k); } catch (e) { }
    });
  }
  return idx;
}
var BW_KS = {};
function bwKindSlide_(slides, k) {   // which slide a tag belongs on, found by the slide's title text
  var KS = [['bw:src', 'PARTS'], ['bw:xm:', 'CHRISTMAS FORECAST'], ['bw:ny:', 'MIDNIGHT FORECAST'], ['bw:imp:winter', 'Winter Weather Impact'], ['bw:imp:storm', 'Storm Threat'],
    ['bw:imp:tropical', 'Tropical Storm Impact'], ['bw:imp:hurricane', 'Hurricane Impact'], ['bw:heat:', 'Heat Risk'], ['bw:cold:', 'Cold Risk'], ['bw:st:', 'Snow Type'],
    ['bw:sa:winter', 'Seasonal Averages · Winter'], ['bw:sa:spring', 'Seasonal Averages · Spring'], ['bw:sa:summer', 'Seasonal Averages · Summer'], ['bw:sa:fall', 'Seasonal Averages · Fall'],
    ['bw:gr:', 'GRADUATION FORECAST'], ['bw:fd:', 'FIRST DAY OF SCHOOL'], ['bw:aq:', 'AIR QUALITY FORECAST'],
    ['bw:mr:01:', 'Month in Review · January'], ['bw:mr:02:', 'Month in Review · February'], ['bw:mr:03:', 'Month in Review · March'], ['bw:mr:04:', 'Month in Review · April'],
    ['bw:mr:05:', 'Month in Review · May'], ['bw:mr:06:', 'Month in Review · June'], ['bw:mr:07:', 'Month in Review · July'], ['bw:mr:08:', 'Month in Review · August'],
    ['bw:mr:09:', 'Month in Review · September'], ['bw:mr:10:', 'Month in Review · October'], ['bw:mr:11:', 'Month in Review · November'], ['bw:mr:12:', 'Month in Review · December'],
    ['bw:yr:', 'Year in Review · Branford Region'], ['bw:wsa:', 'Winter Storm Analysis']];
  var want = 'TRAVEL CONDITIONS'; KS.forEach(function (x) { if (k.indexOf(x[0]) === 0) want = x[1]; });
  if (BW_KS[want] !== undefined) return BW_KS[want];
  BW_KS[want] = null;
  for (var i = 0; i < slides.length && !BW_KS[want]; i++) {
    var txt = ''; slides[i].getShapes().forEach(function (sh) { try { txt += sh.getText().asString() + ' '; } catch (e) { } });
    if (txt.indexOf(want) >= 0) BW_KS[want] = slides[i];
  }
  return BW_KS[want];
}
function bwText_(el) { try { return el.asShape().getText().asString().replace(/\n$/, ''); } catch (e) { return ''; } }
function bwLevelOf_(t) {
  t = String(t || '').toUpperCase().trim();
  for (var i = 0; i < BW_LV.length; i++) if (BW_LV[i].label === t) return i;
  return 0;
}

// ---------------------------------------------------------------- state for the panel
function bwGetState() {
  var idx = bwIndex_(), days = [], now = new Date();
  for (var d = 0; d < 7; d++) {
    var dt = new Date(now.getTime() + d * 86400000);
    days.push({ iso: Utilities.formatDate(dt, BW_TZ, 'yyyy-MM-dd'), label: Utilities.formatDate(dt, BW_TZ, 'EEE M/d') + (d === 0 ? ' (today)' : d === 1 ? ' (tomorrow)' : '') });
  }
  var cities = BW.cities.map(function (c) {
    var ic = idx['bw:icon:' + c.n], icon = '';
    try { icon = ic ? (ic.getTitle() || '') : ''; } catch (e) { }
    return { name: c.n, status: bwLevelOf_(idx['bw:pill:' + c.n] ? bwText_(idx['bw:pill:' + c.n]) : ''), reason: idx['bw:reason:' + c.n] ? bwText_(idx['bw:reason:' + c.n]) : '', icon: icon, found: !!idx['bw:pill:' + c.n] };
  });
  var local = BW.local.map(function (a) { return { code: a.code, name: a.name, status: bwLevelOf_(idx['bw:pill:' + a.code] ? bwText_(idx['bw:pill:' + a.code]) : '') }; });
  return { days: days, cities: cities, local: local, icons: BW.icons, levels: BW_LV.map(function (l) { return l.label; }),
    subtitle: idx['bw:subtitle'] ? bwText_(idx['bw:subtitle']) : '', missing: cities.filter(function (c) { return !c.found; }).length };
}

// ---------------------------------------------------------------- NWS autofill
function bwFetchAll_(urls) {
  var reqs = urls.map(function (u) { return { url: u, muteHttpExceptions: true, headers: { Accept: 'application/geo+json' } }; });
  var out = new Array(urls.length), res = UrlFetchApp.fetchAll(reqs), retry = [];
  res.forEach(function (r, i) { try { if (r.getResponseCode() === 200) { out[i] = JSON.parse(r.getContentText()); return; } } catch (e) { } retry.push(i); });
  if (retry.length) {   // the NWS servers fail now and then: try those once more
    Utilities.sleep(1500);
    var r2 = UrlFetchApp.fetchAll(retry.map(function (i) { return reqs[i]; }));
    r2.forEach(function (r, j) { try { if (r.getResponseCode() === 200) out[retry[j]] = JSON.parse(r.getContentText()); } catch (e) { } });
  }
  return out;
}
function bwForecastUrls_(pts) {
  var props = PropertiesService.getScriptProperties(), urls = [], missing = [];
  pts.forEach(function (p, i) { var k = 'fc:' + p.lat + ',' + p.lon, v = props.getProperty(k); urls[i] = v; if (!v) missing.push(i); });
  if (missing.length) {
    var got = bwFetchAll_(missing.map(function (i) { return 'https://api.weather.gov/points/' + pts[i].lat + ',' + pts[i].lon; }));
    got.forEach(function (g, j) {
      var i = missing[j];
      if (g && g.properties && g.properties.forecast) { urls[i] = g.properties.forecast; props.setProperty('fc:' + pts[i].lat + ',' + pts[i].lon, urls[i]); }
    });
  }
  return urls;
}
function bwAutofill(dateIso) {
  var pts = BW.cities.map(function (c) { return { n: c.n, lat: c.lat, lon: c.lon }; })
    .concat(BW.local.map(function (a) { return { n: a.code, lat: a.lat, lon: a.lon }; }));
  var fu = bwForecastUrls_(pts);
  var fcs = bwFetchAll_(fu.map(function (u) { return u || 'https://api.weather.gov/'; }));
  var als = bwFetchAll_(pts.map(function (p) { return 'https://api.weather.gov/alerts/active?point=' + p.lat + ',' + p.lon; }));
  var out = {}, errors = [];
  pts.forEach(function (p, i) {
    var r = bwRateCity_(fcs[i], als[i], dateIso);
    if (!r) { errors.push(p.n); return; }
    out[p.n] = r;
  });
  return { results: out, errors: errors };
}
var BW_NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, half: 0.5 };
function bwAmount_(d, what) {   // "New snow accumulation of 3 to 5 inches possible" -> 5
  var re = new RegExp(what + '[^.]*?(?:accumulation|accumulations)[^.]*?(less than (?:one|a half|half an?)|around (?:one|an?)|\\d+(?:\\.\\d+)?|one|two|three|four|five|six|seven|eight|nine|ten)(?: to (\\d+(?:\\.\\d+)?|\\w+))? inch', 'i');
  var m = re.exec(d); if (!m) return 0;
  var w = m[2] || m[1]; if (/less than/i.test(w)) return 0.5; if (/around/i.test(w)) return 1;
  var v = parseFloat(w); if (isNaN(v)) v = BW_NUM[String(w).toLowerCase()] || 0;
  return v;
}
function bwSky_(s) {
  if (/mostly sunny|mostly clear/.test(s)) return ['Mostly_Sunny', /clear/.test(s) ? 'Mostly clear' : 'Mostly sunny'];
  if (/partly/.test(s)) return ['Partly_Cloudy', 'Partly cloudy'];
  if (/mostly cloudy/.test(s)) return ['Mostly_Cloudy', 'Mostly cloudy'];
  if (/cloudy|overcast/.test(s)) return ['Cloudy', 'Cloudy'];
  if (/sunny/.test(s)) return ['Sunny', 'Sunny'];
  if (/clear/.test(s)) return ['Sunny', 'Clear'];
  return ['Partly_Cloudy', 'Partly cloudy'];
}
// one forecast period -> [level, icon, reason]
function bwRatePeriod_(per) {
  var short = String(per.shortForecast || ''), d = String(per.detailedForecast || '');
  var pop = (per.probabilityOfPrecipitation && per.probabilityOfPrecipitation.value) || 0;
  var ws = String(per.windSpeed || '').match(/\d+/g), wind = ws ? Math.max.apply(null, ws.map(Number)) : 0;
  var gm = /gusts? (?:as high as|up to|around|of) (\d+)/i.exec(d), gust = gm ? +gm[1] : 0;
  var best = null;
  var parts = short.split(/ then /i);
  parts.forEach(function (part, pi) {
    var s = part.toLowerCase(), r;
    if (/hurricane|tropical storm/.test(s)) r = [3, 'Tropical_System', 'Tropical storm'];
    else if (/blizzard/.test(s)) r = [3, 'Heavy_Snow', 'Blizzard'];
    else if (/freezing rain|freezing drizzle|\bice\b/.test(s)) { var ice = bwAmount_(d, 'ice'); r = [ice >= 0.25 || pop >= 60 ? 3 : pop >= 30 ? 2 : 1, 'Freezing_Rain', 'Freezing rain']; }
    else if (/snow/.test(s) && /rain|sleet/.test(s)) r = [pop >= 50 ? 2 : 1, 'Wintry_Mix_Day', 'Wintry mix'];
    else if (/sleet/.test(s)) r = [pop >= 50 ? 2 : 1, 'Wintry_Mix_Day', 'Sleet'];
    else if (/snow|flurr/.test(s)) {
      var amt = bwAmount_(d, 'snow');
      if (/heavy snow/.test(s) || amt >= 6) r = [3, 'Heavy_Snow', 'Heavy snow'];
      else if (/flurr/.test(s) && amt < 1) r = [0, 'Flurries_Day', 'Flurries'];
      else if (amt >= 3) r = [2, 'Snow_Day', 'Snow'];
      else if (pop < 30) r = [0, 'Flurries_Day', 'Snow chance'];
      else r = [amt >= 1 || pop >= 50 ? 1 : 0, 'Snow_Day', /showers/.test(s) ? 'Snow showers' : 'Light snow'];
    }
    else if (/thunder|t-storm/.test(s)) {
      if (/severe/i.test(d)) r = [3, 'TStorms_and_Rain_Day', 'Severe storms'];
      else if (pop >= 60) r = [2, 'TStorms_and_Rain_Day', 'Thunderstorms'];
      else if (pop >= 30) r = [1, 'TStorms_Day', 'Storms possible'];
      else r = [0, 'TStorms_Day', 'Storm chance'];
    }
    else if (/fog/.test(s)) {
      r = /patchy/.test(s) ? [0, 'Fog', 'Patchy fog'] : [1, 'Fog', /dense/.test(s + d.toLowerCase()) ? 'Dense fog' : 'Fog'];
      if (pi === 0 && parts.length > 1 && per.isDaytime) r[2] = 'Morning fog';
    }
    else if (/heavy rain/.test(s)) r = [1, 'Heavy_Rain', 'Heavy rain'];
    else if (/rain|shower|drizzle/.test(s)) {
      if (pop < 30) r = [0, bwSky_(s)[0] === 'Sunny' ? 'Mostly_Sunny' : 'Showers_Day', 'Spotty showers'];
      else r = [0, /shower/.test(s) ? 'Showers_Day' : 'Rain_Day', /drizzle/.test(s) ? 'Drizzle' : /shower/.test(s) ? 'Showers' : 'Rain'];
    }
    else if (/smoke/.test(s)) r = [0, 'Smoke', 'Smoke'];
    else if (/haze/.test(s)) r = [0, 'Smoke', 'Haze'];
    else { var k = bwSky_(s); r = [0, k[0], k[1]]; }
    if (!best || r[0] > best[0]) best = r;
  });
  // wind
  var wl = (wind >= 35 || gust >= 50) ? 2 : (wind >= 25 || gust >= 40) ? 1 : 0;
  if (wl > best[0]) {
    var sky = /sunny|clear|cloud/i.test(best[2]);
    best = [wl, sky ? 'Windy' : best[1], sky ? (wl === 2 ? 'Very windy' : 'Windy') : (best[2].length <= 8 ? best[2] + ' & wind' : best[2])];
  }
  best.push(short);
  return best;
}
var BW_ALERTS = {
  'Blizzard Warning': [3, 'Blizzard', 'Heavy_Snow'], 'Ice Storm Warning': [3, 'Ice storm', 'Freezing_Rain'], 'Winter Storm Warning': [3, 'Winter storm', 'Heavy_Snow'],
  'Lake Effect Snow Warning': [3, 'Lake-effect snow', 'Heavy_Snow'], 'Hurricane Warning': [3, 'Hurricane', 'Tropical_System'], 'Tropical Storm Warning': [3, 'Tropical storm', 'Tropical_System'],
  'Tornado Warning': [3, 'Tornadoes', 'TStorms_and_Rain_Day'], 'Tornado Watch': [3, 'Tornado watch', 'TStorms_and_Rain_Day'], 'Extreme Wind Warning': [3, 'Extreme wind', 'Windy'],
  'Winter Storm Watch': [2, 'Winter storm', 'Snow_Day'], 'Blizzard Watch': [2, 'Blizzard', 'Heavy_Snow'], 'Freezing Rain Advisory': [2, 'Freezing rain', 'Freezing_Rain'],
  'Severe Thunderstorm Warning': [2, 'Severe storms', 'TStorms_and_Rain_Day'], 'Severe Thunderstorm Watch': [2, 'Severe storms', 'TStorms_and_Rain_Day'],
  'High Wind Warning': [2, 'High winds', 'Windy'], 'Flash Flood Warning': [2, 'Flooding', 'Heavy_Rain'], 'Hurricane Watch': [2, 'Hurricane', 'Tropical_System'], 'Tropical Storm Watch': [2, 'Tropical storm', 'Tropical_System'],
  'Winter Weather Advisory': [1, 'Snow & ice', 'Wintry_Mix_Day'], 'Dense Fog Advisory': [1, 'Dense fog', 'Fog'], 'Freezing Fog Advisory': [1, 'Freezing fog', 'Fog'],
  'Wind Advisory': [1, 'Windy', 'Windy'], 'Dense Smoke Advisory': [1, 'Smoke', 'Smoke'], 'Lake Effect Snow Advisory': [1, 'Lake-effect snow', 'Snow_Day']
};
function bwRateCity_(fc, al, dateIso) {
  if (!fc || !fc.properties || !fc.properties.periods) return null;
  var per = fc.properties.periods.filter(function (p) { return String(p.startTime).substr(0, 10) === dateIso; });
  if (!per.length) return null;
  var best = null, dayFirst = null;
  per.forEach(function (p) {
    var r = bwRatePeriod_(p); r.push(p.isDaytime);
    if (p.isDaytime && !dayFirst) dayFirst = r;
    if (!best || r[0] > best[0]) best = r;
  });
  var base = dayFirst || best, out = { status: best[0], icon: base[1], reason: base[2], src: per.map(function (p) { return p.name + ': ' + p.shortForecast; }).join(' | ') };
  if (best !== base && best[0] > base[0]) {   // the night is worse than the day
    var NIGHT = { 'Storms possible': 'Storms tonight', 'Thunderstorms': 'Storms tonight', 'Storm chance': 'Storms tonight', 'Light snow': 'Snow tonight', 'Snow showers': 'Snow tonight',
      'Snow': 'Snow tonight', 'Snow chance': 'Snow tonight', 'Wintry mix': 'Mix tonight', 'Freezing rain': 'Ice tonight', 'Fog': 'Fog tonight', 'Dense fog': 'Fog tonight',
      'Windy': 'Windy tonight', 'Very windy': 'Windy tonight', 'Sleet': 'Sleet tonight', 'Rain': 'Rain tonight', 'Showers': 'Rain tonight' };
    out.icon = best[1]; out.reason = NIGHT[best[2]] || best[2];
  }
  // active NWS alerts that cover this day
  var feats = (al && al.features) || [], hit = null;
  feats.forEach(function (f) {
    var p = f.properties || {}, m = BW_ALERTS[p.event]; if (!m) return;
    var st = String(p.onset || p.effective || '').substr(0, 10), en = String(p.ends || p.expires || '').substr(0, 10);
    if (st && st > dateIso) return; if (en && en < dateIso) return;
    if (!hit || m[0] > hit[0]) hit = [m[0], m[1], m[2], p.event];
  });
  if (hit) {
    out.src += ' | ALERT: ' + hit[3];
    if (hit[0] > out.status) { out.status = hit[0]; out.reason = hit[1]; if (base[0] === 0) out.icon = hit[2]; }
  }
  return out;
}

// ---------------------------------------------------------------- write to the slide
function bwSetText_(el, t, color) {
  var tr = el.asShape().getText(), st = tr.getTextStyle(), fam = null, size = null, bold = null, hex = null;
  try { fam = st.getFontFamily(); size = st.getFontSize(); bold = st.isBold(); } catch (e) { }
  try { hex = st.getForegroundColor().asRgbColor().asHexString(); } catch (e) { }
  var align = null; try { align = tr.getParagraphStyle().getParagraphAlignment(); } catch (e) { }
  tr.setText(t);
  var ns = tr.getTextStyle();
  if (fam) ns.setFontFamily(fam); if (size) ns.setFontSize(size); if (bold !== null) ns.setBold(bold);
  if (color || hex) ns.setForegroundColor(color || hex);
  if (align) try { tr.getParagraphStyle().setParagraphAlignment(align); } catch (e) { }
}
function bwPaint_(idx, key, lv) {
  var el = idx[key]; if (!el) return;
  var L = BW_LV[lv]; el.asShape().getFill().setSolidFill(L.fill);
  if (key.indexOf('bw:pill:') === 0) bwSetText_(el, L.label, L.text);
}
function bwApply(data) {
  var idx = bwIndex_(), pres = SlidesApp.getActivePresentation(), missing = [];
  (data.cities || []).forEach(function (c) {
    var lv = Math.max(0, Math.min(3, +c.status || 0));
    if (!idx['bw:pill:' + c.name]) { missing.push(c.name); return; }
    bwPaint_(idx, 'bw:pill:' + c.name, lv);
    bwPaint_(idx, 'bw:stripe:' + c.name, lv);
    bwPaint_(idx, 'bw:dot:' + c.name, lv);
    if (idx['bw:reason:' + c.name] && typeof c.reason === 'string') bwSetText_(idx['bw:reason:' + c.name], c.reason || ' ');
    var ic = idx['bw:icon:' + c.name], src = idx['bw:src:' + c.icon], blob = c.icon ? bwPackBlob_(c.icon, data.date || null) : null;
    if (ic && (blob || src) && c.icon) {
      var cur = ''; try { cur = ic.getTitle(); } catch (e) { }
      if (cur !== c.icon || blob) {
        ic.asImage().replace(blob || src.asImage().getBlob());
        try { ic.setTitle(c.icon); ic.setDescription('bw:icon:' + c.name); } catch (e) { }
      }
    }
  });
  var worst = 0;
  (data.local || []).forEach(function (a) { var lv = Math.max(0, Math.min(3, +a.status || 0)); worst = Math.max(worst, lv); bwPaint_(idx, 'bw:pill:' + a.code, lv); });
  if (idx['bw:card:status']) bwSetText_(idx['bw:card:status'], BW_LV[worst].label);
  if (idx['bw:card:sub']) bwSetText_(idx['bw:card:sub'], BW_LV[worst].card);
  if (idx['bw:card:bar']) idx['bw:card:bar'].asShape().getFill().setSolidFill(BW_LV[worst].fill);
  if (data.date && idx['bw:date']) {
    var p = data.date.split('-'), dt = new Date(+p[0], +p[1] - 1, +p[2], 12);
    bwSetText_(idx['bw:date'], Utilities.formatDate(dt, BW_TZ, 'EEEE M/d/yy'));
  }
  if (typeof data.subtitle === 'string' && idx['bw:subtitle']) bwSetText_(idx['bw:subtitle'], data.subtitle || ' ');
  if (idx['bw:issued']) bwSetText_(idx['bw:issued'], 'Issued ' + Utilities.formatDate(new Date(), BW_TZ, 'M/d/yy · h:mm a'));
  bwxSkipParts_(idx);
  return { missing: missing };
}

// ---------------------------------------------------------------- side panel
var BW_HTML = "<!DOCTYPE html>\n<html><head><base target=\"_top\">\n<style>\n body{font-family:'Open Sans',Arial,sans-serif;font-size:12px;margin:0;color:#1a1a1a}\n .wrap{padding:10px 10px 70px}\n h3{font-size:12px;margin:14px 0 4px;color:#0E2142;text-transform:uppercase;letter-spacing:.04em}\n label{font-size:11px;color:#555}\n select,input{font-size:12px;padding:3px 4px;border:1px solid #c8cfdb;border-radius:4px;box-sizing:border-box}\n .full{width:100%}\n .row{padding:6px 0;border-bottom:1px solid #eceff4}\n .row.changed{background:#fff8e1}\n .l1,.l2{display:flex;gap:4px;align-items:center}\n .l2{margin-top:3px}\n .name{flex:1;font-weight:700}\n .st{width:118px;font-weight:700;color:#fff}\n .st.s0{background:#2E9E5B}.st.s1{background:#F2B632;color:#0E2142}.st.s2{background:#EF7A24}.st.s3{background:#D63A3A}\n .reason{flex:1}\n .icon{width:118px}\n .src{font-size:10px;color:#777;margin-top:2px}\n .btn{border:0;border-radius:4px;padding:8px 10px;font-weight:700;cursor:pointer}\n .blue{background:#1F5CC8;color:#fff}.navy{background:#0E2142;color:#fff}\n .bar{position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #dde;padding:8px 10px;display:flex;gap:6px}\n #msg{font-size:11px;margin-top:6px;color:#0E2142;min-height:14px}\n .warn{color:#b3261e}\n</style></head>\n<body><div id=\"vTravel\" style=\"display:none\"><span class=\"back\" onclick=\"home()\" style=\"font-size:11px;color:#1F5CC8;cursor:pointer;display:inline-block;margin:8px 10px 0\">\u2190 What are you updating?</span><div class=\"wrap\">\n <label>Travel day</label><select id=\"day\" class=\"full\"></select>\n <div style=\"margin-top:6px\"><label>Subtitle (holiday, or leave blank)</label><input id=\"sub\" class=\"full\"></div>\n <button class=\"btn navy full\" style=\"margin-top:8px\" onclick=\"fill()\">Fill from NWS forecast</button>\n <div id=\"msg\"></div>\n <h3>Branford area airports</h3><div id=\"local\"></div>\n <h3>Cities</h3><div id=\"cities\"></div>\n</div>\n<div class=\"bar\"><button class=\"btn blue\" style=\"flex:1\" onclick=\"apply()\">Apply to slide</button></div>\n</div>\n<script>\nvar S=null;\nfunction esc(t){return String(t||'').replace(/&/g,'&amp;').replace(/\"/g,'&quot;').replace(/</g,'&lt;');}\nfunction stSel(v){var h='';for(var i=0;i<S.levels.length;i++)h+='<option value=\"'+i+'\"'+(i==v?' selected':'')+'>'+S.levels[i]+'</option>';return h;}\nfunction icSel(v){var h='';S.icons.forEach(function(n){h+='<option value=\"'+n+'\"'+(n==v?' selected':'')+'>'+n.replace(/_/g,' ')+'</option>';});return h;}\nfunction msg(t,w){var m=document.getElementById('msg');m.textContent=t;m.className=w?'warn':'';}\nfunction color(sel){sel.className='st s'+sel.value;}\nfunction init(s){\n S=s;\n document.getElementById('day').innerHTML=s.days.map(function(d,i){return '<option value=\"'+d.iso+'\"'+(i==1?' selected':'')+'>'+d.label+'</option>';}).join('');\n document.getElementById('sub').value=s.subtitle;\n document.getElementById('local').innerHTML=s.local.map(function(a){return '<div class=\"row\" id=\"L_'+a.code+'\"><div class=\"l1\"><span class=\"name\">'+a.code+' \u00b7 '+esc(a.name)+'</span><select class=\"st s'+a.status+'\" onchange=\"color(this)\">'+stSel(a.status)+'</select></div><div class=\"src\"></div></div>';}).join('');\n document.getElementById('cities').innerHTML=s.cities.map(function(c,i){return '<div class=\"row\" id=\"C_'+i+'\"><div class=\"l1\"><span class=\"name\">'+esc(c.name)+'</span><select class=\"st s'+c.status+'\" onchange=\"color(this)\">'+stSel(c.status)+'</select></div>'+\n   '<div class=\"l2\"><input class=\"reason\" maxlength=\"18\" value=\"'+esc(c.reason)+'\"><select class=\"icon\">'+icSel(c.icon)+'</select></div><div class=\"src\"></div></div>';}).join('');\n if(s.missing) msg(s.missing+' cities could not be found on the slide. Was the layout changed?',true);\n}\nfunction fill(){\n msg('Getting NWS forecasts and alerts... (about 15-30 seconds)');\n google.script.run.withFailureHandler(function(e){msg('Error: '+e.message,true);}).withSuccessHandler(function(r){\n  var n=0;\n  S.cities.forEach(function(c,i){var x=r.results[c.name],row=document.getElementById('C_'+i);if(!x)return;n++;\n   var st=row.querySelector('.st'),re=row.querySelector('.reason'),ic=row.querySelector('.icon');\n   var ch=st.value!=x.status||re.value!=x.reason||ic.value!=x.icon;\n   st.value=x.status;color(st);re.value=x.reason;ic.value=x.icon;row.querySelector('.src').textContent=x.src;row.className='row'+(ch?' changed':'');});\n  S.local.forEach(function(a){var x=r.results[a.code],row=document.getElementById('L_'+a.code);if(!x)return;\n   var st=row.querySelector('.st');st.value=x.status;color(st);row.querySelector('.src').textContent=x.reason+' \u00b7 '+x.src;});\n  msg('Filled '+n+' cities from the NWS. Check them, change anything you like, then Apply.'+(r.errors.length?' No forecast for: '+r.errors.join(', '):''),r.errors.length>0);\n }).bwAutofill(document.getElementById('day').value);\n}\nfunction apply(){\n var d={date:document.getElementById('day').value,subtitle:document.getElementById('sub').value,cities:[],local:[]};\n S.cities.forEach(function(c,i){var row=document.getElementById('C_'+i);d.cities.push({name:c.name,status:+row.querySelector('.st').value,reason:row.querySelector('.reason').value,icon:row.querySelector('.icon').value});});\n S.local.forEach(function(a){d.local.push({code:a.code,status:+document.getElementById('L_'+a.code).querySelector('.st').value});});\n msg('Updating the slide...');\n google.script.run.withFailureHandler(function(e){msg('Error: '+e.message,true);}).withSuccessHandler(function(r){\n  msg(r.missing.length?('Done, but these were not found on the slide: '+r.missing.join(', ')):'Done! The board is updated.',r.missing.length>0);\n  [].forEach.call(document.querySelectorAll('.row.changed'),function(e){e.className='row';});\n }).bwApply(d);\n}\nfunction startTravel(){google.script.run.withSuccessHandler(init).withFailureHandler(function(e){msg('Error: '+e.message,true);}).bwGetState();}\n</script>\n<style>\n .choose{padding:14px 12px}\n .choose h2{font-family:Oswald,Arial;font-size:20px;margin:0 0 4px;color:#0E2142}\n .choose p{margin:0 0 12px;color:#555;font-size:12px}\n .pick{display:block;width:100%;text-align:left;border:2px solid #dde3ee;background:#fff;border-radius:8px;padding:10px 12px;margin-bottom:10px;cursor:pointer;font-family:inherit}\n .pick b{display:block;font-family:Oswald,Arial;font-size:16px;color:#0E2142}\n .pick span{font-size:11px;color:#667}\n .pick.sel{border-color:#1F5CC8;background:#eef3ff}\n .pick:disabled{opacity:.45;cursor:not-allowed}\n .back{font-size:11px;color:#1F5CC8;cursor:pointer;display:inline-block;margin:8px 10px 0}\n .hv{padding:6px 10px 70px}\n .hv h3{margin-top:12px}\n .card{border:1px solid #e3e7ef;border-radius:6px;padding:8px;margin:6px 0;background:#fafbfe}\n .card .t{font-family:Oswald,Arial;font-size:14px;color:#0E2142;margin-bottom:4px}\n .g2{display:flex;gap:6px}.g2>*{flex:1}\n .g2 label,.lab{font-size:10.5px;color:#556;display:block;margin:4px 0 2px}\n .hv input,.hv select,.hv textarea{width:100%;box-sizing:border-box;font-size:12px;padding:3px 4px;border:1px solid #c8cfdb;border-radius:4px;font-family:inherit}\n .hv textarea{height:46px;resize:vertical}\n .hint2{font-size:10px;color:#6b778c;margin-top:2px}\n .hmsg{font-size:11px;margin:6px 0;color:#0E2142;min-height:14px}\n</style>\n\n<!-- ============ chooser ============ -->\n<div id=\"vChoose\" class=\"choose\" style=\"display:none\">\n <h2>What are you updating?</h2>\n <p id=\"chooseHint\">Pick a graphic. The one you have selected is highlighted.</p>\n <button class=\"pick\" id=\"pk_travel\" onclick=\"go('travel')\"><b>Travel Conditions</b><span>City board + Branford-area airports</span></button>\n <button class=\"pick\" id=\"pk_xmas\" onclick=\"go('xmas')\"><b>Christmas Forecast</b><span>Dec 24\u201326, Rudolph, white Christmas, Santa\u2019s flight</span></button>\n <button class=\"pick\" id=\"pk_ny\" onclick=\"go('ny')\"><b>New Year\u2019s Midnight Forecast</b><span>Midnight temp, countdown timeline, ball drop, first sunrise</span></button>\n <button class=\"pick\" id=\"pk_imp\" onclick=\"go('imp')\"><b>Impact Graphic</b><span>Winter Weather, Storm Threat, Tropical Storm or Hurricane</span></button>\n <button class=\"pick\" id=\"pk_snow\" onclick=\"go('snow')\"><b>Snow Type</b><span>Heavy &amp; wet, standard, or light &amp; fluffy</span></button>\n <button class=\"pick\" id=\"pk_heat\" onclick=\"go('heat')\"><b>Heat Risk</b><span>5 days of highs, heat index and risk levels</span></button>\n <button class=\"pick\" id=\"pk_cold\" onclick=\"go('cold')\"><b>Cold Risk</b><span>5 days of lows, wind chill and risk levels</span></button>\n <button class=\"pick\" id=\"pk_grad\" onclick=\"go('grad')\"><b>Graduation Forecast</b><span>Ceremony-time forecast for all five high schools</span></button>\n <button class=\"pick\" id=\"pk_fd\" onclick=\"go('fd')\"><b>First Day of School</b><span>Bus stop &amp; dismissal temps for all five towns</span></button>\n <button class=\"pick\" id=\"pk_aq\" onclick=\"go('aq')\"><b>Air Quality Forecast</b><span>AQI, category, primary threat and the next days</span></button>\n <button class=\"pick\" id=\"pk_mr\" onclick=\"go('mr')\"><b>Month in Review</b><span>Temps, rain &amp; snow and records for any finished month</span></button>\n <button class=\"pick\" id=\"pk_yr\" onclick=\"go('yr')\"><b>Year in Review</b><span>The whole year: temps, rain &amp; snow, extremes, month by month</span></button>\n <button class=\"pick\" id=\"pk_wsa\" onclick=\"go('wsa')\"><b>Winter Storm Analysis</b><span>Our forecast vs. what actually fell across the region, accuracy score</span></button>\n <button class=\"pick\" id=\"pk_sa\" onclick=\"go('sa')\"><b>Seasonal Averages</b><span>Winter, Spring, Summer or Fall \u00b7 dates, normals, sun times</span></button>\n</div>\n\n<!-- ============ Christmas ============ -->\n<div id=\"vXmas\" style=\"display:none\">\n <span class=\"back\" onclick=\"home()\">\u2190 What are you updating?</span>\n <div class=\"hv\">\n  <h3>Christmas Forecast \u00b7 <span id=\"xYear\"></span></h3>\n  <button class=\"btn navy full\" onclick=\"xFill()\">Fill from NWS forecast</button>\n  <div class=\"hmsg\" id=\"xMsg\"></div>\n  <div id=\"xDays\"></div>\n  <div class=\"card\"><div class=\"t\">Will Rudolph\u2019s nose be needed?</div>\n   <select id=\"xRud\"><option value=\"yes\">YES!</option><option value=\"no\">NOT THIS YEAR</option></select>\n   <span class=\"lab\">Why (one line)</span><textarea id=\"xRudWhy\" maxlength=\"110\"></textarea></div>\n  <div class=\"card\"><div class=\"t\">White Christmas chance</div>\n   <div class=\"g2\"><div><span class=\"lab\">Chance (%)</span><input id=\"xWhite\" type=\"number\" min=\"0\" max=\"100\"></div><div></div></div>\n   <div class=\"hint2\" id=\"xWhiteHint\">Your call: 1\u2033+ of snow on the ground Christmas morning.</div>\n   <span class=\"lab\">Why (one line)</span><textarea id=\"xWhiteWhy\" maxlength=\"110\"></textarea></div>\n  <div class=\"card\"><div class=\"t\">Santa\u2019s flight forecast \u00b7 10 PM\u20136 AM</div>\n   <div class=\"g2\"><div><span class=\"lab\">Temperature</span><input id=\"xS_temperature\"></div><div><span class=\"lab\">Skies</span><input id=\"xS_skies\"></div></div>\n   <div class=\"g2\"><div><span class=\"lab\">Winds</span><input id=\"xS_winds\"></div><div><span class=\"lab\">Visibility</span><input id=\"xS_visibility\"></div></div></div>\n </div>\n <div class=\"bar\"><button class=\"btn blue\" style=\"flex:1\" onclick=\"xApply()\">Apply to slide</button></div>\n</div>\n\n<!-- ============ New Year's ============ -->\n<div id=\"vNy\" style=\"display:none\">\n <span class=\"back\" onclick=\"home()\">\u2190 What are you updating?</span>\n <div class=\"hv\">\n  <h3>Midnight Forecast \u00b7 New Year\u2019s Eve <span id=\"nYear\"></span></h3>\n  <button class=\"btn navy full\" onclick=\"nFill()\">Fill from NWS forecast</button>\n  <div class=\"hmsg\" id=\"nMsg\"></div>\n  <div class=\"card\"><div class=\"t\">At the stroke of midnight</div>\n   <div class=\"g2\"><div><span class=\"lab\">Temp</span><input id=\"nM_temp\" type=\"number\"></div><div><span class=\"lab\">Feels like</span><input id=\"nM_feels\" type=\"number\"></div><div><span class=\"lab\">Precip %</span><input id=\"nM_precip\" type=\"number\"></div></div>\n   <div class=\"g2\"><div><span class=\"lab\">Icon</span><select id=\"nM_icon\"></select></div><div><span class=\"lab\">Wind</span><select id=\"nM_wind\"></select></div></div>\n   <span class=\"lab\">Sky (short)</span><input id=\"nM_sky\" maxlength=\"22\">\n   <span class=\"lab\">Note</span><textarea id=\"nM_note\" maxlength=\"90\"></textarea></div>\n  <div class=\"card\"><div class=\"t\">Countdown timeline</div><div id=\"nSlots\"></div></div>\n  <div class=\"card\"><div class=\"t\">Times Square ball drop</div>\n   <div class=\"g2\"><div><span class=\"lab\">Big number</span><input id=\"nC0_big\"></div><div style=\"flex:2\"><span class=\"lab\">Line</span><input id=\"nC0_line\"></div></div>\n   <span class=\"lab\">Note</span><input id=\"nC0_note\"></div>\n  <div class=\"card\"><div class=\"t\">First sunrise</div>\n   <div class=\"g2\"><div><span class=\"lab\">Time</span><input id=\"nC1_big\"></div><div style=\"flex:2\"><span class=\"lab\">Line</span><input id=\"nC1_line\"></div></div>\n   <span class=\"lab\">Note</span><input id=\"nC1_note\"></div>\n </div>\n <div class=\"bar\"><button class=\"btn blue\" style=\"flex:1\" onclick=\"nApply()\">Apply to slide</button></div>\n</div>\n\n<!-- ============ Impact graphics ============ -->\n<div id=\"vImp\" style=\"display:none\">\n <span class=\"back\" onclick=\"home()\">\u2190 What are you updating?</span>\n <div class=\"hv\">\n  <span class=\"lab\">Graphic</span>\n  <select id=\"iFam\" onchange=\"iStart(this.value)\"><option value=\"winter\">Winter Weather Impact</option><option value=\"storm\">Storm Threat</option><option value=\"tropical\">Tropical Storm Impact</option><option value=\"hurricane\">Hurricane Impact</option></select>\n  <div id=\"iEventRow\"><span class=\"lab\">Storm name</span><input id=\"iEvent\" maxlength=\"34\" placeholder=\"e.g. Tropical Storm Ana\"></div>\n  <span class=\"lab\">Storm starts</span><input id=\"iStartT\" type=\"datetime-local\">\n  <span class=\"lab\">Storm ends</span><input id=\"iEndT\" type=\"datetime-local\">\n  <button class=\"btn navy full\" style=\"margin-top:8px\" onclick=\"iFill()\">Fill from NWS forecast</button>\n  <div class=\"hmsg\" id=\"iMsg\"></div>\n  <div class=\"card\"><div class=\"t\">Overall</div><select id=\"iOverall\"></select><div class=\"hint2\">Fills in as the highest hazard level. Change it if you disagree.</div></div>\n  <div id=\"iRows\"></div>\n  <div class=\"card\"><div class=\"t\">What to expect</div><textarea id=\"iExpect\" style=\"height:84px\" placeholder=\"One bullet per line\"></textarea></div>\n  <div class=\"g2\"><div><span class=\"lab\">Confidence</span><select id=\"iConf\"><option value=\"low\">Low</option><option value=\"medium\">Medium</option><option value=\"high\">High</option></select></div><div style=\"flex:2\"><span class=\"lab\">Timing line (under the title)</span><input id=\"iBand\"></div></div>\n  <div class=\"hint2\" id=\"iSrc\" style=\"margin-top:6px\"></div>\n </div>\n <div class=\"bar\"><button class=\"btn blue\" style=\"flex:1\" onclick=\"iApply()\">Apply to slide</button></div>\n</div>\n\n<!-- ============ Heat / Cold risk ============ -->\n<div id=\"vRisk\" style=\"display:none\">\n <span class=\"back\" onclick=\"home()\">\u2190 What are you updating?</span>\n <div class=\"hv\">\n  <h3 id=\"rTitle\"></h3>\n  <span class=\"lab\">First day</span><select id=\"rStart\"></select>\n  <button class=\"btn navy full\" style=\"margin-top:8px\" onclick=\"rFill()\">Fill from NWS forecast</button>\n  <div class=\"hmsg\" id=\"rMsg\"></div>\n  <div id=\"rDays\"></div>\n  <div class=\"card\"><div class=\"t\">Peak risk</div>\n   <div class=\"g2\"><div><span class=\"lab\">Level</span><select id=\"rPeak\"></select></div><div style=\"flex:1.6\"><span class=\"lab\">When</span><input id=\"rWhen\"></div></div>\n   <span class=\"lab\">Tips (one per line)</span><textarea id=\"rTips\" style=\"height:84px\"></textarea>\n   <span class=\"lab\">Dates line</span><input id=\"rBand\"></div>\n  <div class=\"hint2\" id=\"rKey\"></div>\n </div>\n <div class=\"bar\"><button class=\"btn blue\" style=\"flex:1\" onclick=\"rApply()\">Apply to slide</button></div>\n</div>\n\n<!-- ============ Snow type ============ -->\n<div id=\"vSnow\" style=\"display:none\">\n <span class=\"back\" onclick=\"home()\">\u2190 What are you updating?</span>\n <div class=\"hv\">\n  <h3>Snow Type</h3>\n  <span class=\"lab\">Snow starts</span><input id=\"sStartT\" type=\"datetime-local\">\n  <span class=\"lab\">Snow ends</span><input id=\"sEndT\" type=\"datetime-local\">\n  <button class=\"btn navy full\" style=\"margin-top:8px\" onclick=\"sFill()\">Fill from NWS forecast</button>\n  <div class=\"hmsg\" id=\"sMsg\"></div>\n  <div class=\"card\"><div class=\"t\">This storm\u2019s snow</div><select id=\"sType\"></select>\n   <div class=\"hint2\">Heavy &amp; wet: 31\u00b0+ or under 8.5 : 1. Fluffy: 22\u00b0 or colder, or 13 : 1+. Otherwise standard.</div></div>\n  <span class=\"lab\">Why (one line)</span><textarea id=\"sWhy\" maxlength=\"110\"></textarea>\n  <div class=\"g2\"><div><span class=\"lab\">Expected snowfall</span><input id=\"sAmount\" maxlength=\"12\"></div><div style=\"flex:1.6\"><span class=\"lab\">Dates line</span><input id=\"sBand\"></div></div>\n  <div class=\"hint2\" id=\"sSrc\" style=\"margin-top:6px\"></div>\n </div>\n <div class=\"bar\"><button class=\"btn blue\" style=\"flex:1\" onclick=\"sApply()\">Apply to slide</button></div>\n</div>\n\n<!-- ============ Graduation / first day ============ -->\n<div id=\"vSch\" style=\"display:none\">\n <span class=\"back\" onclick=\"home()\">\u2190 What are you updating?</span>\n <div class=\"hv\">\n  <h3 id=\"gTitle\">Graduation Forecast</h3>\n  <div class=\"hint2\" id=\"gHint\"></div>\n  <div id=\"gFd\" class=\"g2\" style=\"margin-top:6px\"><div><span class=\"lab\">Bus stop hour</span><select id=\"gAm\"></select></div><div><span class=\"lab\">Dismissal hour</span><select id=\"gPm\"></select></div></div>\n  <div id=\"gSetup\"></div>\n  <span class=\"lab\">Status line</span><select id=\"gStatus\"><option>Preliminary</option><option>Final</option></select>\n  <button class=\"btn navy full\" style=\"margin-top:8px\" onclick=\"gFill()\">Fill from NWS forecast</button>\n  <div class=\"hmsg\" id=\"gMsg\"></div>\n  <div id=\"gCards\"></div>\n </div>\n <div class=\"bar\"><button class=\"btn blue\" style=\"flex:1\" onclick=\"gApply()\">Apply to slide</button></div>\n</div>\n\n<!-- ============ Air quality ============ -->\n<div id=\"vAq\" style=\"display:none\">\n <span class=\"back\" onclick=\"home()\">\u2190 What are you updating?</span>\n <div class=\"hv\">\n  <h3>Air Quality Forecast</h3>\n  <div class=\"card\"><div class=\"t\">Data source</div>\n   <div class=\"hint2\" id=\"qKeyHint\"></div>\n   <div class=\"g2\"><div style=\"flex:2\"><input id=\"qKey\" placeholder=\"AirNow API key\"></div><div><button class=\"btn navy\" onclick=\"qSaveKey()\">Save</button></div></div>\n   <div class=\"hint2\">Free key (2 minutes): docs.airnowapi.org \u2192 Request an account. Without a key it uses an automatic model estimate.</div>\n  </div>\n  <button class=\"btn navy full\" style=\"margin-top:8px\" onclick=\"qFill()\">Get the forecast</button>\n  <div class=\"hmsg\" id=\"qMsg\"></div>\n  <div id=\"qForm\" style=\"display:none\">\n   <span class=\"lab\">Forecast day</span><select id=\"qDay\" onchange=\"qPick()\"></select>\n   <div class=\"g2\"><div><span class=\"lab\">AQI</span><input id=\"qAqi\" type=\"number\" min=\"0\" max=\"500\" oninput=\"qAuto()\"></div><div style=\"flex:2\"><span class=\"lab\">Category</span><select id=\"qCat\"></select></div></div>\n   <span class=\"lab\">Primary threat</span><select id=\"qThreat\"></select>\n   <span class=\"lab\">What it means</span><textarea id=\"qMsgTxt\" maxlength=\"170\"></textarea>\n   <div class=\"hint2\" id=\"qNext\"></div><div class=\"hint2\" id=\"qDisc\"></div>\n  </div>\n </div>\n <div class=\"bar\"><button class=\"btn blue\" style=\"flex:1\" onclick=\"qApply()\">Apply to slide</button></div>\n</div>\n\n<!-- ============ Month in review ============ -->\n<div id=\"vMr\" style=\"display:none\">\n <span class=\"back\" onclick=\"home()\">\u2190 What are you updating?</span>\n <div class=\"hv\">\n  <h3>Month in Review</h3>\n  <div class=\"g2\"><div style=\"flex:1.5\"><span class=\"lab\">Month</span><select id=\"mMonth\"></select></div><div><span class=\"lab\">Year</span><input id=\"mYear\" type=\"number\" min=\"1990\" max=\"2100\"></div></div>\n  <div class=\"hint2\">Each month has its own themed slide. The script fills the one for the month you pick.</div>\n  <button class=\"btn navy full\" style=\"margin-top:8px\" onclick=\"mFill()\">Get the numbers</button>\n  <div class=\"hmsg\" id=\"mMsg\"></div>\n  <div id=\"mForm\" style=\"display:none\">\n   <span class=\"lab\">Headline</span><textarea id=\"mHead\" maxlength=\"80\"></textarea>\n   <div class=\"card\" id=\"mPrev\" style=\"font-size:11px;line-height:1.5\"></div>\n  </div>\n </div>\n <div class=\"bar\"><button class=\"btn blue\" style=\"flex:1\" onclick=\"mApply()\">Apply to slide</button></div>\n</div>\n\n<!-- ============ Year in review ============ -->\n<div id=\"vYr\" style=\"display:none\">\n <span class=\"back\" onclick=\"home()\">\u2190 What are you updating?</span>\n <div class=\"hv\">\n  <h3>Year in Review</h3>\n  <span class=\"lab\">Year</span><input id=\"yYear\" type=\"number\" min=\"1990\" max=\"2100\">\n  <button class=\"btn navy full\" style=\"margin-top:8px\" onclick=\"yFill()\">Get the numbers</button>\n  <div class=\"hmsg\" id=\"yMsg\"></div>\n  <div id=\"yForm\" style=\"display:none\">\n   <span class=\"lab\">Headline</span><textarea id=\"yHead\" maxlength=\"90\"></textarea>\n   <div class=\"card\" id=\"yPrev\" style=\"font-size:11px;line-height:1.5\"></div>\n  </div>\n </div>\n <div class=\"bar\"><button class=\"btn blue\" style=\"flex:1\" onclick=\"yApply()\">Apply to slide</button></div>\n</div>\n\n\n<!-- ============ Winter storm analysis ============ -->\n<div id=\"vWsa\" style=\"display:none\">\n <span class=\"back\" onclick=\"home()\">\u2190 What are you updating?</span>\n <div class=\"hv\">\n  <h3>Winter Storm Analysis</h3>\n  <div class=\"g2\"><div><span class=\"lab\">Storm started</span><input id=\"wStart\" type=\"date\"></div><div><span class=\"lab\">Storm ended</span><input id=\"wEnd\" type=\"date\"></div></div>\n  <button class=\"btn navy full\" style=\"margin-top:8px\" onclick=\"wGet()\">Get snowfall reports</button>\n  <div class=\"hmsg\" id=\"wMsg\"></div>\n  <div class=\"card\" id=\"wList\" style=\"font-size:11px;line-height:1.6;display:none\"></div>\n  <div class=\"g2\"><div><span class=\"lab\">Our forecast</span><input id=\"wFc\" placeholder=\"1-2\" oninput=\"wCalc()\"></div><div><span class=\"lab\">Actual (whole region)</span><input id=\"wAc\" placeholder=\"2-4\" oninput=\"WAC_MANUAL=true;wCalc()\"></div></div>\n  <span class=\"lab\">Storm date on the graphic</span><input id=\"wDate\">\n  <span class=\"lab\">What happened</span><textarea id=\"wHap\" style=\"height:110px\"></textarea>\n  <span class=\"lab\">What we got right (one per line)</span><textarea id=\"wRight\" style=\"height:60px\"></textarea>\n  <span class=\"lab\">What we missed (one per line)</span><textarea id=\"wMiss\" style=\"height:60px\"></textarea>\n  <div class=\"g2\"><div style=\"flex:0.6\"><span class=\"lab\">Accuracy (1-10)</span><input id=\"wScore\" type=\"number\" min=\"1\" max=\"10\" oninput=\"WSC_MANUAL=true\"></div><div><span class=\"lab\">&nbsp;</span><div class=\"hint2\" id=\"wSug\"></div></div></div>\n </div>\n <div class=\"bar\"><button class=\"btn blue\" style=\"flex:1\" onclick=\"wApply()\">Apply to slide</button></div>\n</div>\n\n<!-- ============ Seasonal averages ============ -->\n<div id=\"vSa\" style=\"display:none\">\n <span class=\"back\" onclick=\"home()\">\u2190 What are you updating?</span>\n <div class=\"hv\">\n  <h3>Seasonal Averages</h3>\n  <div class=\"g2\"><div style=\"flex:1.4\"><span class=\"lab\">Season</span><select id=\"aSeason\" onchange=\"aCalc()\"></select></div>\n   <div><span class=\"lab\">Year</span><input id=\"aYear\" type=\"number\" min=\"2020\" max=\"2060\" onchange=\"aCalc()\"></div></div>\n  <div class=\"hint2\">Winter uses the year it starts in (Winter 2026 = Dec 2026 \u2013 Mar 2027).</div>\n  <div class=\"hmsg\" id=\"aMsg\"></div>\n  <div class=\"card\" id=\"aPrev\" style=\"font-size:11px;line-height:1.5\"></div>\n  <div class=\"hint2\">Everything is figured out here, no internet needed: season dates from the equinox/solstice, 1991\u20132020 NOAA normals (New Haven temps &amp; precipitation, Bridgeport snowfall), and Branford sunrise/sunset.</div>\n </div>\n <div class=\"bar\"><button class=\"btn blue\" style=\"flex:1\" onclick=\"aApply()\">Apply to slide</button></div>\n</div>\n\n<script>\nvar START_KIND=null;\nvar X=null,NY=null,TRAVEL_STARTED=false;\nfunction $h(i){return document.getElementById(i);}\nfunction show(v){['vChoose','vTravel','vXmas','vNy','vImp','vRisk','vSnow','vSa','vSch','vAq','vMr','vYr','vWsa'].forEach(function(k){$h(k).style.display=(k==v)?'block':'none';});}\nfunction home(){show('vChoose');google.script.run.withSuccessHandler(function(w){\n ['travel','xmas','ny','heat','cold','snow','grad','fd','aq'].forEach(function(k){var b=$h('pk_'+k);b.className='pick'+(w.kind==k?' sel':'');b.disabled=!w.has[k];});\n var anyImp=['winter','storm','tropical','hurricane'].some(function(f){return w.has['imp:'+f];});\n $h('pk_imp').className='pick'+(String(w.kind).indexOf('imp:')===0?' sel':'');$h('pk_imp').disabled=!anyImp;LASTKIND=w.kind;\n var anySa=['winter','spring','summer','fall'].some(function(f){return w.has['sa:'+f];});\n $h('pk_sa').className='pick'+(String(w.kind).indexOf('sa:')===0?' sel':'');$h('pk_sa').disabled=!anySa;\n $h('pk_mr').className='pick'+(w.kind=='mr'?' sel':'');$h('pk_mr').disabled=!w.has.mr;\n $h('pk_yr').className='pick'+(w.kind=='yr'?' sel':'');$h('pk_yr').disabled=!w.has.yr;\n $h('pk_wsa').className='pick'+(w.kind=='wsa'?' sel':'');$h('pk_wsa').disabled=!w.has.wsa;\n $h('chooseHint').textContent=w.kind?'The graphic on your selected slide is highlighted.':'Pick a graphic to update.';\n}).bwxWhich();}\nfunction go(k){\n if(k=='travel'){show('vTravel');if(!TRAVEL_STARTED){TRAVEL_STARTED=true;startTravel();}}\n if(k=='xmas'){show('vXmas');xStart();}\n if(k=='ny'){show('vNy');nStart();}\n if(k=='imp'||String(k).indexOf('imp:')===0){show('vImp');if(k=='imp'&&LASTKIND===null){$h('iRows').innerHTML='';hmsg('iMsg','Loading...');google.script.run.withFailureHandler(function(){LASTKIND='';go('imp');}).withSuccessHandler(function(w){LASTKIND=w.kind||'';go('imp');}).bwxWhich();return;}var f=String(k).indexOf('imp:')===0?k.slice(4):(String(LASTKIND).indexOf('imp:')===0?LASTKIND.slice(4):'winter');$h('iFam').value=f;iStart(f);}\n if(k=='heat'||k=='cold'){show('vRisk');rStart(k);}\n if(k=='snow'){show('vSnow');sStart();}\n if(k=='grad'||k=='fd'){show('vSch');gStart(k);}\n if(k=='aq'){show('vAq');qStart();}\n if(k=='mr'){show('vMr');mStart();}\n if(k=='yr'){show('vYr');yStart();}\n if(k=='wsa'){show('vWsa');wStart();}\n if(k=='sa'||String(k).indexOf('sa:')===0){show('vSa');aStart(String(k).indexOf('sa:')===0?k.slice(3):(String(LASTKIND).indexOf('sa:')===0?LASTKIND.slice(3):null));}\n}\nfunction hmsg(id,t,w){$h(id).textContent=t;$h(id).className='hmsg'+(w?' warn':'');}\nfunction optList(list,v,blank){return (blank?'<option value=\"\">\u2014 keep \u2014</option>':'')+list.map(function(n){return '<option value=\"'+n+'\"'+(n==v?' selected':'')+'>'+n.replace(/_/g,' ')+'</option>';}).join('');}\nfunction setv(id,v){if(v!==undefined&&v!==null&&v!=='')$h(id).value=v;}\n// ---------------- Christmas\nvar XNAMES=['Christmas Eve','Christmas Day','December 26'];\nfunction xStart(){\n hmsg('xMsg','Loading...');\n google.script.run.withFailureHandler(function(e){hmsg('xMsg','Error: '+e.message,true);}).withSuccessHandler(function(s){\n  X=s;$h('xYear').textContent=s.year;\n  if(!s.found){hmsg('xMsg','Could not find the Christmas Forecast slide in this presentation.',true);return;}\n  $h('xDays').innerHTML=s.days.map(function(d,i){return '<div class=\"card\"><div class=\"t\">'+XNAMES[i]+'</div>'+\n   '<div class=\"g2\"><div><span class=\"lab\">High</span><input id=\"xD'+i+'_high\" type=\"number\"></div><div><span class=\"lab\">Low</span><input id=\"xD'+i+'_low\" type=\"number\"></div></div>'+\n   '<div class=\"g2\"><div><span class=\"lab\">Day icon</span><select id=\"xD'+i+'_dayIcon\">'+optList(s.icons,d.dayIcon,1)+'</select></div><div><span class=\"lab\">Night icon</span><select id=\"xD'+i+'_nightIcon\">'+optList(s.icons,d.nightIcon,1)+'</select></div></div>'+\n   '<span class=\"lab\">Wind</span><select id=\"xD'+i+'_wind\">'+optList(s.winds,d.wind,1)+'</select>'+\n   '<span class=\"lab\">Summary</span><textarea id=\"xD'+i+'_summary\" maxlength=\"80\"></textarea><div class=\"hint2\" id=\"xD'+i+'_src\"></div></div>';}).join('');\n  s.days.forEach(function(d,i){['high','low','summary'].forEach(function(f){setv('xD'+i+'_'+f,d[f]);});});\n  $h('xRud').value=s.rudolph;setv('xRudWhy',s.rudolphWhy);setv('xWhite',s.white);setv('xWhiteWhy',s.whiteWhy);\n  ['temperature','skies','winds','visibility'].forEach(function(k){setv('xS_'+k,s.santa[k]);});\n  hmsg('xMsg','Showing what is on the slide now. Fill from NWS once Christmas is within 7 days.');\n }).bwxXmasState();\n}\nfunction xFill(){\n hmsg('xMsg','Getting the NWS forecast for Branford...');\n google.script.run.withFailureHandler(function(e){hmsg('xMsg','Error: '+e.message,true);}).withSuccessHandler(function(r){\n  (r.days||[]).forEach(function(d,i){['high','low','dayIcon','nightIcon','wind','summary'].forEach(function(f){setv('xD'+i+'_'+f,d[f]);});$h('xD'+i+'_src').textContent=d.src||'';});\n  if(r.rudolph){$h('xRud').value=r.rudolph;setv('xRudWhy',r.rudolphWhy);}\n  if(r.whiteHint)$h('xWhiteHint').textContent=r.whiteHint+' Your call on the %.';\n  if(r.santa)['temperature','skies','winds','visibility'].forEach(function(k){setv('xS_'+k,r.santa[k]);});\n  hmsg('xMsg',r.notes&&r.notes.length?r.notes.join(' '):'Filled from the NWS. Check it, set the white Christmas %, then Apply.',r.notes&&r.notes.length);\n }).bwxXmasNws(X.year);\n}\nfunction xApply(){\n var d={year:X.year,days:[],rudolph:$h('xRud').value,rudolphWhy:$h('xRudWhy').value,white:$h('xWhite').value,whiteWhy:$h('xWhiteWhy').value,santa:{}};\n for(var i=0;i<3;i++){var o={};['high','low','dayIcon','nightIcon','wind','summary'].forEach(function(f){o[f]=$h('xD'+i+'_'+f).value.trim();});d.days.push(o);}\n ['temperature','skies','winds','visibility'].forEach(function(k){d.santa[k]=$h('xS_'+k).value.trim();});\n hmsg('xMsg','Updating the slide...');\n google.script.run.withFailureHandler(function(e){hmsg('xMsg','Error: '+e.message,true);}).withSuccessHandler(function(){hmsg('xMsg','Done! The Christmas Forecast is updated.');}).bwxXmasApply(d);\n}\n// ---------------- New Year's\nfunction nStart(){\n hmsg('nMsg','Loading...');\n google.script.run.withFailureHandler(function(e){hmsg('nMsg','Error: '+e.message,true);}).withSuccessHandler(function(s){\n  NY=s;$h('nYear').textContent=s.year;\n  if(!s.found){hmsg('nMsg','Could not find the Midnight Forecast slide in this presentation.',true);return;}\n  $h('nM_icon').innerHTML=optList(s.icons,s.mid.icon,1);$h('nM_wind').innerHTML=optList(s.winds,s.mid.wind,1);\n  ['temp','feels','precip','sky','note'].forEach(function(k){setv('nM_'+k,s.mid[k]);});\n  $h('nSlots').innerHTML=s.slots.map(function(sl,i){return '<div class=\"g2\"><div style=\"flex:.8\"><span class=\"lab\">'+sl.label+'</span><input id=\"nS'+i+'_temp\" type=\"number\"></div><div style=\"flex:1.6\"><span class=\"lab\">&nbsp;</span><select id=\"nS'+i+'_icon\">'+optList(s.icons,sl.icon,1)+'</select></div></div>';}).join('');\n  s.slots.forEach(function(sl,i){setv('nS'+i+'_temp',sl.temp);});\n  s.cards.forEach(function(c,i){['big','line','note'].forEach(function(k){setv('nC'+i+'_'+k,c[k]);});});\n  hmsg('nMsg','Showing what is on the slide now. Fill from NWS once New Year\u2019s Eve is within about 6 days.');\n }).bwxNyState();\n}\nfunction nFill(){\n hmsg('nMsg','Getting the NWS hourly forecast...');\n google.script.run.withFailureHandler(function(e){hmsg('nMsg','Error: '+e.message,true);}).withSuccessHandler(function(r){\n  if(r.mid)['temp','feels','precip','icon','wind','sky','note'].forEach(function(k){setv('nM_'+k,r.mid[k]);});\n  (r.slots||[]).forEach(function(sl,i){setv('nS'+i+'_temp',sl.temp);setv('nS'+i+'_icon',sl.icon);});\n  [r.ball,r.sun].forEach(function(c,i){if(c)['big','line','note'].forEach(function(k){setv('nC'+i+'_'+k,c[k]);});});\n  hmsg('nMsg',r.notes&&r.notes.length?r.notes.join(' '):'Filled from the NWS. Check it, then Apply.',r.notes&&r.notes.length);\n }).bwxNyNws(NY.year);\n}\nfunction nApply(){\n var d={year:NY.year,mid:{},slots:[],cards:[]};\n ['temp','feels','precip','icon','wind','sky','note'].forEach(function(k){d.mid[k]=$h('nM_'+k).value.trim();});\n for(var i=0;i<5;i++)d.slots.push({temp:$h('nS'+i+'_temp').value.trim(),icon:$h('nS'+i+'_icon').value});\n for(var j=0;j<2;j++){var c={};['big','line','note'].forEach(function(k){c[k]=$h('nC'+j+'_'+k).value.trim();});d.cards.push(c);}\n hmsg('nMsg','Updating the slide...');\n google.script.run.withFailureHandler(function(e){hmsg('nMsg','Error: '+e.message,true);}).withSuccessHandler(function(){hmsg('nMsg','Done! The Midnight Forecast is updated.');}).bwxNyApply(d);\n}\n\n// ---------------- Impact graphics\nvar I=null,LASTKIND=null;\nvar ICOL=['#5F6F8C','#4CAF6E','#F2C94C','#F08C3A','#E5484D','#A35BD6'];\nfunction lvOpts(levels,v){return levels.map(function(l,i){return '<option value=\"'+i+'\"'+(i==v?' selected':'')+'>'+l+'</option>';}).join('');}\nfunction paintSel(sel,cols){var c=cols[+sel.value]||'#fff';sel.style.borderLeft='10px solid '+c;}\nvar ISEQ=0;\nfunction iStart(fam){\n var my=++ISEQ;I=null;$h('iRows').innerHTML='';$h('iSrc').textContent='';\n hmsg('iMsg','Loading the '+$h('iFam').options[$h('iFam').selectedIndex].text+' slide...');\n google.script.run.withFailureHandler(function(e){if(my!==ISEQ)return;hmsg('iMsg','Error: '+e.message,true);}).withSuccessHandler(function(s){\n  if(my!==ISEQ||s.fam!==$h('iFam').value)return;   // an older choice finished late: ignore it\n  I=s;if(!s.found){hmsg('iMsg','Could not find the '+s.title+' slide in this presentation.',true);$h('iRows').innerHTML='';return;}\n  $h('iEvent').value=s.event;$h('iEventRow').style.display=(fam=='tropical'||fam=='hurricane')?'block':'none';$h('iStartT').value=s.start;$h('iEndT').value=s.end;$h('iBand').value=s.band;$h('iConf').value=s.conf;$h('iExpect').value=s.expect;\n  $h('iOverall').innerHTML=lvOpts(s.levels,s.overall);$h('iOverall').onchange=function(){paintSel(this,ICOL);};paintSel($h('iOverall'),ICOL);\n  $h('iRows').innerHTML=s.rows.map(function(r,k){return '<div class=\"card\"><div class=\"t\">'+r.name+'</div><div class=\"g2\"><div><select id=\"iR'+k+'_lv\" onchange=\"paintSel(this,ICOL);iAuto()\">'+lvOpts(s.levels,r.level)+'</select></div><div style=\"flex:1.5\"><input id=\"iR'+k+'_det\" maxlength=\"34\"></div></div><div class=\"hint2\" id=\"iR'+k+'_src\"></div></div>';}).join('');\n  s.rows.forEach(function(r,k){$h('iR'+k+'_det').value=r.detail;paintSel($h('iR'+k+'_lv'),ICOL);});\n  hmsg('iMsg','Set the storm\u2019s start and end, then Fill from NWS.');\n }).bwiState(fam);\n}\nfunction iAuto(){var m=0;I.rows.forEach(function(r,k){m=Math.max(m,+$h('iR'+k+'_lv').value);});$h('iOverall').value=m;paintSel($h('iOverall'),ICOL);}\nfunction iReady(){if(I&&I.found&&I.fam===$h('iFam').value)return true;hmsg('iMsg','The '+$h('iFam').options[$h('iFam').selectedIndex].text+' slide is still loading. Try again in a second.',true);return false;}\nfunction iFill(){\n if(!iReady())return;var fam=I.fam;\n hmsg('iMsg','Getting the NWS forecast, alerts'+($h('iFam').value=='winter'?'':' and SPC outlook')+'...');\n google.script.run.withFailureHandler(function(e){hmsg('iMsg','Error: '+e.message,true);}).withSuccessHandler(function(r){\n  if(!I||I.fam!==fam)return;\n  r.rows.forEach(function(x,k){$h('iR'+k+'_lv').value=x.level;paintSel($h('iR'+k+'_lv'),ICOL);$h('iR'+k+'_det').value=x.detail;});\n  $h('iOverall').value=r.overall;paintSel($h('iOverall'),ICOL);$h('iExpect').value=r.expect;$h('iBand').value=r.band;$h('iSrc').textContent=r.src;\n  hmsg('iMsg',(r.notes.length?r.notes.join(' ')+' ':'')+'Filled from the NWS. Check the levels and wording, then Apply.',r.notes.length>0);\n }).bwiNws($h('iFam').value,$h('iStartT').value,$h('iEndT').value);\n}\nfunction iApply(){\n if(!iReady())return;\n var d={event:$h('iEvent').value.trim(),band:$h('iBand').value.trim(),overall:+$h('iOverall').value,expect:$h('iExpect').value,conf:$h('iConf').value,rows:[]};\n I.rows.forEach(function(r,k){d.rows.push({level:+$h('iR'+k+'_lv').value,detail:$h('iR'+k+'_det').value.trim()});});\n hmsg('iMsg','Updating the slide...');\n google.script.run.withFailureHandler(function(e){hmsg('iMsg','Error: '+e.message,true);}).withSuccessHandler(function(){hmsg('iMsg','Done! The '+I.title+' is updated.');}).bwiApply($h('iFam').value,d);\n}\n// ---------------- Heat / Cold risk\nvar RK=null,RS=null,RCOL={heat:['#9BD3A4','#F2C94C','#F08C3A','#E5484D','#C2338F'],cold:['#C8E6FF','#7FC3F0','#3E8EDE','#6A55D6','#B03BC9']};\nvar RKEY={heat:'Heat index: Little under 90\u00b0 \u00b7 Minor 90\u201394\u00b0 \u00b7 Moderate 95\u201399\u00b0 \u00b7 Major 100\u2013104\u00b0 \u00b7 Extreme 105\u00b0+. One level higher when the overnight low stays 75\u00b0 or warmer.',\n cold:'Wind chill: Little above 10\u00b0 \u00b7 Minor 10\u00b0 to 0\u00b0 \u00b7 Moderate 0\u00b0 to \u221210\u00b0 \u00b7 Major \u221210\u00b0 to \u221220\u00b0 \u00b7 Extreme below \u221220\u00b0.'};\nfunction rStart(kind){\n RK=kind;$h('rTitle').textContent=kind=='heat'?'Heat Risk':'Cold Risk';$h('rKey').textContent=RKEY[kind];hmsg('rMsg','Loading...');\n google.script.run.withFailureHandler(function(e){hmsg('rMsg','Error: '+e.message,true);}).withSuccessHandler(function(s){\n  RS=s;if(!s.found){hmsg('rMsg','Could not find the '+(kind=='heat'?'Heat':'Cold')+' Risk slide in this presentation.',true);return;}\n  $h('rStart').innerHTML=s.starts.map(function(d){return '<option value=\"'+d.iso+'\">'+d.label+'</option>';}).join('');\n  var L=kind=='heat'?['High','Heat index','Overnight low']:['Low','Wind chill','Daytime high'];\n  $h('rDays').innerHTML=[0,1,2,3,4].map(function(i){return '<div class=\"card\"><div class=\"t\" id=\"rD'+i+'_t\">Day '+(i+1)+'</div><div class=\"g2\"><div><span class=\"lab\">'+L[0]+'</span><input id=\"rD'+i+'_main\" type=\"number\"></div><div><span class=\"lab\">'+L[1]+'</span><input id=\"rD'+i+'_feels\" type=\"number\"></div><div><span class=\"lab\">'+L[2]+'</span><input id=\"rD'+i+'_night\" type=\"number\"></div></div><span class=\"lab\">Risk</span><select id=\"rD'+i+'_lv\" onchange=\"paintSel(this,RCOL[RK]);rPeakAuto()\">'+lvOpts(s.levels,0)+'</select></div>';}).join('');\n  $h('rPeak').innerHTML=lvOpts(s.levels,0);$h('rPeak').onchange=function(){paintSel(this,RCOL[RK]);};$h('rTips').value=s.tips;\n  hmsg('rMsg','Pick the first day, then Fill from NWS.');\n }).bwrState(kind);\n}\nfunction rPeakAuto(){var m=0;for(var i=0;i<5;i++)m=Math.max(m,+$h('rD'+i+'_lv').value);$h('rPeak').value=m;paintSel($h('rPeak'),RCOL[RK]);}\nfunction rFill(){\n hmsg('rMsg','Getting the NWS forecast...');\n google.script.run.withFailureHandler(function(e){hmsg('rMsg','Error: '+e.message,true);}).withSuccessHandler(function(r){\n  r.days.forEach(function(d,i){$h('rD'+i+'_t').textContent=d.day+' '+d.date;['main','feels','night'].forEach(function(k){$h('rD'+i+'_'+k).value=(d[k]===null||d[k]===undefined)?'':d[k];});\n   $h('rD'+i+'_lv').value=d.level||0;paintSel($h('rD'+i+'_lv'),RCOL[RK]);$h('rD'+i+'_t').dataset.day=d.day;$h('rD'+i+'_t').dataset.date=d.date;});\n  $h('rPeak').value=r.peak;paintSel($h('rPeak'),RCOL[RK]);$h('rWhen').value=r.when;$h('rTips').value=r.tips;$h('rBand').value=r.band;\n  hmsg('rMsg','Filled from the NWS. Levels follow the criteria below; change any you disagree with, then Apply.');\n }).bwrNws(RK,$h('rStart').value);\n}\nfunction rApply(){\n var d={peak:+$h('rPeak').value,when:$h('rWhen').value.trim(),tips:$h('rTips').value,band:$h('rBand').value.trim(),days:[]};\n for(var i=0;i<5;i++){var t=$h('rD'+i+'_t');d.days.push({day:t.dataset.day||'',date:t.dataset.date||'',main:$h('rD'+i+'_main').value,feels:$h('rD'+i+'_feels').value,night:$h('rD'+i+'_night').value,level:+$h('rD'+i+'_lv').value});}\n hmsg('rMsg','Updating the slide...');\n google.script.run.withFailureHandler(function(e){hmsg('rMsg','Error: '+e.message,true);}).withSuccessHandler(function(){hmsg('rMsg','Done! The '+(RK=='heat'?'Heat':'Cold')+' Risk graphic is updated.');}).bwrApply(RK,d);\n}\n\n// ---------------- Snow type\nfunction sStart(){\n hmsg('sMsg','Loading...');\n google.script.run.withFailureHandler(function(e){hmsg('sMsg','Error: '+e.message,true);}).withSuccessHandler(function(s){\n  if(!s.found){hmsg('sMsg','Could not find the Snow Type slide in this presentation.',true);return;}\n  $h('sType').innerHTML=s.types.map(function(t,i){return '<option value=\"'+i+'\"'+(i==s.type?' selected':'')+'>'+t+'</option>';}).join('');\n  $h('sStartT').value=s.start;$h('sEndT').value=s.end;$h('sWhy').value=s.why;$h('sAmount').value=s.amount;$h('sBand').value=s.band;\n  hmsg('sMsg','Set when the snow starts and ends, then Fill from NWS.');\n }).bwsState();\n}\nfunction sFill(){\n hmsg('sMsg','Getting the NWS forecast...');\n google.script.run.withFailureHandler(function(e){hmsg('sMsg','Error: '+e.message,true);}).withSuccessHandler(function(r){\n  if(r.type===undefined){hmsg('sMsg',r.notes.join(' '),true);return;}\n  $h('sType').value=r.type;$h('sWhy').value=r.why;$h('sAmount').value=r.amount;$h('sBand').value=r.band;$h('sSrc').textContent=r.src;\n  hmsg('sMsg','Filled from the NWS. Check it, then Apply.');\n }).bwsNws($h('sStartT').value,$h('sEndT').value);\n}\nfunction sApply(){\n var d={type:+$h('sType').value,why:$h('sWhy').value.trim(),amount:$h('sAmount').value.trim(),band:$h('sBand').value.trim()};\n hmsg('sMsg','Updating the slide...');\n google.script.run.withFailureHandler(function(e){hmsg('sMsg','Error: '+e.message,true);}).withSuccessHandler(function(){hmsg('sMsg','Done! The Snow Type graphic is updated.');}).bwsApply(d);\n}\n// ---------------- Graduation / first day of school\nvar GK=null,GS=null,GC=null;\nvar GCHIPS=[['good','Looks good'],['watch','Watch the radar'],['inside','Likely moves inside'],['indoor','Indoor ceremony'],['far','Check back soon']];\nfunction gStart(k){\n GK=k;$h('gTitle').textContent=k=='grad'?'Graduation Forecast':'First Day of School';$h('gFd').style.display=k=='fd'?'flex':'none';$h('gCards').innerHTML='';\n $h('gHint').textContent=k=='grad'?'Enter each ceremony date and time. Uncheck Outdoors for indoor ceremonies. Past dates show \u201cForecast complete.\u201d':'Enter each town\u2019s first day. Past dates show \u201cForecast complete.\u201d';\n hmsg('gMsg','Loading...');\n google.script.run.withFailureHandler(function(e){hmsg('gMsg','Error: '+e.message,true);}).withSuccessHandler(function(s){\n  GS=s;if(!s.found){hmsg('gMsg','Could not find that slide in this presentation.',true);return;}\n  var hrs='';for(var h=5;h<=17;h++)hrs+='<option value=\"'+h+'\">'+((h%12)||12)+(h<12?' AM':' PM')+'</option>';$h('gAm').innerHTML=hrs;$h('gPm').innerHTML=hrs;$h('gAm').value=s.saved.am||7;$h('gPm').value=s.saved.pm||14;$h('gStatus').value=s.saved.status||'Preliminary';\n  $h('gSetup').innerHTML=s.schools.map(function(sc,i){var t=s.saved.towns[i]||{};\n   return '<div class=\"card\"><div class=\"t\" style=\"border-left:6px solid #'+sc.color+';padding-left:6px\">'+sc.town+'</div><div class=\"g2\"><div><span class=\"lab\">Date</span><input type=\"date\" id=\"gD'+i+'\" value=\"'+(t.date||'')+'\"></div>'+\n    (k=='grad'?'<div><span class=\"lab\">Time</span><input type=\"time\" id=\"gT'+i+'\" value=\"'+(t.time||'18:00')+'\"></div></div><label class=\"hint2\"><input type=\"checkbox\" id=\"gO'+i+'\"'+(t.outdoor!==false?' checked':'')+'> Outdoors</label>':'</div>')+'</div>';}).join('');\n  hmsg('gMsg','Set the dates, then Fill from NWS.');\n }).bwsSchoolState(k);\n}\nfunction gCfg(){var c={towns:[],am:+$h('gAm').value,pm:+$h('gPm').value,status:$h('gStatus').value};\n GS.schools.forEach(function(sc,i){var t={date:$h('gD'+i).value};if(GK=='grad'){t.time=$h('gT'+i).value||'18:00';t.outdoor=$h('gO'+i).checked;}c.towns.push(t);});return c;}\nfunction gFill(){\n hmsg('gMsg','Getting the NWS forecast for all five schools...');\n google.script.run.withFailureHandler(function(e){hmsg('gMsg','Error: '+e.message,true);}).withSuccessHandler(function(r){GC=r;gDraw();hmsg('gMsg','Filled from the NWS. Check each town, then Apply.');}).bwsSchoolNws(GK,gCfg());\n}\nfunction gDraw(){\n $h('gCards').innerHTML=GC.map(function(c,i){var sc=GS.schools[i],h='<div class=\"card\"><div class=\"t\" style=\"border-left:6px solid #'+sc.color+';padding-left:6px\">'+sc.town+' \u00b7 '+(c.state=='done'?'complete \u2713':c.state=='far'?'first forecast '+(c.first||'').slice(5).replace('-','/'):'forecast')+'</div>';\n  if(c.state=='fc'){\n   h+='<div class=\"g2\"><div style=\"flex:1.6\"><span class=\"lab\">Icon</span><select id=\"gI'+i+'\">'+optList(GS.icons,c.icon)+'</select></div>';\n   if(GK=='grad') h+='<div><span class=\"lab\">Temp</span><input id=\"gTe'+i+'\" value=\"'+(c.temp==null?'':c.temp)+'\"></div><div><span class=\"lab\">Rain %</span><input id=\"gP'+i+'\" value=\"'+(c.pop||0)+'\"></div></div><span class=\"lab\">Outdoors</span><select id=\"gC'+i+'\">'+GCHIPS.map(function(x){return '<option value=\"'+x[0]+'\"'+(x[0]==c.chip?' selected':'')+'>'+x[1]+'</option>';}).join('')+'</select>';\n   else h+='<div><span class=\"lab\">Bus</span><input id=\"gA'+i+'\" value=\"'+(c.am==null?'':c.am)+'\"></div><div><span class=\"lab\">Dismiss</span><input id=\"gB'+i+'\" value=\"'+(c.pm==null?'':c.pm)+'\"></div></div><span class=\"lab\">Tag</span><input id=\"gG'+i+'\" maxlength=\"20\" value=\"'+(c.tag||'')+'\">';\n   h+='<span class=\"lab\">Summary</span><textarea id=\"gS'+i+'\" maxlength=\"90\">'+(c.summary||'')+'</textarea><div class=\"hint2\">'+(c.src||'')+'</div>';\n  }\n  return h+'</div>';}).join('');\n}\nfunction gApply(){\n if(!GC){hmsg('gMsg','Fill from NWS first.',true);return;}\n var cards=GC.map(function(c,i){var o={state:c.state,hourly:c.hourly,first:c.first};if(c.state!='fc')return o;o.icon=$h('gI'+i).value;o.summary=$h('gS'+i).value.trim();\n  if(GK=='grad'){o.temp=$h('gTe'+i).value;o.pop=$h('gP'+i).value;o.chip=$h('gC'+i).value;}else{o.am=$h('gA'+i).value;o.pm=$h('gB'+i).value;o.tag=$h('gG'+i).value.trim().toUpperCase();}return o;});\n hmsg('gMsg','Updating the slide...');\n google.script.run.withFailureHandler(function(e){hmsg('gMsg','Error: '+e.message,true);}).withSuccessHandler(function(){hmsg('gMsg','Done! The slide is updated.');}).bwsSchoolApply(GK,gCfg(),cards);\n}\n// ---------------- Air quality\nvar QS=null,QR=null,QBR=[0,50,100,150,200,300,500];\nfunction qCatOf(a){a=+a;for(var k=0;k<6;k++)if(a<=QBR[k+1])return k;return 5;}\nfunction qStart(){\n hmsg('qMsg','Loading...');\n google.script.run.withFailureHandler(function(e){hmsg('qMsg','Error: '+e.message,true);}).withSuccessHandler(function(s){\n  QS=s;if(!s.found){hmsg('qMsg','Could not find the Air Quality slide in this presentation.',true);return;}\n  $h('qKeyHint').textContent=s.hasKey?'AirNow key saved: using the official forecast.':'No AirNow key yet: using the automatic model estimate.';\n  $h('qCat').innerHTML=s.cats.map(function(c,i){return '<option value=\"'+i+'\">'+c+'</option>';}).join('');\n  $h('qThreat').innerHTML=s.threats.map(function(t){return '<option>'+t+'</option>';}).join('');\n  hmsg('qMsg','Click Get the forecast.');\n }).bwqState();\n}\nfunction qSaveKey(){google.script.run.withSuccessHandler(function(h){$h('qKey').value='';$h('qKeyHint').textContent=h?'AirNow key saved: using the official forecast.':'Key removed: using the model estimate.';}).bwqSaveKey($h('qKey').value.trim());}\nfunction qFill(){\n hmsg('qMsg','Getting the air quality forecast...');\n google.script.run.withFailureHandler(function(e){hmsg('qMsg','Error: '+e.message,true);}).withSuccessHandler(function(r){\n  QR=r;if(!r.days.length){hmsg('qMsg','No forecast came back. Try again later.',true);return;}\n  $h('qDay').innerHTML=r.days.map(function(d,i){return '<option value=\"'+i+'\">'+d.date+' \u00b7 AQI '+d.aqi+'</option>';}).join('');\n  var now=new Date();$h('qDay').value=(now.getHours()>=15&&r.days.length>1)?1:0;\n  $h('qForm').style.display='block';qPick();\n  hmsg('qMsg',(r.source=='airnow'?'Official AirNow forecast. ':'Model estimate. ')+r.notes.join(' ')+' Check it, then Apply.');\n }).bwqFetch('auto');\n}\nfunction qPick(){var i=+$h('qDay').value,d=QR.days[i];$h('qAqi').value=d.aqi;$h('qCat').value=d.cat;$h('qThreat').value=d.threat;$h('qMsgTxt').value=d.msg;\n var nx=QR.days.slice(i+1,i+3);$h('qNext').textContent='Next days on the slide: '+(nx.length?nx.map(function(n){return n.date.slice(5)+' AQI '+n.aqi;}).join(' \u00b7 '):'none yet');\n $h('qDisc').textContent=d.discussion?('Forecaster note: '+d.discussion):'';}\nfunction qAuto(){var a=$h('qAqi').value;if(a==='')return;var k=qCatOf(a);if(+$h('qCat').value!==k){$h('qCat').value=k;}}\nfunction qApply(){\n if(!QR){hmsg('qMsg','Get the forecast first.',true);return;}\n var i=+$h('qDay').value,d=QR.days[i];\n var data={date:d.date,aqi:+$h('qAqi').value,cat:+$h('qCat').value,threat:$h('qThreat').value,msg:$h('qMsgTxt').value.trim(),source:QR.source,next:QR.days.slice(i+1,i+3)};\n while(data.next.length<2)data.next.push({date:'',aqi:''});\n hmsg('qMsg','Updating the slide...');\n google.script.run.withFailureHandler(function(e){hmsg('qMsg','Error: '+e.message,true);}).withSuccessHandler(function(){hmsg('qMsg','Done! The Air Quality graphic is updated.');}).bwqApply(data);\n}\n// ---------------- Month in review\nvar MO=null;\nfunction mStart(){\n hmsg('mMsg','Loading...');\n google.script.run.withFailureHandler(function(e){hmsg('mMsg','Error: '+e.message,true);}).withSuccessHandler(function(s){\n  $h('mMonth').innerHTML=s.names.map(function(n,i){return '<option value=\"'+(i+1)+'\"'+(s.has[i+1]?'':' disabled')+'>'+n+(s.has[i+1]?'':' (no slide)')+'</option>';}).join('');\n  $h('mMonth').value=s.month;$h('mYear').value=s.year;hmsg('mMsg','Last month is picked. Click Get the numbers.');\n }).bwmState();\n}\nfunction mFill(){\n hmsg('mMsg','Getting the NOAA numbers (about 10 seconds)...');$h('mForm').style.display='none';\n google.script.run.withFailureHandler(function(e){hmsg('mMsg','Error: '+e.message,true);}).withSuccessHandler(function(o){\n  MO=o;var t=o.text;$h('mHead').value=t.head;\n  $h('mPrev').innerHTML='<b>'+t.title+'</b><br>'+t.tiles.map(function(x){return x[0].charAt(0)+x[0].slice(1).toLowerCase()+': <b>'+x[1]+'</b> ('+x[2]+')';}).join('<br>')+'<br>'+t.facts.map(function(x){return x[0]+': '+x[1];}).join('<br>')+\n   (o.gaps?'<br><i>'+o.gaps+' day(s) of Tweed temps were missing and filled from Bridgeport.</i>':'')+(o.pgaps?'<br><i>'+o.pgaps+' day(s) had no Guilford rain report (counted as 0).</i>':'');\n  $h('mForm').style.display='block';hmsg('mMsg','Check it, edit the headline if you want, then Apply.');\n }).bwmCompute(+$h('mYear').value,+$h('mMonth').value);\n}\nfunction mApply(){\n if(!MO){hmsg('mMsg','Get the numbers first.',true);return;}\n MO.text.head=$h('mHead').value.trim()||MO.text.head;hmsg('mMsg','Updating the slide...');\n google.script.run.withFailureHandler(function(e){hmsg('mMsg','Error: '+e.message,true);}).withSuccessHandler(function(){hmsg('mMsg','Done! The '+MO.name+' slide is updated.');}).bwmApply(MO);\n}\n// ---------------- Year in review\nvar YO=null;\nfunction yStart(){google.script.run.withSuccessHandler(function(s){$h('yYear').value=s.year;hmsg('yMsg',s.found?'Last year is picked. Click Get the numbers.':'Could not find the Year in Review slide.',!s.found);}).bwyState();}\nfunction yFill(){\n hmsg('yMsg','Getting a whole year of NOAA numbers (about 15 seconds)...');$h('yForm').style.display='none';\n google.script.run.withFailureHandler(function(e){hmsg('yMsg','Error: '+e.message,true);}).withSuccessHandler(function(o){\n  YO=o;$h('yHead').value=o.head;\n  $h('yPrev').innerHTML=o.tiles.map(function(x){return x[0].charAt(0)+x[0].slice(1).toLowerCase()+': <b>'+x[1]+'</b> ('+x[2]+')';}).join('<br>')+'<br>'+o.facts.map(function(x){return x[0]+': '+x[1];}).join('<br>')+\n   (o.gaps?'<br><i>'+o.gaps+' day(s) of Tweed temps were filled from Bridgeport.</i>':'')+(o.pgaps?'<br><i>'+o.pgaps+' day(s) had no Guilford rain report.</i>':'');\n  $h('yForm').style.display='block';hmsg('yMsg',(o.note?o.note+' ':'')+'Check it, edit the headline if you want, then Apply.',!!o.note);\n }).bwyCompute(+$h('yYear').value);\n}\nfunction yApply(){\n if(!YO){hmsg('yMsg','Get the numbers first.',true);return;}\n YO.head=$h('yHead').value.trim()||YO.head;hmsg('yMsg','Updating the slide...');\n google.script.run.withFailureHandler(function(e){hmsg('yMsg','Error: '+e.message,true);}).withSuccessHandler(function(){hmsg('yMsg','Done! The Year in Review slide is updated.');}).bwyApply(YO);\n}\n// ---------------- Winter storm analysis\nvar WREPS=[],WAC_MANUAL=false,WSC_MANUAL=false,WMON=['Jan.','Feb.','March','April','May','June','July','Aug.','Sept.','Oct.','Nov.','Dec.'];\nfunction wParse(s){s=String(s||'').replace(/[\\u201C\\u201D\"\\u2033]/g,'').replace(/\\u2013|\\u2014/g,'-');if(/dust|trace|coat/i.test(s))return{lo:0.1,hi:0.5};var m=/(\\d+(?:\\.\\d+)?)\\s*(?:-|to)\\s*(\\d+(?:\\.\\d+)?)/i.exec(s);if(m)return{lo:+m[1],hi:+m[2]};m=/(\\d+(?:\\.\\d+)?)/.exec(s);return m?{lo:+m[1],hi:+m[1]}:null;}\nfunction wRound(v){return v<2?Math.round(v*2)/2:Math.round(v);}\nfunction wRange(lo,hi){var a=wRound(lo),b=wRound(hi);if(a<0.5&&b<0.5)return 'Dusting';return a===b?String(a):a+'-'+b;}\nfunction wScoreOf(f,a){var fm=Math.max(0.25,(f.lo+f.hi)/2),am=Math.max(0.25,(a.lo+a.hi)/2),s=10-8.5*Math.abs(Math.log(am/fm));if(am>=f.lo&&am<=f.hi)s=Math.max(s,8);if(a.lo>=f.lo&&a.hi<=f.hi)s=Math.max(s,9);return Math.max(1,Math.min(10,Math.round(s)));}\nfunction wWord(s){return ['','poor','poor','poor','fair','fair','good','good','great','great','nailed it'][s];}\nfunction wDateTxt(a,b){if(!a)return '';var A=a.split('-').map(Number),B=(b||a).split('-').map(Number);if(a==b||!b)return WMON[A[1]-1]+' '+A[2]+', '+A[0];if(A[1]==B[1]&&A[0]==B[0])return WMON[A[1]-1]+' '+A[2]+'\\u2013'+B[2]+', '+A[0];return WMON[A[1]-1]+' '+A[2]+' \\u2013 '+WMON[B[1]-1]+' '+B[2]+', '+B[0];}\nfunction wStart(){WREPS=[];WAC_MANUAL=false;WSC_MANUAL=false;$h('wList').style.display='none';\n google.script.run.withSuccessHandler(function(s){\n  if(!s.found){hmsg('wMsg','Could not find the Winter Storm Analysis slide.',true);return;}\n  $h('wStart').value=s.start;$h('wEnd').value=s.end;$h('wFc').value=s.fc.replace(/[\\u2033\"]/g,'');$h('wAc').value=s.ac.replace(/[\\u2033\"]/g,'');$h('wDate').value=s.date;\n  $h('wHap').value=s.happened;$h('wRight').value=s.right.join('\\n');$h('wMiss').value=s.missed.join('\\n');$h('wScore').value=s.score;\n  hmsg('wMsg','Pick the storm dates and click Get snowfall reports (or just edit the text and Apply).');wCalc();\n }).bwwsaState();}\nfunction wGet(){var a=$h('wStart').value,b=$h('wEnd').value;if(!a||!b){hmsg('wMsg','Pick both dates.',true);return;}\n hmsg('wMsg','Getting snowfall reports across the region...');\n google.script.run.withFailureHandler(function(e){hmsg('wMsg','Error: '+e.message,true);}).withSuccessHandler(function(r){\n  WREPS=r.reps;WAC_MANUAL=false;$h('wDate').value=wDateTxt(a,b);\n  if(!WREPS.length){$h('wList').style.display='none';hmsg('wMsg','No snowfall reports found in the region for those dates ('+r.notes+'). Type the actual amount.',true);return;}\n  $h('wList').innerHTML=WREPS.map(function(p,i){return '<label style=\"display:block\"><input type=\"checkbox\" id=\"wr'+i+'\" '+(p.use?'checked':'')+' onchange=\"WAC_MANUAL=false;wCalc()\"> <b>'+p.v.toFixed(1)+'\\u2033</b> '+p.name+' <span style=\"color:#7a8aa8\">\u00b7 '+p.town+' \u00b7 '+p.src+'</span></label>';}).join('');\n  $h('wList').style.display='block';hmsg('wMsg',r.notes+'. Untick any report that looks wrong.');wCalc();\n }).bwsCompute(a,b);}\nfunction wActual(){var v=[];WREPS.forEach(function(p,i){if($h('wr'+i)&&$h('wr'+i).checked)v.push(p.v);});return v.length?{lo:Math.min.apply(null,v),hi:Math.max.apply(null,v),n:v.length}:null;}\nfunction wCalc(){var R=wActual();if(R&&!WAC_MANUAL)$h('wAc').value=wRange(R.lo,R.hi);\n var f=wParse($h('wFc').value),a=WAC_MANUAL||!R?wParse($h('wAc').value):R;\n if(f&&a){var s=wScoreOf(f,a);$h('wSug').textContent='Suggested: '+s+' ('+wWord(s)+')';if(!WSC_MANUAL)$h('wScore').value=s;}else $h('wSug').textContent='';}\nfunction wApply(){var R=wActual(),lines=function(id){return $h(id).value.split('\\n').map(function(x){return x.replace(/^\\s*[\\u2022\\-\\*]\\s*/,'').trim();}).filter(String);};\n var o={date:$h('wDate').value.trim(),fc:$h('wFc').value,ac:$h('wAc').value,happened:$h('wHap').value.trim(),right:lines('wRight'),missed:lines('wMiss'),score:+$h('wScore').value};\n if(R&&!WAC_MANUAL){o.acLo=R.lo;o.acHi=R.hi;o.acNote='Reports '+R.lo.toFixed(1)+'\\u2013'+R.hi.toFixed(1)+'\\u2033 \\u00b7 '+R.n+' report'+(R.n>1?'s':'');}\n hmsg('wMsg','Updating the slide...');\n google.script.run.withFailureHandler(function(e){hmsg('wMsg','Error: '+e.message,true);}).withSuccessHandler(function(){hmsg('wMsg','Done! The Winter Storm Analysis slide is updated.');}).bwwsaApply(o);}\n// ---------------- Seasonal averages\nvar SA=null;\nfunction aStart(pref){\n hmsg('aMsg','Loading...');\n google.script.run.withFailureHandler(function(e){hmsg('aMsg','Error: '+e.message,true);}).withSuccessHandler(function(s){\n  SA=s;$h('aSeason').innerHTML=s.seasons.map(function(x){return '<option value=\"'+x.key+'\"'+(s.has[x.key]?'':' disabled')+'>'+x.name+(s.has[x.key]?'':' (no slide)')+'</option>';}).join('');\n  $h('aSeason').value=pref||s.season;$h('aYear').value=s.year;aCalc();\n }).bwaState();\n}\nfunction aCalc(){\n var k=$h('aSeason').value,y=+$h('aYear').value;if(!k||!y)return;\n hmsg('aMsg','Working it out...');\n google.script.run.withFailureHandler(function(e){hmsg('aMsg','Error: '+e.message,true);}).withSuccessHandler(function(c){\n  var h='<b>'+c.title+'</b> \u00b7 '+c.range+'<br>';\n  c.rows.forEach(function(r){h+='<b>'+r.label+'</b> ('+r.date+'): '+r.high+'\u00b0 / '+r.low+'\u00b0 \u00b7 '+r.rise+' \u2013 '+r.set+' \u00b7 '+r.daylight+'<br>';});\n  c.tiles.forEach(function(t){h+=t.label.charAt(0)+t.label.slice(1).toLowerCase()+': <b>'+t.value+'</b><br>';});\n  $h('aPrev').innerHTML=h;hmsg('aMsg','Check it, then Apply.');\n }).bwaCompute(k,y);\n}\nfunction aApply(){\n var k=$h('aSeason').value,y=+$h('aYear').value;hmsg('aMsg','Updating the slide...');\n google.script.run.withFailureHandler(function(e){hmsg('aMsg','Error: '+e.message,true);}).withSuccessHandler(function(c){hmsg('aMsg','Done! The '+c.name+' slide is updated.');}).bwaApply(k,y);\n}\n// ---------------- start\nif(START_KIND){go(START_KIND);}else{home();}\n</script>\n\n</body></html>\n";

// ================================================================ shared forecast helpers (same as the 7-day script)
var BW7_TZ = 'America/New_York';
var BW7_WIND = [   // name, lowest gust (mph), pill color
  ['Calm Winds', 0, 'C8D8FF'], ['Small Breeze', 8, 'CFEACF'], ['Moderate Breeze', 17, '98C888'], ['Moderate Winds', 25, 'F2C94C'],
  ['Strong Winds', 36, 'EE9650'], ['Extreme Winds', 59, 'E86A6A'], ['Hurricane Winds', 74, 'A68FE0']];
var BW7_PRECIP = /Rain|Snow|Showers|Flurries|TStorms|Wintry|Freezing|Sleet|Blizzard|Tropical/;
var BW7_DN = { Sunny: 'Clear', Mostly_Sunny: 'Mostly_Clear', Partly_Cloudy: 'Partly_Cloudy_Night', Mostly_Cloudy: 'Mostly_Cloudy_Night' };
function bw7Date_(iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
function bw7Iso_(d) { return Utilities.formatDate(d, BW7_TZ, 'yyyy-MM-dd'); }
function bw7AddDays_(iso, n) { return bw7Iso_(new Date(bw7Date_(iso).getTime() + n * 86400000)); }
function bw7Dur_(s) {   // ISO 8601 duration -> hours
  var m = /P(?:(\d+)D)?(?:T(?:(\d+)H)?)?/.exec(s || ''); return m ? (+(m[1] || 0)) * 24 + (+(m[2] || 0)) : 1;
}
function bw7GustDay_(grid, iso) {   // highest gust (mph) from 6 AM that day to 6 AM the next morning
  var vals = grid.properties && grid.properties.windGust && grid.properties.windGust.values; if (!vals || !vals.length) return null;
  var uom = String(grid.properties.windGust.uom || ''), k = /km_h/.test(uom) ? 0.621371 : (/m_s/.test(uom) ? 2.23694 : 1);
  var d = bw7Date_(iso), t0 = new Date(Utilities.formatDate(d, BW7_TZ, "yyyy-MM-dd'T'06:00:00XXX")).getTime(), t1 = t0 + 24 * 3600000, best = null;
  vals.forEach(function (v) {
    var parts = String(v.validTime).split('/'), s = new Date(parts[0]).getTime(), e = s + bw7Dur_(parts[1]) * 3600000;
    if (e > t0 && s < t1 && v.value !== null) { var mph = v.value * k; if (best === null || mph > best) best = mph; }
  });
  return best === null ? null : Math.round(best);
}
function bw7WindLevel_(g) { var n = BW7_WIND[0][0]; BW7_WIND.forEach(function (w) { if (g >= w[1]) n = w[0]; }); return n; }
function bw7Icon_(p, isDay) { return bw7DN_(bw7IconRaw_(p, isDay), isDay); }
function bw7IconRaw_(p, isDay) {
  var s = String(p.shortForecast || '').toLowerCase(), pop = (p.probabilityOfPrecipitation && p.probabilityOfPrecipitation.value) || 0;
  var parts = s.split(' then '), wet = null, broken = false;
  var WET = /rain|shower|drizzle|snow|flurr|sleet|thunder|t-storm|freezing|ice|blizzard|hurricane|tropical/, MAYBE = /chance|slight|isolated|scattered|patchy/;
  parts.forEach(function (x) { if (WET.test(x)) { if (!wet || (MAYBE.test(wet) && !MAYBE.test(x))) wet = x; } else if (/sunny|clear|partly/.test(x)) broken = true; });   // "slight chance rain then rain" goes by "rain"
  var v = isDay ? '_Day' : '_Night';
  if (wet) {
    var light = /chance|slight|isolated|scattered|patchy/.test(wet) || pop < 50 || broken, sfx = light ? v : '';
    if (/hurricane|tropical/.test(wet)) return 'Tropical_System';
    if (/blizzard|blowing snow/.test(wet)) return 'Blizzard';
    if (/heavy snow/.test(wet)) return 'Heavy_Snow';
    if (/freezing/.test(wet) || (/\bice\b/.test(wet) && !/ice pellets/.test(wet))) return 'Freezing_Rain';
    // sleet (ice pellets) on its own gets the Sleet icon; mixed with rain or snow, it's a wintry mix
    if (/sleet|ice pellets/.test(wet) && !/snow|rain|shower/.test(wet)) return 'Sleet' + sfx;
    if ((/snow/.test(wet) && /rain|sleet|ice pellets/.test(wet)) || /sleet|ice pellets/.test(wet)) return 'Wintry_Mix' + sfx;
    if (/flurr/.test(wet)) return 'Flurries' + sfx;
    if (/snow/.test(wet)) return 'Snow' + sfx;
    if (/thunder|t-storm/.test(wet)) return (pop >= 50 && /shower|rain/.test(wet) ? 'TStorms_and_Rain' : 'TStorms') + sfx;
    if (/heavy rain/.test(wet)) return 'Heavy_Rain';
    if (/shower|drizzle/.test(wet)) return 'Showers' + sfx;
    return 'Rain' + sfx;
  }
  if (/fog/.test(s) && !/patchy/.test(s)) return 'Fog';
  if (/smoke|haze/.test(s)) return 'Smoke';
  var last = parts[parts.length - 1];
  if (/mostly sunny|mostly clear/.test(last)) return isDay ? 'Mostly_Sunny' : 'Mostly_Clear';
  if (/partly/.test(last)) return isDay ? 'Partly_Cloudy' : 'Partly_Cloudy_Night';
  if (/mostly cloudy/.test(last)) return isDay ? 'Mostly_Cloudy' : 'Mostly_Cloudy_Night';
  if (/cloudy|overcast/.test(last)) return 'Cloudy';
  if (/sunny/.test(last)) return 'Sunny';
  if (/clear/.test(last)) return isDay ? 'Sunny' : 'Clear';
  if (/fog/.test(s)) return 'Fog';
  return isDay ? 'Partly_Cloudy' : 'Partly_Cloudy_Night';
}
function bw7DN_(icon, isDay) {
  if (!icon) return icon;
  if (isDay) { for (var d in BW7_DN) if (BW7_DN[d] === icon) return d; return icon.replace(/_Night$/, '_Day'); }
  return BW7_DN[icon] || icon.replace(/_Day$/, '_Night');
}
function bw7Phrase_(short) {
  return String(short || '').split(/ then /i).map(function (x) {
    x = x.toLowerCase().replace(/^slight chance (.*)$/, 'slight chance of $1').replace(/^chance (.*)$/, 'chance of $1').replace(/ and /g, ' & ');
    return x;
  }).join(', then ');
}
function bw7Summary_(D, N) {
  var out = '';
  if (D) { out = bw7Phrase_(D.shortForecast); out = out.charAt(0).toUpperCase() + out.slice(1) + '.'; }
  if (N) {
    var ni = bw7Icon_(N, false);
    if (BW7_PRECIP.test(ni)) {
      var noun = /TStorms/.test(ni) ? 'Storms' : /Blizzard/.test(ni) ? 'Blizzard conditions' : /Sleet/.test(ni) ? 'Sleet' : /Wintry/.test(ni) ? 'Wintry mix' : /Freezing/.test(ni) ? 'Freezing rain' : /Flurries/.test(ni) ? 'Flurries' : /Snow/.test(ni) ? 'Snow' : /Showers/.test(ni) ? 'Showers' : 'Rain';
      var chance = /_Night$/.test(ni);
      if (!D || !BW7_PRECIP.test(bw7Icon_(D, true))) out += (out ? ' ' : '') + noun + (chance ? ' possible' : '') + ' at night.';
    } else if (!D) { out = bw7Phrase_(N.shortForecast); out = out.charAt(0).toUpperCase() + out.slice(1) + ' tonight.'; }
  }
  return out;
}
function bw7Txt_(el) { try { return el.asShape().getText().asString().replace(/\n$/, ''); } catch (e) { return ''; } }
function bw7Title_(el) { try { return el.getTitle() || ''; } catch (e) { return ''; } }
function bw7Style_(tr) {
  var len = tr.asString().replace(/\n$/, '').length, st = (len > 0 ? tr.getRange(0, 1) : tr).getTextStyle(), o = {};
  try { o.fam = st.getFontFamily(); o.size = st.getFontSize(); o.bold = st.isBold(); } catch (e) { }
  try { o.hex = st.getForegroundColor().asRgbColor().asHexString(); } catch (e) { }
  try { o.align = tr.getParagraphStyle().getParagraphAlignment(); } catch (e) { }
  return o;
}
function bw7Restyle_(tr, o, color) {
  var ns = tr.getTextStyle();
  if (o.fam) ns.setFontFamily(o.fam); if (o.size) ns.setFontSize(o.size); if (o.bold !== null && o.bold !== undefined) ns.setBold(o.bold);
  if (color || o.hex) ns.setForegroundColor(color || o.hex);
  ns.setBaselineOffset(SlidesApp.TextBaselineOffset.NONE);
  if (o.align) try { tr.getParagraphStyle().setParagraphAlignment(o.align); } catch (e) { }
}
function bw7SetText_(el, t, color) {
  if (!el) return; var tr = el.asShape().getText(), o = bw7Style_(tr);
  tr.setText(t === '' ? ' ' : t); bw7Restyle_(tr, o, color);
}
function bw7SetTemp_(el, v) {
  if (!el) return; var tr = el.asShape().getText(), o = bw7Style_(tr), s = String(v);
  tr.setText(s + '°'); bw7Restyle_(tr, o);
  tr.getRange(s.length, s.length + 1).getTextStyle().setBaselineOffset(SlidesApp.TextBaselineOffset.SUPERSCRIPT);
}
function bw7Tint_(h, a) {
  return '#' + [0, 2, 4].map(function (i) { var v = parseInt(h.substr(i, 2), 16); return ('0' + Math.round(v + (255 - v) * a).toString(16)).slice(-2); }).join('').toUpperCase();
}
function bw7SetWind_(el, name) {
  if (!el) return; var w = BW7_WIND.filter(function (x) { return x[0] === name; })[0]; if (!w) return;
  var sh = el.asShape();
  sh.getFill().setSolidFill('#' + w[2], 0.24);
  try { sh.getBorder().getLineFill().setSolidFill('#' + w[2]); } catch (e) { }
  bw7SetText_(el, name, bw7Tint_(w[2], 0.62));
}
// ---------------------------------------------------------------- icon pack in Google Drive (optional)
// Upload the unzipped icon pack folder (the one holding "static-png-512" and "moon-phases") to Google Drive, then
// Branford Weather > Set icon pack folder, and paste the folder's link (set it once in each presentation). With it set,
// weather icons come from the pack: night icons show that night's actual moon phase, and icons not in the slide
// library yet work too. Anything not in the pack (or with no pack set) still comes from the deck's own bw:src: icons.
var BW_PHASES = ['1-new-moon', '2-waxing-crescent', '3-first-quarter', '4-waxing-gibbous', '5-full-moon', '6-waning-gibbous', '7-last-quarter', '8-waning-crescent'];
var BW_WX_ICONS = /^(Sunny|Clear|Mostly_Sunny|Mostly_Clear|Partly_Cloudy|Partly_Cloudy_Night|Mostly_Cloudy|Mostly_Cloudy_Night|Cloudy|Fog|Smoke|Windy|Tropical_System|Heavy_Rain|Heavy_Snow|Freezing_Rain|Blizzard|(Showers|Rain|TStorms|TStorms_and_Rain|Flurries|Snow|Wintry_Mix|Sleet)(_Day|_Night)?)$/;
function bwIconFolderMenu() {
  var ui = SlidesApp.getUi(), props = PropertiesService.getDocumentProperties(), cur = props.getProperty('bwiconfolder');
  var r = ui.prompt('Icon pack folder', 'Paste the Google Drive link to the icon pack folder (the one with "static-png-512" and "moon-phases" inside).' +
    (cur ? '\n\nCurrently set. Leave blank and press OK to stop using it.' : ''), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var txt = r.getResponseText().trim();
  if (!txt) { props.deleteProperty('bwiconfolder'); ui.alert('Icon pack turned off: icons will come from the deck\'s icon library.'); return; }
  var m = txt.match(/folders\/([\w-]{10,})/) || txt.match(/[?&]id=([\w-]{10,})/) || txt.match(/^([\w-]{20,})$/);
  if (!m) { ui.alert('That doesn\'t look like a Google Drive folder link.'); return; }
  try {
    var f = DriveApp.getFolderById(m[1]), sub = function (n) { var it = f.getFoldersByName(n); return it.hasNext(); };
    if (!sub('static-png-512') || !sub('moon-phases')) { ui.alert('Found the folder "' + f.getName() + '", but it needs the "static-png-512" and "moon-phases" folders from the icon pack inside it.'); return; }
    props.setProperty('bwiconfolder', m[1]);
    ui.alert('Icon pack set: "' + f.getName() + '". Night icons will now show each night\'s moon phase.');
  } catch (e) { ui.alert('Couldn\'t open that folder: ' + e.message); }
}
// the moon's phase on the night of a date (late evening, Branford), as one of the 8 pack folders
function bwMoonFolder_(iso) {
  var p = iso.split('-'), t = Date.UTC(+p[0], +p[1] - 1, +p[2] + 1, 4);   // ~11 PM Eastern
  var ph = ((t - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588853) % 1; if (ph < 0) ph += 1;
  return BW_PHASES[Math.round(ph * 8) % 8];
}
var BW_PACKNAME = { Sunny: 'clear-day', Clear: 'clear-night', Mostly_Sunny: 'mostly-sunny', Mostly_Clear: 'mostly-clear-night', Partly_Cloudy: 'partly-cloudy-day',
  Mostly_Cloudy: 'mostly-cloudy-day', TStorms_and_Rain: 'tstorms-rain', TStorms_and_Rain_Day: 'tstorms-rain-day', TStorms_and_Rain_Night: 'tstorms-rain-night' };
function bwPackName_(icon) { return BW_PACKNAME[icon] || icon.toLowerCase().replace(/_/g, '-'); }
var BW_PACK = null;
function bwPackBlob_(icon, iso, night) {
  if (!icon || !BW_WX_ICONS.test(icon)) return null;   // (only weather icons: other library pictures, like snow tiles, stay in the deck)
  var id = PropertiesService.getDocumentProperties().getProperty('bwiconfolder'); if (!id) return null;
  try {
    if (!BW_PACK || BW_PACK.id !== id) BW_PACK = { id: id, root: DriveApp.getFolderById(id), dirs: {} };
    var dir = function (path) {
      if (BW_PACK.dirs[path] !== undefined) return BW_PACK.dirs[path];
      var f = BW_PACK.root; path.split('/').forEach(function (n) { if (!f) return; var it = f.getFoldersByName(n); f = it.hasNext() ? it.next() : null; });
      return (BW_PACK.dirs[path] = f);
    };
    var file = function (path, name) { var d = dir(path); if (!d) return null; var it = d.getFilesByName(name + '.png'); return it.hasNext() ? it.next().getBlob() : null; };
    var name = bwPackName_(icon);
    // an any-time icon (rain, snow, cloudy...) in a night spot uses its night-shaded twin ("night-rain") when the pack has it
    if (night && !/-(day|night)$/.test(name)) { var nb = file('static-png-512', 'night-' + name); if (nb) return nb; }
    return (/-night$/.test(name) && iso ? file('moon-phases/' + bwMoonFolder_(iso), name) : null) || file('static-png-512', name);
  } catch (e) { return null; }
}
function bw7SetIcon_(idx, key, icon, iso) {
  var el = idx[key]; if (!el || !icon) return;
  var night = /nighticon$|^bw:ny:/.test(key);
  // (night spots: the night-shaded library icon, "Night_Rain", when the library has it)
  var blob = bwPackBlob_(icon, iso, night), src = (night && idx['bw:src:Night_' + icon]) || idx['bw:src:' + icon]; if (!blob && !src) return;
  var asImg = function (x) { return typeof x.asImage === 'function' ? x.asImage() : x; };   // library icons may come back as Image objects
  // copy the icon onto the slide in the old icon's exact spot, then remove the old one.
  // (Replacing the picture's contents in place can leave a broken-image box in Slides.)
  try {
    var page = el.getParentPage(), sl = typeof page.asSlide === 'function' ? page.asSlide() : page;
    var img = sl.insertImage(blob || asImg(src));
    img.setLeft(el.getLeft()).setTop(el.getTop()).setWidth(el.getWidth()).setHeight(el.getHeight());
    try { img.setTitle(icon); img.setDescription(key); } catch (e) { }
    el.remove(); idx[key] = img;
  } catch (err) {
    asImg(el).replace(blob || asImg(src).getBlob());
    try { el.setTitle(icon); el.setDescription(key); } catch (e) { }
  }
}
function bw7At_(iso, hh) { var d = bw7Date_(iso); return new Date(Utilities.formatDate(d, BW7_TZ, "yyyy-MM-dd'T'") + ('0' + hh).slice(-2) + ':00:00' + Utilities.formatDate(d, BW7_TZ, 'XXX')).getTime(); }

// ================================================================ HOLIDAY GRAPHICS (Christmas Forecast + New Year's Midnight Forecast)
var BWX_HOME = { lat: 41.2795, lon: -72.8151 }, BWX_NYC = { lat: 40.7580, lon: -73.9855 };
var BWX_XMAS_MAXW = 554;   // white-Christmas bar width at 100% (pixels on the 1920-wide slide)

function bwxShow_(kind) {
  var html = BW_HTML.replace("var START_KIND=null;", "var START_KIND=" + JSON.stringify(kind || null) + ";");
  SlidesApp.getUi().showSidebar(HtmlService.createHtmlOutput(html).setTitle('Branford Weather'));
}
function bwOpenChooser() { bwxShow_(null); }
function bwOpenTravel() { bwxShow_('travel'); }
function bwOpenXmas() { bwxShow_('xmas'); }
function bwOpenNY() { bwxShow_('ny'); }
function bwOpenImpact() { bwxShow_('imp'); }
function bwOpenHeat() { bwxShow_('heat'); }
function bwOpenCold() { bwxShow_('cold'); }
function bwOpenSnow() { bwxShow_('snow'); }
function bwOpenSeasonal() { bwxShow_('sa'); }
function bwOpenGrad() { bwxShow_('grad'); }
function bwOpenFirstDay() { bwxShow_('fd'); }
function bwOpenAir() { bwxShow_('aq'); }
function bwOpenMonth() { bwxShow_('mr'); }
function bwOpenYear() { bwxShow_('yr'); }
function bwOpenStorm() { bwxShow_('wsa'); }

// what is selected right now (the chooser highlights it)
function bwxWhich() {
  bwIndex_();   // re-tags pieces if their alt text was lost
  var pres = SlidesApp.getActivePresentation(), kind = null, has = { travel: false, xmas: false, ny: false, heat: false, cold: false, snow: false, grad: false, fd: false, aq: false, mr: false, yr: false, wsa: false, 'sa:winter': false, 'sa:spring': false, 'sa:summer': false, 'sa:fall': false, 'imp:winter': false, 'imp:storm': false, 'imp:tropical': false, 'imp:hurricane': false };
  var probe = function (sl) {
    var k = null;
    sl.getPageElements().some(function (el) {
      var d = ''; try { d = el.getDescription() || ''; } catch (e) { }
      var mi = /^bw:imp:(\w+):/.exec(d), ms = /^bw:sa:(\w+):/.exec(d);
      if (d.indexOf('bw:xm:') === 0) k = 'xmas'; else if (d.indexOf('bw:ny:') === 0) k = 'ny'; else if (d.indexOf('bw:pill:') === 0) k = 'travel';
      else if (mi) k = 'imp:' + mi[1]; else if (d.indexOf('bw:heat:') === 0) k = 'heat'; else if (d.indexOf('bw:st:') === 0) k = 'snow'; else if (d.indexOf('bw:cold:') === 0) k = 'cold'; else if (ms) k = 'sa:' + ms[1]; else if (d.indexOf('bw:gr:') === 0) k = 'grad'; else if (d.indexOf('bw:fd:') === 0) k = 'fd'; else if (d.indexOf('bw:aq:') === 0) k = 'aq'; else if (d.indexOf('bw:mr:') === 0) k = 'mr'; else if (d.indexOf('bw:yr:') === 0) k = 'yr'; else if (d.indexOf('bw:wsa:') === 0) k = 'wsa';
      return !!k;
    });
    return k;
  };
  try { var pg = pres.getSelection().getCurrentPage(); if (pg) kind = probe(pg.asSlide()); } catch (e) { }
  pres.getSlides().forEach(function (sl) { var k = probe(sl); if (k) has[k] = true; });
  return { kind: kind, has: has };
}

// ---------------------------------------------------------------- NWS helpers
function bwxGet_(url) {
  for (var t = 0; t < 3; t++) {
    try { var r = UrlFetchApp.fetch(url, { muteHttpExceptions: true, headers: { Accept: 'application/geo+json' } }); if (r.getResponseCode() === 200) return JSON.parse(r.getContentText()); } catch (e) { }
    Utilities.sleep(1200);
  }
  return null;
}
function bwxUrls_(p) {
  var props = PropertiesService.getScriptProperties(), k = 'ptx:' + p.lat + ',' + p.lon, v = props.getProperty(k);
  if (v) return JSON.parse(v);
  var g = bwxGet_('https://api.weather.gov/points/' + p.lat + ',' + p.lon);
  if (!g || !g.properties) throw new Error('Could not reach the NWS (api.weather.gov). Try again in a minute.');
  var o = { fc: g.properties.forecast, hourly: g.properties.forecastHourly, grid: g.properties.forecastGridData }; props.setProperty(k, JSON.stringify(o)); return o;
}
function bwxT_(iso, hh) { return new Date(Utilities.formatDate(bw7Date_(iso), BW7_TZ, "yyyy-MM-dd'T'") + ('0' + hh).slice(-2) + ':00:00' + Utilities.formatDate(bw7Date_(iso), BW7_TZ, 'XXX')).getTime(); }
function bwxHour_(hourly, t) {   // hourly period covering time t
  var ps = (hourly && hourly.properties && hourly.properties.periods) || [];
  for (var i = 0; i < ps.length; i++) { var s = new Date(ps[i].startTime).getTime(), e = new Date(ps[i].endTime).getTime(); if (t >= s && t < e) return ps[i]; }
  return null;
}
function bwxGrid_(grid, field, t0, t1, mode) {   // min / max / first value of a grid field between t0 and t1 (converted to °F, mph or miles)
  var f = grid && grid.properties && grid.properties[field]; if (!f || !f.values) return null;
  var uom = String(f.uom || ''), out = null;
  var conv = function (v) { if (/degC/.test(uom)) return v * 9 / 5 + 32; if (/km_h/.test(uom)) return v * 0.621371; if (/m_s/.test(uom)) return v * 2.23694; if (/:m$/.test(uom)) return v / 1609.34; return v; };
  f.values.forEach(function (v) {
    if (v.value === null) return;
    var parts = String(v.validTime).split('/'), s = new Date(parts[0]).getTime(), e = s + bw7Dur_(parts[1]) * 3600000;
    if (e > t0 && s < Math.max(t1, t0 + 1)) { var x = conv(v.value); if (out === null || (mode === 'min' ? x < out : mode === 'max' ? x > out : false)) out = x; }
  });
  return out === null ? null : out;
}
function bwxIconAt_(p, isDay) { return p ? bw7Icon_(p, isDay) : ''; }
function bwxPrettyWind_(p) { if (!p) return ''; return (p.windDirection || '') + ' ' + String(p.windSpeed || '').replace(' to ', '–'); }
function bwxSunrise_(iso) {   // NOAA sunrise for Branford, returns 'h:mm AM' local
  var d = bw7Date_(iso), N = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 86400000);
  var lat = BWX_HOME.lat, lon = BWX_HOME.lon, g = 2 * Math.PI / 365 * (N - 1);
  var eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  var dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  var r = Math.PI / 180, ha = Math.acos(Math.cos(90.833 * r) / (Math.cos(lat * r) * Math.cos(dec)) - Math.tan(lat * r) * Math.tan(dec)) / r;
  var utcMin = 720 - 4 * (lon + ha) - eq, t = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) + utcMin * 60000;
  return Utilities.formatDate(new Date(t), BW7_TZ, 'h:mm a');
}
function bwxWeekday_(iso, long) { return Utilities.formatDate(bw7Date_(iso), BW7_TZ, long ? 'EEEE' : 'EEE'); }

// ---------------------------------------------------------------- Christmas
function bwxXmasState() {
  var idx = bwIndex_(), y = +Utilities.formatDate(new Date(), BW7_TZ, 'yyyy'); if (Utilities.formatDate(new Date(), BW7_TZ, 'MMdd') > '1226') y++;
  var o = { year: y, found: !!idx['bw:xm:d1:high'], icons: BW.icons, winds: BW7_WIND.map(function (w) { return w[0]; }), days: [] };
  for (var i = 1; i <= 3; i++) {
    var K = 'bw:xm:d' + i + ':';
    o.days.push({ high: (bw7Txt_(idx[K + 'high'] || null).match(/-?\d+/) || [''])[0], low: (bw7Txt_(idx[K + 'low'] || null).match(/-?\d+/) || [''])[0],
      dayIcon: idx[K + 'dayicon'] ? bw7Title_(idx[K + 'dayicon']) : '', nightIcon: idx[K + 'nighticon'] ? bw7Title_(idx[K + 'nighticon']) : '',
      wind: idx[K + 'wind'] ? bw7Txt_(idx[K + 'wind']) : '', summary: idx[K + 'summary'] ? bw7Txt_(idx[K + 'summary']) : '' });
  }
  o.rudolph = /NOT/i.test(bw7Txt_(idx['bw:xm:rudolph:answer'] || null)) ? 'no' : 'yes';
  o.rudolphWhy = bw7Txt_(idx['bw:xm:rudolph:why'] || null);
  o.white = (bw7Txt_(idx['bw:xm:white:pct'] || null).match(/\d+/) || ['0'])[0]; o.whiteWhy = bw7Txt_(idx['bw:xm:white:why'] || null);
  o.santa = {}; ['temperature', 'skies', 'winds', 'visibility'].forEach(function (k) { o.santa[k] = bw7Txt_(idx['bw:xm:santa:' + k] || null); });
  return o;
}
function bwxXmasNws(year) {
  var U = bwxUrls_(BWX_HOME), fc = bwxGet_(U.fc), grid = bwxGet_(U.grid), hourly = bwxGet_(U.hourly), notes = [], out = { days: [] };
  if (!fc) throw new Error('The NWS forecast did not load. Try again in a minute.');
  var per = fc.properties.periods, isos = [year + '-12-24', year + '-12-25', year + '-12-26'];
  isos.forEach(function (iso) {
    var D = null, N = null; per.forEach(function (p) { if (String(p.startTime).substr(0, 10) === iso) { if (p.isDaytime) D = D || p; else N = N || p; } });
    var o = { date: iso };
    if (D) { o.high = D.temperature; o.dayIcon = bw7Icon_(D, true); }
    if (N) { o.low = N.temperature; o.nightIcon = bw7Icon_(N, false); }
    if (D || N) { var g = grid ? bw7GustDay_(grid, iso) : null; if (g !== null) o.wind = bw7WindLevel_(g); o.summary = bw7Summary_(D, N); o.src = [D, N].filter(Boolean).map(function (p) { return p.name + ': ' + p.shortForecast; }).join(' · '); }
    o.N = N; out.days.push(o);
  });
  if (!out.days.some(function (d) { return d.src; })) { notes.push('Christmas is more than 7 days away, so the NWS forecast does not cover it yet (it starts around Dec. 18). Fill in your own for now.'); return { days: [], notes: notes }; }
  // Rudolph: Christmas Eve night
  var EN = out.days[0].N;
  if (EN) {
    var sf = String(EN.shortForecast), sfl = sf.charAt(0) + sf.slice(1).toLowerCase();
    var s = sf.toLowerCase(), wet = BW7_PRECIP.test(bw7Icon_(EN, false)), murky = /fog|cloudy|overcast|haze/.test(s) && !/partly|mostly clear/.test(s);
    out.rudolph = (wet || murky) ? 'yes' : 'no';
    out.rudolphWhy = out.rudolph === 'yes'
      ? (wet ? sfl + ' on Christmas Eve night will make for a tricky flight. Rudolph is on duty!' : 'Low clouds Christmas Eve night. Rudolph will lead the way!')
      : sfl.replace(/ skies$/i, '') + ' skies for Santa’s flight. Rudolph can take the night off!';
  }
  // white Christmas: hint from forecast snow amounts (your call on the %)
  var snow = 0; out.days.slice(0, 2).forEach(function (d, i) { if (!d.N) return; snow = Math.max(snow, bwAmount_(String(d.N.detailedForecast || ''), 'snow')); });
  out.whiteHint = snow >= 1 ? 'NWS shows about ' + snow + '″ of new snow by Christmas morning.' : (snow > 0 ? 'NWS shows a light coating at most by Christmas morning.' : 'No snow in the NWS forecast before Christmas morning. Check what is already on the ground.');
  // Santa's flight: 10 PM Christmas Eve to 6 AM Christmas morning
  var t0 = bwxT_(isos[0], 22), t1 = bwxT_(isos[1], 6), hrs = [];
  for (var t = t0; t <= t1; t += 3600000) { var h = bwxHour_(hourly, t); if (h) hrs.push(h); }
  if (hrs.length) {
    var temps = hrs.map(function (h) { return h.temperature; }), lo = Math.min.apply(null, temps), hi = Math.max.apply(null, temps);
    var cnt = {}; hrs.forEach(function (h) { cnt[h.shortForecast] = (cnt[h.shortForecast] || 0) + 1; });
    var sky = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; })[0];
    var sp = []; hrs.forEach(function (h) { (String(h.windSpeed).match(/\d+/g) || []).forEach(function (v) { sp.push(+v); }); });
    var vis = grid ? bwxGrid_(grid, 'visibility', t0, t1, 'min') : null;
    out.santa = { temperature: lo === hi ? lo + '°' : lo + '–' + hi + '°', skies: sky.replace(/^Slight Chance |^Chance /, ''),
      winds: (hrs[Math.floor(hrs.length / 2)].windDirection || '') + ' ' + Math.min.apply(null, sp) + (Math.max.apply(null, sp) > Math.min.apply(null, sp) ? '–' + Math.max.apply(null, sp) : '') + ' mph',
      visibility: vis === null ? '' : vis >= 6 ? '6+ miles' : vis >= 3 ? '3–6 miles' : vis >= 1 ? '1–3 miles' : 'Under 1 mile' };
  } else notes.push('Hourly forecast does not reach Christmas Eve night yet, so Santa’s flight is up to you.');
  out.days.forEach(function (d) { delete d.N; });
  out.notes = notes; return out;
}
function bwxXmasApply(data) {
  var idx = bwIndex_(), y = data.year;
  if (!idx['bw:xm:d1:high']) throw new Error('Could not find the Christmas Forecast slide.');
  var isos = [y + '-12-24', y + '-12-25', y + '-12-26'];
  data.days.forEach(function (f, i) {
    var K = 'bw:xm:d' + (i + 1) + ':';
    bw7SetText_(idx[K + 'date'], bwxWeekday_(isos[i], true) + ' 12/' + (24 + i));
    if (f.high !== '') bw7SetTemp_(idx[K + 'high'], Math.round(+f.high));
    if (f.low !== '') bw7SetTemp_(idx[K + 'low'], Math.round(+f.low));
    if (f.dayIcon) bw7SetIcon_(idx, K + 'dayicon', f.dayIcon);
    if (f.nightIcon) bw7SetIcon_(idx, K + 'nighticon', f.nightIcon, isos[i]);
    if (f.wind) bw7SetWind_(idx[K + 'wind'], f.wind);
    if (f.summary) bw7SetText_(idx[K + 'summary'], f.summary);
  });
  var yes = data.rudolph === 'yes', ans = idx['bw:xm:rudolph:answer'];
  if (ans) { bw7SetText_(ans, yes ? 'YES!' : 'NOT THIS YEAR', yes ? '#FF5A4E' : '#8FE3A8'); try { ans.asShape().getText().getTextStyle().setFontSize(yes ? 52 : 34); } catch (e) { } }
  if (typeof data.rudolphWhy === 'string' && data.rudolphWhy) bw7SetText_(idx['bw:xm:rudolph:why'], data.rudolphWhy);
  var pct = Math.max(0, Math.min(100, Math.round(+data.white || 0)));
  bw7SetText_(idx['bw:xm:white:pct'], pct + '%');
  if (data.whiteWhy) bw7SetText_(idx['bw:xm:white:why'], data.whiteWhy);
  var bar = idx['bw:xm:white:bar']; if (bar) { var sc = SlidesApp.getActivePresentation().getPageWidth() / 1920; bar.setWidth(Math.max(2, BWX_XMAS_MAXW * sc * pct / 100)); }
  ['temperature', 'skies', 'winds', 'visibility'].forEach(function (k) { if (data.santa && data.santa[k]) bw7SetText_(idx['bw:xm:santa:' + k], data.santa[k]); });
  bwxSkipParts_(idx);
  return { ok: true };
}

// ---------------------------------------------------------------- New Year's Midnight
var BWX_SLOTS = [[0, 20, '8 PM'], [0, 22, '10 PM'], [0, 23, '11 PM'], [1, 0, 'MIDNIGHT'], [1, 2, '2 AM']];
function bwxNyState() {
  var idx = bwIndex_(), y = +Utilities.formatDate(new Date(), BW7_TZ, 'yyyy'); if (Utilities.formatDate(new Date(), BW7_TZ, 'MM') === '01' && +Utilities.formatDate(new Date(), BW7_TZ, 'dd') <= 2) y--;
  var g = function (k) { return bw7Txt_(idx['bw:ny:' + k] || null); };
  return { year: y, found: !!idx['bw:ny:mid:temp'], icons: BW.icons, winds: BW7_WIND.map(function (w) { return w[0]; }),
    mid: { temp: (g('mid:temp').match(/-?\d+/) || [''])[0], feels: (g('mid:feels').match(/-?\d+/) || [''])[0], icon: idx['bw:ny:mid:icon'] ? bw7Title_(idx['bw:ny:mid:icon']) : '', sky: g('mid:sky'), note: g('mid:note'), wind: g('mid:wind'), precip: (g('mid:precip').match(/(\d+)\s*%/) || ['', ''])[1] },
    slots: BWX_SLOTS.map(function (s, i) { return { label: s[2], icon: idx['bw:ny:slot' + i + ':icon'] ? bw7Title_(idx['bw:ny:slot' + i + ':icon']) : '', temp: (g('slot' + i + ':temp').match(/-?\d+/) || [''])[0] }; }),
    cards: [0, 1].map(function (i) { return { big: g('card' + i + ':big'), line: g('card' + i + ':line'), note: g('card' + i + ':note') }; }) };
}
function bwxNyNws(year) {
  var nye = year + '-12-31', nyd = (year + 1) + '-01-01', notes = [];
  var U = bwxUrls_(BWX_HOME), hourly = bwxGet_(U.hourly), grid = bwxGet_(U.grid);
  if (!hourly) throw new Error('The NWS hourly forecast did not load. Try again in a minute.');
  var at = function (dayIdx, hh) { return bwxT_(dayIdx ? nyd : nye, hh); };
  var mid = bwxHour_(hourly, at(1, 0)), out = { slots: [], notes: notes };
  BWX_SLOTS.forEach(function (s) { var h = bwxHour_(hourly, at(s[0], s[1])); out.slots.push(h ? { temp: h.temperature, icon: bwxIconAt_(h, false), src: h.shortForecast } : {}); });
  if (!mid) { notes.push('New Year’s Eve is more than 6 days away, so the NWS hourly forecast does not reach midnight yet (it starts around Dec. 25). Fill in your own for now.'); }
  else {
    var feels = grid ? bwxGrid_(grid, 'apparentTemperature', at(1, 0), at(1, 0) + 3600000, 'first') : null;
    var gust = grid ? bwxGrid_(grid, 'windGust', at(1, 0) - 3600000, at(1, 0) + 3600000, 'max') : null;
    var pop = mid.probabilityOfPrecipitation && mid.probabilityOfPrecipitation.value || 0, sky = mid.shortForecast, ic = bwxIconAt_(mid, false), wet = BW7_PRECIP.test(ic);
    out.mid = { temp: mid.temperature, feels: feels === null ? '' : Math.round(feels), icon: ic, sky: sky.replace(/^Slight Chance |^Chance /, '') + (/(cold|chilly)/i.test(sky) ? '' : (mid.temperature <= 32 ? ' and cold' : '')),
      note: wet ? 'Watch for slick spots if you’re heading out. Leave extra time getting home!' : (/clear|sunny/i.test(sky) ? 'Great viewing for fireworks. Bundle up if you’re heading out!' : 'Dry for the countdown. Dress warm if you’re heading out!'),
      wind: gust === null ? '' : bw7WindLevel_(Math.round(gust)), precip: pop };
  }
  // Times Square
  try {
    var UN = bwxUrls_(BWX_NYC), hn = bwxGet_(UN.hourly), gn = bwxGet_(UN.grid), t = bwxHour_(hn, at(0, 23));
    if (t) { var fn = gn ? bwxGrid_(gn, 'apparentTemperature', at(0, 23), at(0, 23) + 3600000, 'first') : null;
      out.ball = { big: t.temperature + '°', line: t.shortForecast.replace(/^Slight Chance |^Chance /, '') + (fn === null ? '' : ' · feels like ' + Math.round(fn) + '°'), note: BW7_PRECIP.test(bwxIconAt_(t, false)) ? 'Heading to NYC? Bring an umbrella and layers.' : 'Heading to NYC? Dress in layers.' }; }
  } catch (e) { notes.push('Times Square forecast did not load.'); }
  // first sunrise
  var sr = bwxSunrise_(nyd), h7 = bwxHour_(hourly, at(1, 7));
  out.sun = { big: sr, line: h7 ? h7.shortForecast.replace(/^Slight Chance |^Chance /, '') + ' · ' + h7.temperature + '°' : '', note: h7 && /sunny|clear/i.test(h7.shortForecast) ? 'A bright, cold start to the new year.' : 'A cloudy start to the new year.' };
  return out;
}
function bwxNyApply(data) {
  var idx = bwIndex_(), y = +data.year, nye = y + '-12-31', nyd = (y + 1) + '-01-01';
  if (!idx['bw:ny:mid:temp']) throw new Error('Could not find the Midnight Forecast slide.');
  var m = data.mid || {};
  bw7SetText_(idx['bw:ny:dates'], bwxWeekday_(nye, true) + ' 12/31 → ' + bwxWeekday_(nyd, true) + ' 1/1');
  if (m.temp !== '') bw7SetTemp_(idx['bw:ny:mid:temp'], Math.round(+m.temp));
  if (m.feels !== '') bw7SetText_(idx['bw:ny:mid:feels'], 'Feels like ' + Math.round(+m.feels) + '°');
  if (m.icon) bw7SetIcon_(idx, 'bw:ny:mid:icon', m.icon, nye);
  if (m.sky) bw7SetText_(idx['bw:ny:mid:sky'], m.sky);
  if (m.note) bw7SetText_(idx['bw:ny:mid:note'], m.note);
  if (m.wind) bw7SetWind_(idx['bw:ny:mid:wind'], m.wind);
  if (m.precip !== '') bw7SetText_(idx['bw:ny:mid:precip'], 'PRECIP CHANCE  ·  ' + Math.round(+m.precip) + '%');
  (data.slots || []).forEach(function (s, i) { if (s.icon) bw7SetIcon_(idx, 'bw:ny:slot' + i + ':icon', s.icon, nye); if (s.temp !== '') bw7SetTemp_(idx['bw:ny:slot' + i + ':temp'], Math.round(+s.temp)); });
  (data.cards || []).forEach(function (c, i) { ['big', 'line', 'note'].forEach(function (k) { if (c[k]) bw7SetText_(idx['bw:ny:card' + i + ':' + k], c[k]); }); });
  bw7SetText_(idx['bw:ny:card1:title'], 'FIRST SUNRISE OF ' + (y + 1));
  bw7SetText_(idx['bw:ny:card1:sub'], 'Branford · ' + bwxWeekday_(nyd, true) + ' 1/1');
  bw7SetText_(idx['bw:ny:year'], String(y + 1));
  bwxSkipParts_(idx);
  return { ok: true };
}
function bwxSkipParts_(idx) {
  var any = idx['bw:src:Sunny']; if (!any) return;
  var id = null; try { id = any.getParentPage().getObjectId(); } catch (e) { }
  SlidesApp.getActivePresentation().getSlides().forEach(function (s) { if (s.getObjectId() === id) try { s.setSkipped(true); } catch (e) { } });
}

// ================================================================ IMPACT GRAPHICS + HEAT / COLD RISK
var BWI_COL = ['5F6F8C', '4CAF6E', 'F2C94C', 'F08C3A', 'E5484D', 'A35BD6'];
var BWI_FAM = {
  winter: { title: 'Winter Weather Impact', levels: ['None', 'Limited', 'Minor', 'Moderate', 'Major', 'Extreme'], rows: ['Snow', 'Freezing Rain', 'Sleet', 'Travel', 'Wind'] },
  storm: { title: 'Storm Threat', levels: ['None', 'Low', 'Moderate', 'High', 'Major', 'Extreme'],   // same scale as the tropical graphics
    rows: ['Excessive Rain', 'Wind', 'Flooding', 'Coastal Flooding', 'Severe Weather'] },
  tropical: { title: 'Tropical Storm Impact', levels: ['None', 'Low', 'Moderate', 'High', 'Major', 'Extreme'], rows: ['Wind', 'Flooding', 'Storm Surge', 'Severe Weather'] },
  hurricane: { title: 'Hurricane Impact', levels: ['None', 'Low', 'Moderate', 'High', 'Major', 'Extreme'], rows: ['Wind', 'Flooding', 'Storm Surge', 'Severe Weather'] }
};
var BWR = {
  heat: { levels: ['Little', 'Minor', 'Moderate', 'Major', 'Extreme'], colors: ['9BD3A4', 'F2C94C', 'F08C3A', 'E5484D', 'C2338F'], night: 'Overnight low',
    tips: [['Typical summer heat. Stay hydrated outdoors.'], ['Drink water often, even if you’re not thirsty.', 'Take breaks in the shade or A/C.'],
      ['Drink water often, even if you’re not thirsty.', 'Limit time outside from 11 AM to 6 PM.', 'Never leave kids or pets in cars.'],
      ['Drink water often, even if you’re not thirsty.', 'Limit time outside from 11 AM to 6 PM.', 'Check on older neighbors and never leave pets in cars.', 'Find a cooling center if you don’t have A/C.'],
      ['Dangerous heat for everyone. Stay in A/C if you can.', 'Avoid outdoor work and exercise.', 'Check on neighbors twice a day.', 'Call 911 for heat stroke: confusion, hot dry skin.']] },
  cold: { levels: ['Little', 'Minor', 'Moderate', 'Major', 'Extreme'], colors: ['C8E6FF', '7FC3F0', '3E8EDE', '6A55D6', 'B03BC9'], night: 'Daytime high',
    tips: [['Typical winter cold. Dress in layers.'], ['Dress in layers and cover your hands and ears.', 'Bring pets in overnight.'],
      ['Frostbite possible with long exposure.', 'Cover up: hats, gloves and layers for the bus stop.', 'Bring pets inside.'],
      ['Frostbite on exposed skin in about 30 minutes.', 'Cover up: hats, gloves and layers for the bus stop.', 'Bring pets inside and let faucets drip.', 'Check on neighbors without reliable heat.'],
      ['Frostbite on exposed skin in 10–15 minutes.', 'Limit time outside; cover all skin.', 'Let faucets drip to prevent frozen pipes.', 'Check on neighbors and know where warming centers are.']] }
};
var BWI_MUTED = '#AAC3EB', BWI_ROYAL = '#1F5CC8';

// ---------------------------------------------------------------- shared data helpers
function bwiMs_(s) { return Utilities.parseDate(s, BW7_TZ, "yyyy-MM-dd'T'HH:mm").getTime(); }
function bwiLocal_(t, fmt) { return Utilities.formatDate(new Date(t), BW7_TZ, fmt); }
function bwiSum_(grid, field, t0, t1, toIn) {   // total of an amount field over the window (overlap-weighted)
  var f = grid && grid.properties && grid.properties[field]; if (!f || !f.values) return 0;
  var tot = 0, mm = /mm|:m$/.test(String(f.uom || '')) && toIn;
  f.values.forEach(function (v) {
    if (v.value === null) return;
    var p = String(v.validTime).split('/'), s = new Date(p[0]).getTime(), e = s + bw7Dur_(p[1]) * 3600000, ov = Math.min(e, t1) - Math.max(s, t0);
    if (ov > 0) tot += v.value * ov / (e - s);
  });
  return mm ? tot / 25.4 : tot;
}
function bwiPeak_(grid, field, t0, t1, hrs) {   // start of the busiest window of N hours
  var f = grid && grid.properties && grid.properties[field]; if (!f || !f.values) return null;
  var best = null, bv = 0;
  for (var t = t0; t + hrs * 3600000 <= t1 + 1; t += 3600000) { var v = bwiSum_(grid, field, t, t + hrs * 3600000, false); if (v > bv + 1e-9) { bv = v; best = t; } }
  return bv > 0 ? best : null;
}
function bwiSleetHours_(grid, t0, t1) {
  var f = grid && grid.properties && grid.properties.weather; if (!f || !f.values) return 0; var h = 0;
  f.values.forEach(function (v) {
    var p = String(v.validTime).split('/'), s = new Date(p[0]).getTime(), e = s + bw7Dur_(p[1]) * 3600000, ov = Math.min(e, t1) - Math.max(s, t0);
    if (ov > 0 && (v.value || []).some(function (w) { return w && /sleet|ice_pellets/.test(String(w.weather)); })) h += ov / 3600000;
  });
  return Math.round(h);
}
function bwiAlerts_(t0, t1) {
  var a = bwxGet_('https://api.weather.gov/alerts/active?point=' + BWX_HOME.lat + ',' + BWX_HOME.lon), out = [];
  ((a && a.features) || []).forEach(function (f) {
    var p = f.properties || {}, s = new Date(p.onset || p.effective || 0).getTime(), e = new Date(p.ends || p.expires || 0).getTime();
    if (e && e < t0) return; if (s && s > t1) return; if (out.indexOf(p.event) < 0) out.push(p.event);
  });
  return out;
}
function bwiPip_(lon, lat, rings) {
  var inside = false;
  rings.forEach(function (r) { for (var i = 0, j = r.length - 1; i < r.length; j = i++) { var xi = r[i][0], yi = r[i][1], xj = r[j][0], yj = r[j][1]; if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) inside = !inside; } });
  return inside;
}
function bwiSpc_(t0, t1) {   // highest SPC categorical risk at Branford on the outlook days that overlap the window (0 none .. 5 high)
  var MAP = { MRGL: 1, SLGT: 2, ENH: 3, MDT: 4, HIGH: 5 }, NAME = ['', 'Marginal', 'Slight', 'Enhanced', 'Moderate', 'High'];
  var today = bw7Date_(bw7Iso_(new Date())).getTime(), best = 0, notes = [];
  for (var d = 1; d <= 3; d++) {
    var ds = today + (d - 1) * 86400000, de = ds + 86400000; if (de < t0 || ds > t1) continue;
    var g = bwxGet_('https://www.spc.noaa.gov/products/outlook/day' + d + 'otlk_cat.lyr.geojson'); if (!g) { notes.push('SPC day ' + d + ' outlook did not load.'); continue; }
    (g.features || []).forEach(function (f) {
      var lab = String((f.properties || {}).LABEL || '').trim().toUpperCase(), lv = MAP[lab]; if (!lv) return;
      var gm = f.geometry, polys = !gm ? [] : gm.type === 'Polygon' ? [gm.coordinates] : gm.type === 'MultiPolygon' ? gm.coordinates : [];
      if (polys.some(function (p) { return bwiPip_(BWX_HOME.lon, BWX_HOME.lat, p); })) best = Math.max(best, lv);
    });
  }
  return { level: best, name: best ? 'SPC ' + NAME[best] + ' risk' : '', notes: notes };
}
function bwiStep_(v, cuts) { var l = 0; cuts.forEach(function (c, i) { if (v >= c) l = i + 1; }); return Math.min(5, l); }
function bwiRange_(x, unit) { if (x < 0.1) return ''; if (x < 1) return 'Under 1' + unit; var lo = Math.max(1, Math.floor(x * 0.8)), hi = Math.ceil(x * 1.2); return lo === hi ? 'About ' + lo + unit : lo + '–' + hi + unit; }
function bwiFloor_(alerts, table) { var l = 0; alerts.forEach(function (a) { if (table[a] !== undefined) l = Math.max(l, table[a]); }); return l; }
function bwiWhen_(t) { var h = +bwiLocal_(t, 'H'); return bwiLocal_(t, 'EEE') + ' ' + (h < 5 ? 'overnight' : h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening'); }

// ---------------------------------------------------------------- impact graphics
function bwiState(fam) {
  var F = BWI_FAM[fam], idx = bwIndex_(), P = 'bw:imp:' + fam + ':', g = function (k) { return bw7Txt_(idx[P + k] || null); };
  var lvOf = function (t) { t = String(t || '').trim().toLowerCase(); for (var i = 0; i < F.levels.length; i++) if (F.levels[i].toLowerCase() === t) return i; return 0; };
  var now = new Date(), st = new Date(Math.ceil(now.getTime() / 3600000) * 3600000);
  return { fam: fam, found: !!idx[P + 'overall:level'], title: F.title, levels: F.levels, rowNames: F.rows,
    event: g('event'), band: g('band'), overall: lvOf(g('overall:level')), expect: g('expect').replace(/^•\s*/gm, ''),
    conf: PropertiesService.getDocumentProperties().getProperty('bwiconf:' + fam) || 'medium',
    rows: F.rows.map(function (n, r) { return { name: n, level: lvOf(g('row' + r + ':level')), detail: g('row' + r + ':detail') }; }),
    start: bwiLocal_(st.getTime(), "yyyy-MM-dd'T'HH:mm"), end: bwiLocal_(st.getTime() + 36 * 3600000, "yyyy-MM-dd'T'HH:mm") };
}
function bwiNws(fam, start, end) {
  var t0 = bwiMs_(start), t1 = bwiMs_(end); if (t1 <= t0) throw new Error('The end time has to be after the start time.');
  var U = bwxUrls_(BWX_HOME), grid = bwxGet_(U.grid); if (!grid) throw new Error('The NWS forecast grid did not load. Try again in a minute.');
  var alerts = bwiAlerts_(t0, t1), gust = Math.round(bwxGrid_(grid, 'windGust', t0, t1, 'max') || 0), notes = [];
  var rain = bwiSum_(grid, 'quantitativePrecipitation', t0, t1, true), rows = [], spc = null;
  var gustPeak = null; (function () { var f = grid.properties.windGust; if (!f) return; var bv = -1; f.values.forEach(function (v) { var p = String(v.validTime).split('/'), s = new Date(p[0]).getTime(); if (s >= t0 && s <= t1 && v.value > bv) { bv = v.value; gustPeak = s; } }); })();
  var windDet = gust ? 'Gusts up to ' + gust + ' mph' : 'Light winds';
  if (fam === 'winter') {
    var snow = bwiSum_(grid, 'snowfallAmount', t0, t1, true), ice = bwiSum_(grid, 'iceAccumulation', t0, t1, true), sleet = bwiSleetHours_(grid, t0, t1);
    var sl = bwiStep_(snow, [0.1, 1, 3, 6, 12]), il = ice > 0.005 ? bwiStep_(ice, [0.005, 0.05, 0.1, 0.25, 0.5]) : 0, pl = sleet ? Math.min(3, bwiStep_(sleet, [1, 4, 9])) : 0;
    var bliz = alerts.indexOf('Blizzard Warning') >= 0, blowing = snow >= 1 && gust >= 35;
    var wl = Math.max(bwiStep_(gust, [20, 30, 35, 45, 55]), bliz ? 4 : 0, bwiFloor_(alerts, { 'Wind Advisory': 3, 'High Wind Warning': 4 }));
    var tl = Math.max(sl, il ? Math.min(5, il + 1) : 0, pl); if (blowing) tl = Math.min(5, tl + 1); if (bliz) tl = Math.max(tl, 4);
    var TRAVEL = ['No travel issues', 'Wet or slushy spots', 'Slick spots possible', 'Slow, slippery travel', 'Hazardous travel', 'Travel not advised'];
    rows = [{ level: sl, detail: snow < 0.1 ? 'No accumulation' : bwiRange_(snow, '″') + ' total' }, { level: il, detail: il ? 'Up to ' + (Math.round(ice * 20) / 20 || 0.05) + '″ of ice' : 'None expected' },
      { level: pl, detail: sleet ? 'Mixing for about ' + sleet + ' hr' + (sleet === 1 ? '' : 's') : 'None expected' }, { level: tl, detail: TRAVEL[tl] }, { level: wl, detail: bliz ? 'Blizzard Warning · gusts to ' + gust + ' mph' : blowing ? 'Gusts to ' + gust + ' mph, blizzard conditions possible' : windDet }];
    var pk = bwiPeak_(grid, 'snowfallAmount', t0, t1, 6), ex = [];
    if (snow >= 0.1) ex.push('Snow totals around ' + bwiRange_(snow, '″').replace('About ', '') + ', heaviest ' + (pk ? bwiWhen_(pk + 3 * 3600000) : 'during the storm') + '.');
    if (ice > 0.005 || sleet) ex.push('A wintry mix with sleet or freezing rain at times' + (ice > 0.04 ? ', especially at the shore.' : '.'));
    if (gust >= 35) ex.push('Gusty winds up to ' + gust + ' mph' + (gustPeak ? ' ' + bwiWhen_(gustPeak) : '') + '.');
    if (tl >= 3) ex.push('Plan for slow travel and possible delays.');
  } else if (fam === 'storm') {
    spc = bwiSpc_(t0, t1); notes = notes.concat(spc.notes);
    var rl = bwiStep_(rain, [0.5, 1, 2, 3, 5]), wl2 = Math.max(bwiStep_(gust, [25, 35, 46, 58, 74]), bwiFloor_(alerts, { 'Wind Advisory': 3, 'High Wind Watch': 3, 'High Wind Warning': 4, 'Extreme Wind Warning': 5 }));
    var fl = Math.max(bwiStep_(rain, [1, 2, 3, 4, 6]), bwiFloor_(alerts, { 'Flood Advisory': 2, 'Flood Watch': 3, 'Flash Flood Watch': 3, 'Flood Warning': 4, 'Flash Flood Warning': 4, 'Flash Flood Emergency': 5 }));
    var cl = bwiFloor_(alerts, { 'Coastal Flood Statement': 1, 'Coastal Flood Advisory': 2, 'Coastal Flood Watch': 3, 'Coastal Flood Warning': 4 });
    var FLOOD = ['Not expected', 'Ponding on roads', 'Urban & low spots', 'Flooding in low areas', 'Widespread flooding', 'Severe flooding'];
    var calert = alerts.filter(function (a) { return /Coastal Flood/.test(a); })[0];
    rows = [{ level: rl, detail: rain < 0.1 ? 'Little rain' : bwiRange_(rain, '″') + ' of rain' }, { level: wl2, detail: windDet }, { level: fl, detail: FLOOD[fl] },
      { level: cl, detail: calert ? 'NWS ' + calert : 'Not expected' }, { level: spc.level, detail: spc.level ? spc.name : 'Not expected' }];
    var pr = bwiPeak_(grid, 'quantitativePrecipitation', t0, t1, 6), ex = [];
    if (rain >= 0.25) ex.push('Rain totals around ' + bwiRange_(rain, '″').replace('About ', '') + ', heaviest ' + (pr ? bwiWhen_(pr + 3 * 3600000) : 'during the storm') + '.');
    if (gust >= 35) ex.push('Strongest winds' + (gustPeak ? ' ' + bwiWhen_(gustPeak) : '') + ', gusting up to ' + gust + ' mph.');
    if (cl) ex.push('Watch for coastal flooding around high tide.');
  } else {
    spc = bwiSpc_(t0, t1); notes = notes.concat(spc.notes);
    var wl3 = Math.max(bwiStep_(gust, [30, 40, 58, 74, 96]), bwiFloor_(alerts, { 'Tropical Storm Watch': 1, 'Tropical Storm Warning': 2, 'Hurricane Watch': 3, 'Hurricane Warning': 4, 'Extreme Wind Warning': 5 }));
    var fl3 = Math.max(bwiStep_(rain, [1, 2, 4, 6, 10]), bwiFloor_(alerts, { 'Flood Watch': 2, 'Flash Flood Watch': 2, 'Flash Flood Warning': 4, 'Flash Flood Emergency': 5 }));
    var sg = bwiFloor_(alerts, { 'Coastal Flood Advisory': 1, 'Coastal Flood Warning': 2, 'Storm Surge Watch': 3, 'Storm Surge Warning': 4 });
    var salert = alerts.filter(function (a) { return /Surge|Coastal Flood/.test(a); })[0];
    rows = [{ level: wl3, detail: windDet }, { level: fl3, detail: rain < 0.1 ? 'Little rain' : bwiRange_(rain, '″') + ' of rain' },
      { level: sg, detail: salert ? 'NWS ' + salert : 'Not expected' }, { level: Math.min(5, spc.level), detail: spc.level ? spc.name : 'Not expected' }];
    var ex = [];
    if (gust >= 30) ex.push('Peak wind' + (gustPeak ? ' ' + bwiWhen_(gustPeak) : '') + ', gusting up to ' + gust + ' mph.');
    if (rain >= 0.5) ex.push('Rain totals around ' + bwiRange_(rain, '″').replace('About ', '') + '.');
    ex.push(fam === 'hurricane' ? 'Finish preparations before the wind arrives.' : 'Secure outdoor items before the wind arrives.');
  }
  var watch = alerts.filter(function (a) { return /Warning|Watch|Advisory/.test(a); }).slice(0, 2);
  if (watch.length) { ex = ex.slice(0, 3); ex.push('NWS ' + watch.join(' and ') + ' in effect.'); }
  var overall = Math.max.apply(null, rows.map(function (r) { return r.level; }));
  var band = bwiLocal_(t0, 'EEE M/d h a') + ' – ' + bwiLocal_(t1, (bwiLocal_(t0, 'M/d') === bwiLocal_(t1, 'M/d') ? '' : 'EEE M/d ') + 'h a');
  return { rows: rows, overall: overall, expect: ex.slice(0, 4).join('\n'), band: band.replace(/:00/g, ''), alerts: alerts, notes: notes,
    src: 'NWS grid: ' + (fam === 'winter' ? 'snow ' + (Math.round(bwiSum_(grid, 'snowfallAmount', t0, t1, true) * 10) / 10) + '″, ' : '') + 'rain ' + (Math.round(rain * 100) / 100) + '″, peak gust ' + gust + ' mph' + (alerts.length ? ' · Alerts: ' + alerts.join(', ') : '') };
}
function bwiApply(fam, data) {
  var F = BWI_FAM[fam], idx = bwIndex_(), P = 'bw:imp:' + fam + ':', lv = Math.max(0, Math.min(5, +data.overall || 0));
  if (!idx[P + 'overall:level']) throw new Error('Could not find the ' + F.title + ' slide.');
  if (data.event) bw7SetText_(idx[P + 'event'], data.event);
  if (data.band) bw7SetText_(idx[P + 'band'], data.band);
  bw7SetText_(idx[P + 'overall:level'], F.levels[lv].toUpperCase());
  if (idx[P + 'overall:bar']) idx[P + 'overall:bar'].asShape().getFill().setSolidFill('#' + BWI_COL[lv]);
  for (var i = 0; i < 6; i++) {
    bwiStepFill_(idx[P + 'scale' + i], i, lv);
    var sl = idx[P + 'scalelab' + i]; if (sl) bw7SetText_(sl, i ? F.levels[i] : ' ');
    if (sl) try { sl.asShape().getText().getTextStyle().setForegroundColor(i === lv ? '#FFFFFF' : BWI_MUTED).setBold(i === lv); } catch (e) { }
  }
  (data.rows || []).forEach(function (r, k) {
    var rl = Math.max(0, Math.min(5, +r.level || 0));
    for (var i = 0; i < 6; i++) {
      var seg = idx[P + 'row' + k + ':seg' + i]; if (!seg) continue;
      bwiStepFill_(seg, i, rl);
    }
    bw7SetText_(idx[P + 'row' + k + ':level'], F.levels[rl].toUpperCase(), rl === 0 ? BWI_MUTED : '#' + BWI_COL[rl]);
    if (typeof r.detail === 'string') bw7SetText_(idx[P + 'row' + k + ':detail'], r.detail || ' ');
  });
  if (typeof data.expect === 'string' && data.expect.trim()) bw7SetText_(idx[P + 'expect'], data.expect.trim().split('\n').filter(String).map(function (t) { return '•  ' + t.trim(); }).join('\n'));
  ['low', 'medium', 'high'].forEach(function (c) {
    var on = c === data.conf, b = idx[P + 'confbox:' + c], t = idx[P + 'conf:' + c];
    if (b) b.asShape().getFill().setSolidFill(on ? BWI_ROYAL : '#FFFFFF', on ? 1 : 0.12);
    if (t) try { t.asShape().getText().getTextStyle().setForegroundColor(on ? '#FFFFFF' : BWI_MUTED); } catch (e) { }
  });
  PropertiesService.getDocumentProperties().setProperty('bwiconf:' + fam, data.conf || 'medium');
  bw7SetText_(idx[P + 'issued'], 'Issued ' + Utilities.formatDate(new Date(), BW7_TZ, 'M/d/yy · h:mm a'));
  bwiLayout_(idx, P);
  bwxSkipParts_(idx);
  return { ok: true };
}

// one step of a level meter: every step up to the level in that level's color, the rest dim. Step 0 ("None") is not
// drawn, so an empty meter means none
function bwiStepFill_(el, i, lv) {
  if (!el) return;
  el.asShape().getFill().setSolidFill(i > 0 && i <= lv ? '#' + BWI_COL[lv] : '#FFFFFF', i === 0 ? 0 : i <= lv ? 1 : 0.14);
}
// the readable layout (same look, bigger text): sizes and places every piece of the impact graphic. Runs on each Apply,
// always from the same numbers (pixels on the 1920-wide slide), so running it again changes nothing
function bwiLayout_(idx, P) {
  var anchor = idx[P + 'overall:level']; if (!anchor) return;
  var sc = SlidesApp.getActivePresentation().getPageWidth() / 1920, names = {}, heads = {};
  var put = function (el, x, y, w, h) { if (el) el.setLeft(x * sc).setTop(y * sc).setWidth(w * sc).setHeight(h * sc); };
  var size = function (el, px, mid) {   // text height in slide pixels
    if (!el) return;
    try { el.asShape().getText().getTextStyle().setFontSize(Math.round(px * sc * 2) / 2); } catch (e) { }
    if (mid !== undefined) try { el.asShape().setContentAlignment(mid ? SlidesApp.ContentAlignment.MIDDLE : SlidesApp.ContentAlignment.TOP); } catch (e) { }
  };
  var tag = function (el, k) { try { el.setDescription(P + k); } catch (e) { } idx[P + k] = el; };
  // first time on a slide: find and tag the pieces that never had tags (column titles, section labels, row icons)
  Object.keys(BWI_FAM).forEach(function (f) { BWI_FAM[f].levels.forEach(function (l) { names[l.toUpperCase()] = true; }); });
  names.ELEVATED = names.SIGNIFICANT = true;   // Storm Threat's old scale, still printed on slides made before it changed
  anchor.getParentPage().getPageElements().forEach(function (el) {
    var d = ''; try { d = el.getDescription() || ''; } catch (e) { }
    if (d.indexOf('bw:') === 0) return;
    if (el.getPageElementType() === SlidesApp.PageElementType.IMAGE) {
      var ix = (el.getLeft() + el.getWidth() / 2) / sc, iy = (el.getTop() + el.getHeight() / 2) / sc;
      if (ix > 640 && ix < 750 && el.getWidth() / sc < 130) for (var r = 0; r < 5; r++) {
        var nm = idx[P + 'row' + r + ':name']; if (nm && iy > nm.getTop() / sc && iy < (nm.getTop() + nm.getHeight()) / sc) { tag(el, 'row' + r + ':icon'); break; }
      }
      return;
    }
    var t = ''; try { t = el.asShape().getText().asString().trim().toUpperCase(); } catch (e) { return; }
    if (t === 'DETAILS') tag(el, 'col:details'); else if (t === 'WHAT TO EXPECT') tag(el, 'expect:label'); else if (t === 'CONFIDENCE') tag(el, 'conf:label');
    else if (names[t]) { var y = Math.round(el.getTop() / sc / 10); (heads[y] = heads[y] || []).push(el); }
  });
  Object.keys(heads).forEach(function (y) {
    if (heads[y].length !== 6) return;
    heads[y].sort(function (a, b) { return a.getLeft() - b.getLeft(); }).forEach(function (el, i) { tag(el, 'col:lv' + i); });
  });
  // column titles: HAZARD, LEVEL, DETAILS (the six small level names over the bars are blanked)
  for (var c = 0; c < 6; c++) if (idx[P + 'col:lv' + c]) bw7SetText_(idx[P + 'col:lv' + c], c ? ' ' : 'LEVEL');
  put(idx[P + 'col:lv0'], 978, 200, 200, 56); size(idx[P + 'col:lv0'], 27);
  if (idx[P + 'col:lv0']) try { idx[P + 'col:lv0'].asShape().getText().getParagraphStyle().setParagraphAlignment(SlidesApp.ParagraphAlignment.START); } catch (e) { }
  put(idx[P + 'col:details'], 1428, 200, 420, 56);
  // left panel
  for (var i = 1; i < 6; i++) {
    var x = 80 + (i - 1) * 101.6;
    put(idx[P + 'scale' + i], x, 432, 93.6, 24); put(idx[P + 'scalelab' + i], x - 6, 460, 105.6, 30); size(idx[P + 'scalelab' + i], 19);
  }
  put(idx[P + 'expect:label'], 80, 520, 500, 34); size(idx[P + 'expect:label'], 22);
  var ex = idx[P + 'expect'];
  if (ex) {   // as big as fits: 30 px, smaller only when there is a lot of text
    var lines = function (px) { return bw7Txt_(ex).split('\n').reduce(function (n, l) { return n + Math.max(1, Math.ceil(l.length * px * 0.54 / 495)); }, 0); }, px = 30;
    while (px > 21 && lines(px) * px * 1.37 > 350) px--;
    put(ex, 80, 562, 505, 360); size(ex, px, false);
  }
  put(idx[P + 'conf:label'], 80, 940, 150, 38); size(idx[P + 'conf:label'], 20, true);
  ['low', 'medium', 'high'].forEach(function (k, j) {
    put(idx[P + 'confbox:' + k], 232 + j * 118, 940, 110, 38); put(idx[P + 'conf:' + k], 232 + j * 118, 940, 110, 38); size(idx[P + 'conf:' + k], 19, true);
  });
  // hazard rows: icon, name, 5-step meter, level and detail
  for (var r2 = 0; r2 < 5; r2++) {
    var R = P + 'row' + r2 + ':', n2 = idx[R + 'name']; if (!n2) continue;
    var top = n2.getTop() / sc, h = n2.getHeight() / sc, cy = top + h / 2;
    put(idx[R + 'icon'], 652, cy - 46, 92, 92);
    put(n2, 756, top, 200, h); size(n2, 37, true);
    for (var g = 1; g < 6; g++) put(idx[R + 'seg' + g], 978 + (g - 1) * 86, cy - 23, 78, 46);
    var two = bw7Txt_(idx[R + 'detail'] || null).length * 27 * 0.54 > 405, y0 = cy - (two ? 64 : 46);
    put(idx[R + 'level'], 1428, y0, 430, 52); size(idx[R + 'level'], 41, true);
    put(idx[R + 'detail'], 1428, y0 + 52, 430, 76); size(idx[R + 'detail'], 27, false);
  }
  size(idx[P + 'issued'], 20);
}

// ---------------------------------------------------------------- heat / cold risk
function bwrLevel_(kind, feels, night) {
  if (kind === 'heat') { var l = feels >= 105 ? 4 : feels >= 100 ? 3 : feels >= 95 ? 2 : feels >= 90 ? 1 : 0; if (night !== null && night >= 75 && l < 4) l++; return l; }
  return feels < -20 ? 4 : feels < -10 ? 3 : feels < 0 ? 2 : feels <= 10 ? 1 : 0;
}
function bwrState(kind) {
  var idx = bwIndex_(), P = 'bw:' + kind + ':', today = bw7Iso_(new Date()), starts = [];
  for (var i = 0; i < 4; i++) { var iso = bw7AddDays_(today, i); starts.push({ iso: iso, label: Utilities.formatDate(bw7Date_(iso), BW7_TZ, 'EEE M/d') + (i === 0 ? ' (today)' : '') }); }
  return { kind: kind, found: !!idx[P + 'peak:level'], levels: BWR[kind].levels, starts: starts, tips: bw7Txt_(idx[P + 'tips'] || null).replace(/^•\s*/gm, '') };
}
function bwrNws(kind, startIso) {
  var U = bwxUrls_(BWX_HOME), grid = bwxGet_(U.grid); if (!grid) throw new Error('The NWS forecast grid did not load. Try again in a minute.');
  var days = [], DN = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'], FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  for (var i = 0; i < 5; i++) {
    var iso = bw7AddDays_(startIso, i), d = bw7Date_(iso), at = function (dd, h) { return bw7At_(bw7AddDays_(iso, dd), h); }, o = { iso: iso, day: DN[d.getDay()], date: (d.getMonth() + 1) + '/' + d.getDate() };
    if (kind === 'heat') {
      var hi = bwxGrid_(grid, 'maxTemperature', at(0, 6), at(0, 21), 'max'), hx = bwxGrid_(grid, 'heatIndex', at(0, 9), at(0, 21), 'max'), lo = bwxGrid_(grid, 'minTemperature', at(0, 19), at(1, 10), 'min');
      if (hi === null) { days.push(o); continue; }
      o.main = Math.round(hi); o.feels = Math.round(Math.max(hx === null ? hi : hx, hi)); o.night = lo === null ? null : Math.round(lo); o.level = bwrLevel_('heat', o.feels, o.night);
    } else {
      var lo2 = bwxGrid_(grid, 'minTemperature', at(-1, 19), at(0, 10), 'min'), wc = bwxGrid_(grid, 'windChill', at(-1, 19), at(0, 10), 'min'), hi2 = bwxGrid_(grid, 'maxTemperature', at(0, 7), at(0, 20), 'max');
      if (lo2 === null) { days.push(o); continue; }
      o.main = Math.round(lo2); o.feels = Math.round(Math.min(wc === null ? lo2 : wc, lo2)); o.night = hi2 === null ? null : Math.round(hi2); o.level = bwrLevel_('cold', o.feels, null);
    }
    o.full = FULL[d.getDay()]; days.push(o);
  }
  var got = days.filter(function (x) { return x.level !== undefined; }); if (!got.length) throw new Error('No NWS forecast for those days yet.');
  var peak = Math.max.apply(null, got.map(function (x) { return x.level; })), who = got.filter(function (x) { return x.level === peak; }).map(function (x) { return x.full; });
  var when = who.length === 1 ? who[0] : who.length === 2 ? who.join(' & ') : who.length === got.length ? 'All week' : 'Several days this week';
  if (kind === 'cold' && who.length <= 2) when += who.length === 1 ? ' morning' : ' mornings';
  if (peak === 0) when = 'Little risk all week';
  return { days: days, peak: peak, when: when, tips: BWR[kind].tips[peak].join('\n'), band: days[0].day.charAt(0) + days[0].day.slice(1).toLowerCase() + ' ' + days[0].date + ' – ' + days[4].day.charAt(0) + days[4].day.slice(1).toLowerCase() + ' ' + days[4].date };
}
function bwrApply(kind, data) {
  var R = BWR[kind], idx = bwIndex_(), P = 'bw:' + kind + ':', pk = Math.max(0, Math.min(4, +data.peak || 0));
  if (!idx[P + 'peak:level']) throw new Error('Could not find the ' + (kind === 'heat' ? 'Heat' : 'Cold') + ' Risk slide.');
  var lightTxt = function (l) { return l <= 1 ? '#0E2142' : '#FFFFFF'; };
  (data.days || []).forEach(function (d, i) {
    var N = P + 'd' + (i + 1) + ':', l = Math.max(0, Math.min(4, +d.level || 0)), col = R.colors[l];
    if (d.day) bw7SetText_(idx[N + 'day'], d.day); if (d.date) bw7SetText_(idx[N + 'date'], d.date);
    if (d.main !== '' && d.main !== undefined && d.main !== null) bw7SetTemp_(idx[N + 'main'], Math.round(+d.main));
    if (d.feels !== '' && d.feels !== undefined && d.feels !== null) { bw7SetTemp_(idx[N + 'feels'], Math.round(+d.feels)); try { idx[N + 'feels'].asShape().getText().getTextStyle().setForegroundColor(col === 'C8E6FF' || col === '9BD3A4' ? '#E8F4FF' : '#' + col); } catch (e) { } }
    if (d.night !== '' && d.night !== undefined && d.night !== null) bw7SetText_(idx[N + 'night'], R.night + ' ' + Math.round(+d.night) + '°');
    if (idx[N + 'riskbox']) idx[N + 'riskbox'].asShape().getFill().setSolidFill('#' + col);
    var name = R.levels[l].toUpperCase(); bw7SetText_(idx[N + 'risk'], name, lightTxt(l)); try { idx[N + 'risk'].asShape().getText().getTextStyle().setFontSize(name.length > 6 ? 17 : 22); } catch (e) { }
    bw7SetText_(idx[N + 'risklab'], 'RISK', lightTxt(l));
  });
  bw7SetText_(idx[P + 'peak:level'], R.levels[pk].toUpperCase());
  if (idx[P + 'peak:bar']) idx[P + 'peak:bar'].asShape().getFill().setSolidFill('#' + R.colors[pk]);
  if (data.when) bw7SetText_(idx[P + 'peak:when'], data.when);
  if (typeof data.tips === 'string' && data.tips.trim()) bw7SetText_(idx[P + 'tips'], data.tips.trim().split('\n').filter(String).map(function (t) { return '•  ' + t.trim(); }).join('\n'));
  if (data.band) bw7SetText_(idx[P + 'band'], data.band);
  bw7SetText_(idx[P + 'issued'], 'Issued ' + Utilities.formatDate(new Date(), BW7_TZ, 'M/d/yy · h:mm a'));
  bwxSkipParts_(idx);
  return { ok: true };
}

// ================================================================ SNOW TYPE
var BWS_TYPES = ['Heavy, wet snow', 'Standard snow', 'Light, fluffy snow'];
function bwsState() {
  var idx = bwIndex_(), g = function (k) { return bw7Txt_(idx['bw:st:' + k] || null); };
  var now = new Date(), st = new Date(Math.ceil(now.getTime() / 3600000) * 3600000);
  var t = PropertiesService.getDocumentProperties().getProperty('bwstype');
  return { found: !!idx['bw:st:why'], band: g('band'), why: g('why'), amount: g('amount'), type: t === null ? 1 : +t, types: BWS_TYPES,
    start: bwiLocal_(st.getTime(), "yyyy-MM-dd'T'HH:mm"), end: bwiLocal_(st.getTime() + 36 * 3600000, "yyyy-MM-dd'T'HH:mm") };
}
function bwsTempPhrase_(t) {
  if (t >= 32) return 'right around freezing (32–34°)'; if (t >= 30) return 'near 30–32°'; if (t >= 27) return 'in the upper 20s'; if (t >= 23) return 'in the mid 20s';
  if (t >= 20) return 'in the lower 20s'; if (t >= 13) return 'in the teens'; return 'in the single digits';
}
// snow type from the NWS grid: snow-to-liquid ratio and the temperature while snow is falling
function bwsNws(start, end) {
  var t0 = bwiMs_(start), t1 = bwiMs_(end); if (t1 <= t0) throw new Error('The end time has to be after the start time.');
  var U = bwxUrls_(BWX_HOME), grid = bwxGet_(U.grid); if (!grid) throw new Error('The NWS forecast grid did not load. Try again in a minute.');
  var snow = bwiSum_(grid, 'snowfallAmount', t0, t1, true);
  if (snow < 0.1) return { notes: ['No accumulating snow in the NWS forecast for that window. Check the start and end times.'], snow: snow };
  var liq = 0, tw = 0, tsum = 0;
  ((grid.properties.quantitativePrecipitation || {}).values || []).forEach(function (v) {
    var p = String(v.validTime).split('/'), s = Math.max(new Date(p[0]).getTime(), t0), e = Math.min(new Date(p[0]).getTime() + bw7Dur_(p[1]) * 3600000, t1);
    if (e <= s || v.value === null) return;
    var sn = bwiSum_(grid, 'snowfallAmount', s, e, true); if (sn <= 0) return;                     // only liquid that falls as snow
    liq += bwiSum_(grid, 'quantitativePrecipitation', s, e, true);
    var tc = bwxGrid_(grid, 'temperature', s, e, 'first'); if (tc !== null) { tsum += tc * sn; tw += sn; }
  });
  var slr = liq > 0.01 ? snow / liq : null, temp = tw ? tsum / tw : null;
  var type = 1;
  if ((temp !== null && temp >= 31) || (slr !== null && slr < 8.5)) type = 0;
  else if ((temp !== null && temp <= 22) || (slr !== null && slr >= 13)) type = 2;
  var why = (temp !== null ? 'Temperatures ' + bwsTempPhrase_(temp) + ' while the snow falls' : 'Based on the NWS forecast') + (slr ? ', with about a ' + Math.round(slr) + ' : 1 snow ratio.' : '.');
  return { type: type, amount: bwiRange_(snow, '″').replace('About ', '~'), why: why, notes: [],
    src: 'NWS grid: ' + (Math.round(snow * 10) / 10) + '″ snow from ' + (Math.round(liq * 100) / 100) + '″ liquid' + (slr ? ' (' + (Math.round(slr * 10) / 10) + ':1)' : '') + (temp !== null ? ', avg ' + Math.round(temp) + '° while snowing' : ''),
    band: bwiLocal_(t0, 'EEE M/d') + (bwiLocal_(t0, 'M/d') === bwiLocal_(t1, 'M/d') ? '' : ' – ' + bwiLocal_(t1, 'EEE M/d')) };
}
function bwsApply(data) {
  var idx = bwIndex_(), pick = Math.max(0, Math.min(2, +data.type || 0));
  if (!idx['bw:st:why']) throw new Error('Could not find the Snow Type slide.');
  for (var i = 0; i < 3; i++) {
    var on = i === pick;
    if (idx['bw:st:dim' + i]) idx['bw:st:dim' + i].asShape().getFill().setSolidFill('#0E2142', on ? 0 : 0.55);
    if (idx['bw:st:frame' + i]) try { idx['bw:st:frame' + i].asShape().getBorder().getLineFill().setSolidFill('#F6C85C', on ? 1 : 0); } catch (e) { }
    if (idx['bw:st:ribbon' + i]) idx['bw:st:ribbon' + i].asShape().getFill().setSolidFill('#F6C85C', on ? 1 : 0);
    bw7SetText_(idx['bw:st:ribtxt' + i], on ? 'THIS STORM' : ' ');
  }
  if (data.band) bw7SetText_(idx['bw:st:band'], data.band);
  if (data.why) bw7SetText_(idx['bw:st:why'], data.why);
  if (data.amount) bw7SetText_(idx['bw:st:amount'], data.amount);
  bw7SetText_(idx['bw:st:issued'], 'Issued ' + Utilities.formatDate(new Date(), BW7_TZ, 'M/d/yy · h:mm a'));
  PropertiesService.getDocumentProperties().setProperty('bwstype', String(pick));
  bwxSkipParts_(idx);
  return { ok: true };
}

// ================================================================ SEASONAL AVERAGES
// Daily 1991–2020 normals: highs, lows and precipitation from New Haven–Tweed (KHVN), snowfall from Bridgeport (KBDR, the
// closest shoreline station with snow normals). Index = day of a leap year (Jan 1 = 0, Feb 29 = 59).
var BWA_N = /*@@NORMALS@@*/null;
var BWA_SEASONS = { spring: { name: 'Spring' }, summer: { name: 'Summer' }, fall: { name: 'Fall' }, winter: { name: 'Winter' } };
var BWA_ORDER = ['winter', 'spring', 'summer', 'fall'];
var BWA_TERMS = [[485, 324.96, 1934.136], [203, 337.23, 32964.467], [199, 342.08, 20.186], [182, 27.85, 445267.112], [156, 73.14, 45036.886], [136, 171.52, 22518.443],
  [77, 222.54, 65928.934], [74, 296.72, 3034.906], [70, 243.58, 9037.513], [58, 119.81, 33718.147], [52, 297.17, 150.678], [50, 21.02, 2281.226], [45, 247.54, 29929.562],
  [44, 325.15, 31555.956], [29, 60.93, 4443.417], [18, 155.12, 67555.328], [17, 288.79, 4562.452], [16, 198.04, 62894.029], [14, 199.76, 31436.921], [12, 95.39, 14577.848],
  [12, 287.11, 31931.756], [12, 320.81, 34777.259], [9, 227.73, 1222.114], [8, 15.45, 16859.074]];
// equinox / solstice instant (Meeus, Astronomical Algorithms ch. 27). q: 0 March, 1 June, 2 September, 3 December
function bwaSolstice_(year, q) {
  var Y = (year - 2000) / 1000, C = [[2451623.80984, 365242.37404, 0.05169, -0.00411, -0.00057], [2451716.56767, 365241.62603, 0.00325, 0.00888, -0.00030],
    [2451810.21715, 365242.01767, -0.11575, 0.00337, 0.00078], [2451900.05952, 365242.74049, -0.06223, -0.00823, 0.00032]][q];
  var J0 = C[0] + C[1] * Y + C[2] * Y * Y + C[3] * Y * Y * Y + C[4] * Y * Y * Y * Y, T = (J0 - 2451545) / 36525, r = Math.PI / 180;
  var Wd = (35999.373 * T - 2.47) * r, dl = 1 + 0.0334 * Math.cos(Wd) + 0.0007 * Math.cos(2 * Wd), S = 0;
  BWA_TERMS.forEach(function (t) { S += t[0] * Math.cos((t[1] + t[2] * T) * r); });
  return (J0 + 0.00001 * S / dl - 2440587.5) * 86400000 - 69000;   // TT -> UTC (about 69 s)
}
function bwaLocalIso_(ms) { return Utilities.formatDate(new Date(ms), BW7_TZ, 'yyyy-MM-dd'); }
function bwaAddDay_(iso, n) { var p = iso.split('-'), d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n, 12)); return Utilities.formatDate(d, 'UTC', 'yyyy-MM-dd'); }
function bwaIdx_(iso) { var p = iso.split('-'); return Math.round((Date.UTC(2024, +p[1] - 1, +p[2]) - Date.UTC(2024, 0, 1)) / 86400000); }
// season window in local (Eastern) dates. Winter of `year` starts in December of that year.
function bwaRange_(key, year) {
  var q = { spring: 0, summer: 1, fall: 2, winter: 3 }[key];
  var start = bwaLocalIso_(bwaSolstice_(year, q)), nx = q === 3 ? bwaSolstice_(year + 1, 0) : bwaSolstice_(year, q + 1);
  return { start: start, end: bwaAddDay_(bwaLocalIso_(nx), -1) };
}
function bwaSun_(iso) {   // NOAA sunrise / sunset for Branford: {rise, set, mins}
  var p = iso.split('-'), y = +p[0], N = Math.round((Date.UTC(y, +p[1] - 1, +p[2]) - Date.UTC(y, 0, 0)) / 86400000);
  var lat = BWX_HOME.lat, lon = BWX_HOME.lon, g = 2 * Math.PI / 365 * (N - 1), r = Math.PI / 180;
  var eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  var dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  var ha = Math.acos(Math.cos(90.833 * r) / (Math.cos(lat * r) * Math.cos(dec)) - Math.tan(lat * r) * Math.tan(dec)) / r;
  var day = Date.UTC(y, +p[1] - 1, +p[2]), f = function (m) { return Utilities.formatDate(new Date(day + m * 60000), BW7_TZ, 'h:mm a'); };
  return { rise: f(720 - 4 * (lon + ha) - eq), set: f(720 - 4 * (lon - ha) - eq), mins: Math.round(8 * ha) };
}
function bwaHm_(m) { m = Math.abs(Math.round(m)); return Math.floor(m / 60) + 'h ' + ('0' + (m % 60)).slice(-2) + 'm'; }
function bwaPart_(iso) { var d = +iso.split('-')[2]; return (d <= 10 ? 'Early ' : d <= 20 ? 'Mid ' : 'Late ') + Utilities.formatDate(new Date(iso + 'T12:00:00Z'), 'UTC', 'MMMM'); }
function bwaNice_(iso, pat) { return Utilities.formatDate(new Date(iso + 'T12:00:00Z'), 'UTC', pat || 'EEE, MMM d'); }
// everything that goes on the slide for one season
function bwaCompute(key, year) {
  key = String(key); year = +year; var S = BWA_SEASONS[key]; if (!S) throw new Error('Unknown season ' + key);
  var R = bwaRange_(key, year), N = BWA_N, days = [];
  for (var d = R.start; d <= R.end; d = bwaAddDay_(d, 1)) days.push(d);
  var mdl = function (a) { return a[Math.floor((a.length - 1) / 2)]; };
  var hm = function (t) { var m = /(\d+):(\d+) (\w)/.exec(t); return (+m[1] % 12) * 60 + +m[2] + (m[3] === 'P' ? 720 : 0); };
  // middle row: the true middle of spring and fall; the coldest / hottest time of year for winter and summer
  // (center of the stretch where the average high + low bottoms out or peaks)
  var mid, midLabel;
  if (key === 'winter' || key === 'summer') {
    var best = null, run = [];
    days.forEach(function (d) { var i = bwaIdx_(d), v = (N.hi[i] + N.lo[i]) * (key === 'winter' ? -1 : 1); if (best === null || v > best) { best = v; run = []; } if (v === best) run.push(d); });
    mid = mdl(run); midLabel = key === 'winter' ? 'Coldest Time of Year' : 'Hottest Time of Year';
  } else { mid = days[Math.floor((days.length - 1) / 2)]; midLabel = 'Middle of ' + S.name; }
  var row = function (iso, label) {
    var i = bwaIdx_(iso), s = bwaSun_(iso);
    return { label: label, date: bwaNice_(iso), iso: iso, high: N.hi[i], low: N.lo[i], rise: s.rise, set: s.set, daylight: bwaHm_(s.mins), mins: s.mins };
  };
  var rows = [row(R.start, 'First Day of ' + S.name), row(mid, midLabel), row(R.end, 'Last Day of ' + S.name)];
  var pr = 0, sn = 0, longest = 0, longIso = R.start, lateRise = -1, riseDays = [], lateSet = -1, setDays = [];
  days.forEach(function (iso) {
    var i = bwaIdx_(iso), su = bwaSun_(iso), r = hm(su.rise), st = hm(su.set); pr += N.pr[i]; sn += N.sn[i];
    if (su.mins > longest) { longest = su.mins; longIso = iso; }
    if (r > lateRise) { lateRise = r; riseDays = []; } if (r === lateRise) riseDays.push([iso, su.rise]);
    if (st > lateSet) { lateSet = st; setDays = []; } if (st === lateSet) setDays.push([iso, su.set]);
  });
  var dDay = rows[2].mins - rows[0].mins, dHi = rows[2].high - rows[0].high;
  var tiles = [{ label: 'AVG PRECIPITATION', value: (Math.round(pr * 10) / 10).toFixed(1) + '″', note: 'Rain + melted snow, all season' }];
  if (key === 'summer') tiles.push({ label: 'LONGEST DAY', value: bwaHm_(longest), note: bwaNice_(longIso, 'MMM d') + ' · the summer solstice' });
  else tiles.push({ label: 'AVG SNOWFALL', value: (sn < 0.95 ? (Math.round(sn * 10) / 10).toFixed(1) : Math.round(sn)) + '″', note: key === 'winter' ? 'Most of the year’s snow' : key === 'spring' ? 'Mostly in March' : 'Mostly in December' });
  tiles.push({ label: dDay >= 0 ? 'DAYLIGHT GAINED' : 'DAYLIGHT LOST', value: (dDay >= 0 ? '+' : '−') + bwaHm_(dDay), note: 'From the first day to the last day' });
  if (key === 'winter') { var lr = mdl(riseDays); tiles.push({ label: 'LATEST SUNRISE', value: lr[1], note: 'Around ' + bwaNice_(lr[0], 'MMM d') + ', weeks after the shortest day' }); }
  else if (key === 'summer') { var ls = mdl(setDays); tiles.push({ label: 'LATEST SUNSET', value: ls[1], note: 'Around ' + bwaNice_(ls[0], 'MMM d') + ', days after the longest day' }); }
  else tiles.push({ label: key === 'spring' ? 'THE WARM-UP' : 'THE COOL-DOWN', value: (dHi >= 0 ? '+' : '−') + Math.abs(dHi) + '°', note: 'Change in the average high' });
  var y2 = key === 'winter' ? year + 1 : year;
  return { key: key, year: year, name: S.name, rows: rows, tiles: tiles,
    title: S.name + ' ' + (key === 'winter' ? year + '–' + String(y2).slice(-2) : year),
    range: bwaNice_(R.start, 'MMM d, yyyy') + ' – ' + bwaNice_(R.end, 'MMM d, yyyy') };
}
// which season the panel should start on: the current one, or the next one if it starts within 3 weeks
function bwaState() {
  var idx = bwIndex_(), today = Utilities.formatDate(new Date(), BW7_TZ, 'yyyy-MM-dd'), y = +today.slice(0, 4), soon = bwaAddDay_(today, 21), pick = null;
  [[y - 1, 'winter'], [y, 'spring'], [y, 'summer'], [y, 'fall'], [y, 'winter']].forEach(function (c) { var r = bwaRange_(c[1], c[0]); if (r.start <= soon) pick = c; });
  var has = {}; BWA_ORDER.forEach(function (k) { has[k] = !!idx['bw:sa:' + k + ':r0:high']; });
  return { season: pick[1], year: pick[0], has: has, seasons: BWA_ORDER.map(function (k) { return { key: k, name: BWA_SEASONS[k].name }; }) };
}
function bwaApply(key, year) {
  var idx = bwIndex_(), c = bwaCompute(key, year), P = 'bw:sa:' + key + ':';
  if (!idx[P + 'r0:high']) throw new Error('Could not find the ' + c.name + ' Seasonal Averages slide.');
  var T = function (k, v) { if (idx[P + k]) bw7SetText_(idx[P + k], String(v)); };
  T('title', c.title); T('range', c.range);
  c.rows.forEach(function (r, i) {
    T('r' + i + ':label', r.label.toUpperCase()); T('r' + i + ':date', r.date); T('r' + i + ':high', r.high + '°'); T('r' + i + ':low', r.low + '°');
    T('r' + i + ':rise', r.rise); T('r' + i + ':set', r.set); T('r' + i + ':daylight', r.daylight);
  });
  c.tiles.forEach(function (t, i) { T('t' + i + ':label', t.label); T('t' + i + ':value', t.value); T('t' + i + ':note', t.note); });
  return c;
}

// ================================================================ AIR QUALITY FORECAST
// Source 1 (preferred): AirNow, the official EPA / CT DEEP forecast (needs a free AirNow API key, saved once in the panel).
// Source 2 (no key): Open-Meteo air quality model (CAMS), an automatic estimate.
var BWQ_CATS = [['Good', '#3FBF4F', '#0E2142', 'Air quality is great. A perfect day to be outside!'],
  ['Moderate', '#F2D33B', '#0E2142', 'Air quality is acceptable for most people. Those who are unusually sensitive should consider cutting back on long or heavy outdoor activity.'],
  ['Unhealthy for Sensitive Groups', '#F28C28', '#0E2142', 'People with asthma, heart or lung disease, older adults, children and teens should cut back on long or heavy outdoor activity. Everyone else is OK.'],
  ['Unhealthy', '#E5484D', '#FFFFFF', 'Everyone should cut back on long or heavy outdoor activity. Sensitive groups should avoid it and keep outdoor time short.'],
  ['Very Unhealthy', '#8F3F97', '#FFFFFF', 'Health alert: everyone should avoid long or heavy outdoor activity. Sensitive groups should stay indoors and keep activity light.'],
  ['Hazardous', '#7E0023', '#FFFFFF', 'Health warning: everyone should avoid all outdoor activity. Stay inside with windows closed.']];
var BWQ_BREAKS = [0, 50, 100, 150, 200, 300, 500];
var BWQ_THREATS = ['Ozone', 'Particles (PM2.5)', 'Wildfire Smoke', 'Dust (PM10)', 'Nitrogen Dioxide', 'None'];
function bwqCat_(aqi) { aqi = +aqi; for (var k = 0; k < 6; k++) if (aqi <= BWQ_BREAKS[k + 1]) return k; return 5; }
function bwqState() {
  var idx = bwIndex_(), key = PropertiesService.getScriptProperties().getProperty('bwaqkey') || '';
  return { found: !!idx['bw:aq:num'], hasKey: !!key, cats: BWQ_CATS.map(function (c) { return c[0]; }), threats: BWQ_THREATS, today: Utilities.formatDate(new Date(), BW7_TZ, 'yyyy-MM-dd') };
}
function bwqSaveKey(k) { var p = PropertiesService.getScriptProperties(); if (k) p.setProperty('bwaqkey', String(k).trim()); else p.deleteProperty('bwaqkey'); return !!k; }
// returns up to 4 days: [{date, aqi, cat, threat, discussion}], plus which source answered
function bwqFetch(source) {
  var key = PropertiesService.getScriptProperties().getProperty('bwaqkey'), days = [], notes = [], used = null;
  var today = Utilities.formatDate(new Date(), BW7_TZ, 'yyyy-MM-dd');
  if (source !== 'model' && key) {
    var r = UrlFetchApp.fetch('https://www.airnowapi.org/aq/forecast/latLong/?format=application/json&latitude=' + BWX_HOME.lat + '&longitude=' + BWX_HOME.lon +
      '&date=' + today + '&distance=50&API_KEY=' + encodeURIComponent(key), { muteHttpExceptions: true });
    if (r.getResponseCode() === 200) {
      var by = {};
      JSON.parse(r.getContentText()).forEach(function (f) {
        var d = String(f.DateForecast).trim(), n = f.Category && f.Category.Number ? f.Category.Number - 1 : null;
        var aqi = f.AQI > 0 ? f.AQI : (n !== null ? [25, 75, 125, 175, 250, 400][Math.min(5, n)] : null); if (aqi === null) return;
        var par = String(f.ParameterName), th = par === 'O3' ? 'Ozone' : par === 'PM2.5' ? 'Particles (PM2.5)' : par === 'PM10' ? 'Dust (PM10)' : par;
        if (/smoke|wildfire/i.test(f.Discussion || '') && par !== 'O3') th = 'Wildfire Smoke';
        if (!by[d] || aqi > by[d].aqi) by[d] = { date: d, aqi: aqi, exact: f.AQI > 0, threat: th, discussion: f.Discussion || '', area: f.ReportingArea, action: !!f.ActionDay };
      });
      Object.keys(by).sort().forEach(function (d) { if (d >= today) days.push(by[d]); });
      if (days.length) used = 'airnow'; else notes.push('AirNow had no forecast posted for this area yet, so this uses the model.');
    } else notes.push('AirNow did not answer (check the API key). Using the model instead.');
  }
  if (!used) {
    var m = bwxGet_('https://air-quality-api.open-meteo.com/v1/air-quality?latitude=' + BWX_HOME.lat + '&longitude=' + BWX_HOME.lon +
      '&hourly=us_aqi,us_aqi_pm2_5,us_aqi_ozone,us_aqi_pm10,us_aqi_nitrogen_dioxide&timezone=America%2FNew_York&forecast_days=4');
    if (!m || !m.hourly) throw new Error('The air quality data did not load. Try again in a minute.');
    var H = m.hourly, per = {};
    H.time.forEach(function (t, i) {
      var d = t.substr(0, 10), v = H.us_aqi[i]; if (v === null || d < today) return;
      if (!per[d] || v > per[d].aqi) {
        var parts = [['Particles (PM2.5)', H.us_aqi_pm2_5[i]], ['Ozone', H.us_aqi_ozone[i]], ['Dust (PM10)', H.us_aqi_pm10[i]], ['Nitrogen Dioxide', H.us_aqi_nitrogen_dioxide[i]]];
        parts.sort(function (a, b) { return (b[1] || 0) - (a[1] || 0); });
        per[d] = { date: d, aqi: v, exact: true, threat: parts[0][0], discussion: '' };
      }
    });
    Object.keys(per).sort().forEach(function (d) { days.push(per[d]); }); used = 'model';
  }
  days.forEach(function (d) { d.cat = bwqCat_(d.aqi); if (d.cat === 0) d.threat = 'None'; d.msg = BWQ_CATS[d.cat][3]; });
  return { source: used, days: days, notes: notes };
}
function bwqApply(data) {   // data: {date, aqi, cat, threat, msg, source, next:[{date, aqi, cat}, ...]}
  var idx = bwIndex_(), P = 'bw:aq:';
  if (!idx[P + 'num']) throw new Error('Could not find the Air Quality slide.');
  var aqi = Math.max(0, Math.round(+data.aqi || 0)), k = data.cat !== undefined && data.cat !== '' ? +data.cat : bwqCat_(aqi), C = BWQ_CATS[k];
  var dayName = function (iso) { return Utilities.formatDate(new Date(iso + 'T12:00:00Z'), 'UTC', 'EEEE'); };
  bw7SetText_(idx[P + 'date'], Utilities.formatDate(new Date(data.date + 'T12:00:00Z'), 'UTC', 'EEEE, MMMM d'));
  bw7SetText_(idx[P + 'num'], String(aqi), C[1]);
  if (idx[P + 'catchip']) idx[P + 'catchip'].asShape().getFill().setSolidFill(C[1]);
  bw7SetText_(idx[P + 'cat'], C[0].toUpperCase(), C[2]);
  try { idx[P + 'cat'].asShape().getText().getTextStyle().setFontSize(C[0].length > 20 ? 14 : 18); } catch (e) { }
  bw7SetText_(idx[P + 'threat'], data.threat || 'None');
  bw7SetText_(idx[P + 'msg'], data.msg || C[3]);
  var alert = aqi > 100;   // CT DEEP issues an Air Quality Alert when the forecast is Unhealthy for Sensitive Groups or worse
  if (idx[P + 'alert']) idx[P + 'alert'].asShape().getFill().setSolidFill(C[1], alert ? 1 : 0);
  bw7SetText_(idx[P + 'alerttxt'], alert ? 'AIR QUALITY ALERT' : ' ', C[2]);
  (data.next || []).slice(0, 2).forEach(function (n, j) {
    var D = P + 'd' + (j + 1) + ':', has = n && n.aqi !== '' && n.aqi !== null && n.aqi !== undefined, kk = has ? bwqCat_(n.aqi) : 0;
    bw7SetText_(idx[D + 'day'], n && n.date ? dayName(n.date).toUpperCase() : ' ');
    bw7SetText_(idx[D + 'num'], has ? String(Math.round(+n.aqi)) : '--', has ? BWQ_CATS[kk][1] : '#AAC3EB');
    bw7SetText_(idx[D + 'cat'], has ? BWQ_CATS[kk][0].toUpperCase() : 'NOT YET FORECAST');
    if (idx[D + 'bar']) idx[D + 'bar'].asShape().getFill().setSolidFill(has ? BWQ_CATS[kk][1] : '#AAC3EB');
  });
  // slide the marker along the color scale (each color band is the same width)
  var s0 = idx[P + 'seg0'], s5 = idx[P + 'seg5'];
  if (s0 && s5) {
    var x0 = s0.getLeft(), w = (s5.getLeft() + s5.getWidth() - x0) / 6, kb = bwqCat_(aqi), lo = BWQ_BREAKS[kb], hi = BWQ_BREAKS[kb + 1];
    var cx = x0 + w * (kb + Math.min(1, Math.max(0, (Math.min(aqi, 500) - lo) / (hi - lo))));
    ['bubble', 'bubtxt', 'ptr'].forEach(function (t) { var el = idx[P + t]; if (el) el.setLeft(cx - el.getWidth() / 2); });
    bw7SetText_(idx[P + 'bubtxt'], String(aqi));
  }
  bw7SetText_(idx[P + 'src'], data.source === 'airnow' ? 'Info from AirNow.gov · official forecast from CT DEEP' : 'Automatic estimate from the Open-Meteo air quality model (CAMS) · check AirNow.gov for official forecasts');
  bwxSkipParts_(idx);
  return { ok: true };
}

// ---------------------------------------------------------------- Month in Review chart geometry (shared by the deck builder and the script)
// o: {days:[{hi,lo,nhi,nlo,pr,sn}], snowy:bool}. Returns pixel boxes on a 1920 x 1080 slide.
var BWM_T = { x0: 130, x1: 1196, y0: 478, y1: 950 }, BWM_R = { x0: 1310, x1: 1846, y0: 486, y1: 700 };
function bwmGeom(o) {
  var D = o.days, n = D.length, T = BWM_T, R = BWM_R, g = { bars: [], band: [], ylab: [], xlab: [], rbars: [], rylab: [], rxlab: [] };
  var mn = 999, mx = -999, wi = 0, ci = 0;
  D.forEach(function (d, i) { if (d.lo < mn) { mn = d.lo; ci = i; } if (d.hi > mx) { mx = d.hi; wi = i; } mn = Math.min(mn, d.nlo); mx = Math.max(mx, d.nhi); });
  D.forEach(function (d, i) { if (d.lo < D[ci].lo) ci = i; if (d.hi > D[wi].hi) wi = i; });
  var lo = Math.floor((mn - 3) / 10) * 10, hi = Math.ceil((mx + 7) / 10) * 10, step = hi - lo > 80 ? 20 : 10;
  var Y = function (v) { return T.y1 - (v - lo) / (hi - lo) * (T.y1 - T.y0); }, slot = (T.x1 - T.x0) / n, bw = Math.min(16, slot * 0.5);
  D.forEach(function (d, i) {
    var top = Y(d.hi), h = Math.max(6, Y(d.lo) - top);
    g.bars.push({ x: T.x0 + slot * (i + 0.5) - bw / 2, y: top, w: bw, h: h, warm: d.hi + d.lo > d.nhi + d.nlo });
    g.band.push({ x: T.x0 + slot * i, y: Y(d.nhi), w: slot + 0.6, h: Math.max(2, Y(d.nlo) - Y(d.nhi)) });
  });
  for (var v = lo; v <= hi; v += step) g.ylab.push({ v: v, y: Y(v) });
  [1, 5, 10, 15, 20, 25, n].forEach(function (d) { g.xlab.push({ d: d, x: T.x0 + slot * (d - 0.5) }); });
  g.hilab = { v: D[wi].hi, x: T.x0 + slot * (wi + 0.5), y: Y(D[wi].hi) - 36 };
  g.lolab = { v: D[ci].lo, x: T.x0 + slot * (ci + 0.5), y: Y(D[ci].lo) + 6 };
  g.freeze = lo < 32 && 32 < hi ? Y(32) : null;
  // running total (snow in snowy months, otherwise rain)
  var key = o.snowy ? 'sn' : 'pr', nkey = o.snowy ? 'nsn' : 'npr', run = 0, nrun = 0, rs = (R.x1 - R.x0) / n;
  D.forEach(function (d) { nrun += d[nkey] || 0; });
  var top = Math.max(D.reduce(function (a, d) { return a + (d[key] || 0); }, 0), nrun) * 1.12, st = 0.25;
  [0.25, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 15, 20, 30, 50].some(function (s) { st = s; return s * 3 >= top; });
  var ymax = st * 3, RY = function (v) { return R.y1 - v / ymax * (R.y1 - R.y0); };
  D.forEach(function (d, i) { run += d[key] || 0; g.rbars.push({ x: R.x0 + rs * i + rs * 0.1, y: RY(run), w: rs * 0.8, h: Math.max(0.5, R.y1 - RY(run)) }); });
  for (var k = 0; k <= 3; k++) g.rylab.push({ v: st * k, y: RY(st * k) });
  [1, 10, 20, n].forEach(function (d) { g.rxlab.push({ d: d, x: R.x0 + rs * (d - 0.5) }); });
  g.total = run; g.ntotal = nrun; g.tot = { y: RY(run) }; g.norm = { x0: R.x0, y0: R.y1, x1: R.x1, y1: RY(nrun) };
  return g;
}

// ================================================================ MONTH IN REVIEW (one themed slide per month)
// Temps: New Haven-Tweed (missing days filled from Bridgeport). Rain & snow: NWS co-op observer in Guilford (morning reading,
// so each report counts for the day before), gaps filled from the CoCoRaHS gauge near the Branford line. Normals: 1991-2020.
var BWM_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
var BWM_BARS = { 1: ['FFB25C', '8FD3FF', 'BFE6FF'], 2: ['FFB36B', 'B9C8FF', 'FFB3CF'], 3: ['FFB36B', 'A9D6FF', 'F6C85C'], 4: ['FFB36B', 'A9D6FF', 'F0C446'], 5: ['FFB36B', 'B8D8FF', 'F6AACB'],
  6: ['FFB347', '8FE0FF', 'FFD34D'], 7: ['FF8A6B', '8FC8FF', 'F6C85C'], 8: ['FFB347', '8FE0FF', 'FFE0A3'], 9: ['FFB347', 'A9D6FF', 'FFC93C'], 10: ['F8B450', 'A9CBF5', 'F8B450'],
  11: ['F2A35E', 'A9CBF5', 'E9B872'], 12: ['FFB36B', 'A9CBF5', 'F3D27A'] };   // warm bar, cool bar, accent
function bwmState() {
  var idx = bwIndex_(), now = new Date(), y = +Utilities.formatDate(now, BW7_TZ, 'yyyy'), m = +Utilities.formatDate(now, BW7_TZ, 'M') - 1;
  if (m === 0) { m = 12; y--; }
  var has = {}; for (var k = 1; k <= 12; k++) has[k] = !!idx['bw:mr:' + ('0' + k).slice(-2) + ':title'];
  return { year: y, month: m, has: has, names: BWM_NAMES };
}
function bwmAcis_(bodies) {
  var rs = UrlFetchApp.fetchAll(bodies.map(function (b) { return { url: 'https://data.rcc-acis.org/StnData', method: 'post', contentType: 'application/json', payload: JSON.stringify(b), muteHttpExceptions: true }; }));
  return rs.map(function (r) { if (r.getResponseCode() !== 200) throw new Error('The NOAA climate data (ACIS) did not answer. Try again in a minute.'); return JSON.parse(r.getContentText()); });
}
function bwmNum_(v) { if (v === undefined || v === null || v === 'M' || v === 'S' || /A$/.test(String(v))) return null; return v === 'T' ? 0 : parseFloat(v); }
function bwmOrd_(n) { var t = n % 100, s = (t >= 11 && t <= 13) ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'); return n + s; }
function bwmCompute(y, m) {
  y = +y; m = +m; var n = new Date(y, m, 0).getDate(), mm = ('0' + m).slice(-2), s = y + '-' + mm + '-01', e = y + '-' + mm + '-' + ('0' + n).slice(-2);
  var today = Utilities.formatDate(new Date(), BW7_TZ, 'yyyy-MM-dd'); if (e >= today) throw new Error(BWM_NAMES[m - 1] + ' ' + y + ' isn’t over yet. Pick a finished month.');
  var nx = Utilities.formatDate(new Date(Date.UTC(y, m - 1, n + 1, 12)), 'UTC', 'yyyy-MM-dd'), s2 = Utilities.formatDate(new Date(Date.UTC(y, m - 1, 2, 12)), 'UTC', 'yyyy-MM-dd');
  var R = bwmAcis_([
    { sid: 'KHVN', sdate: s, edate: e, elems: [{ name: 'maxt' }, { name: 'mint' }, { name: 'pcpn' }, { name: 'maxt', normal: '1' }, { name: 'mint', normal: '1' }, { name: 'pcpn', normal: '1' }] },
    { sid: 'KBDR', sdate: s, edate: e, elems: [{ name: 'maxt' }, { name: 'mint' }, { name: 'snow', normal: '1' }] },
    { sid: '063210', sdate: s2, edate: nx, elems: [{ name: 'pcpn' }, { name: 'snow' }] },
    { sid: 'US1CTNH0056', sdate: s2, edate: nx, elems: [{ name: 'pcpn' }, { name: 'snow' }] },
    { sid: 'KHVN', sdate: '1948-' + mm, edate: y + '-' + mm, elems: [{ name: 'avgt', interval: [1, 0], duration: 'mly', reduce: { reduce: 'mean', add: 'mcnt' } }] }]);
  var H = R[0].data, B = R[1].data, G = R[2].data || [], C = R[3].data || [], TP = R[4].data, days = [], gaps = 0, pgaps = 0;
  if (!H || H.length < n) throw new Error('Tweed data for that month is not available yet.');
  for (var i = 0; i < n; i++) {
    var h = H[i], b = B[i] || [], hi = bwmNum_(h[1]), lo = bwmNum_(h[2]);
    if (hi === null) { hi = bwmNum_(b[1]); gaps++; } if (lo === null) lo = bwmNum_(b[2]);
    if (i === n - 1 && (hi === null || lo === null)) throw new Error(BWM_NAMES[m - 1] + ' ' + n + '’s temperatures aren’t posted yet. Try again later today.');   // (never count it as 0°)
    var p = G[i] ? bwmNum_(G[i][1]) : null; if (p === null && C[i]) p = bwmNum_(C[i][1]); if (p === null) pgaps++;
    var sn = G[i] ? bwmNum_(G[i][2]) : null; if (sn === null && C[i]) sn = bwmNum_(C[i][2]);
    days.push({ date: h[0], hi: hi === null ? 0 : Math.round(hi), lo: lo === null ? 0 : Math.round(lo), nhi: +h[4], nlo: +h[5], npr: bwmNum_(h[6]) || 0, pr: p || 0, sn: sn || 0, nsn: bwmNum_(b[3]) || 0 });
  }
  var sum = function (k) { return days.reduce(function (a, d) { return a + d[k]; }, 0); };
  var avg = days.reduce(function (a, d) { return a + (d.hi + d.lo) / 2; }, 0) / n, navg = days.reduce(function (a, d) { return a + (d.nhi + d.nlo) / 2; }, 0) / n;
  var temps = []; TP.forEach(function (x) { var v = bwmNum_(x[1][0]); if (v !== null && x[1][1] <= 2 && x[0].indexOf(String(y)) !== 0) temps.push(v); });
  temps.push(avg); temps.sort(function (a, b) { return b - a; });
  var o = { year: y, month: m, name: BWM_NAMES[m - 1], days: days, avg: avg, navg: navg, pr: sum('pr'), npr: sum('npr'), sn: sum('sn'), nsn: sum('nsn'),
    warm_rank: temps.indexOf(avg) + 1, nt: temps.length, gaps: gaps, pgaps: pgaps };
  o.cold_rank = o.nt - o.warm_rank + 1;
  var wi = 0, ci = 0, ti = 0; days.forEach(function (d, k) { if (d.hi > days[wi].hi) wi = k; if (d.lo < days[ci].lo) ci = k; if (d.pr > days[ti].pr) ti = k; });
  var cnt = function (f) { return days.filter(f).length; };
  o.warm = [days[wi].date, days[wi].hi]; o.cool = [days[ci].date, days[ci].lo]; o.wet = [days[ti].date, days[ti].pr];
  o.rainy = cnt(function (d) { return d.pr >= 0.01; }); o.above = cnt(function (d) { return d.hi + d.lo > d.nhi + d.nlo; });
  o.d90 = cnt(function (d) { return d.hi >= 90; }); o.d80 = cnt(function (d) { return d.hi >= 80; }); o.d70 = cnt(function (d) { return d.hi >= 70; });
  o.n40 = cnt(function (d) { return d.lo <= 40; }); o.n32 = cnt(function (d) { return d.lo <= 32; });
  o.snowy = o.sn >= 1 || o.nsn >= 2;
  o.text = bwmWords_(o);
  return o;
}
function bwmWords_(o) {
  var M = o.name, n = o.days.length, dep = o.avg - o.navg, m = o.month, snowy = [1, 2, 3, 11, 12].indexOf(m) >= 0;
  var dd = function (iso) { return Utilities.formatDate(new Date(iso + 'T12:00:00Z'), 'UTC', 'EEE, MMM d'); };
  var rec = null; if (o.warm_rank <= 10) rec = [o.warm_rank, 'warmest']; else if (o.cold_rank <= 10) rec = [o.cold_rank, 'coldest'];
  var tp = rec ? 'The ' + bwmOrd_(rec[0]) + ' ' + rec[1] + ' ' + M + ' on record' : dep >= 2 ? 'A warm ' + M : dep <= -2 ? 'A chilly ' + M : 'Near-normal temperatures';
  var ratio = o.npr ? o.pr / o.npr : 1, sr = o.nsn >= 1 ? o.sn / o.nsn : null, hr = ratio, pp;
  if (snowy && sr !== null && (sr >= 1.4 || sr <= 0.5)) { pp = sr >= 1.4 ? 'extra snow' : 'not much snow'; hr = sr >= 1.4 ? 2 : 0.4; }
  else pp = ratio >= 2 ? 'way more rain than normal' : ratio >= 1.3 ? 'plenty of rain' : ratio <= 0.4 ? 'very little rain' : ratio <= 0.7 ? 'not much rain' : 'near-normal rain';
  var head = rec ? tp + ', with ' + pp : (hr > 0.7 && hr < 1.3) ? 'A pretty typical ' + M : tp + ', with ' + pp;
  var tsub = Math.abs(dep) < 0.3 ? 'Right at normal' : Math.abs(dep).toFixed(1) + '° ' + (dep > 0 ? 'above' : 'below') + ' normal';
  var dpr = o.pr - o.npr, psub = (dpr >= 0 ? '+' : '−') + Math.abs(dpr).toFixed(2) + '″ · ' + Math.round(ratio * 100) + '% of normal';
  var tiles = [['AVERAGE TEMPERATURE', o.avg.toFixed(1) + '°', tsub], [snowy ? 'RAIN + MELTED SNOW' : 'RAINFALL', o.pr.toFixed(2) + '″', psub]];
  if (snowy) { var ds = o.sn - o.nsn; tiles.push(['SNOWFALL', o.sn.toFixed(1) + '″', (ds >= 0 ? '+' : '−') + Math.abs(ds).toFixed(1) + '″ vs. normal (' + o.nsn.toFixed(1) + '″)']); }
  else if (m === 4) tiles.push(['DAYS 70° OR WARMER', String(o.d70), 'out of ' + n + ' days']);
  else if (m === 5 || m === 9) tiles.push(['DAYS 80° OR WARMER', String(o.d80), 'out of ' + n + ' days']);
  else if (m >= 6 && m <= 8) tiles.push(['DAYS 90° OR HOTTER', String(o.d90), 'out of ' + n + ' days']);
  else tiles.push(['NIGHTS 40° OR COLDER', String(o.n40), 'out of ' + n + ' nights']);
  tiles.push(rec ? ['RECORD BOOK', bwmOrd_(rec[0]), rec[1] + ' ' + M + ' since 1948'] : ['DAYS WARMER THAN NORMAL', String(o.above), 'out of ' + n + ' days']);
  var facts = [['Warmest day', o.warm[1] + '° · ' + dd(o.warm[0])], ['Coldest night', o.cool[1] + '° · ' + dd(o.cool[0])], ['Wettest day', o.wet[1].toFixed(2) + '″ · ' + dd(o.wet[0])],
    [snowy ? 'Days with rain or snow' : 'Days with rain', o.rainy + ' of ' + n], ['Days warmer than normal', o.above + ' of ' + n]];
  if (!rec) facts[4] = snowy ? ['Nights at or below freezing', o.n32 + ' of ' + n] : (m >= 6 && m <= 8) ? ['Days 80° or warmer', o.d80 + ' of ' + n] : ['Days 70° or warmer', o.d70 + ' of ' + n];
  return { title: M.toUpperCase() + ' ' + o.year, head: head, tiles: tiles, facts: facts };
}
function bwmApply(o) {
  var idx = bwIndex_(), mm = ('0' + o.month).slice(-2), P = 'bw:mr:' + mm + ':';
  if (!idx[P + 'title']) throw new Error('Could not find the ' + o.name + ' Month in Review slide.');
  var sc = SlidesApp.getActivePresentation().getPageWidth() / 1920, t = o.text, C = BWM_BARS[o.month], n = o.days.length;
  var T = function (k, v, col) { if (idx[P + k]) bw7SetText_(idx[P + k], String(v), col); };
  var box = function (k, x, y, w, h) { var el = idx[P + k]; if (!el) return; el.setLeft(x * sc).setTop(y * sc); if (w !== undefined) { el.setWidth(Math.max(0.5, w) * sc); el.setHeight(Math.max(0.5, h) * sc); } return el; };
  var fill = function (k, col, a) { var el = idx[P + k]; if (el) el.asShape().getFill().setSolidFill('#' + col, a); };
  T('title', t.title); T('head', t.head);
  t.tiles.forEach(function (x, i) { T('s' + i + ':label', x[0]); T('s' + i + ':value', x[1]); T('s' + i + ':sub', x[2]); });
  t.facts.forEach(function (x, j) { T('f' + j + ':label', x[0].toUpperCase()); T('f' + j + ':value', x[1]); });
  var g = bwmGeom(o);
  for (var k = 0; k < 9; k++) {
    var yl = g.ylab[k], yy = yl ? yl.y : BWM_T.y1;
    box('g' + k, BWM_T.x0, yy, BWM_T.x1 - BWM_T.x0, 1.5); fill('g' + k, 'FFFFFF', yl ? 0.08 : 0);
    box('y' + k, BWM_T.x0 - 72, yy - 14); T('y' + k, yl ? yl.v + '°' : ' ');
  }
  for (var i = 0; i < 31; i++) {
    var on = i < n, bd = g.band[Math.min(i, n - 1)], br = g.bars[Math.min(i, n - 1)], cb = g.rbars[Math.min(i, n - 1)];
    box('nb' + (i + 1), bd.x, bd.y, bd.w, bd.h); fill('nb' + (i + 1), 'FFFFFF', on ? 0.13 : 0);
    box('bar' + (i + 1), br.x, br.y, br.w, br.h); fill('bar' + (i + 1), br.warm ? C[0] : C[1], on ? 1 : 0);
    box('cb' + (i + 1), cb.x, cb.y, cb.w, cb.h); fill('cb' + (i + 1), C[2], on ? 0.75 : 0);
  }
  var fz = idx[P + 'frz']; if (fz) { fz.setTop((g.freeze || BWM_T.y1) * sc); try { fz.asLine().getLineFill().setSolidFill('#5FB6FF', g.freeze ? 1 : 0); } catch (e) { } }
  T('frzkey', g.freeze ? '‒ ‒ 32° freezing' : ' ');
  box('hilab', g.hilab.x - 40, g.hilab.y); T('hilab', g.hilab.v + '°');
  box('lolab', g.lolab.x - 40, g.lolab.y); T('lolab', g.lolab.v + '°');
  g.xlab.forEach(function (x, k2) { box('x' + k2, x.x - 30, BWM_T.y1 + 10); T('x' + k2, x.d); });
  T('raintitle', o.snowy ? 'SNOW, ADDING UP' : 'RAIN, ADDING UP');
  g.rylab.forEach(function (r, k3) { box('rg' + k3, BWM_R.x0, r.y, BWM_R.x1 - BWM_R.x0, 1.5); box('ry' + k3, BWM_R.x0 - 56, r.y - 14); T('ry' + k3, +r.v.toFixed(2)); });
  g.rxlab.forEach(function (x, k4) { box('rx' + k4, x.x - 30, BWM_R.y1 + 6); T('rx' + k4, x.d); });
  box('cumlab', BWM_R.x1 - 180, g.tot.y - 34); T('cumlab', (o.snowy ? g.total.toFixed(1) : g.total.toFixed(2)) + '″');
  box('normlab', BWM_R.x1 - 120, g.norm.y1 + 2);
  // the "normal" pace line: replace it with a fresh line at the new slope
  var old = idx[P + 'norm'];
  if (old) {
    var page = old.getParentPage(), ln = page.insertLine(SlidesApp.LineCategory.STRAIGHT, g.norm.x0 * sc, g.norm.y0 * sc, g.norm.x1 * sc, Math.min(g.norm.y0 - 0.5, g.norm.y1) * sc);
    ln.getLineFill().setSolidFill('#FFFFFF', 0.65); ln.setWeight(1.5); ln.setDashStyle(SlidesApp.DashStyle.DASH); ln.setDescription(P + 'norm'); ln.setTitle(P + 'norm');
    old.remove(); idx[P + 'norm'] = ln;
  }
  bwxSkipParts_(idx);
  return { ok: true, gaps: o.gaps, pgaps: o.pgaps };
}

// ---------------------------------------------------------------- Year in Review chart geometry (shared by the deck builder and the script)
var BWY_G = { x0: 92, x1: 1196, t0: 590, tmid: 660, t1: 730, p0: 800, p1: 966 };
function bwyGeom(months) {
  var G = BWY_G, cw = (G.x1 - G.x0) / 12, md = 3, mp = 0;
  months.forEach(function (m) { md = Math.max(md, Math.abs(m.dep)); mp = Math.max(mp, m.pr, m.npr); });
  mp = mp * 1.12 || 1;
  return months.map(function (m, i) {
    var cx = G.x0 + cw * (i + 0.5), th = Math.abs(m.dep) / md * (G.tmid - G.t0), ph = m.pr / mp * (G.p1 - G.p0), nh = m.npr / mp * (G.p1 - G.p0);
    return { cx: cx, cw: cw, t: { x: cx - 18, y: m.dep >= 0 ? G.tmid - th : G.tmid, w: 36, h: Math.max(3, th), warm: m.dep >= 0 },
      tv: { y: m.dep >= 0 ? G.tmid - th - 30 : G.tmid + th + 2 }, p: { x: cx - 18, y: G.p1 - ph, w: 36, h: Math.max(2, ph) }, pn: { x: cx - 26, y: G.p1 - nh, w: 52 },
      pv: { y: Math.min(G.p1 - ph, G.p1 - nh) - 28 } };
  });
}

// ================================================================ YEAR IN REVIEW (same sources as Month in Review)
var BWY_MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function bwyState() {
  var idx = bwIndex_(), y = +Utilities.formatDate(new Date(), BW7_TZ, 'yyyy') - 1;
  return { year: y, found: !!idx['bw:yr:title'] };
}
function bwyCompute(y) {
  y = +y; var today = Utilities.formatDate(new Date(), BW7_TZ, 'yyyy-MM-dd');
  if (today <= y + '-12-31') throw new Error(y + ' isn’t over yet. Pick a finished year.');
  var R = bwmAcis_([
    { sid: 'KHVN', sdate: y + '-01-01', edate: y + '-12-31', elems: [{ name: 'maxt' }, { name: 'mint' }, { name: 'maxt', normal: '1' }, { name: 'mint', normal: '1' }, { name: 'pcpn', normal: '1' }] },
    { sid: 'KBDR', sdate: y + '-01-01', edate: y + '-12-31', elems: [{ name: 'maxt' }, { name: 'mint' }, { name: 'snow', normal: '1' }] },
    { sid: '063210', sdate: y + '-01-02', edate: (y + 1) + '-01-01', elems: [{ name: 'pcpn' }, { name: 'snow' }] },
    { sid: 'US1CTNH0056', sdate: y + '-01-02', edate: (y + 1) + '-01-01', elems: [{ name: 'pcpn' }, { name: 'snow' }] },
    { sid: 'KHVN', sdate: '1948', edate: String(y), elems: [{ name: 'avgt', interval: 'yly', duration: 'yly', reduce: { reduce: 'mean', add: 'mcnt' } }] }]);
  var H = R[0].data, B = R[1].data, G = R[2].data || [], C = R[3].data || [], YP = R[4].data, days = [], gaps = 0, pgaps = 0, tmiss = [], rmiss = false;
  if (!H || H.length < 365) throw new Error('Tweed data for ' + y + ' is not complete yet.');
  for (var i = 0; i < H.length; i++) {
    var h = H[i], b = B[i] || [], hi = bwmNum_(h[1]), lo = bwmNum_(h[2]);
    if (hi === null) { hi = bwmNum_(b[1]); gaps++; } if (lo === null) lo = bwmNum_(b[2]);
    var p = G[i] ? bwmNum_(G[i][1]) : null; if (p === null && C[i]) p = bwmNum_(C[i][1]); if (p === null) pgaps++;
    var sn = G[i] ? bwmNum_(G[i][2]) : null; if (sn === null && C[i]) sn = bwmNum_(C[i][2]);
    // no temperature from either station (December 31 on New Year's morning, before it's posted): the day is left out of
    // every temperature number, never counted as 0°
    var ok = hi !== null && lo !== null; if (!ok) tmiss.push(h[0]); if (i === H.length - 1 && p === null) rmiss = true;
    days.push({ date: h[0], ok: ok, hi: Math.round(hi || 0), lo: Math.round(lo || 0), nhi: +h[3], nlo: +h[4], npr: bwmNum_(h[5]) || 0, pr: p || 0, sn: sn || 0, nsn: bwmNum_(b[3]) || 0 });
  }
  var T = days.filter(function (d) { return d.ok; }); if (T.length < 300) throw new Error('Too many days of ' + y + ' temperatures are missing. Try again later.');
  var n = T.length, sum = function (k) { return days.reduce(function (a, d) { return a + d[k]; }, 0); };
  var avg = T.reduce(function (a, d) { return a + (d.hi + d.lo) / 2; }, 0) / n, navg = T.reduce(function (a, d) { return a + (d.nhi + d.nlo) / 2; }, 0) / n, dep = avg - navg;
  var hist = []; YP.forEach(function (x) { var v = bwmNum_(x[1][0]); if (v !== null && x[1][1] <= 10 && String(x[0]) !== String(y)) hist.push(v); });
  hist.push(avg); hist.sort(function (a, b) { return b - a; });
  var wr = hist.indexOf(avg) + 1, cr = hist.length - wr + 1, rec = wr <= 10 ? [wr, 'warmest'] : cr <= 10 ? [cr, 'coldest'] : null;
  var months = [];
  for (var m = 1; m <= 12; m++) {
    var D = days.filter(function (d) { return +d.date.substr(5, 2) === m; });
    var DT = D.filter(function (d) { return d.ok; }), dn = DT.length || 1;
    var a = DT.reduce(function (s, d) { return s + (d.hi + d.lo) / 2; }, 0) / dn, na = DT.reduce(function (s, d) { return s + (d.nhi + d.nlo) / 2; }, 0) / dn;
    months.push({ m: m, dep: Math.round((a - na) * 10) / 10, pr: D.reduce(function (s, d) { return s + d.pr; }, 0), npr: D.reduce(function (s, d) { return s + d.npr; }, 0) });
  }
  var pick = function (f, L) { L = L || days; var best = 0; L.forEach(function (d, k) { if (f(d) > f(L[best])) best = k; }); return L[best]; };
  var hot = pick(function (d) { return d.hi; }, T), cold = pick(function (d) { return -d.lo; }, T), wet = pick(function (d) { return d.pr; }), sno = pick(function (d) { return d.sn; });
  var wm = months.reduce(function (a, b) { return b.dep > a.dep ? b : a; }), cm = months.reduce(function (a, b) { return b.dep < a.dep ? b : a; });
  var dd = function (iso) { return Utilities.formatDate(new Date(iso + 'T12:00:00Z'), 'UTC', 'EEE, MMM d'); };
  var sg = function (v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1); };
  var pr = sum('pr'), npr = sum('npr'), snw = sum('sn'), nsn = sum('nsn'), ratio = npr ? pr / npr : 1;
  var tp = rec ? 'The ' + bwmOrd_(rec[0]) + ' ' + rec[1] + ' year on record' : dep >= 1.5 ? 'A warm year' : dep <= -1.5 ? 'A cool year' : 'A near-normal year for temperatures';
  var pp = ratio >= 1.3 ? 'way more rain than normal' : ratio >= 1.1 ? 'plenty of rain' : ratio <= 0.8 ? 'a dry year' : ratio < 0.97 ? 'a little less rain than normal' : 'near-normal rain';
  var tiles = [['AVERAGE TEMPERATURE', avg.toFixed(1) + '°', Math.abs(dep) < 0.2 ? 'Right at normal' : Math.abs(dep).toFixed(1) + '° ' + (dep > 0 ? 'above' : 'below') + ' normal'],
    ['RAIN + MELTED SNOW', pr.toFixed(2) + '″', (pr >= npr ? '+' : '−') + Math.abs(pr - npr).toFixed(2) + '″ · ' + Math.round(ratio * 100) + '% of normal'],
    ['SNOWFALL', snw.toFixed(1) + '″', (snw >= nsn ? '+' : '−') + Math.abs(snw - nsn).toFixed(1) + '″ vs. normal (' + nsn.toFixed(1) + '″)'],
    rec ? ['RECORD BOOK', bwmOrd_(rec[0]), rec[1] + ' year since 1948'] : ['DAYS WARMER THAN NORMAL', String(T.filter(function (d) { return d.hi + d.lo > d.nhi + d.nlo; }).length), 'out of ' + n + ' days']];
  var facts = [['Hottest day', hot.hi + '° · ' + dd(hot.date)], ['Coldest night', cold.lo + '° · ' + dd(cold.date)], ['Wettest day', wet.pr.toFixed(2) + '″ · ' + dd(wet.date)],
    ['Snowiest day', sno.sn > 0 ? sno.sn.toFixed(1) + '″ · ' + dd(sno.date) : 'None'], ['Warmest month vs. normal', BWY_MON[wm.m - 1] + ' · ' + sg(wm.dep) + '°'],
    ['Coolest month vs. normal', BWY_MON[cm.m - 1] + ' · ' + sg(cm.dep) + '°'], ['Days 90° or hotter', String(T.filter(function (d) { return d.hi >= 90; }).length)],
    ['Nights 32° or colder', String(T.filter(function (d) { return d.lo <= 32; }).length)]];
  var last = y + '-12-31', late = tmiss.indexOf(last) >= 0, note = '';
  if (late || rmiss) note = 'December 31’s ' + (late ? 'temperatures' : '') + (late && rmiss ? ' and ' : '') + (rmiss ? 'rain and snow' : '') + ' aren’t posted yet, so these numbers leave ' + (late && !rmiss ? 'them' : rmiss && !late ? 'it' : 'them') + ' out. Get the numbers again later before you post.';
  var other = tmiss.length - (late ? 1 : 0); if (other) note += (note ? ' ' : '') + other + ' other day(s) had no temperatures and were left out.';
  return { note: note, year: y, head: tp + ', with ' + pp, tiles: tiles, facts: facts, months: months, gaps: gaps, pgaps: pgaps };
}
function bwyApply(o) {
  var idx = bwIndex_(), P = 'bw:yr:';
  if (!idx[P + 'title']) throw new Error('Could not find the Year in Review slide.');
  var sc = SlidesApp.getActivePresentation().getPageWidth() / 1920;
  var T = function (k, v) { if (idx[P + k]) bw7SetText_(idx[P + k], String(v)); };
  var box = function (k, x, y, w, h) { var el = idx[P + k]; if (!el) return; el.setLeft(x * sc).setTop(y * sc); if (w !== undefined) { el.setWidth(Math.max(0.5, w) * sc); el.setHeight(Math.max(0.5, h) * sc); } };
  T('title', o.year + ' YEAR IN REVIEW'); T('head', o.head);
  o.tiles.forEach(function (x, i) { T('s' + i + ':label', x[0]); T('s' + i + ':value', x[1]); T('s' + i + ':sub', x[2]); });
  o.facts.forEach(function (x, j) { T('f' + j + ':label', x[0].toUpperCase()); T('f' + j + ':value', x[1]); });
  bwyGeom(o.months).forEach(function (g, i) {
    var m = o.months[i], k = i + 1;
    box('t' + k, g.t.x, g.t.y, g.t.w, g.t.h); if (idx[P + 't' + k]) idx[P + 't' + k].asShape().getFill().setSolidFill(g.t.warm ? '#FFB347' : '#8FD3FF');
    box('tv' + k, g.cx - 46, g.tv.y); T('tv' + k, (m.dep > 0 ? '+' : m.dep < 0 ? '−' : '') + Math.abs(m.dep).toFixed(1) + '°');
    box('p' + k, g.p.x, g.p.y, g.p.w, g.p.h); box('pn' + k, g.pn.x, g.pn.y, g.pn.w, 3);
    box('pv' + k, g.cx - 46, g.pv.y); T('pv' + k, m.pr.toFixed(1) + '″');
  });
  bwxSkipParts_(idx);
  return { ok: true };
}

// ================================================================ WINTER STORM ANALYSIS (forecast vs. what actually fell, whole Branford region)
// Actual snowfall comes from NOAA ACIS daily reports (CoCoRaHS + co-op observers) and, for recent storms, NWS Upton
// snowfall statements (PNS) - only reports inside Branford, East Haven, North Branford, Guilford and Madison count.


// ===== Branford Weather map core (ES3: runs in Photoshop ExtendScript, macOS JavaScript and Node) =====
var BWS = {};
// CT map projection (must match the CT templates)
BWS.S = 900.0; BWS.C = Math.cos(41.5 * Math.PI / 180); BWS.LON0 = -72.759; BWS.LAT0 = 41.515; BWS.CX = 984; BWS.CY = 540;
BWS.W = 1920; BWS.H = 1080;
BWS.KM_PER_PX = 111.0 / BWS.S;                   // one map pixel ~ 0.123 km
BWS.px = function (lon, lat) { return [BWS.CX + (lon - BWS.LON0) * BWS.C * BWS.S, BWS.CY - (lat - BWS.LAT0) * BWS.S]; };
BWS.BRANFORD = [-72.8151, 41.2795];
BWS.hex = function (h) { return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; };
BWS.trim = function (s) { return String(s).replace(/^\s+|\s+$/g, ''); };

// ---------- box blur (separable, in place) ----------
BWS.blur = function (a, w, h, r, passes) {
    r = Math.round(r); if (r < 1) return;
    var tmp = new Array(Math.max(w, h)), x, y, s, cnt, lo, hi, p, o;
    for (p = 0; p < passes; p++) {
        for (y = 0; y < h; y++) {
            o = y * w; s = 0; cnt = 0;
            for (x = 0; x <= r && x < w; x++) { s += a[o + x]; cnt++; }
            for (x = 0; x < w; x++) {
                tmp[x] = s / cnt; hi = x + r + 1; lo = x - r;
                if (hi < w) { s += a[o + hi]; cnt++; }
                if (lo >= 0) { s -= a[o + lo]; cnt--; }
            }
            for (x = 0; x < w; x++) a[o + x] = tmp[x];
        }
        for (x = 0; x < w; x++) {
            s = 0; cnt = 0;
            for (y = 0; y <= r && y < h; y++) { s += a[y * w + x]; cnt++; }
            for (y = 0; y < h; y++) {
                tmp[y] = s / cnt; hi = y + r + 1; lo = y - r;
                if (hi < h) { s += a[hi * w + x]; cnt++; }
                if (lo >= 0) { s -= a[lo * w + x]; cnt--; }
            }
            for (y = 0; y < h; y++) a[y * w + x] = tmp[y];
        }
    }
};

// ---------- PNG writer (uncompressed "stored" deflate, RGBA) ----------
BWS.CRC = null;
BWS.crc32 = function (s, start, end) {
    if (!BWS.CRC) { BWS.CRC = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); BWS.CRC[n] = c >>> 0; } }
    var crc = 0xFFFFFFFF;
    for (var i = start; i < end; i++) crc = BWS.CRC[(crc ^ s.charCodeAt(i)) & 255] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
};
BWS.u32 = function (v) { return String.fromCharCode((v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255); };
BWS.png = function (w, h, rgba) {
    // raw scanlines (filter byte 0)
    var rows = [], y, x, i;
    for (y = 0; y < h; y++) {
        var row = [0];
        for (x = 0; x < w; x++) { i = (y * w + x) * 4; row.push(rgba[i], rgba[i + 1], rgba[i + 2], rgba[i + 3]); }
        var parts = [], CH = 8192;
        for (i = 0; i < row.length; i += CH) parts.push(String.fromCharCode.apply(null, row.slice(i, i + CH)));
        rows.push(parts.join(''));
    }
    var raw = rows.join(''); rows = null;
    // adler32
    var a = 1, b = 0, n = raw.length;
    for (i = 0; i < n; i++) { a = (a + raw.charCodeAt(i)) % 65521; b = (b + a) % 65521; }
    var adler = ((b << 16) | a) >>> 0;
    var blocks = ['\x78\x01'];
    for (i = 0; i < n; i += 65535) {
        var len = Math.min(65535, n - i), last = (i + len >= n) ? 1 : 0;
        blocks.push(String.fromCharCode(last, len & 255, (len >> 8) & 255, (~len) & 255, ((~len) >> 8) & 255) + raw.substr(i, len));
    }
    blocks.push(BWS.u32(adler));
    var idat = blocks.join('');
    function chunk(type, data) { var td = type + data; return BWS.u32(data.length) + td + BWS.u32(BWS.crc32(td, 0, td.length)); }
    var ihdr = BWS.u32(w) + BWS.u32(h) + String.fromCharCode(8, 6, 0, 0, 0);
    return '\x89PNG\r\n\x1a\n' + chunk('IHDR', ihdr) + chunk('IDAT', idat) + chunk('IEND', '');
};
BWS.base64 = function (bin) {
    var T = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/', out = [], i, n = bin.length;
    for (i = 0; i + 2 < n; i += 3) { var v = (bin.charCodeAt(i) << 16) | (bin.charCodeAt(i + 1) << 8) | bin.charCodeAt(i + 2); out.push(T.charAt(v >> 18 & 63) + T.charAt(v >> 12 & 63) + T.charAt(v >> 6 & 63) + T.charAt(v & 63)); }
    if (i < n) { var a = bin.charCodeAt(i), b = i + 1 < n ? bin.charCodeAt(i + 1) : 0, v2 = (a << 16) | (b << 8); out.push(T.charAt(v2 >> 18 & 63) + T.charAt(v2 >> 12 & 63) + (i + 1 < n ? T.charAt(v2 >> 6 & 63) : '=') + '='); }
    return out.join('');
};

// ---------- polygons ----------
// rings: arrays of [lon,lat] pairs. even-odd fill onto grid g (GW x GH, cell = k map px)
BWS.fillRings = function (g, GW, GH, k, rings, val) {
    var rows = {}, j0 = GH, j1 = -1, ri, i, j;
    for (ri = 0; ri < rings.length; ri++) {
        var r = rings[ri], pts = [];
        for (i = 0; i < r.length; i++) { var p = BWS.px(r[i][0], r[i][1]); pts.push([p[0] / k, p[1] / k]); }
        var n = pts.length;
        for (i = 0; i < n; i++) {
            var x1 = pts[i][0], y1 = pts[i][1], x2 = pts[(i + 1) % n][0], y2 = pts[(i + 1) % n][1];
            if (y1 === y2) continue;
            var ya = Math.min(y1, y2), yb = Math.max(y1, y2);
            var ja = Math.max(0, Math.ceil(ya - 0.5)), jb = Math.min(GH - 1, Math.ceil(yb - 0.5) - 1);
            for (j = ja; j <= jb; j++) {
                var yc = j + 0.5; if (!rows[j]) rows[j] = [];
                rows[j].push(x1 + (yc - y1) * (x2 - x1) / (y2 - y1));
            }
        }
    }
    for (var key in rows) {
        var xs = rows[key]; xs.sort(function (a, b) { return a - b; });
        var o = parseInt(key, 10) * GW;
        for (i = 0; i + 1 < xs.length; i += 2) {
            var xa = Math.max(0, Math.ceil(xs[i] - 0.5)), xb = Math.min(GW - 1, Math.ceil(xs[i + 1] - 0.5) - 1);
            for (var x = xa; x <= xb; x++) g[o + x] = val;
        }
    }
};
BWS.pip = function (lon, lat, rings) {   // even-odd over all rings
    var inside = false;
    for (var ri = 0; ri < rings.length; ri++) {
        var r = rings[ri];
        for (var i = 0, j = r.length - 1; i < r.length; j = i++) {
            var xi = r[i][0], yi = r[i][1], xj = r[j][0], yj = r[j][1];
            if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) inside = !inside;
        }
    }
    return inside;
};
// GeoJSON geometry -> list of polygons, each a list of rings
BWS.geomPolys = function (geom) {
    if (!geom) return [];
    if (geom.type === 'Polygon') return [geom.coordinates];
    if (geom.type === 'MultiPolygon') return geom.coordinates;
    if (geom.type === 'GeometryCollection') { var out = []; for (var i = 0; i < geom.geometries.length; i++) out = out.concat(BWS.geomPolys(geom.geometries[i])); return out; }
    return [];
};

// ---------- SEVERE ----------
BWS.SPC = { 'TSTM': [1, 'c1e9c1', 'T-STORMS', 'General thunder \u00b7 No severe expected'], 'MRGL': [2, '66a366', 'MARGINAL', 'Level 1 of 5'],
    'SLGT': [3, 'ffe066', 'SLIGHT', 'Level 2 of 5'], 'ENH': [4, 'ffa366', 'ENHANCED', 'Level 3 of 5'], 'MDT': [5, 'e06666', 'MODERATE', 'Level 4 of 5'], 'HIGH': [6, 'ee99ee', 'HIGH', 'Level 5 of 5'] };
// hazard probability + conditional intensity group (CIG) -> outlook level 1-5 (SPC conversion chart). columns: <CIG1, CIG1, CIG2, CIG3
BWS.HAZ = {
    torn: { rows: [2, 5, 10, 15, 30, 45, 60], t: [[1, 1, 2, 2], [2, 2, 3, 3], [2, 3, 3, 3], [3, 3, 4, 4], [3, 4, 5, 5], [3, 4, 5, 5], [3, 5, 5, 5]] },
    wind: { rows: [5, 15, 30, 45, 60, 75, 90], t: [[1, 1, 2, 2], [2, 2, 3, 3], [2, 3, 3, 3], [3, 3, 4, 5], [3, 4, 5, 5], [3, 4, 5, 5], [3, 4, 5, 5]] },
    hail: { rows: [5, 15, 30, 45, 60], t: [[1, 1, 2, 2], [2, 2, 3, 3], [2, 3, 3, 3], [3, 3, 4, 4], [3, 4, 4, 4]] },
    prob: { rows: [5, 15, 30, 45, 60], t: [[1, 1, 2, 2], [2, 2, 3, 3], [2, 3, 3, 3], [3, 3, 4, 4], [3, 4, 4, 4]] }
};
BWS.hazLevel = function (haz, pct, cig) {   // pct = probability in percent, cig = 0..3
    var H = BWS.HAZ[haz], r = -1; for (var i = 0; i < H.rows.length; i++) if (pct >= H.rows[i] - 1e-6) r = i;
    if (r < 0) return 0; return H.t[r][Math.max(0, Math.min(3, cig || 0))];
};
BWS.BAR = { x0: 1618, w: 32, gap: 5, h: 16, rows: [918, 952, 986], colors: ['66a366', 'ffe066', 'ffa366', 'e06666', 'ee99ee'] };
BWS.severeFeatures = function (geo) {
    var out = [], f, lab, info;
    for (var i = 0; i < geo.features.length; i++) {
        f = geo.features[i]; lab = BWS.trim((f.properties && f.properties.LABEL) || '').toUpperCase(); info = BWS.SPC[lab];
        if (!info) continue;
        var polys = BWS.geomPolys(f.geometry); if (!polys.length) continue;
        out.push({ lab: lab, lvl: info[0], polys: polys });
    }
    out.sort(function (a, b) { return a.lvl - b.lvl; });
    return out;
};
BWS.severeAt = function (feats, lon, lat) {
    var best = null;
    for (var i = 0; i < feats.length; i++) for (var p = 0; p < feats[i].polys.length; p++)
        if (BWS.pip(lon, lat, feats[i].polys[p]) && (!best || feats[i].lvl > best.lvl)) best = feats[i];
    return best;
};
BWS.renderSevere = function (feats, k) {
    var w = Math.round(BWS.W / k), h = Math.round(BWS.H / k), N = w * h, g = new Array(N), i, x, y;
    for (i = 0; i < N; i++) g[i] = 0;
    for (var f = 0; f < feats.length; f++) for (var p = 0; p < feats[f].polys.length; p++) BWS.fillRings(g, w, h, k, feats[f].polys[p], feats[f].lvl);
    var COL = [null]; for (var key in BWS.SPC) COL[BWS.SPC[key][0]] = BWS.hex(BWS.SPC[key][1]);
    var R = new Array(N), G = new Array(N), B = new Array(N), A = new Array(N);
    var edge = Math.max(1, Math.round(1.6 / k));
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
        i = y * w + x; var v = g[i];
        if (!v) { R[i] = G[i] = B[i] = A[i] = 0; continue; }
        var dk = 1;
        for (var d = 1; d <= edge && dk === 1; d++) {
            if ((x + d < w && g[i + d] !== v) || (x - d >= 0 && g[i - d] !== v) || (y + d < h && g[i + d * w] !== v) || (y - d >= 0 && g[i - d * w] !== v)) dk = 0.6;
        }
        var c = COL[v]; R[i] = c[0] * dk; G[i] = c[1] * dk; B[i] = c[2] * dk; A[i] = 255;
    }
    // light anti-aliasing (premultiplied)
    BWS.blur(R, w, h, 1, 1); BWS.blur(G, w, h, 1, 1); BWS.blur(B, w, h, 1, 1); BWS.blur(A, w, h, 1, 1);
    var rgba = new Array(N * 4);
    for (i = 0; i < N; i++) {
        var a = A[i], s = a > 0 ? 255 / a : 0;
        rgba[i * 4] = Math.round(Math.min(255, R[i] * s)); rgba[i * 4 + 1] = Math.round(Math.min(255, G[i] * s)); rgba[i * 4 + 2] = Math.round(Math.min(255, B[i] * s)); rgba[i * 4 + 3] = Math.round(a);
    }
    return { w: w, h: h, rgba: rgba };
};

// ---------- SNOW TOTALS ----------
BWS.SNOWKEY = [[0.1, '7e7e7e'], [1, 'a2a2a2'], [2, '48b1ec'], [4, '2475bd'], [6, '00275e'], [8, '64449f'], [12, 'e45ffe'], [18, 'e53d32'], [24, '4d0500']];
BWS.SIGMA_PX = 70;                                   // blend distance (~5 mi)
BWS.parsePNS = function (text, office) {
    var out = [], i = text.indexOf('METADATA'); if (i < 0) return out;
    var lines = text.substring(i).split(/\r?\n/);
    for (var l = 0; l < lines.length; l++) {
        var ln = BWS.trim(lines[l]); if (ln.charAt(0) !== ':') continue;
        var t = ln.substring(1).split(','); for (var q = 0; q < t.length; q++) t[q] = BWS.trim(t[q]);
        if (t.length < 12) continue;
        var typ = t[9].toUpperCase();
        if (typ.indexOf('SNOW') !== 0 || typ.indexOf('DEPTH') >= 0) continue;
        var lat = parseFloat(t[7]), lon = parseFloat(t[8]); if (isNaN(lat) || isNaN(lon)) continue;
        var amt = t[10].toUpperCase(), v = amt === 'T' ? 0 : parseFloat(amt); if (isNaN(v)) continue;
        if ((t[11] || '').toUpperCase().indexOf('CM') === 0) v = v / 2.54;
        out.push({ name: t[4], state: t[2], county: t[3], lat: lat, lon: lon, v: Math.round(v * 10) / 10, date: t[0], time: t[1], source: t[12] || '', office: office || '', include: true, typ: typ, when: BWS.repTime(t[0], t[1]) });
    }
    return out;
};
BWS.repTime = function (d, tm) {   // '2/23/2026', '0155 PM' -> ms (local clock of the report, compared loosely)
    var m = /(\d+)\/(\d+)\/(\d+)/.exec(d || ''), k = /(\d{1,2})(\d{2})\s*([AP])M/i.exec(String(tm || '').replace(/\s+/g, ' ').replace(/(\d) (\d)/, '$1$2'));
    if (!m) return 0; var h = 0, mi = 0;
    if (k) { h = parseInt(k[1], 10) % 12 + (k[3].toUpperCase() === 'P' ? 12 : 0); mi = parseInt(k[2], 10); }
    var y = parseInt(m[3], 10); if (y < 100) y += 2000;
    return new Date(y, parseInt(m[1], 10) - 1, parseInt(m[2], 10), h, mi).getTime();
};
// keep reports observed inside the storm window (later 24-hour reports from the next day are left out)
BWS.stormFilter = function (reps, startMs, endMs) {
    var out = [];
    for (var i = 0; i < reps.length; i++) { var w = reps[i].when; if (!w || (w >= startMs && w <= endMs)) out.push(reps[i]); }
    var res = out;
    return res;
};
// drop early "so far" reports from spots that never updated: much lower than later reports nearby
BWS.dropStale = function (reps) {
    var out = [], dropped = [], H6 = 6 * 3600000;
    for (var i = 0; i < reps.length; i++) {
        var r = reps[i], later = [];
        if (r.when) for (var j = 0; j < reps.length; j++) if (j !== i && reps[j].when && reps[j].when >= r.when + H6 && BWS.milesBetween(r, reps[j]) <= 12) later.push(reps[j].v);
        if (later.length >= 2) { later.sort(function (a, b) { return a - b; }); var med = later[Math.floor(later.length / 2)]; if (r.v < 0.6 * med) { dropped.push(r); continue; } }
        out.push(r);
    }
    return { reps: out, dropped: dropped };
};
BWS.milesBetween = function (a, b) {
    var dy = (a.lat - b.lat) * 69.0, dx = (a.lon - b.lon) * 69.0 * Math.cos(a.lat * Math.PI / 180); return Math.sqrt(dx * dx + dy * dy);
};
BWS.dedupe = function (reps) {   // same place (same name+state, or within 0.4 mi): keep the highest
    var out = [];
    for (var i = 0; i < reps.length; i++) {
        var r = reps[i], hit = -1;
        for (var j = 0; j < out.length; j++) {
            var o = out[j];
            if ((o.name.toLowerCase() === r.name.toLowerCase() && o.state === r.state && BWS.milesBetween(o, r) < 3) || BWS.milesBetween(o, r) < 0.4) { hit = j; break; }
        }
        if (hit < 0) out.push(r); else if (r.v > out[hit].v) out[hit] = r;
    }
    return out;
};
BWS.qc = function (reps) {   // flag reports far off from their neighbors
    var flags = [];
    for (var i = 0; i < reps.length; i++) {
        var nb = [];
        for (var j = 0; j < reps.length; j++) if (j !== i && BWS.milesBetween(reps[i], reps[j]) <= 15) nb.push(reps[j].v);
        if (nb.length < 3) continue;
        nb.sort(function (a, b) { return a - b; });
        var med = nb[Math.floor(nb.length / 2)], v = reps[i].v;
        if (Math.abs(v - med) > Math.max(4, 0.6 * med)) flags.push({ i: i, med: med });
    }
    return flags;
};
BWS.snowFieldFixed = function (reps, fadeMiles) {     // returns grid (cell = 4 px) of values, -1 = no data
    var c = 4, gw = BWS.W / c, gh = BWS.H / c, N = gw * gh, num = new Array(N), den = new Array(N), i, x, y;
    for (i = 0; i < N; i++) { num[i] = 0; den[i] = 0; }
    var sig = BWS.SIGMA_PX, two = 2 * sig * sig, rad = Math.ceil(Math.max(4 * sig, fadeMiles * 1.609 / BWS.KM_PER_PX + 20) / c);
    for (var r = 0; r < reps.length; r++) {
        var p = BWS.px(reps[r].lon, reps[r].lat), cx = p[0] / c, cy = p[1] / c, v = reps[r].v;
        var x0 = Math.max(0, Math.floor(cx - rad)), x1 = Math.min(gw - 1, Math.ceil(cx + rad)), y0 = Math.max(0, Math.floor(cy - rad)), y1 = Math.min(gh - 1, Math.ceil(cy + rad));
        for (y = y0; y <= y1; y++) for (x = x0; x <= x1; x++) {
            var dx = (x + 0.5 - cx) * c, dy = (y + 0.5 - cy) * c, wt = Math.exp(-(dx * dx + dy * dy) / two) + 1e-12;
            i = y * gw + x; num[i] += wt * v; den[i] += wt;
        }
    }
    var dpx = fadeMiles * 1.609 / BWS.KM_PER_PX, thr = Math.exp(-dpx * dpx / two), F = new Array(N);
    for (i = 0; i < N; i++) F[i] = den[i] < thr ? -1 : num[i] / den[i];
    return { F: F, gw: gw, gh: gh, c: c, num: num, den: den };
};
// Dynamic edge: gaps BETWEEN reports are always filled; past the outer edge of the reports,
// heavier totals carry farther (MIN_REACH for light amounts up to fadeMiles for FULL_REACH_AT inches+). No tapering of values.
BWS.MIN_REACH_MI = 8; BWS.FULL_REACH_AT = 6; BWS.NETWORK_MI = 45;
BWS.snowField = function (reps, fadeMiles) {
    var base = BWS.snowFieldFixed(reps, fadeMiles), gw = base.gw, gh = base.gh, c = base.c, N = gw * gh, i, x, y, r;
    var pxPerMi = 1.609 / BWS.KM_PER_PX, P = [], reach = [];
    for (r = 0; r < reps.length; r++) {
        var p = BWS.px(reps[r].lon, reps[r].lat); P.push([p[0] / c, p[1] / c]);
        var t = Math.max(0, Math.min(1, reps[r].v / BWS.FULL_REACH_AT));
        reach.push((BWS.MIN_REACH_MI + (fadeMiles - BWS.MIN_REACH_MI) * t) * pxPerMi / c);
    }
    var netR = BWS.NETWORK_MI * pxPerMi / c, netR2 = netR * netR, F = new Array(N);
    // "inside the network" test on a coarser grid (every 2 cells): reports surround the spot (no gap in direction > 180 deg)
    var m = 2, mw = Math.ceil(gw / m), mh = Math.ceil(gh / m), inside = new Array(mw * mh);
    for (y = 0; y < mh; y++) for (x = 0; x < mw; x++) {
        var px_ = (x + 0.5) * m, py_ = (y + 0.5) * m, ang = [];
        for (r = 0; r < P.length; r++) { var dx = P[r][0] - px_, dy = P[r][1] - py_; if (dx * dx + dy * dy <= netR2) ang.push(Math.atan2(dy, dx)); }
        var ok = false;
        if (ang.length >= 3) {
            ang.sort(function (a, b) { return a - b; });
            var gap = ang[0] + 2 * Math.PI - ang[ang.length - 1];
            for (var k = 1; k < ang.length; k++) gap = Math.max(gap, ang[k] - ang[k - 1]);
            ok = gap < Math.PI;
        }
        inside[y * mw + x] = ok;
    }
    // also fill spots lying BETWEEN two reports (e.g. along the coast with water on one side)
    var pairs = [];
    for (var a = 0; a < P.length; a++) for (var b = a + 1; b < P.length; b++) {
        var dab = Math.sqrt(Math.pow(P[a][0] - P[b][0], 2) + Math.pow(P[a][1] - P[b][1], 2));
        if (dab <= netR) pairs.push([P[a][0], P[a][1], P[b][0], P[b][1], dab * 1.15]);
    }
    for (y = 0; y < mh; y++) for (x = 0; x < mw; x++) {
        if (inside[y * mw + x]) continue;
        var qx = (x + 0.5) * m, qy = (y + 0.5) * m;
        for (var pi = 0; pi < pairs.length; pi++) {
            var Q = pairs[pi], s1 = Math.sqrt((qx - Q[0]) * (qx - Q[0]) + (qy - Q[1]) * (qy - Q[1])); if (s1 > Q[4]) continue;
            if (s1 + Math.sqrt((qx - Q[2]) * (qx - Q[2]) + (qy - Q[3]) * (qy - Q[3])) <= Q[4]) { inside[y * mw + x] = true; break; }
        }
    }
    for (y = 0; y < gh; y++) for (x = 0; x < gw; x++) {
        i = y * gw + x; var v = base.F[i];
        if (v < 0) { F[i] = -1; continue; }                       // beyond the hard maximum (fadeMiles)
        if (inside[Math.floor(y / m) * mw + Math.floor(x / m)]) { F[i] = v; continue; }
        // outer edge: strongest coverage from any report (1 inside half its reach, fading to 0 at its reach)
        var f = 0;
        for (r = 0; r < P.length; r++) {
            var ddx = x + 0.5 - P[r][0], ddy = y + 0.5 - P[r][1], d = Math.sqrt(ddx * ddx + ddy * ddy) / reach[r];
            if (d < 1) { var s = d <= 0.5 ? 1 : 1 - (d - 0.5) / 0.5; if (s > f) f = s; if (f >= 1) break; }
        }
        if (f <= 0) { F[i] = -1; continue; }
        F[i] = v;                                                // keep the blended amount (no fake taper/bullseyes); only HOW FAR it draws depends on the amount
    }
    return { F: F, gw: gw, gh: gh, c: c, num: base.num, den: base.den };
};
BWS.valueAt = function (reps, lon, lat) {
    var p = BWS.px(lon, lat), two = 2 * BWS.SIGMA_PX * BWS.SIGMA_PX, n = 0, d = 0;
    for (var r = 0; r < reps.length; r++) { var q = BWS.px(reps[r].lon, reps[r].lat), dx = q[0] - p[0], dy = q[1] - p[1], wt = Math.exp(-(dx * dx + dy * dy) / two) + 1e-12; n += wt * reps[r].v; d += wt; }
    return d > 0 ? n / d : 0;
};
BWS.renderSnow = function (reps, k, fadeMiles) {
    var fld = BWS.snowField(reps, fadeMiles), w = Math.round(BWS.W / k), h = Math.round(BWS.H / k), N = w * h, i, x, y;
    var V = new Array(N), D = new Array(N), gw = fld.gw, gh = fld.gh, sc = fld.c / k;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {           // bilinear upsample of num/den (keeps edges smooth)
        var gx = (x + 0.5) / sc - 0.5, gy = (y + 0.5) / sc - 0.5, x0 = Math.max(0, Math.min(gw - 2, Math.floor(gx))), y0 = Math.max(0, Math.min(gh - 2, Math.floor(gy)));
        var fx = Math.max(0, Math.min(1, gx - x0)), fy = Math.max(0, Math.min(1, gy - y0)), j = y0 * gw + x0;
        var f00 = fld.F[j], f10 = fld.F[j + 1], f01 = fld.F[j + gw], f11 = fld.F[j + gw + 1];
        var nn = (f00 < 0 ? 0 : 1) * (1 - fx) * (1 - fy) + (f10 < 0 ? 0 : 1) * fx * (1 - fy) + (f01 < 0 ? 0 : 1) * (1 - fx) * fy + (f11 < 0 ? 0 : 1) * fx * fy;
        var vv = (f00 < 0 ? 0 : f00) * (1 - fx) * (1 - fy) + (f10 < 0 ? 0 : f10) * fx * (1 - fy) + (f01 < 0 ? 0 : f01) * (1 - fx) * fy + (f11 < 0 ? 0 : f11) * fx * fy;
        i = y * w + x; V[i] = nn > 0.5 ? vv / nn : -1;
    }
    var R = new Array(N), G = new Array(N), B = new Array(N), A = new Array(N), cols = [];
    for (i = 0; i < BWS.SNOWKEY.length; i++) cols.push(BWS.hex(BWS.SNOWKEY[i][1]));
    for (i = 0; i < N; i++) {
        var v = V[i], b = -1;
        if (v >= BWS.SNOWKEY[0][0]) { b = 0; while (b + 1 < BWS.SNOWKEY.length && v >= BWS.SNOWKEY[b + 1][0]) b++; }
        if (b < 0) { R[i] = G[i] = B[i] = A[i] = 0; } else { R[i] = cols[b][0]; G[i] = cols[b][1]; B[i] = cols[b][2]; A[i] = 1; }
    }
    // soft hand-painted blend (same look as the forecast map: ~22 px gaussian)
    var rad = 22 / k / 1.0;
    BWS.blur(R, w, h, rad, 3); BWS.blur(G, w, h, rad, 3); BWS.blur(B, w, h, rad, 3); BWS.blur(A, w, h, rad, 3);
    var rgba = new Array(N * 4);
    for (i = 0; i < N; i++) {
        var a = A[i], s = a > 1e-3 ? 1 / a : 0;
        rgba[i * 4] = Math.round(Math.min(255, R[i] * s)); rgba[i * 4 + 1] = Math.round(Math.min(255, G[i] * s)); rgba[i * 4 + 2] = Math.round(Math.min(255, B[i] * s)); rgba[i * 4 + 3] = Math.round(Math.min(1, a) * 255);
    }
    return { w: w, h: h, rgba: rgba };
};
BWS.PANELS = [[0, 0, 470, 165], [0, 180, 268, 660], [1480, 730, 1920, 1080], [1630, 0, 1920, 220]];
BWS.placeLabels = function (reps) {      // highest first: each spot shows only its top report
    var srt = reps.slice(0).sort(function (a, b) { return b.v - a.v; }), placed = [], out = [];
    for (var i = 0; i < srt.length; i++) {
        var r = srt[i]; if (r.v < 0.1) continue;
        var p = BWS.px(r.lon, r.lat), X = p[0], Y = p[1];
        if (!(30 < X && X < BWS.W - 30 && 55 < Y && Y < BWS.H - 20)) continue;
        var bx = [X - 62, Y - 66, X + 62, Y + 34], all = BWS.PANELS.concat(placed), hit = false;
        for (var j = 0; j < all.length && !hit; j++) { var q = all[j]; if (!(bx[2] < q[0] || bx[0] > q[2] || bx[3] < q[1] || bx[1] > q[3])) hit = true; }
        if (hit) continue;
        placed.push(bx); out.push({ x: X, y: Y, text: r.v.toFixed(1), rep: r });
    }
    return out;
};
// CSV (also the hand-edit format)
BWS.toCSV = function (reps) {
    var L = ['Location,State,Lat,Lon,Snow (in),Date,Source,Office,Include (yes/no)'];
    for (var i = 0; i < reps.length; i++) { var r = reps[i]; L.push([r.name.replace(/,/g, ' '), r.state, r.lat, r.lon, r.v, r.date, (r.source || '').replace(/,/g, ' '), r.office || '', r.include === false ? 'no' : 'yes'].join(',')); }
    return L.join('\n');
};
BWS.fromCSV = function (txt) {
    var lines = txt.split(/\r?\n/), out = [];
    for (var i = 1; i < lines.length; i++) {
        var t = lines[i].split(','); if (t.length < 5) continue;
        var lat = parseFloat(t[2]), lon = parseFloat(t[3]), v = parseFloat(t[4]); if (isNaN(lat) || isNaN(lon) || isNaN(v)) continue;
        var inc = BWS.trim(t[8] || 'yes').toLowerCase() !== 'no';
        out.push({ name: BWS.trim(t[0]), state: BWS.trim(t[1] || ''), lat: lat, lon: lon, v: v, date: BWS.trim(t[5] || ''), source: BWS.trim(t[6] || ''), office: BWS.trim(t[7] || ''), include: inc });
    }
    return out;
};
BWS.KEYS = {"snow":{"colors":["7e7e7e","a2a2a2","48b1ec","2475bd","00275e","64449f","e45ffe","e53d32","4d0500"],"bands":[["Dusting","1"],["1","2"],["2","4"],["4","6"],["6","8"],["8","12"],["12","18"],["18","24"],["24","36+"]],"unit":"\u201d","tunit":"\u201d"},"rain":{"colors":["cee6bf","afd39a","89bf71","5a9c52","32682b","fff490","f9ca5d","f0914e","e96043","c43b33","9d2930","66182b","340d30","43206f","f8e0ff"],"bands":[["0.01","0.10"],["0.10","0.25"],["0.25","0.50"],["0.50","1"],["1","1.5"],["1.5","2"],["2","3"],["3","4"],["4","6"],["6","8"],["8","10"],["10","15"],["15","20"],["20","30"],["30+",""]],"unit":"\u201d","tunit":"\u201d"},"wind":{"colors":["e0c586","e7a303","e76e03","a20000","3a0303","6c1e40"],"bands":[["20","35"],["35","45"],["45","55"],["55","65"],["65","75"],["75+",""]],"unit":"","tunit":" mph"},"ice":{"colors":["ffe000","ffa100","c90000","8b0000","a63b96","6e0082","01fffd"],"bands":[["Glaze","0.10"],["0.10","0.25"],["0.25","0.50"],["0.50","0.75"],["0.75","1"],["1","2"],["2","3"]],"unit":"\u201d","tunit":"\u201d"}};
BWS.TOWNDATA = {"towns":["Branford","East Haven","North Branford","Guilford","Madison"],"pts":{"Branford":[[950,715],[955,715],[960,715],[935,720],[940,720],[945,720],[950,720],[955,720],[960,720],[965,720],[935,725],[940,725],[945,725],[950,725],[955,725],[960,725],[965,725],[970,725],[990,725],[930,730],[935,730],[940,730],[945,730],[950,730],[955,730],[960,730],[965,730],[970,730],[975,730],[980,730],[985,730],[990,730],[930,735],[935,735],[940,735],[945,735],[950,735],[955,735],[960,735],[965,735],[970,735],[975,735],[980,735],[985,735],[990,735],[925,740],[930,740],[935,740],[940,740],[945,740],[950,740],[955,740],[960,740],[965,740],[970,740],[975,740],[980,740],[985,740],[990,740],[995,740],[920,745],[925,745],[930,745],[935,745],[940,745],[945,745],[950,745],[955,745],[960,745],[965,745],[970,745],[975,745],[980,745],[985,745],[990,745],[995,745],[920,750],[925,750],[930,750],[935,750],[940,750],[945,750],[950,750],[955,750],[960,750],[965,750],[970,750],[975,750],[980,750],[985,750],[990,750],[995,750],[920,755],[925,755],[930,755],[935,755],[940,755],[945,755],[950,755],[955,755],[960,755],[965,755],[970,755],[975,755],[980,755],[985,755],[990,755],[995,755],[1000,755],[915,760],[920,760],[925,760],[930,760],[935,760],[940,760],[945,760],[950,760],[955,760],[960,760],[965,760],[970,760],[975,760],[980,760],[985,760],[990,760],[995,760],[1000,760],[920,765],[925,765],[930,765],[935,765],[940,765],[945,765],[950,765],[955,765],[960,765],[965,765],[970,765],[975,765],[990,765],[995,765],[1000,765],[925,770],[930,770],[935,770],[945,770],[950,770],[955,770],[960,770],[980,770],[990,770],[920,775],[930,775],[945,775],[950,775],[985,775]],"East Haven":[[940,680],[940,685],[940,690],[940,695],[920,700],[925,700],[930,700],[935,700],[940,700],[915,705],[920,705],[925,705],[930,705],[935,705],[940,705],[915,710],[920,710],[925,710],[930,710],[935,710],[940,710],[915,715],[920,715],[925,715],[930,715],[935,715],[940,715],[910,720],[915,720],[920,720],[925,720],[930,720],[910,725],[915,725],[920,725],[925,725],[930,725],[910,730],[915,730],[920,730],[925,730],[905,735],[910,735],[915,735],[920,735],[925,735],[905,740],[910,740],[915,740],[920,740],[900,745],[905,745],[910,745],[915,745],[900,750],[905,750],[910,750],[915,750],[900,755],[905,755],[910,755],[915,755],[900,760],[905,760],[910,760],[900,765],[905,765],[910,765],[915,765],[900,770],[905,770],[910,770],[915,770],[920,770],[900,775],[905,775],[910,775],[915,775],[890,780],[895,780],[900,780],[905,780],[910,780],[915,780],[920,780],[900,785]],"North Branford":[[1005,620],[990,625],[995,625],[1000,625],[1005,625],[980,630],[985,630],[990,630],[995,630],[1000,630],[965,635],[970,635],[975,635],[980,635],[985,635],[990,635],[995,635],[955,640],[960,640],[965,640],[970,640],[975,640],[980,640],[985,640],[990,640],[995,640],[945,645],[950,645],[955,645],[960,645],[965,645],[970,645],[975,645],[980,645],[985,645],[990,645],[945,650],[950,650],[955,650],[960,650],[965,650],[970,650],[975,650],[980,650],[985,650],[990,650],[945,655],[950,655],[955,655],[960,655],[965,655],[970,655],[975,655],[980,655],[985,655],[990,655],[945,660],[950,660],[955,660],[960,660],[965,660],[970,660],[975,660],[980,660],[985,660],[990,660],[945,665],[950,665],[955,665],[960,665],[965,665],[970,665],[975,665],[980,665],[985,665],[990,665],[945,670],[950,670],[955,670],[960,670],[965,670],[970,670],[975,670],[980,670],[985,670],[990,670],[945,675],[950,675],[955,675],[960,675],[965,675],[970,675],[975,675],[980,675],[985,675],[990,675],[945,680],[950,680],[955,680],[960,680],[965,680],[970,680],[975,680],[980,680],[985,680],[990,680],[945,685],[950,685],[955,685],[960,685],[965,685],[970,685],[975,685],[980,685],[985,685],[990,685],[945,690],[950,690],[955,690],[960,690],[965,690],[970,690],[975,690],[980,690],[985,690],[990,690],[945,695],[950,695],[955,695],[960,695],[965,695],[970,695],[975,695],[980,695],[985,695],[990,695],[945,700],[950,700],[955,700],[960,700],[965,700],[970,700],[975,700],[980,700],[985,700],[990,700],[995,700],[945,705],[950,705],[955,705],[960,705],[965,705],[970,705],[975,705],[980,705],[985,705],[990,705],[995,705],[945,710],[950,710],[955,710],[960,710],[965,710],[970,710],[975,710],[980,710],[985,710],[990,710],[995,710],[945,715],[965,715],[970,715],[975,715],[980,715],[985,715],[990,715],[995,715],[970,720],[975,720],[980,720],[985,720],[990,720],[975,725],[980,725],[985,725]],"Guilford":[[1025,615],[1030,615],[1035,615],[1010,620],[1015,620],[1020,620],[1025,620],[1030,620],[1035,620],[1010,625],[1015,625],[1020,625],[1025,625],[1030,625],[1035,625],[1005,630],[1010,630],[1015,630],[1020,630],[1025,630],[1030,630],[1035,630],[1000,635],[1005,635],[1010,635],[1015,635],[1020,635],[1025,635],[1030,635],[1035,635],[1000,640],[1005,640],[1010,640],[1015,640],[1020,640],[1025,640],[1030,640],[1035,640],[995,645],[1000,645],[1005,645],[1010,645],[1015,645],[1020,645],[1025,645],[1030,645],[1035,645],[995,650],[1000,650],[1005,650],[1010,650],[1015,650],[1020,650],[1025,650],[1030,650],[1035,650],[995,655],[1000,655],[1005,655],[1010,655],[1015,655],[1020,655],[1025,655],[1030,655],[1035,655],[995,660],[1000,660],[1005,660],[1010,660],[1015,660],[1020,660],[1025,660],[1030,660],[1035,660],[995,665],[1000,665],[1005,665],[1010,665],[1015,665],[1020,665],[1025,665],[1030,665],[1035,665],[995,670],[1000,670],[1005,670],[1010,670],[1015,670],[1020,670],[1025,670],[1030,670],[1035,670],[995,675],[1000,675],[1005,675],[1010,675],[1015,675],[1020,675],[1025,675],[1030,675],[1035,675],[995,680],[1000,680],[1005,680],[1010,680],[1015,680],[1020,680],[1025,680],[1030,680],[1035,680],[995,685],[1000,685],[1005,685],[1010,685],[1015,685],[1020,685],[1025,685],[1030,685],[1035,685],[995,690],[1000,690],[1005,690],[1010,690],[1015,690],[1020,690],[1025,690],[1030,690],[1035,690],[1040,690],[995,695],[1000,695],[1005,695],[1010,695],[1015,695],[1020,695],[1025,695],[1030,695],[1035,695],[1040,695],[1000,700],[1005,700],[1010,700],[1015,700],[1020,700],[1025,700],[1030,700],[1035,700],[1040,700],[1045,700],[1000,705],[1005,705],[1010,705],[1015,705],[1020,705],[1025,705],[1030,705],[1035,705],[1040,705],[1045,705],[1050,705],[1000,710],[1005,710],[1010,710],[1015,710],[1020,710],[1025,710],[1030,710],[1035,710],[1040,710],[1045,710],[1050,710],[1055,710],[1000,715],[1005,715],[1010,715],[1015,715],[1020,715],[1025,715],[1030,715],[1035,715],[1040,715],[1045,715],[1050,715],[1055,715],[1060,715],[995,720],[1000,720],[1005,720],[1010,720],[1015,720],[1020,720],[1025,720],[1030,720],[1035,720],[1040,720],[1045,720],[1050,720],[1055,720],[1060,720],[1065,720],[995,725],[1000,725],[1005,725],[1010,725],[1015,725],[1020,725],[1025,725],[1030,725],[1035,725],[1040,725],[1045,725],[1050,725],[1055,725],[1060,725],[1065,725],[995,730],[1000,730],[1005,730],[1010,730],[1015,730],[1020,730],[1025,730],[1030,730],[1035,730],[1040,730],[1045,730],[1050,730],[1055,730],[1060,730],[1065,730],[995,735],[1000,735],[1005,735],[1010,735],[1015,735],[1020,735],[1025,735],[1030,735],[1035,735],[1040,735],[1045,735],[1050,735],[1055,735],[1060,735],[1065,735],[1000,740],[1005,740],[1010,740],[1015,740],[1020,740],[1025,740],[1030,740],[1035,740],[1040,740],[1045,740],[1050,740],[1055,740],[1060,740],[1000,745],[1005,745],[1010,745],[1015,745],[1020,745],[1025,745],[1030,745],[1035,745],[1040,745],[1045,745],[1050,745],[1055,745],[1000,750],[1005,750],[1010,750],[1015,750],[1020,750],[1025,750],[1030,750],[1035,750],[1040,750],[1045,750],[1050,750],[1055,750],[1060,750],[1005,755],[1010,755],[1015,755],[1020,755],[1025,755],[1030,755],[1035,755],[1040,755],[1045,755],[1050,755],[1055,755],[1005,760],[1010,760],[1015,760],[1020,760],[1025,760],[1030,760],[1035,760],[1040,760],[1045,760],[1050,760],[1005,765],[1010,765],[1015,765],[1020,765],[1025,765],[1030,765],[1035,765],[1040,765],[1000,770],[1005,770],[1015,770],[1020,770],[1025,770],[1030,770],[1035,770],[995,775],[1000,775],[1020,775],[1025,775],[1030,775],[1015,780],[1020,780],[1025,780],[1030,780]],"Madison":[[1050,610],[1040,615],[1045,615],[1050,615],[1055,615],[1040,620],[1045,620],[1050,620],[1055,620],[1060,620],[1040,625],[1045,625],[1050,625],[1055,625],[1040,630],[1045,630],[1050,630],[1055,630],[1060,630],[1040,635],[1045,635],[1050,635],[1055,635],[1060,635],[1065,635],[1040,640],[1045,640],[1050,640],[1055,640],[1060,640],[1065,640],[1070,640],[1040,645],[1045,645],[1050,645],[1055,645],[1060,645],[1065,645],[1070,645],[1040,650],[1045,650],[1050,650],[1055,650],[1060,650],[1065,650],[1070,650],[1075,650],[1040,655],[1045,655],[1050,655],[1055,655],[1060,655],[1065,655],[1070,655],[1075,655],[1080,655],[1040,660],[1045,660],[1050,660],[1055,660],[1060,660],[1065,660],[1070,660],[1075,660],[1080,660],[1040,665],[1045,665],[1050,665],[1055,665],[1060,665],[1065,665],[1070,665],[1075,665],[1080,665],[1040,670],[1045,670],[1050,670],[1055,670],[1060,670],[1065,670],[1070,670],[1075,670],[1080,670],[1085,670],[1040,675],[1045,675],[1050,675],[1055,675],[1060,675],[1065,675],[1070,675],[1075,675],[1080,675],[1040,680],[1045,680],[1050,680],[1055,680],[1060,680],[1065,680],[1070,680],[1075,680],[1080,680],[1040,685],[1045,685],[1050,685],[1055,685],[1060,685],[1065,685],[1070,685],[1075,685],[1080,685],[1045,690],[1050,690],[1055,690],[1060,690],[1065,690],[1070,690],[1075,690],[1080,690],[1045,695],[1050,695],[1055,695],[1060,695],[1065,695],[1070,695],[1075,695],[1080,695],[1050,700],[1055,700],[1060,700],[1065,700],[1070,700],[1075,700],[1080,700],[1055,705],[1060,705],[1065,705],[1070,705],[1075,705],[1080,705],[1060,710],[1065,710],[1070,710],[1075,710],[1080,710],[1085,710],[1090,710],[1095,710],[1065,715],[1070,715],[1075,715],[1080,715],[1085,715],[1090,715],[1095,715],[1100,715],[1070,720],[1075,720],[1080,720],[1085,720],[1090,720],[1095,720],[1070,725],[1075,725],[1080,725],[1085,725],[1090,725],[1095,725],[1100,725],[1070,730],[1075,730],[1080,730],[1085,730],[1090,730],[1095,730],[1100,730],[1105,730],[1070,735],[1075,735],[1080,735],[1085,735],[1090,735],[1095,735],[1100,735],[1105,735],[1110,735],[1065,740],[1070,740],[1075,740],[1080,740],[1085,740],[1090,740],[1095,740],[1100,740],[1105,740],[1110,740],[1060,745],[1065,745],[1070,745],[1075,745],[1080,745],[1085,745],[1090,745],[1095,745],[1100,745],[1105,745],[1110,745],[1115,745],[1065,750],[1070,750],[1075,750],[1080,750],[1085,750],[1090,750],[1095,750],[1100,750],[1105,750],[1110,750],[1115,750],[1120,750],[1125,750],[1060,755],[1065,755],[1070,755],[1075,755],[1080,755],[1085,755],[1090,755],[1095,755],[1100,755],[1105,755],[1110,755],[1115,755],[1120,755],[1125,755],[1055,760],[1060,760],[1065,760],[1070,760],[1085,760],[1090,760],[1095,760],[1100,760],[1105,760],[1110,760],[1115,760],[1120,760],[1125,760],[1115,765],[1120,765],[1125,765],[1120,770],[1125,770],[1125,775],[1130,775]]},"rings":{"Branford":[[[-72.82393,41.31809],[-72.79974,41.32402],[-72.78059,41.31308],[-72.77135,41.30506],[-72.74598,41.3103],[-72.73842,41.28666],[-72.72702,41.26701],[-72.73118,41.26567],[-72.73181,41.26269],[-72.73528,41.26206],[-72.73842,41.26339],[-72.74265,41.26099],[-72.7495,41.25965],[-72.74866,41.26313],[-72.75085,41.26373],[-72.75128,41.26779],[-72.75259,41.26713],[-72.75359,41.26971],[-72.75752,41.26713],[-72.76905,41.2666],[-72.77228,41.26437],[-72.78074,41.26586],[-72.78584,41.26512],[-72.78945,41.2598],[-72.79757,41.2595],[-72.79919,41.25786],[-72.80238,41.2579],[-72.80562,41.25531],[-72.80581,41.25371],[-72.81012,41.2509],[-72.81217,41.25076],[-72.81069,41.25246],[-72.81846,41.25056],[-72.81699,41.25179],[-72.81756,41.25363],[-72.82173,41.25689],[-72.82033,41.25847],[-72.81392,41.26051],[-72.81138,41.2587],[-72.80776,41.26129],[-72.80742,41.26299],[-72.81498,41.26709],[-72.8166,41.26952],[-72.81596,41.27094],[-72.8059,41.27636],[-72.80832,41.27685],[-72.81646,41.27226],[-72.81799,41.26822],[-72.81321,41.26519],[-72.815,41.26287],[-72.81811,41.26319],[-72.81974,41.26127],[-72.82377,41.26435],[-72.82756,41.26411],[-72.82784,41.26206],[-72.8303,41.26054],[-72.83046,41.25648],[-72.83224,41.25496],[-72.83316,41.25097],[-72.83577,41.24945],[-72.83513,41.25122],[-72.83821,41.25217],[-72.83931,41.25408],[-72.8381,41.25743],[-72.84011,41.25883],[-72.84391,41.25865],[-72.84447,41.25711],[-72.84955,41.25729],[-72.84978,41.25386],[-72.85176,41.25337],[-72.85385,41.25454],[-72.85136,41.25789],[-72.85297,41.25815],[-72.85192,41.26188],[-72.85308,41.26394],[-72.8604,41.26542],[-72.8616,41.26727],[-72.86052,41.26794],[-72.86235,41.26831],[-72.86261,41.26976],[-72.8642,41.26914],[-72.8591,41.27973],[-72.86041,41.28267],[-72.86006,41.28543],[-72.85431,41.29167],[-72.84609,41.2951],[-72.84253,41.29812],[-72.8363,41.31358],[-72.82393,41.31809]]],"East Haven":[[[-72.86083,41.3361],[-72.8278,41.34288],[-72.82774,41.36155],[-72.82265,41.36164],[-72.82266,41.36402],[-72.81763,41.36363],[-72.81758,41.34071],[-72.82393,41.31809],[-72.8363,41.31358],[-72.84253,41.29812],[-72.84609,41.2951],[-72.85431,41.29167],[-72.86006,41.28543],[-72.86041,41.28267],[-72.8591,41.27973],[-72.8642,41.26914],[-72.86261,41.26976],[-72.86235,41.26831],[-72.86052,41.26794],[-72.8616,41.26727],[-72.8604,41.26542],[-72.85326,41.26411],[-72.85192,41.26188],[-72.85225,41.25903],[-72.86094,41.24611],[-72.87934,41.24318],[-72.88939,41.24496],[-72.89322,41.24301],[-72.89453,41.24536],[-72.89979,41.24824],[-72.88925,41.25104],[-72.88678,41.25386],[-72.8874,41.28556],[-72.87276,41.30851],[-72.86083,41.3361]]],"Guilford":[[[-72.72047,41.42749],[-72.6787,41.43382],[-72.68001,41.40794],[-72.67969,41.37368],[-72.68116,41.36631],[-72.67843,41.35839],[-72.67415,41.34772],[-72.66404,41.33437],[-72.65774,41.32969],[-72.65549,41.33101],[-72.65284,41.32977],[-72.65047,41.32823],[-72.65039,41.32659],[-72.64518,41.32407],[-72.64515,41.32286],[-72.6428,41.32276],[-72.64215,41.32035],[-72.63647,41.31637],[-72.63585,41.3129],[-72.63441,41.31281],[-72.63177,41.30943],[-72.63408,41.30398],[-72.63321,41.29924],[-72.64408,41.29129],[-72.64531,41.28923],[-72.64844,41.28917],[-72.64607,41.28746],[-72.64735,41.28584],[-72.64437,41.28113],[-72.64918,41.27968],[-72.64786,41.27606],[-72.64908,41.27475],[-72.6545,41.27362],[-72.65427,41.27104],[-72.65623,41.26989],[-72.65445,41.26612],[-72.65882,41.26619],[-72.66393,41.2714],[-72.66742,41.26825],[-72.66754,41.26614],[-72.67154,41.26711],[-72.67512,41.26642],[-72.67386,41.26514],[-72.67585,41.26425],[-72.67799,41.26074],[-72.67599,41.25865],[-72.67623,41.255],[-72.68289,41.25835],[-72.68502,41.25186],[-72.69335,41.24586],[-72.69545,41.2468],[-72.69512,41.24816],[-72.70106,41.24693],[-72.70223,41.24541],[-72.7083,41.24537],[-72.70617,41.24884],[-72.7102,41.24814],[-72.71214,41.24966],[-72.70737,41.25228],[-72.71455,41.25959],[-72.71561,41.26298],[-72.72351,41.25908],[-72.72316,41.26102],[-72.72512,41.26156],[-72.72595,41.25854],[-72.72702,41.25809],[-72.72782,41.25977],[-72.72995,41.25928],[-72.73061,41.25706],[-72.73545,41.25758],[-72.73342,41.26001],[-72.73561,41.26038],[-72.73507,41.26233],[-72.73173,41.26273],[-72.73118,41.26567],[-72.72702,41.26701],[-72.73842,41.28666],[-72.74552,41.30671],[-72.74598,41.3103],[-72.74133,41.32447],[-72.74733,41.39946],[-72.74473,41.39871],[-72.74263,41.40268],[-72.73063,41.41477],[-72.72674,41.41823],[-72.72335,41.41882],[-72.72047,41.42749]]],"Madison":[[[-72.6787,41.43382],[-72.6539,41.43834],[-72.65456,41.43623],[-72.65275,41.43477],[-72.6484,41.43518],[-72.6495,41.43095],[-72.64615,41.43111],[-72.64226,41.42921],[-72.65036,41.41891],[-72.6469,41.41576],[-72.64116,41.41349],[-72.63203,41.41217],[-72.63265,41.40954],[-72.63041,41.40663],[-72.63021,41.40262],[-72.62516,41.39942],[-72.62592,41.3972],[-72.62241,41.39352],[-72.61805,41.39173],[-72.61239,41.3862],[-72.61387,41.3844],[-72.6141,41.38091],[-72.60917,41.37311],[-72.60802,41.36741],[-72.61056,41.3666],[-72.60948,41.36356],[-72.61228,41.36262],[-72.61281,41.35649],[-72.61146,41.35168],[-72.61289,41.35047],[-72.61113,41.34426],[-72.61443,41.33731],[-72.61429,41.32964],[-72.6122,41.32931],[-72.61146,41.32743],[-72.60598,41.32781],[-72.60083,41.32579],[-72.5968,41.32847],[-72.59126,41.32258],[-72.586,41.32406],[-72.58515,41.31896],[-72.58965,41.31549],[-72.58759,41.31378],[-72.58477,41.31368],[-72.5885,41.31177],[-72.58579,41.31013],[-72.58557,41.30731],[-72.58133,41.30553],[-72.58182,41.30389],[-72.57678,41.30285],[-72.5759,41.30086],[-72.57087,41.29807],[-72.57176,41.29757],[-72.57004,41.29677],[-72.57011,41.29444],[-72.56565,41.2924],[-72.56426,41.2888],[-72.56119,41.28769],[-72.5594,41.28472],[-72.55724,41.28367],[-72.55703,41.28194],[-72.55118,41.28051],[-72.54869,41.28185],[-72.54603,41.28044],[-72.54785,41.27735],[-72.54469,41.27532],[-72.54428,41.27361],[-72.54691,41.27156],[-72.54666,41.26183],[-72.5357,41.25484],[-72.53905,41.25123],[-72.54257,41.24986],[-72.54513,41.25052],[-72.56817,41.26808],[-72.5759,41.27129],[-72.58322,41.27259],[-72.5866,41.27087],[-72.59823,41.26949],[-72.60342,41.27129],[-72.60792,41.27029],[-72.61492,41.27237],[-72.62532,41.27166],[-72.63453,41.26745],[-72.6428,41.26734],[-72.64724,41.26562],[-72.65445,41.26612],[-72.65623,41.26989],[-72.65427,41.27104],[-72.6545,41.27362],[-72.64908,41.27475],[-72.64786,41.27606],[-72.64918,41.27968],[-72.64437,41.28113],[-72.64735,41.28584],[-72.64607,41.28746],[-72.64844,41.28917],[-72.64531,41.28923],[-72.64408,41.29129],[-72.63321,41.29924],[-72.63408,41.30398],[-72.63177,41.30943],[-72.63441,41.31281],[-72.63585,41.3129],[-72.63647,41.31637],[-72.64215,41.32035],[-72.6428,41.32276],[-72.64515,41.32286],[-72.64518,41.32407],[-72.65039,41.32659],[-72.65047,41.32823],[-72.65284,41.32977],[-72.65549,41.33101],[-72.65774,41.32969],[-72.66404,41.33437],[-72.67415,41.34772],[-72.67843,41.35839],[-72.68116,41.36631],[-72.67969,41.37368],[-72.68001,41.40794],[-72.6787,41.43382]]],"North Branford":[[[-72.74627,41.42325],[-72.72042,41.42736],[-72.72335,41.41882],[-72.72674,41.41823],[-72.73063,41.41477],[-72.74263,41.40268],[-72.74473,41.39871],[-72.74733,41.39946],[-72.74133,41.32447],[-72.74598,41.3103],[-72.77135,41.30506],[-72.78059,41.31308],[-72.79974,41.32402],[-72.82393,41.31809],[-72.81758,41.34071],[-72.81758,41.39936],[-72.74627,41.42325]]]}};

BWS.fmtRange = function (type, lo, hi, town) {
    var K = BWS.KEYS[type], B = K.bands, u = town ? K.tunit : K.unit;
    if (lo === hi) return B[lo][1] ? B[lo][0] + '\u2013' + B[lo][1] + u : B[lo][0] + u;
    return B[lo][0] + '\u2013' + (B[hi][1] || B[hi][0]) + u;
};
// classify painted pixels inside each coverage town. getPx(x,y) -> [r,g,b]; unpainted = sentinel magenta
BWS.paintedTowns = function (type, getPx) {
    var K = BWS.KEYS[type], cols = [], i, t;
    for (i = 0; i < K.colors.length; i++) cols.push(BWS.hex(K.colors[i]));
    var res = { towns: [], region: null, flags: [] }, regCount = [], regTot = 0, regPainted = 0;
    for (i = 0; i < cols.length; i++) regCount.push(0);
    function summarize(cnt, total, painted) {
        var cls = 0; for (var j = 0; j < cnt.length; j++) cls += cnt[j];
        if (total === 0 || painted / total < 0.5 || cls === 0) return null;
        var lo = -1, hi = -1, used = [];
        for (j = 0; j < cnt.length; j++) if (cnt[j] / cls >= 0.05) { if (lo < 0) lo = j; hi = j; used.push(j); }
        return { lo: lo, hi: hi, used: used, n: used.length };
    }
    for (t = 0; t < BWS.TOWNDATA.towns.length; t++) {
        var name = BWS.TOWNDATA.towns[t], pts = BWS.TOWNDATA.pts[name], cnt = [], painted = 0;
        for (i = 0; i < cols.length; i++) cnt.push(0);
        for (var p = 0; p < pts.length; p++) {
            var c = getPx(pts[p][0], pts[p][1]);
            if (Math.abs(c[0] - 255) + c[1] + Math.abs(c[2] - 255) < 60) continue;       // unpainted
            painted++;
            var best = -1, bd = 1e9;
            for (var k = 0; k < cols.length; k++) { var d = Math.abs(c[0] - cols[k][0]) + Math.abs(c[1] - cols[k][1]) + Math.abs(c[2] - cols[k][2]); if (d < bd) { bd = d; best = k; } }
            if (bd <= 60) { cnt[best]++; regCount[best]++; }                                // ignore mid-blend pixels
        }
        regTot += pts.length; regPainted += painted;
        var sm = summarize(cnt, pts.length, painted);
        if (sm && sm.n >= 3) res.flags.push(name + ' covers ' + sm.n + ' color bands');
        res.towns.push({ name: name, s: sm, text: sm ? BWS.fmtRange(type, sm.lo, sm.hi, true) : '\u2014' });
    }
    var rs = summarize(regCount, regTot, regPainted);
    res.region = rs; res.regionText = rs ? BWS.fmtRange(type, rs.lo, rs.hi, false) : '\u2014';
    return res;
};
// snow totals per coverage town (highest report inside the town; else estimate)
BWS.townTotals = function (reps) {
    var out = [];
    for (var t = 0; t < BWS.TOWNDATA.towns.length; t++) {
        var name = BWS.TOWNDATA.towns[t], rings = BWS.TOWNDATA.rings[name], best = null, n = 0;
        for (var r = 0; r < reps.length; r++) {
            var inside = false; for (var q = 0; q < rings.length && !inside; q++) inside = BWS.pip(reps[r].lon, reps[r].lat, [rings[q]]);
            if (inside) { n++; if (!best || reps[r].v > best.v) best = reps[r]; }
        }
        var lo = null, hi = null;
        for (r = 0; r < reps.length; r++) { var ins = false; for (q = 0; q < rings.length && !ins; q++) ins = BWS.pip(reps[r].lon, reps[r].lat, [rings[q]]); if (ins) { lo = lo === null ? reps[r].v : Math.min(lo, reps[r].v); hi = hi === null ? reps[r].v : Math.max(hi, reps[r].v); } }
        var est = null;
        if (!best) { var cx = 0, cy = 0, m = rings[0].length; for (q = 0; q < m; q++) { cx += rings[0][q][0]; cy += rings[0][q][1]; } est = BWS.valueAt(reps, cx / m, cy / m); }
        out.push({ name: name, v: best ? best.v : est, reported: !!best, n: n, lo: lo, hi: hi });
    }
    return out;
};
BWS.snowBand = function (v) { var b = -1; for (var i = 0; i < BWS.SNOWKEY.length; i++) if (v >= BWS.SNOWKEY[i][0]) b = i; return b; };

var BWS_P = 'bw:wsa:';
function bwsTxt_(k) { var idx = bwIndex_(); return idx[BWS_P + k] ? bwText_(idx[BWS_P + k]) : ''; }
function bwsParse_(s) {
  s = String(s || '').replace(/[“”"″]/g, '').replace(/–|—/g, '-');
  if (/dust|trace|coat/i.test(s)) return { lo: 0.1, hi: 0.5 };
  var m = /(\d+(?:\.\d+)?)\s*(?:-|to)\s*(\d+(?:\.\d+)?)/i.exec(s); if (m) return { lo: +m[1], hi: +m[2] };
  m = /(\d+(?:\.\d+)?)/.exec(s); if (m) return { lo: +m[1], hi: +m[1] };
  return null;
}
function bwsRound_(v) { return v < 2 ? Math.round(v * 2) / 2 : Math.round(v); }
function bwsRange_(lo, hi) {
  var a = bwsRound_(lo), b = bwsRound_(hi);
  if (a < 0.5 && b < 0.5) return 'Dusting';
  return a === b ? a + '″' : a + '–' + b + '″';
}
var BWS_BANDTXT = ['Dusting\u20131\u2033', '1\u20132\u2033', '2\u20134\u2033', '4\u20136\u2033', '6\u20138\u2033', '8\u201312\u2033', '12\u201318\u2033', '18\u201324\u2033', '24\u201336+\u2033'];
// every snowfall-key band the (rounded) range reaches into, lowest first, at most 4: [{hex, txt}]
function bwsBands_(r) {
  var a = bwsRound_(r.lo), b = bwsRound_(r.hi), K = BWS.SNOWKEY, out = [];
  if (a < 0.5 && b < 0.5) a = b = 0.1;
  for (var i = 0; i < K.length; i++) { var t0 = i ? K[i][0] : 0, t1 = i + 1 < K.length ? K[i + 1][0] : 1e9; if (a === b ? (a >= t0 && a < t1) : (a < t1 && b > t0)) out.push(i); }
  if (!out.length) out.push(0);
  if (out.length > 4) out = [out[0], out[Math.round((out.length - 1) / 3)], out[Math.round(2 * (out.length - 1) / 3)], out[out.length - 1]];
  return out.map(function (i) { return { hex: '#' + K[i][1], txt: BWS_BANDTXT[i] }; });
}
function bwsTile_(idx, k, r) {   // tile color: a smooth blend through every band the range crosses (solid when it stays in one band)
  var P = BWS_P, a = bwsRound_(r.lo), b = bwsRound_(r.hi), K = BWS.SNOWKEY, hit = [];
  if (a < 0.5 && b < 0.5) a = b = 0.1;
  for (var i = 0; i < K.length; i++) { var t0 = i ? K[i][0] : 0, t1 = i + 1 < K.length ? K[i + 1][0] : 1e9; if (a === b ? (a >= t0 && a < t1) : (a < t1 && b > t0)) hit.push(i); }
  if (!hit.length) hit = [0];
  var lo = hit[0], hi = hit[hit.length - 1];
  if (idx[P + k + ':box']) idx[P + k + ':box'].asShape().getFill().setSolidFill('#' + K[lo][1]);
  bw7SetIcon_(idx, P + k + ':fill', 'snowtile_' + lo + '_' + hi);
}
function bwsBandHex_(r) { var m = (r.lo + r.hi) / 2, c = BWS.SNOWKEY[0][1]; for (var i = 0; i < BWS.SNOWKEY.length; i++) if (m >= BWS.SNOWKEY[i][0]) c = BWS.SNOWKEY[i][1]; return '#' + c; }
function bwsScore_(f, a) {
  var fm = Math.max(0.25, (f.lo + f.hi) / 2), am = Math.max(0.25, (a.lo + a.hi) / 2), s = 10 - 8.5 * Math.abs(Math.log(am / fm));
  if (am >= f.lo && am <= f.hi) s = Math.max(s, 8);
  if (a.lo >= f.lo && a.hi <= f.hi) s = Math.max(s, 9);
  return Math.max(1, Math.min(10, Math.round(s)));
}
function bwsVerdict_(f, a) { var am = (a.lo + a.hi) / 2; return am > f.hi ? 'Snow came in ABOVE our forecast' : am < f.lo ? 'Snow came in BELOW our forecast' : 'Snow came in WITHIN our forecast range'; }
function bwsScoreHex_(s) { return s <= 3 ? '#E53D32' : s <= 5 ? '#F39A24' : s <= 7 ? '#F6C85C' : '#4CC36B'; }
function bwsWord_(s) { return ['', 'POOR', 'POOR', 'POOR', 'FAIR', 'FAIR', 'GOOD', 'GOOD', 'GREAT', 'GREAT', 'NAILED IT'][s]; }
function bwsInRegion_(lon, lat) {
  var T = BWS.TOWNDATA;
  for (var t = 0; t < T.towns.length; t++) { var rings = T.rings[T.towns[t]]; for (var q = 0; q < rings.length; q++) if (BWS.pip(lon, lat, [rings[q]])) return T.towns[t]; }
  return null;
}
function bwwsaState() {
  var idx = bwIndex_(), found = !!idx[BWS_P + 'score'];
  var lines = function (k) { return bwsTxt_(k).split('\n').map(function (x) { return x.replace(/^\s*[•\-\*]\s*/, '').trim(); }).filter(String); };
  var today = new Date(), d0 = new Date(today.getTime() - 2 * 86400000);
  return { found: found, date: bwsTxt_('date').replace(/^Storm:\s*/, ''), fc: bwsTxt_('fc:value'), ac: bwsTxt_('ac:value'), happened: bwsTxt_('happened'),
    right: lines('right'), missed: lines('missed'), score: parseInt(bwsTxt_('score'), 10) || 5,
    start: Utilities.formatDate(d0, BW7_TZ, 'yyyy-MM-dd'), end: Utilities.formatDate(today, BW7_TZ, 'yyyy-MM-dd') };
}
// all snowfall reports inside the region between start and end (yyyy-MM-dd), storm totals per spot
function bwsCompute(start, end) {
  if (!start || !end || end < start) throw new Error('Pick the storm start and end dates.');
  var T = BWS.TOWNDATA, x0 = 999, x1 = -999, y0 = 999, y1 = -999;
  T.towns.forEach(function (n) { T.rings[n].forEach(function (r) { r.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); }); });
  var e = new Date(end + 'T12:00:00Z'); var end1 = Utilities.formatDate(new Date(e.getTime() + 86400000), 'UTC', 'yyyy-MM-dd');   // morning reports cover the day before
  var reps = [], notes = [];
  // ---- ACIS daily snowfall (CoCoRaHS + co-op), summed over the storm
  var r = UrlFetchApp.fetch('https://data.rcc-acis.org/MultiStnData', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    payload: JSON.stringify({ bbox: [x0 - 0.01, y0 - 0.01, x1 + 0.01, y1 + 0.01].map(function (v) { return v.toFixed(3); }).join(','), sdate: start, edate: end1, elems: [{ name: 'snow' }], meta: ['name', 'll'] }) });
  if (r.getResponseCode() === 200) {
    var A = JSON.parse(r.getContentText()).data || [];
    A.forEach(function (st) {
      var ll = st.meta.ll; if (!ll) return; var town = bwsInRegion_(ll[0], ll[1]); if (!town) return;
      var sum = 0, got = 0, miss = 0;
      (st.data || []).forEach(function (d) { var v = bwmNum_(d[0]); if (v === null) miss++; else { sum += v; got++; } });
      if (!got) return;
      var nm = st.meta.name.toLowerCase().replace(/\b\w/g, function (c) { return c.toUpperCase(); }).replace(/\b([NSEW]{1,3})\b/gi, function (w) { return w.toUpperCase(); });
      reps.push({ name: nm, town: town, lat: ll[1], lon: ll[0], v: Math.round(sum * 10) / 10, src: 'Daily observer' + (miss ? ' (' + miss + ' day' + (miss > 1 ? 's' : '') + ' missing)' : ''), use: !miss || sum > 0 });
    });
    notes.push('NOAA daily observers: ' + reps.length);
  } else notes.push('NOAA daily observers: no answer');
  // ---- NWS Upton snowfall statements (only kept by the NWS for a few weeks)
  var n0 = reps.length;
  try {
    var lst = bwxGet_('https://api.weather.gov/products/types/PNS/locations/OKX'), items = (lst && (lst['@graph'] || lst.features)) || [], s0 = new Date(start + 'T00:00:00').getTime() - 86400000, s1 = new Date(end1 + 'T23:59:59').getTime();
    var want = items.filter(function (it) { var t = new Date(it.issuanceTime).getTime(); return t >= s0 && t <= s1 + 86400000; }).slice(0, 30);
    var rs = UrlFetchApp.fetchAll(want.map(function (it) { return { url: 'https://api.weather.gov/products/' + it.id, muteHttpExceptions: true, headers: { Accept: 'application/ld+json' } }; }));
    var pns = [];
    rs.forEach(function (x) { if (x.getResponseCode() !== 200) return; var pr = JSON.parse(x.getContentText()); if (pr.productText && pr.productText.indexOf('METADATA') >= 0) pns = pns.concat(BWS.parsePNS(pr.productText, 'OKX')); });
    pns = BWS.stormFilter(pns, new Date(start + 'T00:00:00').getTime() - 3 * 3600000, s1);
    pns = BWS.dropStale(pns).reps;
    pns.forEach(function (p) { var town = bwsInRegion_(p.lon, p.lat); if (town) reps.push({ name: p.name, town: town, lat: p.lat, lon: p.lon, v: p.v, src: 'NWS ' + (p.source || 'report'), use: true }); });
  } catch (err) { }
  notes.push('NWS storm reports: ' + (reps.length - n0));
  // same spot reported twice (NWS + daily observer): keep the higher
  reps.sort(function (a, b) { return b.v - a.v; });
  var out = [];
  reps.forEach(function (p) { if (!out.some(function (q) { return BWS.milesBetween(p, q) <= 0.4; })) out.push(p); });
  return { reps: out, notes: notes.join(' · ') };
}
function bwwsaApply(o) {
  var idx = bwIndex_(), P = BWS_P;
  if (!idx[P + 'score']) throw new Error('Could not find the Winter Storm Analysis slide.');
  var F = bwsParse_(o.fc), A = o.acLo !== undefined && o.acLo !== null ? { lo: +o.acLo, hi: +o.acHi } : bwsParse_(o.ac);
  if (!F) throw new Error('Type the forecast like 1-2 or 3.'); if (!A) throw new Error('Get the reports or type the actual amount.');
  var sc = Math.max(1, Math.min(10, parseInt(o.score, 10) || bwsScore_(F, A))), hx = bwsScoreHex_(sc);
  var T = function (k, v) { if (idx[P + k]) bw7SetText_(idx[P + k], String(v)); };
  var fill = function (k, hex, alpha) { if (idx[P + k]) { if (alpha === undefined) idx[P + k].asShape().getFill().setSolidFill(hex); else idx[P + k].asShape().getFill().setSolidFill(hex, alpha); } };
  T('date', 'Storm: ' + o.date);
  T('fc:value', bwsRange_(F.lo, F.hi)); T('ac:value', bwsRange_(A.lo, A.hi));
  T('ac:note', o.acNote || 'Across the Branford region');
  bwsTile_(idx, 'fc', F); bwsTile_(idx, 'ac', A);
  T('verdict', bwsVerdict_(F, A));
  T('happened', o.happened || ' ');
  T('right', (o.right || []).map(function (x) { return '•  ' + x; }).join('\n') || ' ');
  T('missed', (o.missed || []).map(function (x) { return '•  ' + x; }).join('\n') || ' ');
  T('score', sc + '/10'); T('word', bwsWord_(sc));
  [P + 'score', P + 'word'].forEach(function (k) { if (idx[k]) try { idx[k].asShape().getText().getTextStyle().setForegroundColor(hx); } catch (e) { } });
  for (var i = 1; i <= 10; i++) fill('seg' + i, i <= sc ? hx : '#FFFFFF', i <= sc ? 1 : 0.15);
  return { ok: true, score: sc };
}
function bwsSuggest(fc, lo, hi) { var F = bwsParse_(fc); if (!F || lo === null || lo === undefined) return null; var A = { lo: +lo, hi: +hi }; return { score: bwsScore_(F, A), word: bwsWord_(bwsScore_(F, A)), range: bwsRange_(A.lo, A.hi), verdict: bwsVerdict_(F, A) }; }

// ================================================================ GRADUATION + FIRST DAY OF SCHOOL (five town cards)
var BWS_SCH = [{"key":"easthaven","town":"East Haven","school":"East Haven High School","color":"F4C430","text":"0E2142","lat":41.3299067,"lon":-72.8315353}, {"key":"northbranford","town":"North Branford","school":"North Branford High School","color":"5B2A86","text":"FFFFFF","lat":41.3360435,"lon":-72.80128}, {"key":"branford","town":"Branford","school":"Branford High School","color":"C8102E","text":"FFFFFF","lat":41.2871442,"lon":-72.8004775}, {"key":"guilford","town":"Guilford","school":"Guilford High School","color":"2E7D32","text":"FFFFFF","lat":41.3121628,"lon":-72.7118831}, {"key":"madison","town":"Madison","school":"Daniel Hand High School","color":"C99A06","text":"0E2142","lat":41.2927664,"lon":-72.6199731}];   // town, school, colors, high school lat/lon
var BWS_BLANK = 'iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAD0lEQVR4nGNgGAUMDAwMAAEIAAGRKR9tAAAAAElFTkSuQmCC';
function bwsBlankIcon_(el) {   // hide a weather icon by swapping in a transparent picture (the frame stays put)
  if (!el || bw7Title_(el) === 'Blank') return;
  var img = typeof el.asImage === 'function' ? el.asImage() : el;
  img.replace(Utilities.newBlob(Utilities.base64Decode(BWS_BLANK), 'image/png', 'blank.png'));
  try { el.setTitle('Blank'); } catch (e) { }
}
var BWS_CHIP = { good: ['#4CAF6E', 'LOOKS GOOD'], watch: ['#F6C85C', 'WATCH THE RADAR'], inside: ['#E5484D', 'LIKELY MOVES INSIDE'], indoor: ['#AAC3EB', 'INDOOR CEREMONY'], far: ['#AAC3EB', 'CHECK BACK SOON'], done: ['#AAC3EB', 'CONGRATS, GRADS!'] };
function bwsKey_(kind) { return kind === 'grad' ? 'bw:gr:' : 'bw:fd:'; }
function bwsToday_() { return Utilities.formatDate(new Date(), BW7_TZ, 'yyyy-MM-dd'); }
function bwsHourLabel_(h) { h = +h; return (h % 12 || 12) + (h < 12 ? ' AM' : ' PM'); }
function bwsTimeLabel_(t) { var p = String(t || '18:00').split(':'), h = +p[0], m = p[1] || '00'; return (h % 12 || 12) + ':' + m + (h < 12 ? ' AM' : ' PM'); }
// saved settings: dates/times per town (Document properties), plus bus / dismissal hours for the first day
function bwsSchoolState(kind) {
  var idx = bwIndex_(), P = bwsKey_(kind), dp = PropertiesService.getDocumentProperties(), y = +bwsToday_().slice(0, 4);
  var saved = JSON.parse(dp.getProperty('bwsch:' + kind) || 'null');
  if (!saved) {   // a sensible starting guess: mid-June graduations at 6 PM outdoors, first day the Wednesday before Labor Day week ends
    var gy = bwsToday_().slice(5) > '06-30' ? y + 1 : y, fy = bwsToday_().slice(5) > '09-10' ? y + 1 : y;
    saved = { towns: BWS_SCH.map(function () { return kind === 'grad' ? { date: gy + '-06-15', time: '18:00', outdoor: true } : { date: fy + '-08-27' }; }), am: 7, pm: 14, status: 'Preliminary' };
  }
  return { kind: kind, found: !!idx[P + 't0:date'], schools: BWS_SCH, saved: saved, icons: BW.icons, today: bwsToday_() };
}
function bwsSchoolSave_(kind, cfg) { PropertiesService.getDocumentProperties().setProperty('bwsch:' + kind, JSON.stringify(cfg)); }
// NWS for each town at its high school: hourly forecast when the date is within ~6 days, the daily forecast out to 7 days
function bwsSchoolNws(kind, cfg) {
  bwsSchoolSave_(kind, cfg);
  var today = bwsToday_(), out = [], urls = [];
  BWS_SCH.forEach(function (s) { urls.push(bwxUrls_({ lat: Math.round(s.lat * 1e4) / 1e4, lon: Math.round(s.lon * 1e4) / 1e4 })); });
  var reqs = []; urls.forEach(function (u) { reqs.push({ url: u.hourly, muteHttpExceptions: true, headers: { Accept: 'application/geo+json' } }, { url: u.fc, muteHttpExceptions: true, headers: { Accept: 'application/geo+json' } }); });
  var rs = UrlFetchApp.fetchAll(reqs).map(function (r) { try { return r.getResponseCode() === 200 ? JSON.parse(r.getContentText()) : null; } catch (e) { return null; } });
  BWS_SCH.forEach(function (s, i) {
    var t = cfg.towns[i], hourly = rs[2 * i], fc = rs[2 * i + 1], o = { town: s.town, date: t.date };
    if (!t.date) { o.state = 'far'; out.push(o); return; }
    var first = bw7AddDays_(t.date, -7), tmr = bw7AddDays_(today, 1); o.first = first > tmr ? first : tmr;
    if (t.date < today) { o.state = 'done'; out.push(o); return; }
    var day = null; ((fc && fc.properties && fc.properties.periods) || []).forEach(function (p) { if (!day && p.isDaytime && String(p.startTime).substr(0, 10) === t.date) day = p; });
    if (kind === 'grad') {
      var hh = +String(t.time || '18:00').split(':')[0], p = bwxHour_(hourly, bwxT_(t.date, hh)) || null, src = p || day;
      if (!src) { o.state = 'far'; out.push(o); return; }
      var pop = (src.probabilityOfPrecipitation && src.probabilityOfPrecipitation.value) || 0, sh = String(src.shortForecast || ''), thunder = /thunder|t-storm/i.test(sh);
      // the hours around the ceremony matter too: take the wettest of the hour before, of, and after
      [-1, 1].forEach(function (d) { var q = bwxHour_(hourly, bwxT_(t.date, hh + d)); if (q) { pop = Math.max(pop, (q.probabilityOfPrecipitation && q.probabilityOfPrecipitation.value) || 0); thunder = thunder || /thunder|t-storm/i.test(q.shortForecast || ''); } });
      o.state = 'fc'; o.temp = src.temperature; o.icon = bw7Icon_(src, p ? p.isDaytime : true); o.pop = pop; o.hourly = !!p;
      o.chip = !t.outdoor ? 'indoor' : pop >= 60 ? 'inside' : (pop >= 30 || thunder) ? 'watch' : 'good';
      var phr = bw7Phrase_(sh); phr = phr.charAt(0).toUpperCase() + phr.slice(1);
      o.summary = o.chip === 'inside' ? 'Rain likely around ceremony time. Watch for a move indoors.' : o.chip === 'watch' ? (thunder ? 'A few storms could be around. Keep an eye on the radar.' : 'A chance of showers. Keep an eye on the radar.')
        : phr + ' and ' + src.temperature + '°' + (p ? ' at ' + bwsTimeLabel_(t.time) : '') + '. ' + (hh >= 16 ? 'A great night for it!' : 'A great day for it!');
      if (o.chip === 'indoor') o.summary = phr + ' and ' + src.temperature + '° outside.';
      o.src = (p ? 'Hourly ' + bwsTimeLabel_(t.time) + ': ' : 'Daytime: ') + sh + ', ' + src.temperature + '°, rain ' + pop + '%';
    } else {
      var am = bwxHour_(hourly, bwxT_(t.date, +cfg.am)), pm = bwxHour_(hourly, bwxT_(t.date, +cfg.pm));
      if (!am && !pm && !day) { o.state = 'far'; out.push(o); return; }
      o.state = 'fc'; o.icon = day ? bw7Icon_(day, true) : bw7Icon_(am || pm, true);
      o.am = am ? am.temperature : null; o.pm = pm ? pm.temperature : (day ? day.temperature : null);
      var popMax = 0; for (var h = +cfg.am; h <= +cfg.pm; h++) { var q = bwxHour_(hourly, bwxT_(t.date, h)); if (q) popMax = Math.max(popMax, (q.probabilityOfPrecipitation && q.probabilityOfPrecipitation.value) || 0); }
      if (!am && day) popMax = (day.probabilityOfPrecipitation && day.probabilityOfPrecipitation.value) || 0;
      var a = o.am, coat = a === null ? '' : a < 55 ? 'JACKET' : a < 65 ? 'LIGHT LAYER' : a >= 72 ? 'SHORTS WEATHER' : 'NO JACKET NEEDED';
      o.tag = popMax >= 40 ? (coat === 'JACKET' ? 'JACKET + UMBRELLA' : 'UMBRELLA') : (coat || 'CHECK BACK SOON');
      var sh2 = String((day || am || pm).shortForecast || ''), ph = bw7Phrase_(sh2);
      o.summary = (a !== null && o.pm !== null ? a + '° at the bus stop, ' + o.pm + '° by dismissal. ' : '') + ph.charAt(0).toUpperCase() + ph.slice(1) + '.';
      if (a !== null && a < 55) o.summary = 'Chilly start! ' + o.summary;
      o.src = (am ? 'Hourly ' + bwsHourLabel_(cfg.am) + ' & ' + bwsHourLabel_(cfg.pm) : 'Daytime') + ': ' + sh2 + ', rain up to ' + popMax + '%';
    }
    out.push(o);
  });
  return out;
}
function bwsSchoolApply(kind, cfg, cards) {
  bwsSchoolSave_(kind, cfg);
  var idx = bwIndex_(), P = bwsKey_(kind);
  if (!idx[P + 't0:date']) throw new Error('Could not find the ' + (kind === 'grad' ? 'Graduation Forecast' : 'First Day of School') + ' slide.');
  cards.forEach(function (c, i) {
    var K = P + 't' + i + ':', t = cfg.towns[i] || {}, fc = c.state === 'fc', dt = t.date ? new Date(t.date + 'T12:00:00Z') : null;
    bw7SetText_(idx[K + 'date'], dt ? Utilities.formatDate(dt, 'UTC', kind === 'grad' ? 'EEE, MMMM d' : 'EEE, MMM d') + (kind === 'grad' ? ' · ' + bwsTimeLabel_(t.time) : '') : 'Date TBA');
    var num = function (v) { return v === null || v === undefined || v === '' || isNaN(+v) ? '--' : Math.round(+v); };
    var fill = function (k, col, a) { if (idx[K + k]) idx[K + k].asShape().getFill().setSolidFill(col, a); };
    // forecast pieces: shown for a forecast, blanked out when complete or too far out (only the stamp / note shows then)
    if (fc && c.icon) bw7SetIcon_(idx, K + 'icon', c.icon, t.date); else if (!fc) bwsBlankIcon_(idx[K + 'icon']);
    if (kind === 'grad') {
      if (fc) bw7SetTemp_(idx[K + 'temp'], num(c.temp)); else bw7SetText_(idx[K + 'temp'], ' ');
      bw7SetText_(idx[K + 'rain'], fc ? (c.hourly === false ? 'DAYTIME FORECAST' : 'AT CEREMONY TIME') + ' · RAIN ' + (+c.pop || 0) + '%' : ' ');
      bw7SetText_(idx[K + 'chiplab'], fc ? (c.chip === 'indoor' ? 'CEREMONY' : 'OUTDOORS') : ' ');
      var ch = BWS_CHIP[c.chip] || BWS_CHIP.good; fill('chip', ch[0], fc ? 0.9 : 0);
      bw7SetText_(idx[K + 'chiptxt'], fc ? ch[1] : ' ');
    } else {
      if (fc) { bw7SetTemp_(idx[K + 'am'], num(c.am)); bw7SetTemp_(idx[K + 'pm'], num(c.pm)); } else { bw7SetText_(idx[K + 'am'], ' '); bw7SetText_(idx[K + 'pm'], ' '); }
      bw7SetText_(idx[K + 'amlab'], fc ? 'BUS STOP · ' + bwsHourLabel_(cfg.am) : ' '); bw7SetText_(idx[K + 'pmlab'], fc ? 'DISMISSAL · ' + bwsHourLabel_(cfg.pm) : ' ');
      ['box1', 'box2'].forEach(function (k) { if (idx[K + k]) { var f = idx[K + k].asShape().getFill(), col = '#000000'; try { col = f.getSolidFill().getColor().asRgbColor().asHexString(); } catch (e) { } f.setSolidFill(col, fc ? 0.92 : 0); } });
      fill('chip', '#F6C85C', fc ? 0.9 : 0);
      bw7SetText_(idx[K + 'chiptxt'], fc ? (c.tag || ' ') : ' ');
    }
    bw7SetText_(idx[K + 'summary'], fc ? (c.summary || ' ') : ' ');
    var when = c.first ? Utilities.formatDate(new Date(c.first + 'T12:00:00Z'), 'UTC', 'EEE, MMM d').toUpperCase() : '';
    bw7SetText_(idx[K + 'far'], c.state === 'far' ? 'FIRST FORECAST\n' + when : ' ');
    var st = idx[K + 'stamp'], done = c.state === 'done';
    if (st) { var sh = st.asShape(); sh.getFill().setSolidFill('#FFFFFF', done ? 0.94 : 0); try { sh.getBorder().getLineFill().setSolidFill('#2E9E5B', done ? 1 : 0); } catch (e) { } bw7SetText_(st, done ? 'FORECAST COMPLETE ✓' : ' '); }
  });
  var now = new Date();
  bw7SetText_(idx[P + 'status'], (cfg.status || 'Preliminary') + ' · Updated ' + Utilities.formatDate(now, BW7_TZ, 'EEE M/d'));
  var yrs = cfg.towns.map(function (t) { return +String(t.date || '').slice(0, 4); }).filter(Boolean), yr = yrs.length ? Math.max.apply(null, yrs) : +bwsToday_().slice(0, 4);
  if (kind === 'grad') bw7SetText_(idx['bw:gr:year'], 'CONGRATULATIONS, CLASS OF ' + yr + '!');
  else bw7SetText_(idx['bw:fd:year'], 'WELCOME BACK! HAVE A GREAT ' + yr + '–' + String(yr + 1).slice(-2) + ' SCHOOL YEAR');
  bwxSkipParts_(idx);
  return { ok: true };
}

// ================================================================ SUPER BOWL GAME DAY FORECAST
// Branford Weather > Super Bowl Forecast: pick the two teams and the script builds (or rebuilds) one slide with
// team colors, team logos and the live NWS forecast for the stadium at pregame, kickoff, halftime and the final
// whistle, plus each team's home-city weather and Branford's. Weather icons come from this deck's icon library
// (the same bw:src: icons the other graphics use). The NWS hourly forecast reaches ~7 days out; before that the
// cards show typical weather, so build again during game week. Change the game details in the sidebar for future years.
var BWSB_DEFAULTS = {
  title: 'SUPER BOWL LXI',
  date: '2027-02-14',          // game day (yyyy-MM-dd)
  kickoff: '15:30',            // kickoff, stadium local time (24 h)
  venue: 'SoFi Stadium',
  city: 'Inglewood, CA',
  lat: 33.9535, lon: -118.3392,
  tz: 'America/Los_Angeles',
  roof: 'SoFi has a see-through roof but open sides: the field stays dry, but players feel the outside air.',
  station: 'KLAX',             // NOAA climate station for the stadium's typical weather (used until the live forecast reaches game day)
  normal: { hi: 66, lo: 50 },  // last-resort stadium normals if NOAA can't be reached
  branfordNormal: { hi: 40, lo: 24 },
  afc: 'BUF', nfc: 'DET'
};

// abbr: [team, conference, home city, lat, lon, primary, secondary, ESPN logo id, NOAA climate station for typical weather]
var BWSB_TEAMS = {
  BUF: ['Buffalo Bills', 'AFC', 'Buffalo', 42.774, -78.787, '#00338D', '#C60C30', 'buf', 'KBUF'],
  MIA: ['Miami Dolphins', 'AFC', 'Miami', 25.958, -80.239, '#008E97', '#FC4C02', 'mia', 'KMIA'],
  NE: ['New England Patriots', 'AFC', 'Foxborough', 42.091, -71.264, '#002244', '#C60C30', 'ne', 'KBOS'],
  NYJ: ['New York Jets', 'AFC', 'New York', 40.814, -74.074, '#125740', '#FFFFFF', 'nyj', 'KEWR'],
  BAL: ['Baltimore Ravens', 'AFC', 'Baltimore', 39.278, -76.623, '#241773', '#9E7C0C', 'bal', 'KBWI'],
  CIN: ['Cincinnati Bengals', 'AFC', 'Cincinnati', 39.095, -84.516, '#FB4F14', '#000000', 'cin', 'KCVG'],
  CLE: ['Cleveland Browns', 'AFC', 'Cleveland', 41.506, -81.700, '#311D00', '#FF3C00', 'cle', 'KCLE'],
  PIT: ['Pittsburgh Steelers', 'AFC', 'Pittsburgh', 40.447, -80.016, '#101820', '#FFB612', 'pit', 'KPIT'],
  HOU: ['Houston Texans', 'AFC', 'Houston', 29.685, -95.411, '#03202F', '#A71930', 'hou', 'KIAH'],
  IND: ['Indianapolis Colts', 'AFC', 'Indianapolis', 39.760, -86.164, '#002C5F', '#A2AAAD', 'ind', 'KIND'],
  JAX: ['Jacksonville Jaguars', 'AFC', 'Jacksonville', 30.324, -81.637, '#006778', '#D7A22A', 'jax', 'KJAX'],
  TEN: ['Tennessee Titans', 'AFC', 'Nashville', 36.166, -86.771, '#0C2340', '#4B92DB', 'ten', 'KBNA'],
  DEN: ['Denver Broncos', 'AFC', 'Denver', 39.744, -105.020, '#FB4F14', '#002244', 'den', 'KDEN'],
  KC: ['Kansas City Chiefs', 'AFC', 'Kansas City', 39.049, -94.484, '#E31837', '#FFB81C', 'kc', 'KMCI'],
  LV: ['Las Vegas Raiders', 'AFC', 'Las Vegas', 36.091, -115.184, '#000000', '#A5ACAF', 'lv', 'KLAS'],
  LAC: ['Los Angeles Chargers', 'AFC', 'Los Angeles', 33.953, -118.339, '#0080C6', '#FFC20E', 'lac', 'KLAX'],
  DAL: ['Dallas Cowboys', 'NFC', 'Dallas', 32.748, -97.093, '#003594', '#869397', 'dal', 'KDFW'],
  NYG: ['New York Giants', 'NFC', 'New York', 40.814, -74.074, '#0B2265', '#A71930', 'nyg', 'KEWR'],
  PHI: ['Philadelphia Eagles', 'NFC', 'Philadelphia', 39.901, -75.168, '#004C54', '#A5ACAF', 'phi', 'KPHL'],
  WAS: ['Washington Commanders', 'NFC', 'Washington', 38.908, -76.864, '#5A1414', '#FFB612', 'wsh', 'KDCA'],
  CHI: ['Chicago Bears', 'NFC', 'Chicago', 41.862, -87.617, '#0B162A', '#C83803', 'chi', 'KORD'],
  DET: ['Detroit Lions', 'NFC', 'Detroit', 42.340, -83.046, '#0076B6', '#B0B7BC', 'det', 'KDTW'],
  GB: ['Green Bay Packers', 'NFC', 'Green Bay', 44.501, -88.062, '#203731', '#FFB612', 'gb', 'KGRB'],
  MIN: ['Minnesota Vikings', 'NFC', 'Minneapolis', 44.974, -93.258, '#4F2683', '#FFC62F', 'min', 'KMSP'],
  ATL: ['Atlanta Falcons', 'NFC', 'Atlanta', 33.755, -84.401, '#A71930', '#000000', 'atl', 'KATL'],
  CAR: ['Carolina Panthers', 'NFC', 'Charlotte', 35.226, -80.853, '#0085CA', '#101820', 'car', 'KCLT'],
  NO: ['New Orleans Saints', 'NFC', 'New Orleans', 29.951, -90.081, '#101820', '#D3BC8D', 'no', 'KMSY'],
  TB: ['Tampa Bay Buccaneers', 'NFC', 'Tampa', 27.976, -82.503, '#D50A0A', '#34302B', 'tb', 'KTPA'],
  ARI: ['Arizona Cardinals', 'NFC', 'Phoenix', 33.528, -112.263, '#97233F', '#FFB612', 'ari', 'KPHX'],
  LAR: ['Los Angeles Rams', 'NFC', 'Los Angeles', 33.953, -118.339, '#003594', '#FFA300', 'lar', 'KLAX'],
  SF: ['San Francisco 49ers', 'NFC', 'San Francisco', 37.403, -121.970, '#AA0000', '#B3995D', 'sf', 'KSJC'],
  SEA: ['Seattle Seahawks', 'NFC', 'Seattle', 47.595, -122.332, '#002244', '#69BE28', 'sea', 'KSEA']
};

var BWSB_SLIDE_;   // cached per run
var BWSB_BG = '/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/2wBDAQMDAwQDBAgEBAgQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/wAARCAEOAeADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD40ooor9jPhwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiikwEJ4pKCcmipGhD0ptKx7Uh4qWUNPWmHrTieKYelZyGhpPWo26U9qY1ZSLQxutRNT2PFRt1rGTLiMY9ajansaY1YyZaI271GelPbpTGrCRohjU1qcetMPWsmUNamnpSnrSHpWbKQ2g9KKQ9Khj6jaKKKRQUUUUAFFFFABRRRQAUUUUAFFFFABRRRQB3FFFFfXHjhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUmwCkJ7UE4pKkApDxS00nNJlJCUjHtSk4phPepbGIx7Uxj2pSe9MJrJspCE1GxpxNMY1k2WMY1GTxT2NRsaxky0hjdajY09jUbVjJloa1RnrTyajJ4rGRohtNNKelNPSsmMaaa1Opp61my0JSN0paa1SwQlFFFIoKKKKACiiigAooooAKKKKACiiigAooooA7iiiivrjxwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiikAUUUEgUrgFIT6UhOaKQBRRTSfSgpICewpKKaTmpbGBOaYTmlJ7U0ms2xpCE0wmlJ7Uxj2rJstIax70xj2pWNMY1lJlJXGk96jY05jUZPesZM0QjGoyacxqMnmsZMtIaelMY9qcTTKyZSEamNTjzTCcms2ykFMpx6U2oK6BTT1px6UyoGgooooGFFFFABRRRQAUUUUAFFFGR60XAKKTdRuNGoC0U3J9aKNQO6opNwpcivrLnjhRRkUZHrRcAoooouAUUUU7gFFFFFwCiiii4BRRRRcAoooyPWlcAopNwo3Gi4C0hIpKKQASTRRSUDsLSE4pC3pSUrjFJzSUhOKQn1qWxgTmmk9hQTTScVDY0gJxTCaCaaTis2ykgJxUZPalJphPas5MsRjUZNKTTGPesZMtIRj2qNjSk0wmspMpCE0wnFKTmmE96xbLQ1j2pp6UtNJzWbZQhOBTaCcmkJwKzZSEPWkooqWNiNTaUnNJUlIKKKKACiiii4BRSbvSkJJpagOJApN1JRTsAUUUUAFFFFABRRRRcDuKKTcKMivqrnk2FopMj1oyPWncVhaKKKAsGT60ZPrRRQFgyaMmiigLBk0ZNFFAWDJoyfWiigLBRRSZFAWFopNwpN1K47DqTIFNyaKLjFLelJRkU0t6VNwHU0t6UhPrSFqTYWFJxTSc0hIFNJqGykhSfSmk0hOaaT6VDZSQpOKYTSE+lNJ9KzbGBNMJoJphNZNlpCMaYT3oJ7mmsaybKEY0wntQTTScVlJlpWEJ7UwntSk00nFZNlCE9qaTiimk5qGykFNJpScU2oKXcKQnilppOTUghKKKMilcoKMikJNJS1AXd6UlFFMAooooAKKKSlcBaKTdSZNGoDqTI9abRRYB26k3UlFGgHbZNGTTd1G72r6e55g7caXd7UzdRuFO4h+4UufemZFGR60XCw/J9aXJqPPvS5PrT5hWH5NG40zdS7hRzAO3GjcabuFG4UXAdk0mT60m4Ubvai4C0U3caMmi4DqTI9aaT6mk3ClcB+6kyabuNJn1pcw7DsikJNNyKQsalsdhSaQtTSwpCfWpbHYUtTSfWkLelNLVDZVhS1NJpCaYWqHIaQpamE0E+tMLVm2WkKWphNIT600msmx2AmmE96CaYT3NZNlpWAmmE96UnvTCc1m2UFNJzQTTSahsaQE9qSimk1m2WkITmik3UhY1LY7CsQKYW9KTrRSGGSaKKKACiiii4BRSUhb0pXuA6kJFNyTRRbuApJpKKKLgFFFFK47BRRSZFAWFopN3tSbjQGh2eTRuNRbvajdX0lzzLEu40bvao93uaN3vRcLEm6l3Co9xo3Gi4WJMijI9aZu9qN3tTuFh+R60ufeo9wo3Ci4WJM+9Gfeo9wo3Ci4WJN3uKN9R7hRu9qLhykm73pM+9R7jRk0XCxJketG6os+9G6lcdh5f3pC3vTN1JvpcwWH7qQn1NMLmmlxUOQ7Ehb0ppamF/Wml/Spch2HlvWmlqYXFIWHeocilEcW9KaW9KaXpheocikhxamk00v6Uwv6Vm5DSHE0wmkLUwvWbky0hxNNJ7mmlj3NMJJrNspIcTmmlx2ppPYUlZtjsKWphY0E5pKllpBSE9qCabUtjCkJzQT2pKkAoopKVwFopN3pSEk0agKSBSbvSkoo0QBRRRRcAoopCQKQ7C0U3caSgPQdupMmkooHqFFGRSbhSCwtFJupMn1oA6zcKNwqLeaN/tXvczPPsTbvejd71Fvo3inzhYl3e9LuNRbhRuFPnFYm3mjf7VFuHrRn3o5gsTb6XdUO73o3H1o5gsTbvajcahyaN3rT5gsTbjSbvcVFvFG8UcwWJd3vSbqj3Ubj60uYLD93tSFvembvek3UuYdh5ak3GmlqaWqXIY8t70hamFqQt71LkOw4tTS1NLU0tUuQx5b0ppamlvemlqhyHYUtTSfWkLelNLVDZSQpOaQnFNLU0nNQ2UKWppOKQn0ppPrWbYxSaaTmkJzSE4qGxhnFITmkpCcVDZQE4pMmkJ9TSbqVx6i0E4ppfFMJJ6mpCw7I9aN1NooGLk0lFFK4BRRRSuOwUUhIFJu9KA0Q6kLelNooGKSTSUUEikFgoyKaSaKBi7vSkyaQkUm40AOpMim0UALu9qNxpKKVwOk3Cl3e5qDcaXca9jmOKxNu96Xd71BvNL5h9KfMFibd9KXeag8welLvFHMKxPvo31CH96Xf70+YLIm3ijd7VDvo3/AEo5gsibd7Ubvaot/v8ArRv9/wBaOYLEu72o3Got470bxRzBYk3e4o3e9R7qTd7ilzBYl30m81Fu96TdS5kOxLvFJvqPcaaWHrScgsSlx60m+o93pTS3vU8w7EhYetIW96j3Umc96lyGojyw7Uhb3qMsKaWqWyrEhb3ppb0NMJppb0qGwsPJA700tnvTSfWmlvSobKsPLAU0tTScU3dU3Goji+KbuNJSFvSpbKsOyfWmk0mT60UrjCkJxQTTakLBRRRSbHYKKTIo3Ug0FoyKbk0lAX7Dt3pSZNJRQOzCijIpNxpBYWkLelJSEigYuSaTIFJk0lAClvSkooyKQBRSbvSkyaAsOyKTdTaMikPQXcaMn1pu6jcaAN7cKN1Qbj2NLub1r0eY5rE273pd3vUG80u8+lPmFYm3e9LuNQb6XeKfMFibd7UbzUW6jd9aOYOUm30b/aot3vRv96fMLlJt9G41Du96N3vRzByk26jeKh3e9G+lzBYm30bxUO+jfRzBYl3n0pN5qPd70b6OYdiTd7Ubqi3GkLVPMFkSFvekLioy1JupNjJC3vTS1M3e9JuFTzDsPznvSFvSmbgKQvUuQWHk+pppb0phY0m+puVYeT6mkLelM3CgtUtjsLQTioy1G41Nxji3rSFvSm0ZHrQAZPrRketNJzSUrjQ7cKTdSUUh6i5NJRRketILBRSbqNxpBYWjIptJkUDHbqTOabu9KTJpAOJApN3pSUUAGc0UZFJu9KAFpCRSZNJSHYUk0lIW9KTJNADsikLelJSZFA7C5NFN3GkoAdketG4U2igDW3UbjUW6jd7V1cxjYm3Gjeai30b6fMKxNvo31FvFG8UcwWJd9O8yodwo3CnzBYm3n0pQ4qHcPWjd70+YWpPvFJvFQ596M+9HMFibeKN4qLd70bqOYLE28Um+o93tSbqOYLEm+k3GmbjRu96Vx8o/J9aTJ9aYX96N5pXCxJk0hPqaj3mkyTSuFiQsBTS/pTMik3e1TzDsP3GjcaZu9qN1K47DifWmlvSkJ9TSbhSbHYduNNLUhJNJSuAuTRk0lFK4WCikLelJk+tK4WHUm4U3PvRuFIodu9qTJpu72o3Gi4DqSm5PrRQA7cKTdSUUrgGTRRSbhQAtFNyaSgLDtwpMmkyKTd6Uhi0ZFNyTRQOwpY0lJuFJkmgBSQKQt6UlGQKACikLelJk0rjsLkUbqbRRcdhcmkoopXCxf3Gjcai3t60bzW92Z8pNvNG/2qLf7UbxRdisTbx6UbxUW8Uu4U+YLEu4Ubh61FkUbvencLMm3+9LvFQ7vejd7ii4rE29aNwqHd9KXd7UcwEu6jdUe73o3+9HMFiTcaNxqPd7mk3Ci4WJMn1oyfWmZFGR60cwWH596N3vTKKXMOw/fSbjTcj1pN1LmCw/d7Um6mZNFFwsSbvakLepplFK4C7vSjcabkUm40rgP3Gk3Gm7jSUBYfu96TcPWm0UrjFJpKMj1pMikAtFJuFJuoCw6im5NFFwsOyKTcKbRkUhi7qMn1pu4UbqAFoyKbk0UDF3UmTSZFJu9KAHUmQKbk0UALu9KSkyKQt6UDHUm4UlJSuFhSSaSiilcqwUUEik3GkAtGRTaKAF3UmT60UUAWdwpcioqK0uZ2Jcj1oyPWosn1pcmncLElFR7jRuNFxkuTS7vaot31pd3vRcRJuFLmosml3e1Fw0JKKj3CjcKdwsS7jRuqLcKNwoCxLvFG9fWo8j1opXDQk3CjdUdFAiTJpKZS5NFwuOyfWjJ9abk+tG4+tFwH5PrSbvemFqTcaNQsSbvegt71HuNG40h2HbjRk03caNxouFh2T60ZPrTdxpMmlcY6im5NGT60AOoyKbRQFh2R60m4UlJketAWHbvakyaTcKTd7UAOopu40maAHZFG4U2igBdxpM0mRRuoGLRkU3JpKVwsO3elISTSUUrjsFFFISKQxaMim5NFAC7vSkyaKKACikJFISaAHUm4U2igBdxpMn1oooHYlyKM+9Nop6Ej8mjdTKMn1pgSbqMj1pm40bvagLElFMyKXPvTFYdS5NMyfWjJouFh+6l3Co8mjJoFYkyPWlqLJoyfWgLEtFRZPqaMmi47Eufek3+9R7qXd7UXFYfvo3n0FM3CjIoAfvNJu9qbketLketADtwo3Cm5HrRkUAO3CjcKbRQA7cKNwptGR60ALu9qN3tSZHrSZHrQA7caNxpuRRuFADsmkyfWk3e1JuoGOopu40ZPrSuFh1GR60yii4WHbhSbqSilcdhcmkooouFgooyKTcKQxaKTcaSgB2RSbjSUUAFFFJuFAC0mRSZNJQAu70pMmiigdgoopMgUDsLRTd1GTQFx2RSbqbRQK5LuFGRTaKBWHZFLTKKAH0U3Jo3UAOopNwoyKAFyfWl3GkooAXdS5HrTaKAHUU2jJ9aAHUU3Jpd1AC0Um6jcKAFooyPWjI9aACiiimAUUUUAFFFFABRRRQAUUUUAFFGR60ZHrSAKKMik3CgBaKTd7Um40AOopuT60UAOyPWk3UlFAC7jSZNFFABRSZFJuoAdSUmTSUAO3CkyaSigdgooooHYKKTIpCTQF0h2cUhb0ptFAri5JpKKKBBRRRQOwUUUUDsPoplLk0CuOopuTS7vagdxaKTcKXINAaBRRRQFgpcmkooFYXd7UuRTaKBWHZFLTKMmgB9FNyaN1ADqKTdRkUALRSZHrRQAtFFFABk+tGT60UUAGT60ZPrRRQAZPrRk+tFFABRRRQAUUlGR60ALRSZFG4UALRTd3tRuNADqSm5PrRQA7IpN3tSUUBYXJpKKKB2CiiigdgopMik3UBdDqTIpMmkoFcXcaKSigQUUUUBYKKKKCrBRRRQAUUUUDCiiigAooooJsFFFFAWCiiigQuTRuNJRQA7dS5FMooHcfRTaNxoHcdRSBqWgNwooooCwUUUUBYKKKKBWCjJoooCwZPrRk+tFFAWDJ9aMn1oooCwZPrRk+tFFAWDJ9aKKKAsFFFFAWCiiigdgooooCwUUUhOKAFopu40UBcdkCk3U2igVxcmkoooEFFFFABRRRQOwUUUUDsFFFFAwooooAKKKKACiiigAooooA//9k=';
var BWSB_BY = -60;   // the matchup band sits 60 px higher than the original layout, under the header
var BWSB_C = { strip: '#102650', navy: '#0E2142', navy2: '#071330', royal: '#1F5CC8', card: '#132B55', cardHi: '#1C4A9A',
  line: '#2C4F86', ink: '#F3F7FF', sub: '#AFC6EC', accent: '#7CC4FF' };
var BWSB_BRANFORD = { lat: 41.2795, lon: -72.8151 };

// ---------------------------------------------------------------- sidebar
function bwsbOpen() {
  var cfg = bwsbCfg_();
  var opt = function (conf, sel) {
    return Object.keys(BWSB_TEAMS).filter(function (k) { return BWSB_TEAMS[k][1] === conf; })
      .sort(function (a, b) { return BWSB_TEAMS[a][0] < BWSB_TEAMS[b][0] ? -1 : 1; })
      .map(function (k) { return '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + BWSB_TEAMS[k][0] + '</option>'; }).join('');
  };
  var teamsJson = JSON.stringify(BWSB_TEAMS);
  var html =
    '<style>body{font-family:Arial,sans-serif;font-size:13px;color:#1b2440;margin:12px}h3{margin:0 0 10px;color:#0E2142}' +
    'label{display:block;margin:10px 0 3px;font-weight:bold;font-size:12px}select,input[type=text],input[type=date],input[type=time]{width:100%;box-sizing:border-box;padding:6px;border:1px solid #c6cfe0;border-radius:6px}' +
    '.row{display:flex;gap:6px;align-items:center;margin-top:5px}.row input[type=color]{width:42px;height:28px;border:0;padding:0}.row span{font-size:11px;color:#555}' +
    '.box{border:1px solid #dde3ef;border-radius:8px;padding:8px 10px;margin-top:10px}button{margin-top:14px;width:100%;padding:10px;border:0;border-radius:8px;background:#1F5CC8;color:#fff;font-weight:bold;font-size:14px;cursor:pointer}' +
    'details{margin-top:12px}summary{cursor:pointer;font-weight:bold}#msg{margin-top:10px;font-size:12px;color:#1F5CC8}</style>' +
    '<h3>Super Bowl Forecast</h3>' +
    '<div class="box"><label>AFC team</label><select id="afc">' + opt('AFC', cfg.afc) + '</select>' +
    '<div class="row"><input type="color" id="afc1"><input type="color" id="afc2"><span>team colors</span></div>' +
    '<label>AFC logo URL (optional)</label><input type="text" id="afcLogo" placeholder="leave blank for the standard logo"></div>' +
    '<div class="box"><label>NFC team</label><select id="nfc">' + opt('NFC', cfg.nfc) + '</select>' +
    '<div class="row"><input type="color" id="nfc1"><input type="color" id="nfc2"><span>team colors</span></div>' +
    '<label>NFC logo URL (optional)</label><input type="text" id="nfcLogo" placeholder="leave blank for the standard logo"></div>' +
    '<details><summary>Game details</summary>' +
    '<label>Title</label><input type="text" id="title">' +
    '<label>Game date</label><input type="date" id="date"><label>Kickoff (stadium local time)</label><input type="time" id="kickoff">' +
    '<label>Stadium</label><input type="text" id="venue"><label>City</label><input type="text" id="city">' +
    '<div class="row"><input type="text" id="lat" placeholder="lat"><input type="text" id="lon" placeholder="lon"></div>' +
    '<label>Stadium time zone</label><input type="text" id="tz"><label>Climate station (for typical weather)</label><input type="text" id="station"><label>Roof note</label><input type="text" id="roof"></details>' +
    '<button onclick="go()">Build slide</button><div id="msg"></div>' +
    '<script>var T=' + teamsJson + ',C=' + JSON.stringify(cfg) + ';' +
    'function $(i){return document.getElementById(i)}' +
    'function setCols(s){var k=$(s).value,t=T[k],o=(C.colors||{})[k]||[];$(s+"1").value=o[0]||t[5];$(s+"2").value=o[1]||t[6];$(s+"Logo").value=(C.logos||{})[k]||""}' +
    '["afc","nfc"].forEach(function(s){$(s).onchange=function(){setCols(s)};setCols(s)});' +
    '["title","date","kickoff","venue","city","lat","lon","tz","roof","station"].forEach(function(f){$(f).value=C[f]||""});' +
    'function go(){var c={};["afc","nfc","title","date","kickoff","venue","city","lat","lon","tz","roof","station"].forEach(function(f){c[f]=$(f).value});' +
    'c.colors=C.colors||{};c.logos=C.logos||{};c.colors[c.afc]=[$("afc1").value,$("afc2").value];c.colors[c.nfc]=[$("nfc1").value,$("nfc2").value];' +
    'c.logos[c.afc]=$("afcLogo").value.trim();c.logos[c.nfc]=$("nfcLogo").value.trim();' +
    '$("msg").textContent="Building... (fetching forecasts)";google.script.run.withSuccessHandler(function(r){$("msg").textContent=r}).withFailureHandler(function(e){$("msg").textContent="Error: "+e.message}).bwsbBuild(c)}' +
    '</script>';
  SlidesApp.getUi().showSidebar(HtmlService.createHtmlOutput(html).setTitle('Super Bowl Forecast'));
}

function bwsbCfg_() {
  var cfg = JSON.parse(JSON.stringify(BWSB_DEFAULTS));
  try {
    var saved = PropertiesService.getDocumentProperties().getProperty('bwsb_cfg');
    if (saved) { var s = JSON.parse(saved); Object.keys(s).forEach(function (k) { cfg[k] = s[k]; }); }
  } catch (e) { }
  return cfg;
}

// ---------------------------------------------------------------- build
function bwsbBuild(input) {
  var cfg = bwsbCfg_();
  Object.keys(input || {}).forEach(function (k) { if (input[k] !== '' && input[k] != null) cfg[k] = input[k]; });
  cfg.lat = Number(cfg.lat); cfg.lon = Number(cfg.lon);
  PropertiesService.getDocumentProperties().setProperty('bwsb_cfg', JSON.stringify(cfg));

  var A = bwsbTeam_(cfg, cfg.afc), N = bwsbTeam_(cfg, cfg.nfc);
  var times = bwsbTimes_(cfg);
  var stad = bwsbNws_(cfg.lat, cfg.lon, cfg.date, times.map(function (t) { return t.hour; }));
  var homeA = bwsbDaily_(A.lat, A.lon, cfg.date), homeN = bwsbDaily_(N.lat, N.lon, cfg.date);
  var bran = bwsbDaily_(BWSB_BRANFORD.lat, BWSB_BRANFORD.lon, cfg.date);
  var sunset = bwsbSunset_(cfg.lat, cfg.lon, cfg.date, cfg.tz);
  BWSB_ICONS_ = null; BWSB_ICONLOG_ = { deck: 0, emoji: [] }; BWSB_ISO_ = cfg.date;
  var sunrise = bwsbSunset_(cfg.lat, cfg.lon, cfg.date, cfg.tz, true);
  // typical weather for the date (NOAA 1991-2020), used wherever the live forecast doesn't reach game day yet
  var climS = stad.every(function (x) { return x; }) ? null : bwsbClimo_(cfg.station, cfg.date) || { hi: cfg.normal.hi, lo: cfg.normal.lo, wet: null };
  if (!homeA) A.climo = bwsbClimo_(A.station, cfg.date); if (!homeN) N.climo = bwsbClimo_(N.station, cfg.date);
  var climB = bran ? null : bwsbClimo_('KHVN', cfg.date) || { hi: cfg.branfordNormal.hi, lo: cfg.branfordNormal.lo };

  var pres = SlidesApp.getActivePresentation();
  var slide = bwsbFindSlide_(pres) || bwsbNewSlide_(pres);
  BWSB_SLIDE_ = slide;
  PropertiesService.getDocumentProperties().setProperty('bwsb_slide', slide.getObjectId());
  slide.getPageElements().forEach(function (e) { e.remove(); });
  // the icon library is read after clearing, so nothing on this slide can be picked up as a library icon
  var lib = {}; try { lib = bwIndex_(); } catch (e) { }
  var sid = slide.getObjectId();
  Object.keys(lib).forEach(function (key) { try { if (bwsbPageId_(lib[key]) === sid) delete lib[key]; } catch (e) { delete lib[key]; } });
  var k = pres.getPageWidth() / 1920;
  var D = bwsbDraw_(slide, k);

  // background
  // navy-to-royal glow as the slide's background picture, so nothing hangs off the edges of the slide
  try { slide.getBackground().setPictureFill(Utilities.newBlob(Utilities.base64Decode(BWSB_BG), 'image/jpeg', 'bwsb_bg.jpg')); }
  catch (e) { slide.getBackground().setSolidFill(BWSB_C.navy2); }
  D.rect(0, 0, 4, 4, BWSB_C.navy2, null, 1).setDescription('bwsb:root');   // invisible tag marking this as the Super Bowl slide
  D.rect(0, 960, 1920, 120, '#12305A', null, 0.35);
  for (var x = 0; x < 1920; x += 96) D.rect(x, 960, 3, 120, '#FFFFFF', null, 0.93);

  // header
  // same top-left header as the other Branford Weather graphics: royal title block with a slanted edge,
  // a darker strip under it for the place and date, and the logo top-right
  D.rect(0, 0, 330, 128, BWSB_C.royal, null, 0);
  D.shape(SlidesApp.ShapeType.PARALLELOGRAM, 230, 0, 340, 128, BWSB_C.royal, null, 0);
  D.light('head', 0, 0, 570, 128);
  D.text(28, 10, 540, 76, cfg.title.toUpperCase(), { font: 'Oswald', size: Math.min(62, Math.floor(520 / (cfg.title.length * 0.56))), bold: true, color: '#FFFFFF' });
  D.text(30, 82, 520, 36, 'Game Day Forecast', { size: 22, bold: true, color: '#CFE0FF' });
  D.rect(0, 128, 300, 46, BWSB_C.strip, null, 0);
  D.shape(SlidesApp.ShapeType.PARALLELOGRAM, 200, 128, 430, 46, BWSB_C.strip, null, 0);
  D.light('strip', 0, 128, 630, 46);
  D.text(28, 135, 590, 32, cfg.venue + ' · ' + cfg.city + ' · ' + bwsbLongDate_(cfg.date), { size: 17, bold: true, color: '#FFFFFF' });
  bwsbLogo_(D);

  // matchup band
  bwsbTeamPanel_(D, A, 'left', homeA);
  bwsbTeamPanel_(D, N, 'right', homeN);
  D.shape(SlidesApp.ShapeType.ELLIPSE, 900, 340 + BWSB_BY, 120, 120, BWSB_C.navy, '#FFFFFF', 0, 5);
  D.text(900, 340 + BWSB_BY, 120, 120, 'VS', { font: 'Oswald', size: 46, bold: true, color: '#FFFFFF', align: 'CENTER', valign: 'MIDDLE' });

  // forecast cards
  var live = stad.some(function (p) { return p; });
  times.forEach(function (t, i) {
    var x = 70 + i * 330, y = 496, w = 310, h = 404, hi = i === 1;
    D.card(x, y, w, h, hi ? BWSB_C.cardHi : BWSB_C.card, hi ? BWSB_C.accent : BWSB_C.line, 0.1, 1.5);
    D.text(x, y + 20, w, 40, t.label, { font: 'Oswald', size: 27, bold: true, color: '#FFFFFF', align: 'CENTER', spacing: true });
    D.text(x, y + 60, w, 30, t.when, { size: 18, color: BWSB_C.sub, align: 'CENTER', bold: true });
    var p = stad[i];
    var night = t.minutes >= bwsbMin_(sunset) - 10;
    if (p) {
      bwsbIcon_(slide, D, k, lib, x + 95, y + 100, 120, 110, bw7Icon_(p.raw, !night), bwsbEmoji_(p.cond, night), night);
      D.text(x, y + 214, w, 90, p.temp + '°', { font: 'Oswald', size: 76, bold: true, color: '#FFFFFF', align: 'CENTER' });
      D.text(x + 10, y + 308, w - 20, 32, bwsbShort_(p.cond), { size: 20, bold: true, color: '#FFFFFF', align: 'CENTER' });
      D.rich(x, y + 352, w, 30, [['Rain ', BWSB_C.sub, true], [p.pop + '%', '#FFFFFF', true], ['    Wind ', BWSB_C.sub, true], [p.wind, '#FFFFFF', true]], { size: 18, align: 'CENTER' });
    } else {
      var est = bwsbClimoAt_(climS, t.minutes, sunrise), damp = climS.wet != null && climS.wet >= 35;
      bwsbIcon_(slide, D, k, lib, x + 95, y + 100, 120, 110, night ? (damp ? 'Partly_Cloudy_Night' : 'Clear') : (damp ? 'Partly_Cloudy' : 'Mostly_Sunny'), night ? '🌙' : (damp ? '⛅' : '🌤️'), night);
      D.text(x, y + 214, w, 90, est + '°', { font: 'Oswald', size: 76, bold: true, color: '#FFFFFF', align: 'CENTER' });
      D.text(x + 10, y + 308, w - 20, 32, 'Typical for the date', { size: 20, bold: true, color: '#FFFFFF', align: 'CENTER' });
      if (climS.wet != null) D.rich(x, y + 352, w, 30, [['Rain on ', BWSB_C.sub, true], [climS.wet + '%', '#FFFFFF', true], [' of days', BWSB_C.sub, true]], { size: 18, align: 'CENTER' });
      else D.text(x, y + 352, w, 30, 'Live forecast ~7 days out', { size: 16, color: BWSB_C.sub, align: 'CENTER', bold: true });
    }
  });

  // side notes
  var notes = [
    ['UNDER THE ROOF', cfg.roof],
    ['SUNSET ' + bwsbClock_(sunset) + ' ' + bwsbTzAbbr_(cfg),
      sunset && times[1].minutes < bwsbMin_(sunset) && times[3].minutes > bwsbMin_(sunset) ? 'Kickoff in daylight, finish under the lights.' :
        (sunset && times[1].minutes >= bwsbMin_(sunset) ? 'The whole game is played after dark.' : 'The whole game is played in daylight.')],
    ['MEANWHILE IN BRANFORD', bran ? 'Game day: ' + bran.temp + '° and ' + bwsbShort_(bran.cond).toLowerCase() + ', vs. ' + (stad[1] ? stad[1].temp : cfg.normal.hi) + '° at kickoff in ' + cfg.city.split(',')[0] + '.'
      : 'Typical for ' + bwsbShortDate_(cfg.date) + ': ' + climB.hi + '° / ' + climB.lo + '°, vs. ' + (climS ? climS.hi + '° / ' + climS.lo : cfg.normal.hi + '° / ' + cfg.normal.lo) + '° in ' + cfg.city.split(',')[0] + '.']
  ];
  var ny = 496, hs = [150, 100, 126];
  notes.forEach(function (n, i) {
    D.card(1440, ny, 410, hs[i], BWSB_C.card, BWSB_C.line, 0.1, 1.5);
    D.text(1460, ny + 10, 380, 34, n[0], { font: 'Oswald', size: 23, bold: true, color: BWSB_C.accent, spacing: true });
    D.text(1460, ny + 42, 380, hs[i] - 46, n[1], { size: 17, color: BWSB_C.sub });
    ny += hs[i] + 14;
  });

  D.text(70, 1024, 1350, 30, (live ? 'Forecast: National Weather Service · ' : 'Typical weather: NOAA 1991–2020 averages · ') + cfg.city + ' · Updated ' +
    Utilities.formatDate(new Date(), 'America/New_York', 'MMM d, h:mm a'), { size: 17, color: BWSB_C.sub, bold: true });
  D.text(1450, 1024, 400, 30, 'BRANFORD WEATHER', { size: 18, bold: true, color: BWSB_C.accent, align: 'END', spacing: true });

  var iconNote = BWSB_ICONLOG_.emoji.length ? ' Note: this deck has no icon for ' + BWSB_ICONLOG_.emoji.join(', ') + ', so an emoji was used there.' : '';
  return 'Done: ' + A.name + ' vs. ' + N.name + (live ? ' with the live NWS forecast.' : '. The live forecast fills in once the game is within about 7 days; build again then.') + iconNote;
}

// ---------------------------------------------------------------- pieces
function bwsbTeam_(cfg, abbr) {
  var t = BWSB_TEAMS[abbr]; if (!t) throw new Error('Unknown team ' + abbr);
  var cols = (cfg.colors || {})[abbr] || [];
  return { abbr: abbr, station: t[8], name: t[0], conf: t[1], home: t[2], lat: t[3], lon: t[4], c1: cols[0] || t[5], c2: cols[1] || t[6],
    // the dark-background version of each logo reads best on the team-color panel; plain version as backup
    logo: ((cfg.logos || {})[abbr]) || 'https://a.espncdn.com/i/teamlogos/nfl/500-dark/' + t[7] + '.png',
    logoAlt: ((cfg.logos || {})[abbr]) ? '' : 'https://a.espncdn.com/i/teamlogos/nfl/500/' + t[7] + '.png' };
}

function bwsbTeamPanel_(D0, T, side, home) {
  var D = bwsbShift_(D0, BWSB_BY);
  var left = side === 'left', x0 = left ? 50 : 1010, w = 860, zw = 300;
  // accent edge peeking out on the inner side, the main panel, then a darker "logo zone" at the outer end
  D.shape(SlidesApp.ShapeType.PARALLELOGRAM, left ? x0 + 12 : x0 - 12, 300, w, 200, T.c2, null, 0);
  D.shape(SlidesApp.ShapeType.PARALLELOGRAM, x0, 300, w, 200, T.c1, null, 0);
  D.shape(SlidesApp.ShapeType.PARALLELOGRAM, left ? x0 : x0 + w - zw, 300, zw, 200, bwsbShade_(T.c1, bwsbLum_(T.c1) < 0.12 ? 0.18 : -0.38), null, 0);
  D.light('panel', x0, 300, w, 200);
  var light = bwsbLum_(T.c1) > 0.6, fg = light ? '#0E2142' : '#FFFFFF';
  // the logo breaks out of the band a little (taller than the panel), no backing circle
  var lx = left ? x0 + 30 : x0 + w - zw + 30, ls = 240, placed = false;
  [T.logo].concat(T.logoAlt ? [T.logoAlt] : []).some(function (u) {
    try {
      var r = UrlFetchApp.fetch(u, { muteHttpExceptions: true });
      if (r.getResponseCode() === 200) { D.image(r.getBlob(), lx, 280, ls, ls); placed = true; }
    } catch (e) { }
    return placed;
  });
  if (!placed) D.text(lx, 300, ls, 200, T.abbr, { font: 'Oswald', size: 80, bold: true, color: '#FFFFFF', align: 'CENTER', valign: 'MIDDLE' });
  var tx = left ? x0 + zw + 30 : x0 + 40, tw = w - zw - 70, al = left ? 'START' : 'END';
  // "NEW ENGLAND" small over a big "PATRIOTS", each on one line so nothing wraps into the weather line
  var words = T.name.toUpperCase().split(' '), nick = words.pop(), place = words.join(' ');
  var ns = Math.min(66, Math.floor(tw / (nick.length * 0.62)));
  D.text(tx, 318, tw, 30, T.conf + ' CHAMPION', { size: 19, bold: true, color: fg, align: al, spacing: true });
  D.text(tx, 344, tw, 40, place, { font: 'Oswald', size: Math.min(30, Math.floor(tw / (place.length * 0.6))), bold: true, color: fg, align: al });
  D.text(tx, 378 + (66 - ns) / 2, tw, 80, nick, { font: 'Oswald', size: ns, bold: true, color: fg, align: al });
  var line = home ? 'Leaving ' + T.home + ': ' + home.temp + '° · ' + bwsbShort_(home.cond)
    : T.climo ? 'Typical in ' + T.home + ': ' + T.climo.hi + '° / ' + T.climo.lo + '°' : 'From ' + T.home;
  D.text(tx, 458, tw, 30, line, { size: Math.min(19, Math.floor(tw / (line.length * 0.56))), bold: true, color: fg, align: al });
}
// the same drawing helper with every y moved by dy
function bwsbShift_(D, dy) {
  return {
    shape: function (t, x, y, w, h, f, s, tr, wt) { return D.shape(t, x, y + dy, w, h, f, s, tr, wt); },
    rect: function (x, y, w, h, f, s, tr) { return D.rect(x, y + dy, w, h, f, s, tr); },
    light: function (n, x, y, w, h) { return D.light(n, x, y + dy, w, h); },
    card: function (x, y, w, h, f, s, tr, wt) { return D.card(x, y + dy, w, h, f, s, tr, wt); },
    image: function (b, x, y, w, h) { return D.image(b, x, y + dy, w, h); },
    text: function (x, y, w, h, str, o) { return D.text(x, y + dy, w, h, str, o); },
    rich: function (x, y, w, h, parts, o) { return D.rich(x, y + dy, w, h, parts, o); }
  };
}
// lighten (f > 0) or darken (f < 0) a hex color
function bwsbShade_(hex, f) {
  var n = parseInt(String(hex).replace('#', ''), 16), c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (v) {
    return Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f);
  });
  return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
}

function bwsbLogo_(D) {
  // Copies the Branford Weather logo from another slide in this deck: an image with the alt-text
  // description "bw:logo", or else the first image sitting in the top-right corner of a slide.
  var pres = SlidesApp.getActivePresentation(), W = pres.getPageWidth(), H = pres.getPageHeight(), img = null, corner = null;
  pres.getSlides().forEach(function (sl) {
    if (sl.getObjectId() === BWSB_SLIDE_.getObjectId()) return;
    sl.getImages().forEach(function (im) {
      if (!img && bwsbDesc_(im) === 'bw:logo') img = im;
      if (!corner && im.getLeft() > W * 0.72 && im.getTop() < H * 0.25 && im.getWidth() < W * 0.25) corner = im;
    });
  });
  img = img || corner;
  var placed = null;
  if (img) try { placed = D.image(img.getBlob(), 1712, 16, 190, 172); placed.setDescription('bwsb:logo'); } catch (e) { placed = null; }
  if (placed) return;
  D.text(1600, 50, 300, 80, 'BW', { font: 'Oswald', size: 72, bold: true, color: '#FFFFFF', align: 'END' });
}

// a new slide on whichever layout this deck's theme has (decks with a custom theme have no "Blank" layout);
// everything on it gets cleared before the graphic is drawn.
function bwsbNewSlide_(pres) {
  try { return pres.appendSlide(SlidesApp.PredefinedLayout.BLANK); } catch (e) { }
  var lays = [];
  try { lays = pres.getLayouts(); } catch (e) { }
  if (lays.length) {
    var best = lays[0], fewest = 1e9;
    lays.forEach(function (l) { var n = 0; try { n = l.getPageElements().length; } catch (e) { } if (n < fewest) { fewest = n; best = l; } });
    try { return pres.appendSlide(best); } catch (e) { }
  }
  var sl = pres.getSlides(), d = sl[sl.length - 1].duplicate();
  d.move(pres.getSlides().length - 1);
  return d;
}
// the Super Bowl slide: the one this script made last time (remembered by its ID), else one carrying its tag,
// else an existing Super Bowl slide recognised by its text. Only if none exists is a new slide added.
function bwsbFindSlide_(pres) {
  if (BWSB_SLIDE_ !== undefined) return BWSB_SLIDE_;
  var hit = null, id = PropertiesService.getDocumentProperties().getProperty('bwsb_slide');
  if (id) try { hit = pres.getSlideById(id); } catch (e) { hit = null; }
  if (!hit) pres.getSlides().some(function (sl) {
    return sl.getPageElements().some(function (e) { if (bwsbDesc_(e) === 'bwsb:root') { hit = sl; return true; } return false; });
  });
  if (!hit) pres.getSlides().some(function (sl) {
    var txt = ''; sl.getShapes().forEach(function (sh) { try { txt += sh.getText().asString() + ' '; } catch (e) { } });
    if (txt.indexOf('BIG GAME FORECAST') >= 0) { hit = sl; return true; } return false;
  });
  BWSB_SLIDE_ = hit || undefined;
  return hit;
}
function bwsbPageId_(el) { var pg = el.getParentPage(); return pg.getObjectId(); }
function bwsbDesc_(el) { try { return el.getDescription() || ''; } catch (e) { return ''; } }

// drawing helper in a 1920x1080 design grid, scaled to the deck's page size
// lighting for the board, to match the restyled graphics (Slides scripts can only draw flat fills, so the light is a
// picture laid over each shape): a soft white-to-dark gradient, lit from above, cut to the exact outline of the
// header block, the date strip and the team panels; plain for the cards, plus a soft shadow picture under each card
var BWSB_LIGHT = { rect: 'iVBORw0KGgoAAAANSUhEUgAAAAQAAACACAYAAAAs0MiwAAAAPUlEQVR42mP8//+/IgMSYGJAAywMDAz/R1WQoGI0gEYDaDQIqakCAzBCMYoWRoKGUl3LqLWj1o6GGAVmAADO4CW1/VcXqgAAAABJRU5ErkJggg==', head: 'iVBORw0KGgoAAAANSUhEUgAAAjoAAACACAYAAAAChsP6AAAEA0lEQVR42u3d3WpdZRiF0Wc3uRHv/54EQagoRaVUSmoSD/RAij+tJit7zY5xCfvoZX4Pe10eHx+/CgBg0Cs/AQCw6rZ69DMAAFl0AACy6AAAZNEBAHgWry06AMCqO4sOAJBGBwAgjQ4AwEv7rrpYdACARR+qW4sOAJBGBwDgXB4sOgDAmh+qS/Vg0QEA1txVN9W9RQcAWHQpjQ4AsOmh/I8OALDlTX/0OWXRAQDa7HPKogMAtNnnOHQAgFb7nPJ0BQDs+LE/9Tll0QEAmupzXvkEBADQep+TRQcAaLTPKYsOALDh5z7qc8qiAwC02eeURQcAaLPPyaIDADTa55RFBwA4v7f9RZ9TFh0AoM0+pyw6AECbfU4WHQCg0T6nLDoAwLm962/6nLLoAABt9jll0QEA2uxzsugAAI32OQ4dAODMfukf+pzydAUAdOo+56a6z6IDAPQF9Tll0QEA2uxzyqIDAJzT+/6lzymLDgDQZp9TFh0AoM0+pyw6AECbfU5ZdACATvlsdfmUQ8eiAwBM9jll0QEA2uxzyqIDALTZ55RFBwA4l1/7xD6nLDoAQJt9Tll0AIA2+5yy6AAAbfY5ZdEBAM514Fw+59Cx6AAALfY5ZdEBANrscxw6AECrfU55ugIAOtWa82DRAQAa7HM++26x6AAALfY5WXQAgEb7nLLoAABt9jll0QEAOsWHPP/TzWLRAQBmWXQAgDN4tOgAAOlzsugAAJ3pQ55ZdACAPFtl0QEA9ll0AIBWFx0AgJYr5oufAQDoOpecy/9ZdG4dOgDA6qFz49ABAFb7HIsOAHCN7vt9kLl36AAAjbbE+dYVANDovyJn0QEA8n0rhw4AcP3ueoI+x6EDALTa55RGBwBos88piw4AcH0HzsWhAwCkz8nTFQDQF9fnlEUHAGizz3HoAADX5MNT9jkOHQCg1T6nNDoAQJt9Tll0AIA2+xyHDgBwLd4/dZ9Tnq4AgK6mz3nyu8SiAwC02Oc4dACAVvschw4AcA3ePUefUxodAKDNPqcsOgBAm32OQwcAaLXPKU9XAMDLetsz9Tll0QEA2vq+lUMHAGi9z3HoAACt9jml0QEAXs5PPWOfUxYdAKDNPsehAwC02ueUpysAoM0+pyw6AMDLePPcfY5DBwBotc9x6AAArfY5pdEBANrsc8qiAwAc7/sj+hyHDgDQap/j0AEAWu1zSqMDALTZ55RFBwA41uuj+hyHDgDQap9Tnq4AgDb7nLLoAABt9jkOHQDgSN8e2ec4dACAVvuc0ugAAG32OWXRAQDa7HMcOgDAUb45us8pT1cAQIf1OYffHRYdAKDFPsehAwC02uc4dACAI3z9En1OaXQAgDb7nLLoAABt9jlVvwFpLKhnD6zSuAAAAABJRU5ErkJggg==', strip: 'iVBORw0KGgoAAAANSUhEUgAAAnYAAAAuCAYAAAClFlRKAAABjElEQVR42u3dPU4cQRhF0duYjbD/NRGS2ZITQBpg2oltoeFvAoL5SucsoaOrqtfd277vNwEAMN51tXsMAABrhN3RYwAAcGIHAICwAwDAVSwAAKd+OrEDAFjDQdgBAOQqFgAAL08AAPCNflebsAMAmO+punYVCwCQq1gAAC7HUdgBAMz2UG3/ws5VLADAXIfqR/XixA4AYL6tbOwAAFZw9IFiAIDZnvu7r3NiBwDQGvs6YQcA0Br7OlexAACtsa9zYgcA0PjTOmEHAND8Fyf+7+tcxQIAzLb7VywAwIJht/XqTQoAAGaf2F15JgAAo7x0sq8TdgAAc8Puza2rsAMAaPb364QdAECjT+uEHQDAcI+9s68TdgAAzf4/rLADAGitfZ2wAwCY5b4P9nXCDgBglkMf7OuEHQBAa+zrhB0AQGvs64QdAMAcv/pkXyfsAABaY18n7AAAWmNfJ+wAAFpjXyfsAABmuOuLfZ2wAwBojX2dsAMAaI19nbADALh8e2fs64QdAMDlu+2MfV3VH7mfSv1NeJ+GAAAAAElFTkSuQmCC', panel: 'iVBORw0KGgoAAAANSUhEUgAAA1wAAADICAYAAAD8+uAMAAAJ/UlEQVR42u3dX49kRQGH4XdOD/+yoIgEiX7/z6XRGIIEREUUltnxovdERBbYpbq7qvt5buByNnVV+dV7+u7x8bGF3VWP1e+q1wMAAJjIdiV/v8sWAAAwnfvF//675/99dJQAAEAWrqEeqoNjBAAAXLg6Sb/1oWMEAADypHD4ZfHh+b/Bk0IAAGA2H21X0G8BAADM6OtNvwUAAJCGK/0WAACQhutc/dZBvwUAAEzoo+pu028BAAAM97Q6bPotAACAPCns//stzwkBAIBZPdsW/tDH5vwAAIAJfdxxKFrywqXfAgAAZvZ1zwei+4X7Lc8JAQCAZh6KNr+/BQAAMNyzFS9cm2eFAADAxP6y91urLlwAAADN3m/Veg2XfgsAAGiVoWjTbwEAADS831rtwuV3twAAgJl90rf6rVrrSeE+y3lOCAAANGm/deiYQlVrrUZ7vwUAANAKH/rbFuu3fuP8AACAFui3ap0nhVvHhctzQgAAYEaf9p1+a7WFCwAAoBV+f2u1C5d+CwAAaLWhaFuo3/rA+QEAAC3Sb9UaDZd+CwAAmNlnfU+/tdLCBQAA0Er91ioXLv0WAADQikPR/SL91vueFAIAAC3Ub9X8C9fm3AAAgIn9tRf0WytcaPRbAABAK/ZbNf+Twr3f8pwQAABotaFoW6Df+rXzAwAAWqzfmv3Cpd8CAABm9nk/0G+tsHABAAC0Yr9Vczdc+i0AAKCVP/S3Td5vvef8AACAFuy3Zr5w6bcAAICZ/a0f6bdq3ieF+yznOSEAANCk/dahYwrVakvS3m8BAAC06of+ton7rV85PwAAoEX7rZrzSeHWceHynBAAAJjRP/oJ/dbMCxcAAECr/v7WzBcu/RYAANDq/daMF66933rX+QEAAC3cb9V8DZd+CwAAmNkX/cR+a9aFCwAAoNX7rRkvXPotAACga+i3aq4nhXu/9QtPCgEAgBbvt2quhWtzbgAAwMT+2Uv0W7NdcvRbAABA19Jv1VxPCvd+y3NCAACg1futJlq49n7rHecHAAB0Bf3WTBcu/RYAADCzL3vJfmu2hQsAAKBr6bdqnoZLvwUAAHRN/VaTLFx7v/W28wMAALqSfmuWC5d+CwAAmNm/eoV+q+Z4UrjPcp4TAgAATdpvHTqmUK22Lu39FgAAQNfSb81w4dr7rSfODwAA6Ir6rbr8k8Kt48LlOSEAADCjr3rFfmuWhQsAAKBr+v2tWS5c+i0AAKBr7Lfqsk8K937rLU8KAQCArqzfqssuXH5/CwAAaPLnhHerXrj0WwAAwNX2W5e+cOm3AACArrXfqss1XHu/9aZ+CwAA6Ar7rbrcwqXfAgAAZva0n9lvXfLio98CAAC65n6rLvekcO+3PCcEAAC6xn6rCy1ce7/1hvMDAAC60n7rUhcu/RYAADCzbxrQb9VlnhTus5znhAAAQJP2W4eOKVSrrU1+fwsAAOja+61LXLj2fut15wcAAHTF/dYlLlz6LQAAYGYPDeq36vwNl34LAADoFvqtOv/ipN8CAAC6hX7r3Beuvd96zfkBAABdeb9V531SuHVcuDwnBAAAZvTYwH7rEgsXAABAE/dbQ+9Im34LAACgkwxF92futw6eFAIAAN1Av1XnW7j8/hYAANAC69aSFy79FgAA0C31W+e8cOm3AACAbqnfqvM0XHu/tem3AACAbqTf6kwLl34LAADo1vqtc12G9FsAAMDMnp7qbnR/xn7Lc0IAAKBb6bc6w8K191tWLgAAoFvqt85x4dJvAQAA3WK/Ved5UlieEwIAAHPaE6iHFlygnvn9LQAA4FZtZ+i3AAAAZva44oVLvwUAAHSr/VadtuF61G8BAADN/WXCbdWF69HKBQAApOFKvwUAANBan4V36QIAALrFfqs8+QMAAPJlwlU/Cw8AAJAnhZ4SAgAAWbnypBAAAAAAAIBu+ascabcAAIBu6ynh3YpPCv3+FgAAQKf5aMbdt26LAAAA+Sw8AADAbXjWGQei+xPcEg/OEAAA6La+ZdGpFy79FgAAkOeEp7lweZ4IAAC0wLr1rAWfFN7ls/AAAMC8vumYQD204ML1oN8CAADSbzV64dr7Lc8KAQCAJv9KYastXC5aAABA+q1OtnCl3wIAACb1dWfut2rcMqXfAgAA0m81fOHa+6175wcAAKTfauTCpd8CAACa/IeO7y5x4brXbwEAAFfuqy7Qb9WYdUq/BQAApN8af+Ha+63XnB8AAJB+q5FPCreOC5fnhAAAwIweLtVvjVq4AAAAmvj3ty72ob/7Qf2WixcAAJB+q2EL195vveH8AACA9FuNXLj0WwAAwMyeXrLfGrFwAQAApN9q+MKl3wIAANJvNXzh2vutt5wfAACQfquRC5d+CwAAmNlXl+63fu7CBQAAkH6r4QuXfgsAAEi/1fCFa++3njg/AAAg/dbQC9fm3AAAgIn9uwn6rXq1J4V36bgAAICm7rcOHVOoVlu49n4LAAAg/VbDFq6933rH+QEAAOm3Grlw6bcAAICZfdkk/Va92sKVfgsAAEi/1ejFSr8FAACk32r4wrX3W790fgAAQPqtRi5c+i0AAGBmXzRRv1Uvv3Cl3wIAANJvNXq10m8BAADpt8ZfuPZ+613nBwAApN9q5JPCrePC5TkhAAAwo7/P1m+97MIFAADQxP3WdB/6u3/JfsvFCwAASL/VsIVr77fec34AAED6rUYuXPotAABgZp/P2G+9zMIFAACQfqvhC5d+CwAASL/V8IVr77fed34AAED6rUYuXPotAABgZp/N2m/91IULAAAg/VbDFy79FgAAkH6r4QvX3m994PwAAID0W0MvXJtzAwAAJvZpE/db9cNPCu/ScQEAAE3dbx06plCttnDt/RYAAED6rYYtXHu/9aHzAwAA0m81cuHSbwEAADP7pMn7rfrhhSv9FgAAkH6r0QuXfgsAAEi/1fCF69v9loULAABIv9WwhWvTcQEAABP7uAX6rXrxwpV1CwAASL/V6IVLvwUAAKTfGn/h8vtbAABA+q1O8qRw67hw3Ts/AABgQh+1SL/1ooULAACgifutZT7wd/+CfsvFCwAASL/VsIVLvwUAAKTf6iQL195vve78AACACf25hfqt71u4AAAA0m81fOHSbwEAAOm3Gr5w6bcAAID0W51k4dr7rTedHwAAMKE/tVi/9d2FCwAAIP1Wwxeuh+d/vIsXAACQfqthC9feb/3W+QEAAOm3hl64Ds//X78FAADM6I8t2G/V8UnhPst5TggAADRpv3XomEK12sL1sGJ8BgAApN9q/oXrWcd+y8IFAACk32r4Z+Hfdn4AAMCE/tCi/Vb997Pw1i0AACD9Vif7SiEAAED6rYYuXPotAABgRo8t3G/VceF64hwBAIAJ/b6F+63639/hAgAASL/V8K8UAgAApN8a6z+/Ql/6KKM+vwAAAABJRU5ErkJggg==', shadow: 'iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAYAAACLz2ctAAAMfklEQVR42u2d27LjIA5FJY7//48bzcukysNw2RLCiUGqciXHSacdvLx1QThMa4xpra3+/LeavO3z+cc+K8B6D6jydmg4QP0psOQbID4JAYf7fpUblSeOe7V68UugPF0R5UvQfkXFOID8aeDkSRC9AWTFfp44pgDQfuJFsV8WK6ar4iCQeQAaAPqpFwqYOMPuqjYW8DgA/EkAZQGIsipJmAXPG8oTAJ2JwTRweYMoT8d0CHgzcIYa2k48ApkY/70pZmQH+FCQWLlvVQKzM3RihFAUIFrUsbmfHeFDwWMDqKGKc2qnAUsMIJohvMh/RoGVjxY4T4RQOt+pfO3+t9zGQ26P1v9fGmPtMhMyo3ytfWwE06KKpyqgRu0sjxZXDR3vNQktK9RvtC8AfB7AkSK2VFca6qdWQlaeTHaEzUMlT3DFlrjPqm4yUD6ZjBX/71ivyfhPo2oMvq5RxNl64Q4wapKK2vOagslADaUSU/JsMwJa29PA19ungVOTqOychJCipIKqXWsf8l5L9gwroDbWG8E2es0bwt0B9IKvpng9JWxlxmyJDS8HxaydeI9Nm6jsqoSa4vLI3YpiQ46nBp/KFV8T6kcGZWMiSkYIeyBqkqodQOwBOEoqRlueODa1Cl7GCX5u/K0BLk0oYrjgtgu2Kt4HvKQAUoqx1qggIy64l2iQQe0S+NosgLzpmhBxBDB33n+HLgGqWAMRyo6viXanXiLSgzEBMH720e2ROwDu7Io1HSy1OC7fHqUoQOcKgLkCHQMJCKGqh86EcAc6JBtO4CMCI4MAnhYDjgCsKVFWllRqQI6y395siToL1rpdxAWnBnRJAWHr2N4+TScG94vGfLlQPqqoZbq9jyp/j8ZQOiCSZzeMBsjUgG+0z1IrPMUFa8ssd/j4pmh3laPK89GFPrWO+VJ2uLRAKP9Nz71+/v4D4UsGV3yKAmqSDa5AeH/+rwCPC/VLxWfJYDwFqRV+SwHL/QmMFT1d8Q4KiADIAwW8q97n35Qg9jyOmwJ+IwZMHQgt8SBtUB+UidLLKAmpwUcVEHNxzkQxG+UWA3pmwZbNUwV3dMGWuI8NMx01KJdlwU/VAcvtT+GStSq4iwvWql8eqF4vdks3uFrb8jrgqpmQ1Sp4ggvWxH7cgCl3Gh1qLrg35lMzIU/MBadG7U8DIgrhSTHgSP1k4HalUlxOxWt5oIJL5oK13TDaxATZ/gZF6xGAO8aACIC5yHyRUkmpqtpzOtUN82Q/oAa+Wr2wB2C44HrZxVJbFOAip44bFo8yjLUjelQHHAH5B8aDdPubNmrT0rRdUaF0rcQjAwkOV+I+bSLi3hHtsSYkgVNzSVkf5EanDE2soPtlAFvulxrxnqac0wKuTEB6FRCxdEg/sSqup4S9pOQPcMEJaN/fMQYcLZnkwgVzR/VS5bkQNvc+vSruIp91wdrW/AQ2IowaF9C56Z0VUCpJR63BNBVqlwAF1DQGi8L1Ts0Fj+IrzUo41A0HgFgG3IsVa5+VwTrfKBEx3xnhUtzqgsFSDBnUEFE/DYCnJCEjAHNR12upoLb5t3XBj+aB2ePeMJq7Y7GxeSEBCQs1QNxZAbkBYNkwWoLHBuhGF7bL3bEuI1zoEk2aWJ7ZmzlpfQaRbunm2wCs3UJDCoWjSk/fqMCcOjMeBDR9II0H6kK0BkIm/bphmlgtlwZlmN0BbHWf5EEZpcx4M3h+kOlYstw/8HJ0v8hcMU30EWoWK73ZBaPdJGUWTJX6KNpUgICH3ItHvBtSR+trETVEQLSUbyxrRXZRwNZ5SkADAXrXCQLn2HkA33QhGrmTvhXEFdvbASSH0tjM2GnBGx2Xy6o49D/TtPPTYH8A6AvgzDmw/ryHeKwJsSxQIiNgFAq4XAHJCCgqRO6LkiwHMJqLRUC1vO90AMVhPD3Ou6wC0Lp2BIFR+z4rgG9SM0tzCA9AsIw5egyyWgFn5JjBL6UJluMX0/3GzjrGvGImZCWI2iuRwgWbXfCKsXeNB9OCBIQXX8HxU63fGz/3c3A9NBBPDnQo4HvOo6sCrpb8sA3PUTrtC4f91thfL41hAtq5Xyr4Gbs2vJpPiwHlzQefQkDCAsCwADAsLAAMCwDDwgLAsAAwLCwADAsAw8ICwLAAMCwsAAwLAMPCAsCwADAsLAAMCwDDwgLAsAAwLCwADAsAw8ICwLAAMCwsAAwLAMPCAsCwADAsLAAMCwDDwgLAsAAwLCwADAsAwwLAsLAAMCwADAsLAMMCwLCwADDsDLvidzJ+/vvI7bF8LqGA/oOv3U63V49Z+rGBCzts7FPAFvbNc3Q99GVWxUmyKQiaGHD1OC8FMi062NXxTNh3xs/9HFyOX/pJyQ8FnB+/WShdQLweBA/9wsgVzFG2MY+dt7udAvGa+KLsINnoALXeJ8bfF95VAWXRmC+7sC/jFcYTV0Xvi6GKFy4YA8nyvhmVU6vhtcgFIF+wp2rolR0A2orQozEdncfHyzACuC/kgFtfDgU0AJyf/bCcA627hUG9HOK93pdBQJwdzADQb0PPHwqZzALYg28GPDK63kz/W78U4Lh5oyRkdAHn/24WV0yLQJSnsmALeL2B5AZ4tc/i2/YGyLy7YRAQLWD2zufyLLilfuX+3sH1BokawNXgSw1AqXIsNIBxhzIMgXD1IMyK84OIzMgjqQDUwNeDjRQq13K3XPx9V0Iq1I8PdcGfsckV9UPcclYo4kgNVRDOzoTwYJpMu32gzBXwUgHh/X01FyybAUjgRZ0b4GWlK9YU/t1mQlonrdwvxfPWgaLQpQp8uQCtPC5ubCVopyYhebDPEhcSWJGAyzfXpPL1akkaN5w70PBgfwCIAVjbNO5XgLhPZhQQiftqz2Uiy+XG81x5rabAqXit9pxeDiASY/dcbe8xO5ZvNECKVxlGlMXSO1DSiPW40q/4STpSA7CTFZA6ScdI/USRsFDHJS9rRmgpXutRGiUCBhRwBMj9OFIj22256l2TEKpkwaj7RRQwGyEUj0J0y/W2FBB1ua1Sy6jxNBWPXBSh6TAAaVBS+Tz+u/39b6CG2hmVngLKTB3QoojIPG8GISn3t6DrJSA7x4AE1vRyAWJWqCLSyqVWPEshuqV+M7U+FMBUSTpEkQHvqoCkKCxn5ebZHCJIIVrAE1MrvzA4GFQpEmcAClHCFy64nw2jSYlWDS1dSqJJQqQxu4BkvanhgksoWp3QiOvtgffmxoSRm5sBUEAVzGRr4xJLEqJRQ2pkwciMB7JEtJV49ODTxJVvjAG13UUzWbFldkT93TTdMNLoPmlBWM5yaNv6UfhGbnfnGBCtQGjqgwiQo+xXZrthRvPABMQl1HHBufN/pYYLtqofb9Qh7aWCooAtk09X9dKF6aPZkLKjhSsgIrW+meRjNxesjQUFbFSwTM2RRzfMqMYnwAwFV5KP8vkHxH+F2qXKYw9AMrrgnRTQIx4UoIXr/hwtB0G1wushF1Hr6UtFVmyN+7Tg7aSA2uUOvXasmeaEpcsyRzFgb5ByUUwuM+FaEykCX8v17qR8Whes6URC3PPXY0BrFkxFApIHwJTP74VnqnTAjGK/U1wwgc2iudIxI4o2rkez4Nk6YG/wWkByEfNxowBNE6WXHVywtiRDynUg2VB8XloHRGdCepaLAnNuqJ623LLDlNvqtSJkmKPXLlhymQnxmgvuQXgHJzX2a6A7wfVaXfEsjNkh3pueC9Z0w2gNAW/UZq/pdubNlE87GbDylh7k0Q2zoh9w9O8t8NFmXS+ru2Rm7itD3+4H1HREM3iTGm4s91wB3wkAekKoWdFI5NgRrS3cIlD0niOvk3Ka7QT4tBBqACQDcB5rQsRrVVwrSxZACWVwOw1E/d5edvEqy5ACDAuUS1bFoSeSweeoMpJR8SzHu7sCkjI206gaAu7j64JHsWGr2xlR0gDwWQAtKknkeGcEntjfgsHiRq3x3s6u18MVoxDOAGpSvtV3x2JjTNBrAys/kwctYifcvheFkBS30TAnFOT8mxmoOqKzEazcZ8lyd3W9VlesrR+S4X4vU/cHZEcXzUoo2fjvT4VupWsmp5kNtUJaAUSVaQaymfoeHwjbjBJ6qJzpRuXscDJnQbTAdrrqeaihBTTrb4Y07c9RUSwghv0WgJ7gQe/5I98f+uMJOAPSZ1y0LADUnBX/LfqlSV7wWtjaGHH2NaIHf7rUKxk4Pal4A5Cen+N6YvlL0H7rovs1aL4Npctx8wtUNBTxGXjlGxeM54lk2l+dAlRnpV51wk93o6e7b9j+A+C4KfkKoi5NAAAAAElFTkSuQmCC' };
function bwsbDraw_(slide, k) {
  var back = [];
  var lightBlob = function (name) { return Utilities.newBlob(Utilities.base64Decode(BWSB_LIGHT[name]), 'image/png', 'bwsb_' + name + '.png'); };
  var api = {
    shape: function (type, x, y, w, h, fill, stroke, transp, weight) {
      var s = slide.insertShape(type, x * k, y * k, w * k, h * k);
      s.getFill().setSolidFill(fill, 1 - (transp || 0));
      if (stroke) { s.getBorder().getLineFill().setSolidFill(stroke); s.getBorder().setWeight((weight || 1) * k); }
      else s.getBorder().setTransparent();
      return s;
    },
    rect: function (x, y, w, h, fill, stroke, transp) { return api.shape(SlidesApp.ShapeType.RECTANGLE, x, y, w, h, fill, stroke, transp); },
    // a lighting picture stretched exactly over a box
    light: function (name, x, y, w, h) {
      try { var im = slide.insertImage(lightBlob(name)); im.setLeft(x * k).setTop(y * k).setWidth(w * k).setHeight(h * k); try { im.setDescription('bwsb:light'); } catch (e) { } return im; } catch (e) { return null; }
    },
    // a card: soft shadow underneath, the square card, then its light
    card: function (x, y, w, h, fill, stroke, transp, weight) {
      api.light('shadow', x - w * .23, y - h * .2, w * 1.46, h * 1.46);
      var s = api.shape(SlidesApp.ShapeType.RECTANGLE, x, y, w, h, fill, stroke, transp, weight);
      api.light('rect', x, y, w, h); return s;
    },
    image: function (blob, x, y, w, h) { var im = slide.insertImage(blob); var r = Math.min(w * k / im.getWidth(), h * k / im.getHeight());
      im.setWidth(im.getWidth() * r).setHeight(im.getHeight() * r); im.setLeft(x * k + (w * k - im.getWidth()) / 2).setTop(y * k + (h * k - im.getHeight()) / 2); return im; },
    text: function (x, y, w, h, str, o) {
      o = o || {}; var tb = slide.insertTextBox(String(str), x * k, y * k, w * k, h * k);
      var tr = tb.getText(), st = tr.getTextStyle();
      st.setFontFamily(o.font || 'Open Sans').setFontSize((o.size || 18) * k).setForegroundColor(o.color || '#FFFFFF').setBold(!!o.bold);
      tr.getParagraphStyle().setParagraphAlignment(SlidesApp.ParagraphAlignment[o.align || 'START']);
      tb.setContentAlignment(SlidesApp.ContentAlignment[o.valign || 'TOP']);
      try { tb.setAutofit && tb.getAutofit().disableAutofit(); } catch (e) { }
      if (o.spacing) { /* Slides has no letter-spacing API; Oswald caps read fine without it */ }
      return tb;
    },
    rich: function (x, y, w, h, parts, o) {
      o = o || {}; var tb = api.text(x, y, w, h, parts.map(function (p) { return p[0]; }).join(''), o), tr = tb.getText(), at = 0;
      parts.forEach(function (p) { var r = tr.getRange(at, at + p[0].length); r.getTextStyle().setForegroundColor(p[1]).setBold(!!p[2]); at += p[0].length; });
      return tb;
    },
    backToBack: function () { }
  };
  return api;
}

// ---------------------------------------------------------------- times
function bwsbTimes_(cfg) {
  var km = bwsbMin_(cfg.kickoff);
  return [['PREGAME', km - 150], ['KICKOFF', km], ['HALFTIME', km + 105], ['FINAL WHISTLE', km + 225]].map(function (a, i) {
    var m = a[1], approx = i >= 2 ? '≈' : '';
    return { label: a[0], minutes: m, hour: Math.round(m / 60) % 24,
      when: approx + bwsbClock_(m) + ' ' + bwsbTzAbbr_(cfg) + ' · ' + bwsbClock_(m + bwsbEtShift_(cfg)) + ' ET' };
  });
}
function bwsbMin_(hhmm) { if (typeof hhmm === 'number') return hhmm; if (!hhmm) return 0; var p = String(hhmm).split(':'); return Number(p[0]) * 60 + Number(p[1] || 0); }
function bwsbClock_(m) {
  if (m == null) return '';
  m = ((Math.round(m) % 1440) + 1440) % 1440; var h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? 'PM' : 'AM', h12 = h % 12 || 12;
  return h12 + (mm ? ':' + (mm < 10 ? '0' : '') + mm : '') + ' ' + ap;
}
function bwsbEtShift_(cfg) {
  var d = Utilities.parseDate(cfg.date + ' 12:00', cfg.tz, 'yyyy-MM-dd HH:mm');
  var et = Number(Utilities.formatDate(d, 'America/New_York', 'H')) * 60 + Number(Utilities.formatDate(d, 'America/New_York', 'm'));
  var lo = Number(Utilities.formatDate(d, cfg.tz, 'H')) * 60 + Number(Utilities.formatDate(d, cfg.tz, 'm'));
  return et - lo;
}
function bwsbTzAbbr_(cfg) {
  var d = Utilities.parseDate(cfg.date + ' 12:00', cfg.tz, 'yyyy-MM-dd HH:mm'), z = Utilities.formatDate(d, cfg.tz, 'z');
  var map = { PST: 'PT', PDT: 'PT', MST: 'MT', MDT: 'MT', CST: 'CT', CDT: 'CT', EST: 'ET', EDT: 'ET' };
  return map[z] || z;
}
function bwsbLongDate_(iso) { var d = Utilities.parseDate(iso, 'UTC', 'yyyy-MM-dd'); return Utilities.formatDate(d, 'UTC', 'EEEE, MMM. d, yyyy').replace('May.', 'May'); }
function bwsbShortDate_(iso) { var d = Utilities.parseDate(iso, 'UTC', 'yyyy-MM-dd'); return Utilities.formatDate(d, 'UTC', 'MMM. d').replace('May.', 'May'); }

// sunset in stadium-local minutes after midnight (NOAA solar position approximation)
function bwsbSunset_(lat, lon, iso, tz, rise) {
  var p = iso.split('-').map(Number), d0 = Date.UTC(p[0], p[1] - 1, p[2]);
  var n = (d0 - Date.UTC(p[0], 0, 1)) / 864e5 + 1, g = 2 * Math.PI / 365 * (n - 1 + 0.5);
  var eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  var dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  var la = lat * Math.PI / 180, ha = Math.acos(Math.cos(90.833 * Math.PI / 180) / (Math.cos(la) * Math.cos(dec)) - Math.tan(la) * Math.tan(dec));
  var utcMin = 720 - 4 * (lon + (rise ? 1 : -1) * ha * 180 / Math.PI) - eq;
  var noon = new Date(d0 + 12 * 36e5), off = bwsbTzOffsetMin_(noon, tz);
  return Math.round(utcMin + off);
}
function bwsbTzOffsetMin_(date, tz) {
  var s = Utilities.formatDate(date, tz, 'Z'); var sign = s[0] === '-' ? -1 : 1;
  return sign * (Number(s.substr(1, 2)) * 60 + Number(s.substr(3, 2)));
}

// ---------------------------------------------------------------- typical weather (NOAA ACIS, 1991-2020)
// normal high/low for the date, plus how often it rained (>= 0.01") within a week either side of it
function bwsbClimo_(sid, iso) {
  if (!sid) return null;
  var key = 'bwsb_cl_' + sid + '_' + iso.slice(5), c = CacheService.getScriptCache(), hit = c.get(key);
  if (hit) return JSON.parse(hit);
  try {
    var R = bwmAcis_([{ sid: sid, sdate: '2021-' + iso.slice(5).replace('02-29', '02-28'), edate: '2021-' + iso.slice(5).replace('02-29', '02-28'), elems: [{ name: 'maxt', normal: '1' }, { name: 'mint', normal: '1' }] },
      { sid: sid, sdate: '1991-01-01', edate: '2020-12-31', elems: [{ name: 'pcpn' }] }]);
    var n = R[0].data && R[0].data[0]; if (!n) return null;
    var hi = bwmNum_(n[1]), lo = bwmNum_(n[2]); if (hi === null || lo === null) return null;
    var md = function (s) { var p = s.split('-'); return Date.UTC(2001, +p[1] - 1, Math.min(+p[2], 28 + (+p[1] === 2 ? 0 : 3))); };
    var target = md(iso), days = 0, wet = 0;
    (R[1].data || []).forEach(function (r) {
      var dd = Math.abs(md(r[0]) - target) / 864e5; dd = Math.min(dd, 365 - dd); if (dd > 7) return;
      var v = r[1]; if (v === 'M' || v == null) return; days++; if (v !== 'T' && parseFloat(v) >= 0.01) wet++;
    });
    var out = { hi: Math.round(hi), lo: Math.round(lo), wet: days ? Math.round(100 * wet / days) : null };
    c.put(key, JSON.stringify(out), 21600); return out;
  } catch (e) { return null; }
}
// typical temperature at a time of day: warms from the low at sunrise to the high around 3 PM, then cools off
function bwsbClimoAt_(cl, minutes, sunrise) {
  var h = minutes / 60, sr = (sunrise || 400) / 60, f;
  if (h <= 15) f = h <= sr ? 0 : Math.sin(Math.PI / 2 * (h - sr) / (15 - sr));
  else f = Math.exp(-(h - 15) / 5);
  return Math.round(cl.lo + (cl.hi - cl.lo) * f);
}

// ---------------------------------------------------------------- weather (NWS)
function bwsbGet_(url) {
  for (var i = 0; i < 3; i++) {
    try {
      var r = UrlFetchApp.fetch(url, { muteHttpExceptions: true, headers: { 'User-Agent': 'BranfordWeather-SuperBowl (Google Apps Script)', Accept: 'application/geo+json' } });
      if (r.getResponseCode() === 200) return JSON.parse(r.getContentText());
    } catch (e) { }
    Utilities.sleep(800 * (i + 1));
  }
  return null;
}
function bwsbPoint_(lat, lon) {
  var key = 'bwsb_pt_' + lat.toFixed(3) + ',' + lon.toFixed(3), c = CacheService.getScriptCache(), hit = c.get(key);
  if (hit) return JSON.parse(hit);
  var j = bwsbGet_('https://api.weather.gov/points/' + lat.toFixed(4) + ',' + lon.toFixed(4));
  if (!j || !j.properties) return null;
  var p = { hourly: j.properties.forecastHourly, daily: j.properties.forecast };
  c.put(key, JSON.stringify(p), 21600); return p;
}
// hourly periods at the given local hours on the game date (null where not available yet)
function bwsbNws_(lat, lon, iso, hours) {
  var out = hours.map(function () { return null; });
  var pt = bwsbPoint_(lat, lon); if (!pt) return out;
  var j = bwsbGet_(pt.hourly); if (!j || !j.properties) return out;
  (j.properties.periods || []).forEach(function (p) {
    if (p.startTime.slice(0, 10) !== iso) return;
    var h = Number(p.startTime.slice(11, 13));
    hours.forEach(function (want, i) {
      if (h === want) out[i] = { raw: p, temp: p.temperature, cond: p.shortForecast, pop: (p.probabilityOfPrecipitation && p.probabilityOfPrecipitation.value) || 0,
        wind: ((p.windDirection || '') + ' ' + String(p.windSpeed || '').replace(/ mph/, '').replace(/ to /, '-')).trim() };
    });
  });
  // beyond the hourly range but inside the 7-day: fall back to the daytime/night periods
  if (out.every(function (x) { return !x; })) {
    var dj = bwsbGet_(pt.daily);
    if (dj && dj.properties) {
      var day = null, night = null;
      (dj.properties.periods || []).forEach(function (p) { if (p.startTime.slice(0, 10) === iso) { if (p.isDaytime) day = p; else night = p; } });
      if (day) hours.forEach(function (h, i) {
        var p = (i >= 2 && night) ? night : day;
        out[i] = { raw: { shortForecast: p.shortForecast, probabilityOfPrecipitation: p.probabilityOfPrecipitation }, temp: i === 0 || i === 1 ? day.temperature : (night ? Math.round(i === 2 ? (day.temperature + night.temperature) / 2 : night.temperature + 3) : day.temperature),
          cond: p.shortForecast, pop: (p.probabilityOfPrecipitation && p.probabilityOfPrecipitation.value) || 0,
          wind: ((p.windDirection || '') + ' ' + String(p.windSpeed || '').replace(/ mph/, '').replace(/ to /, '-')).trim() };
      });
    }
  }
  return out;
}
// daytime high + short forecast on the date, or null
function bwsbDaily_(lat, lon, iso) {
  var pt = bwsbPoint_(lat, lon); if (!pt) return null;
  var j = bwsbGet_(pt.daily); if (!j || !j.properties) return null;
  var hit = null;
  (j.properties.periods || []).forEach(function (p) { if (!hit && p.isDaytime && p.startTime.slice(0, 10) === iso) hit = { temp: p.temperature, cond: p.shortForecast }; });
  return hit;
}

// weather icon copied from the deck's own icon library (the bw:src:<name> icons the 7-Day, Christmas and other
// graphics use). If a library icon isn't tagged, any picture in the deck titled with the icon's name is used.
// An emoji is drawn only if the deck has no such icon at all (and the sidebar says so).
var BWSB_ICONS_ = null, BWSB_ICONLOG_ = { deck: 0, emoji: [] }, BWSB_ISO_ = null;   // (BWSB_ISO_: game day, for the moon phase)
function bwsbIconSrc_(lib, name) {
  if (!name) return null;
  if (lib['bw:src:' + name]) return lib['bw:src:' + name];
  if (!BWSB_ICONS_) {
    BWSB_ICONS_ = {};
    SlidesApp.getActivePresentation().getSlides().forEach(function (sl) {
      if (BWSB_SLIDE_ && sl.getObjectId() === BWSB_SLIDE_.getObjectId()) return;
      sl.getImages().forEach(function (im) {
        var t = '', d = ''; try { t = im.getTitle() || ''; d = im.getDescription() || ''; } catch (e) { }
        var key = d.indexOf('bw:src:') === 0 ? d.slice(7) : t;
        if (key && !BWSB_ICONS_[key]) BWSB_ICONS_[key] = im;
      });
    });
  }
  return BWSB_ICONS_[name] || null;
}
function bwsbIcon_(slide, D, k, lib, x, y, w, h, name, emoji, night) {
  // try the exact icon, then its day/night twin, then the plain version
  var tries = [name, bw7DN_(name, true), bw7DN_(name, false), String(name || '').replace(/_(Day|Night)$/, '')];
  for (var i = 0; i < tries.length; i++) {
    var blob = bwPackBlob_(tries[i], BWSB_ISO_, night), src = blob ? null : ((night && bwsbIconSrc_(lib, 'Night_' + tries[i])) || bwsbIconSrc_(lib, tries[i])); if (!blob && !src) continue;
    var img = null, im = null;
    if (blob) { try { im = slide.insertImage(blob); } catch (e) { im = null; } }
    else {
      try { img = typeof src.asImage === 'function' ? src.asImage() : src; } catch (e) { continue; }
      try { im = slide.insertImage(img); } catch (e) { try { im = slide.insertImage(img.getBlob()); } catch (e2) { im = null; } }
    }
    if (!im) continue;
    var r = Math.min(w * k / im.getWidth(), h * k / im.getHeight());
    im.setWidth(im.getWidth() * r).setHeight(im.getHeight() * r);
    im.setLeft(x * k + (w * k - im.getWidth()) / 2).setTop(y * k + (h * k - im.getHeight()) / 2);
    // a copied picture keeps the library's alt text (bw:src:...); retag it so the other graphics never mistake it for the library
    try { im.setDescription('bwsb:icon'); } catch (e) { }
    try { im.setTitle(tries[i]); } catch (e) { }
    BWSB_ICONLOG_.deck++;
    return im;
  }
  BWSB_ICONLOG_.emoji.push(name);
  return D.text(x - 40, y, w + 80, h, emoji, { size: 64, align: 'CENTER', valign: 'MIDDLE' });
}
function bwsbShort_(c) {
  c = String(c || '');
  var s = c.split(/ then |, /i)[0].replace(/^(Slight Chance|Chance|Likely|Isolated|Scattered) /i, '').replace(/ Likely$/i, '');
  return s.length > 22 ? s.slice(0, 21) + '…' : s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}
function bwsbEmoji_(c, night) {
  c = String(c || '').toLowerCase();
  if (/thunder|t-storm/.test(c)) return '⛈️';
  if (/snow|flurr|sleet|ice|freezing/.test(c)) return '🌨️';
  if (/shower/.test(c)) return night ? '🌧️' : '🌦️';
  if (/rain|drizzle/.test(c)) return '🌧️';
  if (/fog|haze|smoke/.test(c)) return '🌫️';
  if (/wind|breezy/.test(c) && !/sunny|clear/.test(c)) return '💨';
  if (/mostly cloudy|overcast|^cloudy/.test(c)) return '☁️';
  if (/partly|mostly sunny|mostly clear/.test(c)) return night ? '☁️' : '🌤️';
  return night ? '🌙' : '☀️';
}
function bwsbLum_(hex) {
  var n = parseInt(String(hex).replace('#', ''), 16); return (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255;
}