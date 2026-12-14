const chapters = [
  {
    id: 1, name: "Sai số", tag: "Nền tảng", pages: 23, color: "peach", cue: "Có một giá trị gần đúng và cần biết kết quả đáng tin đến đâu.",
    goal: "Tính được sai số, xác định hàng cuối đáng tin và truyền sai số qua một biểu thức.",
    memory: {
      prompt: "Bắt đầu từ độ lệch giữa số đúng và số gần đúng. Từ đó, hỏi độ lệch lớn bao nhiêu, đáng kể tới mức nào, ở hàng nào và đi qua phép tính ra sao.",
      steps: [
        ["Đo khoảng lệch", "eₐ = A − a → |eₐ| ≤ Δa → A ∈ [a − Δa, a + Δa].",
          "A là số đúng, a là số gần đúng. Độ lệch eₐ có dấu. Lấy trị tuyệt đối để đo khoảng cách, rồi chọn Δa làm cận trên của khoảng cách đó."],
        ["So với kích thước của số", "δa = Δa/|a|  ⇄  Δa = |a|δa, với a ≠ 0.",
          "Tưởng tượng cùng lệch 5 cm khi đo một vật dài 2 m và một vật dài 10 m. Chia cho độ lớn của số đo để biết độ lệch chiếm bao nhiêu phần của số đo. Nhân δa với 100 để đổi sang phần trăm."],
        ["So với nửa đơn vị của hàng", "Hàng 10ˢ đáng tin nếu Δa ≤ 10ˢ/2. Làm tròn gần nhất a → b thì |A − b| ≤ Δa + |a − b|.",
          "Hàng phần trăm có bước 0,01, nên ngưỡng là 0,005. Ví dụ trang 11 có Δa = 0,0043, đạt ở hàng phần trăm nhưng vượt ngưỡng 0,0005 của hàng phần nghìn. Khi làm tròn, hình dung A → a → b. Chặng thứ hai dài |a − b| và tối đa bằng nửa bước làm tròn."],
        ["Cho độ lệch đi qua phép tính", "Δu ≈ Σ |∂f/∂xᵢ|Δxᵢ, lấy đạo hàm tại các đầu vào gần đúng.",
          "Đạo hàm riêng cho biết đầu ra nhạy đến đâu với từng đầu vào. Nhân độ nhạy với độ lệch của đầu vào đó, rồi cộng các mức đóng góp. Lấy trị tuyệt đối vì cần tính trường hợp các độ lệch cùng làm kết quả lệch về một phía. Với cộng và trừ, đạo hàm là ±1, nên Δ(x±y) = Δx + Δy là một cận chính xác."],
        ["Chia cho đầu ra để được sai số tương đối", "δ(xy) ≈ δx + δy · δ(x/y) ≈ δx + δy · δ(xⁿ) ≈ |n|δx.",
          "Tích có du = y dx + x dy. Chia độ lớn từng hạng cho |xy| thì còn Δx/|x| và Δy/|y|. Với thương, biến thiên tương đối có dấu trừ, nhưng khi lấy cận thì độ lớn vẫn cộng. Lũy thừa có du = nxⁿ⁻¹ dx, chia cho |xⁿ| để thấy số mũ trở thành hệ số. Đây là các ước lượng bậc nhất cho sai số nhỏ. Các mẫu phải khác 0."]
      ],
      reminder: "Cộng hoặc trừ thì cộng sai số tuyệt đối. Nhân hoặc chia thì cộng sai số tương đối bậc nhất. Lũy thừa thì nhân sai số tương đối với độ lớn của số mũ. Khi hiệu gần 0, chia cho một số rất nhỏ có thể làm sai số tương đối tăng mạnh.",
      example: [
        "Tính sai số của S = πR² (bài ở slide trang 21)",
        "Cho R = 5,25 ± 0,001 và dùng π ≈ 3,14 với cận tuyệt đối 0,002. Tính giá trị gần đúng của S, rồi ước lượng sai số tương đối và tuyệt đối.",
        "Mũ 2 cho δ(R²) ≈ 2δR. Tích với π cho δS ≈ δπ + 2δR = 0,002/3,14 + 2×0,001/5,25 ≈ 0,001018 = 0,102%. Giá trị gần đúng S ≈ 86,54625. Nhân lại với |S| để được ΔS ≈ 0,0881."
      ]
    },
    methods: [
      ["Sai số tuyệt đối và tương đối", "tr. 5–8", "Biết a ≈ A và cận tuyệt đối Δa. Để tính sai số tương đối theo slide, cần a ≠ 0.", "|A − a| ≤ Δa;  δa = Δa / |a|", "Viết khoảng [a − Δa, a + Δa]. Chia Δa cho |a| và nhân 100 nếu cần kết quả phần trăm.", "a = 8 ± 0,04 ⇒ A ∈ [7,96; 8,04] và δa = 0,5%.", "Bốn nguồn sai số trong slide là mô hình hóa, phương pháp, số liệu và tính toán. Quy tròn phát sinh khi rút gọn một số gần đúng."],
      ["Chữ số đáng tin và quy tròn", "tr. 9–14", "Theo quy ước trang 9, đếm chữ số có nghĩa từ chữ số khác 0 đầu tiên đến chữ số khác 0 cuối cùng, kể cả số 0 ở giữa. Ví dụ 2,740 có 3 chữ số có nghĩa. Độ tin cậy của từng hàng phụ thuộc vào Δa.", "Hàng 10ˢ đáng tin nếu Δa ≤ 0,5 × 10ˢ.", "So Δa với nửa đơn vị từng hàng. Sau khi làm tròn a thành b, cộng thêm |b − a| vào cận tuyệt đối.", "Với 12,346 ± 0,003, hàng phần trăm đáng tin vì 0,003 ≤ 0,005. Làm tròn thành 12,35 cho cận mới 0,003 + 0,004 = 0,007.", "Giữ thêm chữ số trong bước trung gian, nhất là khi trừ hai số gần bằng nhau."],
      ["Truyền sai số", "tr. 15–22", "Với biểu thức trơn và sai số đầu vào nhỏ, dùng vi phân để ước lượng ở bậc nhất.", "Δu ≈ Σ |∂u/∂xi| Δxi;  δ(xy) ≈ δx + δy;  δ(x/y) ≈ δx + δy.", "Tính các đạo hàm riêng tại giá trị gần đúng. Với tổng hoặc hiệu, cộng các cận tuyệt đối. Với thương, mẫu phải khác 0 và đủ xa 0 để ước lượng bậc nhất có ý nghĩa.", "S = πr², r = 3 ± 0,02, coi π chính xác. δS ≈ 2 × 0,02 / 3 = 1,33%.", "Khi x ≈ y, sai số tương đối của hiệu có thể lớn dù sai số tuyệt đối nhỏ."]
    ]
  },
  {
    id: 2, name: "Nội suy đa thức", tag: "Bảng dữ liệu", pages: 20, color: "lilac", cue: "Cho các mốc (xᵢ, yᵢ) và cần một đa thức đi qua từng mốc.",
    goal: "Lập đa thức bằng Lagrange, lập bảng sai phân tiến và giải thích điều kiện mốc cách đều.",
    methods: [
      ["Lagrange", "tr. 5–11", "Chọn khi các hoành độ phân biệt. Các mốc có thể cách không đều.", "Pₙ(x) = Σ yᵢLᵢ(x),   Lᵢ(x) = ∏ⱼ≠ᵢ [(x − xⱼ)/(xᵢ − xⱼ)].", "Viết từng Lᵢ, nhân với yᵢ, cộng lại. Thế lại xᵢ để kiểm Pₙ(xᵢ) = yᵢ. Với n + 1 mốc phân biệt, đa thức bậc ≤ n là duy nhất.", "Qua (0, 1), (1, 3): P(x) = 1(1 − x) + 3x = 1 + 2x.", "Mỗi mẫu số lấy mốc của Lᵢ trừ mốc đang xét, theo đúng thứ tự."],
      ["Newton sai phân tiến", "tr. 12–19", "Dùng công thức trong slide khi xᵢ = x₀ + ih và h ≠ 0.", "t = (x − x₀)/h;  Pₙ = y₀ + tΔy₀ + t(t−1)Δ²y₀/2! + ⋯", "Lấy số hàng sau trừ số hàng trước để tạo mỗi cột sai phân. Lấy phần tử đầu từng cột và nhân với t(t−1)…(t−k+1)/k!.", "Với x = 0, 1, 2 và y = 1, 3, 7, có Δy₀ = 2 và Δ²y₀ = 2. P(x) = 1 + 2x + x(x−1) = 1 + x + x².", " Kiểm tra h và hệ số k! trước khi thay số."]
    ]
  },
  {
    id: 3, name: "Xấp xỉ hàm số", tag: "Bảng dữ liệu", pages: 21, color: "mint", cue: "Cho dữ liệu đo và yêu cầu tìm mô hình có tổng bình phương phần dư nhỏ nhất.",
    goal: "Lập hệ chính tắc cho đường thẳng, parabol và tuyến tính hóa hai mô hình phi tuyến.",
    methods: [
      ["Bình phương tối thiểu tuyến tính", "tr. 5–10", "Cho các cặp (xᵢ, yᵢ) và chọn dạng y ≈ a + bx. Cần có ít nhất hai hoành độ khác nhau để nghiệm duy nhất.", "na + bΣx = Σy;   aΣx + bΣx² = Σxy.", "Lập bảng x, y, x², xy. Cộng các cột, giải hệ 2×2 rồi tính phần dư yᵢ − (a + bxᵢ) khi đề yêu cầu.", "Ví dụ (0,1), (1,3), (2,4): 3a + 3b = 8 và 3a + 5b = 11 ⇒ a = 7/6, b = 3/2.", "Nếu đề yêu cầu đường hồi quy, có thể các phần dư vẫn khác 0."],
      ["Xấp xỉ bậc hai", "tr. 11–13", "Mô hình y ≈ a + bx + cx². Cần ít nhất ba giá trị x khác nhau để xác định duy nhất.", "Σ (a + bxᵢ + cxᵢ² − yᵢ)xᵢᵏ = 0,  k = 0, 1, 2.", "Lập các tổng đến Σx⁴ và Σx²y. Viết ba phương trình ứng với k = 0, 1, 2 rồi giải hệ.", "Qua dữ liệu (−1,2), (0,1), (1,2), hệ cho a = 1, b = 0, c = 1 và tổng bình phương phần dư bằng 0.", "Phương trình thứ ba cần cả Σx⁴ và Σx²y."],
      ["Hàm mũ và hàm lũy thừa", "tr. 14–18", "Dùng phép log cho dữ liệu y > 0. Mô hình a·xᵇ còn cần x > 0.", "y = aeᵇˣ ⇒ ln y = ln a + bx.   y = axᵇ ⇒ ln y = ln a + b ln x.", "Hồi quy tuyến tính trên biến đã đổi. Nếu dùng ln, lấy a = eᴬ với A là hệ số chặn. Nếu dùng log₁₀ cho hàm lũy thừa, lấy a = 10ᴬ.", "Điểm (0,2), (1,6) theo y = aeᵇˣ cho A = ln 2, b = ln 3 ⇒ y = 2·3ˣ.", "Hệ chính tắc lúc này tối thiểu hóa sai số trên thang log."]
    ]
  },
  {
    id: 4, name: "Đạo hàm & tích phân", tag: "Lưới mốc", pages: 23, color: "sand", cue: "Cần ước lượng độ dốc hoặc diện tích khi biết hàm hay bảng giá trị.",
    goal: "Tính đạo hàm từ nội suy hoặc Taylor, phân biệt trọng số và cận sai số của hai quy tắc tích phân.",
    methods: [
      ["Đạo hàm bằng nội suy hoặc Taylor", "tr. 4–8", "Có bảng và được yêu cầu nội suy, lập P rồi lấy P′. Có hai điểm kế nhau, dùng hiệu tiến từ Taylor.", "f′(x) ≈ P′(x)  hoặc  f′(x) ≈ [f(x+h) − f(x)]/h.", "Tìm h từ hai mốc. Khi dùng hiệu tiến, sai số cắt cụt ≤ |h|M₂/2 nếu |f″| ≤ M₂ trên đoạn giữa hai mốc.", "f(x) = x², x = 1, h = 0,1. Hiệu tiến bằng (1,21 − 1)/0,1 = 2,1; giá trị đúng là 2.", "Giữ nguyên thứ tự tử số và mẫu số."],
      ["Hình thang ghép", "tr. 10–15", "Chia [a,b] thành N đoạn bằng nhau, h = (b−a)/N. Các mốc trong bảng cần cách đều khi dùng công thức ghép này.", "T = h[(y₀+yₙ)/2 + Σ yᵢ bên trong];  |I−T| ≤ (b−a)h²M₂/12.", "Tính các yᵢ. Hai đầu nhận nửa trọng số, các điểm bên trong nhận trọng số 1. M₂ là cận trên của |f″|.", "∫₀¹ x² dx, N = 2: T = 0,5(0/2 + 0,25 + 1/2) = 0,375.", "N là số khoảng con, bảng có N + 1 điểm."],
      ["Simpson 1/3 ghép", "tr. 16–22", "Dùng N khoảng con cách đều và N phải chẵn.", "S = (h/3)[y₀ + yₙ + 4Σ(y lẻ) + 2Σ(y chẵn bên trong)];  |I−S| ≤ (b−a)h⁴M₄/180.", "Tính h = (b−a)/N. Đọc trọng số 1, 4, 2, …, 4, 1 theo chỉ số từ 0. M₄ là cận trên của |f⁽⁴⁾|.", "∫₀¹ x² dx, N = 2: S = (0,5/3)(0 + 4×0,25 + 1) = 1/3.", "Cả hai điểm đầu mút đều mang trọng số 1."]
    ]
  },
  {
    id: 5, name: "Giải phương trình", tag: "Lặp & hội tụ", pages: 50, color: "rose", cue: "Đề cho f(x) = 0 và yêu cầu khoanh nghiệm, lập bảng lặp hoặc đạt độ chính xác ε.",
    goal: "Chứng minh khoảng phân ly, thực hiện bốn phương pháp và chọn tiêu chí dừng theo sai số yêu cầu.",
    methods: [
      ["Phân ly nghiệm và chia đôi", "tr. 4–19", "Kiểm tra f liên tục và đổi dấu ở hai đầu để có nghiệm. Tính đơn điệu nghiêm ngặt bảo đảm duy nhất.", "c = (a+b)/2;  sau n lần chia: bₙ−aₙ = (b−a)/2ⁿ.", "Tính f(c). Nếu bằng 0, dừng. Nếu khác 0, giữ nửa còn đổi dấu. Theo slide, lấy đầu mút cho cận bₙ−aₙ. Nếu trả trung điểm của khoảng cuối, cận bằng nửa độ dài.", "f(x)=x²−2 trên [1,2]. c₁ = 1,5 > √2 ⇒ [1,1,5]. c₂ = 1,25 < √2 ⇒ [1,25;1,5].", "Ghi rõ lấy đầu mút hay trung điểm khi tính số lần chia và sai số."],
      ["Lặp đơn", "tr. 20–30", "Đưa về x = φ(x). Kiểm tra φ đưa đoạn vào chính nó và |φ′| ≤ q < 1 trên đoạn.", "xₙ₊₁ = φ(xₙ);  |xₙ−α| ≤ q|xₙ−xₙ₋₁|/(1−q), n ≥ 1.", "Chọn x₀ trong khoảng, lặp rồi dùng cận hậu nghiệm để quyết định dừng. Có thể dùng cận thô qⁿ(b−a).", "x = cos x trên [0,1]: q = sin(1) < 1. Từ x₀ = 0, hai bước đầu cho x₁ = 1, x₂ ≈ 0,540302.", "Kiểm tra tính co trước khi dùng cận hậu nghiệm. Máy tính để radian với cos x."],
      ["Newton tiếp tuyến", "tr. 31–39", "Cách chọn theo slide: kiểm tra f, f′, f″ liên tục, f′ và f″ giữ dấu, f′ khác 0 trên đoạn, rồi chọn đầu mút có f(x₀)f″(x₀) > 0.", "xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ);  |xₙ−α| ≤ |f(xₙ)|/m nếu |f′| ≥ m > 0.", "Tính đồng thời f và f′ ở x hiện tại. Giữ chữ số trung gian và kiểm f′ trước khi chia. Dùng cận dư lượng nếu đề cần bảo đảm sai số.", "f = x²−2 trên [1,2], chọn x₀ = 2. x₁ = 1,5 và x₂ = 17/12 ≈ 1,416667.", "Khi dùng cận dư lượng, xₙ và nghiệm phải nằm trên đoạn dùng để chọn m."],
      ["Dây cung giữ khoảng", "tr. 40–46", "Bắt đầu từ một khoảng đổi dấu. Phương pháp trong slide cập nhật đầu mút theo dấu của f(c).", "c = [a f(b) − b f(a)] / [f(b) − f(a)].", "Nối (a,f(a)) với (b,f(b)), lấy giao điểm với trục hoành, rồi giữ khoảng đổi dấu. Dừng khi tìm được nghiệm đúng hoặc đạt tiêu chí sai số của đề.", "f = x²−2 trên [1,2]: c = (2 + 2)/3 = 4/3, f(c) < 0 ⇒ thay đầu trái bằng 4/3.", "Công thức thu nửa độ dài mỗi bước chỉ áp dụng cho chia đôi."]
    ]
  },
  {
    id: 6, name: "Hệ phương trình", tag: "Ma trận", pages: 26, color: "blue", cue: "Đề cho Ax = f và yêu cầu khử ẩn hoặc lặp trên cả véc-tơ.",
    goal: "Khử Gauss, thử lại nghiệm và tính lặp đồng thời với đúng chuẩn dùng cho cận sai số.",
    methods: [
      ["Khử Gauss", "tr. 4–14", "Với hệ vuông, det(A) ≠ 0 bảo đảm nghiệm duy nhất.", "[A|f] → [U|g];  Rᵢ ← Rᵢ − (aᵢₖ/aₖₖ)Rₖ.", "Khử xuôi từng cột rồi thế ngược từ hàng cuối. Đổi hàng nếu phần tử trụ bằng 0 mà bên dưới còn phần tử khác 0. Thử lại bằng Ax.", "2x + y = 5, x − y = 1. R₂ ← R₂ − R₁/2 cho −1,5y = −1,5, do đó y = 1 và x = 2.", "Thực hiện phép biến đổi trên cả cột vế phải."],
      ["Lặp đơn cho hệ", "tr. 15–25", "Viết x = Bx + g. Có hội tụ với mọi x⁽⁰⁾ nếu q = ‖B‖ trong một chuẩn tương thích nhỏ hơn 1.", "x⁽ᵏ⁺¹⁾ = Bx⁽ᵏ⁾ + g;  ‖x⁽ᵏ⁾−α‖ ≤ q‖x⁽ᵏ⁾−x⁽ᵏ⁻¹⁾‖/(1−q).", "Dùng chuẩn cực đại theo tổng trị tuyệt đối từng hàng, hoặc chuẩn 1 theo tổng từng cột. Dùng chuẩn véc-tơ tương ứng. Tính mọi thành phần mới từ cùng một véc-tơ cũ.", "x = 1 + 0,2y, y = 2 − 0,1x. q∞ = 0,2. Từ (0,0) đến (1,2) rồi (1,4;1,9), cận sau hai bước là 0,2×0,4/0,8 = 0,1.", "Cận tiên nghiệm chuẩn là qᵏ‖x⁽¹⁾−x⁽⁰⁾‖/(1−q). Khi đổi chuẩn, tính lại q và chuẩn véc-tơ."]
    ]
  },
  {
    id: 7, name: "Phương trình vi phân", tag: "Tiến theo bước", pages: 23, color: "lavender", cue: "Biết y′ = f(x,y), điều kiện ban đầu và bước h, cần ước lượng y tại các mốc tiếp theo.",
    goal: "Thiết lập bài toán Cauchy, làm Taylor và Euler bằng tay. Xem RK4 nếu đề cương yêu cầu.",
    methods: [
      ["Chuỗi Taylor", "tr. 6–12", "Dùng khi có thể tính các đạo hàm cần thiết của nghiệm. Chọn bậc theo đề.", "y(x₀+h) ≈ y₀ + hy′₀ + h²y″₀/2! + ⋯;  y″ = fₓ + fᵧ·f.", "Lấy đạo hàm toàn phần theo x, thay (x₀,y₀) vào các hệ số và cộng các số hạng đến bậc yêu cầu.", "y′ = y, y(0)=1. Tại h = 0,1, Taylor bậc 2 cho 1 + 0,1 + 0,01/2 = 1,105.", "Với f phụ thuộc vào y, nhớ hạng fᵧ·y′."],
      ["Euler tiến", "tr. 13–20, 22", "Có bài toán Cauchy và một lưới bước h. Khi nghiệm đủ trơn và f Lipschitz theo y, sai số toàn cục thường bậc O(h) trên đoạn cố định.", "xₙ₊₁ = xₙ + h;  yₙ₊₁ = yₙ + h f(xₙ,yₙ).", "Lập bảng n, xₙ, yₙ, f(xₙ,yₙ). Tính độ dốc ở đầu bước và cộng h lần độ dốc trước khi chuyển hàng.", "y′ = y, y(0)=1, h=0,1. y₁ = 1,1 và y₂ = 1,21.", "Tính f ở đúng cặp (xₙ,yₙ) trước khi cập nhật."],
      ["Runge–Kutta bậc 4 · bổ sung", "tr. 21 chỉ ghi tiêu đề", "Công thức RK4 cổ điển dưới đây để tham khảo khi đề cương yêu cầu. Slide đính kèm chưa cho biết biến thể sẽ dùng.", "k₁=f(x,y); k₂=f(x+h/2,y+hk₁/2); k₃=f(x+h/2,y+hk₂/2); k₄=f(x+h,y+hk₃); y mới = y + h(k₁+2k₂+2k₃+k₄)/6.", "Tính k₁ đến k₄ lần lượt rồi lấy trung bình có trọng số 1–2–2–1. Các k trong quy ước này là độ dốc.", "y′=y, y(0)=1, h=0,1. k lần lượt bằng 1; 1,05; 1,0525; 1,10525. y(0,1) ≈ 1,1051708.", "Nếu tài liệu dùng kᵢ đã nhân h, bỏ thừa số h ngoài tổng."]
    ]
  }
];

const sessions = [
  [
    ["d1-error", 1, 30, 20, "Sai số và quy tròn", "Tự tính sai số tương đối và chữ số đáng tin."],
    ["d1-root", 5, 85, 40, "Khoanh nghiệm và lập bảng lặp", "Làm chia đôi, Newton, lặp đơn và dây cung. Kiểm cận sai số."],
    ["d1-interpolation", 2, 65, 30, "Nội suy từ một bảng", "Dùng cùng một bảng cho Lagrange và Newton sai phân tiến."],
    ["d1-integral", 4, 70, 35, "Đạo hàm, hình thang và Simpson", "Giải hai cách trên cùng một tích phân, so trọng số và sai số."],
    ["d1-recall", "quiz", 45, 15, "Gợi nhớ cuối ngày", "Viết lại công thức từ trí nhớ, sau đó làm trắc nghiệm để tìm lỗ hổng."]
  ],
  [
    ["d2-fit", 3, 55, 30, "Lập hệ bình phương tối thiểu", "Làm mô hình đường thẳng, rồi luyện một phép đổi biến log."],
    ["d2-system", 6, 65, 30, "Gauss và lặp hệ", "Giải một hệ, thế ngược và tính hai bước lặp đồng thời."],
    ["d2-ode", 7, 65, 30, "Taylor và Euler", "Lập bảng tiến theo h. Đọc RK4 nếu đề cương yêu cầu."],
    ["d2-mock", "mock", 60, 45, "Đề thử tự luận", "Đóng công thức. Làm trên giấy, rồi đối chiếu từng lời giải."],
    ["d2-fix", "quiz", 60, 25, "Chữa bài và ôn lần cuối", "Làm lại câu sai sau một quãng nghỉ. Viết một trang điều kiện, công thức và tiêu chí dừng."]
  ]
];

const questions = [
  [1, "Với a = 20 ± 0,1, sai số tương đối theo slide là bao nhiêu?", ["0,5%", "5%", "0,1%"], 0, "δa = 0,1/20 = 0,005, tức 0,5%."],
  [1, "Nếu Δa = 0,004, hàng nhỏ nhất đáng tin theo tiêu chuẩn của slide là hàng nào?", ["Phần nghìn", "Phần trăm", "Phần mười"], 1, "0,004 ≤ 0,005 nhưng lớn hơn 0,0005, nên hàng phần trăm là hàng nhỏ nhất đạt ngưỡng."],
  [1, "Khi u = x − y, cận sai số tuyệt đối có thể chọn là gì?", ["|Δx − Δy|", "Δx × Δy", "Δx + Δy"], 2, "Bất đẳng thức tam giác cho |sai lệch của x − y| ≤ Δx + Δy."],
  [2, "Với các mốc x = 0, 1, 3, nên chọn công thức nào trong slide?", ["Lagrange", "Newton sai phân tiến bước h = 1", "Cả hai công thức đều dùng trực tiếp"], 0, "Các mốc phân biệt nên dùng Lagrange. Khoảng cách 1 và 2 khác nhau."],
  [2, "Với y = 2, 5, 10, sai phân tiến cấp hai đầu bảng bằng bao nhiêu?", ["5", "2", "8"], 1, "Sai phân cấp 1 là 3, 5. Sai phân cấp 2 = 5 − 3 = 2."],
  [2, "Bốn mốc phân biệt xác định duy nhất đa thức nội suy bậc tối đa bao nhiêu?", ["4", "2", "3"], 2, "n + 1 = 4 ⇒ n = 3. Bậc thực tế có thể nhỏ hơn."],
  [3, "Khi khớp y ≈ a + bx, phương trình chính tắc đầu tiên là gì?", ["na + bΣx = Σy", "aΣx + nb = Σy", "na + bΣx² = Σxy"], 0, "Đặt đạo hàm theo a của tổng bình phương phần dư bằng 0."],
  [3, "Để khớp y = axᵇ bằng log, hồi quy tuyến tính giữa cặp biến nào?", ["x và ln y", "ln x và ln y", "ln x và y"], 1, "ln y = ln a + b ln x với x, y dương."],
  [3, "Trong hệ tìm a, b, c của y = a + bx + cx², cần tính lũy thừa cao nhất nào của x?", ["x²", "x³", "x⁴"], 2, "Nhân biểu thức phần dư với x² khi lấy đạo hàm theo c, nên xuất hiện hạng cx⁴."],
  [4, "Bảng có 6 điểm cách đều. Có thể áp dụng Simpson 1/3 ghép trên toàn bảng ngay không?", ["Có, vì 6 chẵn", "Không, vì có 5 khoảng con", "Có, nếu thay h bằng h/2"], 1, "Simpson 1/3 ghép yêu cầu số khoảng con chẵn; 6 điểm tạo 5 khoảng."],
  [4, "Với 4 khoảng con, các trọng số trong ngoặc của Simpson là gì?", ["1, 2, 4, 2, 1", "1, 2, 2, 2, 1", "1, 4, 2, 4, 1"], 2, "Chỉ số lẻ mang trọng số 4, chỉ số chẵn bên trong mang 2."],
  [4, "Hiệu tiến cho f′(2) từ hai giá trị f(2)=4, f(2,1)=4,41 là bao nhiêu?", ["4,1", "0,41", "4,41"], 0, "Lấy (4,41 − 4)/0,1 = 4,1."],
  [5, "Sau 4 lần chia đôi trên đoạn dài 2, khoảng đổi dấu còn dài bao nhiêu?", ["1/16", "1/8", "1/4"], 1, "2/2⁴ = 1/8. Nếu trả trung điểm đoạn này thì cận sai số là 1/16."],
  [5, "Với q = 0,25 và |xₙ − xₙ₋₁| = 0,03, cận hậu nghiệm lặp đơn là gì?", ["0,03", "0,0075", "0,01"], 2, "Lấy 0,25/(1−0,25) × 0,03 = 0,01."],
  [5, "Chọn x₀ cho Newton khi f(x)=x²−2 trên [1,2] theo tiêu chuẩn dấu là gì?", ["2", "1", "Cả 1 và 2 đều thỏa tiêu chuẩn"], 0, "f″ dương trên đoạn; f(2) = 2 dương. Tại 1, f(1) = −1."],
  [6, "Trong bước khử Gauss, thao tác với cột vế phải như thế nào?", ["Giữ nguyên", "Biến đổi cùng hàng với hệ số", "Chỉ biến đổi ở bước thế ngược"], 1, "Phép biến đổi sơ cấp tác động đến cả phương trình, gồm cả vế phải."],
  [6, "Chuẩn cực đại theo hàng của B = [[0, −0,3], [0,2, 0]] là bao nhiêu?", ["0,5", "0,2", "0,3"], 2, "Hai tổng trị tuyệt đối theo hàng là 0,3 và 0,2; lấy lớn nhất."],
  [6, "Ở bước lặp đơn đồng thời, những giá trị nào được dùng để tính x⁽ᵏ⁺¹⁾?", ["Tất cả thành phần ở bước k", "Các thành phần vừa cập nhật trong cùng bước", "Chỉ véc-tơ x⁽⁰⁾"], 0, "Công thức Bx⁽ᵏ⁾ + g dùng cùng một véc-tơ cũ cho mọi thành phần."],
  [7, "Euler tiến dùng độ dốc ở điểm nào trong mỗi bước?", ["Cuối bước", "Đầu bước", "Giữa bước"], 1, "Độ dốc được tính từ cặp hiện tại (xₙ, yₙ)."],
  [7, "Với y′=y, y(0)=1 và h=0,2, Euler cho y(0,4) bằng bao nhiêu?", ["1,4", "1,2", "1,44"], 2, "y₁ = 1 + 0,2×1 = 1,2. y₂ = 1,2 + 0,2×1,2 = 1,44."],
  [7, "Nếu y′ = f(x,y), y″ được tính ra sao?", ["fₓ + fᵧ·f", "fₓ", "fᵧ"], 0, "Quy tắc dây chuyền cho y″ = fₓ + fᵧ·y′ = fₓ + fᵧ·f."]
];

const mock = [
  [1, 1, "Cho r = 4 ± 0,01. Coi π chính xác, tính sai số tương đối và ước lượng sai số tuyệt đối của A = πr².", "δA ≈ 2Δr/r = 0,005 = 0,5%. ΔA ≈ 2πrΔr = 0,08π ≈ 0,25133.", "0,5 điểm cho sai số tương đối, 0,5 điểm cho ước lượng tuyệt đối."],
  [2, 1.5, "Cho các mốc (0,2), (1,3), (2,6). Lập đa thức bằng Newton sai phân tiến và tính P(1,5).", "Δy là 1 và 3, Δ²y₀ = 2. h = 1 nên P(x)=2+x+x(x−1)=2+x². P(1,5)=4,25.", "0,5 điểm bảng sai phân, 0,5 điểm đa thức, 0,5 điểm thay số."],
  [3, 1.5, "Khớp đường y = a + bx qua bộ dữ liệu (0,1), (1,2), (2,2) theo bình phương tối thiểu.", "Σx = 3, Σy = 5, Σx² = 5, Σxy = 6. Hệ 3a+3b=5 và 3a+5b=6 cho b=1/2, a=7/6.", "0,5 điểm tính tổng, 0,5 điểm lập hệ, 0,5 điểm giải."],
  [4, 1.5, "Tính gần đúng ∫₀² x³ dx bằng hình thang ghép và Simpson ghép, N = 4.", "h=0,5; các y lần lượt là 0; 0,125; 1; 3,375; 8. Hình thang cho 0,5(4+0,125+1+3,375)=4,25. Simpson cho (0,5/3)[8+4(0,125+3,375)+2×1]=4.", "0,5 điểm lưới, 0,5 điểm hình thang, 0,5 điểm Simpson."],
  [5, 2, "Với f(x)=x²−3, chứng minh [1,2] phân ly nghiệm. Thực hiện ba lần chia đôi. Lấy trung điểm của khoảng cuối và cho cận sai số.", "f liên tục, tăng nghiêm ngặt, đổi dấu. Các điểm chia là 1,5; 1,75; 1,625. Khoảng cuối [1,625;1,75], trung điểm 1,6875, cận 0,0625.", "0,5 điểm chứng minh, 1 điểm cập nhật khoảng, 0,5 điểm kết quả và cận."],
  [6, 1.5, "Dùng Gauss giải hệ 2x+y=5, 4x+3y=11. Thế ngược để kiểm tra.", "R₂ ← R₂ − 2R₁ cho y=1. Thế ngược được x=2. Kiểm tra 2×2+1=5 và 4×2+3×1=11.", "0,5 điểm khử, 0,5 điểm thế ngược, 0,5 điểm thử nghiệm."],
  [7, 1, "Với y′ = x + y, y(0)=1, dùng Euler với h=0,2 để tính y(0,4).", "Bước 1: y₁=1+0,2(0+1)=1,2. Bước 2: y₂=1,2+0,2(0,2+1,2)=1,48.", "Mỗi bước đúng được 0,5 điểm."]
];
