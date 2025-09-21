//this how to create methane (CH4) images from sentinel-5P using Google Earth Engine and Javascripth
var Polygon = ee.Geometry.Polygon([
  [110.09, -8.01],
  [110.62, -8.01],
  [110.62, -7.60],
  [110.09, -7.60]])
//print(Polygon);
var features = ee.Feature(Polygon);
print(features)
//Map.addLayer(features);

var dataset = ee.ImageCollection("COPERNICUS/S5P/OFFL/L3_CH4").select('CH4_column_volume_mixing_ratio_dry_air')
              .filterDate('2025-06-01','2025-08-31').filterBounds(Polygon);
              

//print(dataset.size())
//print(dataset) 
var average_CH4 = dataset.reduce(ee.Reducer.mean()).clip(Polygon)
//print(average_no2)

//You need some visualization here
var band_viz = {
  min: 1750,
  max: 1900,
  palette: ['black', 'blue', 'purple', 'cyan', 'green', 'yellow', 'red']
};
Map.addLayer(average_CH4, band_viz)

