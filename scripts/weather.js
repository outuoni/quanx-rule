// 成都天气定点推送
var url = "https://api.open-meteo.com/v1/forecast?latitude=30.657&longitude=104.066&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FShanghai";
var codes = {0:"晴",1:"多云",2:"多云",3:"阴",45:"雾",48:"雾",51:"毛毛雨",53:"小雨",55:"小雨",61:"小雨",63:"中雨",65:"大雨",71:"小雪",73:"中雪",75:"大雪",80:"阵雨",81:"阵雨",82:"暴雨",95:"雷阵雨"};
$task.fetch({ url: url, timeout: 8000 }).then(function (r) {
  var d = JSON.parse(r.body), c = d.current || {}, day = d.daily || {};
  var title = "成都天气 " + (codes[c.weather_code] || "") + " " + Math.round(c.temperature_2m) + "°C";
  var body = "今日 " + Math.round(day.temperature_2m_min[0]) + "~" + Math.round(day.temperature_2m_max[0]) + "°C，湿度 " + c.relative_humidity_2m + "%，风速 " + c.wind_speed_10m + "km/h，降雨概率 " + (day.precipitation_probability_max[0] || 0) + "%";
  $notify(title, "", body);
  $done();
}, function () { $notify("成都天气", "", "查询失败"); $done(); });
