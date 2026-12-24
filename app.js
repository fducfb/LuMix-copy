/* =====================================================================
   LuMix Mirror — Gương phản chiếu hiểu bài & AI hỏi ngược (Socratic)
   Pure HTML/CSS/JS MVP matching the Hackathon proposal.
   ===================================================================== */

const FILLER_WORDS = [
  'ừm', 'ừ', 'ờ', 'ờm', 'à', 'ầm', 'ơ', 'ơi là', 'kiểu là', 'kiểu như', 'thì là', 'nói chung là'
];

const BASELINE_PRESETS = {
  fluent: { fillerPerMin: 2.5, avgPauseSec: 1.1, wpm: 138, label: 'Trôi chảy' },
  hesitant: { fillerPerMin: 7.0, avgPauseSec: 2.4, wpm: 98, label: 'Hay ngập ngừng' },
};

const PARENT_ASSIST_GRADES = new Set(['grade-1-5', 'grade-6', 'grade-7']);

const TOPICS = {
  'nguvan6-demen': {
    id: 'nguvan6-demen',
    title: 'Ngữ văn 6 (Tập 1 — KNTT) · Bài học đường đời đầu tiên',
    modelAnswer:
      'Trong “Bài học đường đời đầu tiên” (trích Dế Mèn phiêu lưu kí – Tô Hoài), Dế Mèn vốn khỏe mạnh nhưng kiêu căng, hay trêu chọc kẻ yếu. Vì trò đùa dại dột với chị Cốc, Dế Mèn gián tiếp gây ra cái chết thương tâm của Dế Choắt. Từ đó, Dế Mèn ân hận và rút ra bài học: ở đời không nên hung hăng, kiêu ngạo, sống ích kỷ; phải biết tôn trọng, yêu thương và suy nghĩ trước khi hành động.',
    mirrorPrompt:
      'Hãy tự kể và giải thích bằng lời của bạn: <strong>Vì sao Dế Mèn phải ân hận sau cái chết của Dế Choắt, và bài học đường đời đầu tiên em rút ra là gì?</strong>',
    openingQuestion:
      'Trong truyện “Bài học đường đời đầu tiên” (Ngữ văn 6, tập 1), theo em vì sao Dế Mèn lại gây ra cái chết cho Dế Choắt và em học được bài học gì từ lỗi lầm đó?',
    openingHint:
      'Em thử nghĩ về 3 ý: tính cách lúc đầu của Dế Mèn, hành động trêu chị Cốc, và lời khuyên Dế Choắt để lại.',
    quickReplies: [
      'Dế Mèn kiêu căng, trêu chị Cốc rồi chạy trốn khiến Dế Choắt bị đánh oan',
      'Em rút ra bài học không nên hung hăng, phải biết yêu thương người yếu thế',
      'Em chưa nhớ rõ nguyên nhân vì sao Dế Mèn lại ân hận',
    ],
    concepts: [
      {
        id: 'trait',
        label: 'Dế Mèn khỏe mạnh nhưng kiêu căng, xốc nổi',
        keywords: ['kiêu căng', 'hung hăng', 'xốc nổi', 'tự kiêu', 'ngạo mạn', 'chảnh', 'coi thường', 'khỏe mạnh'],
        followUp:
          'Rất đúng! Dế Mèn lúc đầu rất kiêu căng. Vậy em nghĩ tính cách đó đã dẫn Dế Mèn làm hành động dại dột nào với chị Cốc?',
        hint: 'Nhớ lại trò đùa khi Dế Mèn cất tiếng hát trêu chị Cốc bên bờ đầm.',
        gapLabel: 'Chưa nêu rõ tính cách kiêu căng, xốc nổi ban đầu của Dế Mèn',
      },
      {
        id: 'action',
        label: 'Trêu chị Cốc rồi chui vào hang, khiến Dế Choắt chịu vạ lây',
        keywords: ['chị cốc', 'trêu', 'chui vào hang', 'trốn', 'dế choắt', 'vạ lây', 'oan', 'bị đánh', 'chết'],
        followUp:
          'Đúng rồi! Thử hỏi ngược nhé: nếu lúc chị Cốc nổi giận, Dế Mèn dũng cảm bước ra nhận lỗi thay vì trốn trong hang, câu chuyện sẽ khác thế nào?',
        hint: 'Nghĩ về việc dám chịu trách nhiệm với việc mình làm.',
        gapLabel: 'Chưa kể rõ sự việc trêu chị Cốc làm Dế Choắt bị oan',
      },
      {
        id: 'remorse',
        label: 'Dế Mèn ân hận, day dứt khi nghe lời dặn của Dế Choắt',
        keywords: ['ân hận', 'hối hận', 'day dứt', 'thương', 'buồn', 'khóc', 'lời khuyên', 'lời dặn'],
        followUp:
          'Hay lắm! Vậy câu hỏi quan trọng nhất là: sau nỗi ân hận đó, Dế Mèn (và cả chúng ta) rút ra bài học đường đời nào cho bản thân?',
        hint: 'Lời dặn cuối cùng của Dế Choắt: “Ở đời mà có thói hung hăng bậy bạ...”',
        gapLabel: 'Chưa nói đến cảm xúc ân hận, hối lỗi của Dế Mèn',
      },
      {
        id: 'lesson',
        label: 'Bài học: khiêm tốn, suy nghĩ trước khi làm, yêu thương bạn bè',
        keywords: ['bài học', 'khiêm tốn', 'suy nghĩ', 'trách nhiệm', 'yêu thương', 'giúp đỡ', 'tôn trọng', 'không bắt nạt'],
        followUp:
          'Tuyệt vời! Em đã nắm gần như trọn vẹn bài học rồi. Em có muốn liên hệ một ví dụ nhỏ trong lớp học của mình không?',
        hint: 'Ví dụ: không trêu chọc bạn yếu hơn, biết nhận lỗi khi làm sai.',
        gapLabel: 'Chưa rút ra bài học khiêm tốn & biết nghĩ cho người khác',
      },
    ],
    demoAttempt1: {
      text: 'Trong bài học đường đời đầu tiên thì [2.6s] ừm Dế Mèn rất khỏe nhưng mà hơi kiêu căng. Sau đó Dế Mèn trêu chị Cốc rồi [3.5s] à… chạy trốn vào hang làm Dế Choắt bị chết oan. Còn chỗ [2.9s] ờ… bài học rút ra thì em nhớ là phải sống tốt hơn thôi ạ.',
      durationSec: 22,
      fillerCount: 4,
      pauses: [2.6, 3.5, 2.9],
      weakConcept: 'Chưa nêu rõ bài học khiêm tốn, dám chịu trách nhiệm và suy nghĩ trước khi hành động',
    },
    demoAttempt2: {
      text: 'Dế Mèn ban đầu khỏe mạnh nhưng kiêu căng, vì trò đùa trêu chị Cốc rồi trốn vào hang mà gián tiếp khiến Dế Choắt bị đánh oan. Sau đó Dế Mèn rất ân hận [1.3s] và rút ra bài học đường đời: không nên hung hăng, phải khiêm tốn, suy nghĩ trước khi làm và biết yêu thương, giúp đỡ người yếu thế.',
      durationSec: 21,
      fillerCount: 0,
      pauses: [1.3],
      weakConcept: null,
    },
  },
  'nguvan6-batnat': {
    id: 'nguvan6-batnat',
    title: 'Ngữ văn 6 (Tập 1 — KNTT) · Bài thơ “Bắt nạt”',
    modelAnswer:
      'Bài thơ “Bắt nạt” của Nguyễn Thế Hoàng Linh gửi gắm thông điệp nhẹ nhàng mà sâu sắc: bắt nạt là hành vi xấu xí, yếu đuối và không đáng làm. Tác giả khuyên chúng ta nên yêu thương, bảo vệ bạn yếu hơn và thay vì bắt nạt hãy chọn những điều vui vẻ, tử tế như học hát, nhảy hip-hop hay ăn mù tạt.',
    mirrorPrompt:
      'Hãy nói lại bằng lời của em: <strong>Vì sao nhà thơ nói “Bắt nạt rất hôi” và khuyên không nên bắt nạt ai?</strong>',
    openingQuestion:
      'Trong bài thơ “Bắt nạt” (Ngữ văn 6, tập 1), theo em tại sao tác giả lại gọi hành vi bắt nạt là “rất hôi”, “yếu đuối” và khuyên chúng ta làm điều gì khác?',
    openingHint:
      'Em nghĩ xem: người đi bắt nạt người khác có thật sự mạnh mẽ không, hay là đang thiếu sự tự tin?',
    quickReplies: [
      'Vì bắt nạt là việc xấu, không phải hành động của người mạnh mẽ',
      'Thay vì bắt nạt hãy yêu thương, bảo vệ bạn và làm điều vui vẻ',
      'Em chưa rõ ý nghĩa của câu “đừng bắt nạt” trong bài',
    ],
    concepts: [
      {
        id: 'bad',
        label: 'Bắt nạt là hành vi xấu, khiến người khác tổn thương',
        keywords: ['xấu', 'hôi', 'tổn thương', 'đau', 'sợ', 'sai'],
        followUp:
          'Chuẩn luôn! Vậy theo em, một người hay đi bắt nạt người khác có thực sự mạnh mẽ không?',
        hint: 'Thử đối chiếu với người biết kiềm chế và giúp đỡ bạn bè.',
        gapLabel: 'Chưa giải thích vì sao bắt nạt là hành vi xấu, đáng chê',
      },
      {
        id: 'weakness',
        label: 'Người bắt nạt thực ra là người yếu đuối, thiếu tự tin',
        keywords: ['yếu đuối', 'hèn', 'nhát', 'không mạnh', 'tự ti'],
        followUp:
          'Rất sâu sắc! Nếu thấy một bạn trong lớp bị bắt nạt, em nghĩ mình nên làm gì để vừa an toàn vừa đúng đắn?',
        hint: 'Gợi ý: lên tiếng bảo vệ đúng cách hoặc báo cho thầy cô, bố mẹ.',
        gapLabel: 'Chưa nhận ra bắt nạt thể hiện sự yếu đuối',
      },
      {
        id: 'kindness',
        label: 'Thay thế bằng niềm vui lành mạnh và sự yêu thương',
        keywords: ['yêu thương', 'bảo vệ', 'vui', 'tử tế', 'hát', 'giúp đỡ', 'chia sẻ'],
        followUp:
          'Hay quá! Em đã nắm rõ tinh thần bài thơ. Em có thể tóm tắt ngắn gọn thông điệp gửi đến các bạn học sinh không?',
        hint: 'Gợi ý: xây dựng tình bạn an toàn, vui vẻ và tôn trọng nhau.',
        gapLabel: 'Chưa nêu cách thay thế bằng yêu thương, việc vui vẻ',
      },
    ],
    demoAttempt1: {
      text: 'Theo em thì bài thơ Bắt nạt nói rằng [2.7s] ừm không nên bắt nạt ai cả vì nó rất xấu. Nhưng mà [3.4s] à… tại sao người bắt nạt lại gọi là yếu đuối thì em hơi khó giải thích.',
      durationSec: 18,
      fillerCount: 3,
      pauses: [2.7, 3.4],
      weakConcept: 'Lý giải vì sao bắt nạt lại là biểu hiện của sự yếu đuối',
    },
    demoAttempt2: {
      text: 'Bắt nạt là hành vi xấu làm bạn khác tổn thương. Thực ra người đi bắt nạt không hề mạnh mẽ mà rất yếu đuối [1.2s] nên tác giả khuyên chúng ta hãy yêu thương, bảo vệ bạn và chọn những hoạt động vui vẻ, tử tế hơn.',
      durationSec: 17,
      fillerCount: 0,
      pauses: [1.2],
      weakConcept: null,
    },
  },
  hcm: {
    id: 'hcm',
    title: 'Tư tưởng Hồ Chí Minh — Đại đoàn kết toàn dân tộc',
    modelAnswer:
      'Đại đoàn kết toàn dân tộc là vấn đề chiến lược lâu dài, quyết định thành công của cách mạng, lấy liên minh công – nông – trí làm nền tảng nòng cốt. Ta cần “đoàn kết có nguyên tắc” trên cơ sở lợi ích tối cao của dân tộc (cầu đồng tồn dị), tuyệt đối không thỏa hiệp một chiều vô điều kiện.',
    mirrorPrompt:
      'Hãy tự giải thích bằng lời của bạn: “Đại đoàn kết toàn dân tộc” khác gì với “thỏa hiệp một chiều”, và vì sao cần giữ vững nguyên tắc khi tập hợp lực lượng?',
    openingQuestion:
      'Theo bạn, trong tư tưởng Hồ Chí Minh, “đại đoàn kết toàn dân tộc” có phải là tập hợp tất cả mọi người bằng cách nhượng bộ mọi quan điểm để không ai mất lòng không? Vì sao?',
    openingHint:
      'Thử nghĩ xem: nếu nhượng bộ vô điều kiện thì có còn mục tiêu chung của độc lập dân tộc không?',
    quickReplies: [
      'Là gom tất cả mọi người lại, càng đông càng tốt',
      'Phải đoàn kết có nguyên tắc, không thỏa hiệp một chiều',
      'Em chưa rõ khác nhau ở chỗ nào giữa đoàn kết và thỏa hiệp',
    ],
    concepts: [
      {
        id: 'foundation',
        label: 'Đoàn kết là chiến lược lâu dài, không phải thủ đoạn tạm thời',
        keywords: ['chiến lược', 'lâu dài', 'xuyên suốt', 'quyết định thành công', 'sống còn'],
        followUp:
          'Bạn nói đúng hướng! Giờ thử đổi giả thiết nhé: nếu chỉ cần đoàn kết trong lúc có chiến tranh, hết khó khăn rồi thôi — thì quan điểm đó lệch ở điểm nào so với tư tưởng Hồ Chí Minh?',
        hint: 'Nghĩ về cụm từ “vấn đề chiến lược, quyết định thành công của cách mạng”.',
        gapLabel: 'Chưa nhấn mạnh tính chiến lược lâu dài',
      },
      {
        id: 'principle',
        label: 'Phân biệt “đoàn kết có nguyên tắc” vs “thỏa hiệp một chiều”',
        keywords: ['nguyên tắc', 'thỏa hiệp', 'một chiều', 'mục tiêu chung', 'lợi ích tối cao', 'độc lập'],
        followUp:
          'Tốt lắm! Nhưng hãy kiểm tra kỹ hơn: nếu có một nhóm sẵn sàng tham gia liên minh nhưng đòi bỏ mục tiêu độc lập dân tộc, ta nên xử lý thế nào? Khi đó “cầu đồng tồn dị” hoạt động ra sao?',
        hint: '“Cầu đồng tồn dị”: tìm điểm tương đồng về lợi ích dân tộc, chấp nhận khác biệt nhỏ nhưng không bỏ nguyên tắc cốt lõi.',
        gapLabel: 'Dễ nhầm lẫn “đoàn kết có nguyên tắc” và “thỏa hiệp một chiều”',
      },
      {
        id: 'core',
        label: 'Nền tảng nòng cốt là liên minh công - nông - trí thức',
        keywords: ['công nông', 'công nhân', 'nông dân', 'trí thức', 'nòng cốt', 'nền tảng'],
        followUp:
          'Đúng rồi! Vậy câu hỏi ngược lại: nếu đại đoàn kết là đoàn kết *toàn dân*, tại sao vẫn phải xác định một khối nền tảng nòng cốt là liên minh công – nông – trí?',
        hint: 'Hãy nghĩ về vai trò “xương sống” để mặt trận rộng rãi không bị tan rã khi có biến động.',
        gapLabel: 'Chưa làm rõ vai trò nòng cốt của liên minh công - nông - trí',
      },
      {
        id: 'inclusion',
        label: 'Cầu đồng tồn dị & bao dung với người từng lầm đường',
        keywords: ['cầu đồng', 'tồn dị', 'khoan dung', 'lầm đường', 'đối thoại', 'tôn trọng'],
        followUp:
          'Xuất sắc! Bạn đã nối được gần đủ các ý lõi. Hãy chốt một câu ngắn gọn: theo bạn, điều gì giữ cho sự bao dung không biến thành buông lỏng nguyên tắc?',
        hint: 'Gợi nhớ: lấy lợi ích chung của đất nước và nhân dân làm điểm quy tụ.',
        gapLabel: 'Chưa giải thích cách giữ nguyên tắc khi khoan dung, mở rộng',
      },
    ],
    demoAttempt1: {
      text: 'À thì… theo tư tưởng Hồ Chí Minh, đại đoàn kết toàn dân tộc là vấn đề [2.8s] ừm… chiến lược lâu dài chứ không phải kiểu là tạm thời. Nền tảng là liên minh công nhân, nông dân và trí thức. Nhưng mà chỗ [3.6s] ờ… đoàn kết có nguyên tắc với [2.9s] ừm thỏa hiệp một chiều thì… à em vẫn chưa phân biệt rõ lắm, chắc là mình cứ nhượng bộ để giữ hòa khí.',
      durationSec: 28,
      fillerCount: 5,
      pauses: [2.8, 3.6, 2.9],
      weakConcept: 'Phân biệt “đoàn kết có nguyên tắc” và “thỏa hiệp một chiều”',
    },
    demoAttempt2: {
      text: 'Theo tư tưởng Hồ Chí Minh, đại đoàn kết toàn dân tộc là chiến lược lâu dài, lấy liên minh công – nông – trí làm nòng cốt. Điểm quan trọng là [1.4s] đoàn kết có nguyên tắc nghĩa là lấy lợi ích chung và độc lập dân tộc làm điểm quy tụ; khác với thỏa hiệp một chiều là nhượng bộ vô điều kiện [1.2s] làm mất mục tiêu cốt lõi. Vì vậy ta cầu đồng tồn dị nhưng vẫn giữ vững nguyên tắc.',
      durationSec: 27,
      fillerCount: 1,
      pauses: [1.4, 1.2],
      weakConcept: null,
    },
  },
  'supply-demand': {
    id: 'supply-demand',
    title: 'Kinh tế vi mô — Quy luật Cung và Cầu',
    modelAnswer:
      'Giá của chính hàng hóa thay đổi chỉ làm lượng cầu đổi và di chuyển dọc theo đường cầu. Các yếu tố ngoài giá (thu nhập, thị hiếu, giá hàng thay thế) đổi sẽ làm dịch chuyển cả đường cầu (sang trái hoặc phải). Khi thị trường có dư thừa/khan hiếm, giá sẽ tự điều chỉnh về điểm cân bằng nếu không bị áp đặt giá trần/sàn.',
    mirrorPrompt:
      'Hãy tự giải thích bằng lời của bạn: sự khác nhau giữa “di chuyển dọc đường cầu” và “dịch chuyển cả đường cầu”, kèm 1 ví dụ thực tế.',
    openingQuestion:
      'Nếu giá trà sữa tăng từ 30.000đ lên 45.000đ làm bạn uống ít lại, theo bạn điều đó làm *cả đường cầu dịch chuyển sang trái* hay chỉ *di chuyển dọc theo đường cầu*?',
    openingHint:
      'Phân biệt yếu tố “giá của chính hàng hóa đó” với “các yếu tố ngoài giá” (thu nhập, thị hiếu, giá hàng thay thế).',
    quickReplies: [
      'Cả đường cầu dịch chuyển sang trái',
      'Chỉ di chuyển dọc theo đường cầu',
      'Em hay bị nhầm hai khái niệm này',
    ],
    concepts: [
      {
        id: 'movement',
        label: 'Giá của chính hàng hóa đổi → di chuyển dọc đường cầu',
        keywords: ['di chuyển dọc', 'giá của chính', 'lượng cầu', 'không dịch chuyển'],
        followUp:
          'Chuẩn! Vậy nếu giá trà sữa *không đổi*, nhưng bỗng nhiên thu nhập sinh viên tăng gấp đôi, chuyện gì xảy ra với đường cầu?',
        hint: 'Thu nhập là yếu tố ngoài giá → thay đổi mức cầu ở mọi mức giá.',
        gapLabel: 'Nhầm lẫn giữa “thay đổi lượng cầu” và “thay đổi cầu”',
      },
      {
        id: 'shift',
        label: 'Yếu tố ngoài giá đổi → dịch chuyển cả đường cầu',
        keywords: ['dịch chuyển', 'thu nhập', 'thị hiếu', 'hàng thay thế', 'ngoài giá'],
        followUp:
          'Rất tốt! Thử đổi giả thiết: nếu giá cà phê giảm mạnh (cà phê là đồ uống thay thế cho trà sữa), đường cầu trà sữa dịch sang hướng nào?',
        hint: 'Người dùng chuyển sang uống cà phê rẻ hơn → nhu cầu trà sữa giảm ở mọi mức giá.',
        gapLabel: 'Chưa nối được tác động của hàng hóa thay thế',
      },
      {
        id: 'equilibrium',
        label: 'Cơ chế tự điều chỉnh về giá cân bằng khi dư thừa / khan hiếm',
        keywords: ['cân bằng', 'dư thừa', 'khan hiếm', 'tự điều chỉnh', 'cung bằng cầu'],
        followUp:
          'Hay lắm! Nếu nhà nước đặt giá trần thấp hơn giá cân bằng, thị trường sẽ xuất hiện dư thừa hay khan hiếm?',
        hint: 'Giá thấp làm người mua muốn nhiều hơn nhưng người bán không muốn bán nhiều.',
        gapLabel: 'Chưa hiểu rõ tình trạng thiếu hụt khi áp giá trần',
      },
    ],
    demoAttempt1: {
      text: 'Khi giá trà sữa tăng thì [2.6s] ừm lượng cầu giảm nên nó di chuyển dọc đường cầu. Còn nếu… [3.4s] à thu nhập tăng hoặc giá cà phê đổi thì nó [2.7s] ờ kiểu là dịch chuyển đường cầu… nhưng mà em hay quên hướng trái phải khi nói về hàng thay thế.',
      durationSec: 23,
      fillerCount: 4,
      pauses: [2.6, 3.4, 2.7],
      weakConcept: 'Hướng dịch chuyển đường cầu khi giá hàng thay thế đổi',
    },
    demoAttempt2: {
      text: 'Giá của chính trà sữa thay đổi chỉ làm di chuyển dọc theo đường cầu, tức là đổi lượng cầu. Còn yếu tố ngoài giá như thu nhập hay giá cà phê giảm [1.3s] sẽ làm dịch chuyển cả đường cầu; cụ thể cà phê rẻ hơn khiến đường cầu trà sữa dịch sang trái ở mọi mức giá.',
      durationSec: 22,
      fillerCount: 0,
      pauses: [1.3],
      weakConcept: null,
    },
  },
};

// State
const state = {
  topicId: 'nguvan6-demen',
  gradeLevel: 'grade-6',
  customTopic: null,
  activeTab: 'socratic',
  messages: [],
  mastered: new Set(),
  gaps: [],
  conceptStatus: {}, // id ý -> 'correct' | 'partial' | 'wrong' (AI đã kiểm tra)
  chatSession: 0,
  chatBusy: false,
  accuracyPct: 0,
  sessionStopped: false,
  baseline: { ...BASELINE_PRESETS.hesitant },
  baselineConfigured: false,
  mirrorMode: 'camera', // 'camera' | 'audio'
  mediaStream: null,
  mediaRecorder: null,
  recordedChunks: [],
  recordedBlobUrl: null,
  isRecording: false,
  recStartMs: 0,
  recTimerId: null,
  lastSpeechMs: 0,
  pauses: [],
  liveTranscript: '',
  liveFillerCount: 0,
  recognition: null,
  chatRecognition: null,
  audioCtx: null,
  analyser: null,
  waveRaf: null,
  attempts: [],
  aiEvaluations: [],
  activeEvaluationId: null,
  lastAudioBlob: null,
  audioRecorder: null,
  audioChunks: [],
  mirrorCanvas: null,
  mirrorRafId: null,
  mirrorStream: null,
  aiProxyUrl: '',
  geminiApiKey: '',
};

// DOM helper
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function getCurrentTopic() {
  if (state.topicId === 'custom' && state.customTopic) return state.customTopic;
  return TOPICS[state.topicId] || TOPICS.hcm;
}

/* ==================== INITIALIZATION ==================== */
function init() {
  loadPersistedState();
  bindEvents();
  updateBaselineUI();
  updateParentAdviceUI();
  loadTopic(state.topicId, true);
}

function loadPersistedState() {
  try {
    const savedBase = localStorage.getItem('lumix_baseline');
    if (savedBase) {
      state.baseline = JSON.parse(savedBase);
      state.baselineConfigured = true;
    }
    const savedGrade = localStorage.getItem('lumix_grade');
    if (savedGrade) {
      state.gradeLevel = savedGrade;
      const gSel = $('#grade-select');
      if (gSel) gSel.value = savedGrade;
    }
    const savedAttempts = localStorage.getItem('lumix_attempts');
    if (savedAttempts) {
      state.attempts = JSON.parse(savedAttempts);
      renderHistory();
    }
    const savedEvals = localStorage.getItem('lumix_ai_evaluations');
    if (savedEvals) {
      state.aiEvaluations = JSON.parse(savedEvals);
    }
    const savedProxy = localStorage.getItem('lumix_ai_proxy_url');
    if (savedProxy) state.aiProxyUrl = savedProxy;
    // API key is ONLY stored in sessionStorage (never localStorage or source code)
    const sessionKey = sessionStorage.getItem('lumix_gemini_key_session');
    if (sessionKey) state.geminiApiKey = sessionKey;
  } catch (_) {}
  updateAiConfigStatusUI();
}

function persistState() {
  try {
    if (state.baselineConfigured) {
      localStorage.setItem('lumix_baseline', JSON.stringify(state.baseline));
    }
    localStorage.setItem('lumix_grade', state.gradeLevel);
    localStorage.setItem('lumix_attempts', JSON.stringify(state.attempts.slice(0, 12)));
    localStorage.setItem('lumix_ai_evaluations', JSON.stringify(state.aiEvaluations.slice(0, 12)));
    if (state.aiProxyUrl) {
      localStorage.setItem('lumix_ai_proxy_url', state.aiProxyUrl);
    } else {
      localStorage.removeItem('lumix_ai_proxy_url');
    }
  } catch (_) {}
}

function updateAiConfigStatusUI() {
  const el = $('#ai-config-status');
  if (!el) return;
  if (state.aiProxyUrl) {
    el.textContent = 'Trạng thái: Đang dùng Backend Proxy bảo mật (Gemini 2.5 Flash)';
  } else if (state.geminiApiKey) {
    el.textContent = 'Trạng thái: Đang dùng API Key tạm trong phiên (tự xóa khi đóng tab)';
  } else {
    el.textContent = 'Trạng thái: Chưa cấu hình Gemini 2.5 Flash (cần Proxy URL hoặc API Key tạm để chấm điểm AI)';
  }
}

function updateParentAdviceUI() {
  const banner = $('#parent-advice-banner');
  if (!banner) return;
  const needsParent = PARENT_ASSIST_GRADES.has(state.gradeLevel);
  banner.hidden = !needsParent;
}

/* ==================== EVENT BINDINGS ==================== */
function bindEvents() {
  // Primary tabs
  $('#tab-socratic').addEventListener('click', () => switchTab('socratic'));
  $('#tab-mirror').addEventListener('click', () => switchTab('mirror'));
  $('#go-to-mirror-btn').addEventListener('click', () => switchTab('mirror'));

  // Journey chips
  $$('.step-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const action = chip.dataset.action;
      if (action === 'baseline') openModal('baseline-modal');
      else if (action === 'socratic') switchTab('socratic');
      else if (action === 'mirror' || action === 'review') switchTab('mirror');
    });
  });

  // Grade / Age select
  const gradeSelect = $('#grade-select');
  if (gradeSelect) {
    gradeSelect.addEventListener('change', (e) => {
      state.gradeLevel = e.target.value;
      persistState();
      updateParentAdviceUI();
    });
  }

  // Topic select
  $('#topic-select').addEventListener('change', (e) => {
    if (e.target.value === 'custom') {
      openModal('custom-topic-modal');
    } else {
      loadTopic(e.target.value, true);
    }
  });

  // Side stop & show model answer button
  const sideStopBtn = $('#side-stop-answer-btn');
  if (sideStopBtn) {
    sideStopBtn.addEventListener('click', showModelAnswerAndStop);
  }

  // Chat events
  $('#chat-form').addEventListener('submit', handleChatSubmit);
  $('#chat-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleChatSubmit(e);
    }
  });
  $('#reset-chat-btn').addEventListener('click', () => loadTopic(state.topicId, true));
  $('#voice-to-chat-btn').addEventListener('click', toggleChatVoiceInput);

  // Baseline & Settings modals
  $('#open-baseline-btn').addEventListener('click', () => openModal('baseline-modal'));
  $('#edit-baseline-inline').addEventListener('click', () => openModal('baseline-modal'));
  $('#open-settings-btn').addEventListener('click', () => openModal('settings-modal'));

  $$('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  $$('.preset-card').forEach((card) => {
    card.addEventListener('click', () => {
      const preset = BASELINE_PRESETS[card.dataset.preset];
      if (!preset) return;
      $$('.preset-card').forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      $('#input-base-filler').value = preset.fillerPerMin;
      $('#input-base-pause').value = preset.avgPauseSec;
      $('#input-base-wpm').value = preset.wpm;
      syncSliderLabels();
    });
  });

  ['input-base-filler', 'input-base-pause', 'input-base-wpm'].forEach((id) => {
    $('#' + id).addEventListener('input', syncSliderLabels);
  });

  $('#save-baseline-btn').addEventListener('click', () => {
    state.baseline = {
      fillerPerMin: parseFloat($('#input-base-filler').value),
      avgPauseSec: parseFloat($('#input-base-pause').value),
      wpm: parseInt($('#input-base-wpm').value, 10),
    };
    state.baselineConfigured = true;
    persistState();
    updateBaselineUI();
    closeModal('baseline-modal');
    if (state.attempts.length > 0) renderComparison(state.attempts[0]);
  });

  $('#apply-custom-topic-btn').addEventListener('click', applyCustomTopic);
  $('#save-settings-btn').addEventListener('click', () => {
    state.aiProxyUrl = ($('#ai-proxy-url')?.value || '').trim();
    state.geminiApiKey = ($('#gemini-api-key')?.value || '').trim();
    try {
      if (state.geminiApiKey) {
        sessionStorage.setItem('lumix_gemini_key_session', state.geminiApiKey);
      } else {
        sessionStorage.removeItem('lumix_gemini_key_session');
      }
    } catch (_) {}
    persistState();
    updateAiConfigStatusUI();
    closeModal('settings-modal');
  });
  $('#clear-all-data-btn').addEventListener('click', () => {
    localStorage.clear();
    sessionStorage.clear();
    state.attempts = [];
    state.aiEvaluations = [];
    state.activeEvaluationId = null;
    state.aiProxyUrl = '';
    state.geminiApiKey = '';
    state.baselineConfigured = false;
    state.baseline = { ...BASELINE_PRESETS.hesitant };
    deleteCurrentRecording();
    renderHistory();
    updateBaselineUI();
    updateAiConfigStatusUI();
    resetMetricDisplay();
    if ($('#ai-evaluation-section')) $('#ai-evaluation-section').hidden = true;
    closeModal('settings-modal');
  });

  // Reference answer toggle inside Mirror view
  const toggleRefBtn = $('#toggle-ref-answer-btn');
  if (toggleRefBtn) {
    toggleRefBtn.addEventListener('click', () => {
      const drawer = $('#mirror-reference-answer');
      if (!drawer) return;
      const willShow = drawer.hidden;
      drawer.hidden = !willShow;
      toggleRefBtn.textContent = willShow
        ? 'Ẩn đáp án chuẩn ▴'
        : 'Xem đáp án chuẩn trước khi nói ▾';
    });
  }

  // AI grading & inline settings triggers
  const openAiInline = $('#open-ai-config-inline');
  if (openAiInline) openAiInline.addEventListener('click', () => openModal('settings-modal'));
  const errOpenSettings = $('#error-open-settings-btn');
  if (errOpenSettings) errOpenSettings.addEventListener('click', () => openModal('settings-modal'));
  const errRetry = $('#error-retry-submit-btn');
  if (errRetry) errRetry.addEventListener('click', submitRecordingToGemini);
  const submitAiBtn = $('#submit-ai-grade-btn');
  if (submitAiBtn) submitAiBtn.addEventListener('click', submitRecordingToGemini);

  // Retry & Review result buttons inside evaluation card
  const retryImproveBtn = $('#retry-improve-btn');
  if (retryImproveBtn) {
    retryImproveBtn.addEventListener('click', () => {
      const stage = $('#mirror-stage');
      if (stage) stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (state.mediaStream) {
        $('#playback-video').hidden = true;
        $('#playback-badge').hidden = true;
        $('#mirror-video').hidden = state.mirrorMode !== 'camera';
        $('#audio-stage').hidden = state.mirrorMode !== 'audio';
        $('#record-toggle-btn').disabled = false;
        $('#record-btn-label').textContent = 'Bắt đầu lần nói tiếp theo';
      } else {
        enableMediaDevices();
      }
    });
  }
  const reviewResultsBtn = $('#review-results-btn');
  if (reviewResultsBtn) {
    reviewResultsBtn.addEventListener('click', () => {
      const sec = $('#ai-evaluation-section');
      if (sec && !sec.hidden) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // Mirror mode toggle
  $('#mode-camera-btn').addEventListener('click', () => setMirrorMode('camera'));
  $('#mode-audio-btn').addEventListener('click', () => setMirrorMode('audio'));

  // Mirror actions
  $('#enable-camera-btn').addEventListener('click', enableMediaDevices);
  $('#run-demo-simulation-btn').addEventListener('click', () => runSimulatedAttempt(1));
  $('#simulate-attempt2-btn').addEventListener('click', () => runSimulatedAttempt(2));
  $('#record-toggle-btn').addEventListener('click', toggleRecording);
  $('#delete-recording-btn').addEventListener('click', deleteCurrentRecording);

  // Close modal on backdrop click
  $$('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) bd.hidden = true;
    });
  });
}

function syncSliderLabels() {
  $('#lbl-base-filler').textContent = parseFloat($('#input-base-filler').value).toFixed(1);
  $('#lbl-base-pause').textContent = parseFloat($('#input-base-pause').value).toFixed(1);
  $('#lbl-base-wpm').textContent = $('#input-base-wpm').value;
}

function openModal(id) {
  if (id === 'baseline-modal') {
    $('#input-base-filler').value = state.baseline.fillerPerMin;
    $('#input-base-pause').value = state.baseline.avgPauseSec;
    $('#input-base-wpm').value = state.baseline.wpm;
    syncSliderLabels();
  }
  if (id === 'settings-modal') {
    if ($('#ai-proxy-url')) $('#ai-proxy-url').value = state.aiProxyUrl || '';
    if ($('#gemini-api-key')) $('#gemini-api-key').value = state.geminiApiKey || '';
    updateAiConfigStatusUI();
  }
  $('#' + id).hidden = false;
}

function closeModal(id) {
  $('#' + id).hidden = true;
}

function switchTab(tab) {
  state.activeTab = tab;
  $('#tab-socratic').classList.toggle('active', tab === 'socratic');
  $('#tab-socratic').setAttribute('aria-selected', tab === 'socratic');
  $('#tab-mirror').classList.toggle('active', tab === 'mirror');
  $('#tab-mirror').setAttribute('aria-selected', tab === 'mirror');

  $('#view-socratic').classList.toggle('active', tab === 'socratic');
  $('#view-mirror').classList.toggle('active', tab === 'mirror');

  updateJourneyStrip();
}

function updateJourneyStrip() {
  $('#step-1').classList.toggle('done', state.baselineConfigured);
  $('#step-2').classList.toggle('active', state.activeTab === 'socratic');
  $('#step-2').classList.toggle('done', state.activeTab === 'mirror' && state.messages.length > 1);
  $('#step-3').classList.toggle('active', state.activeTab === 'mirror' && state.attempts.length === 0);
  $('#step-4').classList.toggle('active', state.activeTab === 'mirror' && state.attempts.length > 0);
}

function updateBaselineUI() {
  const pill = $('#open-baseline-btn');
  const label = $('#baseline-pill-label');
  if (state.baselineConfigured) {
    pill.classList.add('configured');
    label.textContent = `Mốc đầu vào: ${state.baseline.fillerPerMin.toFixed(1)} ậm ừ/p · ${state.baseline.avgPauseSec.toFixed(1)}s`;
  } else {
    pill.classList.remove('configured');
    label.textContent = 'Mốc đầu vào: Mẫu mặc định';
  }
  $('#m-filler-base').textContent = state.baseline.fillerPerMin.toFixed(1);
  $('#m-pause-base').textContent = state.baseline.avgPauseSec.toFixed(1) + 's';
  $('#m-wpm-base').textContent = state.baseline.wpm;
  updateJourneyStrip();
}

/* ==================== TOPIC & SOCRATIC AI ==================== */
function loadTopic(topicId, resetChat = false) {
  state.topicId = topicId;
  const topic = getCurrentTopic();
  const topicSelect = $('#topic-select');
  if (topicSelect && topicId !== 'custom') topicSelect.value = topicId;
  $('#mirror-prompt-text').innerHTML = topic.mirrorPrompt;
  const refTextEl = $('#mirror-ref-answer-text');
  if (refTextEl) {
    refTextEl.textContent =
      topic.modelAnswer ||
      `Các ý lõi cần trình bày: ${topic.concepts.map((c) => c.label).join('; ')}.`;
  }

  if (resetChat) {
    state.messages = [];
    state.mastered = new Set();
    state.gaps = [];
    state.conceptStatus = {};
    state.chatSession += 1;
    state.chatBusy = false;
    state.accuracyPct = 0;
    state.sessionStopped = false;
    addAiMessage(topic.openingQuestion, 'probe', topic.openingHint);
    renderQuickReplies(topic.quickReplies || []);
    renderConceptMap();
    renderGaps();
  }
}

function applyCustomTopic() {
  const name = $('#custom-topic-name').value.trim();
  const q = $('#custom-topic-question').value.trim();
  const kwRaw = $('#custom-topic-keywords').value.trim();
  if (!name || !q) return;

  const kwList = kwRaw
    ? kwRaw.split(',').map((s) => s.trim()).filter(Boolean)
    : ['nguyên nhân', 'bản chất', 'ví dụ', 'ứng dụng'];

  state.customTopic = {
    id: 'custom',
    title: name,
    mirrorPrompt: `Hãy tự nói lại bằng lời của bạn để trả lời câu hỏi: <strong>“${escapeHtml(q)}”</strong>`,
    openingQuestion: `${q} Bạn đang hiểu vấn đề này theo cách nào?`,
    openingHint: `Thử bắt đầu bằng việc giải thích khái niệm chính (${kwList.slice(0, 2).join(', ')}).`,
    quickReplies: [],
    concepts: kwList.slice(0, 4).map((kw, i) => ({
      id: `custom-${i}`,
      label: `Hiểu và vận dụng được ý “${kw}”`,
      keywords: [kw.toLowerCase()],
      followUp: `Bạn đã nhắc đến “${kw}”. Hãy thử giải thích sâu hơn: điều gì xảy ra nếu thiếu yếu tố này?`,
      hint: `Hãy đưa ra một ví dụ cụ thể liên quan đến “${kw}”.`,
      gapLabel: `Cần làm rõ ý “${kw}”`,
    })),
    demoAttempt1: {
      text: `Theo em thì ${name} là [2.7s] ừm… liên quan đến ${kwList[0] || 'khái niệm chính'}, nhưng mà chỗ [3.5s] à… ${kwList[1] || 'cơ chế hoạt động'} thì em vẫn hơi lúng túng khi giải thích lại.`,
      durationSec: 20,
      fillerCount: 4,
      pauses: [2.7, 3.5],
      weakConcept: kwList[1] || 'cơ chế cốt lõi',
    },
    demoAttempt2: {
      text: `${name} được hiểu rõ qua ${kwList[0] || 'bản chất'} và ${kwList[1] || 'ứng dụng'}. Điểm mấu chốt là [1.2s] chúng tác động trực tiếp với nhau và có thể minh họa rõ bằng ví dụ thực tế.`,
      durationSec: 19,
      fillerCount: 0,
      pauses: [1.2],
      weakConcept: null,
    },
  };

  closeModal('custom-topic-modal');
  loadTopic('custom', true);
}

function addAiMessage(text, tag = 'probe', hint = '', extra = {}) {
  state.messages.push({ role: 'ai', text, tag, hint, ...extra });
  renderChat();
}

function addUserMessage(text) {
  state.messages.push({ role: 'user', text });
  renderChat();
}

function renderChat() {
  const box = $('#chat-messages');
  box.innerHTML = '';
  state.messages.forEach((m, idx) => {
    const el = document.createElement('div');
    el.className = `msg msg-${m.role}`;
    if (m.role === 'ai') {
      const tagMap = {
        probe: ['probe', 'Hỏi ngược'],
        gap: ['gap', 'Phát hiện chỗ hổng'],
        good: ['good', 'Gần chuẩn xác'],
        done: ['good', 'Đã chốt đáp án'],
        correct: ['good', 'Đúng'],
        partial: ['gap', 'Đúng một phần'],
        incorrect: ['wrong', 'Chưa đúng'],
        unsure: ['probe', 'Cùng gỡ rối'],
        off_topic: ['gap', 'Lạc đề'],
        unclear: ['probe', 'Cần nói rõ hơn'],
        offline: ['probe', 'Chưa kiểm tra đúng sai'],
        error: ['gap', 'Chưa kiểm tra được'],
        pending: ['probe', 'Đang kiểm tra'],
      };
      const [cls, label] = tagMap[m.tag] || tagMap.probe;
      const pctClass = m.accuracyPct >= 85 ? 'high' : m.accuracyPct >= 70 ? 'near' : '';
      el.innerHTML = `
        <div class="msg-meta">
          <span>LuMix AI</span>
          <span class="msg-tag ${cls}">${label}</span>
        </div>
        <div class="msg-bubble">${escapeHtml(m.text)}</div>
        ${(m.errorQuotes || []).length ? `
          <div class="msg-error-quotes"><strong>Chỗ cần xem lại:</strong> ${m.errorQuotes.map((q) => `“${escapeHtml(q)}”`).join('; ')}</div>
        ` : ''}
        ${typeof m.accuracyPct === 'number' ? `
          <div class="msg-accuracy-row">
            <span class="msg-accuracy-pill ${pctClass}">${m.offline ? 'Ý đã nhắc tới' : 'Khớp đáp án'}: ${m.accuracyPct}%</span>
            <span class="msg-accuracy-note">${escapeHtml(m.accuracyNote || '')}</span>
          </div>
        ` : ''}
        ${m.modelAnswer ? `
          <div class="model-answer-card">
            <strong>Đáp án chuẩn tham khảo:</strong>
            ${escapeHtml(m.modelAnswer)}
          </div>
        ` : ''}
        ${m.showStopChoice && !state.sessionStopped ? `
          <div class="stop-choice-card">
            <div class="stop-choice-title">${m.offline ? 'Bạn đã nhắc tới phần lớn các ý' : 'Câu trả lời của bạn đã gần chuẩn xác'} (${m.accuracyPct}%). Bạn muốn chọn gì tiếp theo?</div>
            <div class="stop-choice-actions">
              <button type="button" class="btn btn-teal btn-sm" data-stop-choice="stop">Dừng lại &amp; xem đáp án chuẩn</button>
              <button type="button" class="btn btn-secondary btn-sm" data-stop-choice="continue">Tiếp tục hỏi ngược để đạt 100%</button>
            </div>
          </div>
        ` : ''}
        ${m.hint ? `
          <button type="button" class="hint-toggle" data-hint-idx="${idx}">💡 Xem gợi ý nhỏ (không lộ đáp án)</button>
          <div class="hint-box" id="hint-${idx}" hidden>${escapeHtml(m.hint)}</div>
        ` : ''}
      `;
    } else {
      el.innerHTML = `
        <div class="msg-meta"><span>Bạn</span></div>
        <div class="msg-bubble">${escapeHtml(m.text)}</div>
      `;
    }
    box.appendChild(el);
  });

  box.querySelectorAll('.hint-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = $('#hint-' + btn.dataset.hintIdx);
      if (target) target.hidden = !target.hidden;
    });
  });

  box.querySelectorAll('[data-stop-choice="stop"]').forEach((btn) => {
    btn.addEventListener('click', showModelAnswerAndStop);
  });

  box.querySelectorAll('[data-stop-choice="continue"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const topic = getCurrentTopic();
      const unmastered = topic.concepts.filter((c) => !state.mastered.has(c.id));
      if (unmastered.length === 0) {
        showModelAnswerAndStop();
      } else {
        const next = unmastered[0];
        addAiMessage(
          `Tuyệt lắm! Mình tiếp tục nhé để đạt 100%: em hãy thử giải thích thêm ý “${next.label}”.`,
          'probe',
          next.hint
        );
      }
      $('#chat-input').focus();
    });
  });

  box.scrollTop = box.scrollHeight;
}

function showModelAnswerAndStop() {
  if (state.sessionStopped) return;
  state.sessionStopped = true;
  const topic = getCurrentTopic();
  const ans =
    topic.modelAnswer ||
    `Đáp án chuẩn xoay quanh các ý chính: ${topic.concepts.map((c) => c.label).join('; ')}.`;
  addAiMessage(
    `Bạn đã dừng phần hỏi ngược ở mức ${state.accuracyPct}%. Dưới đây là đáp án chuẩn để bạn đối chiếu, sau đó hãy bấm “Mở Gương phản chiếu →” để tự nói lại bằng lời của mình nhé!`,
    'done',
    '',
    { modelAnswer: ans, accuracyPct: state.accuracyPct, accuracyNote: 'Đã dừng & mở đáp án chuẩn' }
  );
  renderQuickReplies([]);
  renderConceptMap();
}

function renderQuickReplies(list) {
  const container = $('#quick-replies');
  container.innerHTML = '';
  if (!list.length) {
    container.hidden = true;
    return;
  }
  container.hidden = false;
  list.forEach((text) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quick-chip';
    btn.textContent = text;
    btn.addEventListener('click', () => {
      $('#chat-input').value = text;
      handleChatSubmit(new Event('submit'));
    });
    container.appendChild(btn);
  });
}

async function handleChatSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const input = $('#chat-input');
  const text = input.value.trim();
  if (!text || state.chatBusy) return;
  input.value = '';
  state.messages = state.messages.filter((m) => m.tag !== 'error');
  addUserMessage(text);
  const userMessage = state.messages[state.messages.length - 1];

  if (!hasAiConfig()) {
    // Chưa kết nối AI: chỉ dò được từ khóa, không biết đúng hay sai
    setTimeout(() => runLocalSocraticTurn(text), 320);
    return;
  }

  const session = state.chatSession;
  const topic = getCurrentTopic();
  const history = state.messages.slice();
  state.chatBusy = true;
  addAiMessage('Đang kiểm tra câu trả lời của bạn…', 'pending');
  const pending = state.messages[state.messages.length - 1];
  try {
    const result = await callGeminiValidated({
      route: 'socratic',
      prompt: LumixAI.buildSocraticPrompt(topic, history, state.conceptStatus),
      schema: LumixAI.socraticSchema(topic),
      validate: (raw) => LumixAI.evaluateSocratic(raw, topic, text, state.conceptStatus),
    });
    // Người học đã đổi chủ đề hoặc bắt đầu lại trong lúc chờ
    if (session !== state.chatSession) return;
    state.messages = state.messages.filter((m) => m !== pending);
    applySocraticResult(topic, result);
  } catch (err) {
    if (session !== state.chatSession) return;
    // Không đoán đúng sai khi AI lỗi: trả câu trả lời về ô nhập để gửi lại
    state.messages = state.messages.filter((m) => m !== pending && m !== userMessage);
    if (!input.value) input.value = text;
    addAiMessage(
      `Mình chưa kiểm tra được câu trả lời này nên chưa tính vào tiến độ. Bạn bấm gửi lại nhé. (${err?.message || 'Lỗi kết nối AI'})`,
      'error'
    );
  } finally {
    if (session === state.chatSession) state.chatBusy = false;
  }
}

function applySocraticResult(topic, result) {
  state.conceptStatus = result.conceptStatus;
  state.mastered = new Set(topic.concepts.filter((c) => result.conceptStatus[c.id] === 'correct').map((c) => c.id));
  state.accuracyPct = result.percent;

  // Chỗ hổng: ý vừa nói sai, ý sai từ trước chưa sửa, ý mới đúng một phần
  state.gaps = topic.concepts
    .filter((c) => ['wrong', 'partial'].includes(result.conceptStatus[c.id]))
    .map((c) => {
      const isWrong = result.conceptStatus[c.id] === 'wrong';
      const quote = result.wrongQuotes.find((w) => w.id === c.id)?.quote;
      const before = state.gaps.find((g) => g.id === c.id && g.isWrong);
      return {
        id: c.id,
        isWrong,
        label: !isWrong ? c.gapLabel : quote ? `Nói chưa đúng: “${quote}”` : before?.label || c.gapLabel,
        hint: c.hint,
      };
    });
  if (result.verdict === 'unsure') {
    const next = topic.concepts.find((c) => !state.mastered.has(c.id));
    if (next) recordGap(next);
  }

  const hasWrong = topic.concepts.some((c) => result.conceptStatus[c.id] === 'wrong');
  const noteByVerdict = {
    correct: 'Kiến thức đúng',
    partial: result.errorQuotes.length ? 'Có phần đúng, có phần cần sửa' : 'Đúng nhưng chưa đủ ý',
    incorrect: 'Có chỗ sai cần sửa lại',
    unsure: 'Chưa rõ cũng không sao, mình gỡ dần',
    off_topic: 'Chưa đúng trọng tâm câu hỏi',
    unclear: 'Chưa đủ rõ để xác định đúng hay sai',
  };
  addAiMessage(result.reply, result.verdict, result.hint, {
    accuracyPct: state.accuracyPct,
    accuracyNote: noteByVerdict[result.verdict] || '',
    errorQuotes: result.errorQuotes,
    showStopChoice: state.accuracyPct >= 70 && !hasWrong && !result.errorQuotes.length,
  });
  renderQuickReplies([]);
  updateMirrorFocusFromGaps();
  renderConceptMap();
  renderGaps();
}

function updateMirrorFocusFromGaps() {
  if (!state.gaps.length) {
    $('#mirror-prompt-text').innerHTML = getCurrentTopic().mirrorPrompt;
    return;
  }
  $('#mirror-prompt-text').innerHTML =
    `Trọng tâm cần nói lại rõ hơn: <strong>${escapeHtml(state.gaps[0].label)}</strong>. Hãy giải thích lại bằng lời của bạn trước Gương và so sánh với mốc đầu vào.`;
}

// Lời dẫn soạn sẵn mở đầu bằng lời khen; bỏ đi vì chế độ này không biết câu trả lời có đúng không.
function withoutPraise(text) {
  return text
    .replace(/^[^!?.]{1,40}!\s*/, '')
    .replace(/^(Em|Bạn) đã n[^.?!]*\.\s*/, '');
}

function runLocalSocraticTurn(userText) {
  const topic = getCurrentTopic();
  const lower = userText.toLowerCase();

  let matchedAny = false;
  let newlyMastered = null;

  topic.concepts.forEach((c) => {
    const hit = c.keywords.some((kw) => lower.includes(kw.toLowerCase()));
    if (hit) {
      matchedAny = true;
      if (!state.mastered.has(c.id)) {
        state.mastered.add(c.id);
        newlyMastered = c;
        state.gaps = state.gaps.filter((g) => g.id !== c.id);
      }
    }
  });

  // Compute realistic accuracy percentage vs model answer
  const total = topic.concepts.length || 1;
  const conceptPct = (state.mastered.size / total) * 100;
  // Give small partial credit for thoughtful length even if exact keyword missed
  const wordBonus = userText.trim().split(/\s+/).length >= 8 ? 8 : 0;
  const computedPct = state.mastered.size === total
    ? 100
    : Math.min(95, Math.round(conceptPct + (matchedAny ? 5 : wordBonus)));
  state.accuracyPct = Math.max(state.accuracyPct, computedPct);

  const isNearAccurate = state.accuracyPct >= 70;
  const accuracyNote = 'Chỉ dò từ khóa, chưa kiểm tra đúng sai';

  // Detect explicit uncertainty phrases
  const isUncertain =
    lower.includes('chưa rõ') ||
    lower.includes('không biết') ||
    lower.includes('chưa nhớ') ||
    lower.includes('bị nhầm') ||
    lower.includes('quên') ||
    lower.includes('lúng túng');

  const unmastered = topic.concepts.filter((c) => !state.mastered.has(c.id));

  if (unmastered.length === 0) {
    addAiMessage(
      'Bạn đã nhắc tới đủ các ý chính. Hãy mở đáp án chuẩn để tự kiểm tra xem mình nói đúng chưa, hoặc kết nối Gemini trong Cài đặt để AI kiểm tra giúp.',
      'offline',
      '',
      { accuracyPct: 100, accuracyNote, offline: true, showStopChoice: true }
    );
    renderQuickReplies([]);
  } else if (isUncertain) {
    const focusGap = unmastered[0];
    recordGap(focusGap);
    addAiMessage(
      `Không sao cả, nhận ra chỗ mình chưa rõ chính là bước học tốt nhất! Hãy thử nghĩ lại nhẹ nhàng: ${focusGap.followUp}`,
      'gap',
      focusGap.hint,
      { accuracyPct: state.accuracyPct, accuracyNote, offline: true, showStopChoice: isNearAccurate }
    );
    renderQuickReplies([]);
  } else if (newlyMastered) {
    const next = unmastered[0];
    addAiMessage(
      withoutPraise(newlyMastered.followUp),
      'offline',
      next ? next.hint : newlyMastered.hint,
      { accuracyPct: state.accuracyPct, accuracyNote, offline: true, showStopChoice: isNearAccurate }
    );
    renderQuickReplies([]);
  } else {
    // Student gave a partial or surface answer -> gently mark gap and probe deeper
    const focusGap = unmastered[0];
    recordGap(focusGap);
    addAiMessage(
      `Mình hỏi thêm nhé: bạn nghĩ sao về điểm “${focusGap.label}”?`,
      'offline',
      focusGap.hint,
      { accuracyPct: state.accuracyPct, accuracyNote, offline: true, showStopChoice: isNearAccurate }
    );
    renderQuickReplies([]);
  }

  // Carry detected gap into Mirror prompt
  if (state.gaps.length > 0) updateMirrorFocusFromGaps();

  renderConceptMap();
  renderGaps();
}

function recordGap(concept) {
  if (!state.gaps.some((g) => g.id === concept.id)) {
    state.gaps.push({ id: concept.id, label: concept.gapLabel, hint: concept.hint });
  }
}

/* ==================== KẾT NỐI GEMINI ==================== */
function hasAiConfig() {
  return Boolean(state.aiProxyUrl || state.geminiApiKey);
}

async function callGemini({ route, prompt, schema, audio }) {
  let res;
  if (state.aiProxyUrl) {
    res = await fetch(`${state.aiProxyUrl.replace(/\/$/, '')}/${route}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, schema, audioBase64: audio?.data, mimeType: audio?.mimeType }),
    });
  } else {
    const parts = [{ text: prompt }];
    if (audio) parts.push({ inlineData: audio });
    res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${LumixAI.GEMINI_MODEL}:generateContent?key=${encodeURIComponent(state.geminiApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts }],
          generationConfig: { ...LumixAI.STABLE_CONFIG, responseSchema: schema },
        }),
      }
    );
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = data?.error?.message || data?.error || '';
    const error = new Error(`Gemini báo lỗi HTTP ${res.status}. ${String(detail).slice(0, 160)}`.trim());
    error.retryable = [429, 500, 503].includes(res.status);
    throw error;
  }
  return data.text || (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('');
}

// Gọi AI và kiểm tra phản hồi; thử lại đúng một lần nếu máy chủ bận hoặc JSON hỏng.
async function callGeminiValidated({ validate, ...request }) {
  for (let attempt = 0; ; attempt += 1) {
    try {
      const result = validate(parseAiJsonSafely(await callGemini(request)));
      if (result) return result;
      const error = new Error('AI trả về kết quả không đúng cấu trúc.');
      error.retryable = true;
      throw error;
    } catch (err) {
      if (attempt > 0 || !err.retryable) throw err;
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }
  }
}

function renderConceptMap() {
  const topic = getCurrentTopic();
  const list = $('#concept-list');
  list.innerHTML = '';
  topic.concepts.forEach((c) => {
    const isMastered = state.mastered.has(c.id);
    const isWrong = state.conceptStatus[c.id] === 'wrong';
    const isGap = !isWrong && state.gaps.some((g) => g.id === c.id);
    const li = document.createElement('li');
    li.className = `concept-item ${isMastered ? 'mastered' : isWrong ? 'wrong' : isGap ? 'gap' : ''}`;
    li.innerHTML = `
      <span class="concept-status-icon">${isMastered ? '✓' : isWrong ? '✗' : isGap ? '!' : '·'}</span>
      <span>${escapeHtml(c.label)}</span>
    `;
    list.appendChild(li);
  });

  const total = topic.concepts.length;
  const count = state.mastered.size;
  $('#mastery-summary').textContent = `${count} / ${total} ý lõi`;
  const pctBar = $('#mastery-progress');
  if (pctBar) pctBar.style.width = `${total ? Math.round((count / total) * 100) : 0}%`;

  const accVal = $('#accuracy-score-val');
  const accFill = $('#accuracy-bar-fill');
  const accSub = $('#accuracy-status-label');
  if (accVal && accFill && accSub) {
    accVal.textContent = `${state.accuracyPct}%`;
    accFill.style.width = `${state.accuracyPct}%`;
    accFill.className = `progress-fill accuracy-fill ${
      state.accuracyPct >= 85 ? 'high' : state.accuracyPct >= 70 ? 'near' : ''
    }`;
    if (!hasAiConfig()) {
      accSub.textContent = 'Chưa kết nối AI: chỉ dò từ khóa, chưa kiểm tra đúng sai.';
    } else if (Object.values(state.conceptStatus).includes('wrong')) {
      accSub.textContent = 'Có ý nói chưa đúng (✗) — sửa lại để nâng %.';
    } else if (state.sessionStopped) {
      accSub.textContent = 'Đã dừng hỏi ngược và hiển thị đáp án chuẩn.';
    } else if (state.accuracyPct >= 95) {
      accSub.textContent = 'Rất chuẩn xác! Bạn có thể dừng hoặc sang Gương nói lại.';
    } else if (state.accuracyPct >= 70) {
      accSub.textContent = 'Gần chuẩn xác! Bạn có quyền chọn dừng lại hoặc hỏi tiếp.';
    } else if (state.accuracyPct > 0) {
      accSub.textContent = 'Đang tiến bộ — trả lời thêm để nâng % khớp đáp án.';
    } else {
      accSub.textContent = 'Hãy trả lời câu hỏi đầu tiên để AI đo % độ chính xác.';
    }
  }
}

function renderGaps() {
  const box = $('#gaps-container');
  const badge = $('#gap-count-badge');
  const pill = $('#gap-status-pill');

  if (!state.gaps.length) {
    badge.hidden = true;
    pill.textContent = state.mastered.size ? 'Ổn định' : 'Đang dò';
    box.innerHTML = `<p class="muted-text">${
      state.mastered.size
        ? 'Chưa phát hiện lỗ hổng nổi bật. Bạn có thể chuyển sang Gương để kiểm chứng lại bằng lời nói.'
        : 'Hãy trả lời câu hỏi Socratic ở bên trái. Khi phát hiện ý còn mơ hồ, hệ thống sẽ đánh dấu tại đây.'
    }</p>`;
    return;
  }

  badge.hidden = false;
  badge.textContent = state.gaps.length;
  pill.textContent = `${state.gaps.length} chỗ cần ôn`;
  box.innerHTML = state.gaps
    .map(
      (g) => `
      <div class="gap-item">
        <strong>${escapeHtml(g.label)}</strong>
        <span>Gợi ý: ${escapeHtml(g.hint)}</span>
      </div>`
    )
    .join('');
}

function toggleChatVoiceInput() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert('Trình duyệt hiện tại chưa hỗ trợ nhận dạng giọng nói trực tiếp. Bạn có thể gõ câu trả lời vào ô chat.');
    return;
  }
  if (state.chatRecognition) {
    state.chatRecognition.stop();
    state.chatRecognition = null;
    $('#voice-chat-label').textContent = 'Nói';
    return;
  }
  const rec = new SpeechRecognition();
  rec.lang = 'vi-VN';
  rec.interimResults = false;
  rec.onresult = (e) => {
    const text = e.results[0][0].transcript;
    $('#chat-input').value = ($('#chat-input').value + ' ' + text).trim();
  };
  rec.onend = () => {
    state.chatRecognition = null;
    $('#voice-chat-label').textContent = 'Nói';
  };
  state.chatRecognition = rec;
  $('#voice-chat-label').textContent = 'Đang nghe...';
  rec.start();
}

/* ==================== MIRROR CAMERA / AUDIO ==================== */
function setMirrorMode(mode) {
  state.mirrorMode = mode;
  $('#mode-camera-btn').classList.toggle('active', mode === 'camera');
  $('#mode-audio-btn').classList.toggle('active', mode === 'audio');

  if (state.mediaStream) {
    $('#mirror-video').hidden = mode !== 'camera';
    $('#audio-stage').hidden = mode !== 'audio';
  }
}

async function enableMediaDevices() {
  try {
    const constraints = {
      audio: true,
      video: state.mirrorMode === 'camera' ? { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } : false,
    };
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    state.mediaStream = stream;

    $('#mirror-placeholder').hidden = true;
    $('#playback-video').hidden = true;
    $('#playback-badge').hidden = true;

    if (state.mirrorMode === 'camera') {
      const video = $('#mirror-video');
      video.srcObject = stream;
      video.hidden = false;
      $('#audio-stage').hidden = true;
    } else {
      $('#mirror-video').hidden = true;
      $('#audio-stage').hidden = false;
      startAudioVisualizer(stream);
    }

    $('#record-toggle-btn').disabled = false;
  } catch (err) {
    alert('Không thể truy cập Camera/Micro (' + err.message + '). Bạn có thể bấm “Chạy mô phỏng mẫu (Không cần cam)” để trải nghiệm đầy đủ.');
  }
}

function startAudioVisualizer(stream) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    state.audioCtx = new AudioContext();
    const src = state.audioCtx.createMediaStreamSource(stream);
    const analyser = state.audioCtx.createAnalyser();
    analyser.fftSize = 64;
    src.connect(analyser);
    state.analyser = analyser;

    const canvas = $('#audio-waveform');
    const ctx = canvas.getContext('2d');
    const data = new Uint8Array(analyser.frequencyBinCount);

    const draw = () => {
      state.waveRaf = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(data);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const barW = canvas.width / data.length;
      for (let i = 0; i < data.length; i++) {
        const h = Math.max(4, (data[i] / 255) * canvas.height);
        ctx.fillStyle = '#2dd4bf';
        ctx.fillRect(i * barW + 2, (canvas.height - h) / 2, barW - 4, h);
      }
    };
    draw();
  } catch (_) {}
}

function toggleRecording() {
  if (state.isRecording) stopRecording();
  else startRecording();
}

function buildMirroredVideoStream(sourceStream) {
  const videoEl = $('#mirror-video');
  const videoTrack = sourceStream.getVideoTracks()[0];
  if (!videoTrack) return sourceStream;

  const settings = videoTrack.getSettings ? videoTrack.getSettings() : {};
  const w = videoEl.videoWidth || settings.width || 1280;
  const h = videoEl.videoHeight || settings.height || 720;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const drawFrame = () => {
    if (!state.isRecording) return;
    ctx.save();
    ctx.translate(w, 0);
    ctx.scale(-1, 1); // Mirror horizontally ONLY (never vertical, exact aspect ratio)
    if (videoEl.readyState >= 2) {
      ctx.drawImage(videoEl, 0, 0, w, h);
    }
    ctx.restore();
    state.mirrorRafId = requestAnimationFrame(drawFrame);
  };

  state.mirrorCanvas = canvas;
  drawFrame();

  const canvasStream = canvas.captureStream(30);
  // Keep ORIGINAL audio track(s) completely untouched
  sourceStream.getAudioTracks().forEach((track) => {
    canvasStream.addTrack(track);
  });
  return canvasStream;
}

function startRecording() {
  if (!state.mediaStream) return;
  state.isRecording = true;
  state.recordedChunks = [];
  state.audioChunks = [];
  state.lastAudioBlob = null;
  state.pauses = [];
  state.liveTranscript = '';
  state.liveFillerCount = 0;
  state.recStartMs = Date.now();
  state.lastSpeechMs = Date.now();

  $('#playback-video').hidden = true;
  $('#playback-badge').hidden = true;
  $('#submit-ai-grade-btn').hidden = true;
  $('#download-mirror-video-btn').hidden = true;
  $('#mirror-video').hidden = state.mirrorMode !== 'camera';
  $('#audio-stage').hidden = state.mirrorMode !== 'audio';
  $('#recording-hud').hidden = false;
  $('#record-toggle-btn').classList.add('recording');
  $('#record-btn-label').textContent = 'Dừng & Xem lại';
  $('#transcript-body').innerHTML = '<p class="muted-text">Đang ghi nhận lời nói của bạn…</p>';

  // Main MediaRecorder: mirrored video (via canvas) + original untouched audio
  let streamToRecord = state.mediaStream;
  if (state.mirrorMode === 'camera' && state.mediaStream.getVideoTracks().length > 0) {
    streamToRecord = buildMirroredVideoStream(state.mediaStream);
    state.mirrorStream = streamToRecord;
  }

  const mime = state.mirrorMode === 'camera' && MediaRecorder.isTypeSupported('video/webm')
    ? 'video/webm'
    : 'audio/webm';
  const recorder = new MediaRecorder(streamToRecord, { mimeType: mime });
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) state.recordedChunks.push(e.data);
  };
  recorder.onstop = finalizeRecording;
  recorder.start();
  state.mediaRecorder = recorder;

  // Parallel lightweight audio-only recorder for Gemini 2.5 Flash speech analysis
  const audioTracks = state.mediaStream.getAudioTracks();
  if (audioTracks.length > 0) {
    const audioOnlyStream = new MediaStream(audioTracks);
    const audioMime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
      ? 'audio/webm;codecs=opus'
      : MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : '';
    const aRec = audioMime
      ? new MediaRecorder(audioOnlyStream, { mimeType: audioMime })
      : new MediaRecorder(audioOnlyStream);
    aRec.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) state.audioChunks.push(e.data);
    };
    aRec.onstop = () => {
      const type = audioMime || 'audio/webm';
      state.lastAudioBlob = new Blob(state.audioChunks, { type });
      const submitBtn = $('#submit-ai-grade-btn');
      if (submitBtn && state.lastAudioBlob.size > 0) submitBtn.hidden = false;
    };
    aRec.start();
    state.audioRecorder = aRec;
  }

  // Live Web Speech API (optional preview while speaking; separate from Gemini transcription)
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    const rec = new SpeechRecognition();
    rec.lang = 'vi-VN';
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (e) => {
      const now = Date.now();
      const gapSec = (now - state.lastSpeechMs) / 1000;
      if (gapSec >= 1.6 && state.liveTranscript.length > 0) {
        state.pauses.push(Number(gapSec.toFixed(1)));
      }
      state.lastSpeechMs = now;

      let finalStr = '';
      for (let i = 0; i < e.results.length; i++) {
        finalStr += e.results[i][0].transcript + ' ';
      }
      state.liveTranscript = finalStr.trim();
      state.liveFillerCount = countFillers(state.liveTranscript);
      $('#live-filler-chip').textContent = `Ậm ừ: ${state.liveFillerCount}`;
      renderTranscriptText(state.liveTranscript);
    };
    rec.onerror = () => {};
    try {
      rec.start();
      state.recognition = rec;
    } catch (_) {}
  }

  // Timer & live pause monitor
  state.recTimerId = setInterval(() => {
    const elapsedSec = Math.floor((Date.now() - state.recStartMs) / 1000);
    const mm = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
    const ss = String(elapsedSec % 60).padStart(2, '0');
    $('#rec-timer').textContent = `${mm}:${ss}`;
    const silentSec = ((Date.now() - state.lastSpeechMs) / 1000).toFixed(1);
    $('#live-pause-chip').textContent = `Im lặng: ${silentSec}s`;
  }, 250);
}

function stopRecording() {
  state.isRecording = false;
  clearInterval(state.recTimerId);
  if (state.mirrorRafId) {
    cancelAnimationFrame(state.mirrorRafId);
    state.mirrorRafId = null;
  }
  $('#recording-hud').hidden = true;
  $('#record-toggle-btn').classList.remove('recording');
  $('#record-btn-label').textContent = 'Nói lại lần nữa';

  if (state.recognition) {
    try { state.recognition.stop(); } catch (_) {}
    state.recognition = null;
  }
  if (state.audioRecorder && state.audioRecorder.state !== 'inactive') {
    state.audioRecorder.stop();
  }
  if (state.mediaRecorder && state.mediaRecorder.state !== 'inactive') {
    state.mediaRecorder.stop();
  }
}

function finalizeRecording() {
  const durationSec = Math.max(2, Math.round((Date.now() - state.recStartMs) / 1000));
  const mime = state.mirrorMode === 'camera' ? 'video/webm' : 'audio/webm';
  const blob = new Blob(state.recordedChunks, { type: mime });
  if (state.recordedBlobUrl) URL.revokeObjectURL(state.recordedBlobUrl);
  state.recordedBlobUrl = URL.createObjectURL(blob);

  // Switch mirror to playback view (video is already natively mirrored via canvas!)
  $('#mirror-video').hidden = true;
  $('#audio-stage').hidden = true;
  const pv = $('#playback-video');
  pv.src = state.recordedBlobUrl;
  pv.hidden = false;
  $('#playback-badge').hidden = false;
  $('#delete-recording-btn').hidden = false;

  const dlBtn = $('#download-mirror-video-btn');
  if (dlBtn) {
    dlBtn.href = state.recordedBlobUrl;
    dlBtn.download = `lumix-mirror-lan-${state.attempts.length + 1}.${state.mirrorMode === 'camera' ? 'webm' : 'webm'}`;
    dlBtn.hidden = false;
  }

  const submitBtn = $('#submit-ai-grade-btn');
  if (submitBtn) submitBtn.hidden = false;

  const text = state.liveTranscript || '(Chưa có phụ đề tạm trực tiếp. Hãy nhấn “Nộp bài để AI chấm (Gemini 2.5)” để AI nhận diện chính xác từ bản ghi âm gốc.)';
  const wordCount = state.liveTranscript ? state.liveTranscript.split(/\s+/).filter(Boolean).length : Math.round(durationSec * 1.8);
  const fillerCount = state.liveFillerCount;
  const avgPauseSec = state.pauses.length
    ? Number((state.pauses.reduce((a, b) => a + b, 0) / state.pauses.length).toFixed(1))
    : Number(Math.max(0.8, state.baseline.avgPauseSec * 0.85).toFixed(1));
  const fillerPerMin = Number(((fillerCount / durationSec) * 60).toFixed(1));
  const wpm = Math.round((wordCount / durationSec) * 60);

  const attempt = {
    id: Date.now(),
    number: state.attempts.length + 1,
    timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    durationSec,
    fillerCount,
    fillerPerMin,
    avgPauseSec,
    wpm,
    text,
    weakConcept: state.gaps[0]?.label || null,
    simulated: false,
    topicId: state.topicId,
  };

  state.attempts.unshift(attempt);
  $('#attempt-number-label').textContent = attempt.number;
  renderTranscriptText(text);
  renderComparison(attempt);
  renderHistory();
  persistState();
  updateJourneyStrip();
}

/* ==================== SIMULATION (NO CAMERA NEEDED) ==================== */
function runSimulatedAttempt(stage = 1) {
  const topic = getCurrentTopic();
  const sample = stage === 2 ? topic.demoAttempt2 : topic.demoAttempt1;
  const wordCount = sample.text.replace(/\[.*?\]/g, '').split(/\s+/).filter(Boolean).length;
  const fillerPerMin = Number(((sample.fillerCount / sample.durationSec) * 60).toFixed(1));
  const avgPauseSec = Number((sample.pauses.reduce((a, b) => a + b, 0) / sample.pauses.length).toFixed(1));
  const wpm = Math.round((wordCount / sample.durationSec) * 60);

  $('#mirror-placeholder').hidden = true;
  $('#mirror-video').hidden = true;
  $('#playback-video').hidden = true;
  $('#audio-stage').hidden = false;
  $('#playback-badge').hidden = false;
  $('#delete-recording-btn').hidden = false;
  $('#simulate-attempt2-btn').hidden = stage === 2;

  const attempt = {
    id: Date.now(),
    number: stage,
    timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    durationSec: sample.durationSec,
    fillerCount: sample.fillerCount,
    fillerPerMin,
    avgPauseSec,
    wpm,
    text: sample.text,
    weakConcept: sample.weakConcept,
    simulated: true,
  };

  state.attempts.unshift(attempt);
  $('#attempt-number-label').textContent = `${stage} (Mô phỏng)`;
  renderTranscriptText(sample.text);
  renderComparison(attempt);
  renderHistory();
  persistState();
  updateJourneyStrip();
}

function renderTranscriptText(text) {
  let html = escapeHtml(text);
  // Highlight pause markers like [2.8s]
  html = html.replace(/\[(\d+(?:\.\d+)?s)\]/g, '<span class="pause-mark">[$1]</span>');
  // Highlight Vietnamese filler words
  const sortedFillers = [...FILLER_WORDS].sort((a, b) => b.length - a.length);
  sortedFillers.forEach((fw) => {
    const regex = new RegExp(`(^|\\s|[,.;:])(${fw})(?=\\s|[.,;:…!?]|$)`, 'gi');
    html = html.replace(regex, '$1<mark class="filler-mark">$2</mark>');
  });
  $('#transcript-body').innerHTML = html;
}

/* ==================== BASELINE COMPARISON & DIAGNOSIS ==================== */
function renderComparison(attempt) {
  const base = state.baseline;

  const dFiller = attempt.fillerPerMin - base.fillerPerMin;
  const dPause = attempt.avgPauseSec - base.avgPauseSec;
  const dWpm = attempt.wpm - base.wpm;

  $('#m-filler-cur').textContent = attempt.fillerPerMin.toFixed(1);
  $('#m-pause-cur').textContent = attempt.avgPauseSec.toFixed(1);
  $('#m-wpm-cur').textContent = attempt.wpm;

  $('#m-filler-delta').textContent = formatDelta(dFiller, '');
  $('#m-pause-delta').textContent = formatDelta(dPause, 's');
  $('#m-wpm-delta').textContent = formatDelta(dWpm, '');

  setBar('filler', base.fillerPerMin, attempt.fillerPerMin, 16, dFiller <= 1.2);
  setBar('pause', base.avgPauseSec, attempt.avgPauseSec, 4.5, dPause <= 0.45);
  setBar('wpm', base.wpm, attempt.wpm, 180, true);

  // Core LuMix Mirror distinction
  const card = $('#diagnosis-card');
  const tag = $('#diagnosis-tag');
  const body = $('#diagnosis-body');

  const isKnowledgeGap = dPause > 0.45 || dFiller > 2.0 || Boolean(attempt.weakConcept);

  card.classList.remove('state-gap', 'state-style');
  if (isKnowledgeGap) {
    card.classList.add('state-gap');
    tag.className = 'pill-amber';
    tag.textContent = 'Cần ôn khái niệm';
    body.innerHTML = `
      <div class="diagnosis-result">
        <strong class="headline">Ngập ngừng cao hơn mốc đầu vào của bạn</strong>
        <p>Độ dài ngắt nghỉ tăng <strong>${dPause >= 0 ? '+' : ''}${dPause.toFixed(1)}s</strong> và ậm ừ ${dFiller >= 0 ? '+' : ''}${dFiller.toFixed(1)} lần/phút so với bài đầu vào. Điều này cho thấy khả năng cao bạn đang vấp vì <strong>chưa nắm chắc khái niệm</strong>, không phải chỉ do thói quen nói.</p>
        ${attempt.weakConcept ? `<div class="diagnosis-tip"><strong>Gợi ý tự sửa:</strong> Xem lại ý <em>“${escapeHtml(attempt.weakConcept)}”</em> rồi bấm <strong>Mô phỏng lần nói 2</strong> hoặc ghi lại để thấy sự cải thiện!</div>` : ''}
      </div>
    `;
  } else {
    card.classList.add('state-style');
    tag.className = 'pill-teal';
    tag.textContent = 'Đã nắm chắc · Công bằng';
    body.innerHTML = `
      <div class="diagnosis-result">
        <strong class="headline">Mạch lạc ngang hoặc tốt hơn mốc cá nhân!</strong>
        <p>Tốc độ và nhịp ngắt nghỉ của bạn nằm trong ngưỡng tự nhiên so với bài đầu vào (${base.avgPauseSec.toFixed(1)}s/lần nghỉ). Nếu có dừng ngắn, hệ thống xem đó là <strong>phong cách truyền đạt cá nhân</strong>, không đánh giá bạn chưa hiểu bài.</p>
        <div class="diagnosis-tip"><strong>Bước tiếp theo:</strong> Bạn có thể quay lại <em>AI Hỏi ngược</em> để thử thách với giả thiết khó hơn!</div>
      </div>
    `;
  }
}

function setBar(name, baseVal, curVal, maxVal, isGood) {
  const bPct = Math.min(100, Math.max(6, (baseVal / maxVal) * 100));
  const cPct = Math.min(100, Math.max(6, (curVal / maxVal) * 100));
  $(`#bar-${name}-base`).style.width = `${bPct}%`;
  const curEl = $(`#bar-${name}-cur`);
  curEl.style.width = `${cPct}%`;
  curEl.className = `bar-fill bar-cur ${isGood ? 'good' : 'warn'}`;
}

function resetMetricDisplay() {
  ['filler', 'pause', 'wpm'].forEach((k) => {
    $(`#m-${k}-cur`).textContent = '—';
    $(`#m-${k}-delta`).textContent = '—';
    $(`#bar-${k}-base`).style.width = '0%';
    $(`#bar-${k}-cur`).style.width = '0%';
  });
  $('#diagnosis-card').classList.remove('state-gap', 'state-style');
  $('#diagnosis-tag').className = 'pill-subtle';
  $('#diagnosis-tag').textContent = 'Chờ dữ liệu';
  $('#diagnosis-body').innerHTML = '<p class="muted-text">Sau khi nói lại trước Gương, LuMix Mirror sẽ so sánh chỉ số của bạn với <strong>bài đầu vào cá nhân</strong>.</p>';
}

function renderHistory() {
  const list = $('#history-list');
  const totalCount = Math.max(state.attempts.length, state.aiEvaluations.length);
  $('#attempt-count-pill').textContent = `${totalCount} lần`;

  if (!state.aiEvaluations.length && !state.attempts.length) {
    list.innerHTML = '<p class="muted-text">Chưa có lần nói nào được lưu.</p>';
    return;
  }

  const evalCards = state.aiEvaluations.slice(0, 6).map((ev) => `
    <div class="history-item clickable" data-eval-id="${ev.id}" title="Nhấn để xem lại kết quả AI lần này">
      <div>
        <strong>Lần ${ev.attemptNumber} · ${escapeHtml(ev.topicTitle.split('·')[0].trim())}</strong>
        <span>${ev.timestamp} · Gemini 2.5 Flash</span>
      </div>
      <span class="${ev.overallScore >= 7 ? 'pill-teal' : 'pill-amber'}">
        ${ev.overallScore.toFixed(1)} / 10
      </span>
    </div>
  `);

  const localCards = state.attempts.slice(0, 3).map((a) => `
    <div class="history-item">
      <div>
        <strong>Bản ghi ${a.number}${a.simulated ? ' (Mẫu)' : ''}</strong>
        <span>${a.timestamp} · ${a.durationSec}s · ${a.wpm} từ/phút</span>
      </div>
      <span class="${a.fillerPerMin <= state.baseline.fillerPerMin + 1.2 ? 'pill-teal' : 'pill-amber'}">
        ${a.fillerPerMin.toFixed(1)} ậm ừ/p
      </span>
    </div>
  `);

  list.innerHTML = evalCards.concat(localCards).join('');
  list.querySelectorAll('[data-eval-id]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = Number(el.dataset.evalId);
      const ev = state.aiEvaluations.find((x) => x.id === id);
      if (ev) {
        renderAiEvaluation(ev, findPreviousEvaluation(ev));
        $('#ai-evaluation-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function deleteCurrentRecording() {
  if (state.recordedBlobUrl) {
    URL.revokeObjectURL(state.recordedBlobUrl);
    state.recordedBlobUrl = null;
  }
  state.lastAudioBlob = null;
  $('#playback-video').hidden = true;
  $('#playback-badge').hidden = true;
  $('#delete-recording-btn').hidden = true;
  $('#simulate-attempt2-btn').hidden = true;
  if ($('#submit-ai-grade-btn')) $('#submit-ai-grade-btn').hidden = true;
  if ($('#download-mirror-video-btn')) $('#download-mirror-video-btn').hidden = true;
  if (state.mediaStream) {
    $('#mirror-video').hidden = state.mirrorMode !== 'camera';
    $('#audio-stage').hidden = state.mirrorMode !== 'audio';
  } else {
    $('#audio-stage').hidden = true;
    $('#mirror-placeholder').hidden = false;
  }
  $('#transcript-body').innerHTML = '<p class="muted-text">Đã xóa bản ghi cục bộ. Lời nói mới sẽ hiện ở đây.</p>';
}

/* ==================== GEMINI 2.5 FLASH SPEECH GRADING ==================== */
const MAX_AUDIO_BYTES = 15 * 1024 * 1024; // 15 MB

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result || '');
      const base64 = result.split(',')[1] || '';
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function showAiLoading() {
  const sec = $('#ai-evaluation-section');
  sec.hidden = false;
  $('#ai-loading-state').hidden = false;
  $('#ai-error-state').hidden = true;
  $('#ai-results-container').hidden = true;
  sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showAiError(title, message) {
  const sec = $('#ai-evaluation-section');
  sec.hidden = false;
  $('#ai-loading-state').hidden = true;
  $('#ai-results-container').hidden = true;
  $('#ai-error-state').hidden = false;
  $('#ai-error-title').textContent = title;
  $('#ai-error-message').textContent = message;
  sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Dấu vân tay của bản ghi âm: nộp lại đúng bản ghi cũ thì giữ nguyên điểm cũ
async function hashBlob(blob) {
  if (!window.crypto?.subtle) return '';
  const digest = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer());
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

// Chỉ so tiến bộ giữa các lần cùng đề bài và cùng phiên bản rubric
function findPreviousEvaluation(ev) {
  return state.aiEvaluations
    .filter((x) => x.rubricKey === ev.rubricKey && x.topicId === ev.topicId && x.id < ev.id)
    .sort((a, b) => b.id - a.id)[0] || null;
}

async function submitRecordingToGemini() {
  if (state.gradingBusy) return;
  if (!state.lastAudioBlob || state.lastAudioBlob.size === 0) {
    showAiError(
      'Chưa có bản ghi âm để nộp',
      'Vui lòng bật micro (hoặc camera gương), trình bày lại kiến thức và nhấn “Dừng & Xem lại” trước khi bấm Nộp bài.'
    );
    return;
  }

  if (state.lastAudioBlob.size > MAX_AUDIO_BYTES) {
    showAiError(
      'Bản ghi âm vượt quá giới hạn dung lượng',
      `Dung lượng hiện tại ${(state.lastAudioBlob.size / (1024 * 1024)).toFixed(1)} MB vượt giới hạn 15 MB. Hãy trình bày ngắn gọn hơn rồi nộp lại.`
    );
    return;
  }

  if (!state.aiProxyUrl && !state.geminiApiKey) {
    showAiError(
      'Chưa cấu hình Google Gemini 2.5 Flash',
      'Website chạy trên GitHub Pages không nhúng sẵn API Key để bảo mật. Vui lòng nhập URL Cloudflare Worker Proxy hoặc API Key Gemini tạm thời trong mục Cài đặt (chỉ lưu trong phiên hiện tại).'
    );
    return;
  }

  showAiLoading();
  state.gradingBusy = true;

  try {
    const topic = getCurrentTopic();
    const audioBlob = state.lastAudioBlob;
    const rubricKey = LumixAI.rubricKey(topic);
    const audioHash = await hashBlob(audioBlob);
    const sameAudio = audioHash &&
      state.aiEvaluations.find((x) => x.audioHash === audioHash && x.rubricKey === rubricKey);
    if (sameAudio) {
      state.activeEvaluationId = sameAudio.id;
      renderAiEvaluation(sameAudio, findPreviousEvaluation(sameAudio));
      $('#eval-timestamp-pill').textContent = `Lúc ${sameAudio.timestamp} · cùng bản ghi, giữ nguyên điểm`;
      return;
    }

    const result = await callGeminiValidated({
      route: 'grade',
      prompt: LumixAI.buildGradingPrompt(topic),
      schema: LumixAI.gradingSchema(topic),
      audio: {
        mimeType: (audioBlob.type || 'audio/webm').split(';')[0],
        data: await blobToBase64(audioBlob),
      },
      validate: (raw) => LumixAI.evaluateGrading(raw, topic),
    });

    if (result.noSpeech) {
      showAiError(
        'Không nhận diện được lời nói rõ ràng',
        'AI không nghe thấy lời nói rõ trong bản ghi âm. Bạn hãy kiểm tra micro, nói to rõ hơn và ghi lại nhé.'
      );
      return;
    }

    const evaluation = {
      ...result,
      id: Date.now(),
      attemptNumber: state.aiEvaluations.filter((x) => x.topicId === topic.id).length + 1,
      topicId: topic.id,
      topicTitle: topic.title,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      rubricKey,
      audioHash,
    };
    const previousEval = findPreviousEvaluation(evaluation);

    // Save WITHOUT overwriting previous results
    state.aiEvaluations.unshift(evaluation);
    state.activeEvaluationId = evaluation.id;
    persistState();
    renderAiEvaluation(evaluation, previousEval);
    renderHistory();
  } catch (err) {
    showAiError(
      'Kết nối AI phân tích thất bại',
      err?.message || 'Đã xảy ra lỗi khi gửi bản ghi âm tới Google Gemini 2.5 Flash. Vui lòng thử lại.'
    );
  } finally {
    state.gradingBusy = false;
  }
}

function parseAiJsonSafely(text) {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch (_) {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try {
      return JSON.parse(match[0]);
    } catch (_) {
      return null;
    }
  }
}

function normalizeStatusClass(status) {
  const s = String(status || '').toLowerCase();
  if (s.includes('paraphrase')) return 'status-paraphrase';
  if (s.includes('full')) return 'status-full';
  if (s.includes('partial')) return 'status-partial';
  if (s.includes('wrong')) return 'status-wrong';
  return 'status-missing';
}

function renderAiEvaluation(ev, prevEv) {
  $('#ai-evaluation-section').hidden = false;
  $('#ai-loading-state').hidden = true;
  $('#ai-error-state').hidden = true;
  $('#ai-results-container').hidden = false;

  // A. Score & Rubric
  $('#eval-attempt-num').textContent = ev.attemptNumber;
  $('#eval-timestamp-pill').textContent = `Lúc ${ev.timestamp}`;
  $('#eval-overall-score').textContent = ev.overallScore.toFixed(1);
  $('#eval-understanding-pct').textContent = `${ev.understandingPercent}%`;
  $('#eval-understanding-bar').style.width = `${ev.understandingPercent}%`;
  $('#eval-summary-text').textContent = ev.summary;

  $('#rubric-accuracy-val').textContent = `${ev.rubric.accuracy.toFixed(1)} / 4`;
  $('#rubric-accuracy-bar').style.width = `${(ev.rubric.accuracy / 4) * 100}%`;
  $('#rubric-completeness-val').textContent = `${ev.rubric.completeness.toFixed(1)} / 3`;
  $('#rubric-completeness-bar').style.width = `${(ev.rubric.completeness / 3) * 100}%`;
  $('#rubric-explanation-val').textContent = `${ev.rubric.explanation.toFixed(1)} / 2`;
  $('#rubric-explanation-bar').style.width = `${(ev.rubric.explanation / 2) * 100}%`;
  $('#rubric-structure-val').textContent = `${ev.rubric.structure.toFixed(1)} / 1`;
  $('#rubric-structure-bar').style.width = `${(ev.rubric.structure / 1) * 100}%`;

  fillList('#eval-score-notes', ev.scoreNotes, 'Lần chấm này dùng cách tính điểm cũ.');

  // B. Transcript paragraphs
  $('#eval-transcript-paragraphs').innerHTML = ev.paragraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');

  // C. 3-Column Comparison Table
  $('#eval-comparison-tbody').innerHTML = ev.comparisonTable.length
    ? ev.comparisonTable
        .map((row) => {
          const cls = normalizeStatusClass(row.status);
          return `
            <tr>
              <td><strong>${escapeHtml(row.standardPoint || '')}</strong></td>
              <td>${escapeHtml(row.userContent || 'Chưa đề cập')}</td>
              <td>
                <span class="status-badge ${cls}">${escapeHtml(row.statusLabel || row.status || 'Chưa rõ')}</span>
                ${row.note ? `<div class="muted-text" style="margin-top:4px;font-size:11.5px">${escapeHtml(row.note)}</div>` : ''}
              </td>
            </tr>
          `;
        })
        .join('')
    : '<tr><td colspan="3" class="muted-text">Chưa có dòng đối chiếu chi tiết.</td></tr>';

  // D. Feedback lists
  fillList('#fb-strengths-list', ev.strengths, 'Chưa ghi nhận ý nổi bật.');
  fillList('#fb-missing-list', ev.missingPoints, 'Không còn ý chính bị thiếu!');
  fillList('#fb-misconceptions-list', ev.misconceptions, 'Không phát hiện hiểu sai kiến thức.');
  fillList('#fb-suggestions-list', ev.suggestions, 'Hãy tiếp tục luyện nói mạch lạc hơn trước Gương.');
  $('#fb-sample-answer').textContent = ev.sampleAnswer || '';

  // Progress comparison across attempts
  const progCard = $('#progress-comparison-card');
  if (prevEv) {
    progCard.hidden = false;
    const diff = Number((ev.overallScore - prevEv.overallScore).toFixed(1));
    $('#prog-prev-score').textContent = `${prevEv.overallScore.toFixed(1)} / 10`;
    $('#prog-cur-score').textContent = `${ev.overallScore.toFixed(1)} / 10`;
    $('#prog-delta-badge').textContent = diff > 0
      ? `Tiến bộ +${diff.toFixed(1)} điểm`
      : diff === 0
        ? 'Giữ nguyên phong độ'
        : `Giảm ${diff.toFixed(1)} điểm`;

    const improved = [];
    const stillMissing = [];
    ev.comparisonTable.forEach((curRow) => {
      const prevRow = prevEv.comparisonTable.find((r) => r.standardPoint === curRow.standardPoint);
      const curGood = curRow.status === 'full' || curRow.status === 'paraphrase';
      const prevGood = prevRow && (prevRow.status === 'full' || prevRow.status === 'paraphrase');
      if (curGood && prevRow && !prevGood) {
        improved.push(curRow.standardPoint);
      }
      if (curRow.status === 'missing' || curRow.status === 'partial' || curRow.status === 'wrong') {
        stillMissing.push(curRow.standardPoint);
      }
    });

    fillList('#prog-improved-list', improved, 'Củng cố thêm để bật rõ hơn những ý đã cải thiện.');
    fillList('#prog-still-missing-list', stillMissing, 'Tuyệt vời! Bạn đã lấp đầy tất cả các ý chính.');
    $('#prog-summary-note').textContent = diff > 0
      ? `Bạn đã tiến bộ rõ rệt từ lần ${prevEv.attemptNumber} (${prevEv.overallScore.toFixed(1)}) lên lần ${ev.attemptNumber} (${ev.overallScore.toFixed(1)}).`
      : `Kết quả được lưu riêng để bạn tiếp tục đối chiếu và cải thiện ở lần nói tiếp theo.`;
  } else {
    progCard.hidden = true;
  }
}

function fillList(selector, items, fallbackText) {
  const el = $(selector);
  if (!el) return;
  if (!items || !items.length) {
    el.innerHTML = `<li>${escapeHtml(fallbackText)}</li>`;
    return;
  }
  el.innerHTML = items.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
}

function countFillers(text) {
  if (!text) return 0;
  let total = 0;
  const sorted = [...FILLER_WORDS].sort((a, b) => b.length - a.length);
  let remaining = text.toLowerCase();
  sorted.forEach((fw) => {
    const regex = new RegExp(`(^|\\s|[,.;:])${fw}(?=\\s|[.,;:…!?]|$)`, 'gi');
    const matches = remaining.match(regex);
    if (matches) {
      total += matches.length;
      remaining = remaining.replace(regex, ' ');
    }
  });
  return total;
}

function formatDelta(val, unit) {
  const sign = val > 0 ? '+' : '';
  return `${sign}${val.toFixed(unit === 's' ? 1 : val % 1 === 0 ? 0 : 1)}${unit}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

document.addEventListener('DOMContentLoaded', init);
