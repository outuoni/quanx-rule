// 代理链路检测
var opts = { policy: $environment.params };
var start = Date.now();
$task.fetch({ url: "https://my.ippure.com/v1/info", opts: opts, timeout: 8000 }).then(function (r) {
  var ms = Date.now() - start;
  var d = {};
  try { d = JSON.parse(r.body); } catch (e) {}
  var lines = ["链路正常", "延迟: " + ms + "ms"];
  if (d.ip) lines.push("出口IP: " + d.ip);
  if (d.countryCode || d.city) lines.push("位置: " + [d.countryCode, d.city].filter(Boolean).join(" "));
  if (d.asOrganization) lines.push("运营商: " + d.asOrganization);
  $done({ title: "代理链路检测", htmlMessage: '<p style="text-align:center;font-family:-apple-system;font-size:large;font-weight:bold">' + lines.join("</br>") + "</p>" });
}, function () {
  $done({ title: "代理链路检测", htmlMessage: '<p style="text-align:center;font-family:-apple-system;font-size:large;font-weight:bold">链路异常或超时</p>' });
});
