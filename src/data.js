export const QUESTIONS = [
  {
    tag: 'DEADLINE',
    title: '離期末報告／財報 Deadline 只剩 3 小時，你最先崩潰的瞬間是？',
    options: [
      { type: 'mx', text: 'Excel 欄位多到爆炸，滑鼠橫向拉到手快抽筋' },
      { type: 'pebble', text: '在圖書館安靜區趕工，每按一次鍵盤都像在全場廣播' },
      { type: 'ergo', text: '連續趕工 6 小時，手腕跟肩膀已經先一步提出離職' },
      { type: 'pop', text: '桌面亂七八糟又毫無美感，完全沒靈感寫字' },
    ],
  },
  {
    tag: 'BASE CAMP',
    title: '選一個最常出沒的「高產出基地」，你會坐在哪？',
    options: [
      { type: 'mx', text: '租屋處雙螢幕工作站，多視窗切換才是王道' },
      { type: 'pebble', text: '總圖或系館自習室，背包越輕、裝備越安靜越好' },
      { type: 'ergo', text: '有好椅子的書桌前，能坐滿一整天不腰痠最重要' },
      { type: 'pop', text: '採光超好的不限時咖啡廳，桌面配色也要跟拿鐵搭' },
    ],
  },
  {
    tag: 'MULTITASK',
    title: '當你同時開了 20 個瀏覽器分頁、論文 PDF 與試算表時，你的操作習慣是？',
    options: [
      { type: 'mx', text: '快捷鍵按到飛起，恨不得滑鼠能幫我一鍵貼上並切換裝置' },
      { type: 'pebble', text: '平板、筆電輪流看，需要一秒切換連線的輕巧工具' },
      { type: 'ergo', text: '維持固定姿勢死盯螢幕，直到手腕發麻才驚覺該休息' },
      { type: 'pop', text: '先開 Spotify 選好歌單，再把桌面擺整齊才開始動工' },
    ],
  },
  {
    tag: 'UPGRADE',
    title: '如果現在能立刻升級你的桌面裝備，你最想解決哪件事？',
    options: [
      { type: 'mx', text: '把 2 小時的繁瑣作業壓縮成 30 分鐘做完' },
      { type: 'pebble', text: '隨身帶著走零負擔，走到哪都能優雅靜音辦公' },
      { type: 'ergo', text: '拯救長期緊繃的手腕，舒服寫完這學期的所有報告' },
      { type: 'pop', text: '讓每次坐下開機都有好心情，成為全場最有品味的桌面' },
    ],
  },
];

export const PERSONAS = {
  mx: {
    no: '01',
    name: 'Excel 橫向捲動戰神',
    en: 'EFFICIENCY ARCHITECT',
    accent: '#1F2937',
    soft: '#ECEEF1',
    mid: '#9CA3AF',
    quote: '時間就是績效，滑鼠跟不上我的腦速就是最大的內耗。',
    stats: [
      { label: '多工極限值', en: 'MULTITASK', value: 96 },
      { label: '快捷鍵依賴', en: 'SHORTCUTS', value: 94 },
      { label: '趕工抗壓度', en: 'PRESSURE', value: 88 },
    ],
    gear: 'Logitech MX Master 3S ＋ MX Keys Mini',
    gearShort: '電磁滾輪秒捲千行＋拇指水平滾輪，終結拉報表地獄。',
    highlight:
      '每秒捲動千行的電磁滾輪＋專屬拇指水平滾輪，終結拉報表地獄；跨裝置一鍵切換，讓雙螢幕多工行雲流水。',
    blindspot:
      '你的腦袋跑得比手快，卻被「拖曳、捲動、切視窗」這些微小動作一點一滴吃掉專注力。每天多滑 300 次滾輪，等於把半小時默默送給了操作摩擦。',
    upgrade: [
      '把常用公式、截圖、切換桌面設成滑鼠自訂按鍵，一鍵完成原本 3 個步驟。',
      '用拇指水平滾輪橫向瀏覽大型報表，不再拖著捲軸找欄位。',
      '筆電與桌機共用一組鍵鼠，跨裝置複製貼上，雙螢幕真正變成一個工作區。',
    ],
    share:
      '剛測出我的桌面人格是【Excel 橫向捲動戰神】💻\n難怪每次趕財報都覺得滑鼠不夠用……多工極限值直接飆到 96%。\n命定神隊友：MX Master 3S ＋ MX Keys Mini\n你的桌面人格是哪一型？來測測 👇',
  },
  pebble: {
    no: '02',
    name: '總圖靜音隱形人',
    en: 'SILENT NOMAD',
    accent: '#4A6B5D',
    soft: '#E8EEEA',
    mid: '#9DB3A8',
    quote: '我可以內心焦慮到尖叫，但我的鍵鼠必須保持絕對優雅與安靜。',
    stats: [
      { label: '行動機動性', en: 'MOBILITY', value: 95 },
      { label: '靜音執念', en: 'SILENCE', value: 98 },
      { label: '背包減重', en: 'LIGHTWEIGHT', value: 90 },
    ],
    gear: 'Logitech Pebble 2 Combo 輕巧鍵鼠組',
    gearShort: '輕薄入袋零負擔，Silent Touch 降噪消除 90% 點擊聲。',
    highlight:
      '極致輕薄放進托特包零負擔，Silent Touch 降噪技術消除 90% 點擊聲，在圖書館全速打字也不怕被鄰座注目。',
    blindspot:
      '你總是在意周遭的眼光，結果在安靜區刻意放慢打字、減少點擊，產出被「怕吵到人」的心理成本悄悄拖慢；裝備太重也讓你常常乾脆不帶。',
    upgrade: [
      '換上靜音鍵鼠，在自習室也能用平常的節奏全速輸出。',
      '一組鍵鼠綁定筆電＋平板，看文獻與寫報告一鍵切換連線。',
      '選擇輕薄扁平的裝備，讓「帶著走」變成習慣而不是負擔。',
    ],
    share:
      '剛測出我的桌面人格是【總圖靜音隱形人】🤫\n內心焦慮到尖叫，但鍵盤必須保持優雅——靜音執念 98%。\n命定神隊友：Pebble 2 Combo 輕巧鍵鼠組\n你的桌面人格是哪一型？來測測 👇',
  },
  ergo: {
    no: '03',
    name: '深夜論文續航信徒',
    en: 'ERGO GUARDIAN',
    accent: '#8C735B',
    soft: '#F2ECE4',
    mid: '#C8B59F',
    quote: '報告可以重改，但手腕只有一對——長期主義者從照顧姿勢開始。',
    stats: [
      { label: '專注續航力', en: 'ENDURANCE', value: 94 },
      { label: '身體警覺度', en: 'AWARENESS', value: 92 },
      { label: '細節講究', en: 'DETAIL', value: 87 },
    ],
    gear: 'Logitech Lift 人體工學垂直滑鼠 ＋ Wave Keys',
    gearShort: '57° 垂直傾角＋波浪護腕，深夜趕工手腕零壓力。',
    highlight:
      '專為中小手型打造的 57° 黃金垂直傾角，讓手腕回歸自然握手姿勢；搭配波浪鍵盤護腕墊，深夜趕工也能零壓力。',
    blindspot:
      '你的專注力是優勢，也是陷阱：一進入狀態就維持同一個姿勢好幾個小時，前臂長時間扭轉、手腕懸空，等到發麻才發現身體早已在默默付帳。',
    upgrade: [
      '改用垂直滑鼠，讓前臂從「扭轉」回到自然握手的角度。',
      '換上有護腕墊的波浪鍵盤，讓手腕有地方好好休息。',
      '每 50 分鐘設一個起身提醒，把「續航」建立在身體撐得住的節奏上。',
    ],
    share:
      '剛測出我的桌面人格是【深夜論文續航信徒】🌙\n報告可以重改，但手腕只有一對——專注續航力 94%。\n命定神隊友：Lift 垂直滑鼠 ＋ Wave Keys\n你的桌面人格是哪一型？來測測 👇',
  },
  pop: {
    no: '04',
    name: '咖啡廳氛圍感主理人',
    en: 'AESTHETIC CURATOR',
    accent: '#6D5D8E',
    soft: '#F1ECF3',
    mid: '#B9AECB',
    quote: '桌面質感決定靈感上限，高效率跟高顏值我全都要。',
    stats: [
      { label: '桌面顏值力', en: 'AESTHETICS', value: 99 },
      { label: '儀式感指數', en: 'RITUAL', value: 95 },
      { label: '社群回頭率', en: 'SOCIAL', value: 92 },
    ],
    gear: 'Logitech POP Icon Keys ＋ POP Mouse',
    gearShort: '撞色圓潤造型，自訂動作鍵一鍵切換工作與放鬆模式。',
    highlight:
      '吸睛撞色與流暢圓潤造型，自訂動作鍵一鍵啟動工作或放鬆模式，在咖啡廳一擺出來就是全場焦點。',
    blindspot:
      '你需要「對的氛圍」才能進入狀態，於是整理桌面、挑歌單、調燈光的開機儀式常常比工作本身還久；靈感來了，暖身時間也已經過去一半。',
    upgrade: [
      '挑一組顏值與手感兼具的鍵鼠，坐下就是理想桌面，省下佈置時間。',
      '把「開 Spotify、開筆記、靜音通知」設成自訂動作鍵，一鍵進入工作模式。',
      '用同色系小物統一桌面視覺，讓儀式感變成效率的開關。',
    ],
    share:
      '剛測出我的桌面人格是【咖啡廳氛圍感主理人】☕️\n桌面質感決定靈感上限——桌面顏值力 99%。\n命定神隊友：POP Icon Keys ＋ POP Mouse\n你的桌面人格是哪一型？來測測 👇',
  },
};

/** Highest score wins; on a tie, the latest answer that belongs to a tied type wins (Q4 first). */
export function getResult(answers) {
  const scores = { mx: 0, pebble: 0, ergo: 0, pop: 0 };
  answers.forEach((t) => {
    if (t) scores[t] += 1;
  });
  const max = Math.max(...Object.values(scores));
  const tied = Object.keys(scores).filter((k) => scores[k] === max);
  if (tied.length === 1) return tied[0];
  for (let i = answers.length - 1; i >= 0; i -= 1) {
    if (tied.includes(answers[i])) return answers[i];
  }
  return tied[0];
}
