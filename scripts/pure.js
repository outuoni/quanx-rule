// 节点纯净度（IPPure + thop + ipto）
var opts = { policy: $environment.params };
function get(url) { return $task.fetch({ url: url, opts: opts, timeout: 8000 }); }
Promise.all([
  get("https://my.ippure.com/v1/info").then(r => JSON.parse(r.body)).catch(() => null),
  get("https://env.thop.ng/api/checker/inspect").then(r => JSON.parse(r.body)).catch(() => null),
  get("https://ipto.to/v1/ip").then(r => JSON.parse(r.body)).catch(() => null)
]).then(function (res) {
  var a = res[0] || {}, t = res[1] || {}, b = res[2] || {};
  var lines = [];
  lines.push("IPPure纯净值: " + (a.fraudScore != null ? (100 - a.fraudScore) : "未知"));
  if (t.network_verdict_label) lines.push("thop判定: " + t.network_verdict_label);
  if (t.isp_tier_badge) lines.push("thop运营商: " + t.isp_tier_badge);
  lines.push("ipto类型: " + (b.is_residential ? "家宽" : (b.is_datacenter ? "机房" : "未知")));
  if (b.abuse_score != null) lines.push("ipto滥用分: " + b.abuse_score);
  if (a.ip) lines.push("IP: " + a.ip);
  if (a.countryCode || a.city) lines.push("位置: " + [a.countryCode, a.city].filter(Boolean).join(" "));
  $done({ title: "节点纯净度", htmlMessage: '<p style="text-align:center;font-family:-apple-system;font-size:large;font-weight:bold">' + lines.join("</br>") + "</p>" });
});
