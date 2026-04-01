var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_buildings_1 = new ol.format.GeoJSON();
var features_buildings_1 = format_buildings_1.readFeatures(json_buildings_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_buildings_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_buildings_1.addFeatures(features_buildings_1);
var lyr_buildings_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_buildings_1, 
                style: style_buildings_1,
                popuplayertitle: 'buildings',
                interactive: true,
                title: '<img src="styles/legend/buildings_1.png" /> buildings'
            });
var format_landuse_2 = new ol.format.GeoJSON();
var features_landuse_2 = format_landuse_2.readFeatures(json_landuse_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_landuse_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_landuse_2.addFeatures(features_landuse_2);
var lyr_landuse_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_landuse_2, 
                style: style_landuse_2,
                popuplayertitle: 'landuse',
                interactive: true,
                title: '<img src="styles/legend/landuse_2.png" /> landuse'
            });
var format_natural_3 = new ol.format.GeoJSON();
var features_natural_3 = format_natural_3.readFeatures(json_natural_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_natural_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_natural_3.addFeatures(features_natural_3);
var lyr_natural_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_natural_3, 
                style: style_natural_3,
                popuplayertitle: 'natural',
                interactive: true,
                title: '<img src="styles/legend/natural_3.png" /> natural'
            });
var format_places_4 = new ol.format.GeoJSON();
var features_places_4 = format_places_4.readFeatures(json_places_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_places_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_places_4.addFeatures(features_places_4);
var lyr_places_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_places_4, 
                style: style_places_4,
                popuplayertitle: 'places',
                interactive: true,
                title: '<img src="styles/legend/places_4.png" /> places'
            });
var format_points_5 = new ol.format.GeoJSON();
var features_points_5 = format_points_5.readFeatures(json_points_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_points_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_points_5.addFeatures(features_points_5);
var lyr_points_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_points_5, 
                style: style_points_5,
                popuplayertitle: 'points',
                interactive: true,
                title: '<img src="styles/legend/points_5.png" /> points'
            });
var format_railways_6 = new ol.format.GeoJSON();
var features_railways_6 = format_railways_6.readFeatures(json_railways_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_railways_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_railways_6.addFeatures(features_railways_6);
var lyr_railways_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_railways_6, 
                style: style_railways_6,
                popuplayertitle: 'railways',
                interactive: true,
                title: '<img src="styles/legend/railways_6.png" /> railways'
            });
var format_roads_7 = new ol.format.GeoJSON();
var features_roads_7 = format_roads_7.readFeatures(json_roads_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_roads_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_roads_7.addFeatures(features_roads_7);
var lyr_roads_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_roads_7, 
                style: style_roads_7,
                popuplayertitle: 'roads',
                interactive: true,
                title: '<img src="styles/legend/roads_7.png" /> roads'
            });
var format_waterways_8 = new ol.format.GeoJSON();
var features_waterways_8 = format_waterways_8.readFeatures(json_waterways_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_waterways_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_waterways_8.addFeatures(features_waterways_8);
var lyr_waterways_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_waterways_8, 
                style: style_waterways_8,
                popuplayertitle: 'waterways',
                interactive: true,
                title: '<img src="styles/legend/waterways_8.png" /> waterways'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_buildings_1.setVisible(true);lyr_landuse_2.setVisible(true);lyr_natural_3.setVisible(true);lyr_places_4.setVisible(true);lyr_points_5.setVisible(true);lyr_railways_6.setVisible(true);lyr_roads_7.setVisible(true);lyr_waterways_8.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_buildings_1,lyr_landuse_2,lyr_natural_3,lyr_places_4,lyr_points_5,lyr_railways_6,lyr_roads_7,lyr_waterways_8];
lyr_buildings_1.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'type': 'type', });
lyr_landuse_2.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'type': 'type', });
lyr_natural_3.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'type': 'type', });
lyr_places_4.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'type': 'type', 'population': 'population', });
lyr_points_5.set('fieldAliases', {'osm_id': 'osm_id', 'timestamp': 'timestamp', 'name': 'name', 'type': 'type', });
lyr_railways_6.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'type': 'type', });
lyr_roads_7.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'ref': 'ref', 'type': 'type', 'oneway': 'oneway', 'bridge': 'bridge', 'maxspeed': 'maxspeed', });
lyr_waterways_8.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'type': 'type', 'width': 'width', });
lyr_buildings_1.set('fieldImages', {'osm_id': '', 'name': '', 'type': '', });
lyr_landuse_2.set('fieldImages', {'osm_id': '', 'name': '', 'type': '', });
lyr_natural_3.set('fieldImages', {'osm_id': '', 'name': '', 'type': '', });
lyr_places_4.set('fieldImages', {'osm_id': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', 'population': 'TextEdit', });
lyr_points_5.set('fieldImages', {'osm_id': 'TextEdit', 'timestamp': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', });
lyr_railways_6.set('fieldImages', {'osm_id': '', 'name': '', 'type': '', });
lyr_roads_7.set('fieldImages', {'osm_id': '', 'name': '', 'ref': '', 'type': '', 'oneway': '', 'bridge': '', 'maxspeed': '', });
lyr_waterways_8.set('fieldImages', {'osm_id': '', 'name': '', 'type': '', 'width': '', });
lyr_buildings_1.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'type': 'no label', });
lyr_landuse_2.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'type': 'no label', });
lyr_natural_3.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'type': 'no label', });
lyr_places_4.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'type': 'no label', 'population': 'no label', });
lyr_points_5.set('fieldLabels', {'osm_id': 'no label', 'timestamp': 'no label', 'name': 'no label', 'type': 'no label', });
lyr_railways_6.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'type': 'no label', });
lyr_roads_7.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'ref': 'no label', 'type': 'no label', 'oneway': 'no label', 'bridge': 'no label', 'maxspeed': 'no label', });
lyr_waterways_8.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'type': 'no label', 'width': 'no label', });
lyr_waterways_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});