var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Phundundu_Sub_Blocks_1 = new ol.format.GeoJSON();
var features_Phundundu_Sub_Blocks_1 = format_Phundundu_Sub_Blocks_1.readFeatures(json_Phundundu_Sub_Blocks_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Phundundu_Sub_Blocks_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Phundundu_Sub_Blocks_1.addFeatures(features_Phundundu_Sub_Blocks_1);
var lyr_Phundundu_Sub_Blocks_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Phundundu_Sub_Blocks_1, 
                style: style_Phundundu_Sub_Blocks_1,
                popuplayertitle: 'Phundundu_Sub_Blocks',
                interactive: false,
                title: '<img src="styles/legend/Phundundu_Sub_Blocks_1.png" /> Phundundu_Sub_Blocks'
            });
var format_ThreatsDetected_2 = new ol.format.GeoJSON();
var features_ThreatsDetected_2 = format_ThreatsDetected_2.readFeatures(json_ThreatsDetected_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ThreatsDetected_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ThreatsDetected_2.addFeatures(features_ThreatsDetected_2);
var lyr_ThreatsDetected_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ThreatsDetected_2, 
                style: style_ThreatsDetected_2,
                popuplayertitle: 'Threats Detected',
                interactive: true,
                title: '<img src="styles/legend/ThreatsDetected_2.png" /> Threats Detected'
            });
var format_WaterPoints_3 = new ol.format.GeoJSON();
var features_WaterPoints_3 = format_WaterPoints_3.readFeatures(json_WaterPoints_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WaterPoints_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WaterPoints_3.addFeatures(features_WaterPoints_3);
var lyr_WaterPoints_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WaterPoints_3, 
                style: style_WaterPoints_3,
                popuplayertitle: 'Water Points',
                interactive: false,
                title: '<img src="styles/legend/WaterPoints_3.png" /> Water Points'
            });
var format_KeyLocations_4 = new ol.format.GeoJSON();
var features_KeyLocations_4 = format_KeyLocations_4.readFeatures(json_KeyLocations_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KeyLocations_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KeyLocations_4.addFeatures(features_KeyLocations_4);
var lyr_KeyLocations_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KeyLocations_4, 
                style: style_KeyLocations_4,
                popuplayertitle: 'Key Locations',
                interactive: false,
                title: '<img src="styles/legend/KeyLocations_4.png" /> Key Locations'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Phundundu_Sub_Blocks_1.setVisible(true);lyr_ThreatsDetected_2.setVisible(true);lyr_WaterPoints_3.setVisible(true);lyr_KeyLocations_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Phundundu_Sub_Blocks_1,lyr_ThreatsDetected_2,lyr_WaterPoints_3,lyr_KeyLocations_4];
lyr_Phundundu_Sub_Blocks_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'Area': 'Area', 'Reserve': 'Reserve', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Block_Name': 'Block_Name', });
lyr_ThreatsDetected_2.set('fieldAliases', {'DATE': 'DATE', 'TYPE OF PATROL': 'TYPE OF PATROL', 'TIME IN': 'TIME IN', 'TIME OUT': 'TIME OUT', 'PATROL DURATION': 'PATROL DURATION', 'DISTANCE_Total KM': 'DISTANCE_Total KM', 'GPS_Lat': 'GPS_Lat', 'GPS_Lon': 'GPS_Lon', 'TYPE OF THREAT': 'TYPE OF THREAT', 'THREAT QUANTITY': 'THREAT QUANTITY', 'Area of threat': 'Area of threat', });
lyr_WaterPoints_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', });
lyr_KeyLocations_4.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Phundundu_Sub_Blocks_1.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'Area': 'TextEdit', 'Reserve': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Block_Name': 'TextEdit', });
lyr_ThreatsDetected_2.set('fieldImages', {'DATE': 'TextEdit', 'TYPE OF PATROL': 'TextEdit', 'TIME IN': 'TextEdit', 'TIME OUT': 'TextEdit', 'PATROL DURATION': 'TextEdit', 'DISTANCE_Total KM': 'TextEdit', 'GPS_Lat': 'TextEdit', 'GPS_Lon': 'TextEdit', 'TYPE OF THREAT': 'TextEdit', 'THREAT QUANTITY': 'Range', 'Area of threat': 'TextEdit', });
lyr_WaterPoints_3.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', });
lyr_KeyLocations_4.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_Phundundu_Sub_Blocks_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'Area': 'no label', 'Reserve': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Block_Name': 'no label', });
lyr_ThreatsDetected_2.set('fieldLabels', {'DATE': 'inline label - always visible', 'TYPE OF PATROL': 'inline label - always visible', 'TIME IN': 'no label', 'TIME OUT': 'no label', 'PATROL DURATION': 'inline label - always visible', 'DISTANCE_Total KM': 'inline label - always visible', 'GPS_Lat': 'no label', 'GPS_Lon': 'no label', 'TYPE OF THREAT': 'inline label - always visible', 'THREAT QUANTITY': 'no label', 'Area of threat': 'no label', });
lyr_WaterPoints_3.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', });
lyr_KeyLocations_4.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_KeyLocations_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});