type Localized = { en: string; "zh-Hant": string };

export type TrackRecordMilestone = {
  id: string;
  date: Localized;
  title: Localized;
  detail: Localized;
  image: string;
  imagePosition?: string;
};

// Milestones of the VLI team, newest first (source: Carson Chan's company record, Nov 2026).
export const trackRecordMilestones: readonly TrackRecordMilestone[] = [
  {
    id: "2026-04-macau-friendly",
    date: { en: "Apr 2026", "zh-Hant": "2026 年 4 月" },
    title: { en: "Macau friendly", "zh-Hant": "澳門友誼賽" },
    detail: { en: "Coaching the Eastern District Drone Association team at the Macau youth drone soccer friendly.", "zh-Hant": "以教練身份帶領中國香港東區無人機協會隊伍，出戰澳門青少年無人機足球友誼賽。" },
    image: "/media/track-record-2026-04-macau-friendly_dc1a427c.jpg",
  },
  {
    id: "2026-03-low-altitude-economy",
    date: { en: "Mar 2026", "zh-Hant": "2026 年 3 月" },
    title: { en: "Low Altitude Economy kickoff", "zh-Hant": "低空經濟啟動禮" },
    detail: { en: "Supporting the Hong Kong Drone Sports Association at the launch of Hong Kong's Low Altitude Economy programme.", "zh-Hant": "協助中國香港無人機運動總會舉辦香港低空經濟啟動活動。" },
    image: "/media/track-record-2026-03-low-altitude-economy_04ace931.jpg",
  },
  {
    id: "2025-11-school-coaching",
    date: { en: "Nov 2025", "zh-Hant": "2025 年 11 月" },
    title: { en: "School team coaching", "zh-Hant": "學校隊伍訓練" },
    detail: { en: "Coaching a Hong Kong secondary school's drone soccer team in their own school hall.", "zh-Hant": "到校為香港中學無人機足球隊進行訓練。" },
    image: "/media/track-record-2025-11-school-coaching_702af9d4.jpg",
  },
  {
    id: "2025-05-f9a-open-champion",
    date: { en: "May 2025", "zh-Hant": "2025 年 5 月" },
    title: { en: "F9A-A Open class · Champion", "zh-Hant": "F9A-A 公開組 · 冠軍" },
    detail: { en: "Won the open class of the F9A-A drone soccer competition, in collaboration with WETD Limited.", "zh-Hant": "與 WETD Limited 合作，奪得 F9A-A 無人機足球比賽公開組冠軍。" },
    image: "/media/track-record-2025-05-f9a-open-champion_6ed96c80.jpg",
  },
  {
    id: "2024-12-fai-hk-international",
    date: { en: "Dec 2024", "zh-Hant": "2024 年 12 月" },
    title: { en: "FAI Hong Kong International · Champion", "zh-Hant": "FAI 香港國際賽 · 冠軍" },
    detail: { en: "Champion at the FAI Hong Kong International, in collaboration with WETD Limited.", "zh-Hant": "與 WETD Limited 合作，奪得 FAI 香港國際賽冠軍。" },
    image: "/media/track-record-2024-12-fai-hk-international_b3cb301b.jpg",
  },
  {
    id: "2024-07-hkdsa-helper",
    date: { en: "Jul 2024", "zh-Hant": "2024 年 7 月" },
    title: { en: "HKDSA event support", "zh-Hant": "協助總會賽事" },
    detail: { en: "Helping the Hong Kong Drone Sports Association run its drone soccer event.", "zh-Hant": "協助中國香港無人機運動總會舉辦無人機足球活動。" },
    image: "/media/track-record-2024-07-hkdsa-helper_d6e57368.jpg",
  },
  {
    id: "2024-05-fida-world-third",
    date: { en: "May 2024", "zh-Hant": "2024 年 5 月" },
    title: { en: "FIDA World Championship · 3rd", "zh-Hant": "FIDA 世界錦標賽 · 季軍" },
    detail: { en: "Third place at the FIDA World Drone Soccer Championship.", "zh-Hant": "於 FIDA 世界無人機足球錦標賽獲得季軍。" },
    image: "/media/track-record-2024-05-fida-world-third_811540c8.jpg",
    imagePosition: "center 30%",
  },
  {
    id: "2024-02-fida-friendly",
    date: { en: "Feb 2024", "zh-Hant": "2024 年 2 月" },
    title: { en: "FIDA friendly · Team Hong Kong", "zh-Hant": "FIDA 友誼賽 · 香港隊" },
    detail: { en: "Representing Team Hong Kong at a FIDA drone soccer friendly.", "zh-Hant": "代表香港隊出戰 FIDA 無人機足球友誼賽。" },
    image: "/media/track-record-2024-02-fida-friendly_16c4cd64.jpg",
  },
  {
    id: "2023-12-eastern-district-association",
    date: { en: "Dec 2023", "zh-Hant": "2023 年 12 月" },
    title: { en: "Eastern District Drone Association", "zh-Hant": "東區無人機協會" },
    detail: { en: "First meeting with Mr Lee Tak Kun of the Eastern District Drone Association, the start of a lasting partnership.", "zh-Hant": "與中國香港東區無人機協會 Lee Tak Kun 先生首次會面，開展長期合作。" },
    image: "/media/track-record-2023-12-eastern-district-association_512c3efa.jpg",
  },
  {
    id: "2023-11-hkust-training",
    date: { en: "Nov 2023", "zh-Hant": "2023 年 11 月" },
    title: { en: "HKUST robotics team training", "zh-Hant": "科大機械人隊訓練" },
    detail: { en: "A drone training session with the HKUST robotics team.", "zh-Hant": "與香港科技大學機械人隊進行無人機訓練。" },
    image: "/media/track-record-2023-11-hkust-training_3cfc52e8.jpg",
  },
  {
    id: "2023-10-fai-world-team-hk",
    date: { en: "Oct 2023", "zh-Hant": "2023 年 10 月" },
    title: { en: "FAI World Drone Racing Championship", "zh-Hant": "FAI 世界無人機競速錦標賽" },
    detail: { en: "Team Hong Kong under the Hong Kong Drone Sports Association, with Max Yau as pilot and Carson Chan as helper.", "zh-Hant": "隨中國香港無人機運動總會代表香港隊出賽，Max Yau 任機手、Carson Chan 任助手。" },
    image: "/media/track-record-2023-10-fai-world-team-hk_42aee675.jpg",
  },
];
