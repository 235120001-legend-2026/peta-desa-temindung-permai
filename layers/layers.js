var wms_layers = [];

var format_DesaIndonesia_0 = new ol.format.GeoJSON();
var features_DesaIndonesia_0 = format_DesaIndonesia_0.readFeatures(json_DesaIndonesia_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_0.addFeatures(features_DesaIndonesia_0);
var lyr_DesaIndonesia_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_0, 
                style: style_DesaIndonesia_0,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_0.png" /> Desa Indonesia'
            });
var format_bangunan_1 = new ol.format.GeoJSON();
var features_bangunan_1 = format_bangunan_1.readFeatures(json_bangunan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunan_1.addFeatures(features_bangunan_1);
var lyr_bangunan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunan_1, 
                style: style_bangunan_1,
                popuplayertitle: 'bangunan',
                interactive: true,
                title: '<img src="styles/legend/bangunan_1.png" /> bangunan'
            });
var format_sungai_2 = new ol.format.GeoJSON();
var features_sungai_2 = format_sungai_2.readFeatures(json_sungai_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sungai_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sungai_2.addFeatures(features_sungai_2);
var lyr_sungai_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sungai_2, 
                style: style_sungai_2,
                popuplayertitle: 'sungai',
                interactive: true,
                title: '<img src="styles/legend/sungai_2.png" /> sungai'
            });
var format_jalan_3 = new ol.format.GeoJSON();
var features_jalan_3 = format_jalan_3.readFeatures(json_jalan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_3.addFeatures(features_jalan_3);
var lyr_jalan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_3, 
                style: style_jalan_3,
                popuplayertitle: 'jalan',
                interactive: true,
                title: '<img src="styles/legend/jalan_3.png" /> jalan'
            });

lyr_DesaIndonesia_0.setVisible(true);lyr_bangunan_1.setVisible(true);lyr_sungai_2.setVisible(true);lyr_jalan_3.setVisible(true);
var layersList = [lyr_DesaIndonesia_0,lyr_bangunan_1,lyr_sungai_2,lyr_jalan_3];
lyr_DesaIndonesia_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_bangunan_1.set('fieldAliases', {'id': 'id', 'nma_bnguna': 'nma_bnguna', 'foto': 'foto', });
lyr_sungai_2.set('fieldAliases', {'id': 'id', 'pnjng': 'pnjng', });
lyr_jalan_3.set('fieldAliases', {'id': 'id', 'pnjng_jln': 'pnjng_jln', });
lyr_DesaIndonesia_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_bangunan_1.set('fieldImages', {'id': 'TextEdit', 'nma_bnguna': 'TextEdit', 'foto': 'ExternalResource', });
lyr_sungai_2.set('fieldImages', {'id': 'TextEdit', 'pnjng': 'TextEdit', });
lyr_jalan_3.set('fieldImages', {'id': 'TextEdit', 'pnjng_jln': 'TextEdit', });
lyr_DesaIndonesia_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_bangunan_1.set('fieldLabels', {'id': 'no label', 'nma_bnguna': 'no label', 'foto': 'no label', });
lyr_sungai_2.set('fieldLabels', {'id': 'no label', 'pnjng': 'no label', });
lyr_jalan_3.set('fieldLabels', {'id': 'no label', 'pnjng_jln': 'no label', });
lyr_jalan_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});