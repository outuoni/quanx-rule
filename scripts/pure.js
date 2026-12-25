// 节点纯净度查询（IPPure + ipto）
var opts = { policy: $environment.params };
function get(url) { return $task.fetch({ url: url, opts: opts, timeout: 8000 }); }
Promise.all([
  get("https://my.ippure.com/v1/info").then(r => JSON.parse(r.body)).catch(() => null),
  get("https://ipto.to/v1/ip").then(r => JSON.parse(r.body)).catch(() => null)
]).then(function (res) {
  var a = res[0] || {}, b = res[1] || {};
  var pure = (a.fraudScore != null) ? (100 - a.fraudScore) : "未知";
  var lines = [];
  lines.push("IPPure纯净值: " + pure + " (风险 " + (a.fraudScore != null ? a.fraudScore : "?") + ")");
  if (a.ip) lines.push("IP: " + a.ip);
  if (a.countryCode || a.city) lines.push("位置: " + [a.countryCode, a.city].filter(Boolean).join(" "));
  if (a.asn || a.asOrganization) lines.push("ASN: " + [a.asn, a.asOrganization].filter(Boolean).join(" "));
  lines.push("ipto类型: " + (b.is_residential ? "家宽" : (b.is_datacenter ? "机房" : (b.connection_type || "未知"))));
  if (b.abuse_score != null) lines.push(ipto滥用分: " + b.abuse_score);
  $done({ title: "节点纯净度", htmlMessage: '<p style="text-align:center;font-family:-apple-system;font-size:large;font-weight:bold">' + lines.join("</br>") + "</p>" });
});
