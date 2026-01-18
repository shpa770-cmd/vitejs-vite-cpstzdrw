import React, { useState } from 'react';
import { Calendar, MapPin, DollarSign, CheckSquare, Plane, Hotel, Coffee, Camera, Utensils, Sun, Moon, ArrowRight, Wallet, Waves, Anchor, Ticket, Bus, ExternalLink } from 'lucide-react';

const TravelItinerary = () => {
  const [activeTab, setActiveTab] = useState('schedule');
  const [selectedDay, setSelectedDay] = useState(0);

  // 여행 기본 정보
  const tripInfo = {
    title: "🇻🇳 푸꾸옥 대가족 힐링 여행",
    dates: "2026. 02. 17 (화) - 02. 22 (일)",
    members: "박지희 외 11명 (총 12인)",
    color: "bg-emerald-600",
    lightColor: "bg-emerald-50",
    textColor: "text-emerald-700"
  };

  // 1. 일정 데이터 (구글맵 링크 추가됨)
  const scheduleData = [
    {
      day: 1,
      date: "2/17 (화)",
      title: "푸꾸옥 도착 & 빈원더스",
      activities: [
        { time: "05:35", type: "transport", title: "푸꾸옥 공항 도착", note: "VJ975 / 짐 찾기 & 유심 확인", icon: Plane, link: "https://www.google.com/maps/search/?api=1&query=Phu+Quoc+International+Airport" },
        { time: "06:00", type: "checkin", title: "밸리 빌리지 이동", note: "짐 보관 & 체크인 수속 (택시 18분)", icon: Hotel, link: "https://www.google.com/maps/search/?api=1&query=Valley+Village+Phu+Quoc" },
        { time: "07:00", type: "shop", title: "환전 (머니박스)", note: "도보 30분 / 킹콩마트 근처", icon: Wallet, link: "https://www.google.com/maps/search/?api=1&query=Money+Box+Phu+Quoc" },
        { time: "07:30", type: "meal", title: "아침: 옥하이산 (Oc Hai San)", note: "식사 후 빈버스 정류장 이동", icon: Utensils, link: "https://www.google.com/maps/search/?api=1&query=Oc+Hai+San+Phu+Quoc" },
        { time: "09:00", type: "activity", title: "🎡 빈원더스 (VinWonders)", note: "빈버스 17번 탑승 / 중식 포함", icon: Ticket, link: "https://goo.gl/maps/8bbtGtFxmgnND4MR8" },
        { time: "12:10", type: "transport", title: "일행 합류 (민진)", note: "택시 50분 소요", icon: MapPin },
        { time: "17:50", type: "meal", title: "석식: Tiểu Nhị Quán", note: "택시 41분 / 현지 맛집", icon: Utensils, link: "https://www.google.com/maps/search/?api=1&query=Tieu+Nhi+Quan+Phu+Quoc" },
        { time: "19:20", type: "shop", title: "롱비치 마트", note: "간식 및 필요 물품 구매", icon: DollarSign, link: "https://www.google.com/maps/search/?api=1&query=Long+Beach+Center+Phu+Quoc" },
        { time: "20:00", type: "relax", title: "마사지 (킴스파)", note: "8시 예약 / 마사지 후 샌딩 차량 이용", icon: Moon, link: "https://www.google.com/maps/search/?api=1&query=Kim+Spa+Phu+Quoc" },
      ]
    },
    {
      day: 2,
      date: "2/18 (수)",
      title: "호핑투어 & 불쇼",
      activities: [
        { time: "07:30", type: "meal", title: "조식", note: "숙소 내 식사", icon: Coffee },
        { time: "09:00", type: "transport", title: "피크타임 라운지 픽업", note: "9시 픽업 차량 탑승", icon: Bus, link: "https://maps.app.goo.gl/GaF2NVq3nN6CcwNGA" },
        { time: "10:00", type: "activity", title: "🚤 호핑 투어 (보물섬)", note: "멀미약 필수! / 스노클링 & 낚시", icon: Anchor },
        { time: "15:40", type: "relax", title: "투어 종료 & 자유시간", note: "숙소 복귀 후 휴식", icon: Sun },
        { time: "18:00", type: "meal", title: "석식: Cơm Nhà (Home Rice)", note: "도보 30분 / 가정식 백반 스타일", icon: Utensils, link: "https://www.google.com/maps/search/?api=1&query=Com+Nha+Phu+Quoc" },
        { time: "21:00", type: "activity", title: "OSCEN 비치바", note: "도보 4분 / 분위기 깡패", icon: Coffee, link: "https://www.google.com/maps/search/?api=1&query=Ocsen+Beach+Bar+Phu+Quoc" },
        { time: "22:00", type: "activity", title: "🔥 불쇼 관람", note: "비치바 하이라이트", icon: Camera },
      ]
    },
    {
      day: 3,
      date: "2/19 (목)",
      title: "그랜드월드 & 선셋 사나토",
      activities: [
        { time: "09:00", type: "sightseeing", title: "🏰 그랜드월드 탐방", note: "택시 45분 / 베트남의 베니스", icon: MapPin, link: "https://www.google.com/maps/search/?api=1&query=Grand+World+Phu+Quoc" },
        { time: "11:00", type: "transport", title: "후발대 합류 (현우/선숙 등)", note: "피크타임 픽업 예약 확인", icon: Bus },
        { time: "14:00", type: "meal", title: "중식: 반미 (Banh Mi)", note: "간단한 로컬 점심", icon: Utensils },
        { time: "15:00", type: "checkin", title: "더 카인드 빌라 체크인", note: "숙소 이동 및 짐 풀기", icon: Hotel, link: "https://www.google.com/maps/search/?api=1&query=The+Kind+Villas+Phu+Quoc" },
        { time: "16:30", type: "sightseeing", title: "🌅 선셋 사나토", note: "택시 10분 / 인생샷 명소", icon: Camera, link: "https://www.google.com/maps/search/?api=1&query=Sunset+Sanato+Phu+Quoc" },
        { time: "18:00", type: "meal", title: "석식: 껌자딘 (Cơm Gia Đình)", note: "베트남 가정식 맛집", icon: Utensils, link: "https://www.google.com/maps/search/?api=1&query=Com+Gia+Dinh+Phu+Quoc" },
        { time: "20:00", type: "shop", title: "즈엉동 야시장", note: "야식 & 기념품 구경", icon: DollarSign, link: "https://www.google.com/maps/search/?api=1&query=Phu+Quoc+Night+Market" },
      ]
    },
    {
      day: 4,
      date: "2/20 (금)",
      title: "혼똔섬 워터파크",
      activities: [
        { time: "09:00", type: "transport", title: "케이블카 탑승", note: "세계 최장 해상 케이블카", icon: MapPin, link: "https://www.google.com/maps/search/?api=1&query=Hon+Thom+Cable+Car" },
        { time: "10:30", type: "activity", title: "🌊 혼똔섬 워터파크", note: "주의: 귀걸이/목걸이 등 장신구 금지", icon: Waves, link: "https://www.google.com/maps/search/?api=1&query=Aquatopia+Water+Park" },
        { time: "16:00", type: "relax", title: "숙소 복귀 & 휴식", note: "물놀이 후 재정비", icon: Hotel },
        { time: "18:00", type: "meal", title: "석식: 해산물 파티", note: "야시장 또는 해산물 식당", icon: Utensils },
      ]
    },
    {
      day: 5,
      date: "2/21 (토)",
      title: "선셋 타운 & 휴식",
      activities: [
        { time: "10:00", type: "relax", title: "오전 자유 시간", note: "빌라 수영장 즐기기", icon: Sun },
        { time: "16:00", type: "activity", title: "🌇 선셋 타운 투어", note: "버기카 투어 / 유럽풍 거리", icon: Camera, link: "https://www.google.com/maps/search/?api=1&query=Sunset+Town+Phu+Quoc" },
        { time: "19:00", type: "shop", title: "킹콩마트 쇼핑", note: "귀국 선물 구매 (후추, 땅콩, 진주)", icon: DollarSign, link: "https://maps.app.goo.gl/Vicux11EmRU4pDpS6" },
        { time: "21:00", type: "meal", title: "마지막 밤 파티", note: "숙소에서 맥주 한잔", icon: Moon },
      ]
    },
    {
      day: 6,
      date: "2/22 (일)",
      title: "귀국",
      activities: [
        { time: "11:00", type: "checkin", title: "체크아웃", note: "짐 빠진 것 없는지 확인", icon: CheckSquare },
        { time: "14:00", type: "meal", title: "점심 식사 & 카페", note: "공항 근처 시간 보내기", icon: Coffee },
        { time: "17:15", type: "transport", title: "푸꾸옥 공항 출발", note: "비엣젯 VJ974 / 17:15 출발", icon: Plane },
        { time: "00:30", type: "transport", title: "인천공항 도착", note: "수고하셨습니다! (+1일)", icon: MapPin },
      ]
    }
  ];

  // 2. 예산 데이터 (이전 데이터 유지)
  const budgetData = [
    { category: "항공권", amount: 353926, detail: "비엣젯 왕복 (1인)" },
    { category: "숙소", amount: 241958, detail: "밸리빌리지 + 더 카인드 빌라" },
    { category: "투어비", amount: 214636, detail: "빈원더스, 호핑, 케이블카 등" },
    { category: "공금(식비)", amount: 450000, detail: "식사, 마사지, 교통비 등" },
  ];
  const totalBudget = budgetData.reduce((acc, curr) => acc + curr.amount, 0);

  // 3. 체크리스트 데이터
  const checkList = [
    { category: "필수 준비물", items: ["여권 (유효기간 6개월↑)", "동지갑 (필수!)", "샤워기 필터", "유심/eSIM"] },
    { category: "물놀이 용품", items: ["수영복/래쉬가드", "아쿠아슈즈", "방수팩", "암튜브"] },
    { category: "주의사항 & 팁", items: ["호핑투어: 멀미약 1시간 전 복용", "혼똔섬: 금속 장신구 착용 금지", "빈원더스: 셔틀버스 17번 확인", "그랩(Grab) 필수 설치"] },
  ];

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen font-sans pb-20 shadow-xl border-x border-gray-100">
      {/* Header */}
      <div className={`${tripInfo.color} text-white p-6 rounded-b-3xl shadow-lg relative overflow-hidden`}>
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-4 -translate-y-4">
          <Waves size={140} />
        </div>
        <div className="relative z-10">
            <div className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-medium mb-3 backdrop-blur-sm">
                5박 6일 가족여행
            </div>
            <h1 className="text-2xl font-bold mb-2 leading-tight">{tripInfo.title}</h1>
            <div className="flex items-center text-sm opacity-90 mb-1">
            <Calendar size={14} className="mr-2" />
            {tripInfo.dates}
            </div>
            <div className="flex items-center text-sm opacity-90">
            <MapPin size={14} className="mr-2" />
            {tripInfo.members}
            </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mt-4 px-4">
        <div className="bg-white p-1 rounded-full shadow-sm flex w-full max-w-xs border border-gray-100">
          {['schedule', 'budget', 'check'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === tab 
                  ? `${tripInfo.color} text-white shadow-md` 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {tab === 'schedule' && '일정'}
              {tab === 'budget' && '예산'}
              {tab === 'check' && '체크'}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4">
        {activeTab === 'schedule' && (
          <div className="animate-fade-in">
            {/* Day Selector */}
            <div className="flex space-x-2 overflow-x-auto pb-4 scrollbar-hide">
              {scheduleData.map((day, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedDay(index)}
                  className={`flex-shrink-0 w-16 h-18 flex flex-col items-center justify-center p-2 rounded-2xl border transition-all duration-200 ${
                    selectedDay === index
                      ? `border-transparent ${tripInfo.color} text-white shadow-md transform scale-105`
                      : 'border-gray-200 bg-white text-gray-500 hover:border-emerald-200'
                  }`}
                >
                  <div className="text-[10px] font-medium opacity-80 uppercase mb-1">Day {day.day}</div>
                  <div className="text-sm font-bold">{day.date.split('(')[0]}</div>
                  <div className="text-[10px] opacity-80">{day.date.split('(')[1].replace(')','')}</div>
                </button>
              ))}
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
              <h2 className={`text-lg font-bold ${tripInfo.textColor} mb-6 flex items-center`}>
                {scheduleData[selectedDay].title}
              </h2>
              
              <div className="space-y-8 relative pl-2">
                {/* Vertical Line */}
                <div className="absolute left-[19px] top-3 bottom-6 w-0.5 bg-gray-100 rounded-full"></div>

                {scheduleData[selectedDay].activities.map((item, idx) => (
                  <div key={idx} className="relative flex items-start z-10 group">
                    <div className={`w-10 h-10 rounded-2xl ${tripInfo.lightColor} flex items-center justify-center border-2 border-white shadow-sm mr-4 flex-shrink-0 ${tripInfo.textColor} group-hover:scale-110 transition-transform duration-200`}>
                      <item.icon size={18} />
                    </div>
                    <div className="flex-1 pt-0.5">
                      <div className="flex justify-between items-center mb-1">
                        <div className="flex items-center">
                            <span className="font-bold text-gray-800 text-base mr-2">{item.title}</span>
                            {item.link && (
                                <a 
                                    href={item.link} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-blue-500 hover:text-blue-700 bg-blue-50 p-1 rounded-md transition-colors"
                                >
                                    <ExternalLink size={14} />
                                </a>
                            )}
                        </div>
                        <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-full">{item.time}</span>
                      </div>
                      <div className="text-sm text-gray-500 bg-gray-50/80 p-3 rounded-xl border border-gray-50">
                        {item.note}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'budget' && (
          <div className="animate-fade-in space-y-4">
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-6 rounded-3xl shadow-lg text-white text-center relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-full bg-white opacity-5"></div>
              <div className="relative z-10">
                <div className="text-emerald-100 text-sm mb-1 font-medium">1인당 예상 경비</div>
                <div className="text-3xl font-bold mb-2">
                    {totalBudget.toLocaleString()}<span className="text-lg font-normal"> 원</span>
                </div>
                <div className="inline-block bg-white/20 backdrop-blur-md rounded-lg px-3 py-1 text-xs text-emerald-50">
                    총 12인 기준 약 {(totalBudget * 12 / 10000).toFixed(0)}만원
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-5 flex items-center">
                <Wallet size={18} className="mr-2 text-emerald-500"/>
                상세 내역 (1인 기준)
              </h3>
              <div className="space-y-5">
                {budgetData.map((item, idx) => (
                  <div key={idx} className="flex items-start justify-between">
                    <div className="flex items-start">
                      <div className={`w-2 h-2 rounded-full ${tripInfo.color} mt-2 mr-3`}></div>
                      <div>
                        <div className="font-semibold text-gray-700">{item.category}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{item.detail}</div>
                      </div>
                    </div>
                    <div className="font-bold text-gray-800">{item.amount.toLocaleString()}원</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-gray-100 text-xs text-center text-gray-400">
                * 엑셀 파일의 '여행경비 합계'를 기준으로 계산되었습니다.
              </div>
            </div>
          </div>
        )}

        {activeTab === 'check' && (
          <div className="animate-fade-in space-y-4">
             {checkList.map((category, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <h3 className={`font-bold text-gray-800 mb-4 flex items-center ${idx === 2 ? 'text-red-500' : ''}`}>
                  {idx === 0 && <CheckSquare size={18} className="mr-2 text-emerald-500" />}
                  {idx === 1 && <Waves size={18} className="mr-2 text-blue-500" />}
                  {idx === 2 && <ArrowRight size={18} className="mr-2 text-red-500" />}
                  {category.category}
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {category.items.map((item, i) => (
                    <div key={i} className="flex items-center text-sm text-gray-600 bg-gray-50/80 p-3 rounded-xl border border-gray-50">
                      <div className={`w-5 h-5 rounded-full border-2 ${idx === 2 ? 'border-red-200' : 'border-emerald-200'} flex items-center justify-center mr-3 bg-white`}>
                        <div className={`w-2.5 h-2.5 rounded-full ${idx === 2 ? 'bg-red-400' : 'bg-emerald-400'}`}></div>
                      </div>
                      <span className={idx === 2 ? 'font-medium text-gray-700' : ''}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TravelItinerary;