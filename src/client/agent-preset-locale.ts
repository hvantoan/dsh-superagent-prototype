/**
 * Vietnamese translations for DSH's built-in `settings.agentPreset` namespace,
 * covering the preset picker, header label, management section, and mode guides.
 */
export const AGENT_PRESET_NS = 'settings.agentPreset'

export const agentPresetVi: Record<string, string> = {
  builtInGroup: 'Tích hợp sẵn',
  customGroup: 'Tùy chỉnh',
  sectionIntro: 'Chọn công cụ và cách làm việc của agent. Dùng Chế độ tiêu chuẩn cho công việc hằng ngày, hoặc Chế độ sáng tạo để bổ sung khả năng cho DSH.',

  seatHint: 'Chọn Agent preset cho tác vụ mới của bạn',
  composerSeatHint: 'Chọn Agent preset để tiếp tục tác vụ này',
  composerSeatLabel: 'Agent preset: {name}',
  composerNoticeTitle: 'Bạn có thể chuyển chế độ trước khi bắt đầu cuộc trò chuyện',
  composerNoticeBody: 'Chế độ quyết định công cụ và cách làm việc của agent. Dùng Chế độ tiêu chuẩn để thực hiện công việc, hoặc Chế độ trò chuyện cho hội thoại và tìm kiếm hằng ngày.',
  headerHint: 'Agent preset đã chọn khi tác vụ này bắt đầu',
  nav: 'Agent preset',

  setDefault: 'Đặt làm mặc định cho tác vụ mới',
  view: 'Xem cấu hình',

  presetStandardName: 'Chế độ tiêu chuẩn',
  presetStandardDescription: 'Làm việc với mã nguồn, tệp và thông tin. Phù hợp với hầu hết tác vụ, có sẵn tìm kiếm, chỉnh sửa, lệnh terminal và các công cụ khác khi cần.',
  presetChatName: 'Chế độ trò chuyện',
  presetChatDescription: 'Cuộc trò chuyện tương tự DeepSeek Chat trên web. Agent tìm kiếm web và đọc liên kết khi cần, không đọc hoặc sửa tệp và không chạy lệnh.',
  presetPtcName: 'Chế độ PTC',
  presetPtcDescription: 'Bao gồm toàn bộ khả năng của Chế độ tiêu chuẩn. Phù hợp hơn cho tác vụ gọi công cụ theo lô rồi lọc, sắp xếp, loại trùng, đếm hoặc tổng hợp kết quả.',
  presetMinimalName: 'Chế độ tối giản',
  presetMinimalDescription: 'Agent dùng terminal và đọc ảnh, có nén ngữ cảnh. Hữu ích để kiểm thử và so sánh hiệu năng cơ bản.',
  presetCordisName: 'Chế độ sáng tạo',
  presetCordisDescription: 'Tùy biến DSH qua hội thoại. Để agent viết plugin bổ sung tính năng hoặc giao diện, hoặc kết hợp công cụ và prompt để tạo chế độ riêng.',

  inUse: 'Mặc định tác vụ mới',

  noDescription: 'Chưa có mô tả.',
  brokenBadge: 'Tải thất bại',

  switchRefused: 'Không thể chuyển sang {name}: {reason}',
  standardUnavailable: 'Chế độ tiêu chuẩn hiện không khả dụng. Hãy khôi phục chế độ này hoặc chọn một chế độ khả dụng khác.',

  close: 'Đóng',

  creatorDraft: 'Nhờ agent giúp tôi tạo một preset',
  createPlugin: 'Nhờ agent tạo plugin',
  createPluginDescription: 'Vào Chế độ sáng tạo và tự tạo plugin DSH của riêng bạn',
  createPluginChecking: 'Đang kiểm tra Chế độ sáng tạo có khả dụng không',
  createPluginUnavailable: 'Tạm thời không khả dụng. Mở lại menu này để thử lại',
  createPluginMissing: 'Cấu hình này không bao gồm Chế độ sáng tạo',

  // Guide copy
  modeExplanation: 'Chi tiết chế độ',
  howToUse: 'Cách sử dụng',
  guideSections: 'Các phần hướng dẫn',
  guideExampleTask: 'Tác vụ ví dụ',
  guideCopy: 'Sao chép',
  guideCopied: 'Đã sao chép',
  guideFootnotes: 'Chú thích',
  guideStandardIntro: 'Chọn Chế độ tiêu chuẩn khi bắt đầu một tác vụ mới. Mô tả điều bạn muốn hoàn thành, chỉ ra các tệp liên quan và nêu cách kiểm tra kết quả.',
  guideStandardExplanation: [
    '### Cách hoạt động',
    'Agent gọi trực tiếp các công cụ để đọc/sửa tệp, tìm kiếm và chạy lệnh terminal. Bao gồm Skills, lập kế hoạch, mục tiêu, subagent, workflow, quản lý plugin, kiểm tra runtime chỉ đọc và nén ngữ cảnh.',
    'Với các câu hỏi về DSH hoặc công việc tạo plugin/preset bạn yêu cầu, skill dsh-doc sẽ hướng dẫn agent tra cứu tài liệu và mã nguồn đã cài đặt. Hướng dẫn của nó chỉ được nạp khi được yêu cầu hoặc liên quan; việc nạp không làm thay đổi tệp, công cụ hay profile.',
    '### Khi nào nên chọn',
    'Bắt đầu từ đây cho việc lập trình, xử lý tệp và nghiên cứu hằng ngày. Chế độ tiêu chuẩn cũng có thể viết script và xử lý tệp theo lô. PTC thay đổi cách tổ chức các lượt gọi công cụ; không bắt buộc phải dùng cho tác vụ theo lô.',
  ].join('\n\n'),
  guideStandardUsage: [
    '### Sửa một lỗi',
    '> Tìm nguyên nhân vì sao gửi biểu mẫu tìm kiếm hai lần làm kết quả biến mất. Sửa lỗi và chạy các bài kiểm thử liên quan. Giải thích nguyên nhân và những gì đã thay đổi.',
    'Kết quả mong đợi: thay đổi mã nguồn, kết quả test liên quan và giải thích nguyên nhân.',
    '### Sắp xếp ghi chú dự án',
    '> Đọc các ghi chú Markdown trong dự án này. Tóm tắt các quyết định đã thống nhất và câu hỏi còn mở, kèm liên kết đến tệp nguồn.',
    'Kết quả mong đợi: bản tóm tắt có trích dẫn để bạn đối chiếu với ghi chú gốc.',
  ].join('\n\n'),
  guideChatIntro: 'Chọn Chế độ trò chuyện khi bắt đầu tác vụ dạng hội thoại: đặt câu hỏi, trao đổi ý tưởng hoặc nhờ tra cứu thông tin trên web.',
  guideChatExplanation: [
    '### Bao gồm những gì',
    'Một system prompt một câu, tìm kiếm web và đọc liên kết. Với mỗi tin nhắn, mô hình được cung cấp ngày, thứ và ngôn ngữ. Lịch sử cũ được tự động nén khi ngữ cảnh đầy; dùng /compact khi agent đang rảnh để nén thủ công. Preset tích hợp sẵn không nạp Skills, lập kế hoạch, công cụ tệp hay terminal.',
    '### Khi nào nên chọn',
    'Dùng cho hội thoại và các câu trả lời cần thông tin mới trên web. Chế độ này không thể đọc hay sửa tệp trong workspace hoặc chạy lệnh; hãy chọn Chế độ tiêu chuẩn cho các việc đó.',
  ].join('\n\n'),
  guideChatUsage: [
    '### Hỏi thông tin mới',
    '> Bản phát hành ổn định mới nhất của Node.js có gì thay đổi? Liệt kê các thay đổi chính và dẫn liên kết tới nguồn.',
    'Kết quả mong đợi: câu trả lời ngắn gọn kèm liên kết đến các trang đã tham khảo.',
    '### Trao đổi ý tưởng',
    '> Tôi đang chuẩn bị một bài nói 10 phút về prompt caching cho đội kỹ thuật. Gợi ý dàn ý và một ví dụ đáng trình bày.',
    'Kết quả mong đợi: dàn ý ngay trong cuộc trò chuyện. Không tạo tệp nào.',
  ].join('\n\n'),
  guidePtcIntro: 'Chọn Chế độ PTC khi bắt đầu tác vụ mới. Chỉ rõ tệp đầu vào, quy tắc xử lý và định dạng đầu ra. Agent sẽ viết mã.',
  guidePtcExplanation: [
    '### Cách gọi công cụ',
    'PTC là Programmatic Tool Calling (gọi công cụ bằng chương trình). Trong preset tích hợp sẵn này, agent dùng run_code để viết chương trình TypeScript gọi các công cụ qua SDK được sinh sẵn. Chương trình có thể dùng vòng lặp, điều kiện, xử lý lỗi và gọi đồng thời khi phù hợp.',
    '### Những gì trả về cho mô hình',
    'Kết quả công cụ được đưa vào chương trình trước để lọc và kết hợp. Mô hình nhận phần chương trình in ra hoặc trả về; kết quả hình ảnh được đính kèm riêng. Các lượt gọi công cụ lồng nhau vẫn được ghi nhận và chịu sự kiểm soát quyền.',
    '### So với Chế độ tiêu chuẩn',
    'Cả hai chế độ đều xử lý được lập trình và tác vụ theo lô. Chế độ tiêu chuẩn đưa từng công cụ ra trực tiếp; PTC tổ chức các lượt gọi công cụ trong mã. Preset PTC hiện tắt công cụ workflow. Tốc độ và lượng token phụ thuộc vào tác vụ và cách chương trình xử lý kết quả.',
  ].join('\n\n'),
  guidePtcUsage: [
    '### Kiểm tra loạt tệp cấu hình',
    '> Kiểm tra toàn bộ tệp JSON trong configs/. Liệt kê trường bắt buộc bị thiếu và giá trị sai theo schema.json. Lưu CSV mỗi lỗi một dòng. Ghi cả tệp không đọc được vào báo cáo và tiếp tục kiểm tra phần còn lại. Giữ nguyên tệp gốc.',
    'Kết quả mong đợi: tóm tắt lỗi và báo cáo CSV. Chương trình có thể lặp cùng một kiểm tra, xử lý từng lỗi riêng lẻ và gom kết quả.',
    '### Tổng hợp log lỗi',
    '> Phân tích các tệp log trong logs/. Nhóm lỗi theo dịch vụ và loại lỗi. Hiển thị 10 nhóm phổ biến nhất kèm một ví dụ mỗi nhóm. Lưu toàn bộ số lượng vào CSV.',
    'Kết quả mong đợi: các nhóm lỗi hàng đầu và bảng thống kê đầy đủ. Dữ liệu trung gian được tổng hợp trong chương trình trước khi gửi bản tóm tắt tới mô hình.',
  ].join('\n\n'),
  guideMinimalIntro: 'Chọn Chế độ tối giản cho tác vụ mới. Khi so sánh, hãy giữ nguyên mô hình, quyền, đầu vào và trạng thái workspace ban đầu giữa các lượt chạy.',
  guideMinimalExplanation: [
    '### Bao gồm những gì',
    'Một công cụ shell bền vững, read_image và một system prompt cố định. Đọc ảnh cần mô hình hỗ trợ hình ảnh. Lịch sử cũ được tự động nén khi ngữ cảnh đầy; dùng /compact khi agent đang rảnh để nén thủ công. Preset tích hợp sẵn không nạp Skills, lập kế hoạch hay ngữ cảnh runtime tiêu chuẩn.',
    '### Khi nào nên chọn',
    'Dùng làm mốc cơ sở cho thử nghiệm và so sánh. Agent vẫn có thể đọc tệp và chạy script qua lệnh shell, nhưng có ít công cụ tích hợp để quản lý tác vụ dài. Ít công cụ hơn không nhất thiết dễ dùng hơn cho người mới.',
  ].join('\n\n'),
  guideMinimalUsage: [
    '### So sánh khi sửa một lỗi nhỏ',
    '> Chạy các bài kiểm thử của dự án này, tìm nguyên nhân lỗi và thực hiện bản sửa nhỏ nhất. Chạy lại các test liên quan và báo cáo kết quả.',
    'Chạy cùng tác vụ riêng biệt ở Chế độ tiêu chuẩn và Chế độ tối giản từ cùng trạng thái ban đầu. So sánh mức độ hoàn thành, lượt gọi công cụ và thay đổi tạo ra. Chế độ tối giản thực hiện mọi thao tác qua lệnh terminal.',
  ].join('\n\n'),
  guideCordisIntro: 'Chọn Chế độ sáng tạo cho tác vụ mới. Mô tả khả năng bạn muốn, nơi nó sẽ xuất hiện và cách bạn kiểm chứng.',
  guideCordisExplanation: [
    '### Bạn có thể tạo gì',
    'Chế độ sáng tạo tập trung vào việc tùy biến DSH. Nó chia sẻ khả năng kiểm tra runtime chỉ đọc và hướng dẫn dsh-doc với Chế độ tiêu chuẩn. Agent có thể tạo plugin bổ sung tính năng hoặc giao diện, hoặc tạo preset kết hợp công cụ và prompt cho một công việc cụ thể.',
    '### Plugin và chế độ',
    'Plugin bổ sung khả năng cho DSH như công cụ, kết nối dịch vụ hoặc mục giao diện. Chế độ là một Agent preset chọn lọc công cụ và định nghĩa cách agent làm việc trong một tác vụ. Plugin có thể được đưa vào một preset tùy chỉnh.',
    '### Cách kết quả có hiệu lực',
    'Yêu cầu agent cài đặt và kiểm chứng kết quả chứ không chỉ sinh mã nguồn. Plugin có thể nạp ngay hoặc cần khởi động lại tùy vào phần nó thay đổi. Preset mới tạo sẽ được chọn khi bắt đầu tác vụ mới.',
  ].join('\n\n'),
  guideCordisUsage: [
    '### Thêm giao diện',
    '> Tạo một plugin DSH thêm mục ghi chú dự án vào sidebar. Cho phép duyệt các tệp Markdown trong workspace này và xem trước ghi chú được chọn. Cài đặt và kiểm tra trang mở được.',
    'Kết quả mong đợi: plugin đã cài có mục sidebar và trang xem trước hoạt động, kèm các bước kích hoạt còn lại nếu có.',
    '### Thêm công cụ',
    '> Tạo plugin có công cụ đọc báo cáo test của dự án này và tóm tắt các test lỗi. Đăng ký và kiểm chứng bằng một báo cáo mẫu.',
    'Kết quả mong đợi: plugin có công cụ gọi được và một lượt gọi mẫu đã kiểm chứng.',
    '### Tạo chế độ riêng',
    '> Tạo chế độ "Code review" dựa trên Chế độ tiêu chuẩn. Ưu tiên tìm lỗi tiềm ẩn và khoảng trống test, trích dẫn đường dẫn và số dòng, và hỏi trước khi sửa tệp. Lưu thành một preset có thể chọn.',
    'Kết quả mong đợi: preset tùy chỉnh cho tác vụ mới. Các chỉ dẫn review định hướng agent; cài đặt quyền quyết định những hành động agent được phép thực thi.',
  ].join('\n\n'),
}
