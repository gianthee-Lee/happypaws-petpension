"use client";
import { useState, useEffect } from 'react';

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

const defaultData = {
  home: {
    heroTitle1: "우리 아이와 함께, 눈치 보지 않는 여행",
    heroTitle2: "HAPPY PAWS PENSION",
    heroSubtitle: "경기도 양평 프라이빗 애견동반 펜션 / 목줄 없는 전용 마당 / 대형견도 무료 동반",
    heroImage: img("photo-1681853108586-f29b4ef5c0fb"),
  },
  about: {
    title: "우리 아이가 마음껏 뛰노는 곳",
    desc1: "해피포즈펜션은 경기도 양평 한적한 숲가에 자리한 애견동반 전용 펜션입니다. 모든 객실에 목줄 없이 뛰어놀 수 있는 전용 울타리 마당이 딸려 있어, 다른 손님이나 반려동물과 부딪힐 걱정 없이 온전히 우리 가족만의 시간을 보낼 수 있습니다.",
    desc2: "견종·견수 제한 없이 대형견까지 추가 요금 없이 동반 가능하며, 반려견 전용 목욕시설과 이중 안전 펜스를 갖춰 처음 여행하는 아이도 안전하게 머물 수 있습니다.",
    image: img("photo-1777234773273-536797b587e6"),
  },
  rooms: [
    {
      id: 1,
      name: "마당형 스탠다드룸",
      desc: "전용 울타리 마당이 딸린 기본형 객실. 소형~중형견 가족에게 인기",
      price: "150,000원~",
      capacity: "기준 2인+반려견 2마리 / 최대 4인",
      size: "20㎡ (전용 마당 30㎡ 별도)",
      pool: "전용 울타리 마당 + 냉난방 완비",
      story: "아담하지만 알찬 구성의 스탠다드룸입니다. 객실 바로 앞 전용 울타리 마당에서 목줄 없이 자유롭게 뛰어놀 수 있고, 창문을 통해 언제든 아이의 모습을 확인할 수 있어 안심입니다.",
      images: [
        img("photo-1770561873444-45eca300108e"),
        img("photo-1759015558150-bed3435c14de"),
        img("photo-1595521624742-47e90260edab"),
        img("photo-1629139669945-46bf68a7c5c1"),
        img("photo-1775421263261-6cdb31eaf6b2"),
      ],
    },
    {
      id: 2,
      name: "패밀리 디럭스룸",
      desc: "여러 마리의 반려견과 함께하기 좋은 넓은 객실, 별도 취사공간 구비",
      price: "210,000원~",
      capacity: "기준 4인+반려견 3마리 / 최대 6인",
      size: "28㎡ (전용 마당 45㎡ 별도)",
      pool: "넓은 전용 마당 + 개별 취사공간",
      story: "여러 마리의 반려견과 함께하는 가족 단위 손님을 위한 디럭스룸입니다. 개별 취사공간과 넉넉한 침구를 갖췄고, 45㎡의 넓은 마당에서 아이들이 마음껏 뛰어놀 수 있습니다.",
      images: [
        img("photo-1699209148987-99772195bf9c"),
        img("photo-1595521624992-48a59aef95e3"),
        img("photo-1591216074116-68a22c545c89"),
        img("photo-1779978506908-8cfbded3f313"),
        img("photo-1764185912796-2f91eda7052b"),
      ],
    },
    {
      id: 3,
      name: "프라이빗 독채",
      desc: "가장 넓은 전용 마당을 갖춘 독채형 숙소, 다견 가정에게 최적",
      price: "260,000원~",
      capacity: "기준 4인+반려견 제한 없음 / 최대 8인",
      size: "34㎡ (전용 마당 70㎡ 별도)",
      pool: "최대형 전용 마당 + 개별 주차 + 야외 테이블",
      story: "독채형 숙소로, 70㎡에 달하는 가장 넓은 전용 마당이 딸려 있습니다. 견수 제한이 없어 여러 마리의 반려견을 키우는 다견 가정도 눈치 보지 않고 편안하게 머물 수 있습니다.",
      images: [
        img("photo-1718125337973-59d45f9708a6"),
        img("photo-1762158866005-dea9eae24c45"),
        img("photo-1681853108586-f29b4ef5c0fb"),
        img("photo-1699209148987-99772195bf9c"),
        img("photo-1666011740605-b5df1f6fb578"),
      ],
    },
  ],
  facilities: [
    { id: 1, name: "목줄 없는 프라이빗 마당", desc: "전 객실 독립 울타리 마당 기본 제공, 견종·견수 제한 없음", image: img("photo-1667840657974-352d1c2a68ef") },
    { id: 2, name: "반려견 전용 목욕시설", desc: "온수 지원되는 애견 전용 샤워부스와 드라이룸 완비", image: img("photo-1672426637959-49f39230ad7e") },
    { id: 3, name: "숲속 산책로", desc: "펜션 부지 내 반려견 동반 전용 산책로 운영", image: img("photo-1661457694256-8fa048c3d976") },
    { id: 4, name: "안전 이중 펜스 & CCTV", desc: "탈출 방지 이중 안전 펜스와 마당 CCTV 상시 운영", image: img("photo-1777613074055-9a3eebe0825f") },
  ],
  reviews: [
    { id: 1, name: "박O진", rating: 5, text: "대형견 두 마리인데 눈치 안 보고 마당에서 실컷 뛰게 해줘서 너무 좋았어요. 이중 펜스라 안심되고요." },
    { id: 2, name: "이O아", rating: 5, text: "목욕시설이 진짜 잘 되어 있어서 산책 다녀와서 바로 씻길 수 있었어요. 다음에도 꼭 재방문할게요." },
    { id: 3, name: "김O수", rating: 5, text: "다견 가정이라 늘 눈치 봤는데 여긴 견수 제한이 없어서 편하게 다녀왔습니다. 마당도 넓고 관리도 깨끗했어요." },
  ],
  location: {
    address: "경기도 양평군 강상면 병산리 88-3",
    directions: "양평역에서 차량 15분 / 서울양양고속도로 서종IC에서 10분",
    mapQuery: "경기도 양평군 강상면 애견펜션",
  },
  reservation: {
    notice: "인스타그램 DM · 전화 · 카카오톡으로 문의해주세요. 견종·견수 제한 없이 대형견까지 추가 요금 없이 동반 가능합니다.",
    checkin: "체크인 15:00 / 체크아웃 11:00",
  },
  footer: {
    desc1: "눈치 보지 않는 우리 가족의 여행",
    desc2: "HAPPY PAWS PENSION",
    address: "경기도 양평군 강상면 병산리 88-3",
    phone: "010-8462-3179",
    hours: "예약문의 09:00 - 21:00 (연중무휴)",
    blogLink: "https://blog.naver.com",
    showBlog: true,
    instagram: "https://instagram.com",
    showInstagram: true,
    kakaotalk: "https://pf.kakao.com",
    showKakaotalk: true,
  },
};

export function usePensionData() {
  const [data, setData] = useState(defaultData);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('happyPawsPensionData');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setData({
          ...defaultData,
          ...parsed,
          home: { ...defaultData.home, ...(parsed.home || {}) },
          about: { ...defaultData.about, ...(parsed.about || {}) },
          location: { ...defaultData.location, ...(parsed.location || {}) },
          reservation: { ...defaultData.reservation, ...(parsed.reservation || {}) },
          footer: { ...defaultData.footer, ...(parsed.footer || {}) },
        });
      } catch (e) {
        console.error("Failed to parse happyPawsPensionData", e);
      }
    } else {
      localStorage.setItem('happyPawsPensionData', JSON.stringify(defaultData));
    }
    setIsLoaded(true);
  }, []);

  const updateData = (newData) => {
    setData(newData);
    localStorage.setItem('happyPawsPensionData', JSON.stringify(newData));
  };

  return { data, updateData, isLoaded };
}
