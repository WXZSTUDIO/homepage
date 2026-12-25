// Complete Multilingual Data & Localization System (ZH / EN / KO)

export type Language = 'zh' | 'ko' | 'en';

export const getInitialLanguage = (): Language => {
  if (typeof window === 'undefined') return 'ko';
  try {
    const saved = localStorage.getItem('app_lang') as Language;
    if (saved === 'zh' || saved === 'ko' || saved === 'en') return saved;
  } catch (e) {
    // private mode
  }
  return 'ko';
};

export interface LocalizedProject {
  id: string;
  category: 'brand' | 'video' | 'ai' | 'package';
  categoryLabel: { zh: string; en: string; ko: string };
  title: { zh: string; en: string; ko: string };
  client: { zh: string; en: string; ko: string };
  year: string;
  description: { zh: string; en: string; ko: string };
  deliverables: { zh: string[]; en: string[]; ko: string[] };
  videoSrc?: string;
  tags: { zh: string[]; en: string[]; ko: string[] };
  featured?: boolean;
}

export interface LocalizedCareer {
  id: string;
  company: { zh: string; en: string; ko: string };
  period: string;
  duration: { zh: string; en: string; ko: string };
  role: { zh: string; en: string; ko: string };
  type: { zh: string; en: string; ko: string };
  highlights: { zh: string[]; en: string[]; ko: string[] };
}

export interface LocalizedStrength {
  id: string;
  number: string;
  title: { zh: string; en: string; ko: string };
  subtitle: { zh: string; en: string; ko: string };
  desc: { zh: string; en: string; ko: string };
  keyPoints: { zh: string[]; en: string[]; ko: string[] };
  tags: { zh: string[]; en: string[]; ko: string[] };
}

export const I18N_PROJECTS: LocalizedProject[] = [
  {
    id: 'shinsegae-dutyfree',
    category: 'video',
    categoryLabel: {
      zh: '商业视频与短视频',
      en: 'Commercial & Video',
      ko: '상업 영상 & 숏폼'
    },
    title: {
      zh: '新世界免税店 × 中韩跨境美妆宣传战役',
      en: 'Shinsegae Duty Free Global Campaign',
      ko: '신세계면세점 중화권 글로벌 뷰티 캠페인'
    },
    client: {
      zh: '新世界免税店',
      en: 'Shinsegae Duty Free',
      ko: '신세계면세점'
    },
    year: '2023 - 2024',
    description: {
      zh: '主导策划并摄制新世界免税店中韩跨境短视频系列。将首尔都市奢华夜景与高端美妆结合，针对抖音平台的推荐逻辑优化内容结构，累计获得数百万次曝光。',
      en: 'Produced commercial short-form campaigns for Shinsegae Duty Free in Seoul, pairing nocturnal cityscapes with luxury skincare.',
      ko: '신세계면세점의 중화권 타깃 숏폼 영상 시리즈 기획·연출·촬영. 세련된 서울의 도시 야경과 프리미엄 뷰티 제품을 결합해 높은 조회수를 기록했습니다.'
    },
    deliverables: {
      zh: ['短视频全案策划与分镜大纲', '现场双机位拍摄与电影级构图', 'DaVinci Resolve 调色与特效合成', '抖音与 TikTok 封面设计'],
      en: ['Creative Concept & Scriptwriting', 'On-Site Cinematography & Lighting', 'DaVinci Resolve HDR Color Grading', 'Social Thumbnail Optimization'],
      ko: ['영상 기획 및 숏폼 대본 작성', '현장 촬영 디렉팅 & 카메라 세팅', '다빈치 리졸브 색보정 & 모션 그래픽', '도우인/틱톡 썸네일 최적화']
    },
    videoSrc: 'https://wxzstudio.github.io/videos/portfolio-shinsegae.mp4',
    tags: {
      zh: ['商业广告', '短视频', '免税美妆', '抖音营销'],
      en: ['Commercial', 'Short-form', 'Duty Free', 'Douyin'],
      ko: ['상업 광고', '숏폼', '면세 뷰티', '도우인 마케팅']
    },
    featured: true,
  },
  {
    id: 'amorepacific-social-assets',
    category: 'brand',
    categoryLabel: {
      zh: '品牌与视觉识别',
      en: 'Brand & Identity',
      ko: '브랜드 & VI'
    },
    title: {
      zh: '爱茉莉太平洋 (HERA · IOPE) 社交营销视觉体系',
      en: 'Amorepacific (HERA · IOPE) Social Visual Suite',
      ko: '아모레퍼시픽 헤라·아이오페 소셜 비주얼 에셋'
    },
    client: {
      zh: '爱茉莉太平洋集团',
      en: 'Amorepacific Group',
      ko: '아모레퍼시픽'
    },
    year: '2023 - 2025',
    description: {
      zh: '统筹爱茉莉太平洋旗下代表性品牌 HERA（赫妍）与 IOPE（艾诺碧）的小红书官方视觉。建立符合中国市场审美的图文规范与排版系统。',
      en: 'Designed Xiaohongshu social asset guidelines and product detail pages for leading Korean luxury skincare brands.',
      ko: '아모레퍼시픽 대표 브랜드 헤라와 아이오페의 샤오홍슈 소셜 미디어 비주얼 에셋 총괄. 브랜드 감도를 유지하는 비주얼 가이드를 수립했습니다.'
    },
    deliverables: {
      zh: ['小红书信息流封面设计', '电商新品上市详细介绍长图', '官方社媒视觉规范资产库', '跨境营销图文模板组件化'],
      en: ['Xiaohongshu Feed Cover Design', 'Launch Detail Pages Layout', 'Official Visual Asset Guidelines', 'Cross-Border Graphic Components'],
      ko: ['샤오홍슈 피드 썸네일 디자인', '신제품 런칭 상세페이지 레이아웃', '브랜드 톤앤매너 비주얼 에셋 가이드', '소셜 인터랙티브 비주얼']
    },
    tags: {
      zh: ['高端美妆', '社交物料', '封面设计', '小红书'],
      en: ['K-Beauty', 'Social Assets', 'CTR Boost', 'Xiaohongshu'],
      ko: ['K-뷰티', '소셜 에셋', '클릭률 최적화', '샤오홍슈']
    },
    featured: true,
  },
  {
    id: 'ai-generative-visual-system',
    category: 'ai',
    categoryLabel: {
      zh: 'AI生成探索',
      en: 'AI Generative',
      ko: 'AI 생성 디자인'
    },
    title: {
      zh: 'AI生成视觉工作流与未来空间雕塑探索',
      en: 'AI Generative Synthesis & 3D Spatial Systems',
      ko: 'AI 제너레이티브 비주얼 워크플로우 & 3D 조형'
    },
    client: {
      zh: '独立创新研发实验室',
      en: 'Autonomous Creative Lab',
      ko: '자체 크리에이티브 R&D 랩'
    },
    year: '2024 - 2026',
    description: {
      zh: '将 ComfyUI 节点工作流、Midjourney 与 3D 有机造型接入商业视觉出图流程，用于概念探索、分镜预演与高精度成图。',
      en: 'A generative AI pipeline uniting ComfyUI, custom prompts, and biomimetic 3D forms, used for concept exploration and high-resolution commercial output.',
      ko: 'ComfyUI 워크플로우와 프롬프트 엔지니어링, 3D 조형을 결합한 비주얼 프로덕션 파이프라인. 상업 룩북과 콘셉트 시각화에 활용합니다.'
    },
    deliverables: {
      zh: ['ComfyUI定制化图像生成工作流', 'Midjourney高精度商业提示词库', '未来主义参数化3D造型渲染', '超高分辨率多通道合成修图'],
      en: ['Custom ComfyUI Node Pipelines', 'Midjourney Commercial Prompt Library', 'Futuristic 3D Spatial Renders', 'High-Res Multi-Pass Compositing'],
      ko: ['ComfyUI 커스텀 파이프라인 구축', 'Midjourney 프롬프트 튜닝', '초현실 미래주의 3D 조형 시각화', '고해상도 커머셜 에셋 합성']
    },
    tags: {
      zh: ['AI生产力', 'ComfyUI', 'Midjourney', '未来概念'],
      en: ['AI Workflow', 'ComfyUI', 'Midjourney', 'Future Concept'],
      ko: ['AI 워크플로우', 'ComfyUI', 'Midjourney', '미래 콘셉트']
    },
    featured: true,
  },
  {
    id: 'eke-organic-skincare-vi',
    category: 'brand',
    categoryLabel: {
      zh: '品牌与视觉识别',
      en: 'Brand & Identity',
      ko: '브랜드 & VI'
    },
    title: {
      zh: 'eke 有机美妆品牌视觉全案与包材工程',
      en: 'eke Cosmetics Full Brand Identity System',
      ko: '이케이(eke) 유기농 코스메틱 BI/VI 및 패키지'
    },
    client: {
      zh: '三友生命科学 (eke)',
      en: 'Samwoo Life Science (eke)',
      ko: '삼우생명과학㈜ (eke)'
    },
    year: '2021 - 2022',
    description: {
      zh: '为纯天然极简护肤品牌 eke 构建完整品牌识别系统，包含定制字标、洞石色调外包装、容器丝网印工艺规范及全套线下印刷品落地。',
      en: 'Comprehensive brand identity system for organic skincare eke, featuring bespoke typography, travertine-toned packaging, and print standards.',
      ko: '내추럴 럭셔리 코스메틱 브랜드 eke의 브랜드 로고마크, 트래버틴 톤의 패키지 지함 및 용기 실크인쇄, 소셜미디어 런칭 비주얼 아이덴티티 전면 구축.'
    },
    deliverables: {
      zh: ['品牌VI视觉规范手册制定', '化妆品容器与包装外盒工业设计', '线下特种纸选材与印刷实地监理', '品牌创刊号全套静物大片拍摄'],
      en: ['Brand Identity Guidelines Manual', 'Cosmetic Packaging & Box Structural Design', 'Paper Selection & Print Production Supervision', 'Launch Still-Life Art Direction'],
      ko: ['브랜드 BI/VI 가이드라인 수립', '화장품 용기 및 패키지 박스 설계', '오프라인 인쇄 감리 및 지질 선정', '런칭 캠페인 화보 기획']
    },
    tags: {
      zh: ['品牌设计', '包装设计', '视觉识别', '美妆护肤'],
      en: ['Branding', 'Package Design', 'VI System', 'Cosmetics'],
      ko: ['브랜딩', '패키지 디자인', 'VI 시스템', '코스메틱']
    },
    featured: false,
  },
  {
    id: 'seoul-fashion-runway-reel',
    category: 'video',
    categoryLabel: {
      zh: '商业视频与短视频',
      en: 'Commercial & Video',
      ko: '상업 영상 & 숏폼'
    },
    title: {
      zh: '首尔时装周秀场记录与明星直拍剪辑',
      en: 'Seoul Fashion Week Runway & Celebrity Reel',
      ko: '서울패션위크 런웨이 & 아티스트 직캠'
    },
    client: {
      zh: '首尔时装周 / ZEROBASEONE 直拍',
      en: 'Seoul Fashion Week / ZEROBASEONE Cam',
      ko: '서울패션위크 / ZEROBASEONE 현장 촬영'
    },
    year: '2024',
    description: {
      zh: '在时装周现场单人执机抓拍走秀动态与明星后台瞬间。精准把控现场多变灯光，通过慢门特写与高速机位捕捉极具情绪张力的短视频成片。',
      en: 'High-energy fashion runway documentation and dynamic artist side-shot production featuring cinematic handheld gimbal and HDR color grading.',
      ko: '패션위크 런웨이 및 K-POP 셀러브리티 현장 촬영. 현장의 다이내믹한 텐션을 즉각적으로 포착하고 고속 숏폼 릴스로 가공하여 글로벌 팬덤에 확산.'
    },
    deliverables: {
      zh: ['现场多机位高速拍摄', '明星舞台与秀场特写镜头', '专业稳定器行进运镜设计', '社交媒体快节奏剪辑'],
      en: ['Solo Multi-Angle High-Speed Capture', 'Artist Stage Close-Up Direction', 'Gimbal Stabilization Choreography', 'Fast-Paced Social Montage Editing'],
      ko: ['현장 1인 다캠 촬영 운용', 'K-POP 아이돌 포커스 직캠', '슬로우모션 및 짐벌 워크', '숏폼 전용 다이내믹 컷편집']
    },
    videoSrc: 'https://wxzstudio.github.io/videos/portfolio-seoul-fashion.mp4',
    tags: {
      zh: ['时装周秀场', '明星直拍', '电影感机位', '活动记录'],
      en: ['Fashion Runway', 'Celebrity', 'Cinematic Cam', 'Event Video'],
      ko: ['패션위크', '셀러브리티', '시네마틱 영상', '행사 스케치']
    },
    featured: false,
  },
  {
    id: 'high-and-gogo-fmcg-packaging',
    category: 'package',
    categoryLabel: {
      zh: '包装与社交物料',
      en: 'Packaging & Social',
      ko: '패키지 & 소셜'
    },
    title: {
      zh: 'high & gogo · 三养食品中国出海包装与视觉',
      en: 'high & gogo · Samyang Global Export Packaging',
      ko: '하이앤고고 · 삼양식품 중국 수출용 패키지 & 비주얼'
    },
    client: {
      zh: 'high & gogo / 三养食品 / 醒可安',
      en: 'high & gogo / Samyang Food / Sangwhahwan',
      ko: '하이앤고고 / 삼양식품 / 상쾌환'
    },
    year: '2023 - 2024',
    description: {
      zh: '为韩国知名快消及大健康品牌进军中国市场提供全套本地化视觉重构。涵盖中国消费者审美偏好的外包装改良、电商主图及现场模特拍摄。',
      en: 'Packaging design renewals and localized e-commerce visual assets tailored to Chinese consumer behavior for Korean food and health brands.',
      ko: '한국 식품 및 건강기능식품의 중국 수출을 위한 패키지 리뉴얼 및 샤오홍슈/도우인 커머스용 상세페이지, 모델 프로덕션 촬영 전과정 지원.'
    },
    deliverables: {
      zh: ['中国市场定制化包装版面升级', '小红书与天猫电商产品详情页', '商业模特物色与专业影棚拍摄', '跨文化消费心理视觉设计'],
      en: ['China Market Packaging Layout Renewal', 'E-Commerce Product Detail Pages', 'Commercial Model Casting & Studio Shoot', 'Cross-Border Localization Strategy'],
      ko: ['수출용 패키지 레이아웃 리뉴얼', '중화권 타깃 상세페이지 기획/제작', '외국인 모델 섭외 및 스튜디오 촬영', '커머스 썸네일 비주얼']
    },
    tags: {
      zh: ['包装升级', '出海本土化', '快消品', '电商视觉'],
      en: ['Packaging', 'Localization', 'FMCG', 'E-Commerce'],
      ko: ['패키지', '현지화 전략', '식품 유통', '이커머스']
    },
    featured: false,
  },
  {
    id: 'qoook-tech-summit-exhibition',
    category: 'brand',
    categoryLabel: {
      zh: '品牌与视觉识别',
      en: 'Brand & Identity',
      ko: '브랜드 & VI'
    },
    title: {
      zh: 'QOOOK 跨境科技峰会主视觉与展陈空间',
      en: 'QOOOK Global Tech Summit & Spatial VMD',
      ko: '글로벌 테크 서밋 & QOOOK 전시 공간 비주얼'
    },
    client: {
      zh: '夸克媒体 (QOOOK 海淘平台)',
      en: 'QuarkMedia (QOOOK Platform)',
      ko: '㈜ 쿼크미디어 (QOOOK)'
    },
    year: '2022 - 2024',
    description: {
      zh: '大型跨境电商行业峰会主视觉全案开发。打通线下展台空间动线规划、大型主幕墙Art Wall、宣传手册至线上互动主页的一体化视觉。',
      en: 'Key visual identity and exhibition spatial experience design for international cross-border tech summits and convention booths.',
      ko: '대형 국제 박람회 및 테크 서밋의 메인 키비주얼 디자인. 오프라인 부스 공간 그래픽, 포토월, 브로슈어에 이르는 통합 공간 VMD 연출.'
    },
    deliverables: {
      zh: ['峰会主视觉全套规范设计', '展厅动线空间与美陈展示规划', '线下大型喷绘与宣传品输出监督', '动态主屏迎宾动画设计'],
      en: ['Conference Key Visual System', 'Booth Spatial Flow & VMD Layout', 'Large-Format Print Production Oversight', 'Digital Signage Welcome Motion'],
      ko: ['컨퍼런스 메인 키비주얼 설계', '전시 부스 동선 및 그래픽 월 VMD', '오프라인 리플렛 및 홍보물 출력 감리', '디지털 사이니지 모션 배너']
    },
    tags: {
      zh: ['主视觉设计', '空间美陈', '展会展陈', '会议全案'],
      en: ['Key Visual', 'Spatial Design', 'Exhibition VMD', 'Conference'],
      ko: ['키비주얼', '공간 디자인', '전시 VMD', '컨퍼런스']
    },
    featured: false,
  },
  {
    id: 'luxury-holiday-special-visual',
    category: 'ai',
    categoryLabel: {
      zh: 'AI生成探索',
      en: 'AI Generative',
      ko: 'AI 생성 디자인'
    },
    title: {
      zh: '黑金暗调奢华假日限定艺术视觉',
      en: 'Luxury Holiday Limited Edition Campaign',
      ko: '홀리데이 스페셜 리미티드 에디션 비주얼'
    },
    client: {
      zh: '独立高端品牌定制合作',
      en: 'Private Brand Collaboration',
      ko: '프라이빗 브랜드 컬래버레이션'
    },
    year: '2025',
    description: {
      zh: '专为年末假日限定打造的暗调高奢视觉大片。利用黑曜石哑光与高反射金质丝带的对比，塑造极致克制、沉静且尊贵的现代品牌气质。',
      en: 'Nocturnal luxury aesthetic featuring golden studio reflections and obsidian textures engineered for prestige brand festive campaigns.',
      ko: '연말 리미티드 에디션을 위한 프리미엄 다크 무드 비주얼. 골드 리본과 정제된 흑요석 질감의 대비를 통해 브랜드의 하이엔드 아이덴티티를 극대화.'
    },
    deliverables: {
      zh: ['限定版视觉概念方向把控', '暗调商业产品布光摄影执行', '数字标牌高保真动态海报', '社交圈层限量传播物料'],
      en: ['Limited Edition Concept Direction', 'Nocturnal Studio Lighting Execution', 'High-Fidelity Motion Posters', 'Exclusive Social Campaign Assets'],
      ko: ['시즌 한정판 비주얼 콘셉트', '다크 럭셔리 포토그래피 디렉팅', '디지털 사이니지 모션 포스터', '소셜 프로모션 키트 구성']
    },
    tags: {
      zh: ['奢华暗调', '节日限定', '商业大片', '视觉特辑'],
      en: ['Luxury Mood', 'Campaign Visual', 'Holiday Edition', 'Editorial'],
      ko: ['럭셔리 무드', '캠페인 비주얼', '홀리데이 에디션', '에디토리얼']
    },
    featured: false,
  }
];

export const I18N_CAREER: LocalizedCareer[] = [
  {
    id: 'icon',
    company: {
      zh: 'Icon Global',
      en: 'Icon Global Co., Ltd.',
      ko: '㈜ 아이콘글로벌 (Icon Global)'
    },
    period: '2022.01 ~ 2026.02',
    duration: {
      zh: '4年 2个月',
      en: '4 Years 2 Mos',
      ko: '4년 2개월'
    },
    role: {
      zh: '创意团队 · 课长 / 组长 (Team Lead)',
      en: 'Creative Team · Team Lead / Director',
      ko: '크리에이티브팀 · 과장 / 파트장'
    },
    type: {
      zh: '商业摄像摄影 · 抖音/小红书视觉总监',
      en: 'Cinematography & Cross-Border Social Visuals',
      ko: '영상 촬영·기획 / 샤오홍슈·도우인 비주얼'
    },
    highlights: {
      zh: [
        '主导中国短视频平台（抖音 / TikTok）内容策划与实拍导演，涵盖剧本撰写、镜头设计与后期达芬奇调色',
        '负责新世界免税店及一线美妆品牌的针对中韩跨境营销视频制作，精准提升完播率、播放量与商业转化',
        '全权把控小红书（Xiaohongshu）视觉营销，负责封面设计、信息流图文及电商产品详情页',
        '统筹爱茉莉太平洋旗下 HERA（赫妍）、IOPE（艾诺碧）、VITAL BEAUTIE 等品牌的社交媒体视觉资产规范',
        '执行 high & gogo、三养食品、醒可安等健康消费品牌的中国出海视觉本地化，管理拍摄预算与演职人员调度'
      ],
      en: [
        'Directed Chinese short-form video content (Douyin/TikTok), handling scripting, lighting setup, and DaVinci color grading.',
        'Produced cross-border luxury commercial campaigns for Shinsegae Duty Free and premier cosmetics brands, driving viral metrics.',
        'Supervised Xiaohongshu visual assets, designing feed covers and e-commerce launch pages for K-beauty brands.',
        'Managed social brand identity guidelines for Amorepacific flagship lines including HERA, IOPE, and Vital Beautie.',
        'Executed localized branding and commercial productions for food and health brands expanding into China (Samyang, high & gogo).'
      ],
      ko: [
        '중국 숏폼 콘텐츠(Douyin / TikTok) 기획 및 제작: 브랜드별 타겟 맞춤형 영상 기획, 대본 작성 및 촬영 디렉팅 수행',
        '신세계면세점 등 주요 면세 및 뷰티 브랜드의 중화권 마케팅 영상 제작 및 조회수/전환 최적화',
        '샤오홍슈(Xiaohongshu) 비주얼 마케팅: 썸네일 디자인 및 상세페이지 이미지 제작',
        '아모레퍼시픽(헤라, 아이오페, 바이탈뷰티) K-뷰티 대표 브랜드의 소셜 미디어 맞춤형 비주얼 에셋 관리',
        '하이앤고고, 삼양, 상쾌환 등 식품 및 건강기능식품 브랜드의 중국 시장 진출을 위한 콘텐츠 현지화 및 모델 섭외'
      ]
    }
  },
  {
    id: 'samwoo',
    company: {
      zh: '三友生命科学 (Samwoo Life Science)',
      en: 'Samwoo Life Science Co., Ltd.',
      ko: '삼우생명과학㈜ (Samwoo Life Science)'
    },
    period: '2020.12 ~ 2022.01',
    duration: {
      zh: '1年 2个月',
      en: '1 Year 2 Mos',
      ko: '1년 2개월'
    },
    role: {
      zh: '设计团队 · 代理 / 资深设计师',
      en: 'Design Team · Senior Designer',
      ko: '디자인팀 · 대리'
    },
    type: {
      zh: '品牌BI/VI识别体系构建 · 产品宣传片导演',
      en: 'Brand BI/VI Systems & Product Filmmaking',
      ko: '브랜드 BI/VI 시스템 구축 / 제품 홍보 영상'
    },
    highlights: {
      zh: [
        '主导打造自主美妆品牌“eke”及集团相关品牌的视觉识别系统（BI/VI），制定全面视觉规范手册',
        '负责产品外包装设计、打样输出与供应链色彩校准，确保货架与电商端视觉质感统一',
        '主导产品宣传视频与微电影制作（分镜绘制、摄影布光、现场导演、DaVinci Resolve 调色）',
        '设计 Instagram 及小红书双平台官方账号视觉矩阵与排版网格，强化品牌高阶调性'
      ],
      en: [
        'Established full brand identity (BI/VI) and guidelines for natural cosmetics brand eke.',
        'Engineered structural product packaging, label silk-screening, and supply chain color proofing.',
        'Directed promotional product videos from storyboard scripting to production filming and color grading.',
        'Designed social media feed grid layouts across Instagram and Xiaohongshu to elevate brand prestige.'
      ],
      ko: [
        '자사 뷰티 브랜드 \'이케이(eke)\' 및 삼우 관련 브랜드 아이덴티티(BI/VI) 구축 및 브랜드 가이드라인 수립',
        '브랜드 로고, 컬러 가이드, 비주얼 시스템을 통한 일관된 글로벌 브랜드 이미지 확립',
        '멀티미디어 콘텐츠 기획: 제품 홍보 영상 스토리보드 작성, 현장 연출 및 후반 편집',
        '인스타그램 & 샤오홍슈 공식 계정 피드 그리드 설계 및 톤앤매너에 맞춘 비주얼 콘텐츠 제작'
      ]
    }
  },
  {
    id: 'quark',
    company: {
      zh: '夸克媒体 (QuarkMedia)',
      en: 'QuarkMedia Co., Ltd.',
      ko: '㈜ 쿼크미디어 (QuarkMedia)'
    },
    period: '2017.01 ~ 2018.07',
    duration: {
      zh: '1年 7个月',
      en: '1 Year 7 Mos',
      ko: '1년 7개월'
    },
    role: {
      zh: '设计团队 · 网页与空间展陈设计师',
      en: 'Design Team · UI & Spatial Designer',
      ko: '디자인팀 · 사원 / 팀원'
    },
    type: {
      zh: '跨境电商UI设计 · 展会空间设计(VMD)',
      en: 'E-Commerce Platform & Exhibition VMD',
      ko: '해외직구 웹디자인 / 전시회 기획 및 공간 디자인'
    },
    highlights: {
      zh: [
        '负责跨境海淘电商平台“QOOOK”主站界面视觉、活动大促专题页及电商详情页视觉设计',
        '负责国内外大型行业博览会展台空间设计（VMD）、展厅动线规划与全套线下宣传物料设计输出',
        '负责企业级官方网站界面与品牌专题视觉维护'
      ],
      en: [
        'Designed e-commerce interface and landing promotions for global shopping platform QOOOK.',
        'Orchestrated exhibition booth spaces, visitor traffic flow, and large-format promotional graphics.',
        'Maintained corporate websites and campaign digital portals.'
      ],
      ko: [
        '해외 직구 웹사이트 플랫폼 \'QOOOK(쿠크)\' 메인, 상세 페이지, 이벤트 랜딩 페이지 디자인 및 퍼블리싱 관리',
        '온·오프라인 전시 콘텐츠 기획 및 비주얼 아이덴티티(VI) 설계, 전시 부스 디자인 및 공간 큐레이션',
        '기업 공식 홈페이지 및 브랜드 사이트 비주얼 디자인 및 유지보수'
      ]
    }
  },
  {
    id: 'early',
    company: {
      zh: '北京丽贝亚建筑装饰 & 王府井百货 (早期资历)',
      en: 'Beijing Architecture & Wangfujing (Early Foundation)',
      ko: '베이징 리베이야 & 왕푸징 백화점 (초기 경력)'
    },
    period: '2012.07 ~ 2016.12',
    duration: {
      zh: '4年 6个月',
      en: '4 Years 6 Mos',
      ko: '4년 6개월'
    },
    role: {
      zh: '视觉设计 · 空间艺术墙 · 广告美陈',
      en: 'Visual Designer · Art Wall & VMD Specialist',
      ko: '시각디자인 / 공간 아트월 / 광고디자인'
    },
    type: {
      zh: '酒店识别系统 · 空间艺术墙图形 · 百货商场美陈',
      en: 'Hotel BI · Spatial Art Walls · Department Store VMD',
      ko: '호텔 BI · 환경 특화 Art Wall · 백화점 VMD'
    },
    highlights: {
      zh: [
        '北京丽贝亚建筑装饰工程：参与高端酒店品牌识别设计，负责大堂与客房艺术背景墙（Art Wall）图形系统开发',
        '王府井百货：负责春节、国庆等核心大促视觉主画面（Key Visual）、商场大型海报与中庭美陈陈列（VMD）',
        '哈尔滨地铁报社：负责主流地铁报纸媒介广告版面规划与商业客户视觉定制呈现'
      ],
      en: [
        'Beijing Libeya: Engineered hotel visual identities and bespoke architectural Art Wall graphics.',
        'Wangfujing Department Store: Spearheaded festival promotional key visuals, atrium VMD installations, and signage.',
        'Harbin Metro Media: Planned print publication layouts and tailored media advertising visuals.'
      ],
      ko: [
        '베이징 리베이야 건축공사: 프리미엄 호텔 브랜드 아이덴티티 및 호텔 로비/객실 포인트 Art Wall 패턴 디자인',
        '왕푸징 백화점: 주요 명절(춘절, 국경절) 대형 프로모션 포스터 및 백화점 내부 팝업존 VMD 연출 설계',
        '하얼빈 지하철 신문사: 신문 지면 광고 기획 및 지면 비주얼 레이아웃 제작'
      ]
    }
  }
];

export const I18N_STRENGTHS: LocalizedStrength[] = [
  {
    id: 'end-to-end',
    number: '01',
    title: {
      zh: '从策划到交付的内容制作',
      en: 'Content Production from Concept to Delivery',
      ko: '기획부터 납품까지 직접 진행'
    },
    subtitle: {
      zh: '策划 · 剧本 · 实拍 · 剪辑 · 调色 · 视觉输出',
      en: 'Strategy · Scripting · Cinematography · Editing · Color · Delivery',
      ko: '기획 · 대본 · 촬영 · 컷편집 · 색보정 · 그래픽 · 인쇄'
    },
    desc: {
      zh: '具备从前期创意策划、分镜脚本撰写，到现场双机位布光拍摄、DaVinci Resolve 调色与平面物料输出的主要制作能力。减少多方外包造成的沟通折损与延误，让最初的创意准确落地。',
      en: 'A single-creator pipeline spanning initial concept, storyboard drafting, camera direction, DaVinci Resolve color grading, and final delivery—reducing hand-off overhead.',
      ko: '기획부터 촬영, 편집, 그래픽 디자인, 오프라인 출력까지 직접 진행합니다. 불필요한 커뮤니케이션 비용을 줄이고, 처음 기획한 콘셉트를 그대로 구현합니다.'
    },
    keyPoints: {
      zh: [
        '独立撰写分镜脚本与短视频3秒抓人开篇',
        '精通专业现场摄制与运镜调度',
        '使用 DaVinci Resolve 进行专业调色',
        '线上数字化多尺寸分发与线下特种印刷监理'
      ],
      en: [
        'Direct storyboarding & high-retention video scriptwriting',
        'Professional cinematic lighting & camera choreography',
        'DaVinci Resolve HDR color grading and audio mastering',
        'Digital omnichannel sizing & physical print inspection'
      ],
      ko: [
        '스토리보드 및 숏폼 대본 직접 작성',
        '전문 카메라 세팅 및 현장 연출 디렉팅',
        '다빈치 리졸브 기반 시네마틱 색보정',
        '디지털 배포 및 오프라인 대형 인쇄 감리 대응'
      ]
    },
    tags: {
      zh: ['从策划到交付', '分镜脚本', '摄影执导', 'DaVinci Resolve 调色', '物料监理'],
      en: ['Concept to Delivery', 'Storyboarding', 'Direction', 'DaVinci Resolve', 'Print Ready'],
      ko: ['직접 제작', '스토리보드', '촬영 디렉팅', '다빈치 리졸브', '인쇄 감리']
    }
  },
  {
    id: 'gear-autonomous',
    number: '02',
    title: {
      zh: '自备主要拍摄设备独立摄制',
      en: 'Self-Owned Production Equipment',
      ko: '자체 촬영 장비 기반 단독 프로덕션'
    },
    subtitle: {
      zh: 'Sony A7M4 全画幅 · 三脚架 · 稳定器 · 无线麦克',
      en: 'Cinema Full-Frame Bodies · Prime Lens Set · Studio Lighting · Wireless Audio',
      ko: 'Sony A7M4 풀프레임 · 삼각대 · 짐벌 · 무선 마이크'
    },
    desc: {
      zh: '不依赖外部设备租赁，自备 Sony A7M4 全画幅拍摄系统与机动装备，独立承接中小型商业广告、美妆护肤静物特写与社媒短视频，减少设备租赁与外包沟通带来的时间成本。',
      en: 'Working with self-owned full-frame cameras, prime optics, and studio lighting, allowing commercial shoots to start without rental lead time.',
      ko: '외부 렌탈이나 외주 제작사에 의존하지 않고, 자체 보유한 Sony A7M4 풀프레임 시스템과 기동 장비를 통해 중소규모 상업 촬영, 제품 뷰티 컷, 숏폼 콘텐츠를 언제든 민첩하게 독립 실행합니다.'
    },
    keyPoints: {
      zh: [
        'Sony A7M4 全画幅机身与高解析镜头组',
        '专业三脚架与稳定器系统',
        '无线麦克风与现场收音监听',
        '机动装备箱，随时响应本土及跨国取景'
      ],
      en: [
        'Full-frame cinema bodies & high-resolution prime optics',
        'COB tungsten & full-color RGB studio lighting systems',
        'Wireless lavalier microphones & field audio monitoring',
        'Modular mobile flight kit ready for on-location deployment'
      ],
      ko: [
        'Sony A7M4 풀프레임 바디와 고해상 렌즈',
        '전문 삼각대 및 짐벌 시스템',
        '무선 마이크 및 현장 사운드 모니터링',
        '기동성 장비로 국내외 로케이션 즉시 대응'
      ]
    },
    tags: {
      zh: ['自备设备', '减少租赁等待', '节省时间成本', '独立制作'],
      en: ['Self-Owned Equipment', 'Reduced Rental Lead Time', 'Cost Efficiency', 'Solo Production'],
      ko: ['자체 보유 장비', '신속 실행', '비용 절감', '단독 프로덕션']
    }
  },
  {
    id: 'global-localization',
    number: '03',
    title: {
      zh: '面向中国市场的社交媒体内容本地化',
      en: 'Social Media Content & Localization',
      ko: '중국 시장 대상 콘텐츠 현지화'
    },
    subtitle: {
      zh: '小红书 (RED) · 抖音 (Douyin) · TikTok · Instagram',
      en: 'Xiaohongshu · Douyin · TikTok · Instagram',
      ko: '샤오홍슈(小红书) · 도우인(抖音) · 틱톡 · 인스타그램'
    },
    desc: {
      zh: '长期服务新世界免税店、爱茉莉太平洋、三养等知名品牌的对华传播。熟悉小红书封面与信息流的视觉逻辑，以及抖音短视频的开头结构，用地道的文化语境完成本地化表达。',
      en: 'Years of China-bound content for leading Korean brands: Xiaohongshu cover and feed design, Douyin short-form structure, and culturally accurate adaptation.',
      ko: '신세계면세점, 아모레퍼시픽, 삼양 등 국내 대표 브랜드의 중국 진출 콘텐츠를 수년간 담당하며, 샤오홍슈 썸네일과 피드의 시각적 문법, 도우인 숏폼의 초반 구조를 현지 소비자 기준으로 설계합니다.'
    },
    keyPoints: {
      zh: [
        '小红书封面与信息流视觉设计',
        '抖音短视频开头结构与节奏设计',
        '中韩双语顺畅对接、本地外籍模特物色与沟通',
        '贴合当代青年消费心理的文案与视觉本地化'
      ],
      en: [
        'Xiaohongshu feed cover & typography design',
        'Douyin short-form opening structure',
        'Bilingual coordination & international model casting',
        'Culturally attuned local messaging and creative adaptation'
      ],
      ko: [
        '샤오홍슈(RED) 썸네일 및 피드 설계',
        '도우인 3초 후킹(Hooking) 영상 구조 설계',
        '중국 현지 모델/크리에이터 섭외 및 촬영 커뮤니케이션',
        '문화적 맥락과 트렌드를 반영한 카피 및 비주얼 현지화'
      ]
    },
    tags: {
      zh: ['小红书', '抖音短视频', '封面设计', '内容本地化'],
      en: ['Xiaohongshu', 'Douyin', 'TikTok', 'Thumbnail Design', 'Localization'],
      ko: ['샤오홍슈', '도우인', '틱톡', '썸네일 디자인', '현지화']
    }
  },
  {
    id: 'ai-creative-engine',
    number: '04',
    title: {
      zh: '生成式 AI 视觉创作',
      en: 'AI-Assisted Generative Workflow',
      ko: '생성형 AI 비주얼 제작'
    },
    subtitle: {
      zh: 'Midjourney · ComfyUI · Runway · Stable Diffusion',
      en: 'Midjourney · ComfyUI · Runway · Stable Diffusion',
      ko: 'Midjourney · ComfyUI · Runway · Stable Diffusion'
    },
    desc: {
      zh: '把生成式 AI 工具接入实际商业流程：从初期风格概念探索、商业拍摄分镜预演，到写实产品场景合成，提高出图与提案效率。',
      en: 'Embedding state-of-the-art generative AI into commercial pipelines—from rapid concept moodboarding to photorealistic commercial composites.',
      ko: '단순한 디자인을 넘어 최신 생성형 AI 도구를 실무 파이프라인에 적극 도입하여, 초기 무드보드 탐색부터 초고화질 커머셜 비주얼 합성까지의 제작 생산성을 비약적으로 끌어올립니다.'
    },
    keyPoints: {
      zh: [
        'ComfyUI 节点式高精度商业产品与场景定制合成',
        'Midjourney 提示词工程实现小时级概念探索与提案',
        'Runway 动态影像生成辅助分镜与动态情绪预演',
        'AI 生成资产叠加专业平面排版与色彩修正，保证商业严谨度'
      ],
      en: [
        'ComfyUI node-based high-resolution product compositing',
        'Midjourney prompt engineering for same-day concept pitches',
        'Runway moving shot synthesis for video animatics',
        'Refining AI assets with master typography and color fidelity'
      ],
      ko: [
        'ComfyUI 기반 고해상도 제품/배경 커스텀 합성',
        'Midjourney 프롬프트 고도화를 통한 초단기 콘셉트 시각화',
        'Runway 기반 무드보드 무빙 샷 생성',
        'AI 생성물에 디자이너의 타이포그래피 & 후가공을 더한 완성도'
      ]
    },
    tags: {
      zh: ['ComfyUI', 'Midjourney', 'Runway', 'AI生产力', '提示词工程'],
      en: ['ComfyUI', 'Midjourney', 'Runway', 'AI Productivity', 'Prompt Engineering'],
      ko: ['ComfyUI', 'Midjourney', 'Runway', 'AI 생산성', '프롬프트 엔지니어링']
    }
  }
];

export const I18N_UI = {
  zh: {
    nav: {
      brand: '郑灿峰',
      title: '视觉设计师 · 摄影师',
      overview: '首页概览',
      experience: '个人经历',
      works: '精选项目',
      capabilities: '核心优势',
      contact: '联系合作',
      portfolioDoc: '作品集下载',
      getInTouch: '预约合作',
      menu: '导航菜单',
      home: '返回首页',
      openMenu: '打开菜单',
      closeMenu: '关闭菜单',
      primary: '主导航',
      skipToContent: '跳至正文',
    },
    hero: {
      status: '开放新项目合作',
      seoulTime: '首尔时间',
      marqueePause: '暂停品牌滚动',
      marqueePlay: '继续品牌滚动',
      brandsLabel: '合作品牌',
      disciplines: '品牌视觉设计 / 商业摄影与视频制作 / 社交媒体内容本地化',
      roleBadge: '视觉设计师 · 摄影师',
      headline1: '让目光停留，',
      headline2: '让心动发生。',
      narrative1: '品牌视觉设计 · 商业摄影与视频制作 · 社交媒体内容本地化 · 生成式 AI 视觉创作',
      narrative2: '自备主要拍摄设备，可根据项目需求独立完成策划、拍摄、剪辑、调色及视觉交付。',
      btnExplore: '查看作品',
      btnContact: '洽谈项目',
      statExp: '2012 年起执业至今',
      statProjects: '120+ 项商业项目',
      statBrands: '新世界免税店 · 爱茉莉太平洋',
      scroll: '向下滚动探索',
    },
    experience: {
      tag: '个人档案与资历',
      title: '视觉设计与影像，2012 年至今。',
      subtitle: '自备主要拍摄设备 · 从策划到交付独立完成',
      portraitBadge: '首尔 · 1994年生 (32岁)',
      tierBadge: '视觉设计师 · 摄影师',
      quote: '“为了不妥协成品质量，我从策划、拍摄、剪辑到调色都亲自完成。”',
      bioP1: '视觉传达设计专业出身，具备扎实的视觉传达设计基础。2012 年起持续从事视觉设计与影像制作，近年来作为多家国际知名品牌的核心创意伙伴，使用自备拍摄设备独立完成策划、拍摄、剪辑与调色等主要环节。',
      bioP2: '自备主要拍摄设备，可减少外包沟通与设备租赁带来的时间成本，高效完成商业短视频与中小型广告制作。',
      bioP3: '面向中国市场的品牌出海与社交媒体内容，负责封面设计与社交媒体视觉表现的本地化。',
      metrics: [
        { value: 2012, suffix: '', unit: '年起执业至今', sub: '2012-2026 视觉设计与影像制作' },
        { value: 120, suffix: '+', unit: '项 商业项目', sub: '涵盖品牌全案、TVC、短视频与包装' },
        { value: 1500, suffix: '', unit: '万次 累计曝光', sub: '小红书 · 抖音 · TikTok 内容' },
        { value: 100, suffix: '%', unit: '自备主要拍摄设备', sub: '减少租赁等待 · 缩短制作周期' },
      ],
      careerHistoryTag: '工作经历与实绩',
      careerHistoryTitle: '职业履历与商业实绩',
      education: '哈尔滨轻工业学校 视觉传达设计专业 毕业',
      directTouchpoint: '联系方式',
      location: '首尔特别市 广津区 紫阳洞',
      phone: '010-****-8388',
      copy: '复制',
      copied: '已复制',
      coreDuties: '核心职责与商业贡献',
      stats: {
        exp: '2012 年起执业至今',
        projects: '120+ 项商业项目',
        views: '累计曝光 1500 万次以上',
        gear: '自备主要拍摄设备',
      },
      bio: '视觉传达设计专业出身，具备扎实的视觉传达设计基础。2012 年起持续从事视觉设计与影像制作，涵盖策划大纲、实地拍摄、后期剪辑调色、平面设计到线下印刷交付等主要环节。',
      careerHistory: '职业履历与商业实绩',
      naverPortfolio: '作品集下载',
      carousel: {
        label: '个人工作照轮播',
        prev: '上一张',
        next: '下一张',
        pause: '暂停轮播',
        play: '播放轮播',
        goTo: '跳到第 {cur} 张',
        slide: '第 {cur} 张，共 {total} 张',
        alts: ['电脑前进行调色工作', '在桌前查看印样', '影棚内的相机布景'],
      },
    },
    projects: {
      tag: '精选商业案例',
      title: '精选商业案例。',
      groupVisual: '平面作品',
      groupFilm: '视频作品',
      groupTvc: 'TVC',
      tvcRole: '导演 · 企划 / 拍摄 / 剪辑 / 调色',
      tvcIntro: 'mooekiss 与艺人金允植的联名企划。作为导演，从概念企划、拍摄到剪辑、调色全流程亲自操刀：把金允植本身清冷干净的气质，自然地落进 mooekiss 的品牌调性里，用克制的镜头运动与光影层次，在短片的节奏里留住两个世界相遇的瞬间。',
      groupStar: '幕后花絮',
      subtitle: '新世界免税店、爱茉莉太平洋、eke等品牌商业项目。点击卡片可查看高清成片与详细交付清单。',
      all: '全部项目',
      inspect: '查看详情',
      client: '合作客户',
      year: '交付年份',
      deliverables: '交付范围与成果',
      close: '关闭',
      verified: '作品集下载',
    },
    strengths: {
      tag: '核心优势与能力',
      title: '从企划到 AI，独立完成主要制作。',
      subtitle: '无需外包等待，以一线摄制经验与AI生成速度直接解决商业诉求。',
      pillars: [
        {
          kicker: 'END-TO-END',
          title: '从策划到交付独立完成',
          desc: '会拍的设计师——概念、拍摄、剪辑、平面由一人交付。',
        },
        {
          kicker: 'SELF-EQUIPPED',
          title: '自备设备独立出品',
          desc: '无需租赁与外包等待，商业拍摄与短视频即刻开工。',
        },
        {
          kicker: 'CHINA SOCIAL',
          title: '小红书·抖音本地化',
          desc: '新世界免税店、爱茉莉太平洋等面向中国市场的品牌内容本地化。',
        },
        {
          kicker: 'AI WORKFLOW',
          title: '生成式 AI 视觉创作',
          desc: 'ComfyUI 与 Midjourney 工作流，用于概念探索与商业视觉制作。',
        },
      ],
      gearTitle: '商业视频拍摄与专业调色',
      gearSubtitle: '全画幅相机 · DaVinci Resolve 调色 · 机动装备箱',
      gearReady: '随时出勤部署',
      skillTitle: '生成式 AI 商业设计与节点工作流',
      skillSubtitle: 'ComfyUI 定制节点 · Midjourney 高精出图 · 概念探索提速',
      categories: {
        design: '设计范畴',
        video: '视频摄制与动态',
        ai: 'AI工具与前沿技术',
        platforms: '社交媒体与本地化',
      },
      skills: {
        design: ['2D平面与排版设计', '品牌识别系统 (BI/VI)', '商业海报与大促视觉', '包装结构与工艺工程', 'UI界面视觉设计', '展陈空间美陈 (VMD)'],
        video: ['商业脚本分镜撰写', '现场摄影摄像执导', 'DaVinci Resolve 调色', 'PR 专业剪辑', 'AE 动态视觉合成'],
        ai: ['Midjourney v6 商业出图', 'ComfyUI 节点式定制工作流', 'Runway 动态影像生成', 'Stable Diffusion 深度微调', 'Photoshop AI', 'Figma'],
        platforms: ['小红书封面与信息流视觉', '抖音短视频制作', 'TikTok 内容策划', 'Instagram 网格排版', '微信公众号视觉资产'],
      }
    },
    contact: {
      tag: '开启商务合作',
      headline1: '共同塑造下一段',
      headline2: '标志性商业视觉。',
      subtitle: '新品牌视觉体系构建、面向中国市场的商业短视频摄制、美妆护肤视觉资产管理或生成式 AI 工作流引入，期待与您深入探讨。',
      directChannels: '联系方式',
      officialEmail: '官方联系邮箱',
      copyEmail: '复制邮箱',
      wechat: '微信号 (WeChat)',
      location: '工作常驻地',
      locationText: '首尔特别市 广津区 紫阳洞',
      naverDocLink: '作品集下载',
      xiaohongshuLink: '小红书',
      formTitle: '快捷商务咨询',
      response24h: '通常在1个工作日内回复',
      nameLabel: '您的姓名 / 称呼 *',
      namePlaceholder: '例如：王总监 / 市场负责人',
      contactLabel: '联系邮箱或电话 *',
      contactPlaceholder: '例如：contact@brand.com',
      brandLabel: '所属品牌 / 公司名称',
      brandPlaceholder: '例如：美妆护肤品牌 / 创意机构',
      typeLabel: '合作项目类型',
      typeDefault: '请选择项目类型',
      typeVideo: '商业广告拍摄 / 短视频全案',
      typeBrand: '品牌BI/VI设计 / 包装升级',
      typeChina: '小红书 / 抖音中国市场营销视觉',
      typeAi: '生成式 AI 视觉创作与工作流引入',
      detailsLabel: '项目详情与预算排期 *',
      detailsPlaceholder: '请简要说明项目诉求、预计交付周期或希望达成的视觉风格。',
      submitBtn: '联系我们',
      successTitle: '邮件已准备好',
      successDesc: '已打开邮件应用，请在邮件中确认收件人并点击发送。我通常在1个工作日内回复。',
      phone: '联系电话',
      emailLabel: '联系邮箱或电话 *',
      emailPlaceholder: '例如：contact@brand.com',
      messageTitle: '快捷商务咨询',
      submittedTitle: '邮件已准备好',
      submittedDesc: '已打开邮件应用，请在邮件中确认收件人并点击发送。我通常在1个工作日内回复。',
      confidentialityNote: '涉及未公开项目的信息，可另行约定保密。',
      copyright: '版权所有 © 2026 郑灿峰 (ZHENG CANFENG). 保留所有权利。',
      locationFooter: '韩国首尔 · 视觉设计 · 商业影像 · 品牌视觉',
    }
  },
  en: {
    nav: {
      brand: 'ZHENG CANFENG',
      title: 'Graphic Designer · Photographer',
      overview: 'Overview',
      experience: 'Experience',
      works: 'Selected Works',
      capabilities: 'Capabilities',
      contact: 'Contact',
      portfolioDoc: 'Download Portfolio',
      getInTouch: 'Get in Touch',
      menu: 'Navigation',
      home: 'Back to home',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      primary: 'Primary navigation',
      skipToContent: 'Skip to content',
    },
    hero: {
      status: 'Open for New Projects',
      seoulTime: 'Seoul Time',
      marqueePause: 'Pause brand marquee',
      marqueePlay: 'Play brand marquee',
      brandsLabel: 'Brands served',
      disciplines: 'Brand Visual Design / Commercial Photography & Film / Social Media Localization',
      roleBadge: 'Graphic Designer & Photographer',
      headline1: 'Hold the gaze,',
      headline2: 'move the heart.',
      narrative1: 'Brand Visual Design · Commercial Photography & Film · Social Media Content Localization · Generative AI Visuals',
      narrative2: 'Working with self-owned production equipment, handling planning, shooting, editing, grading and delivery in-house.',
      btnExplore: 'Explore Works',
      btnContact: 'Contact',
      statExp: 'Practising since 2012',
      statProjects: '120+ Completed Projects',
      statBrands: 'Shinsegae · Amorepacific',
      scroll: 'Scroll to explore',
    },
    experience: {
      tag: 'Profile & Experience',
      title: 'Design & Film, 2012 to Present.',
      subtitle: 'Self-Owned Production Equipment · Concept to Delivery',
      portraitBadge: 'Seoul · Born 1994 (Age 32)',
      tierBadge: 'Graphic Designer & Photographer',
      quote: '“To keep the quality uncompromised, I handle planning, shooting, editing and grading myself.”',
      bioP1: 'Trained in visual communication design. Working in visual design and film since 2012, and partnering with international brands on planning, shooting, editing and colour grading with self-owned equipment.',
      bioP2: 'Self-owned production equipment cuts the time spent on rentals and outsourced coordination, keeping commercial video and small-scale campaigns moving.',
      bioP3: 'For brands entering the Chinese market, I handle cover design and social visual localization.',
      metrics: [
        { value: 2012, suffix: '', unit: 'Practising since', sub: '2012-2026 in visual design and film' },
        { value: 120, suffix: '+', unit: 'Commercial Projects', sub: 'Brand systems, TVC, short-form, packaging' },
        { value: 1500, suffix: '', unit: '(× 10,000) Impressions', sub: 'Reach across Xiaohongshu, Douyin & TikTok' },
        { value: 100, suffix: '%', unit: 'Self-Owned Production Equipment', sub: 'Reduced rental lead time · Shorter production cycles' },
      ],
      careerHistoryTag: 'Career Milestones',
      careerHistoryTitle: 'Professional Experience',
      education: 'Harbin Light Industry School · Visual Communication Design',
      directTouchpoint: 'Contact Details',
      location: 'Jayang-dong, Gwangjin-gu, Seoul, Korea',
      phone: '010-****-8388',
      copy: 'Copy',
      copied: 'Copied',
      coreDuties: 'Core Responsibilities & Business Impact',
      stats: {
        exp: 'Practising since 2012',
        projects: '120+ Completed Projects',
        views: '15M+ Impressions',
        gear: 'Self-Owned Production Equipment',
      },
      bio: 'Trained in visual communication design. Working across planning, filming, editing, graphic design and print delivery for brand clients since 2012.',
      careerHistory: 'Professional Experience',
      naverPortfolio: 'Download Portfolio',
      carousel: {
        label: 'Work photos carousel',
        prev: 'Previous photo',
        next: 'Next photo',
        pause: 'Pause slideshow',
        play: 'Play slideshow',
        goTo: 'Go to photo {cur}',
        slide: 'Photo {cur} of {total}',
        alts: ['Colour grading at the desk', 'Reviewing prints at the desk', 'Camera setup in the studio'],
      },
    },
    projects: {
      tag: 'Curated Portfolio',
      title: 'Selected Works.',
      groupVisual: 'Graphic Works',
      groupFilm: 'Films',
      groupTvc: 'TVC',
      tvcRole: 'Director · Planning / Filming / Editing / Grading',
      tvcIntro: "A collaboration campaign between mooekiss and artist Kim Yunsik. As director, I led the full cycle — concept, filming, editing and grading — layering his calm, clean presence onto mooekiss's brand tone, and holding the moment two worlds meet within a short runtime.",
      groupStar: 'Behind the Scenes',
      subtitle: 'Flagship commercial projects for Shinsegae, Amorepacific, eke, and global brands.',
      all: 'All Projects',
      inspect: 'View Project',
      client: 'Client',
      year: 'Year',
      deliverables: 'Deliverables & Scope',
      close: 'Close',
      verified: 'Download Portfolio',
    },
    strengths: {
      tag: 'Core Capabilities',
      title: 'From Planning to AI, Delivered In-House.',
      subtitle: 'Reduced rental lead time. Solving business objectives with production craft and AI.',
      pillars: [
        {
          kicker: 'END-TO-END',
          title: 'Concept to Delivery, In-House',
          desc: 'A designer who shoots — concept, filming, editing and graphics closed by one person.',
        },
        {
          kicker: 'SELF-EQUIPPED',
          title: 'Owned-Gear Independence',
          desc: 'No rentals, no outsourcing waits — commercial shoots start immediately.',
        },
        {
          kicker: 'CHINA SOCIAL',
          title: 'China SNS Localization',
          desc: 'Localization for Shinsegae, Amorepacific and other China-facing brands.',
        },
        {
          kicker: 'AI WORKFLOW',
          title: 'Generative AI Visuals',
          desc: 'ComfyUI & Midjourney workflows for concept exploration and commercial production.',
        },
      ],
      gearTitle: 'Commercial Cinema & Color Grading',
      gearSubtitle: 'Full-frame cameras, DaVinci Resolve grading & studio lighting',
      gearReady: 'Deployment Ready',
      skillTitle: 'Generative AI Workflows & 3D Synthesis',
      skillSubtitle: 'ComfyUI custom nodes, Midjourney production & faster concept exploration',
      categories: {
        design: 'Design Disciplines',
        video: 'Video & Motion Production',
        ai: 'AI & Generative Tools',
        platforms: 'Social Media Content & Localization',
      },
      skills: {
        design: ['2D Graphic & Editorial Design', 'Brand Identity Systems (BI/VI)', 'Commercial Key Visuals', 'Packaging Structural Engineering', 'UI Design Systems', 'Spatial Experience (VMD)'],
        video: ['Commercial Scriptwriting', 'Camera Direction & Lighting', 'DaVinci Resolve HDR Color', 'Premiere Pro Editing', 'After Effects Motion'],
        ai: ['Midjourney v6 Production', 'ComfyUI Custom Workflows', 'Runway Motion Synthesis', 'Stable Diffusion Fine-tuning', 'Photoshop AI', 'Figma'],
        platforms: ['Xiaohongshu Cover & Feed Design', 'Short-Form Video for Douyin', 'TikTok Content Strategy', 'Instagram Grid Layout', 'WeChat Official Account Visuals'],
      }
    },
    contact: {
      tag: 'Start a Conversation',
      headline1: 'Let\'s shape the next',
      headline2: 'iconic moment.',
      subtitle: 'Whether developing a brand identity, producing commercial video for the Chinese market, or integrating AI workflows, let\'s collaborate.',
      directChannels: 'Contact Details',
      officialEmail: 'Official Email',
      copyEmail: 'Copy Email',
      wechat: 'WeChat ID',
      location: 'Studio Location',
      locationText: 'Seoul, South Korea (Gwangjin-gu)',
      naverDocLink: 'Download Portfolio',
      xiaohongshuLink: 'Xiaohongshu',
      formTitle: 'Project Inquiry Brief',
      response24h: 'I typically respond within one business day.',
      nameLabel: 'Your Name *',
      namePlaceholder: 'e.g. Director Wang / Brand Lead',
      contactLabel: 'Email or Phone *',
      contactPlaceholder: 'e.g. contact@brand.com',
      brandLabel: 'Brand / Company Name',
      brandPlaceholder: 'e.g. Cosmetics Brand / Agency',
      typeLabel: 'Project Scope',
      typeDefault: 'Select Project Type',
      typeVideo: 'Commercial Film / Short-form Production',
      typeBrand: 'Brand Identity (BI/VI) & Packaging',
      typeChina: 'China Market (Xiaohongshu/Douyin) Social',
      typeAi: 'Generative AI Visuals & Workflows',
      detailsLabel: 'Project Brief & Timeline *',
      detailsPlaceholder: 'Briefly describe your objectives, deliverables, timeline, or visual expectations.',
      submitBtn: 'Contact',
      successTitle: 'Your email is ready',
      successDesc: 'Your mail app is opening with the inquiry filled in. Please review and press send. I typically respond within one business day.',
      phone: 'Direct Line',
      emailLabel: 'Email or Phone *',
      emailPlaceholder: 'e.g. contact@brand.com',
      messageTitle: 'Project Inquiry Brief',
      submittedTitle: 'Your email is ready',
      submittedDesc: 'Your mail app is opening with the inquiry filled in. Please review and press send. I typically respond within one business day.',
      confidentialityNote: 'Confidentiality terms can be agreed for undisclosed projects.',
      copyright: '© 2026 ZHENG CANFENG. All Rights Reserved.',
      locationFooter: 'Seoul, Korea · Visual Design · Commercial Film · Brand Identity',
    }
  },
  ko: {
    nav: {
      brand: '정찬봉',
      title: '시각 디자이너 · 포토그래퍼',
      overview: '개요',
      experience: '이력 소개',
      works: '주요 작품',
      capabilities: '핵심 역량',
      contact: '문의하기',
      portfolioDoc: '포트폴리오 다운로드',
      getInTouch: '협업 문의',
      menu: '네비게이션',
      home: '홈으로 이동',
      openMenu: '메뉴 열기',
      closeMenu: '메뉴 닫기',
      primary: '주요 내비게이션',
      skipToContent: '본문으로 건너뛰기',
    },
    hero: {
      status: '신규 프로젝트 협업 문의 환영',
      seoulTime: '서울 시간',
      marqueePause: '브랜드 스크롤 일시정지',
      marqueePlay: '브랜드 스크롤 재생',
      brandsLabel: '협업 브랜드',
      disciplines: '브랜드 비주얼 디자인 / 상업 촬영 및 영상 / 소셜 미디어 현지화',
      roleBadge: '시각 디자이너 · 포토그래퍼',
      headline1: '시선을 머물게,',
      headline2: '마음을 움직이게.',
      narrative1: '브랜드 비주얼 디자인 · 상업 촬영 및 영상 제작 · 소셜 미디어 콘텐츠 현지화 · 생성형 AI 비주얼',
      narrative2: '자체 촬영 장비로 기획부터 촬영, 편집, 색보정, 납품까지 진행합니다.',
      btnExplore: '작품 둘러보기',
      btnContact: '연락하기',
      statExp: '2012년부터 활동 중',
      statProjects: '120건 이상 상업 프로젝트',
      statBrands: '신세계면세점 · 아모레퍼시픽',
      scroll: '스크롤하여 확인',
    },
    experience: {
      tag: '프로필 및 주요 경력',
      title: '디자인과 영상, 2012년부터 현재까지.',
      subtitle: '자체 촬영 장비 보유 · 기획부터 납품까지 직접 진행',
      portraitBadge: '서울 · 1994년생 (32세)',
      tierBadge: '시각 디자이너 · 포토그래퍼',
      quote: '“완성도를 타협하지 않기 위해 기획, 촬영, 편집, 색보정까지 직접 진행합니다.”',
      bioP1: '시각 디자인을 전공해 시각 전달의 기초를 다졌습니다. 2012년부터 시각 디자인과 영상 제작 현장에서 일해 왔고, 최근에는 국내외 주요 브랜드의 파트너로 자체 촬영 장비를 활용해 기획·촬영·편집·색보정까지 직접 진행합니다.',
      bioP2: '자체 보유한 촬영 장비로 렌탈과 외주 조율에 쓰이는 시간을 줄이고, 상업 영상과 숏폼 제작을 빠르게 진행합니다.',
      bioP3: '중국 시장 진출 브랜드의 썸네일 디자인과 소셜 미디어 비주얼 현지화를 담당합니다.',
      metrics: [
        { value: 2012, suffix: '', unit: '년부터 활동 중', sub: '2012-2026 시각 디자인 및 영상 분야' },
        { value: 120, suffix: '+', unit: '건 상업 프로젝트', sub: '브랜드 전안, TVC, 숏폼, 패키지' },
        { value: 1500, suffix: '', unit: '만 회 누적 노출', sub: '샤오홍슈 · 도우인 · 틱톡 콘텐츠' },
        { value: 100, suffix: '%', unit: '자체 촬영 장비 보유', sub: '렌탈 대기 단축 · 제작 주기 단축' },
      ],
      careerHistoryTag: '주요 경력 사항',
      careerHistoryTitle: '경력 사항 및 실무 성과',
      education: '하얼빈 경공업학교 시각디자인 전공 졸업',
      directTouchpoint: '연락처',
      location: '서울특별시 광진구 자양동',
      phone: '010-****-8388',
      copy: '복사',
      copied: '복사됨',
      coreDuties: '주요 역할 및 실무 성과',
      stats: {
        exp: '2012년부터 활동 중',
        projects: '120+건 상업 프로젝트',
        views: '누적 노출 1,500만 회 이상',
        gear: '자체 촬영 장비 보유',
      },
      bio: '디자인을 전공하며 시각적 사고의 기초를 다졌고, 기획부터 촬영, 편집, 그래픽, 오프라인 출력까지 직접 진행합니다.',
      careerHistory: '경력 사항 및 실무 성과',
      naverPortfolio: '포트폴리오 다운로드',
      carousel: {
        label: '작업 사진 슬라이드',
        prev: '이전 사진',
        next: '다음 사진',
        pause: '슬라이드 일시정지',
        play: '슬라이드 재생',
        goTo: '{cur}번째 사진으로 이동',
        slide: '{total}장 중 {cur}번째 사진',
        alts: ['데스크에서 컬러 그레이딩 작업', '책상에서 인쇄물 검토', '스튜디오 카메라 세팅'],
      },
    },
    projects: {
      tag: '주요 포트폴리오',
      title: '주요 프로젝트',
      groupVisual: '그래픽 워크',
      groupFilm: '영상 워크',
      groupTvc: 'TVC',
      tvcRole: '감독 · 기획 / 촬영 / 편집 / 색보정',
      tvcIntro: 'mooekiss와 아티스트 김윤식의 콜라보레이션 캠페인. 감독으로서 컨셉 기획부터 촬영, 편집, 색보정까지 전 과정을 직접 연출했습니다. 김윤식 특유의 차분하고 깨끗한 무드를 mooekiss의 브랜드 톤 위에 자연스럽게 얹고, 절제된 카메라 워크와 빛의 레이어로 짧은 러닝타임 안에 두 세계가 만나는 순간을 담아냈습니다.',
      groupStar: '비하인드',
      subtitle: '신세계면세점 · 아모레퍼시픽 · COSRX 등과 함께한 작업.',
      all: '전체 프로젝트',
      inspect: '자세히 보기',
      client: '고객사',
      year: '수행 연도',
      deliverables: '수행 범위 및 성과물',
      close: '닫기',
      verified: '포트폴리오 다운로드',
    },
    strengths: {
      tag: '핵심 역량 및 강점',
      title: '기획부터 AI까지, 주요 제작을 직접 진행합니다.',
      subtitle: '렌탈 대기를 줄이고, 기획부터 납품까지 한 번에 해결합니다.',
      pillars: [
        {
          kicker: 'END-TO-END',
          title: '기획부터 납품까지 직접 진행',
          desc: '직접 찍는 디자이너 — 콘셉트, 촬영, 편집, 그래픽을 한 사람이 완성합니다.',
        },
        {
          kicker: 'SELF-EQUIPPED',
          title: '자체 장비 독립 제작',
          desc: '렌탈·외주 대기를 줄여 상업 촬영과 숏폼 제작을 바로 시작할 수 있습니다.',
        },
        {
          kicker: 'CHINA SOCIAL',
          title: '샤오홍슈·도우인 현지화',
          desc: '신세계면세점·아모레퍼시픽 등 중국 시장 대상 콘텐츠 현지화.',
        },
        {
          kicker: 'AI WORKFLOW',
          title: '생성형 AI 비주얼 제작',
          desc: 'ComfyUI·Midjourney 워크플로로 콘셉트 탐색과 상업 비주얼 제작을 진행합니다.',
        },
      ],
      gearTitle: '상업 영상 연출 및 색보정 시스템',
      gearSubtitle: '풀프레임 카메라 · 다빈치 리졸브 · 기동성 장비',
      gearReady: '즉시 출동 가능',
      skillTitle: '생성형 AI 워크플로우 및 노드 구축',
      skillSubtitle: 'ComfyUI 커스텀 파이프라인 · 미드저니 상업 제작 · 콘셉트 주기 단축',
      categories: {
        design: '디자인 전문 영역',
        video: '영상 및 모션 제작',
        ai: 'AI 도구 및 신기술',
        platforms: '소셜 미디어 콘텐츠 & 현지화',
      },
      skills: {
        design: ['2D 그래픽 디자인', '브랜드 BI/VI 시스템', '광고/포스터 키비주얼', '패키지 지함 설계', '웹/앱 UI 디자인', '전시 공간 VMD'],
        video: ['상업 영상 기획/대본', '현장 촬영 디렉팅', '다빈치 리졸브 색보정', '프리미어 프로 컷편집', '애프터이펙트 모션'],
        ai: ['Midjourney v6 상업 활용', 'ComfyUI 커스텀 워크플로우', 'Runway 비디오 생성', 'Stable Diffusion 미세조정', 'Photoshop AI', 'Figma'],
        platforms: ['샤오홍슈 썸네일 & 피드 디자인', '도우인 숏폼 제작', '틱톡 콘텐츠 기획', '인스타그램 그리드 설계', '위챗 공식계정 비주얼'],
      }
    },
    contact: {
      tag: '협업 제안 및 문의',
      headline1: '다음 세대의 상징을',
      headline2: '함께 만들어갑니다.',
      subtitle: '신규 브랜드 아이덴티티, 중국 시장 타깃 커머스 숏폼, 뷰티 캠페인 비주얼, 생성형 AI 워크플로우 도입 등 모든 크리에이티브 파트너십을 환영합니다.',
      directChannels: '연락처',
      officialEmail: '공식 이메일',
      copyEmail: '이메일 복사',
      wechat: '위챗 (WeChat ID)',
      location: '활동 지역',
      locationText: '서울특별시 광진구 자양동',
      naverDocLink: '포트폴리오 다운로드',
      xiaohongshuLink: '샤오홍슈',
      formTitle: '프로젝트 의뢰 양식',
      response24h: '보통 영업일 기준 1일 이내에 답변드립니다.',
      nameLabel: '담당자 성함 *',
      namePlaceholder: '예: 홍길동 팀장 / 마케팅 디렉터',
      contactLabel: '연락처 또는 이메일 *',
      contactPlaceholder: '예: contact@brand.com',
      brandLabel: '브랜드 / 기업명',
      brandPlaceholder: '예: 뷰티 브랜드 / 에이전시',
      typeLabel: '프로젝트 유형',
      typeDefault: '프로젝트 유형 선택',
      typeVideo: '상업 영상 / 숏폼 프로덕션',
      typeBrand: '브랜드 BI/VI 및 패키지 디자인',
      typeChina: '샤오홍슈 / 도우인 중화권 마케팅',
      typeAi: '생성형 AI 비주얼 제작 및 워크플로우 도입',
      detailsLabel: '프로젝트 내용 및 일정 *',
      detailsPlaceholder: '프로젝트 일정, 제작 범위, 희망 콘셉트 등을 간략히 적어주세요.',
      submitBtn: '연락하기',
      successTitle: '메일이 준비되었습니다',
      successDesc: '문의 내용이 담긴 메일이 열렸습니다. 받는 사람을 확인하고 보내기를 눌러주세요. 보통 영업일 기준 1일 이내에 답변드립니다.',
      phone: '연락처',
      emailLabel: '이메일 또는 연락처 *',
      emailPlaceholder: '예: contact@brand.com',
      messageTitle: '프로젝트 의뢰 양식',
      submittedTitle: '메일이 준비되었습니다',
      submittedDesc: '문의 내용이 담긴 메일이 열렸습니다. 받는 사람을 확인하고 보내기를 눌러주세요. 보통 영업일 기준 1일 이내에 답변드립니다.',
      confidentialityNote: '미공개 프로젝트 정보는 별도로 비밀유지 협의가 가능합니다.',
      copyright: '© 2026 ZHENG CANFENG (정찬봉). All Rights Reserved.',
      locationFooter: '대한민국 서울 · 시각 디자인 · 상업 영상 · 브랜드 비주얼',
    }
  }
};
