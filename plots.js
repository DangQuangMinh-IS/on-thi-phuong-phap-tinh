const numberVi = (number, digits = 6) => new Intl.NumberFormat("vi-VN", {
  maximumFractionDigits: digits,
  useGrouping: false
}).format(number);

const rootFunction = x => x ** 3 - x - 1;

function bisection(count) {
  let a = 1;
  let b = 2;
  const rows = [];
  for (let i = 1; i <= count; i++) {
    const mid = (a + b) / 2;
    const value = rootFunction(mid);
    if (value === 0) {
      a = mid;
      b = mid;
    } else if (value > 0) {
      b = mid;
    } else {
      a = mid;
    }
    rows.push([i, mid, value, a, b]);
    if (a === b) break;
  }
  return {a, b, rows};
}

function euler(count) {
  const h = 1 / count;
  let y = 1;
  const rows = [[0, 0, 1, 1]];
  for (let i = 1; i <= count; i++) {
    y += h * y;
    rows.push([i, i * h, y, Math.exp(i * h)]);
  }
  return {h, y, rows};
}

function integration(count) {
  const h = 2 / count;
  let trapezoid = 0;
  let simpson = 0;
  const nodes = [];
  for (let i = 0; i <= count; i++) {
    const x = i * h;
    const y = x ** 3;
    const end = i === 0 || i === count;
    const weight = end ? 1 : (i % 2 ? 4 : 2);
    trapezoid += (end ? 0.5 : 1) * y;
    simpson += weight * y;
    nodes.push([i, x, y, weight]);
  }
  return {h, trapezoid: trapezoid * h, simpson: simpson * h / 3, nodes};
}

const plotModes = {
  root: {
    name: "Chia đôi", equation: "f(x) = x³ − x − 1",
    description: "Mỗi bước giữ nửa đoạn còn đổi dấu. Tăng số bước để thấy khoảng chứa nghiệm thu hẹp.",
    label: "Số lần chia", min: 0, max: 12, step: 1, value: 3, chapter: 5,
    legend: ["Khoảng đổi dấu", "Đường cong f(x)"],
    headers: ["Bước", "c", "f(c)", "a mới", "b mới"],
    calculate: bisection,
    result({a,b}) {
      return `Khoảng hiện tại [${numberVi(a)}; ${numberVi(b)}]. Nếu lấy trung điểm ${numberVi((a+b)/2)}, sai số tối đa ${numberVi((b-a)/2)}.`;
    }
  },
  euler: {
    name: "Euler", equation: "y′ = y, y(0) = 1",
    description: "Tiến từ x = 0 đến x = 1. Tăng số bước để giảm h và so kết quả Euler với nghiệm đúng eˣ.",
    label: "Số bước Euler", min: 1, max: 20, step: 1, value: 5, chapter: 7,
    legend: ["Đường gấp khúc Euler", "Nghiệm đúng eˣ"],
    headers: ["Bước", "x", "Euler", "Nghiệm đúng"],
    calculate: euler,
    result({h,y}) {
      return `h = ${numberVi(h)}. Tại x = 1, Euler cho ${numberVi(y)}, nghiệm đúng ${numberVi(Math.E)}, sai số ${numberVi(Math.E-y)}.`;
    }
  },
  integral: {
    name: "Tích phân", equation: "∫₀² x³ dx",
    description: "Các hình thang màu hồng mô tả quy tắc hình thang. Bảng chỉ cách Simpson gán trọng số trên cùng lưới chẵn.",
    label: "Số khoảng con", min: 2, max: 20, step: 2, value: 4, chapter: 4,
    legend: ["Các hình thang", "Đường cong x³"],
    headers: ["Mốc", "x", "x³", "Trọng số Simpson"],
    calculate: integration,
    result({h,trapezoid,simpson}) {
      return `h = ${numberVi(h)}. Hình thang = ${numberVi(trapezoid)}. Simpson = ${numberVi(simpson)}. Giá trị đúng = 4.`;
    }
  }
};

function paintPlot(canvas, mode, data, hero = false) {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const width = rect.width;
  const height = rect.height;
  const density = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * density);
  canvas.height = Math.round(height * density);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(density, 0, 0, density, 0, 0);
  const bounds = {
    root: [0.94, 2.04, -1.5, 5.6],
    euler: [0, 1, 0.85, 2.9],
    integral: [0, 2.05, 0, 8.6]
  }[mode];
  const [x0, x1, y0, y1] = bounds;
  const left = width < 320 ? 30 : 38;
  const right = width - 16;
  const top = 14;
  const bottom = height - 32;
  const X = x => left + (x-x0)/(x1-x0)*(right-left);
  const Y = y => bottom - (y-y0)/(y1-y0)*(bottom-top);

  function line(points, color, stroke = 1, dash = []) {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = stroke;
    ctx.setLineDash(dash);
    points.forEach(([x,y], i) => i ? ctx.lineTo(X(x),Y(y)) : ctx.moveTo(X(x),Y(y)));
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function curve(fn, color, stroke, dash) {
    line(Array.from({length: 101}, (_,i) => {
      const x = x0 + (x1-x0)*i/100;
      return [x, fn(x)];
    }), color, stroke, dash);
  }

  function dot(x,y,color,radius = 4) {
    ctx.beginPath();
    ctx.arc(X(x), Y(y), radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#fff6f4";
    ctx.stroke();
  }

  const marker = "#a33158";
  const grid = "#8c5e7b30";
  const ink = "#56304d";
  const ticks = {
    root: [[1,1.25,1.5,1.75,2],[-1,0,1,2,3,4,5]],
    euler: [[0,0.25,0.5,0.75,1],[1,1.5,2,2.5]],
    integral: [[0,0.5,1,1.5,2],[0,2,4,6,8]]
  }[mode];
  ctx.font = "11px system-ui, sans-serif";
  ctx.fillStyle = "#694656";
  ctx.textAlign = "center";
  ticks[0].forEach(x => {
    line([[x,y0],[x,y1]], grid);
    ctx.fillText(numberVi(x,2), X(x), bottom+17);
  });
  ctx.textAlign = "right";
  ticks[1].forEach(y => {
    line([[x0,y],[x1,y]], grid);
    ctx.fillText(numberVi(y,1), left-7, Y(y)+4);
  });
  if (mode === "root") {
    line([[x0,0],[x1,0]], "#925e818c", 1.2);
    const bands = hero ? [[1,2],[1.25,1.5],[data.a,data.b]] : [[data.a,data.b]];
    bands.forEach(([a,b],i) => {
      ctx.fillStyle = ["#d794ae32","#ba52763d","#a3315850"][hero ? i : 2];
      ctx.fillRect(X(a), top, Math.max(X(b)-X(a), 2), bottom-top);
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(left,top,right-left,bottom-top);
    ctx.clip();
    curve(rootFunction, ink, 2.8);
    ctx.restore();
    line([[data.a,0],[data.b,0]], marker, 5);
    dot(data.a,0,marker);
    dot(data.b,0,marker);
  } else if (mode === "euler") {
    curve(Math.exp, ink, 2, [5,4]);
    line(data.rows.map(([,x,y]) => [x,y]), marker, 2.5);
    data.rows.forEach(([,x,y]) => dot(x,y,marker,3.5));
  } else {
    for (let i = 1; i < data.nodes.length; i++) {
      const [,a,ya] = data.nodes[i-1];
      const [,b,yb] = data.nodes[i];
      ctx.beginPath();
      ctx.moveTo(X(a),Y(0));
      ctx.lineTo(X(a),Y(ya));
      ctx.lineTo(X(b),Y(yb));
      ctx.lineTo(X(b),Y(0));
      ctx.closePath();
      ctx.fillStyle = "#dd9cb56e";
      ctx.fill();
      ctx.strokeStyle = "#a331588a";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    curve(x => x ** 3, ink, 2.2);
  }
}
