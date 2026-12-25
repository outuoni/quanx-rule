// 节点纯净度（IPPure）
$task.fetch({ url: "https://my.ippure.com/v1/info", opts: { policy: $environment.params }, timeout: 10000 })
.then(function (r) {
  var a = JSON.parse(r.body);
  var lines = ["纯净值: " + (100 - a.fraudScore), "IP: " + a.ip, "位置: " + a.countryCode + " " + a.city, "ASN: " + a.asn + " " + (a.asOrganization || "")];
  $done({ title: "节点纯净度", htmlMessage: '<p style="text-align:center;font-family:-apple-system;font-size:large;font-weight:bold">' + lines.join("</br>") + "</p>" });
})
.catch(function () { $done({ title: "节点纯净度", htmlMessage: '<p style="text-align:center">查询失败</p>' }); });
