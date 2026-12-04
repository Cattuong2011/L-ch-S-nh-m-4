export interface SlideMeta {
  id: string;
  index: string;
  navLabel: string;
  title: string;
}

export interface TimelineMilestone {
  year: string;
  era: string;
  title: string;
  summary: string;
  detail: string;
}

export interface ArchitectureElement {
  id: string;
  code: string;
  name: string;
  material: string;
  dimensions: string;
  description: string;
  curatorNote: string;
}

export interface ConservationPillar {
  index: string;
  title: string;
  scope: string;
  description: string;
  standard: string;
}

export const HERITAGE_IMAGES = {
  heroFacade: '/src/assets/images/saigon_post_office_exterior_real_1796406718375.jpg',
  introHall: '/src/assets/images/saigon_post_office_hall_real_1796406717937.jpg',
  historyCorridor: '/src/assets/images/saigon_post_office_booths_real_1796406719057.jpg',
  architectureVault: '/src/assets/images/saigon_post_office_vault_real_1796406721126.jpg',
  conservationDetail: '/src/assets/images/saigon_post_office_facade_craft_real_1796406721946.jpg',
  closingTwilight: '/src/assets/images/saigon_post_office_night_real_1796406721146.jpg',
} as const;

export const SLIDES: SlideMeta[] = [
  {
    id: 'trang-chu',
    index: '01',
    navLabel: 'Trang chủ',
    title: 'Trang chủ',
  },
  {
    id: 'gioi-thieu',
    index: '02',
    navLabel: 'Giới thiệu',
    title: 'Giới thiệu',
  },
  {
    id: 'lich-su',
    index: '03',
    navLabel: 'Lịch sử',
    title: 'Lịch sử hình thành',
  },
  {
    id: 'kien-truc',
    index: '04',
    navLabel: 'Kiến trúc',
    title: 'Kiến trúc',
  },
  {
    id: 'bao-ton',
    index: '05',
    navLabel: 'Bảo tồn',
    title: 'Công tác bảo tồn',
  },
  {
    id: 'ket-thuc',
    index: '06',
    navLabel: 'Kết thúc',
    title: 'Kết thúc',
  },
];

export const ACCESSION_FACTS = [
  { label: 'Địa điểm', value: 'Số 02 Công xã Paris, Quận 1, TP.HCM' },
  { label: 'Khởi công & Khánh thành', value: '1886 — 1891' },
  { label: 'Kiến trúc sư chủ trì', value: 'Auguste-Henri Vildieu & Alfred Foulhoux' },
  { label: 'Kết cấu vòm thép', value: 'Xưởng cơ khí Gustave Eiffel' },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '1860 — 1863',
    era: 'Sở Điện tín đầu tiên',
    title: 'Những dòng điện tín đầu tiên tại Gia Định',
    summary:
      'Ngày 13 tháng 1 năm 1863, Sở Bưu điện Sài Gòn chính thức mở cửa phục vụ công chúng bằng công trình tiền thân bằng gỗ và gạch đơn giản.',
    detail:
      'Đây là đầu mối thông tin liên lạc hiện đại đầu tiên kết nối Nam Kỳ với mạng lưới bưu chính đường biển quốc tế, đặt nền móng cho vị trí trung tâm giao thương tại Công xã Paris.',
  },
  {
    year: '1886 — 1891',
    era: 'Kiến thiết công trình hiện hữu',
    title: 'Bản thiết kế giao thoa Tân cổ điển và kết cấu thép',
    summary:
      'Kiến trúc sư Auguste-Henri Vildieu cùng cộng sự Alfred Foulhoux thiết kế lại toàn bộ tòa nhà theo quy mô bề thế kéo dài 5 năm.',
    detail:
      'Hệ thống khung vòm sắt chịu lực tại sảnh chính được chế tác và vận chuyển từ xưởng của kỹ sư Gustave Eiffel, tạo nên không gian mái vòm vượt nhịp hiếm có tại Đông Dương thế kỷ XIX.',
  },
  {
    year: '1892',
    era: 'Hoàn thiện mỹ thuật nội thất',
    title: 'Hai bức bản đồ lịch sử bằng sơn dầu trên tường vòm',
    summary:
      'Ngay sau ngày khánh thành, hai bản đồ đường dây điện tín và địa lý Nam Kỳ – Cao Miên năm 1892 được vẽ trực tiếp trên hai đầu hồi đại sảnh.',
    detail:
      'Trải qua hơn một thế kỷ, từng đường nét địa danh cổ và mạng lưới điện tín ven biển vẫn giữ được độ sắc nét, trở thành tư liệu bản đồ học sống động.',
  },
  {
    year: '1975 — Nay',
    era: 'Di sản sống giữa lòng đô thị',
    title: 'Chứng nhân lịch sử và bưu cục hoạt động liên tục',
    summary:
      'Tròn 135 năm tồn tại, Bưu điện Thành phố Hồ Chí Minh vẫn duy trì chức năng giao dịch bưu chính song hành cùng giá trị tham quan di sản.',
    detail:
      'Mỗi năm công trình đón hàng triệu lượt du khách trong nước và quốc tế đến chiêm ngưỡng kiến trúc, viết bưu thiếp tay và lưu giữ ký ức Sài Gòn.',
  },
];

export const ARCHITECTURE_ELEMENTS: ArchitectureElement[] = [
  {
    id: 'mat-tien',
    code: 'KT.01',
    name: 'Mặt tiền Tân cổ điển & Đồng hồ trung tâm',
    material: 'Vữa vôi màu vàng đất trầm, cửa chớp gỗ xanh rêu đậm, phù điêu đắp nổi',
    dimensions: 'Chiều dài mặt đứng ~82 m · Trục đối xứng 3 nhịp',
    description:
      'Hệ cửa vòm liên hoàn kết hợp cùng trán tường tam giác cổ điển nâng đỡ chiếc đồng hồ tròn truyền thống từ thế kỷ XIX. Dưới mái hiên, từng ô phù điêu khắc tên các nhà phát minh ngành điện tín và viễn thông thế giới.',
    curatorNote:
      'Sắc vàng nâu trầm ấm của tường ngoài giúp giảm độ chói nắng nhiệt đới đồng thời hòa quyện tự nhiên với hàng cây cổ thụ quảng trường.',
  },
  {
    id: 'mai-vom',
    code: 'KT.02',
    name: 'Mái vòm thép & Kính lấy sáng Eiffel',
    material: 'Thép đinh tán sơn xanh đồng, kính mờ tản quang',
    dimensions: 'Nhịp vòm chính rộng 18 m · Cao đỉnh vòm ~16 m',
    description:
      'Toàn bộ đại sảnh được che phủ bởi hệ vì kèo sắt uốn cong theo mô hình nhà ga châu Âu cuối thế kỷ XIX. Ánh sáng tự nhiên xuyên qua lớp kính trần tạo nên độ sáng dịu nhẹ và thông gió đối lưu quanh năm.',
    curatorNote:
      'Sự kết hợp giữa cột sắt thanh mảnh và tường gạch dày mang lại cảm giác thoáng đãng dù giữa mùa khô phương Nam.',
  },
  {
    id: 'ban-do',
    code: 'KT.03',
    name: 'Hai bức bản đồ địa lý & Mạng lưới điện tín 1892',
    material: 'Màu khoáng trên nền vữa truyền thống',
    dimensions: 'Đặt đối xứng tại hai đầu hồi phía Tây và Đông đại sảnh',
    description:
      'Bức bên trái tái hiện bản đồ Nam Kỳ và Campuchia năm 1892; bức bên phải ghi lại hệ thống đường dây điện tín dọc miền Nam Việt Nam và Đông Dương thời kỳ đầu.',
    curatorNote:
      'Đây là hai tác phẩm đồ họa kiến trúc nguyên bản hiếm hoi còn tồn tại nguyên vẹn ngay trong không gian làm việc công cộng.',
  },
  {
    id: 'buong-dien-thoai',
    code: 'KT.04',
    name: 'Dãy buồng điện thoại gỗ & Nền gạch bông cổ',
    material: 'Gỗ tếch nguyên khối, kính mài vát, đồng thau đúc số',
    dimensions: '14 buồng điện thoại dọc hai hành lang cánh',
    description:
      'Những buồng gỗ nâu trầm với cánh cửa gấp thanh lịch cùng nền gạch hoa văn hình học tông kem – nâu đất đã chứng kiến hàng triệu cuộc gọi đường dài và những bức thư tay qua nhiều thế hệ.',
    curatorNote:
      'Ngày nay một số buồng gỗ được chuyển đổi khéo léo thành điểm tra cứu thông tin và bán đồ lưu niệm di sản nhưng vẫn giữ nguyên cấu trúc mộc nguyên bản.',
  },
];

export const CONSERVATION_PILLARS: ConservationPillar[] = [
  {
    index: '01',
    title: 'Phục hồi sắc vàng nâu nguyên bản (2014 — 2015)',
    scope: 'Mặt đứng ngoại thất & Phù điêu vữa cổ',
    description:
      'Sau đợt sơn thử nghiệm năm 2014 gây nhiều tranh luận trong giới kiến trúc sư và người dân Sài Gòn vì sắc vàng quá rực, đơn vị thi công đã hiệu chỉnh lại công thức sơn theo mẫu sắc tố vàng đất trầm cổ điển, trả lại vẻ trầm mặc đúng tinh thần di sản.',
    standard: 'Đối chiếu hồ sơ lưu trữ & tham vấn hội đồng kiến trúc',
  },
  {
    index: '02',
    title: 'Bảo dưỡng kết cấu thép & Mái kính thông gió',
    scope: 'Hệ khung vì kèo đại sảnh',
    description:
      'Các thanh giằng thép đinh tán thế kỷ XIX được kiểm tra định kỳ độ ăn mòn trong khí hậu nhiệt đới ẩm, phủ lớp bảo vệ màu đồng ô-liu trầm nhằm chống oxy hóa mà không làm mất dấu ấn công nghệ luyện kim cổ.',
    standard: 'Kiểm định chịu lực & bảo toàn nguyên trạng vật liệu',
  },
  {
    index: '03',
    title: 'Gìn giữ đồ mộc nội thất & Tác phẩm bản đồ 1892',
    scope: 'Quầy giao dịch gỗ, buồng điện thoại & tranh tường',
    description:
      'Quầy giao dịch dài bằng gỗ gụ, các băng ghế chờ và dãy buồng điện thoại được xử lý bằng dầu dưỡng gỗ tự nhiên; hai bức bản đồ 1892 được kiểm soát độ ẩm bề mặt để ngăn bong tróc lớp màu khoáng.',
    standard: 'Can thiệp tối thiểu — Tôn trọng dấu tích thời gian',
  },
  {
    index: '04',
    title: 'Cân bằng giữa Bưu cục sống và Điểm đến di sản',
    scope: 'Quản lý vận hành không gian công cộng',
    description:
      'Khác với nhiều công trình cổ bị bảo tàng hóa hoàn toàn, Bưu điện Thành phố vẫn mở cửa miễn phí mỗi ngày để người dân gửi thư, mua tem và du khách cảm nhận nhịp thở bưu chính sống động.',
    standard: 'Di sản sống gắn kết cộng đồng đô thị hiện đại',
  },
];

export const VISITOR_INFO = [
  { label: 'Địa chỉ', value: 'Số 02 Công xã Paris, P. Bến Nghé, Q.1, TP.HCM' },
  { label: 'Giờ mở cửa', value: 'Thứ 2 – Thứ 7: 07:30 – 18:00 · Chủ nhật: 08:00 – 17:00' },
  { label: 'Vé tham quan', value: 'Miễn phí vào cửa khu vực đại sảnh' },
  { label: 'Trải nghiệm gợi ý', value: 'Gửi bưu thiếp viết tay & chiêm ngưỡng mái vòm 1891' },
];
