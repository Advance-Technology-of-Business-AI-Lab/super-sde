export function sequence(zh: boolean) {
  const labels = zh
    ? ["客户端", "订单接口", "数据库"]
    : ["Client", "Order API", "Database"];
  const steps = zh
    ? [
        "提交 K1",
        "写入订单",
        "提交成功",
        "响应丢失",
        "重试 K1",
        "查询 K1",
        "原订单",
        "返回订单",
      ]
    : [
        "POST K1",
        "INSERT",
        "COMMIT",
        "Lost",
        "Retry K1",
        "Find K1",
        "Order #1",
        "Order #1",
      ];
  const x = [60, 240, 420];
  const edges = [
    [0, 1],
    [1, 2],
    [2, 1],
    [1, 0],
    [0, 1],
    [1, 2],
    [2, 1],
    [1, 0],
  ];
  return `<svg class="sequence" viewBox="0 0 480 366" role="img" aria-label="${zh ? "同键重试时序图" : "Retry with the original key"}"><defs><marker id="tip" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path fill="#11543e" d="M0 0L8 4L0 8Z"/></marker></defs>
 ${x.map((a, j) => `<path d="M${a} 42V355" stroke="#81958a" stroke-dasharray="4 4"/><rect x="${a - 57}" y="4" width="114" height="35" fill="#11543e"/><text x="${a}" y="28" fill="white">${labels[j]}</text>`).join("")}
 ${edges.map(([a, b], i) => `<g transform="translate(0 ${77 + i * 39})"><text x="${(x[a] + x[b]) / 2}" y="-7">${steps[i]}</text><path d="M${x[a]} 0H${i === 3 ? 95 : x[b]}" ${i === 3 ? 'stroke="#9c3d22" stroke-dasharray="5 4"' : 'stroke="#11543e" marker-end="url(#tip)"'}/>${i === 3 ? '<text x="88" y="6" fill="#9c3d22">×</text>' : ""}</g>`).join("")}</svg>`;
}
