// Define Chapter enum here as the single source of truth.
export enum Chapter {
  THERMAL_PHYSICS = 'Vật lí Nhiệt',
  IDEAL_GAS = 'Khí lí tưởng',
  MAGNETIC_FIELD = 'Từ trường',
  NUCLEAR_PHYSICS = 'Vật lí Hạt nhân',
}

export const LOCAL_STORAGE_KEYS = {
    STUDENT_ACCOUNTS: 'physicsPro_studentAccounts',
    EXAMS: 'physicsPro_exams',
    SUBMISSIONS: 'physicsPro_submissions',
    QUESTIONS: 'physicsPro_questions',
};


export const CHAPTER_CONTENT: { [key in Chapter]: { title: string; content: string; applicationExercise: string; } } = {
  [Chapter.THERMAL_PHYSICS]: {
    title: 'Chương I: Vật lí Nhiệt',
    content: `
# Tổng quan về Vật lí Nhiệt
Vật lí nhiệt là một nhánh của vật lí học nghiên cứu về nhiệt độ, nhiệt năng, và các hiện tượng liên quan đến sự truyền và biến đổi năng lượng dưới dạng nhiệt.

## 1. Nội năng và sự biến thiên nội năng
- **Nội năng (U):** Là tổng động năng của chuyển động hỗn loạn của các phân tử và thế năng tương tác giữa chúng.
- **Biến thiên nội năng (ΔU):** Nội năng của một hệ có thể biến thiên bằng hai cách: thực hiện công (A) và truyền nhiệt (Q).
- **Công thức:** **ΔU = A + Q**
- **Quy ước dấu:**
    - Q > 0: Hệ nhận nhiệt lượng.
    - Q < 0: Hệ truyền nhiệt lượng.
    - A > 0: Hệ nhận công.
    - A < 0: Hệ thực hiện công.

## 2. Các nguyên lí của nhiệt động lực học
- **Nguyên lí I (Định luật bảo toàn năng lượng):** Độ biến thiên nội năng của một hệ bằng tổng công và nhiệt lượng mà hệ nhận được. Đây chính là công thức **ΔU = A + Q**.
- **Nguyên lí II:**
    - **Cách phát biểu của Clau-di-út:** Nhiệt không thể tự truyền từ một vật lạnh hơn sang một vật nóng hơn.
    - **Cách phát biểu của Các-nô:** Động cơ nhiệt không thể chuyển hóa tất cả nhiệt lượng nhận được thành công cơ học.

## 3. Các quá trình biến đổi trạng thái của khí lí tưởng
- **Quá trình đẳng tích (V = const):** ΔU = Q (vì A = 0).
- **Quá trình đẳng áp (p = const):** ΔU = Q - A, với A = pΔV.
- **Quá trình đẳng nhiệt (T = const):** ΔU = 0, suy ra Q = -A.

## Bài tập điền vào chỗ trống
Nội năng của một vật là tổng [FILL_IN_THE_BLANK:"động năng"] và [FILL_IN_THE_BLANK:"thế năng"] của các phân tử cấu tạo nên vật.
Theo nguyên lí I, độ biến thiên nội năng của hệ bằng tổng [FILL_IN_THE_BLANK:"công"] và [FILL_IN_THE_BLANK:"nhiệt lượng"] mà hệ nhận được.
`,
    applicationExercise: 'Một thanh kim loại và một thanh gỗ có cùng kích thước được để trong phòng ở nhiệt độ 25°C. Khi chạm tay vào, tại sao ta cảm thấy thanh kim loại lạnh hơn thanh gỗ?'
  },
  [Chapter.IDEAL_GAS]: {
    title: 'Chương II: Khí lí tưởng',
    content: `
# Thuyết động học phân tử chất khí
- Chất khí được cấu tạo từ các phân tử có kích thước rất nhỏ so với khoảng cách giữa chúng.
- Các phân tử chuyển động hỗn loạn, không ngừng.
- Khi chuyển động, các phân tử va chạm vào nhau và vào thành bình, gây ra áp suất.

# Khí lí tưởng
Khí lí tưởng là một mô hình lí thuyết trong đó các phân tử khí được coi là các chất điểm không có thể tích và không tương tác với nhau, trừ các va chạm đàn hồi.

## Phương trình trạng thái khí lí tưởng
Phương trình Clapeyron-Mendeleev mô tả mối liên hệ giữa áp suất (P), thể tích (V), số mol (n) và nhiệt độ tuyệt đối (T) của một khối khí lí tưởng:
**PV = nRT**
Trong đó:
- P: Áp suất (Pa)
- V: Thể tích (m³)
- n: Số mol (mol)
- R: Hằng số khí lí tưởng (R ≈ 8.31 J/mol·K)
- T: Nhiệt độ tuyệt đối (K), với T(K) = t(°C) + 273.15

## Bài tập điền vào chỗ trống
Trong phương trình trạng thái khí lí tưởng, T là nhiệt độ tuyệt đối, được đo bằng đơn vị [FILL_IN_THE_BLANK:"Kelvin"].
Khi các phân tử khí va chạm vào thành bình, chúng gây ra [FILL_IN_THE_BLANK:"áp suất"] lên thành bình.
`,
    applicationExercise: 'Tại sao lốp xe ô tô không nên được bơm quá căng, đặc biệt là vào những ngày hè nóng nực? Giải thích dựa trên phương trình trạng thái khí lí tưởng.'
  },
  [Chapter.MAGNETIC_FIELD]: {
    title: 'Chương III: Từ trường',
    content: `
# Từ trường
Từ trường là một dạng vật chất tồn tại trong không gian mà biểu hiện là sự xuất hiện của lực từ tác dụng lên một nam châm hay một dòng điện đặt trong nó.

## 1. Cảm ứng từ (B)
- Là đại lượng vật lí đặc trưng cho từ trường về phương diện tác dụng lực từ.
- Đơn vị: Tesla (T).
- **Từ trường của dòng điện thẳng dài:** Độ lớn cảm ứng từ tại điểm M cách dòng điện một khoảng r là:
**B = 2.10⁻⁷ * (I/r)**
- **Quy tắc nắm tay phải:** Dùng để xác định chiều của đường sức từ (hay chiều của véc-tơ cảm ứng từ B).

## 2. Lực từ
- **Lực từ tác dụng lên đoạn dây dẫn mang dòng điện:**
**F = IBlsin(α)**
- **Quy tắc bàn tay trái:** Dùng để xác định chiều của lực từ tác dụng lên đoạn dây dẫn.

## 3. Lực Lorentz
Lực từ tác dụng lên một hạt điện tích q chuyển động với vận tốc v trong một từ trường B được gọi là lực Lorentz:
- Véc-tơ: **F = q(v x B)**
- Độ lớn: **f = |q|vBsin(α)**
Trong đó α là góc hợp bởi véc-tơ vận tốc và véc-tơ cảm ứng từ.

## Bài tập điền vào chỗ trống
Lực từ tác dụng lên một đoạn dây dẫn có dòng điện chạy qua đặt trong từ trường được xác định theo quy tắc [FILL_IN_THE_BLANK:"bàn tay trái"].
Độ lớn của cảm ứng từ do dòng điện thẳng dài gây ra tại một điểm tỉ lệ thuận với [FILL_IN_THE_BLANK:"cường độ dòng điện"] và tỉ lệ nghịch với khoảng cách từ điểm đó đến dây dẫn.
`,
    applicationExercise: 'Một máy bay bay theo phương ngang ở vùng có từ trường Trái Đất. Giả sử cảm ứng từ của Trái Đất có phương thẳng đứng, hướng xuống dưới. Hai đầu cánh máy bay sẽ xuất hiện hiệu điện thế. Tại sao lại như vậy và đầu cánh nào sẽ có điện thế cao hơn?'
  },
  [Chapter.NUCLEAR_PHYSICS]: {
    title: 'Chương IV: Vật lí Hạt nhân',
    content: `
# 1. Cấu tạo hạt nhân
- Hạt nhân được cấu tạo từ các nucleon, gồm 2 loại: proton (mang điện tích +e) và neutron (không mang điện).
- **Số khối (A):** Tổng số nucleon trong hạt nhân. A = Z + N.
- **Số hiệu nguyên tử (Z):** Số proton trong hạt nhân.
- **Số neutron (N):** N = A - Z.
- **Đồng vị:** Các hạt nhân có cùng số Z nhưng khác số N.

# 2. Độ hụt khối và năng lượng liên kết
- **Độ hụt khối (Δm):** Là độ chênh lệch giữa tổng khối lượng các nucleon tạo thành hạt nhân và khối lượng của hạt nhân đó.
**Δm = [Z.m_p + (A-Z).m_n] - m_X**
- **Năng lượng liên kết (W_lk):** Là năng lượng tối thiểu cần cung cấp để tách các nucleon ra khỏi hạt nhân.
**W_lk = Δm.c²**

# 3. Phóng xạ
Phóng xạ là quá trình hạt nhân không bền tự động phân rã, phát ra các tia phóng xạ và biến đổi thành hạt nhân khác.
- **Phóng xạ alpha (α):** Là dòng hạt nhân Heli (⁴₂He).
- **Phóng xạ beta (β⁻, β⁺):** Là dòng electron (β⁻) hoặc positron (β⁺).
- **Phóng xạ gamma (γ):** Là sóng điện từ có bước sóng rất ngắn, không mang điện.
- **Định luật phóng xạ:** Số hạt nhân chưa phân rã còn lại sau thời gian t được tính bằng công thức:
**N(t) = N₀ * e^(-λt)**

## Bài tập điền vào chỗ trống
Phản ứng [FILL_IN_THE_BLANK:"nhiệt hạch"] là nguồn năng lượng của Mặt Trời.
Năng lượng liên kết của một hạt nhân được tính bằng tích của [FILL_IN_THE_BLANK:"độ hụt khối"] và c².
`,
    applicationExercise: 'Trong một nhà máy điện hạt nhân, tại sao các thanh điều khiển (thường làm bằng Cadmium hoặc Boron) lại quan trọng trong việc kiểm soát phản ứng phân hạch dây chuyền?'
  },
};