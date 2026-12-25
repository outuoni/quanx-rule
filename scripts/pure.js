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
  lines.push("纯净值: " + pure);
  if (a.ip) lines.push("IP: " + a.ip);
  if (a.countryCode || a.city) lines.push("位置: " + [a.countryCode, a.city].filter(Boolean).join(" "));
  if (a.asn || a.asOrganization) lines.push("ASN: " + [a.asn, a.asOrganization].filter(Boolean).join(" "));
  if (b.type || b.isResidential != null) lines.push("类型: " + (b.isResidential ? "家宽" : (b.type || "机房")));
  var msg = lines.join("</br>");
  $done({ title: "节点纯净度", htmlMessage: '<p style="text-align:center;font-family:-apple-system;font-size:large;font-weight:bold">' + msg + "</p>" });
});
