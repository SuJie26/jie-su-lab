// Replace only the 2026 coastal fieldwork news item with the final social practice report.
(function () {
  const news = window.siteData?.news;
  if (!Array.isArray(news)) return;
  const index = news.findIndex(item => item.anchor === "news-6" && item.titleZh === "课题组开展中国沿海红树林保护修复与种养耦合野外调研");
  if (index < 0) return;
  news[index] = {
    "anchor": "news-6",
    "dateEn": "June 22–July 2, 2026",
    "dateZh": "2026年6月22日—7月2日",
    "categoryEn": "Social Practice",
    "categoryZh": "社会实践",
    "titleEn": "SESuS Lab conducts field research through the 2026 Summer Social Practice Program",
    "titleZh": "课题组开展2026年暑期社会实践调研",
    "summaryEn": "SESuS Lab formed a social practice team whose project was designated a key project by Xiamen University. Guided by Professor Jie Su, the team consisted of eight lab members: Huilin Lai, Shouxiang Sun, Zelong Ma, Qingcheng Liu, Yixin Chen, Yuwei Zhang, Mingzhe Li and Haochen Yang. From 22 June to 2 July 2026, the team conducted field research on integrated mangrove–aquaculture (IMA) systems at five coastal locations in China: Beihai (Guangxi), Zhanjiang (Guangdong), Fuding (Fujian), and Zhoushan and Yueqing (Zhejiang). The team received the university’s Outstanding Social Practice Team Award; Professor Jie Su received the Outstanding Faculty Advisor Award, and two members received Outstanding Individual Awards for Social Practice. The team’s 160,000-Chinese-character research report, entitled How Can Ecological Conservation and Coastal Livelihoods Reinforce Each Other? A Collection of Field Reports on Integrated Mangrove–Aquaculture Practices and Governance in Coastal China, also received the university’s Outstanding Research Report Award.",
    "summaryZh": "课题组组建了“红林渔乡”校级重点社会实践队，由苏婕教授担任指导教师，赖慧琳、孙守祥、马泽龙、刘青成、陈奕欣、张玉玮、李明哲、杨昊宸8名课题组成员共同参与。2026年6月22日至7月2日，实践队赴广西北海、广东湛江、福建福鼎以及浙江舟山、乐清五地，围绕红树林种养耦合开展实地调研。在学校社会实践评优中，实践队获评校级“优秀实践团队”，苏婕教授获评校级“优秀指导教师”，两名队员获评校级“优秀实践个人”。团队撰写的16万字调研报告《生态保护与沿海生计如何协同——中国沿海红树林种养耦合实践与治理调研报告汇编》获评校级“优秀调研报告”。",
    "images": [
      "/assets/news-social-practice-2026-01.jpg",
      "/assets/news-social-practice-2026-02.jpg",
      "/assets/news-social-practice-2026-03.jpg",
      "/assets/news-social-practice-2026-04.jpg",
      "/assets/news-social-practice-2026-05.jpg",
      "/assets/news-social-practice-2026-06.jpg",
      "/assets/news-social-practice-2026-07.jpg",
      "/assets/news-social-practice-2026-08.jpg",
      "/assets/news-social-practice-2026-09.jpg",
      "/assets/news-social-practice-2026-10.jpg",
      "/assets/news-social-practice-2026-11.jpg",
      "/assets/news-social-practice-2026-12.jpg"
    ],
    "galleryClass": "complete-gallery",
    "imageAlts": {
      "en": [
        "Group photo at the Guangxi Mangrove Research Center",
        "Mangroves growing beside an aquaculture pond",
        "Team members learning about coastal ecosystem management at an exhibition",
        "Exhibit on restoration and integrated mangrove aquaculture",
        "Social practice team posing near a mangrove wetland",
        "View of a coastal pond and surrounding vegetation",
        "Team group photo outside Qingjiang Village’s community service centre",
        "Aerial view of coastal ponds and mangroves",
        "Team members conducting research beside coastal ponds",
        "Team members discussing exhibits during the field visit",
        "University social practice awards ceremony group photo",
        "Award recipients at the university’s social practice awards ceremony"
      ],
      "zh": [
        "实践队在广西红树林研究中心合影",
        "红树林与养殖池塘景观",
        "实践队在展厅了解海岸生态系统管理",
        "生态修复与种养耦合展示",
        "实践队在红树林湿地旁合影",
        "沿海池塘与周边植被景观",
        "实践队在清江村党群服务中心前合影",
        "沿海养殖池塘与红树林航拍",
        "实践队在沿海池塘旁开展调研",
        "实践队在展厅参访交流",
        "厦门大学暑期社会实践表彰现场合影",
        "厦门大学暑期社会实践表彰获奖者合影"
      ]
    }
  };
})();
