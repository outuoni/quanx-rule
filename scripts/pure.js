// 节点纯净度（IPPure风险取反，单值）
$task.fetch({ url: "https://my.ippure.com/v1/info", opts: { policy: $environment.params }, timeout: 8000 })
.then(function (r) {
  var a = JSON.parse(r.body);
  var pure = 100 - a.fraudScore;
  $done({ title: "节点纯净度", htmlMessage: '<p style="text-align:center;font-family:-apple-system;font-size:x-large;font-weight:bold">纯净值 ' + pure + "</p>" });
})
.catch(function () { $done({ title: "节点纯净度", htmlMessage: '<p style="text-align:center">查询失败</p>' }); });
