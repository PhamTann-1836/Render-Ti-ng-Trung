const QUESTIONS_DATA = [
  {
    "id": 1,
    "test": 1,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 老师 là:",
    "opts": [
      "lǎoshī",
      "lǎosī",
      "rǎoshī",
      "nǎoshī"
    ],
    "ans": 0,
    "exp": "lǎoshī (thầy/cô giáo - Bài 2). Phân biệt sh uốn lưỡi và s thẳng lưỡi."
  },
  {
    "id": 2,
    "test": 1,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 中医 là:",
    "opts": [
      "zhōnyī",
      "zōngyī",
      "zhōngyī",
      "chōngyī"
    ],
    "ans": 2,
    "exp": "zhōngyī (Trung y - Bài 2). Thanh mẫu zh uốn lưỡi và vận mẫu ong."
  },
  {
    "id": 3,
    "test": 1,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 身体 là:",
    "opts": [
      "shēntǐ",
      "sēntǐ",
      "shēndǐ",
      "shěntǐ"
    ],
    "ans": 0,
    "exp": "shēntǐ (sức khỏe, thân thể - Bài 4)."
  },
  {
    "id": 4,
    "test": 1,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 学习 là:",
    "opts": [
      "xüéxí",
      "xuéxí",
      "xuésí",
      "suéxí"
    ],
    "ans": 1,
    "exp": "xuéxí (học tập - Bài 5). Bỏ dấu hai chấm trên ü sau j, q, x."
  },
  {
    "id": 5,
    "test": 1,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 留学生 là:",
    "opts": [
      "liúxuéshēng",
      "niúxuéshēng",
      "liúxuésēng",
      "lóuxuéshēng"
    ],
    "ans": 0,
    "exp": "liúxuéshēng (lưu học sinh - Bài 6)."
  },
  {
    "id": 6,
    "test": 1,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm dàifu là:",
    "opts": [
      "医生",
      "大夫",
      "老师",
      "同学"
    ],
    "ans": 1,
    "exp": "大夫 (dàifu: bác sĩ - Bài 3)."
  },
  {
    "id": 7,
    "test": 1,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm xièxie là:",
    "opts": [
      "谢谢",
      "请进",
      "再见",
      "什么"
    ],
    "ans": 0,
    "exp": "谢谢 (xièxie: cảm ơn - Bài 4)."
  },
  {
    "id": 8,
    "test": 1,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm Hànzì là:",
    "opts": [
      "汉语",
      "汉字",
      "英文",
      "课文"
    ],
    "ans": 1,
    "exp": "汉字 (Hànzì: chữ Hán - Bài 5)."
  },
  {
    "id": 9,
    "test": 1,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm shūdiàn là:",
    "opts": [
      "商店",
      "书店",
      "饭馆",
      "邮局"
    ],
    "ans": 1,
    "exp": "书店 (shūdiàn: hiệu sách - Bài 7)."
  },
  {
    "id": 10,
    "test": 1,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm wénhuà là:",
    "opts": [
      "文学",
      "中文",
      "文化",
      "英文"
    ],
    "ans": 2,
    "exp": "文化 (wénhuà: văn hóa - Bài 8)."
  },
  {
    "id": 11,
    "test": 1,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "呢",
      "吗",
      "的",
      "了"
    ],
    "q": "我身体很好，你.........？",
    "opts": [
      "呢",
      "吗",
      "的",
      "了"
    ],
    "ans": 0,
    "exp": "Câu hỏi tỉnh lược 'Còn bạn thì sao?' dùng trợ từ 呢 (Bài 4)."
  },
  {
    "id": 12,
    "test": 1,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "哪",
      "谁",
      "什么",
      "几"
    ],
    "q": "请问，你是.........国人？",
    "opts": [
      "哪",
      "谁",
      "什么",
      "几"
    ],
    "ans": 0,
    "exp": "哪国人 (nǎ guó rén: người nước nào - Bài 6)."
  },
  {
    "id": 13,
    "test": 1,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "在",
      "去",
      "是",
      "有"
    ],
    "q": "我.........北京中医药大学学习中医。",
    "opts": [
      "在",
      "去",
      "是",
      "有"
    ],
    "ans": 0,
    "exp": "在 + Địa điểm + Động từ (diễn tả hành động xảy ra tại đâu - Bài 8)."
  },
  {
    "id": 14,
    "test": 1,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "住",
      "回",
      "去",
      "来"
    ],
    "q": "请问，你.........几楼？——我住十二楼。",
    "opts": [
      "住",
      "回",
      "去",
      "来"
    ],
    "ans": 0,
    "exp": "住几楼 (zhù jǐ lóu: ở tầng mấy - Bài 7)."
  },
  {
    "id": 15,
    "test": 1,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "写",
      "念",
      "看",
      "听"
    ],
    "q": "老师教我们读课文、.........汉字。",
    "opts": [
      "写",
      "念",
      "看",
      "听"
    ],
    "ans": 0,
    "exp": "写汉字 (xiě Hànzì: viết chữ Hán - Bài 5)."
  },
  {
    "id": 16,
    "test": 1,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "他不是老师，他是大夫。",
      "他不老师是，他是大夫。",
      "不是他老师，他是大夫。",
      "他是老师不，他是大夫。"
    ],
    "ans": 0,
    "exp": "Cấu trúc phủ định với 是: Chủ ngữ + 不是 + Tân ngữ (Bài 3)."
  },
  {
    "id": 17,
    "test": 1,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "你们什么做呢？",
      "你们做什么呢？",
      "什么你们做呢？",
      "你们做呢什么？"
    ],
    "ans": 1,
    "exp": "Đại từ nghi vấn 什么 đứng sau động từ 做 làm tân ngữ (Bài 5)."
  },
  {
    "id": 18,
    "test": 1,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "他学习中医在北京。",
      "在北京他中医学习。",
      "他在北京学习中医。",
      "北京他在学习中医。"
    ],
    "ans": 2,
    "exp": "Trạng ngữ chỉ nơi chốn 在北京 đứng trước động từ 学习 (Bài 8)."
  },
  {
    "id": 19,
    "test": 1,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "你去哪儿？",
      "哪儿你去？",
      "去你哪儿？",
      "你哪儿去？"
    ],
    "ans": 0,
    "exp": "Trật tự chuẩn: Chủ ngữ + Động từ 去 + Tân ngữ nghi vấn 哪儿 (Bài 7)."
  },
  {
    "id": 20,
    "test": 1,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我叫什么名字？",
      "你叫什么名字？",
      "你什么叫名字？",
      "什么名字你叫？"
    ],
    "ans": 1,
    "exp": "Câu hỏi tên chuẩn: 你叫什么名字？ (Bài 6)."
  },
  {
    "id": 21,
    "test": 1,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "他学习中医吗？",
    "opts": [
      "他不是老师，他是大夫。",
      "不，他学习汉语。",
      "我学习中医。",
      "他叫高朋。"
    ],
    "ans": 1,
    "exp": "Hỏi 'anh ấy học Trung y phải không?' -> B trả lời đúng chủ ngữ 他 và nội dung."
  },
  {
    "id": 22,
    "test": 1,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "你身体好吗？",
    "opts": [
      "我很好，谢谢！",
      "我叫玛丽。",
      "我去书店。",
      "我是中国人。"
    ],
    "ans": 0,
    "exp": "Hỏi thăm sức khỏe (Bài 4) -> 我很好，谢谢！"
  },
  {
    "id": 23,
    "test": 1,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "你住几号？",
    "opts": [
      "我住十二楼。",
      "我住二〇六号。",
      "我去书店买书。",
      "他回宿舍。"
    ],
    "ans": 1,
    "exp": "Hỏi số phòng (几号 - Bài 7) -> Trả lời số phòng 二〇六号."
  },
  {
    "id": 24,
    "test": 1,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "你是哪国人？",
    "opts": [
      "我去中国。",
      "我学习汉语。",
      "我是越南人。",
      "他是中国人。"
    ],
    "ans": 2,
    "exp": "Hỏi quốc tịch của 'bạn' (你) -> Trả lời 'Tôi là người Việt Nam'."
  },
  {
    "id": 25,
    "test": 1,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "你们做什么呢？",
    "opts": [
      "我们都是留学生。",
      "我们写汉字、念生词呢。",
      "我们在图书馆。",
      "我们班有十四个学生。"
    ],
    "ans": 1,
    "exp": "Hỏi đang làm gì (做什么呢 - Bài 5) -> B trả lời hành động cụ thể."
  },
  {
    "id": 26,
    "test": 1,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 大家好！我叫安娜，我是英国留学生。现在我在北京语言文化大学学习汉语。",
    "opts": [
      "安娜是中国人",
      "安娜学习中医",
      "安娜在英国学习汉语",
      "安娜是英国留学生"
    ],
    "ans": 3,
    "exp": "Trong đoạn văn nêu rõ: '我是英国留学生' (Bài 6 & 8)."
  },
  {
    "id": 27,
    "test": 1,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 高朋不是老师，他是友谊医院的大夫。他哥哥也不是老师，他哥哥在银行工作。",
    "opts": [
      "高朋是老师",
      "高朋哥哥是大夫",
      "高朋在友谊医院工作",
      "高朋和哥哥都是老师"
    ],
    "ans": 2,
    "exp": "Cao Bằng là bác sĩ của bệnh viện Hữu Nghị -> làm việc ở bệnh viện Hữu Nghị."
  },
  {
    "id": 28,
    "test": 1,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 今天上午我们有汉语课，下午我们没有课，我和朋友去书店买书。",
    "opts": [
      "今天下午我们有课",
      "今天上午我们去书店",
      "下午我和朋友去买书",
      "我和朋友去图书馆"
    ],
    "ans": 2,
    "exp": "Buổi chiều không có tiết, tôi và bạn đi hiệu sách mua sách."
  },
  {
    "id": 29,
    "test": 1,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 我住十二楼二零六号。我朋友阿里也住十二楼，他住二零八号。",
    "opts": [
      "我和阿里都住十二楼",
      "阿里住二零六号",
      "我住二零八号",
      "阿里住十三楼"
    ],
    "ans": 0,
    "exp": "Cả tôi và Ali đều ở tầng 12 ('我朋友阿里也住十二楼')."
  },
  {
    "id": 30,
    "test": 1,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 我叫小明，是北京中医药大学的学生。我学习中医，每天上午我都有课。",
    "opts": [
      "小明是老师",
      "小明学习汉语",
      "小明每天下午都有课",
      "小明在北京中医药大学学习"
    ],
    "ans": 3,
    "exp": "Tiểu Minh là sinh viên ĐH Trung y dược Bắc Kinh (Bài 8)."
  },
  {
    "id": 31,
    "test": 2,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 介绍 là:",
    "opts": [
      "jièshào",
      "jièsào",
      "jìeshào",
      "qièshào"
    ],
    "ans": 0,
    "exp": "jièshào (giới thiệu - Bài 9)."
  },
  {
    "id": 32,
    "test": 2,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 词典 là:",
    "opts": [
      "chídiǎn",
      "cídiǎn",
      "cǐdiǎn",
      "zídiǎn"
    ],
    "ans": 1,
    "exp": "cídiǎn (từ điển - Bài 10). Thanh mẫu c bật hơi, đầu lưỡi thẳng."
  },
  {
    "id": 33,
    "test": 2,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 爱人 là:",
    "opts": [
      "àirén",
      "àiren",
      "āiren",
      "ǎiren"
    ],
    "ans": 1,
    "exp": "àiren (vợ/chồng - Bài 11). Âm thứ hai đọc thanh nhẹ."
  },
  {
    "id": 34,
    "test": 2,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 怎么样 là:",
    "opts": [
      "zhěnme yàng",
      "zěnme yàng",
      "zěnmeyàn",
      "zěme yàng"
    ],
    "ans": 1,
    "exp": "zěnme yàng (như thế nào - Bài 12). Thanh mẫu z không uốn lưỡi."
  },
  {
    "id": 35,
    "test": 2,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 铅笔 là:",
    "opts": [
      "jiānbǐ",
      "qiānbǐ",
      "qiānpǐ",
      "qiānbí"
    ],
    "ans": 1,
    "exp": "qiānbǐ (bút chì - Bài 12)."
  },
  {
    "id": 36,
    "test": 2,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm gāoxìng là:",
    "opts": [
      "高兴",
      "好看",
      "健康",
      "漂亮"
    ],
    "ans": 0,
    "exp": "高兴 (gāoxìng: vui mừng - Bài 9)."
  },
  {
    "id": 37,
    "test": 2,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm shuōhuà là:",
    "opts": [
      "听力",
      "说话",
      "阅读",
      "写字"
    ],
    "ans": 1,
    "exp": "说话 (shuōhuà: nói chuyện, khẩu ngữ - Bài 10)."
  },
  {
    "id": 38,
    "test": 2,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm gōngchǎng là:",
    "opts": [
      "工人",
      "工作",
      "工厂",
      "办公"
    ],
    "ans": 2,
    "exp": "工厂 (gōngchǎng: nhà máy, công xưởng - Bài 11)."
  },
  {
    "id": 39,
    "test": 2,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm yīfu là:",
    "opts": [
      "大衣",
      "衣服",
      "东西",
      "商店"
    ],
    "ans": 1,
    "exp": "衣服 (yīfu: quần áo - Bài 12)."
  },
  {
    "id": 40,
    "test": 2,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm mǔqīn là:",
    "opts": [
      "父亲",
      "母亲",
      "妈妈",
      "姐姐"
    ],
    "ans": 1,
    "exp": "母亲 (mǔqīn: mẹ - Bài 11)."
  },
  {
    "id": 41,
    "test": 2,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "一下儿",
      "一点儿",
      "一些",
      "一个"
    ],
    "q": "我来介绍.........，这是我的朋友安娜。",
    "opts": [
      "一下儿",
      "一点儿",
      "一些",
      "一个"
    ],
    "ans": 0,
    "exp": "Động từ + 一下儿 (một chút - Bài 9)."
  },
  {
    "id": 42,
    "test": 2,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "本",
      "个",
      "张",
      "支"
    ],
    "q": "我有三.........中文词典和两本英文杂志。",
    "opts": [
      "本",
      "个",
      "张",
      "支"
    ],
    "ans": 0,
    "exp": "Lượng từ cho sách, từ điển là 本 (Bài 10)."
  },
  {
    "id": 43,
    "test": 2,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "两",
      "二",
      "双",
      "对"
    ],
    "q": "我家有四口人：爸爸、妈妈和.........个姐姐。",
    "opts": [
      "两",
      "二",
      "双",
      "对"
    ],
    "ans": 0,
    "exp": "Trước lượng từ 个 để chỉ số lượng 2 dùng 两 (liǎng - Bài 11)."
  },
  {
    "id": 44,
    "test": 2,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "件",
      "支",
      "本",
      "张"
    ],
    "q": "这.........大衣很好看，也不太贵。",
    "opts": [
      "件",
      "支",
      "本",
      "张"
    ],
    "ans": 0,
    "exp": "Lượng từ cho quần áo, áo khoác là 件 (jiàn - Bài 12)."
  },
  {
    "id": 45,
    "test": 2,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "多少",
      "几",
      "什么",
      "谁"
    ],
    "q": "你们班有.........个学生？——我们班有十四个学生。",
    "opts": [
      "多少",
      "几",
      "什么",
      "谁"
    ],
    "ans": 0,
    "exp": "多少 (bao nhiêu - Bài 10) dùng hỏi số lượng trên 10."
  },
  {
    "id": 46,
    "test": 2,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "认识您我很高兴。",
      "我认识您很高兴。",
      "很高兴认识我您。",
      "我很高兴认识您。"
    ],
    "ans": 0,
    "exp": "Cụm chủ vị làm chủ ngữ: 认识您 + 很高兴 (Bài 9)."
  },
  {
    "id": 47,
    "test": 2,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我们班不有女学生。",
      "我们班没有女学生。",
      "没有我们班女学生。",
      "我们女学生没有班。"
    ],
    "ans": 1,
    "exp": "Phủ định của 有 luôn là 没有, không dùng 不有 (Bài 10)."
  },
  {
    "id": 48,
    "test": 2,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我常给朋友写信。",
      "我写信常给朋友。",
      "常我给朋友写信。",
      "我给朋友常写信。"
    ],
    "ans": 0,
    "exp": "Trật tự: Chủ ngữ + Phó từ 常 + 给 + Đối tượng + Động từ (Bài 11)."
  },
  {
    "id": 49,
    "test": 2,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "这件衣服好看太了。",
      "太这件衣服好看了。",
      "这件衣服太好看了。",
      "这件太衣服好看了。"
    ],
    "ans": 2,
    "exp": "Cấu trúc cảm thán: 太 + Tính từ + 了 (Bài 12)."
  },
  {
    "id": 50,
    "test": 2,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "这儿的东西不多也不少。",
      "不多也不少这儿的东西。",
      "这儿的东西多不也少不。",
      "东西这儿的不多也不少。"
    ],
    "ans": 0,
    "exp": "Định ngữ chỉ nơi chốn 这儿的 + Danh từ + Vị ngữ tính từ (Bài 12)."
  },
  {
    "id": 51,
    "test": 2,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "你们班有多少个学生？",
    "opts": [
      "我们班有十四个学生。",
      "我们都是留学生。",
      "王老师教我们听力。",
      "我们在教室上课。"
    ],
    "ans": 0,
    "exp": "Hỏi số lượng học sinh (多少个学生 - Bài 10) -> Trả lời con số cụ thể."
  },
  {
    "id": 52,
    "test": 2,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "你父亲在哪儿工作？",
    "opts": [
      "他是工人。",
      "他在工厂工作。",
      "他身体很好。",
      "我家有五口人。"
    ],
    "ans": 1,
    "exp": "Hỏi địa điểm làm việc (在哪儿工作 - Bài 11) -> Trả lời 在工厂工作."
  },
  {
    "id": 53,
    "test": 2,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "这件大衣怎么样？",
    "opts": [
      "我买两件。",
      "这件大衣很好看，就是有点儿大。",
      "那儿有商店。",
      "这是我的衣服。"
    ],
    "ans": 1,
    "exp": "Hỏi nhận xét, đánh giá (怎么样 - Bài 12) -> B nhận xét 'Rất đẹp, chỉ hơi rộng'."
  },
  {
    "id": 54,
    "test": 2,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "你有汉英词典吗？",
    "opts": [
      "我没有汉英词典，我有英汉词典。",
      "我去买词典。",
      "这本词典很好。",
      "词典在桌子上。"
    ],
    "ans": 0,
    "exp": "Hỏi có từ điển Hán-Anh không (Bài 10) -> A trả lời đúng trọng tâm."
  },
  {
    "id": 55,
    "test": 2,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "你买几支铅笔？",
    "opts": [
      "我买三个本子。",
      "我买五支铅笔。",
      "铅笔在商店里。",
      "这支铅笔很好。"
    ],
    "ans": 1,
    "exp": "Hỏi mua mấy chiếc bút chì (几支铅笔 - Bài 12) -> B trả lời đúng lượng từ 支."
  },
  {
    "id": 56,
    "test": 2,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 我们班有十四个学生，八个男学生，六个女学生。我们都是留学生，王老师教我们读写课。",
    "opts": [
      "我们班有八个女学生",
      "我们班有六个男学生",
      "王老师教我们听力课",
      "我们班都是留学生"
    ],
    "ans": 3,
    "exp": "Trong đoạn văn: '我们都是留学生' (Bài 10)."
  },
  {
    "id": 57,
    "test": 2,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 高朋家有五口人：父亲、母亲、哥哥、姐姐和他。他父亲在医院工作，是外科大夫。",
    "opts": [
      "高朋家有四口人",
      "高朋的父亲是医生",
      "高朋没有姐姐",
      "高朋在医院工作"
    ],
    "ans": 1,
    "exp": "Bố Cao Bằng là bác sĩ khoa ngoại (外科大夫) làm ở bệnh viện."
  },
  {
    "id": 58,
    "test": 2,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 今天我去友谊商店买东西。我买了一件红大衣，还买了两支铅笔和五个本子。",
    "opts": [
      "我买了两件红大衣",
      "我买了五个铅笔",
      "我没买本子",
      "我在友谊商店买衣服和学习用品"
    ],
    "ans": 3,
    "exp": "Mua áo khoác đỏ (quần áo) cùng bút chì và vở (đồ dùng học tập)."
  },
  {
    "id": 59,
    "test": 2,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 王大夫以前是友谊医院的医生，现在他在北京中医药大学教中医。",
    "opts": [
      "王大夫现在在医院工作",
      "王大夫以前是大学老师",
      "王大夫现在教中医",
      "王大夫学习中医"
    ],
    "ans": 2,
    "exp": "Hiện tại bác sĩ Vương dạy Trung y tại ĐH Trung y dược Bắc Kinh (Bài 9)."
  },
  {
    "id": 60,
    "test": 2,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 我姐姐在银行工作，她爱人在工厂工作，是一名工人。他们有一个儿子，今年五岁了。",
    "opts": [
      "姐姐在工厂工作",
      "姐姐的爱人是医生",
      "姐姐的爱人在工厂工作",
      "他们有一个女儿"
    ],
    "ans": 2,
    "exp": "Trong đoạn: '她爱人在工厂工作' (Bài 11)."
  },
  {
    "id": 61,
    "test": 3,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 杂志 là:",
    "opts": [
      "zházhì",
      "zázhì",
      "zázì",
      "cházhì"
    ],
    "ans": 1,
    "exp": "zázhì (tạp chí - Bài 13). Chữ đầu thanh mẫu z, chữ sau thanh mẫu zh."
  },
  {
    "id": 62,
    "test": 3,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 操场 là:",
    "opts": [
      "cāochǎng",
      "chāochǎng",
      "cāocǎng",
      "zāochǎng"
    ],
    "ans": 0,
    "exp": "cāochǎng (sân vận động - Bài 14). Chữ đầu c, chữ sau ch."
  },
  {
    "id": 63,
    "test": 3,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 邮局 là:",
    "opts": [
      "yóujǘ",
      "yóujú",
      "yǒujú",
      "yóuqú"
    ],
    "ans": 1,
    "exp": "yóujú (bưu điện - Bài 14). Bỏ dấu hai chấm trên ü sau j."
  },
  {
    "id": 64,
    "test": 3,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 旁边 là:",
    "opts": [
      "bángbiān",
      "pángbiān",
      "pángpiān",
      "fángbiān"
    ],
    "ans": 1,
    "exp": "pángbiān (bên cạnh - Bài 15). Thanh mẫu p bật hơi."
  },
  {
    "id": 65,
    "test": 3,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 药方 là:",
    "opts": [
      "yàofāng",
      "yàohuāng",
      "yǎofāng",
      "yàofān"
    ],
    "ans": 0,
    "exp": "yàofāng (đơn thuốc - Bài 15)."
  },
  {
    "id": 66,
    "test": 3,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm wàiwén là:",
    "opts": [
      "英文",
      "中文",
      "外国",
      "外文"
    ],
    "ans": 3,
    "exp": "外文 (wàiwén: ngoại văn - Bài 13)."
  },
  {
    "id": 67,
    "test": 3,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm túshūguǎn là:",
    "opts": [
      "教学楼",
      "办公楼",
      "图书馆",
      "体育馆"
    ],
    "ans": 2,
    "exp": "图书馆 (túshūguǎn: thư viện - Bài 14)."
  },
  {
    "id": 68,
    "test": 3,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm huàyàn là:",
    "opts": [
      "透视",
      "化验",
      "看病",
      "吃药"
    ],
    "ans": 1,
    "exp": "化验 (huàyàn: xét nghiệm - Bài 15)."
  },
  {
    "id": 69,
    "test": 3,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm yǎnkē là:",
    "opts": [
      "牙科",
      "内科",
      "外科",
      "眼科"
    ],
    "ans": 3,
    "exp": "眼科 (yǎnkē: khoa mắt - Bài 15)."
  },
  {
    "id": 70,
    "test": 3,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm fànguǎn là:",
    "opts": [
      "食堂",
      "饭馆",
      "商店",
      "宿舍"
    ],
    "ans": 1,
    "exp": "饭馆 (fànguǎn: nhà hàng, quán ăn - Bài 14)."
  },
  {
    "id": 71,
    "test": 3,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "张",
      "本",
      "个",
      "支"
    ],
    "q": "请给我一.........《健康报》和两本画报。",
    "opts": [
      "张",
      "本",
      "个",
      "支"
    ],
    "ans": 0,
    "exp": "Lượng từ cho báo tờ là 张 (zhāng - Bài 13)."
  },
  {
    "id": 72,
    "test": 3,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "还",
      "也",
      "都",
      "只"
    ],
    "q": "我借了一本中文杂志，我.........要借一本英文杂志。",
    "opts": [
      "还",
      "也",
      "都",
      "只"
    ],
    "ans": 0,
    "exp": "Phó từ 还 (còn, ngoài ra còn - Bài 13)."
  },
  {
    "id": 73,
    "test": 3,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "离",
      "在",
      "从",
      "到"
    ],
    "q": "邮局.........这儿不太远，走路十分钟就到了。",
    "opts": [
      "离",
      "在",
      "从",
      "到"
    ],
    "ans": 0,
    "exp": "Cấu trúc khoảng cách: A + 离 + B + 远/近 (Bài 14)."
  },
  {
    "id": 74,
    "test": 3,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "楼上",
      "楼下",
      "上边",
      "下边"
    ],
    "q": "请问，牙科在哪儿？——内科在楼下，牙科在.........。",
    "opts": [
      "楼上",
      "楼下",
      "上边",
      "下边"
    ],
    "ans": 0,
    "exp": "Đối lập với 楼下 (tầng dưới) là 楼上 (tầng trên - Bài 15)."
  },
  {
    "id": 75,
    "test": 3,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "里边",
      "外边",
      "前边",
      "后边"
    ],
    "q": "王大夫不在屋子.........，他在外边和病人说话呢。",
    "opts": [
      "里边",
      "外边",
      "前边",
      "后边"
    ],
    "ans": 0,
    "exp": "Đối lập với 在外边 (ở bên ngoài) là 屋子里边 (bên trong phòng - Bài 15)."
  },
  {
    "id": 76,
    "test": 3,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我要借中文医学杂志。",
      "我中文医学杂志要借。",
      "要借我中文医学杂志。",
      "我要中文医学杂志借。"
    ],
    "ans": 0,
    "exp": "Động từ năng nguyện 要 + Động từ 借 + Tân ngữ (Bài 13)."
  },
  {
    "id": 77,
    "test": 3,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "食堂是东边学校。",
      "东边学校是食堂。",
      "学校东边是食堂。",
      "是食堂学校东边。"
    ],
    "ans": 2,
    "exp": "Câu tồn hiện chỉ phương hướng: Địa điểm + Phương vị + 是 + Vật (Bài 14)."
  },
  {
    "id": 78,
    "test": 3,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "你的药在桌子上。",
      "你的药在桌子。",
      "在桌子上你的药。",
      "桌子上在你的药。"
    ],
    "ans": 0,
    "exp": "Vật + 在 + Địa điểm + Phương vị từ (在桌子上 - Bài 15)."
  },
  {
    "id": 79,
    "test": 3,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "图书馆在教学楼和宿舍楼的中间。",
      "图书馆在中间教学楼和宿舍楼。",
      "教学楼和宿舍楼的中间在图书馆。",
      "图书馆教学楼和宿舍楼的中间在。"
    ],
    "ans": 0,
    "exp": "A 在 B 和 C 的中间 (A ở giữa B và C - Bài 14)."
  },
  {
    "id": 80,
    "test": 3,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "屋子里没有人。",
      "没有人屋子里。",
      "屋子人里没有。",
      "里屋子没有人。"
    ],
    "ans": 0,
    "exp": "Nơi chốn (屋子里) + 没有 + Người/Vật (Bài 15)."
  },
  {
    "id": 81,
    "test": 3,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "你要中文的还是要英文的？",
    "opts": [
      "我不要英文的，我要中文的。",
      "我有中文词典。",
      "英文书在桌子上。",
      "他学习英文。"
    ],
    "ans": 0,
    "exp": "Câu hỏi lựa chọn với 还是 (Bài 13) -> Chọn 1 trong 2 vế."
  },
  {
    "id": 82,
    "test": 3,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "邮局离这儿远吗？",
    "opts": [
      "不太远，就在学校旁边。",
      "邮局在图书馆后边。",
      "我去邮局寄信。",
      "旁边有饭馆。"
    ],
    "ans": 0,
    "exp": "Hỏi khoảng cách có xa không (远吗 - Bài 14) -> A trả lời 'Không xa lắm, ngay cạnh trường'."
  },
  {
    "id": 83,
    "test": 3,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "请问，眼科在哪儿？",
    "opts": [
      "眼科在三楼。",
      "我去看病。",
      "王大夫在屋子里。",
      "这是我的药方。"
    ],
    "ans": 0,
    "exp": "Hỏi vị trí khoa mắt (在哪儿 - Bài 15) -> Trả lời tầng 3."
  },
  {
    "id": 84,
    "test": 3,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "本子下边的药方是谁的？",
    "opts": [
      "药方在本子下边。",
      "本子下边的药方是高老师的。",
      "我的药在桌子上。",
      "我去医院看病。"
    ],
    "ans": 1,
    "exp": "Hỏi đơn thuốc dưới quyển vở là của ai -> B trả lời 'của thầy Cao'."
  },
  {
    "id": 85,
    "test": 3,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "旁边的屋子是什么室？",
    "opts": [
      "旁边的屋子是透视室。",
      "屋子里没有人。",
      "化验室在楼下。",
      "王大夫在外边。"
    ],
    "ans": 0,
    "exp": "Hỏi phòng bên cạnh là phòng gì (Bài 15) -> A trả lời là phòng chiếu X-quang."
  },
  {
    "id": 86,
    "test": 3,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 昨天我去图书馆借书。我借了两本中文医学杂志和一张今天的《健康报》。那些外文杂志都是旧的，所以我没借。",
    "opts": [
      "我借了外文杂志",
      "我借了一张昨天的报",
      "图书馆的外文杂志都是旧的",
      "我没借中文杂志"
    ],
    "ans": 2,
    "exp": "Trong đoạn văn: '那些外文杂志都是旧的，所以我没借' (Bài 13)."
  },
  {
    "id": 87,
    "test": 3,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 我们学校东边是食堂和宿舍楼，西边是操场。教学楼在中间，图书馆在教学楼的后边。",
    "opts": [
      "操场在学校东边",
      "图书馆在教学楼前边",
      "教学楼在食堂和操场的中间",
      "宿舍楼在学校西边"
    ],
    "ans": 2,
    "exp": "Đông là nhà ăn/KTX, Tây là sân vận động, giảng đường ở giữa (Bài 14)."
  },
  {
    "id": 88,
    "test": 3,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 我们学校的医院不大，有内科、外科、眼科和牙科。内科和透视室在楼下，牙科和眼科在楼上。",
    "opts": [
      "医院很大",
      "牙科在楼下",
      "透视室在楼上",
      "眼科在楼上"
    ],
    "ans": 3,
    "exp": "Trong đoạn: '牙科和眼科在楼上' (Bài 15)."
  },
  {
    "id": 89,
    "test": 3,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 王大夫不在屋子里边，他在外边和病人说话呢。桌子上有几张药方，高老师的药也在桌子上。",
    "opts": [
      "王大夫在屋子里边",
      "高老师的药在桌子上",
      "桌子上没有药方",
      "高老师在和病人说话"
    ],
    "ans": 1,
    "exp": "Câu cuối: '高老师的药也在桌子上' (Bài 15)."
  },
  {
    "id": 90,
    "test": 3,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 我家离学校很近，就在学校南边，走路五分钟就到了。我朋友阿里家离学校比较远，他每天坐车来上课。",
    "opts": [
      "我家在学校北边",
      "我每天坐车来上课",
      "阿里家离学校很近",
      "我家在学校南边"
    ],
    "ans": 3,
    "exp": "Trong đoạn: '就在学校南边' (Bài 14)."
  },
  {
    "id": 91,
    "test": 4,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 起床 là:",
    "opts": [
      "qǐ chuáng",
      "qǐ cuáng",
      "jǐ chuáng",
      "qǐ chuán"
    ],
    "ans": 0,
    "exp": "qǐ chuáng (ngủ dậy - Bài 17). Thanh mẫu ch uốn lưỡi."
  },
  {
    "id": 92,
    "test": 4,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 锻炼 là:",
    "opts": [
      "duànniàn",
      "duànliàn",
      "dànliàn",
      "tuànliàn"
    ],
    "ans": 1,
    "exp": "duànliàn (rèn luyện thân thể - Bài 18). Phân biệt l/n."
  },
  {
    "id": 93,
    "test": 4,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 告诉 là:",
    "opts": [
      "kàosu",
      "gàoshu",
      "gàosu",
      "gàosù"
    ],
    "ans": 2,
    "exp": "gàosu (nói cho biết, bảo - Bài 18). Âm thứ hai thanh nhẹ."
  },
  {
    "id": 94,
    "test": 4,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 时候 là:",
    "opts": [
      "shíhou",
      "síhou",
      "shíhòu",
      "shíhuo"
    ],
    "ans": 0,
    "exp": "shíhou (khi, lúc - Bài 17)."
  },
  {
    "id": 95,
    "test": 4,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 参观 là:",
    "opts": [
      "chānguān",
      "cānguān",
      "cāngān",
      "zānguān"
    ],
    "ans": 1,
    "exp": "cānguān (tham quan - Bài 18)."
  },
  {
    "id": 96,
    "test": 4,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm shuì jiào là:",
    "opts": [
      "起床",
      "睡觉",
      "下课",
      "吃饭"
    ],
    "ans": 1,
    "exp": "睡觉 (shuì jiào: đi ngủ - Bài 17)."
  },
  {
    "id": 97,
    "test": 4,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm shēngrì là:",
    "opts": [
      "星期",
      "生日",
      "今年",
      "明天"
    ],
    "ans": 1,
    "exp": "生日 (shēngrì: sinh nhật - Bài 18)."
  },
  {
    "id": 98,
    "test": 4,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm niánjì là:",
    "opts": [
      "年级",
      "年纪",
      "明年",
      "去年"
    ],
    "ans": 1,
    "exp": "年纪 (niánjì: tuổi tác - Bài 18). Tránh nhầm 年级 (lớp/khóa)."
  },
  {
    "id": 99,
    "test": 4,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm diànshì là:",
    "opts": [
      "电脑",
      "电话",
      "电影",
      "电视"
    ],
    "ans": 3,
    "exp": "电视 (diànshì: tivi - Bài 17)."
  },
  {
    "id": 100,
    "test": 4,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm wǔfàn là:",
    "opts": [
      "早饭",
      "午饭",
      "晚饭",
      "吃饭"
    ],
    "ans": 1,
    "exp": "午饭 (wǔfàn: bữa trưa - Bài 17)."
  },
  {
    "id": 101,
    "test": 4,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "差",
      "刻",
      "半",
      "分"
    ],
    "q": "现在是.........五分八点（7:55），我们快去教室吧！",
    "opts": [
      "差",
      "刻",
      "半",
      "分"
    ],
    "ans": 0,
    "exp": "Cách nói giờ kém: 差 + Số phút + Giờ (Bài 17)."
  },
  {
    "id": 102,
    "test": 4,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "下",
      "上",
      "去",
      "明"
    ],
    "q": "这个月是十月，.........个月是十一月。",
    "opts": [
      "下",
      "上",
      "去",
      "明"
    ],
    "ans": 0,
    "exp": "下个月 (tháng sau - Bài 18)."
  },
  {
    "id": 103,
    "test": 4,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "多",
      "几",
      "什么",
      "多少"
    ],
    "q": "请问，您爷爷今年.........大年纪了？",
    "opts": [
      "多",
      "几",
      "什么",
      "多少"
    ],
    "ans": 0,
    "exp": "Hỏi tuổi người cao tuổi: 多大年纪 (Bài 18)."
  },
  {
    "id": 104,
    "test": 4,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "刻",
      "半",
      "点",
      "节"
    ],
    "q": "上午八点一.........（8:15）我们开始上课。",
    "opts": [
      "刻",
      "半",
      "点",
      "节"
    ],
    "ans": 0,
    "exp": "一刻 (1 khắc = 15 phút -> 八点一刻 = 8:15 - Bài 17)."
  },
  {
    "id": 105,
    "test": 4,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "每",
      "各",
      "这",
      "那"
    ],
    "q": "我.........天早上六点半起床，七点吃早饭。",
    "opts": [
      "每",
      "各",
      "这",
      "那"
    ],
    "ans": 0,
    "exp": "每天 (měitiān: mỗi ngày - Bài 17)."
  },
  {
    "id": 106,
    "test": 4,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我每天早上六点半起床。",
      "我起床每天早上六点半。",
      "六点半我每天早上起床。",
      "每天早上我起床六点半。"
    ],
    "ans": 0,
    "exp": "Trật tự thời gian: Chủ ngữ + Thời gian (lớn -> nhỏ) + Động từ (Bài 17)."
  },
  {
    "id": 107,
    "test": 4,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "今天是十八日十二月二零二六年。",
      "今天是二零二六年十二月十八日。",
      "二零二六年十八日十二月是今天。",
      "今天十二月十八日二零二六年是。"
    ],
    "ans": 1,
    "exp": "Trật tự ngày tháng chuẩn: Năm -> Tháng -> Ngày (Bài 18)."
  },
  {
    "id": 108,
    "test": 4,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我们去参观工厂下个星期。",
      "去参观我们下个星期工厂。",
      "下个星期我们去参观工厂。",
      "工厂我们下个星期去参观。"
    ],
    "ans": 2,
    "exp": "Thời gian (下个星期) đặt trước chủ ngữ hoặc sau chủ ngữ, trước động từ (Bài 18)."
  },
  {
    "id": 109,
    "test": 4,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "你爸爸多大年纪了？",
      "你爸爸年纪多大了？",
      "多大年纪你爸爸了？",
      "你多大爸爸年纪了？"
    ],
    "ans": 0,
    "exp": "Mẫu hỏi tuổi người lớn: Chủ ngữ + 多大年纪了？ (Bài 18)."
  },
  {
    "id": 110,
    "test": 4,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "晚上他常看电视或者做练习。",
      "他看电视常晚上或者做练习。",
      "晚上看电视他常或者做练习。",
      "他晚上看常电视或者做练习。"
    ],
    "ans": 0,
    "exp": "Thời gian (晚上) + Chủ ngữ (他) + Phó từ (常) + Động từ (Bài 17)."
  },
  {
    "id": 111,
    "test": 4,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "今天是星期几？",
    "opts": [
      "今天是星期天。",
      "今天是十月一号。",
      "明天是星期一。",
      "我今年二十岁。"
    ],
    "ans": 0,
    "exp": "Hỏi thứ mấy (星期几 - Bài 18) -> Trả lời thứ trong tuần."
  },
  {
    "id": 112,
    "test": 4,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "你每天几点吃早饭？",
    "opts": [
      "我七点一刻吃早饭。",
      "我吃面包和牛奶。",
      "我在食堂吃早饭。",
      "十二点吃午饭。"
    ],
    "ans": 0,
    "exp": "Hỏi mấy giờ ăn sáng (几点吃早饭 - Bài 17) -> Trả lời giờ cụ thể."
  },
  {
    "id": 113,
    "test": 4,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "你的生日是几月几号？",
    "opts": [
      "我的生日是五月二十号。",
      "我今年十九岁。",
      "今天是我的生日。",
      "祝你生日快乐！"
    ],
    "ans": 0,
    "exp": "Hỏi ngày sinh nhật (几月几号 - Bài 18) -> Trả lời ngày tháng cụ thể."
  },
  {
    "id": 114,
    "test": 4,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "下午你们什么时候下课？",
    "opts": [
      "下午四点半下课。",
      "下午我们有两节课。",
      "我们在教室上课。",
      "晚上十一点睡觉。"
    ],
    "ans": 0,
    "exp": "Hỏi khi nào tan học (什么时候下课 - Bài 17) -> Trả lời giờ tan học."
  },
  {
    "id": 115,
    "test": 4,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "下个星期你们去哪儿参观？",
    "opts": [
      "我们去参观一家汽车工厂。",
      "上个星期我们去了。",
      "参观很有意思。",
      "明天是星期日。"
    ],
    "ans": 0,
    "exp": "Hỏi tuần sau đi tham quan ở đâu (去哪儿参观 - Bài 18) -> Trả lời địa điểm tham quan."
  },
  {
    "id": 116,
    "test": 4,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 玛丽每天早上六点半起床，七点吃早饭。上午有四节课，十二点下课。晚上十一点睡觉。",
    "opts": [
      "玛丽七点起床",
      "玛丽上午有两节课",
      "玛丽十二点下课",
      "玛丽十点睡觉"
    ],
    "ans": 2,
    "exp": "Trong đoạn văn: '上午有四节课，十二点下课' (Bài 17)."
  },
  {
    "id": 117,
    "test": 4,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 今天是十月十八号，星期天，也是小明的生日。小明今年二十岁了。",
    "opts": [
      "明天是小明的生日",
      "今天是星期六",
      "小明去年十九岁",
      "小明今年二十一岁"
    ],
    "ans": 2,
    "exp": "Năm nay Tiểu Minh 20 tuổi -> suy luận năm ngoái 19 tuổi (Bài 18)."
  },
  {
    "id": 118,
    "test": 4,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 王爷爷今年七十五岁了，每天早上六点他都去操场锻炼身体，七点回家吃早饭。",
    "opts": [
      "王爷爷早上七点锻炼身体",
      "王爷爷在操场吃早饭",
      "王爷爷每天早上六点锻炼",
      "王爷爷今年六十五岁"
    ],
    "ans": 2,
    "exp": "Trong đoạn: '每天早上六点他都去操场锻炼身体' (Bài 18)."
  },
  {
    "id": 119,
    "test": 4,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 现在是差十分八点，我们八点上课，还有十分钟。教室在三楼，我们快上去吧！",
    "opts": [
      "现在是八点十分",
      "现在是七点五十分",
      "我们七点十分上课",
      "教室在二楼"
    ],
    "ans": 1,
    "exp": "差十分八点 = Kém 10 phút 8 giờ = 7:50 (Bài 17)."
  },
  {
    "id": 120,
    "test": 4,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 上个月我们去上海参观了，下个月我们还要去北京参观。明年我们毕业了，都要回国工作。",
    "opts": [
      "上个月我们去北京参观了",
      "这个月我们去上海参观",
      "下个月我们要去北京参观",
      "今年我们都要回国工作"
    ],
    "ans": 2,
    "exp": "Trong đoạn: '下个月我们还要去北京参观' (Bài 18)."
  },
  {
    "id": 121,
    "test": 5,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 认识 là:",
    "opts": [
      "rènshi",
      "rènsi",
      "sènshi",
      "shènri"
    ],
    "ans": 0,
    "exp": "rènshi (quen biết - Bài 9). Câu kinh điển trong đề mẫu!"
  },
  {
    "id": 122,
    "test": 5,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 现在 là:",
    "opts": [
      "xiànzài",
      "siànzài",
      "xiànchài",
      "xiànzhài"
    ],
    "ans": 0,
    "exp": "xiànzài (hiện tại, bây giờ - Bài 9)."
  },
  {
    "id": 123,
    "test": 5,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 以前 là:",
    "opts": [
      "yīqián",
      "yǐqián",
      "yǐxián",
      "yǐjián"
    ],
    "ans": 1,
    "exp": "yǐqián (trước đây - Bài 9). Chú ý thanh 3 ở âm tiết đầu yǐ."
  },
  {
    "id": 124,
    "test": 5,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 教室 là:",
    "opts": [
      "jiàoshī",
      "jiàosì",
      "jiàoshì",
      "qiàoshì"
    ],
    "ans": 2,
    "exp": "jiàoshì (phòng học - Bài 8). Khác thanh điệu với 教师 jiàoshī (giáo viên)."
  },
  {
    "id": 125,
    "test": 5,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 透视 là:",
    "opts": [
      "tòusì",
      "tòushì",
      "dòushì",
      "tòuchì"
    ],
    "ans": 1,
    "exp": "tòushì (chiếu X-quang - Bài 15)."
  },
  {
    "id": 126,
    "test": 5,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm shàng kè là:",
    "opts": [
      "下课",
      "上课",
      "课文",
      "练习"
    ],
    "ans": 1,
    "exp": "上课 (shàng kè: lên lớp - Bài 8)."
  },
  {
    "id": 127,
    "test": 5,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm fùjìn là:",
    "opts": [
      "旁边",
      "中间",
      "附近",
      "外边"
    ],
    "ans": 2,
    "exp": "附近 (fùjìn: gần, lân cận - Bài 14)."
  },
  {
    "id": 128,
    "test": 5,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm wǎnfàn là:",
    "opts": [
      "早饭",
      "午饭",
      "晚饭",
      "饭馆"
    ],
    "ans": 2,
    "exp": "晚饭 (wǎnfàn: bữa tối - Bài 17)."
  },
  {
    "id": 129,
    "test": 5,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm zhōngjiān là:",
    "opts": [
      "中国",
      "中医",
      "中间",
      "中文"
    ],
    "ans": 2,
    "exp": "中间 (zhōngjiān: ở giữa - Bài 14)."
  },
  {
    "id": 130,
    "test": 5,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm yīxué là:",
    "opts": [
      "医院",
      "医生",
      "医学",
      "医学院"
    ],
    "ans": 2,
    "exp": "医学 (yīxué: y học - Bài 13)."
  },
  {
    "id": 131,
    "test": 5,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "参观",
      "锻炼",
      "介绍",
      "告诉"
    ],
    "q": "下个星期我们班去北京汽车工厂.........。",
    "opts": [
      "参观",
      "锻炼",
      "介绍",
      "告诉"
    ],
    "ans": 0,
    "exp": "Đi nhà máy tham quan dùng 参观 (cānguān - Bài 18)."
  },
  {
    "id": 132,
    "test": 5,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "下",
      "上",
      "去",
      "每"
    ],
    "q": "我记错了，我姐姐.........个星期回国。",
    "opts": [
      "下",
      "上",
      "去",
      "每"
    ],
    "ans": 0,
    "exp": "下个星期 (tuần sau - Bài 18). Giống câu mẫu trong đề thi gốc!"
  },
  {
    "id": 133,
    "test": 5,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "支",
      "件",
      "本",
      "张"
    ],
    "q": "我去商店买了两.........铅笔和三个本子。",
    "opts": [
      "支",
      "件",
      "本",
      "张"
    ],
    "ans": 0,
    "exp": "Lượng từ của bút chì (铅笔) là 支 (zhī - Bài 12)."
  },
  {
    "id": 134,
    "test": 5,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "了",
      "的",
      "呢",
      "吗"
    ],
    "q": "他去年十九岁，今年二十岁.........。",
    "opts": [
      "了",
      "的",
      "呢",
      "吗"
    ],
    "ans": 0,
    "exp": "Trợ từ ngữ khí 了 cuối câu chỉ sự thay đổi tuổi tác (Bài 18)."
  },
  {
    "id": 135,
    "test": 5,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "bank": [
      "都",
      "也",
      "常",
      "只"
    ],
    "q": "我们.........是北京语言文化大学的留学生。",
    "opts": [
      "都",
      "也",
      "常",
      "只"
    ],
    "ans": 0,
    "exp": "Phó từ 都 (đều - Bài 6) bao quát chủ ngữ số nhiều 我们."
  },
  {
    "id": 136,
    "test": 5,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我朋友念生词。",
      "我朋友生词念。",
      "我念生词朋友。",
      "我念朋友生词。"
    ],
    "ans": 0,
    "exp": "Chủ ngữ (我朋友) + Động từ (念) + Tân ngữ (生词) (Bài 5)."
  },
  {
    "id": 137,
    "test": 5,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "住他二零六号。",
      "号他住二零六。",
      "他住号二零六。",
      "他住二零六号。"
    ],
    "ans": 3,
    "exp": "Chủ ngữ + 住 + Số phòng + 号 (Bài 7)."
  },
  {
    "id": 138,
    "test": 5,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "你叫什么名字？",
      "你什么名字叫？",
      "什么名字叫你？",
      "你名字什么叫？"
    ],
    "ans": 0,
    "exp": "Câu hỏi tên chuẩn: 你叫什么名字？ (Bài 6)."
  },
  {
    "id": 139,
    "test": 5,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "晚上他常看电视。",
      "他看电视常晚上。",
      "晚上看电视他常。",
      "他晚上看常电视。"
    ],
    "ans": 0,
    "exp": "Thời gian (晚上) + Chủ ngữ (他) + Phó từ (常) + Động từ (看电视) (Bài 17)."
  },
  {
    "id": 140,
    "test": 5,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "那些新书都是图书馆的。",
      "那些新书是都图书馆的。",
      "都那些新书是图书馆的。",
      "图书馆的都是那些新书。"
    ],
    "ans": 0,
    "exp": "Phó từ 都 đứng trước động từ 是 (Bài 13)."
  },
  {
    "id": 141,
    "test": 5,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "你今年多大？",
    "opts": [
      "我明年十九岁。",
      "他今年十九岁。",
      "我今年十九岁。",
      "我父亲今年十九岁。"
    ],
    "ans": 2,
    "exp": "Hỏi 'Năm nay bạn bao nhiêu tuổi?' -> Trả lời đúng ngôi 我 và mốc 今年."
  },
  {
    "id": 142,
    "test": 5,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "那是谁的老师？",
    "opts": [
      "那是王大夫。",
      "那是玛丽的老师。",
      "这是我的朋友。",
      "这是王老师的朋友。"
    ],
    "ans": 1,
    "exp": "Hỏi sở hữu 'Đó là thầy giáo của ai?' -> B trả lời đúng trọng tâm."
  },
  {
    "id": 143,
    "test": 5,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "他学习什么？",
    "opts": [
      "他学习汉语。",
      "他念课文。",
      "我每天六点起床。",
      "我学习中医。"
    ],
    "ans": 0,
    "exp": "Hỏi 'Anh ấy học gì?' -> Trả lời đúng chủ ngữ 他 và động từ 学习."
  },
  {
    "id": 144,
    "test": 5,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "图书馆在教学楼的哪边？",
    "opts": [
      "图书馆在教学楼的后边。",
      "教学楼很大。",
      "我去图书馆看书。",
      "图书馆有很多书。"
    ],
    "ans": 0,
    "exp": "Hỏi phương vị 'Thư viện ở phía nào của giảng đường?' -> A trả lời 'ở phía sau'."
  },
  {
    "id": 145,
    "test": 5,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời đúng",
    "q": "教学楼北边是什么？",
    "opts": [
      "教学楼北边是办公楼。",
      "办公楼很大。",
      "我在教学楼上课。",
      "图书馆在南边。"
    ],
    "ans": 0,
    "exp": "Hỏi phía bắc tòa nhà giảng dạy là gì (Bài 14) -> A trả lời 'là tòa nhà hành chính'."
  },
  {
    "id": 146,
    "test": 5,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 我们的大学又大又漂亮，就是离我住的地方有点儿远，我每天坐车要三十分钟。",
    "opts": [
      "我们的医院又大又漂亮",
      "学校离我住的地方很近",
      "从我住的地方到学校坐车要三十分钟",
      "我每天走路去学校"
    ],
    "ans": 2,
    "exp": "Đi xe mất 30 phút từ chỗ ở đến trường (Bài 14)."
  },
  {
    "id": 147,
    "test": 5,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 这件大衣有红色的、黑色的和黄色的，就是没有我喜欢的蓝色的。",
    "opts": [
      "我想买黑色的衣服",
      "我不想买蓝色的衣服",
      "我想买蓝色的衣服",
      "我喜欢红色的衣服"
    ],
    "ans": 2,
    "exp": "'就是没有我喜欢的蓝色的' -> Người nói thích và muốn mua áo màu xanh lam (Bài 12)."
  },
  {
    "id": 148,
    "test": 5,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 我在一四一班学习，我们班有十五个人。我前边是安娜，阿里后边是玛丽，我在玛丽和玛丽亚的中间。",
    "opts": [
      "安娜在我的后边",
      "阿里后边是我",
      "玛丽在我和玛丽亚的中间",
      "我们班有十五个人"
    ],
    "ans": 3,
    "exp": "Trong đoạn văn nêu rõ: '我们班有十五个人' (Bài 10 & 14)."
  },
  {
    "id": 149,
    "test": 5,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 今天是星期天，上午我去医院看病，下午我去书店买两本新书，晚上在宿舍看电视。",
    "opts": [
      "我上午去书店买书",
      "我下午去医院看病",
      "我晚上在宿舍看电视",
      "今天是星期六"
    ],
    "ans": 2,
    "exp": "Buổi tối xem tivi ở ký túc xá ('晚上在宿舍看电视' - Bài 15 & 17)."
  },
  {
    "id": 150,
    "test": 5,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc hiểu và chọn đáp án đúng: 门外边有很多人，门里边只有两个大夫。高老师正在里边看病呢，他的药在桌子上。",
    "opts": [
      "门外边只有两个人",
      "门里边有很多大夫",
      "高老师的药在桌子上",
      "高老师在门外边"
    ],
    "ans": 2,
    "exp": "Trong đoạn: '他的药在桌子上' (Bài 15)."
  },
  {
    "id": 151,
    "test": 6,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 老师 là:",
    "opts": [
      "lǎoshī",
      "nǚ'ér",
      "jiàoshì",
      "gēge"
    ],
    "ans": 0,
    "exp": "lǎoshī (thầy/cô giáo). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 152,
    "test": 6,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 大夫 là:",
    "opts": [
      "jīntiān",
      "dàifu",
      "mèimei",
      "shítáng"
    ],
    "ans": 1,
    "exp": "dàifu (bác sĩ). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 153,
    "test": 6,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 身体 là:",
    "opts": [
      "érzi",
      "māma",
      "shēntǐ",
      "jīnnián"
    ],
    "ans": 2,
    "exp": "shēntǐ (sức khỏe, thân thể). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 154,
    "test": 6,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 汉字 là:",
    "opts": [
      "Hànzì",
      "shàngwǔ",
      "zuótiān",
      "dìdi"
    ],
    "ans": 0,
    "exp": "Hànzì (chữ Hán). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 155,
    "test": 6,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 词典 là:",
    "opts": [
      "qùnián",
      "mǔqīn",
      "xiànzài",
      "cídiǎn"
    ],
    "ans": 3,
    "exp": "cídiǎn (từ điển). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 156,
    "test": 6,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm zázhì là:",
    "opts": [
      "杂志",
      "弟弟",
      "以前",
      "明天"
    ],
    "ans": 0,
    "exp": "杂志 (zázhì: tạp chí)."
  },
  {
    "id": 157,
    "test": 6,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm yóujú là:",
    "opts": [
      "早上",
      "星期",
      "邮局",
      "儿子"
    ],
    "ans": 2,
    "exp": "邮局 (yóujú: bưu điện)."
  },
  {
    "id": 158,
    "test": 6,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm shítáng là:",
    "opts": [
      "食堂",
      "北边",
      "今天",
      "现在"
    ],
    "ans": 0,
    "exp": "食堂 (shítáng: nhà ăn)."
  },
  {
    "id": 159,
    "test": 6,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm gēge là:",
    "opts": [
      "时候",
      "哥哥",
      "下边",
      "明年"
    ],
    "ans": 1,
    "exp": "哥哥 (gēge: anh trai)."
  },
  {
    "id": 160,
    "test": 6,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm fùqīn là:",
    "opts": [
      "父亲",
      "晚上",
      "南边",
      "中间"
    ],
    "ans": 0,
    "exp": "父亲 (fùqīn: bố)."
  },
  {
    "id": 161,
    "test": 6,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我身体很好，你.........？",
    "opts": [
      "呢",
      "吗",
      "的",
      "了"
    ],
    "ans": 0,
    "exp": "Câu hỏi tỉnh lược “Còn bạn thì sao?” dùng 呢.",
    "bank": [
      "呢",
      "吗",
      "的",
      "了"
    ]
  },
  {
    "id": 162,
    "test": 6,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "请问，你是.........国人？",
    "opts": [
      "谁",
      "什么",
      "几",
      "哪"
    ],
    "ans": 3,
    "exp": "哪国人 dùng 哪 để hỏi quốc tịch.",
    "bank": [
      "谁",
      "什么",
      "几",
      "哪"
    ]
  },
  {
    "id": 163,
    "test": 6,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我.........北京中医药大学学习中医。",
    "opts": [
      "是",
      "有",
      "在",
      "去"
    ],
    "ans": 2,
    "exp": "在 + địa điểm + động từ.",
    "bank": [
      "是",
      "有",
      "在",
      "去"
    ]
  },
  {
    "id": 164,
    "test": 6,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "老师教我们读课文、.........汉字。",
    "opts": [
      "听",
      "写",
      "念",
      "看"
    ],
    "ans": 1,
    "exp": "写汉字: viết chữ Hán.",
    "bank": [
      "听",
      "写",
      "念",
      "看"
    ]
  },
  {
    "id": 165,
    "test": 6,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我每天上午.........汉语课。",
    "opts": [
      "有",
      "是",
      "在",
      "去"
    ],
    "ans": 0,
    "exp": "有课: có tiết học.",
    "bank": [
      "有",
      "是",
      "在",
      "去"
    ]
  },
  {
    "id": 166,
    "test": 6,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "在北京我汉语学习。",
      "我在北京学习汉语。",
      "北京在我学习汉语。",
      "我学习在北京汉语。"
    ],
    "ans": 1,
    "exp": "Trạng ngữ nơi chốn 在北京 đứng trước động từ 学习."
  },
  {
    "id": 167,
    "test": 6,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "他是老师不，他是大夫。",
      "他不老师是，他是大夫。",
      "不是他老师，他是大夫。",
      "他不是老师，他是大夫。"
    ],
    "ans": 3,
    "exp": "Phủ định với 是: 不是."
  },
  {
    "id": 168,
    "test": 6,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "你们做什么呢？",
      "什么你们做呢？",
      "你们什么做呢？",
      "你们做呢什么？"
    ],
    "ans": 0,
    "exp": "什么 làm tân ngữ đứng sau động từ 做."
  },
  {
    "id": 169,
    "test": 6,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "你去哪儿？",
      "哪儿你去？",
      "你哪儿去？",
      "去你哪儿？"
    ],
    "ans": 0,
    "exp": "Trật tự: chủ ngữ + 去 + 哪儿."
  },
  {
    "id": 170,
    "test": 6,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "也我朋友住十二楼。",
      "我朋友也住十二楼。",
      "我也朋友住十二楼。",
      "我朋友住也十二楼。"
    ],
    "ans": 1,
    "exp": "也 thường đứng trước động từ."
  },
  {
    "id": 171,
    "test": 6,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你身体好吗？",
    "opts": [
      "我去书店。",
      "我叫玛丽。",
      "我是越南人。",
      "我很好，谢谢！"
    ],
    "ans": 3,
    "exp": "Câu hỏi thăm sức khỏe -> trả lời tình trạng sức khỏe."
  },
  {
    "id": 172,
    "test": 6,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你是哪国人？",
    "opts": [
      "我去中国。",
      "他是老师。",
      "我学习汉语。",
      "我是越南人。"
    ],
    "ans": 3,
    "exp": "Hỏi quốc tịch -> 我是越南人."
  },
  {
    "id": 173,
    "test": 6,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你叫什么名字？",
    "opts": [
      "我很好。",
      "我住十二楼。",
      "我今年二十岁。",
      "我叫安娜。"
    ],
    "ans": 3,
    "exp": "Hỏi tên -> trả lời bằng 我叫…"
  },
  {
    "id": 174,
    "test": 6,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你住几楼？",
    "opts": [
      "我学习汉语。",
      "我住二零六号。",
      "我去书店。",
      "我住十二楼。"
    ],
    "ans": 3,
    "exp": "Hỏi tầng -> trả lời số tầng."
  },
  {
    "id": 175,
    "test": 6,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你们做什么呢？",
    "opts": [
      "我们都是留学生。",
      "我们写汉字、念生词呢。",
      "我们在图书馆。",
      "我们班有十四个学生。"
    ],
    "ans": 1,
    "exp": "Hỏi đang làm gì -> nêu hành động đang diễn ra."
  },
  {
    "id": 176,
    "test": 6,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n大家好！我叫安娜，是英国留学生。我现在在北京学习汉语。每天上午我有汉语课，下午常常和朋友去图书馆看书。",
    "opts": [
      "安娜下午没有朋友",
      "安娜是英国留学生",
      "安娜是老师",
      "安娜在英国学习汉语"
    ],
    "ans": 1,
    "exp": "Đoạn văn nêu rõ 安娜是英国留学生."
  },
  {
    "id": 177,
    "test": 6,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我叫小明，是北京中医药大学的学生。我学习中医，老师是王大夫。今天上午我们有课，下午去图书馆看书。",
    "opts": [
      "小明学习中医",
      "小明是大夫",
      "王大夫是学生",
      "小明下午有汉语课"
    ],
    "ans": 0,
    "exp": "小明是学生，学习中医."
  },
  {
    "id": 178,
    "test": 6,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n高朋不是老师，他是友谊医院的大夫。他哥哥在银行工作。高朋每天早上起床以后去医院。",
    "opts": [
      "高朋是医院的大夫",
      "高朋在书店工作",
      "高朋哥哥在医院工作",
      "高朋是老师"
    ],
    "ans": 0,
    "exp": "文中说高朋是友谊医院的大夫."
  },
  {
    "id": 179,
    "test": 6,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我住十二楼二零六号。朋友阿里也住十二楼，他住二零八号。我们常常在楼下见面，一起去食堂吃饭。",
    "opts": [
      "阿里住二零六号",
      "我和阿里住十二楼",
      "我们住在书店",
      "阿里住十三楼"
    ],
    "ans": 1,
    "exp": "两人都住十二楼."
  },
  {
    "id": 180,
    "test": 6,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n今天是星期三。上午我和姐姐去商店买衣服，下午去书店买一本汉语词典。晚上我们在家看课文、写汉字。",
    "opts": [
      "上午去书店买词典",
      "下午去书店买词典",
      "今天是星期五",
      "晚上去医院"
    ],
    "ans": 1,
    "exp": "下午去书店买汉语词典."
  },
  {
    "id": 181,
    "test": 7,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 工人 là:",
    "opts": [
      "mǔqīn",
      "qùnián",
      "gōngrén",
      "bàba"
    ],
    "ans": 2,
    "exp": "gōngrén (công nhân). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 182,
    "test": 7,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 汉语 là:",
    "opts": [
      "zǎoshang",
      "Hànyǔ",
      "jiějie",
      "àiren"
    ],
    "ans": 1,
    "exp": "Hànyǔ (tiếng Hán). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 183,
    "test": 7,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 生词 là:",
    "opts": [
      "fùqīn",
      "míngtiān",
      "wǎnshang",
      "shēngcí"
    ],
    "ans": 3,
    "exp": "shēngcí (từ mới). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 184,
    "test": 7,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 书店 là:",
    "opts": [
      "míngnián",
      "yǐhòu",
      "nǚ'ér",
      "shūdiàn"
    ],
    "ans": 3,
    "exp": "shūdiàn (hiệu sách). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 185,
    "test": 7,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 邮局 là:",
    "opts": [
      "yóujú",
      "jīntiān",
      "xīngqī",
      "xiàwǔ"
    ],
    "ans": 0,
    "exp": "yóujú (bưu điện). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 186,
    "test": 7,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm jiàoshì là:",
    "opts": [
      "教室",
      "东边",
      "上午",
      "女儿"
    ],
    "ans": 0,
    "exp": "教室 (jiàoshì: phòng học)."
  },
  {
    "id": 187,
    "test": 7,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm cāochǎng là:",
    "opts": [
      "明天",
      "以前",
      "操场",
      "前边"
    ],
    "ans": 2,
    "exp": "操场 (cāochǎng: sân vận động)."
  },
  {
    "id": 188,
    "test": 7,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm jiějie là:",
    "opts": [
      "早上",
      "里边",
      "星期",
      "姐姐"
    ],
    "ans": 3,
    "exp": "姐姐 (jiějie: chị gái)."
  },
  {
    "id": 189,
    "test": 7,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm mǔqīn là:",
    "opts": [
      "附近",
      "母亲",
      "现在",
      "北边"
    ],
    "ans": 1,
    "exp": "母亲 (mǔqīn: mẹ)."
  },
  {
    "id": 190,
    "test": 7,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm zuótiān là:",
    "opts": [
      "时候",
      "下边",
      "介绍",
      "昨天"
    ],
    "ans": 3,
    "exp": "昨天 (zuótiān: hôm qua)."
  },
  {
    "id": 191,
    "test": 7,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我.........北京中医药大学学习中医。",
    "opts": [
      "在",
      "去",
      "是",
      "有"
    ],
    "ans": 0,
    "exp": "在 + địa điểm + động từ.",
    "bank": [
      "在",
      "去",
      "是",
      "有"
    ]
  },
  {
    "id": 192,
    "test": 7,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "老师教我们读课文、.........汉字。",
    "opts": [
      "念",
      "看",
      "听",
      "写"
    ],
    "ans": 3,
    "exp": "写汉字: viết chữ Hán.",
    "bank": [
      "念",
      "看",
      "听",
      "写"
    ]
  },
  {
    "id": 193,
    "test": 7,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我每天上午.........汉语课。",
    "opts": [
      "在",
      "去",
      "有",
      "是"
    ],
    "ans": 2,
    "exp": "有课: có tiết học.",
    "bank": [
      "在",
      "去",
      "有",
      "是"
    ]
  },
  {
    "id": 194,
    "test": 7,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "你.........什么名字？",
    "opts": [
      "在",
      "叫",
      "是",
      "有"
    ],
    "ans": 1,
    "exp": "叫 + tên: tên là.",
    "bank": [
      "在",
      "叫",
      "是",
      "有"
    ]
  },
  {
    "id": 195,
    "test": 7,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "他.........医院工作。",
    "opts": [
      "在",
      "是",
      "有",
      "吗"
    ],
    "ans": 0,
    "exp": "在 + địa điểm + động từ.",
    "bank": [
      "在",
      "是",
      "有",
      "吗"
    ]
  },
  {
    "id": 196,
    "test": 7,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "他是老师不，他是大夫。",
      "他不是老师，他是大夫。",
      "他不老师是，他是大夫。",
      "不是他老师，他是大夫。"
    ],
    "ans": 1,
    "exp": "Phủ định với 是: 不是."
  },
  {
    "id": 197,
    "test": 7,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "你们什么做呢？",
      "你们做什么呢？",
      "你们做呢什么？",
      "什么你们做呢？"
    ],
    "ans": 1,
    "exp": "什么 làm tân ngữ đứng sau động từ 做."
  },
  {
    "id": 198,
    "test": 7,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "哪儿你去？",
      "你去哪儿？",
      "你哪儿去？",
      "去你哪儿？"
    ],
    "ans": 1,
    "exp": "Trật tự: chủ ngữ + 去 + 哪儿."
  },
  {
    "id": 199,
    "test": 7,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "也我朋友住十二楼。",
      "我也朋友住十二楼。",
      "我朋友住也十二楼。",
      "我朋友也住十二楼。"
    ],
    "ans": 3,
    "exp": "也 thường đứng trước động từ."
  },
  {
    "id": 200,
    "test": 7,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我们有今天上午汉语课。",
      "今天上午我们有汉语课。",
      "上午今天有我们汉语课。",
      "今天我们上午汉语有课。"
    ],
    "ans": 1,
    "exp": "Trạng ngữ thời gian thường đứng trước vị ngữ."
  },
  {
    "id": 201,
    "test": 7,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你住几楼？",
    "opts": [
      "我住十二楼。",
      "我学习汉语。",
      "我住二零六号。",
      "我去书店。"
    ],
    "ans": 0,
    "exp": "Hỏi tầng -> trả lời số tầng."
  },
  {
    "id": 202,
    "test": 7,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你们做什么呢？",
    "opts": [
      "我们在图书馆。",
      "我们都是留学生。",
      "我们写汉字、念生词呢。",
      "我们班有十四个学生。"
    ],
    "ans": 2,
    "exp": "Hỏi đang làm gì -> nêu hành động đang diễn ra."
  },
  {
    "id": 203,
    "test": 7,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "今天下午你去哪儿？",
    "opts": [
      "我是大夫。",
      "我和朋友去书店。",
      "我叫高朋。",
      "我身体很好。"
    ],
    "ans": 1,
    "exp": "Hỏi đi đâu -> trả lời địa điểm."
  },
  {
    "id": 204,
    "test": 7,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "现在几点？",
    "opts": [
      "我今年二十岁。",
      "我住十二楼。",
      "现在上午九点。",
      "今天星期三。"
    ],
    "ans": 2,
    "exp": "Hỏi giờ -> trả lời thời gian."
  },
  {
    "id": 205,
    "test": 7,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你今年多大？",
    "opts": [
      "我叫小明。",
      "我在医院工作。",
      "我今年二十岁。",
      "我是越南人。"
    ],
    "ans": 2,
    "exp": "Hỏi tuổi -> trả lời số tuổi."
  },
  {
    "id": 206,
    "test": 7,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我叫小明，是北京中医药大学的学生。我学习中医，老师是王大夫。今天上午我们有课，下午去图书馆看书。",
    "opts": [
      "小明是大夫",
      "小明学习中医",
      "小明下午有汉语课",
      "王大夫是学生"
    ],
    "ans": 1,
    "exp": "小明是学生，学习中医."
  },
  {
    "id": 207,
    "test": 7,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n高朋不是老师，他是友谊医院的大夫。他哥哥在银行工作。高朋每天早上起床以后去医院。",
    "opts": [
      "高朋哥哥在医院工作",
      "高朋在书店工作",
      "高朋是医院的大夫",
      "高朋是老师"
    ],
    "ans": 2,
    "exp": "文中说高朋是友谊医院的大夫."
  },
  {
    "id": 208,
    "test": 7,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我住十二楼二零六号。朋友阿里也住十二楼，他住二零八号。我们常常在楼下见面，一起去食堂吃饭。",
    "opts": [
      "我和阿里住十二楼",
      "阿里住十三楼",
      "阿里住二零六号",
      "我们住在书店"
    ],
    "ans": 0,
    "exp": "两人都住十二楼."
  },
  {
    "id": 209,
    "test": 7,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n今天是星期三。上午我和姐姐去商店买衣服，下午去书店买一本汉语词典。晚上我们在家看课文、写汉字。",
    "opts": [
      "上午去书店买词典",
      "下午去书店买词典",
      "今天是星期五",
      "晚上去医院"
    ],
    "ans": 1,
    "exp": "下午去书店买汉语词典."
  },
  {
    "id": 210,
    "test": 7,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我爸爸是工人，妈妈是老师。哥哥是大学学生，妹妹是中学生。我们一家人都住在北京。",
    "opts": [
      "爸爸是老师",
      "妈妈是大夫",
      "妹妹是留学生",
      "哥哥是大学学生"
    ],
    "ans": 3,
    "exp": "哥哥是大学学生."
  },
  {
    "id": 211,
    "test": 8,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 课文 là:",
    "opts": [
      "mèimei",
      "kèwén",
      "jīntiān",
      "xiàwǔ"
    ],
    "ans": 1,
    "exp": "kèwén (bài khóa). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 212,
    "test": 8,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 杂志 là:",
    "opts": [
      "jīnnián",
      "érzi",
      "yǐqián",
      "zázhì"
    ],
    "ans": 3,
    "exp": "zázhì (tạp chí). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 213,
    "test": 8,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 饭馆 là:",
    "opts": [
      "fànguǎn",
      "shíhou",
      "shàngwǔ",
      "zuótiān"
    ],
    "ans": 0,
    "exp": "fànguǎn (nhà hàng). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 214,
    "test": 8,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 图书馆 là:",
    "opts": [
      "xiànzài",
      "qùnián",
      "xībiān",
      "túshūguǎn"
    ],
    "ans": 3,
    "exp": "túshūguǎn (thư viện). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 215,
    "test": 8,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 操场 là:",
    "opts": [
      "cāochǎng",
      "zǎoshang",
      "shēngrì",
      "qiánbiān"
    ],
    "ans": 0,
    "exp": "cāochǎng (sân vận động). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 216,
    "test": 8,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm bàba là:",
    "opts": [
      "以后",
      "后边",
      "去年",
      "爸爸"
    ],
    "ans": 3,
    "exp": "爸爸 (bàba: bố)."
  },
  {
    "id": 217,
    "test": 8,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm dìdi là:",
    "opts": [
      "弟弟",
      "东边",
      "上午",
      "外边"
    ],
    "ans": 0,
    "exp": "弟弟 (dìdi: em trai)."
  },
  {
    "id": 218,
    "test": 8,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm érzi là:",
    "opts": [
      "儿子",
      "楼上",
      "以前",
      "前边"
    ],
    "ans": 0,
    "exp": "儿子 (érzi: con trai)."
  },
  {
    "id": 219,
    "test": 8,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm jīntiān là:",
    "opts": [
      "告诉",
      "星期",
      "里边",
      "今天"
    ],
    "ans": 3,
    "exp": "今天 (jīntiān: hôm nay)."
  },
  {
    "id": 220,
    "test": 8,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm míngnián là:",
    "opts": [
      "参观",
      "附近",
      "北边",
      "明年"
    ],
    "ans": 3,
    "exp": "明年 (míngnián: năm tới)."
  },
  {
    "id": 221,
    "test": 8,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我每天上午.........汉语课。",
    "opts": [
      "有",
      "是",
      "在",
      "去"
    ],
    "ans": 0,
    "exp": "有课: có tiết học.",
    "bank": [
      "有",
      "是",
      "在",
      "去"
    ]
  },
  {
    "id": 222,
    "test": 8,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "你.........什么名字？",
    "opts": [
      "是",
      "有",
      "在",
      "叫"
    ],
    "ans": 3,
    "exp": "叫 + tên: tên là.",
    "bank": [
      "是",
      "有",
      "在",
      "叫"
    ]
  },
  {
    "id": 223,
    "test": 8,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "他.........医院工作。",
    "opts": [
      "有",
      "吗",
      "在",
      "是"
    ],
    "ans": 2,
    "exp": "在 + địa điểm + động từ.",
    "bank": [
      "有",
      "吗",
      "在",
      "是"
    ]
  },
  {
    "id": 224,
    "test": 8,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我想去书店.........书。",
    "opts": [
      "看病",
      "买",
      "卖",
      "住"
    ],
    "ans": 1,
    "exp": "去书店买书: đến hiệu sách mua sách.",
    "bank": [
      "看病",
      "买",
      "卖",
      "住"
    ]
  },
  {
    "id": 225,
    "test": 8,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "你们.........哪儿？",
    "opts": [
      "住",
      "叫",
      "读",
      "写"
    ],
    "ans": 0,
    "exp": "住哪儿: sống/ở đâu.",
    "bank": [
      "住",
      "叫",
      "读",
      "写"
    ]
  },
  {
    "id": 226,
    "test": 8,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "什么你们做呢？",
      "你们什么做呢？",
      "你们做呢什么？",
      "你们做什么呢？"
    ],
    "ans": 3,
    "exp": "什么 làm tân ngữ đứng sau động từ 做."
  },
  {
    "id": 227,
    "test": 8,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "哪儿你去？",
      "你哪儿去？",
      "去你哪儿？",
      "你去哪儿？"
    ],
    "ans": 3,
    "exp": "Trật tự: chủ ngữ + 去 + 哪儿."
  },
  {
    "id": 228,
    "test": 8,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "也我朋友住十二楼。",
      "我朋友住也十二楼。",
      "我也朋友住十二楼。",
      "我朋友也住十二楼。"
    ],
    "ans": 3,
    "exp": "也 thường đứng trước động từ."
  },
  {
    "id": 229,
    "test": 8,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我们有今天上午汉语课。",
      "今天我们上午汉语有课。",
      "上午今天有我们汉语课。",
      "今天上午我们有汉语课。"
    ],
    "ans": 3,
    "exp": "Trạng ngữ thời gian thường đứng trước vị ngữ."
  },
  {
    "id": 230,
    "test": 8,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "你什么叫名字？",
      "你叫什么名字？",
      "什么名字你叫？",
      "叫你什么名字？"
    ],
    "ans": 1,
    "exp": "Cấu trúc hỏi tên: 你叫什么名字？"
  },
  {
    "id": 231,
    "test": 8,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "现在几点？",
    "opts": [
      "现在上午九点。",
      "今天星期三。",
      "我住十二楼。",
      "我今年二十岁。"
    ],
    "ans": 0,
    "exp": "Hỏi giờ -> trả lời thời gian."
  },
  {
    "id": 232,
    "test": 8,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你今年多大？",
    "opts": [
      "我今年二十岁。",
      "我在医院工作。",
      "我叫小明。",
      "我是越南人。"
    ],
    "ans": 0,
    "exp": "Hỏi tuổi -> trả lời số tuổi."
  },
  {
    "id": 233,
    "test": 8,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你认识他吗？",
    "opts": [
      "我住十二楼。",
      "我去图书馆。",
      "认识，他是我朋友。",
      "今天上午有课。"
    ],
    "ans": 2,
    "exp": "Hỏi có quen biết không -> xác nhận và bổ sung."
  },
  {
    "id": 234,
    "test": 8,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你想买什么？",
    "opts": [
      "现在下午三点。",
      "我想买一本词典。",
      "我不是老师。",
      "我在十二楼。"
    ],
    "ans": 1,
    "exp": "Hỏi muốn mua gì -> nêu món muốn mua."
  },
  {
    "id": 235,
    "test": 8,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你身体好吗？",
    "opts": [
      "我去书店。",
      "我叫玛丽。",
      "我是越南人。",
      "我很好，谢谢！"
    ],
    "ans": 3,
    "exp": "Câu hỏi thăm sức khỏe -> trả lời tình trạng sức khỏe."
  },
  {
    "id": 236,
    "test": 8,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n高朋不是老师，他是友谊医院的大夫。他哥哥在银行工作。高朋每天早上起床以后去医院。",
    "opts": [
      "高朋是医院的大夫",
      "高朋哥哥在医院工作",
      "高朋是老师",
      "高朋在书店工作"
    ],
    "ans": 0,
    "exp": "文中说高朋是友谊医院的大夫."
  },
  {
    "id": 237,
    "test": 8,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我住十二楼二零六号。朋友阿里也住十二楼，他住二零八号。我们常常在楼下见面，一起去食堂吃饭。",
    "opts": [
      "阿里住二零六号",
      "我和阿里住十二楼",
      "我们住在书店",
      "阿里住十三楼"
    ],
    "ans": 1,
    "exp": "两人都住十二楼."
  },
  {
    "id": 238,
    "test": 8,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n今天是星期三。上午我和姐姐去商店买衣服，下午去书店买一本汉语词典。晚上我们在家看课文、写汉字。",
    "opts": [
      "上午去书店买词典",
      "下午去书店买词典",
      "今天是星期五",
      "晚上去医院"
    ],
    "ans": 1,
    "exp": "下午去书店买汉语词典."
  },
  {
    "id": 239,
    "test": 8,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我爸爸是工人，妈妈是老师。哥哥是大学学生，妹妹是中学生。我们一家人都住在北京。",
    "opts": [
      "妹妹是留学生",
      "妈妈是大夫",
      "哥哥是大学学生",
      "爸爸是老师"
    ],
    "ans": 2,
    "exp": "哥哥是大学学生."
  },
  {
    "id": 240,
    "test": 8,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n王老师教我们汉语。今天他教我们读课文、写汉字，还让我们做练习。我们觉得汉语课很有意思。",
    "opts": [
      "老师教读课文和写汉字",
      "王老师教我们英语",
      "学生只听音乐",
      "今天没有课"
    ],
    "ans": 0,
    "exp": "原文提到读课文、写汉字."
  },
  {
    "id": 241,
    "test": 9,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 商店 là:",
    "opts": [
      "zǎoshang",
      "shāngdiàn",
      "shēngrì",
      "àiren"
    ],
    "ans": 1,
    "exp": "shāngdiàn (cửa hàng). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 242,
    "test": 9,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 教室 là:",
    "opts": [
      "jiàoshì",
      "míngtiān",
      "wǎnshang",
      "dōngbiān"
    ],
    "ans": 0,
    "exp": "jiàoshì (phòng học). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 243,
    "test": 9,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 食堂 là:",
    "opts": [
      "shítáng",
      "míngnián",
      "běibiān",
      "yǐhòu"
    ],
    "ans": 0,
    "exp": "shítáng (nhà ăn). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 244,
    "test": 9,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 妈妈 là:",
    "opts": [
      "xiàwǔ",
      "shàngbian",
      "xīngqī",
      "māma"
    ],
    "ans": 3,
    "exp": "māma (mẹ). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 245,
    "test": 9,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 弟弟 là:",
    "opts": [
      "dìdi",
      "yǐqián",
      "wàibian",
      "nánbiān"
    ],
    "ans": 0,
    "exp": "dìdi (em trai). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 246,
    "test": 9,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm mèimei là:",
    "opts": [
      "下午",
      "妹妹",
      "旁边",
      "西边"
    ],
    "ans": 1,
    "exp": "妹妹 (mèimei: em gái)."
  },
  {
    "id": 247,
    "test": 9,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm nǚ'ér là:",
    "opts": [
      "楼下",
      "以后",
      "后边",
      "女儿"
    ],
    "ans": 3,
    "exp": "女儿 (nǚ'ér: con gái)."
  },
  {
    "id": 248,
    "test": 9,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm míngtiān là:",
    "opts": [
      "明天",
      "外边",
      "东边",
      "买"
    ],
    "ans": 0,
    "exp": "明天 (míngtiān: ngày mai)."
  },
  {
    "id": 249,
    "test": 9,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm zǎoshang là:",
    "opts": [
      "早上",
      "前边",
      "锻炼",
      "楼上"
    ],
    "ans": 0,
    "exp": "早上 (zǎoshang: sáng sớm)."
  },
  {
    "id": 250,
    "test": 9,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm xiànzài là:",
    "opts": [
      "看病",
      "现在",
      "里边",
      "告诉"
    ],
    "ans": 1,
    "exp": "现在 (xiànzài: hiện tại)."
  },
  {
    "id": 251,
    "test": 9,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "他.........医院工作。",
    "opts": [
      "在",
      "是",
      "有",
      "吗"
    ],
    "ans": 0,
    "exp": "在 + địa điểm + động từ.",
    "bank": [
      "在",
      "是",
      "有",
      "吗"
    ]
  },
  {
    "id": 252,
    "test": 9,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我想去书店.........书。",
    "opts": [
      "卖",
      "住",
      "看病",
      "买"
    ],
    "ans": 3,
    "exp": "去书店买书: đến hiệu sách mua sách.",
    "bank": [
      "卖",
      "住",
      "看病",
      "买"
    ]
  },
  {
    "id": 253,
    "test": 9,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "你们.........哪儿？",
    "opts": [
      "读",
      "写",
      "住",
      "叫"
    ],
    "ans": 2,
    "exp": "住哪儿: sống/ở đâu.",
    "bank": [
      "读",
      "写",
      "住",
      "叫"
    ]
  },
  {
    "id": 254,
    "test": 9,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "今天下午我.........课。",
    "opts": [
      "没叫",
      "没有",
      "不是",
      "不在"
    ],
    "ans": 1,
    "exp": "没有课: không có tiết học.",
    "bank": [
      "没叫",
      "没有",
      "不是",
      "不在"
    ]
  },
  {
    "id": 255,
    "test": 9,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我朋友.........图书馆看书。",
    "opts": [
      "在",
      "是",
      "有",
      "叫"
    ],
    "ans": 0,
    "exp": "在图书馆看书.",
    "bank": [
      "在",
      "是",
      "有",
      "叫"
    ]
  },
  {
    "id": 256,
    "test": 9,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "你去哪儿？",
      "你哪儿去？",
      "去你哪儿？",
      "哪儿你去？"
    ],
    "ans": 0,
    "exp": "Trật tự: chủ ngữ + 去 + 哪儿."
  },
  {
    "id": 257,
    "test": 9,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我也朋友住十二楼。",
      "我朋友也住十二楼。",
      "我朋友住也十二楼。",
      "也我朋友住十二楼。"
    ],
    "ans": 1,
    "exp": "也 thường đứng trước động từ."
  },
  {
    "id": 258,
    "test": 9,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "今天上午我们有汉语课。",
      "上午今天有我们汉语课。",
      "我们有今天上午汉语课。",
      "今天我们上午汉语有课。"
    ],
    "ans": 0,
    "exp": "Trạng ngữ thời gian thường đứng trước vị ngữ."
  },
  {
    "id": 259,
    "test": 9,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "你叫什么名字？",
      "什么名字你叫？",
      "你什么叫名字？",
      "叫你什么名字？"
    ],
    "ans": 0,
    "exp": "Cấu trúc hỏi tên: 你叫什么名字？"
  },
  {
    "id": 260,
    "test": 9,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "朋友我和去书店买书。",
      "我和朋友书买去店。",
      "我去和朋友书店买书。",
      "我和朋友去书店买书。"
    ],
    "ans": 3,
    "exp": "Cụm chủ ngữ 我和朋友 + 去 + địa điểm + hành động."
  },
  {
    "id": 261,
    "test": 9,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你想买什么？",
    "opts": [
      "现在下午三点。",
      "我想买一本词典。",
      "我不是老师。",
      "我在十二楼。"
    ],
    "ans": 1,
    "exp": "Hỏi muốn mua gì -> nêu món muốn mua."
  },
  {
    "id": 262,
    "test": 9,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你身体好吗？",
    "opts": [
      "我叫玛丽。",
      "我是越南人。",
      "我去书店。",
      "我很好，谢谢！"
    ],
    "ans": 3,
    "exp": "Câu hỏi thăm sức khỏe -> trả lời tình trạng sức khỏe."
  },
  {
    "id": 263,
    "test": 9,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你是哪国人？",
    "opts": [
      "我学习汉语。",
      "我是越南人。",
      "他是老师。",
      "我去中国。"
    ],
    "ans": 1,
    "exp": "Hỏi quốc tịch -> 我是越南人."
  },
  {
    "id": 264,
    "test": 9,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你叫什么名字？",
    "opts": [
      "我很好。",
      "我叫安娜。",
      "我住十二楼。",
      "我今年二十岁。"
    ],
    "ans": 1,
    "exp": "Hỏi tên -> trả lời bằng 我叫…"
  },
  {
    "id": 265,
    "test": 9,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你住几楼？",
    "opts": [
      "我住二零六号。",
      "我去书店。",
      "我住十二楼。",
      "我学习汉语。"
    ],
    "ans": 2,
    "exp": "Hỏi tầng -> trả lời số tầng."
  },
  {
    "id": 266,
    "test": 9,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我住十二楼二零六号。朋友阿里也住十二楼，他住二零八号。我们常常在楼下见面，一起去食堂吃饭。",
    "opts": [
      "我们住在书店",
      "我和阿里住十二楼",
      "阿里住二零六号",
      "阿里住十三楼"
    ],
    "ans": 1,
    "exp": "两人都住十二楼."
  },
  {
    "id": 267,
    "test": 9,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n今天是星期三。上午我和姐姐去商店买衣服，下午去书店买一本汉语词典。晚上我们在家看课文、写汉字。",
    "opts": [
      "晚上去医院",
      "下午去书店买词典",
      "上午去书店买词典",
      "今天是星期五"
    ],
    "ans": 1,
    "exp": "下午去书店买汉语词典."
  },
  {
    "id": 268,
    "test": 9,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我爸爸是工人，妈妈是老师。哥哥是大学学生，妹妹是中学生。我们一家人都住在北京。",
    "opts": [
      "妈妈是大夫",
      "哥哥是大学学生",
      "爸爸是老师",
      "妹妹是留学生"
    ],
    "ans": 1,
    "exp": "哥哥是大学学生."
  },
  {
    "id": 269,
    "test": 9,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n王老师教我们汉语。今天他教我们读课文、写汉字，还让我们做练习。我们觉得汉语课很有意思。",
    "opts": [
      "学生只听音乐",
      "今天没有课",
      "王老师教我们英语",
      "老师教读课文和写汉字"
    ],
    "ans": 3,
    "exp": "原文提到读课文、写汉字."
  },
  {
    "id": 270,
    "test": 9,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我朋友的生日是五月十号。今年生日那天是星期六。上午我们去饭馆吃饭，下午去公园参观，晚上回宿舍。",
    "opts": [
      "生日是星期一",
      "晚上住饭馆",
      "上午去书店",
      "生日是五月十号"
    ],
    "ans": 3,
    "exp": "文中明确生日是五月十号."
  },
  {
    "id": 271,
    "test": 10,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 宿舍 là:",
    "opts": [
      "jīnnián",
      "sùshè",
      "yǐqián",
      "nánbiān"
    ],
    "ans": 1,
    "exp": "sùshè (ký túc xá). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 272,
    "test": 10,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 爸爸 là:",
    "opts": [
      "shàngwǔ",
      "shíhou",
      "hòubiān",
      "bàba"
    ],
    "ans": 3,
    "exp": "bàba (bố). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 273,
    "test": 10,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 姐姐 là:",
    "opts": [
      "xiànzài",
      "xībiān",
      "jiějie",
      "lǐbian"
    ],
    "ans": 2,
    "exp": "jiějie (chị gái). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 274,
    "test": 10,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 父亲 là:",
    "opts": [
      "fùqīn",
      "shēngrì",
      "qiánbiān",
      "zhōngjiān"
    ],
    "ans": 0,
    "exp": "fùqīn (bố). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 275,
    "test": 10,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 女儿 là:",
    "opts": [
      "dōngbiān",
      "xiàbian",
      "nǚ'ér",
      "lóuxià"
    ],
    "ans": 2,
    "exp": "nǚ'ér (con gái). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 276,
    "test": 10,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm àiren là:",
    "opts": [
      "上边",
      "生日",
      "爱人",
      "认识"
    ],
    "ans": 2,
    "exp": "爱人 (àiren: vợ hoặc chồng)."
  },
  {
    "id": 277,
    "test": 10,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm qùnián là:",
    "opts": [
      "旁边",
      "卖",
      "西边",
      "去年"
    ],
    "ans": 3,
    "exp": "去年 (qùnián: năm ngoái)."
  },
  {
    "id": 278,
    "test": 10,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm shàngwǔ là:",
    "opts": [
      "起床",
      "后边",
      "楼下",
      "上午"
    ],
    "ans": 3,
    "exp": "上午 (shàngwǔ: buổi sáng)."
  },
  {
    "id": 279,
    "test": 10,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm yǐqián là:",
    "opts": [
      "外边",
      "药",
      "买",
      "以前"
    ],
    "ans": 3,
    "exp": "以前 (yǐqián: trước đây)."
  },
  {
    "id": 280,
    "test": 10,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm xīngqī là:",
    "opts": [
      "楼上",
      "内科",
      "锻炼",
      "星期"
    ],
    "ans": 3,
    "exp": "星期 (xīngqī: tuần, thứ)."
  },
  {
    "id": 281,
    "test": 10,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "你们.........哪儿？",
    "opts": [
      "住",
      "叫",
      "读",
      "写"
    ],
    "ans": 0,
    "exp": "住哪儿: sống/ở đâu.",
    "bank": [
      "住",
      "叫",
      "读",
      "写"
    ]
  },
  {
    "id": 282,
    "test": 10,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "今天下午我.........课。",
    "opts": [
      "不是",
      "不在",
      "没叫",
      "没有"
    ],
    "ans": 3,
    "exp": "没有课: không có tiết học.",
    "bank": [
      "不是",
      "不在",
      "没叫",
      "没有"
    ]
  },
  {
    "id": 283,
    "test": 10,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我朋友.........图书馆看书。",
    "opts": [
      "有",
      "叫",
      "在",
      "是"
    ],
    "ans": 2,
    "exp": "在图书馆看书.",
    "bank": [
      "有",
      "叫",
      "在",
      "是"
    ]
  },
  {
    "id": 284,
    "test": 10,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "他哥哥.........银行工作。",
    "opts": [
      "有",
      "在",
      "去",
      "是"
    ],
    "ans": 1,
    "exp": "在银行工作.",
    "bank": [
      "有",
      "在",
      "去",
      "是"
    ]
  },
  {
    "id": 285,
    "test": 10,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "你今年.........岁？",
    "opts": [
      "几",
      "哪",
      "谁",
      "什么"
    ],
    "ans": 0,
    "exp": "几岁: bao nhiêu tuổi.",
    "bank": [
      "几",
      "哪",
      "谁",
      "什么"
    ]
  },
  {
    "id": 286,
    "test": 10,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我朋友住也十二楼。",
      "我朋友也住十二楼。",
      "也我朋友住十二楼。",
      "我也朋友住十二楼。"
    ],
    "ans": 1,
    "exp": "也 thường đứng trước động từ."
  },
  {
    "id": 287,
    "test": 10,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "今天上午我们有汉语课。",
      "今天我们上午汉语有课。",
      "我们有今天上午汉语课。",
      "上午今天有我们汉语课。"
    ],
    "ans": 0,
    "exp": "Trạng ngữ thời gian thường đứng trước vị ngữ."
  },
  {
    "id": 288,
    "test": 10,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "你叫什么名字？",
      "叫你什么名字？",
      "什么名字你叫？",
      "你什么叫名字？"
    ],
    "ans": 0,
    "exp": "Cấu trúc hỏi tên: 你叫什么名字？"
  },
  {
    "id": 289,
    "test": 10,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我去和朋友书店买书。",
      "我和朋友去书店买书。",
      "我和朋友书买去店。",
      "朋友我和去书店买书。"
    ],
    "ans": 1,
    "exp": "Cụm chủ ngữ 我和朋友 + 去 + địa điểm + hành động."
  },
  {
    "id": 290,
    "test": 10,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "银行他哥哥工作在。",
      "他哥哥在银行工作。",
      "他在哥哥银行工作。",
      "他哥哥工作银行在。"
    ],
    "ans": 1,
    "exp": "在 + địa điểm + động từ."
  },
  {
    "id": 291,
    "test": 10,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你叫什么名字？",
    "opts": [
      "我叫安娜。",
      "我住十二楼。",
      "我今年二十岁。",
      "我很好。"
    ],
    "ans": 0,
    "exp": "Hỏi tên -> trả lời bằng 我叫…"
  },
  {
    "id": 292,
    "test": 10,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你住几楼？",
    "opts": [
      "我住二零六号。",
      "我住十二楼。",
      "我去书店。",
      "我学习汉语。"
    ],
    "ans": 1,
    "exp": "Hỏi tầng -> trả lời số tầng."
  },
  {
    "id": 293,
    "test": 10,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你们做什么呢？",
    "opts": [
      "我们在图书馆。",
      "我们写汉字、念生词呢。",
      "我们都是留学生。",
      "我们班有十四个学生。"
    ],
    "ans": 1,
    "exp": "Hỏi đang làm gì -> nêu hành động đang diễn ra."
  },
  {
    "id": 294,
    "test": 10,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "今天下午你去哪儿？",
    "opts": [
      "我是大夫。",
      "我身体很好。",
      "我和朋友去书店。",
      "我叫高朋。"
    ],
    "ans": 2,
    "exp": "Hỏi đi đâu -> trả lời địa điểm."
  },
  {
    "id": 295,
    "test": 10,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "现在几点？",
    "opts": [
      "现在上午九点。",
      "我今年二十岁。",
      "今天星期三。",
      "我住十二楼。"
    ],
    "ans": 0,
    "exp": "Hỏi giờ -> trả lời thời gian."
  },
  {
    "id": 296,
    "test": 10,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n今天是星期三。上午我和姐姐去商店买衣服，下午去书店买一本汉语词典。晚上我们在家看课文、写汉字。",
    "opts": [
      "下午去书店买词典",
      "上午去书店买词典",
      "晚上去医院",
      "今天是星期五"
    ],
    "ans": 0,
    "exp": "下午去书店买汉语词典."
  },
  {
    "id": 297,
    "test": 10,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我爸爸是工人，妈妈是老师。哥哥是大学学生，妹妹是中学生。我们一家人都住在北京。",
    "opts": [
      "哥哥是大学学生",
      "爸爸是老师",
      "妹妹是留学生",
      "妈妈是大夫"
    ],
    "ans": 0,
    "exp": "哥哥是大学学生."
  },
  {
    "id": 298,
    "test": 10,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n王老师教我们汉语。今天他教我们读课文、写汉字，还让我们做练习。我们觉得汉语课很有意思。",
    "opts": [
      "王老师教我们英语",
      "今天没有课",
      "老师教读课文和写汉字",
      "学生只听音乐"
    ],
    "ans": 2,
    "exp": "原文提到读课文、写汉字."
  },
  {
    "id": 299,
    "test": 10,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我朋友的生日是五月十号。今年生日那天是星期六。上午我们去饭馆吃饭，下午去公园参观，晚上回宿舍。",
    "opts": [
      "生日是五月十号",
      "晚上住饭馆",
      "上午去书店",
      "生日是星期一"
    ],
    "ans": 0,
    "exp": "文中明确生日是五月十号."
  },
  {
    "id": 300,
    "test": 10,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n医院旁边有一个药店。朋友身体不舒服，想去医院看病。医生看了以后，告诉他要休息，也要按时吃药。",
    "opts": [
      "药店在医院旁边",
      "朋友是医生",
      "朋友去书店看书",
      "医生让他锻炼到晚上"
    ],
    "ans": 0,
    "exp": "第一句明确药店在医院旁边."
  },
  {
    "id": 301,
    "test": 11,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 哥哥 là:",
    "opts": [
      "wǎnshang",
      "xiàbian",
      "dōngbiān",
      "gēge"
    ],
    "ans": 3,
    "exp": "gēge (anh trai). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 302,
    "test": 11,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 妹妹 là:",
    "opts": [
      "mèimei",
      "pángbiān",
      "yǐhòu",
      "běibiān"
    ],
    "ans": 0,
    "exp": "mèimei (em gái). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 303,
    "test": 11,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 儿子 là:",
    "opts": [
      "lóushàng",
      "xīngqī",
      "érzi",
      "shàngbian"
    ],
    "ans": 2,
    "exp": "érzi (con trai). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 304,
    "test": 11,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 昨天 là:",
    "opts": [
      "zuótiān",
      "nánbiān",
      "wàibian",
      "jièshào"
    ],
    "ans": 0,
    "exp": "zuótiān (hôm qua). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 305,
    "test": 11,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 去年 là:",
    "opts": [
      "qùnián",
      "mài",
      "hòubiān",
      "fùjìn"
    ],
    "ans": 0,
    "exp": "qùnián (năm ngoái). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 306,
    "test": 11,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm jīnnián là:",
    "opts": [
      "借",
      "南边",
      "今年",
      "中间"
    ],
    "ans": 2,
    "exp": "今年 (jīnnián: năm nay)."
  },
  {
    "id": 307,
    "test": 11,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm xiàwǔ là:",
    "opts": [
      "认识",
      "下午",
      "睡觉",
      "上边"
    ],
    "ans": 1,
    "exp": "下午 (xiàwǔ: buổi chiều)."
  },
  {
    "id": 308,
    "test": 11,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm yǐhòu là:",
    "opts": [
      "旁边",
      "卖",
      "药方",
      "以后"
    ],
    "ans": 3,
    "exp": "以后 (yǐhòu: sau này)."
  },
  {
    "id": 309,
    "test": 11,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm dōngbiān là:",
    "opts": [
      "东边",
      "楼下",
      "外科",
      "起床"
    ],
    "ans": 0,
    "exp": "东边 (dōngbiān: phía đông)."
  },
  {
    "id": 310,
    "test": 11,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm qiánbiān là:",
    "opts": [
      "药",
      "买",
      "读",
      "前边"
    ],
    "ans": 3,
    "exp": "前边 (qiánbiān: phía trước)."
  },
  {
    "id": 311,
    "test": 11,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我朋友.........图书馆看书。",
    "opts": [
      "在",
      "是",
      "有",
      "叫"
    ],
    "ans": 0,
    "exp": "在图书馆看书.",
    "bank": [
      "在",
      "是",
      "有",
      "叫"
    ]
  },
  {
    "id": 312,
    "test": 11,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "他哥哥.........银行工作。",
    "opts": [
      "去",
      "是",
      "有",
      "在"
    ],
    "ans": 3,
    "exp": "在银行工作.",
    "bank": [
      "去",
      "是",
      "有",
      "在"
    ]
  },
  {
    "id": 313,
    "test": 11,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "你今年.........岁？",
    "opts": [
      "谁",
      "什么",
      "几",
      "哪"
    ],
    "ans": 2,
    "exp": "几岁: bao nhiêu tuổi.",
    "bank": [
      "谁",
      "什么",
      "几",
      "哪"
    ]
  },
  {
    "id": 314,
    "test": 11,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "现在.........点？",
    "opts": [
      "什么",
      "几",
      "哪",
      "谁"
    ],
    "ans": 1,
    "exp": "几点: mấy giờ.",
    "bank": [
      "什么",
      "几",
      "哪",
      "谁"
    ]
  },
  {
    "id": 315,
    "test": 11,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我.........十二楼二零六号。",
    "opts": [
      "住",
      "去",
      "来",
      "回"
    ],
    "ans": 0,
    "exp": "住 + tầng/số phòng.",
    "bank": [
      "住",
      "去",
      "来",
      "回"
    ]
  },
  {
    "id": 316,
    "test": 11,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "今天我们上午汉语有课。",
      "今天上午我们有汉语课。",
      "上午今天有我们汉语课。",
      "我们有今天上午汉语课。"
    ],
    "ans": 1,
    "exp": "Trạng ngữ thời gian thường đứng trước vị ngữ."
  },
  {
    "id": 317,
    "test": 11,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "叫你什么名字？",
      "什么名字你叫？",
      "你叫什么名字？",
      "你什么叫名字？"
    ],
    "ans": 2,
    "exp": "Cấu trúc hỏi tên: 你叫什么名字？"
  },
  {
    "id": 318,
    "test": 11,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我去和朋友书店买书。",
      "朋友我和去书店买书。",
      "我和朋友书买去店。",
      "我和朋友去书店买书。"
    ],
    "ans": 3,
    "exp": "Cụm chủ ngữ 我和朋友 + 去 + địa điểm + hành động."
  },
  {
    "id": 319,
    "test": 11,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "银行他哥哥工作在。",
      "他哥哥在银行工作。",
      "他哥哥工作银行在。",
      "他在哥哥银行工作。"
    ],
    "ans": 1,
    "exp": "在 + địa điểm + động từ."
  },
  {
    "id": 320,
    "test": 11,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我吃每天早上早饭。",
      "早上每天吃我早饭。",
      "每天我早饭吃早上。",
      "我每天早上吃早饭。"
    ],
    "ans": 3,
    "exp": "Trạng ngữ thời gian đặt trước động từ."
  },
  {
    "id": 321,
    "test": 11,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "今天下午你去哪儿？",
    "opts": [
      "我叫高朋。",
      "我是大夫。",
      "我身体很好。",
      "我和朋友去书店。"
    ],
    "ans": 3,
    "exp": "Hỏi đi đâu -> trả lời địa điểm."
  },
  {
    "id": 322,
    "test": 11,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "现在几点？",
    "opts": [
      "我今年二十岁。",
      "今天星期三。",
      "现在上午九点。",
      "我住十二楼。"
    ],
    "ans": 2,
    "exp": "Hỏi giờ -> trả lời thời gian."
  },
  {
    "id": 323,
    "test": 11,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你今年多大？",
    "opts": [
      "我是越南人。",
      "我在医院工作。",
      "我今年二十岁。",
      "我叫小明。"
    ],
    "ans": 2,
    "exp": "Hỏi tuổi -> trả lời số tuổi."
  },
  {
    "id": 324,
    "test": 11,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你认识他吗？",
    "opts": [
      "我去图书馆。",
      "认识，他是我朋友。",
      "我住十二楼。",
      "今天上午有课。"
    ],
    "ans": 1,
    "exp": "Hỏi có quen biết không -> xác nhận và bổ sung."
  },
  {
    "id": 325,
    "test": 11,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你想买什么？",
    "opts": [
      "我不是老师。",
      "我想买一本词典。",
      "我在十二楼。",
      "现在下午三点。"
    ],
    "ans": 1,
    "exp": "Hỏi muốn mua gì -> nêu món muốn mua."
  },
  {
    "id": 326,
    "test": 11,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我爸爸是工人，妈妈是老师。哥哥是大学学生，妹妹是中学生。我们一家人都住在北京。",
    "opts": [
      "妹妹是留学生",
      "哥哥是大学学生",
      "妈妈是大夫",
      "爸爸是老师"
    ],
    "ans": 1,
    "exp": "哥哥是大学学生."
  },
  {
    "id": 327,
    "test": 11,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n王老师教我们汉语。今天他教我们读课文、写汉字，还让我们做练习。我们觉得汉语课很有意思。",
    "opts": [
      "今天没有课",
      "王老师教我们英语",
      "老师教读课文和写汉字",
      "学生只听音乐"
    ],
    "ans": 2,
    "exp": "原文提到读课文、写汉字."
  },
  {
    "id": 328,
    "test": 11,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我朋友的生日是五月十号。今年生日那天是星期六。上午我们去饭馆吃饭，下午去公园参观，晚上回宿舍。",
    "opts": [
      "上午去书店",
      "晚上住饭馆",
      "生日是五月十号",
      "生日是星期一"
    ],
    "ans": 2,
    "exp": "文中明确生日是五月十号."
  },
  {
    "id": 329,
    "test": 11,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n医院旁边有一个药店。朋友身体不舒服，想去医院看病。医生看了以后，告诉他要休息，也要按时吃药。",
    "opts": [
      "朋友是医生",
      "医生让他锻炼到晚上",
      "药店在医院旁边",
      "朋友去书店看书"
    ],
    "ans": 2,
    "exp": "第一句明确药店在医院旁边."
  },
  {
    "id": 330,
    "test": 11,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我家在学校东边，离学校不远。每天早上我走路去学校，下午下课以后回家。有时候我和同学在操场锻炼。",
    "opts": [
      "我家在学校西边",
      "我家离学校很远",
      "我晚上在医院工作",
      "我每天早上走路去学校"
    ],
    "ans": 3,
    "exp": "原文说每天早上走路去学校."
  },
  {
    "id": 331,
    "test": 12,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 母亲 là:",
    "opts": [
      "mǔqīn",
      "shíhou",
      "fùjìn",
      "hòubiān"
    ],
    "ans": 0,
    "exp": "mǔqīn (mẹ). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 332,
    "test": 12,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 爱人 là:",
    "opts": [
      "lǐbian",
      "rènshi",
      "àiren",
      "xībiān"
    ],
    "ans": 2,
    "exp": "àiren (vợ hoặc chồng). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 333,
    "test": 12,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 明天 là:",
    "opts": [
      "míngtiān",
      "mǎi",
      "qiánbiān",
      "zhōngjiān"
    ],
    "ans": 0,
    "exp": "míngtiān (ngày mai). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 334,
    "test": 12,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 明年 là:",
    "opts": [
      "lóuxià",
      "míngnián",
      "cānguān",
      "xiàbian"
    ],
    "ans": 1,
    "exp": "míngnián (năm tới). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 335,
    "test": 12,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 下午 là:",
    "opts": [
      "xiàwǔ",
      "pángbiān",
      "gàosu",
      "shuìjiào"
    ],
    "ans": 0,
    "exp": "xiàwǔ (buổi chiều). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 336,
    "test": 12,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm wǎnshang là:",
    "opts": [
      "介绍",
      "下边",
      "吃早饭",
      "晚上"
    ],
    "ans": 3,
    "exp": "晚上 (wǎnshang: buổi tối)."
  },
  {
    "id": 337,
    "test": 12,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm shēngrì là:",
    "opts": [
      "中间",
      "透视",
      "借",
      "生日"
    ],
    "ans": 3,
    "exp": "生日 (shēngrì: sinh nhật)."
  },
  {
    "id": 338,
    "test": 12,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm xībiān là:",
    "opts": [
      "眼科",
      "睡觉",
      "认识",
      "西边"
    ],
    "ans": 3,
    "exp": "西边 (xībiān: phía tây)."
  },
  {
    "id": 339,
    "test": 12,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm hòubiān là:",
    "opts": [
      "写",
      "卖",
      "药方",
      "后边"
    ],
    "ans": 3,
    "exp": "后边 (hòubiān: phía sau)."
  },
  {
    "id": 340,
    "test": 12,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm wàibian là:",
    "opts": [
      "起床",
      "外边",
      "外科",
      "做练习"
    ],
    "ans": 1,
    "exp": "外边 (wàibian: bên ngoài)."
  },
  {
    "id": 341,
    "test": 12,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "你今年.........岁？",
    "opts": [
      "几",
      "哪",
      "谁",
      "什么"
    ],
    "ans": 0,
    "exp": "几岁: bao nhiêu tuổi.",
    "bank": [
      "几",
      "哪",
      "谁",
      "什么"
    ]
  },
  {
    "id": 342,
    "test": 12,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "现在.........点？",
    "opts": [
      "哪",
      "谁",
      "什么",
      "几"
    ],
    "ans": 3,
    "exp": "几点: mấy giờ.",
    "bank": [
      "哪",
      "谁",
      "什么",
      "几"
    ]
  },
  {
    "id": 343,
    "test": 12,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我.........十二楼二零六号。",
    "opts": [
      "来",
      "回",
      "住",
      "去"
    ],
    "ans": 2,
    "exp": "住 + tầng/số phòng.",
    "bank": [
      "来",
      "回",
      "住",
      "去"
    ]
  },
  {
    "id": 344,
    "test": 12,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我们班.........十四个学生。",
    "opts": [
      "叫",
      "有",
      "是",
      "在"
    ],
    "ans": 1,
    "exp": "有 + số lượng + danh từ.",
    "bank": [
      "叫",
      "有",
      "是",
      "在"
    ]
  },
  {
    "id": 345,
    "test": 12,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "你.........哪国人？",
    "opts": [
      "是",
      "有",
      "在",
      "叫"
    ],
    "ans": 0,
    "exp": "是 + quốc tịch.",
    "bank": [
      "是",
      "有",
      "在",
      "叫"
    ]
  },
  {
    "id": 346,
    "test": 12,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "叫你什么名字？",
      "你叫什么名字？",
      "什么名字你叫？",
      "你什么叫名字？"
    ],
    "ans": 1,
    "exp": "Cấu trúc hỏi tên: 你叫什么名字？"
  },
  {
    "id": 347,
    "test": 12,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我去和朋友书店买书。",
      "朋友我和去书店买书。",
      "我和朋友书买去店。",
      "我和朋友去书店买书。"
    ],
    "ans": 3,
    "exp": "Cụm chủ ngữ 我和朋友 + 去 + địa điểm + hành động."
  },
  {
    "id": 348,
    "test": 12,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "银行他哥哥工作在。",
      "他哥哥在银行工作。",
      "他哥哥工作银行在。",
      "他在哥哥银行工作。"
    ],
    "ans": 1,
    "exp": "在 + địa điểm + động từ."
  },
  {
    "id": 349,
    "test": 12,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "早上每天吃我早饭。",
      "我每天早上吃早饭。",
      "每天我早饭吃早上。",
      "我吃每天早上早饭。"
    ],
    "ans": 1,
    "exp": "Trạng ngữ thời gian đặt trước động từ."
  },
  {
    "id": 350,
    "test": 12,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "在北京我汉语学习。",
      "我学习在北京汉语。",
      "我在北京学习汉语。",
      "北京在我学习汉语。"
    ],
    "ans": 2,
    "exp": "Trạng ngữ nơi chốn 在北京 đứng trước động từ 学习."
  },
  {
    "id": 351,
    "test": 12,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你认识他吗？",
    "opts": [
      "今天上午有课。",
      "我去图书馆。",
      "认识，他是我朋友。",
      "我住十二楼。"
    ],
    "ans": 2,
    "exp": "Hỏi có quen biết không -> xác nhận và bổ sung."
  },
  {
    "id": 352,
    "test": 12,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你想买什么？",
    "opts": [
      "现在下午三点。",
      "我想买一本词典。",
      "我在十二楼。",
      "我不是老师。"
    ],
    "ans": 1,
    "exp": "Hỏi muốn mua gì -> nêu món muốn mua."
  },
  {
    "id": 353,
    "test": 12,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你身体好吗？",
    "opts": [
      "我叫玛丽。",
      "我是越南人。",
      "我去书店。",
      "我很好，谢谢！"
    ],
    "ans": 3,
    "exp": "Câu hỏi thăm sức khỏe -> trả lời tình trạng sức khỏe."
  },
  {
    "id": 354,
    "test": 12,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你是哪国人？",
    "opts": [
      "我是越南人。",
      "我去中国。",
      "我学习汉语。",
      "他是老师。"
    ],
    "ans": 0,
    "exp": "Hỏi quốc tịch -> 我是越南人."
  },
  {
    "id": 355,
    "test": 12,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你叫什么名字？",
    "opts": [
      "我住十二楼。",
      "我很好。",
      "我今年二十岁。",
      "我叫安娜。"
    ],
    "ans": 3,
    "exp": "Hỏi tên -> trả lời bằng 我叫…"
  },
  {
    "id": 356,
    "test": 12,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n王老师教我们汉语。今天他教我们读课文、写汉字，还让我们做练习。我们觉得汉语课很有意思。",
    "opts": [
      "学生只听音乐",
      "老师教读课文和写汉字",
      "今天没有课",
      "王老师教我们英语"
    ],
    "ans": 1,
    "exp": "原文提到读课文、写汉字."
  },
  {
    "id": 357,
    "test": 12,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我朋友的生日是五月十号。今年生日那天是星期六。上午我们去饭馆吃饭，下午去公园参观，晚上回宿舍。",
    "opts": [
      "生日是星期一",
      "生日是五月十号",
      "晚上住饭馆",
      "上午去书店"
    ],
    "ans": 1,
    "exp": "文中明确生日是五月十号."
  },
  {
    "id": 358,
    "test": 12,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n医院旁边有一个药店。朋友身体不舒服，想去医院看病。医生看了以后，告诉他要休息，也要按时吃药。",
    "opts": [
      "朋友是医生",
      "医生让他锻炼到晚上",
      "药店在医院旁边",
      "朋友去书店看书"
    ],
    "ans": 2,
    "exp": "第一句明确药店在医院旁边."
  },
  {
    "id": 359,
    "test": 12,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我家在学校东边，离学校不远。每天早上我走路去学校，下午下课以后回家。有时候我和同学在操场锻炼。",
    "opts": [
      "我每天早上走路去学校",
      "我晚上在医院工作",
      "我家在学校西边",
      "我家离学校很远"
    ],
    "ans": 0,
    "exp": "原文说每天早上走路去学校."
  },
  {
    "id": 360,
    "test": 12,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n大家好！我叫安娜，是英国留学生。我现在在北京学习汉语。每天上午我有汉语课，下午常常和朋友去图书馆看书。",
    "opts": [
      "安娜是英国留学生",
      "安娜是老师",
      "安娜在英国学习汉语",
      "安娜下午没有朋友"
    ],
    "ans": 0,
    "exp": "Đoạn văn nêu rõ 安娜是英国留学生."
  },
  {
    "id": 361,
    "test": 13,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 今天 là:",
    "opts": [
      "jīntiān",
      "gàosu",
      "běibiān",
      "pángbiān"
    ],
    "ans": 0,
    "exp": "jīntiān (hôm nay). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 362,
    "test": 13,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 今年 là:",
    "opts": [
      "jīnnián",
      "lóushàng",
      "shàngbian",
      "jiè"
    ],
    "ans": 0,
    "exp": "jīnnián (năm nay). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 363,
    "test": 13,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 上午 là:",
    "opts": [
      "jièshào",
      "wàibian",
      "shàngwǔ",
      "qǐchuáng"
    ],
    "ans": 2,
    "exp": "shàngwǔ (buổi sáng). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 364,
    "test": 13,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 现在 là:",
    "opts": [
      "xiànzài",
      "kàn bìng",
      "fùjìn",
      "mài"
    ],
    "ans": 0,
    "exp": "xiànzài (hiện tại). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 365,
    "test": 13,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 生日 là:",
    "opts": [
      "duànliàn",
      "shēngrì",
      "rènshi",
      "tòushì"
    ],
    "ans": 1,
    "exp": "shēngrì (sinh nhật). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 366,
    "test": 13,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm shíhou là:",
    "opts": [
      "参观",
      "附近",
      "时候",
      "化验"
    ],
    "ans": 2,
    "exp": "时候 (shíhou: lúc)."
  },
  {
    "id": 367,
    "test": 13,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm nánbiān là:",
    "opts": [
      "牙科",
      "介绍",
      "吃早饭",
      "南边"
    ],
    "ans": 3,
    "exp": "南边 (nánbiān: phía nam)."
  },
  {
    "id": 368,
    "test": 13,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm shàngbian là:",
    "opts": [
      "看",
      "借",
      "透视",
      "上边"
    ],
    "ans": 3,
    "exp": "上边 (shàngbian: bên trên)."
  },
  {
    "id": 369,
    "test": 13,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm pángbiān là:",
    "opts": [
      "旁边",
      "本子",
      "睡觉",
      "眼科"
    ],
    "ans": 0,
    "exp": "旁边 (pángbiān: bên cạnh)."
  },
  {
    "id": 370,
    "test": 13,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm lóuxià là:",
    "opts": [
      "写",
      "个",
      "药方",
      "楼下"
    ],
    "ans": 3,
    "exp": "楼下 (lóuxià: tầng dưới)."
  },
  {
    "id": 371,
    "test": 13,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我.........十二楼二零六号。",
    "opts": [
      "住",
      "去",
      "来",
      "回"
    ],
    "ans": 0,
    "exp": "住 + tầng/số phòng.",
    "bank": [
      "住",
      "去",
      "来",
      "回"
    ]
  },
  {
    "id": 372,
    "test": 13,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我们班.........十四个学生。",
    "opts": [
      "是",
      "在",
      "叫",
      "有"
    ],
    "ans": 3,
    "exp": "有 + số lượng + danh từ.",
    "bank": [
      "是",
      "在",
      "叫",
      "有"
    ]
  },
  {
    "id": 373,
    "test": 13,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "你.........哪国人？",
    "opts": [
      "在",
      "叫",
      "是",
      "有"
    ],
    "ans": 2,
    "exp": "是 + quốc tịch.",
    "bank": [
      "在",
      "叫",
      "是",
      "有"
    ]
  },
  {
    "id": 374,
    "test": 13,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我和朋友.........书店。",
    "opts": [
      "写",
      "去",
      "住",
      "叫"
    ],
    "ans": 1,
    "exp": "去 + địa điểm.",
    "bank": [
      "写",
      "去",
      "住",
      "叫"
    ]
  },
  {
    "id": 375,
    "test": 13,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "他.........老师，不是大夫。",
    "opts": [
      "是",
      "有",
      "在",
      "去"
    ],
    "ans": 0,
    "exp": "是 dùng trong câu khẳng định.",
    "bank": [
      "是",
      "有",
      "在",
      "去"
    ]
  },
  {
    "id": 376,
    "test": 13,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我和朋友书买去店。",
      "朋友我和去书店买书。",
      "我去和朋友书店买书。",
      "我和朋友去书店买书。"
    ],
    "ans": 3,
    "exp": "Cụm chủ ngữ 我和朋友 + 去 + địa điểm + hành động."
  },
  {
    "id": 377,
    "test": 13,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "他哥哥在银行工作。",
      "银行他哥哥工作在。",
      "他哥哥工作银行在。",
      "他在哥哥银行工作。"
    ],
    "ans": 0,
    "exp": "在 + địa điểm + động từ."
  },
  {
    "id": 378,
    "test": 13,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我每天早上吃早饭。",
      "每天我早饭吃早上。",
      "我吃每天早上早饭。",
      "早上每天吃我早饭。"
    ],
    "ans": 0,
    "exp": "Trạng ngữ thời gian đặt trước động từ."
  },
  {
    "id": 379,
    "test": 13,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我在北京学习汉语。",
      "在北京我汉语学习。",
      "北京在我学习汉语。",
      "我学习在北京汉语。"
    ],
    "ans": 0,
    "exp": "Trạng ngữ nơi chốn 在北京 đứng trước động từ 学习."
  },
  {
    "id": 380,
    "test": 13,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "不是他老师，他是大夫。",
      "他不老师是，他是大夫。",
      "他不是老师，他是大夫。",
      "他是老师不，他是大夫。"
    ],
    "ans": 2,
    "exp": "Phủ định với 是: 不是."
  },
  {
    "id": 381,
    "test": 13,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你是哪国人？",
    "opts": [
      "我去中国。",
      "我学习汉语。",
      "我是越南人。",
      "他是老师。"
    ],
    "ans": 2,
    "exp": "Hỏi quốc tịch -> 我是越南人."
  },
  {
    "id": 382,
    "test": 13,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你叫什么名字？",
    "opts": [
      "我叫安娜。",
      "我今年二十岁。",
      "我很好。",
      "我住十二楼。"
    ],
    "ans": 0,
    "exp": "Hỏi tên -> trả lời bằng 我叫…"
  },
  {
    "id": 383,
    "test": 13,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你住几楼？",
    "opts": [
      "我去书店。",
      "我住十二楼。",
      "我住二零六号。",
      "我学习汉语。"
    ],
    "ans": 1,
    "exp": "Hỏi tầng -> trả lời số tầng."
  },
  {
    "id": 384,
    "test": 13,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你们做什么呢？",
    "opts": [
      "我们写汉字、念生词呢。",
      "我们班有十四个学生。",
      "我们在图书馆。",
      "我们都是留学生。"
    ],
    "ans": 0,
    "exp": "Hỏi đang làm gì -> nêu hành động đang diễn ra."
  },
  {
    "id": 385,
    "test": 13,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "今天下午你去哪儿？",
    "opts": [
      "我是大夫。",
      "我身体很好。",
      "我叫高朋。",
      "我和朋友去书店。"
    ],
    "ans": 3,
    "exp": "Hỏi đi đâu -> trả lời địa điểm."
  },
  {
    "id": 386,
    "test": 13,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我朋友的生日是五月十号。今年生日那天是星期六。上午我们去饭馆吃饭，下午去公园参观，晚上回宿舍。",
    "opts": [
      "晚上住饭馆",
      "生日是星期一",
      "生日是五月十号",
      "上午去书店"
    ],
    "ans": 2,
    "exp": "文中明确生日是五月十号."
  },
  {
    "id": 387,
    "test": 13,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n医院旁边有一个药店。朋友身体不舒服，想去医院看病。医生看了以后，告诉他要休息，也要按时吃药。",
    "opts": [
      "朋友是医生",
      "朋友去书店看书",
      "药店在医院旁边",
      "医生让他锻炼到晚上"
    ],
    "ans": 2,
    "exp": "第一句明确药店在医院旁边."
  },
  {
    "id": 388,
    "test": 13,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我家在学校东边，离学校不远。每天早上我走路去学校，下午下课以后回家。有时候我和同学在操场锻炼。",
    "opts": [
      "我家离学校很远",
      "我晚上在医院工作",
      "我每天早上走路去学校",
      "我家在学校西边"
    ],
    "ans": 2,
    "exp": "原文说每天早上走路去学校."
  },
  {
    "id": 389,
    "test": 13,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n大家好！我叫安娜，是英国留学生。我现在在北京学习汉语。每天上午我有汉语课，下午常常和朋友去图书馆看书。",
    "opts": [
      "安娜是老师",
      "安娜在英国学习汉语",
      "安娜是英国留学生",
      "安娜下午没有朋友"
    ],
    "ans": 2,
    "exp": "Đoạn văn nêu rõ 安娜是英国留学生."
  },
  {
    "id": 390,
    "test": 13,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我叫小明，是北京中医药大学的学生。我学习中医，老师是王大夫。今天上午我们有课，下午去图书馆看书。",
    "opts": [
      "小明下午有汉语课",
      "小明学习中医",
      "王大夫是学生",
      "小明是大夫"
    ],
    "ans": 1,
    "exp": "小明是学生，学习中医."
  },
  {
    "id": 391,
    "test": 14,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 早上 là:",
    "opts": [
      "zǎoshang",
      "duànliàn",
      "rènshi",
      "lǐbian"
    ],
    "ans": 0,
    "exp": "zǎoshang (sáng sớm). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 392,
    "test": 14,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 晚上 là:",
    "opts": [
      "zhōngjiān",
      "mǎi",
      "wǎnshang",
      "chī zǎofàn"
    ],
    "ans": 2,
    "exp": "wǎnshang (buổi tối). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 393,
    "test": 14,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 以后 là:",
    "opts": [
      "lóuxià",
      "yàofāng",
      "cānguān",
      "yǐhòu"
    ],
    "ans": 3,
    "exp": "yǐhòu (sau này). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 394,
    "test": 14,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 星期 là:",
    "opts": [
      "nèikē",
      "xīngqī",
      "gàosu",
      "shuìjiào"
    ],
    "ans": 1,
    "exp": "xīngqī (tuần, thứ). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 395,
    "test": 14,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 南边 là:",
    "opts": [
      "jiè",
      "yào",
      "yákē",
      "nánbiān"
    ],
    "ans": 3,
    "exp": "nánbiān (phía nam). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 396,
    "test": 14,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm běibiān là:",
    "opts": [
      "北边",
      "念",
      "告诉",
      "看病"
    ],
    "ans": 0,
    "exp": "北边 (běibiān: phía bắc)."
  },
  {
    "id": 397,
    "test": 14,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm xiàbian là:",
    "opts": [
      "化验",
      "参观",
      "下边",
      "说话"
    ],
    "ans": 2,
    "exp": "下边 (xiàbian: bên dưới)."
  },
  {
    "id": 398,
    "test": 14,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm zhōngjiān là:",
    "opts": [
      "铅笔",
      "中间",
      "吃早饭",
      "牙科"
    ],
    "ans": 1,
    "exp": "中间 (zhōngjiān: ở giữa)."
  },
  {
    "id": 399,
    "test": 14,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm rènshi là:",
    "opts": [
      "透视",
      "本",
      "认识",
      "看"
    ],
    "ans": 2,
    "exp": "认识 (rènshi: quen biết)."
  },
  {
    "id": 400,
    "test": 14,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm mài là:",
    "opts": [
      "眼科",
      "谢谢",
      "卖",
      "本子"
    ],
    "ans": 2,
    "exp": "卖 (mài: bán)."
  },
  {
    "id": 401,
    "test": 14,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "你.........哪国人？",
    "opts": [
      "是",
      "有",
      "在",
      "叫"
    ],
    "ans": 0,
    "exp": "是 + quốc tịch.",
    "bank": [
      "是",
      "有",
      "在",
      "叫"
    ]
  },
  {
    "id": 402,
    "test": 14,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我和朋友.........书店。",
    "opts": [
      "住",
      "叫",
      "写",
      "去"
    ],
    "ans": 3,
    "exp": "去 + địa điểm.",
    "bank": [
      "住",
      "叫",
      "写",
      "去"
    ]
  },
  {
    "id": 403,
    "test": 14,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "他.........老师，不是大夫。",
    "opts": [
      "在",
      "去",
      "是",
      "有"
    ],
    "ans": 2,
    "exp": "是 dùng trong câu khẳng định.",
    "bank": [
      "在",
      "去",
      "是",
      "有"
    ]
  },
  {
    "id": 404,
    "test": 14,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我.........认识他。",
    "opts": [
      "呢",
      "不",
      "没",
      "吗"
    ],
    "ans": 1,
    "exp": "不 phủ định động từ/tính từ trong ngữ cảnh chung.",
    "bank": [
      "呢",
      "不",
      "没",
      "吗"
    ]
  },
  {
    "id": 405,
    "test": 14,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我身体很好，你.........？",
    "opts": [
      "呢",
      "吗",
      "的",
      "了"
    ],
    "ans": 0,
    "exp": "Câu hỏi tỉnh lược “Còn bạn thì sao?” dùng 呢.",
    "bank": [
      "呢",
      "吗",
      "的",
      "了"
    ]
  },
  {
    "id": 406,
    "test": 14,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "银行他哥哥工作在。",
      "他哥哥在银行工作。",
      "他哥哥工作银行在。",
      "他在哥哥银行工作。"
    ],
    "ans": 1,
    "exp": "在 + địa điểm + động từ."
  },
  {
    "id": 407,
    "test": 14,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我吃每天早上早饭。",
      "我每天早上吃早饭。",
      "每天我早饭吃早上。",
      "早上每天吃我早饭。"
    ],
    "ans": 1,
    "exp": "Trạng ngữ thời gian đặt trước động từ."
  },
  {
    "id": 408,
    "test": 14,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "我在北京学习汉语。",
      "我学习在北京汉语。",
      "北京在我学习汉语。",
      "在北京我汉语学习。"
    ],
    "ans": 0,
    "exp": "Trạng ngữ nơi chốn 在北京 đứng trước động từ 学习."
  },
  {
    "id": 409,
    "test": 14,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "不是他老师，他是大夫。",
      "他不老师是，他是大夫。",
      "他不是老师，他是大夫。",
      "他是老师不，他是大夫。"
    ],
    "ans": 2,
    "exp": "Phủ định với 是: 不是."
  },
  {
    "id": 410,
    "test": 14,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "你们什么做呢？",
      "什么你们做呢？",
      "你们做什么呢？",
      "你们做呢什么？"
    ],
    "ans": 2,
    "exp": "什么 làm tân ngữ đứng sau động từ 做."
  },
  {
    "id": 411,
    "test": 14,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你们做什么呢？",
    "opts": [
      "我们都是留学生。",
      "我们写汉字、念生词呢。",
      "我们在图书馆。",
      "我们班有十四个学生。"
    ],
    "ans": 1,
    "exp": "Hỏi đang làm gì -> nêu hành động đang diễn ra."
  },
  {
    "id": 412,
    "test": 14,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "今天下午你去哪儿？",
    "opts": [
      "我和朋友去书店。",
      "我是大夫。",
      "我身体很好。",
      "我叫高朋。"
    ],
    "ans": 0,
    "exp": "Hỏi đi đâu -> trả lời địa điểm."
  },
  {
    "id": 413,
    "test": 14,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "现在几点？",
    "opts": [
      "今天星期三。",
      "我今年二十岁。",
      "我住十二楼。",
      "现在上午九点。"
    ],
    "ans": 3,
    "exp": "Hỏi giờ -> trả lời thời gian."
  },
  {
    "id": 414,
    "test": 14,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你今年多大？",
    "opts": [
      "我是越南人。",
      "我叫小明。",
      "我今年二十岁。",
      "我在医院工作。"
    ],
    "ans": 2,
    "exp": "Hỏi tuổi -> trả lời số tuổi."
  },
  {
    "id": 415,
    "test": 14,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你认识他吗？",
    "opts": [
      "认识，他是我朋友。",
      "今天上午有课。",
      "我住十二楼。",
      "我去图书馆。"
    ],
    "ans": 0,
    "exp": "Hỏi có quen biết không -> xác nhận và bổ sung."
  },
  {
    "id": 416,
    "test": 14,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n医院旁边有一个药店。朋友身体不舒服，想去医院看病。医生看了以后，告诉他要休息，也要按时吃药。",
    "opts": [
      "朋友是医生",
      "朋友去书店看书",
      "药店在医院旁边",
      "医生让他锻炼到晚上"
    ],
    "ans": 2,
    "exp": "第一句明确药店在医院旁边."
  },
  {
    "id": 417,
    "test": 14,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我家在学校东边，离学校不远。每天早上我走路去学校，下午下课以后回家。有时候我和同学在操场锻炼。",
    "opts": [
      "我晚上在医院工作",
      "我家在学校西边",
      "我家离学校很远",
      "我每天早上走路去学校"
    ],
    "ans": 3,
    "exp": "原文说每天早上走路去学校."
  },
  {
    "id": 418,
    "test": 14,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n大家好！我叫安娜，是英国留学生。我现在在北京学习汉语。每天上午我有汉语课，下午常常和朋友去图书馆看书。",
    "opts": [
      "安娜下午没有朋友",
      "安娜在英国学习汉语",
      "安娜是老师",
      "安娜是英国留学生"
    ],
    "ans": 3,
    "exp": "Đoạn văn nêu rõ 安娜是英国留学生."
  },
  {
    "id": 419,
    "test": 14,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我叫小明，是北京中医药大学的学生。我学习中医，老师是王大夫。今天上午我们有课，下午去图书馆看书。",
    "opts": [
      "王大夫是学生",
      "小明是大夫",
      "小明下午有汉语课",
      "小明学习中医"
    ],
    "ans": 3,
    "exp": "小明是学生，学习中医."
  },
  {
    "id": 420,
    "test": 14,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n高朋不是老师，他是友谊医院的大夫。他哥哥在银行工作。高朋每天早上起床以后去医院。",
    "opts": [
      "高朋在书店工作",
      "高朋是医院的大夫",
      "高朋哥哥在医院工作",
      "高朋是老师"
    ],
    "ans": 1,
    "exp": "文中说高朋是友谊医院的大夫."
  },
  {
    "id": 421,
    "test": 15,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 以前 là:",
    "opts": [
      "yào",
      "lóushàng",
      "yǐqián",
      "jiè"
    ],
    "ans": 2,
    "exp": "yǐqián (trước đây). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 422,
    "test": 15,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 时候 là:",
    "opts": [
      "qǐchuáng",
      "shíhou",
      "huàyàn",
      "jièshào"
    ],
    "ans": 1,
    "exp": "shíhou (lúc). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 423,
    "test": 15,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 西边 là:",
    "opts": [
      "xībiān",
      "yǎnkē",
      "kàn bìng",
      "mài"
    ],
    "ans": 0,
    "exp": "xībiān (phía tây). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 424,
    "test": 15,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 前边 là:",
    "opts": [
      "duànliàn",
      "tòushì",
      "qiánbiān",
      "dú"
    ],
    "ans": 2,
    "exp": "qiánbiān (phía trước). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 425,
    "test": 15,
    "part": 1,
    "partName": "Phần I. Chọn phiên âm đúng",
    "q": "Phiên âm đúng của từ 下边 là:",
    "opts": [
      "chī zǎofàn",
      "xiàbian",
      "wàikē",
      "shuōhuà"
    ],
    "ans": 1,
    "exp": "xiàbian (bên dưới). Từ vựng thuộc nhóm nội dung trong bộ gốc."
  },
  {
    "id": 426,
    "test": 15,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm lǐbian là:",
    "opts": [
      "内科",
      "里边",
      "听力",
      "锻炼"
    ],
    "ans": 1,
    "exp": "里边 (lǐbian: bên trong)."
  },
  {
    "id": 427,
    "test": 15,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm fùjìn là:",
    "opts": [
      "附近",
      "看病",
      "衣服",
      "念"
    ],
    "ans": 0,
    "exp": "附近 (fùjìn: gần, lân cận)."
  },
  {
    "id": 428,
    "test": 15,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm jièshào là:",
    "opts": [
      "介绍",
      "张",
      "说话",
      "化验"
    ],
    "ans": 0,
    "exp": "介绍 (jièshào: giới thiệu)."
  },
  {
    "id": 429,
    "test": 15,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm jiè là:",
    "opts": [
      "牙科",
      "借",
      "铅笔",
      "请进"
    ],
    "ans": 1,
    "exp": "借 (jiè: mượn)."
  },
  {
    "id": 430,
    "test": 15,
    "part": 2,
    "partName": "Phần II. Chọn chữ Hán đúng",
    "q": "Chữ Hán đúng cho phiên âm shuìjiào là:",
    "opts": [
      "本",
      "睡觉",
      "看",
      "中文"
    ],
    "ans": 1,
    "exp": "睡觉 (shuìjiào: đi ngủ)."
  },
  {
    "id": 431,
    "test": 15,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "他.........老师，不是大夫。",
    "opts": [
      "是",
      "有",
      "在",
      "去"
    ],
    "ans": 0,
    "exp": "是 dùng trong câu khẳng định.",
    "bank": [
      "是",
      "有",
      "在",
      "去"
    ]
  },
  {
    "id": 432,
    "test": 15,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我.........认识他。",
    "opts": [
      "没",
      "吗",
      "呢",
      "不"
    ],
    "ans": 3,
    "exp": "不 phủ định động từ/tính từ trong ngữ cảnh chung.",
    "bank": [
      "没",
      "吗",
      "呢",
      "不"
    ]
  },
  {
    "id": 433,
    "test": 15,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我身体很好，你.........？",
    "opts": [
      "的",
      "了",
      "呢",
      "吗"
    ],
    "ans": 2,
    "exp": "Câu hỏi tỉnh lược “Còn bạn thì sao?” dùng 呢.",
    "bank": [
      "的",
      "了",
      "呢",
      "吗"
    ]
  },
  {
    "id": 434,
    "test": 15,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "请问，你是.........国人？",
    "opts": [
      "几",
      "哪",
      "谁",
      "什么"
    ],
    "ans": 1,
    "exp": "哪国人 dùng 哪 để hỏi quốc tịch.",
    "bank": [
      "几",
      "哪",
      "谁",
      "什么"
    ]
  },
  {
    "id": 435,
    "test": 15,
    "part": 3,
    "partName": "Phần III. Điền từ vào ô trống",
    "q": "我.........北京中医药大学学习中医。",
    "opts": [
      "在",
      "去",
      "是",
      "有"
    ],
    "ans": 0,
    "exp": "在 + địa điểm + động từ.",
    "bank": [
      "在",
      "去",
      "是",
      "有"
    ]
  },
  {
    "id": 436,
    "test": 15,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "每天我早饭吃早上。",
      "我每天早上吃早饭。",
      "我吃每天早上早饭。",
      "早上每天吃我早饭。"
    ],
    "ans": 1,
    "exp": "Trạng ngữ thời gian đặt trước động từ."
  },
  {
    "id": 437,
    "test": 15,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "北京在我学习汉语。",
      "我在北京学习汉语。",
      "我学习在北京汉语。",
      "在北京我汉语学习。"
    ],
    "ans": 1,
    "exp": "Trạng ngữ nơi chốn 在北京 đứng trước động từ 学习."
  },
  {
    "id": 438,
    "test": 15,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "不是他老师，他是大夫。",
      "他不是老师，他是大夫。",
      "他不老师是，他是大夫。",
      "他是老师不，他是大夫。"
    ],
    "ans": 1,
    "exp": "Phủ định với 是: 不是."
  },
  {
    "id": 439,
    "test": 15,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "什么你们做呢？",
      "你们做呢什么？",
      "你们什么做呢？",
      "你们做什么呢？"
    ],
    "ans": 3,
    "exp": "什么 làm tân ngữ đứng sau động từ 做."
  },
  {
    "id": 440,
    "test": 15,
    "part": 4,
    "partName": "Phần IV. Chọn câu đúng",
    "q": "Chọn câu đúng ngữ pháp trong 4 câu sau:",
    "opts": [
      "哪儿你去？",
      "你哪儿去？",
      "去你哪儿？",
      "你去哪儿？"
    ],
    "ans": 3,
    "exp": "Trật tự: chủ ngữ + 去 + 哪儿."
  },
  {
    "id": 441,
    "test": 15,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你今年多大？",
    "opts": [
      "我是越南人。",
      "我今年二十岁。",
      "我在医院工作。",
      "我叫小明。"
    ],
    "ans": 1,
    "exp": "Hỏi tuổi -> trả lời số tuổi."
  },
  {
    "id": 442,
    "test": 15,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你认识他吗？",
    "opts": [
      "我去图书馆。",
      "认识，他是我朋友。",
      "我住十二楼。",
      "今天上午有课。"
    ],
    "ans": 1,
    "exp": "Hỏi có quen biết không -> xác nhận và bổ sung."
  },
  {
    "id": 443,
    "test": 15,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你想买什么？",
    "opts": [
      "现在下午三点。",
      "我不是老师。",
      "我想买一本词典。",
      "我在十二楼。"
    ],
    "ans": 2,
    "exp": "Hỏi muốn mua gì -> nêu món muốn mua."
  },
  {
    "id": 444,
    "test": 15,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你身体好吗？",
    "opts": [
      "我很好，谢谢！",
      "我是越南人。",
      "我叫玛丽。",
      "我去书店。"
    ],
    "ans": 0,
    "exp": "Câu hỏi thăm sức khỏe -> trả lời tình trạng sức khỏe."
  },
  {
    "id": 445,
    "test": 15,
    "part": 5,
    "partName": "Phần V. Chọn câu trả lời phù hợp",
    "q": "你是哪国人？",
    "opts": [
      "我是越南人。",
      "他是老师。",
      "我去中国。",
      "我学习汉语。"
    ],
    "ans": 0,
    "exp": "Hỏi quốc tịch -> 我是越南人."
  },
  {
    "id": 446,
    "test": 15,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我家在学校东边，离学校不远。每天早上我走路去学校，下午下课以后回家。有时候我和同学在操场锻炼。",
    "opts": [
      "我晚上在医院工作",
      "我每天早上走路去学校",
      "我家离学校很远",
      "我家在学校西边"
    ],
    "ans": 1,
    "exp": "原文说每天早上走路去学校."
  },
  {
    "id": 447,
    "test": 15,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n大家好！我叫安娜，是英国留学生。我现在在北京学习汉语。每天上午我有汉语课，下午常常和朋友去图书馆看书。",
    "opts": [
      "安娜下午没有朋友",
      "安娜是英国留学生",
      "安娜是老师",
      "安娜在英国学习汉语"
    ],
    "ans": 1,
    "exp": "Đoạn văn nêu rõ 安娜是英国留学生."
  },
  {
    "id": 448,
    "test": 15,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我叫小明，是北京中医药大学的学生。我学习中医，老师是王大夫。今天上午我们有课，下午去图书馆看书。",
    "opts": [
      "小明是大夫",
      "小明下午有汉语课",
      "王大夫是学生",
      "小明学习中医"
    ],
    "ans": 3,
    "exp": "小明是学生，学习中医."
  },
  {
    "id": 449,
    "test": 15,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n高朋不是老师，他是友谊医院的大夫。他哥哥在银行工作。高朋每天早上起床以后去医院。",
    "opts": [
      "高朋是老师",
      "高朋是医院的大夫",
      "高朋在书店工作",
      "高朋哥哥在医院工作"
    ],
    "ans": 1,
    "exp": "文中说高朋是友谊医院的大夫."
  },
  {
    "id": 450,
    "test": 15,
    "part": 6,
    "partName": "Phần VI. Đọc hiểu",
    "q": "Đọc đoạn văn và chọn đáp án đúng:\n我住十二楼二零六号。朋友阿里也住十二楼，他住二零八号。我们常常在楼下见面，一起去食堂吃饭。",
    "opts": [
      "阿里住十三楼",
      "阿里住二零六号",
      "我和阿里住十二楼",
      "我们住在书店"
    ],
    "ans": 2,
    "exp": "两人都住十二楼."
  }
];

const VOCAB_GROUPS = [
  {
    "title": "1. Đại từ, Xưng hô & Gia đình (Bài 2 – 11)",
    "items": [
      [
        "我 / 我们",
        "wǒ / wǒmen",
        "tôi / chúng tôi"
      ],
      [
        "你 / 您 / 你们",
        "nǐ / nín / nǐmen",
        "bạn / ngài (lịch sự) / các bạn"
      ],
      [
        "他 / 她 / 他们",
        "tā / tā / tāmen",
        "anh ấy / cô ấy / họ"
      ],
      [
        "这 / 那 / 哪",
        "zhè / nà / nǎ",
        "này / kia / nào"
      ],
      [
        "谁 / 什么 / 哪儿",
        "shuí / shénme / nǎr",
        "ai / cái gì / ở đâu"
      ],
      [
        "几 / 多少 / 怎么样",
        "jǐ / duōshao / zěnme yàng",
        "mấy (<10) / bao nhiêu / như thế nào"
      ],
      [
        "父亲 / 母亲",
        "fùqīn / mǔqīn",
        "bố / mẹ (trang trọng)"
      ],
      [
        "爸爸 / 妈妈",
        "bàba / māma",
        "bố / mẹ (thân mật)"
      ],
      [
        "哥哥 / 姐姐",
        "gēge / jiějie",
        "anh trai / chị gái"
      ],
      [
        "弟弟 / 妹妹",
        "dìdi / mèimei",
        "em trai / em gái"
      ],
      [
        "爱人 / 儿子 / 女儿",
        "àiren / érzi / nǚ'ér",
        "vợ hoặc chồng / con trai / con gái"
      ],
      [
        "老师 / 学生 / 留学生",
        "lǎoshī / xuésheng / liúxuéshēng",
        "giáo viên / học sinh / lưu học sinh"
      ],
      [
        "大夫 / 医生 / 工人",
        "dàifu / yīshēng / gōngrén",
        "bác sĩ / bác sĩ / công nhân"
      ]
    ]
  },
  {
    "title": "2. Thời gian, Lịch trình & Tuổi tác (Bài 17 – 18)",
    "items": [
      [
        "去年 / 今年 / 明年",
        "qùnián / jīnnián / míngnián",
        "năm ngoái / năm nay / năm tới"
      ],
      [
        "上个月 / 下个月",
        "shàng ge yuè / xià ge yuè",
        "tháng trước / tháng sau"
      ],
      [
        "昨天 / 今天 / 明天",
        "zuótiān / jīntiān / míngtiān",
        "hôm qua / hôm nay / ngày mai"
      ],
      [
        "以前 / 现在 / 以后",
        "yǐqián / xiànzài / yǐhòu",
        "trước đây / hiện tại / sau này"
      ],
      [
        "早上 / 上午 / 下午 / 晚上",
        "zǎoshang / shàngwǔ / xiàwǔ / wǎnshang",
        "sáng sớm / buổi sáng / buổi chiều / buổi tối"
      ],
      [
        "点 / 分 / 半 / 刻 / 差",
        "diǎn / fēn / bàn / kè / chà",
        "giờ / phút / rưỡi / 15 phút / kém"
      ],
      [
        "星期 / 号 / 日 / 时候",
        "xīngqī / hào / rì / shíhou",
        "tuần, thứ / ngày (nói) / ngày (viết) / lúc"
      ],
      [
        "岁 / 年纪 / 多大 / 生日",
        "suì / niánjì / duō dà / shēngrì",
        "tuổi / tuổi tác / bao nhiêu tuổi / sinh nhật"
      ]
    ]
  },
  {
    "title": "3. Địa điểm & Phương vị từ (Bài 7, 8, 14, 15)",
    "items": [
      [
        "东边 / 西边",
        "dōngbiān / xībiān",
        "phía đông / phía tây"
      ],
      [
        "南边 / 北边",
        "nánbiān / běibiān",
        "phía nam / phía bắc"
      ],
      [
        "前边 / 后边",
        "qiánbiān / hòubiān",
        "phía trước / phía sau"
      ],
      [
        "上边 / 下边",
        "shàngbiān / xiàbiān",
        "bên trên / bên dưới"
      ],
      [
        "里边 / 外边",
        "lǐbiān / wàibiān",
        "bên trong / bên ngoài"
      ],
      [
        "旁边 / 中间 / 附近",
        "pángbiān / zhōngjiān / fùjìn",
        "bên cạnh / ở giữa / gần, lân cận"
      ],
      [
        "楼上 / 楼下",
        "lóu shàng / lóu xià",
        "tầng trên / tầng dưới"
      ],
      [
        "教室 / 图书馆 / 宿舍",
        "jiàoshì / túshūguǎn / sùshè",
        "phòng học / thư viện / ký túc xá"
      ],
      [
        "操场 / 食堂 / 邮局",
        "cāochǎng / shítáng / yóujú",
        "sân vận động / nhà ăn / bưu điện"
      ],
      [
        "商店 / 书店 / 饭馆",
        "shāngdiàn / shūdiàn / fànguǎn",
        "cửa hàng / hiệu sách / nhà hàng"
      ]
    ]
  },
  {
    "title": "4. Học tập, Sách báo & Y tế (Bài 5, 10, 13, 15)",
    "items": [
      [
        "学习 / 教 / 上课 / 下课",
        "xuéxí / jiāo / shàng kè / xià kè",
        "học / dạy / lên lớp / tan học"
      ],
      [
        "念 / 读 / 写 / 看",
        "niàn / dú / xiě / kàn",
        "đọc to / đọc / viết / xem, đọc"
      ],
      [
        "说话 / 听力 / 做练习",
        "shuōhuà / tīnglì / zuò liànxí",
        "nói chuyện / nghe hiểu / làm bài tập"
      ],
      [
        "课文 / 生词 / 汉字",
        "kèwén / shēngcí / Hànzì",
        "bài khóa / từ mới / chữ Hán"
      ],
      [
        "词典 / 杂志 / 画报 / 报",
        "cídiǎn / zázhì / huàbào / bào",
        "từ điển / tạp chí / họa báo / báo"
      ],
      [
        "本子 / 铅笔 / 衣服 / 大衣",
        "běnzi / qiānbǐ / yīfu / dàyī",
        "vở / bút chì / quần áo / áo khoác"
      ],
      [
        "看病 / 药 / 药方",
        "kàn bìng / yào / yàofāng",
        "khám bệnh / thuốc / đơn thuốc"
      ],
      [
        "透视 / 化验",
        "tòushì / huàyàn",
        "chiếu X-quang / xét nghiệm"
      ],
      [
        "内科 / 外科 / 眼科 / 牙科",
        "nèikē / wàikē / yǎnkē / yákē",
        "nội khoa / ngoại khoa / nhãn khoa / nha khoa"
      ]
    ]
  },
  {
    "title": "5. Động từ, Tính từ & Lượng từ trọng tâm",
    "items": [
      [
        "认识 / 介绍 / 告诉",
        "rènshi / jièshào / gàosu",
        "quen biết / giới thiệu / nói cho biết"
      ],
      [
        "买 / 卖 / 借 / 参观 / 锻炼",
        "mǎi / mài / jiè / cānguān / duànliàn",
        "mua / bán / mượn / tham quan / rèn luyện"
      ],
      [
        "起床 / 睡觉 / 吃早饭",
        "qǐ chuáng / shuì jiào / chī zǎofàn",
        "ngủ dậy / đi ngủ / ăn sáng"
      ],
      [
        "大 / 小 • 多 / 少 • 远 / 近",
        "dà / xiǎo • duō / shǎo • yuǎn / jìn",
        "to / nhỏ • nhiều / ít • xa / gần"
      ],
      [
        "新 / 旧 • 好看 / 高兴",
        "xīn / jiù • hǎokàn / gāoxìng",
        "mới / cũ • đẹp / vui mừng"
      ],
      [
        "在 / 离 / 给 / 都 / 也 / 还",
        "zài / lí / gěi / dōu / yě / hái",
        "ở / cách / cho / đều / cũng / còn"
      ],
      [
        "个 / 本 / 张 / 支 / 件",
        "gè / běn / zhāng / zhī / jiàn",
        "cái / quyển / tờ / chiếc bút / chiếc áo"
      ]
    ]
  }
];
