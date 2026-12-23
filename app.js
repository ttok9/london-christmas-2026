const P={lyceum:[51.511556,-0.11975],va:[51.4965,-.1722],vacafe:[51.497757,-.172119],nhm:[51.4967,-.1764],portobello:[51.5154,-.2045],home:[51.48577,-.12060],oqs:[51.50095,-.12999],bigben:[51.5007,-.1246],park:[51.5025,-.1348],palace:[51.5014,-.1419],tower:[51.5081,-.0759],borough:[51.5055,-.091],risotto:[51.50546,-.09087],bridge:[51.5055,-.0754],theatre:[51.513,-.1297],sky:[51.5113,-.0836],horizon22:[51.51437,-.08302],garden120:[51.5122,-.08085],liverpool:[51.5178,-.0823],heathrow:[51.4595,-.447],olympia:[51.4983,-.2104],merton:[51.7512,-1.2524],univ:[51.7525,-1.2520],sighs:[51.7545,-1.2537],oxfordscience:[51.75443,-1.25519],blackwell:[51.7547,-1.2543],martyrs:[51.7564,-1.258],bibury:[51.758,-1.834],notting:[51.5135,-.2036],bookshop:[51.5156655,-0.2055232],covent:[51.5118,-.1225],neal:[51.5146,-.126],piccadilly:[51.5101,-.134],southbank:[51.5065,-.1168],museum:[51.51815,-.12696],leicester:[51.5105,-.1301],mm:[51.5108,-.1308],winter:[51.5085,-.1655],burgerlobster:[51.511014,-0.1316683],gallery:[51.5089,-.1283],fortnum:[51.5083687,-0.13831],regent:[51.5128,-.1398],carnaby:[51.5139,-.1399],oxfordst:[51.5154,-.1438],englishrose:[51.4988,-.1453],daunt:[51.5154,-.2056],waterstones:[51.5097,-.1356],greenpark:[51.5038,-.143],marble:[51.5131,-.1589],chipotle:[51.51470,-.12951],clapham:[51.4642,-.1703],gatwick:[51.1537,-.1821],tesco:[51.48664,-0.11543],victoria:[51.4952,-0.1441],tescovictoria:[51.49230,-0.13925],msvictoria:[51.49495,-0.14316],vivwestwood:[51.5118325,-0.1422433],hammersmith:[51.49278,-0.22439],sevensisters:[50.74774,0.18985],brighton:[50.82333,-0.13628]};
const photoPages={marble:"Marble Arch",chipotle:"Charing Cross Road",lyceum:"Lyceum Theatre, London","va":"Victoria and Albert Museum","nhm":"Natural History Museum, London","portobello":"Portobello Road","heathrow":"Heathrow Airport","home":"Vauxhall, London","bigben":"Big Ben","park":"St James's Park","palace":"Buckingham Palace","tower":"Tower of London","borough":"Borough Market","bridge":"Tower Bridge","theatre":"Palace Theatre, London","olympia":"Kensington (Olympia) station","merton":"Merton College, Oxford","univ":"University College, Oxford","sighs":"Bridge of Sighs Oxford","oxfordscience":"History of Science Museum, Oxford","blackwell":"Blackwell UK bookshop","martyrs":"Martyrs Memorial Oxford","bibury":"Bibury","notting":"Notting Hill","covent":"Covent Garden","neal":"Neal's Yard","piccadilly":"Piccadilly Circus","southbank":"Southbank Centre","museum":"British Museum","leicester":"Leicester Square","winter":"Hyde Park Winter Wonderland","gallery":"National Gallery",fortnum:"Fortnum & Mason","greenpark":"Green Park","regent":"Regent Street","carnaby":"Carnaby Street","oxfordst":"Oxford Street","clapham":"Clapham Junction railway station","gatwick":"Gatwick Airport","victoria":"London Victoria station","sky":"Sky Garden, London","liverpool":"Liverpool Street station","englishrose":"The English Rose Cafe",hammersmith:"Hammersmith Broadway",sevensisters:"Seven Sisters, East Sussex",brighton:"Brighton"};
const photoCache=new Map();
const directPhotos={bookshop:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/The_Notting_Hill_Bookshop.jpg/960px-The_Notting_Hill_Bookshop.jpg',horizon22:'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Horizon_22_viewing_gallery.jpg/960px-Horizon_22_viewing_gallery.jpg',garden120:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/The_Garden_120_Fenchurch_Street_%281%29.jpg/1280px-The_Garden_120_Fenchurch_Street_%281%29.jpg',sighs:"https://upload.wikimedia.org/wikipedia/commons/1/12/Hertford_Bridge%2C_Oxford_%2832544126966%29.jpg",blackwell:"https://upload.wikimedia.org/wikipedia/commons/6/66/Blackwell_bookstore.jpg",martyrs:"https://upload.wikimedia.org/wikipedia/commons/4/42/Martyrs_Memorial_Oxford.jpg",southbank:"https://media.timeout.com/images/106210572/1920/1440/image.jpg",vacafe:"https://upload.wikimedia.org/wikipedia/commons/d/d1/The_Gamble_Room%2C_the_original_cafe_at_the_Victoria_and_Albert_Museum_-_geograph.org.uk_-_1578323.jpg",risotto:'https://www.turnipsboroughmarket.com/wp-content/uploads/2025/07/Risotto_prep-2-scaled.jpg.webp',waterstones:'https://upload.wikimedia.org/wikipedia/commons/2/29/Waterstone%27s%2C_Piccadilly%2C_W1.jpg',mm:'https://upload.wikimedia.org/wikipedia/commons/4/4e/Panorama_showing_the_Lego_Store_and_M%26M%27s_world_in_Leicester_Square%2C_London.jpg'};
async function loadStopPhotos(){const photos=[...document.querySelectorAll('.stop-thumb[data-photo-key]')];await Promise.all([...new Set(photos.map(el=>el.dataset.photoKey))].map(async key=>{let url=directPhotos[key]||photoCache.get(key);if(url===undefined&&photoPages[key]){try{const endpoint='https://en.wikipedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',prop:'pageimages',pithumbsize:'320',titles:photoPages[key],redirects:'1',origin:'*'});const res=await fetch(endpoint);if(!res.ok)throw Error('photo fetch failed');const json=await res.json();url=Object.values(json.query?.pages||{})[0]?.thumbnail?.source||null}catch{url=null}photoCache.set(key,url)}if(!url)return;document.querySelectorAll('.stop-thumb[data-photo-key]').forEach(el=>{if(el.dataset.photoKey!==key)return;el.onerror=()=>{el.hidden=true};el.src=url;el.hidden=false})}));}
const s=(key,name,time,desc,optional=false)=>({key,name,time,desc,optional});
const days=[
{date:'17',dow:'THU',short:'런던에 도착',title:'런던 도착 · 숙소 이동',summary:'09:25 인천 T1 출발(E19~E36 카운터 · 123 탑승구) → 베이징 다싱 환승 → 17:55 런던 히스로 T4 도착 예정. 각 공항 현지 시각.',note:'인천 T1 3층 E19~E36 카운터에서 체크인(08:05 마감)하고, 123 탑승구는 탑승동이라 셔틀트레인으로 약 15분 걸려요. 12/17~20 지하철 파업이 보류돼 숙소가 권장한 피카딜리선을 우선 이용해요. 패딩턴 경유는 지하철 운행 차질 시 대안이에요. 예상 도착 시간에 30분 여유를 두고, Vauxhall 도착 30분 전 호스트에게 카톡하세요.',stops:[s('heathrow','히스로공항 T4','17:55 도착 예정','입국심사·수하물 수령 후 Underground / Piccadilly line 표지를 따라가요.'),s('greenpark','Green Park역 · 환승','탑승 후 약 50–60분','Piccadilly line에서 내려 개찰구 밖으로 나가지 말고 Victoria line 남행(Brixton 방면)으로 환승해요.'),s('home','Vauxhall · 숙소','공항 역에서 약 65–85분','17 Harleyford Rd, London SE11 5AX · Vauxhall역에서 도보 약 3–5분. 하차 후 Nando’s Vauxhall Arches(숙소에서 도보 약 2분) 입구 앞 횡단보도를 건너 직진해 작은 CAFE OPEN 간판 앞에서 멈추고 다시 카톡하세요. 22시까지 현금 £5, 이후 £10.')]},
{date:'18',dow:'FRI',short:'왕관 보석 & 랜드마크',title:'런던 주요 명소 · 해리포터 연극',summary:'오전 Old Queen Street Cafe 커피 → 빅벤·버킹엄궁·런던탑 왕관 보석·타워브리지, 저녁 7시 해리포터 연극 관람.',note:'런던탑 관람 2시간 45분 확보 · 12:30 입장 목표. HRP 공식 달력 기준 12/18 09:00–16:30, 마지막 입장 15:00, 마지막 Yeoman Warder 투어 14:30. 타워브리지 이후 극장 이동 및 간단한 저녁 시간 확보. 왕관 보석 전시실 사진 촬영 금지. 18:30까지 Palace Theatre에 도착하세요. 공연 예매 확정 · Balcony C열 28번 · 난간 시야 제한 및 좁은 다리 공간 안내.',stops:[s('home','17 Harleyford Rd 출발','08:25–08:28','숙소에서 Vauxhall Bus Station Stop B까지 도보 약 6–7분(약 400m) → 08:36 88번 버스 탑승 → Westminster Abbey Stop W 하차(08:47) 후 도보 약 5분(08:51 도착). 88번을 놓치면 Vauxhall Bus Station에서 08:41 87번으로 08:58, 지하철(Victoria line → Circle line)로 08:59 도착이에요.'),s('oqs','Old Queen Street Cafe ☕','09:00–09:50','6 Old Queen St, Westminster, SW1H 9HP · 금요일 08:00–19:00(주방 16:00 마감) · 추천 음료: Flat White·Latte·Cappuccino £4.20, Long Black £3.80, Good & Proper Tea(English Breakfast·Earl Grey 등) £4.00, Hot Chocolate·Chai Latte·Matcha Latte £4.20, Lemon, Ginger & Honey £4.00 · Brownie Bite £1.70 · 빅벤까지 도보 약 5분'),s('bigben','빅벤 · 웨스트민스터','10:00–10:30','카페에서 도보 약 5분 · 국회의사당과 빅벤 외관 사진'),s('park','세인트제임스 파크','10:30–11:00','공원을 지나 버킹엄궁 방향 산책'),s('palace','버킹엄궁','11:00–11:25','외관 구경 후 런던탑으로 이동'),s('tower','런던탑 · Crown Jewels 💎','12:30–15:15','12:30 입장 목표 · 성인 £38(기부금 제외) · 왕관 보석 포함 · 12/18 09:00–16:30, 마지막 입장 15:00 · 회차 잔여석 확인 필요'),s('borough','버러마켓','15:45–15:55','12/18 금요일 10:00–17:00 · 무료 · 식품 매대는 재고나 준비 상황에 따라 조기 마감 가능'),{...s('risotto','Turnips · Wild Mushroom Risotto','15:55–16:25','Three Crown Square · 43 Borough Market · 금요일 10:00–17:00, 월요일 휴무 · 가격과 맛보기 제공 여부 현장 확인 · 지도 핀은 매대 구역 근사 위치'),sub:true},s('bridge','타워브리지','16:25–17:00','다리 외관 · 템스강 풍경 촬영'),s('theatre','Palace Theatre · 해리포터 연극 🎭','18:30–21:55','19:00 공연 확정 · 18:30까지 도착 · Balcony C열 28번 · £30 · 난간 시야 제한 · 공식 예매: https://nimaxtheatres.com/shows/harry-potter-cursed-child/'),s('home','Vauxhall 숙소 복귀','22:00 이후','극장에서 Vauxhall로 이동 · 운행편 확인')]},
{
  date:'19', dow:'SAT', short:'골목 & 크리스마스 마켓',
  title:'노팅힐 북샵 · 시내 관광 · 크리스마스 마켓',
  summary:'09:30 The Notting Hill Bookshop으로 시작해 노팅힐의 파스텔 골목과 포토벨로 로드 마켓 · 토요일 풀 마켓, 오후 사우스뱅크 윈터 마켓.',
  note:'The Notting Hill Bookshop은 토요일 09:00–19:00. Daunt Books 노팅힐점은 토요일 09:00–18:00. 포토벨로 로드 마켓은 토요일 풀 마켓 08:00–19:00(겨울 노점은 09:00–16:00 활발, 16:00–17:00 정리 시작)이고 크리스마스 전 마지막 대형 토요일 장이에요. 골동품 아케이드도 토요일에 열어요.',
  stops:[
    s('home','Vauxhall 출발','08:43 권장 출발 · 09:29 도착','17 Harleyford Rd에서 Vauxhall Underground까지 도보 약 5분 · 지하철 45분 · £3.00: Vauxhall Underground 08:49 Victoria line(북행) → Oxford Circus 08:57 → Central line 09:03 → Notting Hill Gate 09:12 → Exit 3 → 도보 13분 → The Notting Hill Bookshop 09:29 도착. 버스 대안(£1.85): Vauxhall Bus Station Stop A에서 2번 → Wilton St 하차 후 52번 → Portobello & Golborne Market Stop PP(도보 2분) 또는 Harleyford Rd / Durham St에서 36번 → Gloucester Terrace에서 23번 환승.'),
    s('bookshop','The Notting Hill Bookshop','09:30–09:50','13 Blenheim Cres, London W11 2EE · 토요일 09:00–19:00 · 노팅힐 북샵 · 영화 〈노팅 힐〉 속 서점의 모티브가 된 The Travel Bookshop 자리'),
    s('notting','노팅힐','09:50–10:00','북샵에서 포토벨로 로드 방향으로 도보 이동 · 파스텔 주택가를 지나 마켓으로 이동'),
    {...s('portobello','포토벨로 로드 마켓 · 토요일 풀 마켓','10:00–12:00','Portobello Road Market · 토요일 풀 마켓 08:00–19:00(겨울 노점은 09:00–16:00 활발, 16:00–17:00 정리 시작) · 크리스마스 전 마지막 대형 토요일 장 · 골동품 아케이드 약 07:00–16:00 · 무료 · 예약 불필요 · 골동품·빈티지·패션·길거리 음식까지 길 전체가 열려요 · 개별 매대 마감은 현장 확인'),sub:true},
    s('daunt','Daunt Books · 노팅힐','12:00–12:20','21 Kensington Park Road · 토요일 09:00–18:00'),
    s('notting','노팅힐 브런치','12:20–12:45','장소 선택 전 · Ladbroke Arms 피쉬앤칩스 £27 + 12.5% 서비스료(공개 메뉴) · 토요일 점심 빈자리는 현장이나 전화로 확인'),
    s('covent','코벤트가든','13:15–14:15',"크리스마스 장식 · 쇼핑 · 12:00–21:00 매 정각(1시간마다) 가짜 눈(스노우) 이벤트 진행 — 13:15–14:15 방문 시 14:00 정각 타이밍 맞추면 좋음!"),
    s('neal','닐스야드','14:15–14:50','작은 골목 · 카페'),
    s('piccadilly','피카딜리 서커스','14:50–15:10','광장과 주변 거리 산책'),
    s('waterstones','Waterstones · Piccadilly','15:10–15:45','대형 서점 구경 · 주변 Tesco도 확인'),
    s('southbank','Southbank Winter Market','16:15–17:30','11/2 개장 · 12/19 매대 11:00–22:00, 바 23:00까지 · 무료, 마켓 예약 불필요 · 12/25·12/31·1/1 휴장, 1/3부터 종료'),
    s('home','저녁 · 숙소 복귀','17:30 출발 · 18:00 전후 도착','Southbank Winter Market에서 바로 숙소로 복귀 · 저녁은 숙소 근처에서 자유롭게')
  ]
},
{
  date:'20', dow:'SUN', short:'세븐시스터즈 & 브라이튼',
  title:'세븐시스터즈 · 브라이튼',
  summary:'[솔앤비투어] 세브 투어(세븐시스터즈 + 브라이튼) · 07:30 해머스미스역 스타벅스 미팅 · 07:40 정시 출발 · ⚠️ Vauxhall 역에서는 지상 기차(National Rail)가 아닌 Underground(지하철) 입구로!',
  note:'[솔앤비투어] 세브 투어(세븐시스터즈 + 브라이튼) · 미팅 07:30 · 07:40 정시 출발 · 미팅/종료 장소: 해머스미스역(Hammersmith station) Broadway exit and cross road 출구 쪽 스타벅스(Starbucks Coffee, Unit 36, 36 Hammersmith Broadway, London W6 9YE · 일요일 06:00–20:30 영업). 투어 코스: 세븐시스터즈 120분 → 브라이튼 210분(자유시간) → 런던 귀환, 해머스미스역 약 18:00경 종료. 현장 지불: 김밥 £5(원치 않으면 제외 가능) + 수신기 비용 — 당일 아침 가이드에게 현금 또는 계좌이체. 오픈채팅방: https://open.kakao.com/o/gsu1J91i (입장 형식: 예약자명 (인원수), 예: 홍길동 (3) · 입장 후 상단 미팅안내 공지 확인). ⚠️ Vauxhall 역에서 지상 기차(National Rail)가 아닌 Underground(지하철) 입구로 들어가야 해요. 늦으면 기다리지 않으며 중간 합류는 불가능해요.',
  stops:[
    s('home','Vauxhall 숙소 출발','06:36 권장 · 06:45 일반','⚠️ Vauxhall 역에서 지상 기차(National Rail)가 아닌 Underground(지하철) 입구로 들어가야 함! 숙소에서 Vauxhall역까지 도보 약 6분. 여유 권장(지하철, 34분 · £3.10): 06:36 출발 → 07:11 도착 · Vauxhall Underground 06:42 Victoria line(Walthamstow Central 행) → Green Park 06:47 → 06:53 Piccadilly line(Heathrow Terminal 5 행) → Hammersmith 07:09 → Broadway 출구 도보 2분 → 스타벅스. 일반 권장(지하철, 35분 · £3.10): 06:45 출발 → 07:21 도착 · Vauxhall Underground 06:51 → Green Park 06:56 / 07:03 → Hammersmith 07:19 → 도보 2분. 버스 대안(44분 · £1.85): 06:29 출발 → 07:13 도착 · Harleyford Rd/Durham St 436번 06:33 → Battersea Power Station Stop W 06:40 → 211번 06:46 → Hammersmith bus station 07:12 → 도보 1분.'),
    s('hammersmith','해머스미스역 스타벅스 · 미팅','07:30 미팅 · 07:40 정시 출발','솔앤비투어 세브 투어 · 해머스미스역(Hammersmith station) Broadway exit and cross road 출구 쪽 스타벅스 · Starbucks Coffee, Unit 36, 36 Hammersmith Broadway, London W6 9YE · 일요일 06:00–20:30 영업 · 미팅 07:30, 07:40 정시 출발이라 늦으면 기다리지 않으며 중간 합류는 불가능해요. 현장 지불: 김밥 £5(원치 않으면 제외 가능) + 수신기 비용(현금 또는 계좌이체).'),
    s('sevensisters','세븐시스터즈 (Seven Sisters Cliffs)','약 120분 소요','순백의 석회암 해안절벽 세븐시스터즈 · 등대포인트·벌링갭(Birling Gap) 포인트에서 찍는 인생샷 · TV에 나왔던 바로 그 장소.'),
    s('brighton','브라이튼 (Brighton)','약 210분 소요 · 자유시간','‘영국의 니스’라 불리는 영국 남부의 대표 휴양도시 · 자유시간 액티비티 ① 브라이튼 피어(Brighton Palace Pier) — 100년 넘은 바다 위 놀이동산·오락실 & 빅 점프 ② 힙스터 골목길 — 아기자기한 카페·맛집·쇼핑 거리 ③ 로얄 파빌리온(Royal Pavilion) — 조지 4세의 로맨틱한 궁.'),
    s('home','런던 귀환 · Vauxhall 숙소 복귀','약 18:00 종료 · 18:32 전후 도착','투어는 미팅 장소였던 해머스미스역에서 약 18:00경 종료 · Hammersmith Underground(District line, Barking 행) 18:05 → Victoria 18:18 → Victoria line(Brixton 행) 18:24 → Vauxhall 18:27 → 숙소(17 Harleyford Rd) 도보 약 5분 → 18:32 전후 도착 예정(약 28분, £3.10).')
  ]
},
{date:'21',dow:'MON',short:'박물관 & 원더랜드',title:'대영박물관 · 조명 산책 · 윈터 원더랜드',summary:'09:15–09:20 출발 · 09:50–10:00 정문 도착 · 10:30–13:00 빨간바지투어 · 18:00–19:00 윈터 원더랜드 입장',note:'빨간바지 베이직 예술팩 1인 예약 완료 · 21일 대영박물관과 22일 내셔널 갤러리 합계 88,000원. Horizon 22는 14:35 도착해 여유 있게 보고, 당일권이 어렵다면 The Garden at 120으로 이동해요. 거리가 붐비면 옥스퍼드 서커스에서 지하철로 이동하세요.',stops:[
s('home','Vauxhall 출발','09:15–09:20 출발','숙소에서 Vauxhall역까지 도보 약 3–5분 · ⚠️ Vauxhall Underground(지하철) 입구로 — 지상 기차(National Rail) 아님 · 수신기 대여료 1인 £2(거스름돈 없을 수 있음 · 한화 계좌이체 가능)와 3.5mm 유선 이어폰 챙기기'),
s('museum','대영박물관 · 빨간바지투어','09:50–10:00 정문 도착 · 10:30–13:00','⚠️ 반드시 정문(Great Russell St)으로 입장 — 후문(Montague Pl)으로 가면 찾기 매우 어려워요. 보안검색 줄이 길어 미팅 30–40분 전(09:50–10:00) 도착 목표 · 단체 투어는 지각 시 기다리지 않고 중간 합류 불가. 보안검색 통과 후 정면에서 봤을 때 8개 기둥 중 좌측 맨 끝 기둥 앞에서 집합(오전 투어 10:30). 준비물: 수신기 1인 £2(거스름돈 없을 수 있음 · 한화 계좌이체 가능) · 3.5mm 유선 이어폰 필수(블루투스·C타입 불가, 현장 £3 구매 가능). 상설전 무료 · 13:00 종료 · 13:00–14:00 근처에서 점심'),
s('horizon22','Horizon 22','14:35 도착–15:50','22 Bishopsgate 58층 · 일반 무료 입장 10:00–17:00 안내 · 입구 QR 또는 아래 링크 → Walk-in tickets for today → 인원과 시간 선택 → 확인 화면 제시. 잔여분 한정이며 조기 입장은 현장 직원에게 문의. 15:30 이전 입장 목표 · 입장이 어려우면 대체 전망대로 이동.'),
{...s('garden120','The Garden at 120','14:40–15:50','Horizon 22 대신 당일 선택할 수 있는 전망대 · 120 Fenchurch Street, Fen Court 15층 야외 정원 · 무료·예약 불필요 · 겨울 평일 10:00–18:30 · 보안검색 후 입장',true),sub:true},
s('leicester','레스터 스퀘어','16:45–17:05','Skate Leicester Square 부대 마켓 · 10/31–1/3 · 12/21 마켓 10:00–22:00 · 12/25 휴장 · 마켓 구경 무료, 스케이트는 별도 유료(마지막 21:15)'),
s('regent','리젠트 스트리트','17:05–17:20','피카딜리 서커스에서 천사 조명을 따라 북쪽으로 걷기'),
s('carnaby','카나비 스트리트','17:20–17:35','카나비 거리 조명을 보며 리버티 백화점 쪽으로 이동'),
s('oxfordst','옥스퍼드 스트리트','17:35–17:50','옥스퍼드 서커스에서 해리포터 조명 구경 · 이후 서쪽으로 이동'),
s('marble','마블 아치','17:50–18:15','이동 포함 예상 시간 · 하이드 파크 쪽으로 건너 행사장 입구 표지 따라가기'),
s('winter','Hyde Park Winter Wonderland','18:30 입장 목표–22:00','구매 완료 · 입장 가능 18:00–19:00 · 대관람차 Giant Wheel 20:00–21:00 · Munich Looping과 Aeronaut Starflyer는 패스트트랙으로 시간 자유 · 총 £39.20'),
s('home','숙소 복귀','22:00 이후','휴식')]},
{date:'22',dow:'TUE',short:'점심 · 내셔널 갤러리 · 라이온 킹',title:'Burger & Lobster 점심 · 내셔널 갤러리 · 라이온 킹',summary:'12:30 Burger & Lobster 점심 · 14:00 내셔널 갤러리 무료입장 · 14:30 빨간바지투어 · 포트넘앤메이슨 · 치폴레 · 19:30 라이온 킹',note:'오늘은 점심 이후 일정만 · Burger & Lobster 점심 12:30–13:55 · 내셔널 갤러리 무료입장 14:00 예매 완료(주문번호 10902669) · 빨간바지투어 14:30 · 라이온 킹 19:30 예약 완료. 수신기 대여료 £2와 3.5mm 유선 이어폰을 챙겨요. 공연 후 숙소에서 귀국 짐 정리.',stops:[
s('home','Vauxhall 출발','12:00–12:05','Vauxhall역 → Green Park 환승 → Piccadilly line → Piccadilly Circus → 도보 약 8분 · 약 25–28분(£3.00) · 12:30 버거앤랍스터 도착'),
s('burgerlobster','Burger & Lobster · Leicester Square','12:30–13:55','10 Wardour St, W1D 6QF · 화요일 12:00–22:30 · Vauxhall에서 지하철+도보 약 25–28분(£3.00) · 버거·랍스터 롤 각 £25, 통랍스터 £40, 2인 세트 £85(서비스차지 13.5% 별도) · 내셔널 갤러리 Sainsbury Wing 입구까지 도보 약 5분(0.4km). 12:30 도착 기준 약 1시간 25분 여유롭게 식사.'),
s('gallery','내셔널 갤러리 · 무료입장 · 빨간바지투어','14:00 입장 · 14:30–17:00','내셔널 갤러리 무료입장 예매 완료 · 14:00 입장 · 주문번호 10902669 · 성인 1명 £0.00 · 입장은 새로 연 Sainsbury Wing(General Admission 입장 표지판) · 정시 도착 · 큰 가방·큰 우산은 전시실 반입 불가(클로크룸 이용) · 빨간바지투어 14:30 시작 · 14:15까지 본관을 마주 보고 중앙 기둥 8개 왼쪽 철문 앞 입장 줄에서 합류. 약 2시간 30분 · 예술팩 예약 완료 · 상설전 무료.'),
s('fortnum','포트넘앤메이슨 본점 · 홍차 기념품','17:15–17:50','181 Piccadilly, W1A 1ER · 내셔널 갤러리에서 도보 약 11분(0.8km) · 크리스마스 연장 영업 12/14–23 09:00–22:00 · 홍차 기념품 쇼핑'),
s('chipotle','치폴레 · Charing Cross Road','18:05–18:40','포트넘앤메이슨에서 도보 약 15분(1.1km) · 114–116 Charing Cross Road에서 저녁 식사 후 18:40쯤 극장으로 이동해요. 사진은 주변 거리예요.'),
s('lyceum','라이온 킹 · Lyceum Theatre','18:50 도착 목표 · 19:30–22:00','예매 완료 · Grand Circle E열 19번 · £59.20(수수료 포함). Wellington Street 입구에서 티켓 확인과 보안검색 후 착석. 인터미션 포함 약 2시간 30분.'),
s('home','숙소 복귀','22:00 출발 · 22:45 전후 도착','퇴장 혼잡 감안 · 다음 날 체크아웃 준비')]},
{date:'23',dow:'WED',short:'Tesco · 비비안 웨스트우드 · M&S · 개트윅 출발',title:'Tesco 쇼핑 · 비비안 웨스트우드 카드지갑 · 개트윅공항 출발',summary:'09:42 숙소 출발 → 09:50–10:20 Tesco Superstore(Kennington Ln) → 10:20–10:45 숙소 복귀·짐 정리·체크아웃 → Vauxhall역 → Victoria선 북행 4정거장 → 11:00–11:20 44 Conduit St 비비안 웨스트우드 카드지갑 → 11:30–11:45 London Victoria역 M&S Simply Food → 11:54 Southern 열차 → 개트윅 사우스 · 15:55 출발',note:'실제 안내문 기준 11:00 체크아웃(늦은 체크아웃 1인당 £5/시간) · 현관문을 잠그고 열쇠를 POST BOX(편지 투입구)에 넣은 뒤 증거사진 찍기 · 기내 수하물 5kg 제한 → 과자 넣을 공간을 캐리어에 남기고, 공항 도착 후 산 과자는 위탁 캐리어에 패킹 · 15:55 개트윅 출발(체크인 12:55 오픈 · 15:15 마감), 투르크메니스탄항공 · 12/24 18:20 인천 도착 예정. 경유 공항과 연결편 세부 정보는 항공권에서 확인하세요. · 💡 대안: Selfridges(400 Oxford St)는 Oxford Circus역에서 도보 8–10분 더 걸려 오늘은 시간상 빠듯해요 — 비비안 웨스트우드 44 Conduit St만 들르는 코스가 안전해요',stops:[s('home','숙소 출발 · Tesco Superstore','09:42–09:50','17 Harleyford Rd에서 Tesco Superstore(Kennington Ln, SE11 5QU)까지 도보 8분(600m) · 09:42 출발 → 09:50 도착 · Tesco Superstore 수(12/23) 06:00–00:00'),s('tesco','Tesco Superstore · Kennington Ln','09:50–10:20','Kennington Ln, London SE11 5QU · 수(12/23) 06:00 오픈 · 초콜릿·소분 과자 쇼핑 — 빈손으로 사서 캐리어에 넣기 · 10:20까지 계산 후 도보 8분 복귀'),s('home','숙소 복귀 · 짐 정리 · 체크아웃','10:20–10:45','10:20–10:28 도보 8분 복귀 · 산 과자를 캐리어에 넣고 냉장고·쓰레기 정리 · 숙소 안내문 기준 11:00 체크아웃(늦은 체크아웃 1인당 £5/시간) · 10:45 현관문을 잠그고 열쇠를 POST BOX(편지 투입구)에 넣은 뒤 증거사진 찍기 · 기내 5kg 제한 → 과자 넣을 공간을 캐리어에 남기기 · 10:50 출발 → Vauxhall Underground 도보 5분(300m)'),s('vivwestwood','비비안 웨스트우드 플래그십 · 44 Conduit St','11:00–11:20','44 Conduit St, London W1S 2YL · 수(12/23) 10:00–18:00 · Oxford Circus역 도보 약 4분 · 카드지갑 쇼핑 · 💡 Selfridges(400 Oxford St)는 Oxford Circus역에서 도보 8–10분 더 걸려 오늘은 시간상 빠듯해요 — 대안으로만'),s('msvictoria','London Victoria역 · M&S Simply Food','11:30–11:45','Oxford Circus역에서 Victoria선 남행 2정거장(약 4분) → London Victoria역 · 개찰구 전 M&S Simply Food(수 07:00–23:00 · 쇼트브레드·피스타치오 쿠키·Percy Pig 등 기념품) · 11:45까지 Southern 전용 개찰구(보통 15~19번) 이동'),s('gatwick','개트윅공항 South Terminal','12:25 도착 · 15:55 출발','개트윅 사우스 터미널 · 11:54 Southern → 12:25(31분) · 대안 12:05 Southern → 12:41(36분) · 체크인 카운터 12:55 오픈·15:15 마감이라 둘 다 충분 · 공항 도착 후 산 과자는 위탁 캐리어에 패킹(기내 5kg 제한) · 투르크메니스탄항공(온라인 체크인 불가, 카운터 직행)')]}
];

const travelLegs = {
  '17': [
    ["heathrow", "greenpark", "transit", "Piccadilly line 약 50–60분", "히스로 T4에서 Underground / Piccadilly line 표지 → 런던 시내 방면 → Green Park 하차", "운행 차질 시 Elizabeth line(철도) → Paddington → 36번 버스(New Cross Gate 방면) → Vauxhall Bus Station. 출발 전 TfL에서 정류장과 우회 여부 확인.","같은 카드 또는 기기로 승차·하차 태그"],
    ["greenpark", "home", "transit", "Victoria line + 도보 약 15–25분", "개찰구 안에서 Victoria line 남행(Brixton 방면)으로 환승 → Victoria → Pimlico → Vauxhall → 숙소(17 Harleyford Rd) 도보 약 3–5분"]
  ],
  '18': [
    ["home", "oqs", "transit", "도보 + 버스 약 22분", "17 Harleyford Rd에서 Vauxhall Bus Station Stop B까지 도보 약 6–7분(약 400m) → 08:36 88번(Dartmouth Park 방면) 탑승 → Westminster Abbey Stop W 하차(08:47) → Great Smith St → Victoria St → Storey’s Gate → Old Queen St 좌회전 도보 약 5분(08:51 도착).", "88번을 놓치면 Vauxhall Bus Station에서 08:41 87번(Aldwych 방면) → Aldwych 하차(08:53) + 도보 약 6분(08:58 도착) · Victoria line 08:41 → Victoria → Circle line → St. James’s Park + 도보 약 9분(08:59 도착)", "버스 £1.85 · 지하철 £3.10"],
    ["oqs", "bigben", "walking", "도보 약 5분", "Old Queen St → Storey’s Gate → Great George St(Parliament Square) 방향"],
    ["bigben", "park", "walking", "도보 약 8–12분", "Parliament Square를 지나 공원 동쪽으로"],
    ["park", "palace", "walking", "도보 약 8–15분", "공원 산책로에서 Buckingham Palace 방향"],
    ["palace", "tower", "transit", "District line 운행 시 약 30–45분", "버킹엄궁 → St James’s Park역 도보 → District line → Tower Hill. 12:15 입장 준비.", "Charing Cross 인근까지 도보 + 15번 버스 약 45–60분 · 버스 £1.85", "지하철 £3.00 비혼잡 / £3.10 혼잡"],
    ["tower", "borough", "walking", "도보 약 20–25분", "London Bridge를 건너 Borough Market으로"],
    ["borough", "risotto", "walking", "시장 안 도보 약 2–5분", "매대 위치는 현장 안내 확인"],
    ["risotto", "bridge", "walking", "도보 약 15–20분", "템스강 남쪽 산책로 이용"],
    ["bridge", "theatre", "transit", "District line 운행 시 약 30–45분", "타워브리지에서 Tower Hill역까지 도보 → District line → Embankment → 극장까지 도보. 18:30 도착 목표.", "Tower Hill 쪽에서 15번 버스 + 도보 약 40–60분 · 버스 £1.85", "지하철 £3.00 비혼잡 / £3.10 혼잡"],
    ["theatre", "home", "transit", "Victoria line + 도보 약 25–35분", "극장에서 Green Park역까지 도보 → Victoria line → Vauxhall.", "Trafalgar Square에서 87번 버스 + 도보 약 25–40분 · 버스 £1.85", "지하철 £3.00 · 공연 후 비혼잡 시간대"]
  ],
  '19': [
    ["home", "bookshop", "transit", "지하철 + 도보 약 45분", "08:43 숙소 출발 → Vauxhall Underground까지 도보 약 5분 → 08:49 Victoria line northbound(Walthamstow Central 방면) → Oxford Circus 08:57 → Central line westbound 09:03 → Notting Hill Gate 09:12 → Exit 3 → 도보 약 13분 → The Notting Hill Bookshop 09:29 도착.", "버스 £1.85 · Vauxhall Bus Station Stop A에서 2번 → Wilton St 하차 후 52번 → Portobello & Golborne Market Stop PP 하차 + 도보 2분 · 또는 Harleyford Rd / Durham St 정류장에서 36번 → Gloucester Terrace에서 23번 환승", "지하철 £3.00 · 버스 £1.85"],
    ["bookshop", "notting", "walking", "도보 약 4–6분", "Blenheim Crescent에서 포토벨로 로드 방향으로 이동"],
    ["notting", "portobello", "walking", "도보 약 10–15분", "Portobello Road를 따라 이동"],
    ["portobello", "daunt", "walking", "도보 약 5–12분", "마켓에서 둘러본 위치에 따라 변동"],
    ["daunt", "notting", null, "주변 식당까지 도보 약 5–15분", "브런치 장소 확정 후 조정"],
    ["notting", "covent", "transit", "Central line 운행 시 약 30–45분", "Notting Hill Gate → Tottenham Court Road → 코벤트가든까지 도보.", "94번 버스 + 도보 약 45–65분 · 버스 £1.85", "지하철 £3.00 · 주말 비혼잡 요금"],
    ["covent", "neal", "walking", "도보 약 5–8분"],
    ["neal", "piccadilly", "walking", "도보 약 10–15분"],
    ["piccadilly", "waterstones", "walking", "도보 약 2–4분"],
    ["waterstones", "southbank", "walking", "도보 약 25–35분", "Golden Jubilee Bridge를 건너 Southbank Centre로.", "지하철 Bakerloo line 운행 시 Piccadilly Circus → Waterloo + 도보 약 20–30분 · 지하철 £3.00", "도보 무료"],
    ["southbank", "home", "transit", "South Western Railway + 도보 약 20분", "Southbank Centre에서 Waterloo역 South Bank / York Road 입구까지 도보 약 5분 → South Western Railway(Vauxhall 정차 열차) 약 3–4분 → Vauxhall역에서 숙소(17 Harleyford Rd) 도보 약 3–5분", "77번 버스 Waterloo Station / York Road(Stop W) → Vauxhall Cross(Stop S) + 도보 약 5분 · 약 20–25분 · 버스 £1.85", "South Western Railway £3.00 · 주말 비혼잡 요금"]
  ],
  '20': [
    ['home','hammersmith','transit','지하철 + 도보 약 34–35분','⚠️ Vauxhall 역에서 지상 기차(National Rail)가 아닌 Underground(지하철) 입구로! 여유 권장(34분 · £3.10): 06:36 출발 → 07:11 도착 · Vauxhall Underground 06:42 Victoria line(Walthamstow Central 행) → Green Park 06:47 → 06:53 Piccadilly line(Heathrow Terminal 5 행) → Hammersmith 07:09 → Broadway 출구 도보 2분 → 스타벅스. 일반 권장(35분 · £3.10): 06:45 출발 → 07:21 도착 · Vauxhall Underground 06:51 → Green Park 06:56 / 07:03 → Hammersmith 07:19 → 도보 2분.','버스 06:29 출발 → 07:13 도착(44분 · £1.85) · Harleyford Rd/Durham St 436번 06:33 → Battersea Power Station Stop W 06:40 → 211번 06:46 → Hammersmith bus station 07:12 → 도보 1분','지하철 £3.10 · 버스 £1.85'],
    ['hammersmith','sevensisters','driving','투어 차량 약 1시간 50분','07:40 정시 출발 · 도로 상황에 따라 변동'],
    ['sevensisters','brighton','driving','투어 차량 약 50분','브라이튼 도착 후 약 210분 자유시간'],
    ['brighton','home','driving','투어 차량 약 1시간 50분 + 지하철·도보 약 30분','브라이튼에서 출발해 해머스미스역 약 18:00경 종료 → Hammersmith Underground District line → Victoria → Victoria line → Vauxhall → 숙소 도보 약 5분 (18:03 출발 기준 18:32 도착 예정 · 약 28분 · £3.10)','당일 교통 상황 확인','지하철 £3.10 예상']
  ],
  '21': [
    ["home", "museum", "transit", "지하철 + 도보 약 29분", "09:15–09:20 숙소 출발 → Vauxhall Underground(지하철 입구 · 지상 기차 아님) Victoria line 북행 → Oxford Circus 환승 → Central line 동행 1정거장 → Tottenham Court Road 하차 Exit 3 → 도보 약 7분(New Oxford St → Bainbridge St → Streatham St → Bloomsbury St → Great Russell St 정문) → 09:50–09:55 도착. ⚠️ 구글맵의 Warren Street 경유 도보 경로는 Montague Pl 후문으로 이어져요 — 따라가지 마세요!", null, "지하철 £3.00 · 약 29분"],
    ["museum", "horizon22", "transit", "Central line + 도보 약 25–35분", "13:00–14:00 점심 후 14:00 출발 · Holborn → Bank, 이후 22 Bishopsgate까지 도보", null, "지하철 £3.00 · 비혼잡 시간대"],
    ["horizon22", "garden120", "walking", "도보 약 5–7분", "The Garden at 120을 고르면 Fenchurch Street의 Fen Court로 이동", null, "도보 무료"],
    ["garden120", "leicester", "transit", "District·Circle line + 도보 약 25–35분", "어느 전망대에서든 15:50쯤 출발해 Monument → Embankment, 이후 레스터 스퀘어까지 도보 · 16:45 마켓 시작 전 도착", null, "지하철 £3.10 · 혼잡 시간대"],
    ["leicester", "regent", "walking", "도보 약 8–12분", "17:05부터 이동 시간 포함 · 피카딜리 서커스 경유"],
    ["regent", "carnaby", "walking", "도보 약 5–10분"],
    ["carnaby", "oxfordst", "walking", "도보 약 7–12분", "Oxford Circus 쪽 옥스퍼드 스트리트 기준"],
    ["oxfordst", "marble", "walking", "도보 약 20–25분", "본드 스트리트를 지나 마블 아치까지 직진", "지하철 Central line 서행 2정거장 · 도보 포함 약 10–15분 · £3.10 예상", "도보 무료"],
    ["marble", "winter", "walking", "도보 약 8–15분", "Gold 또는 Red Gate까지 현장 표지 확인 · 19:00 전 입장을 위해 바로 이동"],
    ["winter", "home", "transit", "도보 + Victoria line 약 25–40분", "출구 위치에 따라 Green Park 또는 Victoria에서 Vauxhall 방향", null, "지하철 £3.00 · 일정상 비혼잡 시간대"]
  ],
  '22': [
    ["home", "burgerlobster", "transit", "지하철 + 도보 약 25–28분", "12:00~12:05 숙소 출발 → Vauxhall역 Victoria line(Green Park 방면) → Green Park에서 Piccadilly line(Piccadilly Circus 방면) → Piccadilly Circus → Exit 4 Shaftesbury Ave → Coventry St → Wardour St → Lisle St 도보 약 8분 · 12:30 도착", null, "지하철 £3.00"],
    ["burgerlobster", "gallery", "walking", "도보 약 5분 (0.4km)", "13:55 출발 → Lisle St → Wardour St → Whitcomb St → Pall Mall E → 내셔널 갤러리 Sainsbury Wing 입구(General Admission 표지판) · 14:00 정시 입장"],

    ["gallery", "fortnum", "walking", "도보 약 11분 (0.8km)", "트래펄가 광장에서 피카딜리 방향으로 도보 이동"],
    ["fortnum", "chipotle", "walking", "도보 약 15분 (1.1km)", "피카딜리에서 Charing Cross Road를 따라 북쪽으로 이동"],
    ["chipotle", "lyceum", "walking", "도보 약 15–20분", "코벤트가든을 지나 Wellington Street로 · 18:40 출발 · 18:55 전후 극장 도착 목표"],
    ["lyceum", "home", "transit", "도보 + 지하철 약 30–45분", "Temple → Victoria → Vauxhall · 퇴장 대기 별도", null, "지하철 약 £3"]
  ],
  '23': [
    ["home", "tesco", "walking", "도보 약 8분 (600m)", "09:42 17 Harleyford Rd 출발 → Kennington Ln 방향 도보 8분(600m) → 09:50 Tesco Superstore 도착 · 수(12/23) 06:00 오픈 · 초콜릿·소분 과자 쇼핑", null, "도보 무료"],
    ["tesco", "home", "walking", "도보 약 8분 (600m)", "10:20 계산 후 숙소로 도보 8분(600m) 복귀 → 산 과자를 캐리어에 넣고 냉장고·쓰레기 정리 → 10:45 체크아웃(현관문 잠그고 열쇠 POST BOX · 증거사진)", null, "도보 무료"],
    ["home", "vivwestwood", "transit", "도보 5분 + Victoria선 4정거장 + 도보 4분 · 약 18–20분", "10:50 숙소 → Vauxhall Underground 도보 5분(300m) — ⚠️ 버스정류장 쪽 엘리베이터 고장, 캐리어가 무거우면 Wandsworth Rd 램프 입구 이용 → 10:55 Victoria line northbound(Walthamstow Central 방면) 4정거장(약 8분 · £2.80) → 11:03 Oxford Circus역 → 도보 약 4분 → 11:05 전후 44 Conduit St 비비안 웨스트우드 플래그십(11:00–11:20)", "Oxford Circus역 출구 기준 도보 약 4분(350m)", "지하철 약 £2.80"],
    ["vivwestwood", "msvictoria", "transit", "도보 4분 + Victoria선 2정거장 + 도보 3분 · 약 12–15분", "11:20 44 Conduit St 출발 → Oxford Circus역 도보 4분 → Victoria line southbound(Brixton 방면) 2정거장(약 4분 · £3.00) → London Victoria역 → 개찰구 전 M&S Simply Food로 이동 · 11:35 전후 도착", "역 안 이동 포함 약 12–15분", "지하철 약 £3.00"],
    ["msvictoria", "gatwick", "transit", "Southern 약 31분 · 11:54 → 12:25", "예매 불필요 — 컨택리스(애플페이·트래블월렛 등) 또는 오이스터 카드로 태그 후 탑승 · 11:45까지 Southern 전용 개찰구(보통 15~19번)로 이동 · 추천 11:54 Southern → 12:25 개트윅 South Terminal(31분) · 대안 12:05 Southern → 12:41(36분) · ⚠️ 13·14번 Gatwick Express 개찰구로 들어가면 £24 요금이 찍혀요 · 도착 후 항공권에 적힌 South Terminal 표지를 따라가요.", "현장 표 약 £15 · Gatwick Express 컨택리스 £24.00", "오프피크 Southern 컨택리스 약 £10.70"]
  ]
};

const strikeNotices = {
  '17': '12/17~18과 12/19~20에 예정됐던 지하철 파업은 모두 보류됐어요(12/15 RMT 발표). 히스로에서는 숙소 권장 피카딜리선을 우선 이용하세요.',
  '18': '이날 오전까지 예정됐던 지하철 파업은 보류됐어요. 출발 직전에 실시간 운행만 확인하세요.',
  '19': '이날 정오부터 예정됐던 지하철 파업은 보류됐어요. 노팅힐까지 지하철이 기본이고 2번→52번 또는 36번→23번 버스는 대안이에요.',
  '20': '이날 오전까지 예정됐던 지하철 파업은 보류됐어요. 아침 해머스미스역 미팅(07:30)은 Vauxhall에서 Underground(지하철)로 이동하고, 저녁 귀환은 당일 운행 상태를 확인하세요.'
};

function renderTravelGuide(day) {
  const notice = strikeNotices[day.date];
  return `<p>이동 시간은 예상 범위예요. 교통편 대기·환승과 혼잡에 따라 달라질 수 있어요.</p>
    <p>요금은 성인 비접촉 결제 편도 기준이에요. 버스는 같은 카드나 기기로 첫 승차 후 1시간 안에 환승하면 추가 요금이 없어요. 시내 1–2존 일일 상한은 £8.90, 버스·트램만 타면 £5.55예요.</p>
    ${notice ? `<p><strong>지하철 파업 안내</strong> ${notice}</p>
      <a href="https://www.rmt.org.uk/news/tube-strikes-suspended/" target="_blank" rel="noopener">RMT 파업 보류 발표 ↗</a> · <a href="https://tfl.gov.uk/status-updates/strikes" target="_blank" rel="noopener">TfL 파업 공지 ↗</a> · ` : ''}
    <a href="https://tfl.gov.uk/tube-dlr-overground/status/" target="_blank" rel="noopener">TfL 실시간 운행 상태 ↗</a> · <a href="https://tfl.gov.uk/fares/find-fares/single-fare-finder" target="_blank" rel="noopener">TfL 편도 요금 ↗</a> · <a href="https://tfl.gov.uk/how-to-pay/pay-as-you-go/fare-capping" target="_blank" rel="noopener">일일 상한 ↗</a>
    ${day.date === '23' ? ' · <a href="https://www.nationalrail.co.uk/" target="_blank" rel="noopener">National Rail 운행 확인 ↗</a>' : ''}`;
}


const stationPhotos = {
  vauxhall: ['vauxhall', 'Vauxhall 버스 정류장 쪽 지하철 입구 (2009)', 'Sunil060902', 'Vauxhall_tube_stn_bus_station_entrance.JPG', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'],
  southken: ['south-kensington', 'South Kensington역 외부의 Underground 표지 (2024)', 'Colin McLaughlin', 'South_Kensington_tube_station_entrance.jpg', 'CC0 1.0', 'https://creativecommons.org/publicdomain/zero/1.0/'],
  clapham: ['clapham-junction', 'Clapham Junction 승강장 전경 (2016)', 'Romazur', 'Clapham_Junction_Platforms.jpeg', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/']
};

const transitTips = {
  '17/heathrow/greenpark': ['T4 도착층에서 Underground / Piccadilly line 표지를 따라가요. Elizabeth line과는 승강장이 달라요. 런던 시내 방면 열차에 타고 Green Park에서 내려요.'],
  '17/greenpark/home': ['역 밖으로 나가지 말고 Victoria line southbound(남행), Brixton 방면 표지를 따라가요. Vauxhall에서 하차해 Bus Station 또는 National Rail 표지로 나와요. 숙소 17 Harleyford Rd까지는 도보 약 3–5분이에요.', 'vauxhall'],
  '18/home/oqs': ['08:25~08:28에 17 Harleyford Rd에서 나와 Vauxhall Bus Station Stop B까지 걸어가요(도보 약 6–7분, 약 400m). 08:36 88번(Dartmouth Park 방면)을 타고 Westminster Abbey Stop W에서 내린 뒤(08:47) Great Smith St → Victoria St → Storey’s Gate를 지나 Old Queen St로 좌회전하면 도보 약 5분이에요(08:51 도착). 88번을 놓치면 08:41 87번(Aldwych 방면)은 08:58, Victoria line → Circle line은 08:59에 도착해 09:00 시작에는 조금 늦어요.', 'vauxhall'],
  '18/oqs/bigben': ['Old Queen St에서 Storey’s Gate 방향으로 나와 Great George St를 따라 Parliament Square로 걸으면 빅벤이 보여요. 카페에서 도보 약 5분.'],
  '18/palace/tower': ['St James’s Park에서 District line eastbound. 전광판에 Tower Hill이 정차역으로 표시되는지 확인하고, 도착 후 Tower of London 표지를 따라가요.'],
  '18/bridge/theatre': ['타워브리지 북쪽에서 Tower Hill역으로 가서 District line westbound → Embankment. 도착하면 Strand / Charing Cross 쪽으로 나와 극장까지 걸어요.'],
  '18/theatre/home': ['Green Park에서 Victoria line southbound (Brixton 방향). Vauxhall에서 Bus Station 또는 National Rail 표지를 따라 지상으로 나와요.', 'vauxhall'],
  '20/home/hammersmith': ['⚠️ Vauxhall 역에서는 지상 기차(National Rail)가 아니라 Underground(지하철) 입구로 들어가야 해요. 여유 권장(지하철, 34분 · £3.10): 06:36 숙소 출발 → Vauxhall Underground 06:42 Victoria line 북행(Walthamstow Central 방향) → Green Park 06:47 → 06:53 Piccadilly line(Heathrow Terminal 5 방향) → Hammersmith 07:09 → Broadway 출구 도보 2분 → 스타벅스 07:11 도착(07:30 미팅). 일반 권장(35분 · £3.10): 06:45 출발 → Vauxhall 06:51 → Green Park 06:56 / 07:03 → Hammersmith 07:19 → 도보 2분 → 07:21 도착. 버스 대안(44분 · £1.85): 06:29 출발 → Harleyford Rd/Durham St 436번 06:33 → Battersea Power Station Stop W 06:40 → 211번 06:46 → Hammersmith bus station 07:12 → 도보 1분 → 07:13 도착.', 'vauxhall'],
  '20/brighton/home': ['투어는 미팅 장소였던 해머스미스역에 약 18:00경 종료돼요. Hammersmith Underground에서 District line(Barking 방향) → Victoria → Victoria line southbound(Brixton 방향) 2정거장 → Vauxhall → Bus Station 또는 National Rail 표지로 나와 숙소 17 Harleyford Rd까지 도보 약 5분이에요. 18:03 출발 기준 18:32 도착 예정(약 28분, £3.10).', 'vauxhall'],
  '19/home/bookshop': ['08:43 숙소(17 Harleyford Rd) 출발 · Vauxhall Underground까지 도보 약 5분 → 08:49 Victoria line northbound(Walthamstow Central 방면) → Oxford Circus 08:57 → Central line westbound 09:03 → Notting Hill Gate 09:12 → Exit 3으로 나와 도보 약 13분 → The Notting Hill Bookshop 09:29 도착이에요. 버스 대안(£1.85): Vauxhall Bus Station Stop A에서 2번 → Wilton St 하차 후 52번 → Portobello & Golborne Market Stop PP 하차 + 도보 2분, 또는 Harleyford Rd / Durham St 정류장에서 36번 → Gloucester Terrace에서 23번 환승이에요.', 'vauxhall'],
  '19/bookshop/notting': ['Blenheim Crescent에서 포토벨로 로드 방향으로 걸어가요. 도보 약 4–6분.'],
  '19/notting/covent': ['Notting Hill Gate에서 Central line eastbound → Tottenham Court Road. Charing Cross Road 방면으로 나와 코벤트가든까지 걸어요.'],
  '19/waterstones/southbank': ['지하철을 선택하면 Piccadilly Circus에서 Bakerloo line southbound → Waterloo. 역 안에서 South Bank 표지를 따라 나와요.'],
  '19/southbank/home': ['Southbank Centre에서 York Road 방향으로 걸어 Waterloo역 South Bank 입구로 들어가요. South Western Railway 전광판에서 Vauxhall 정차 열차를 확인해 Vauxhall역에서 내려 National Rail 표지 또는 Bus Station 쪽으로 나와요. 숙소 17 Harleyford Rd까지 도보 약 3–5분이에요.', 'vauxhall'],
  '21/home/museum': ['⚠️ 반드시 정문(Great Russell Street)으로 입장하세요. Google Maps가 안내하는 Warren Street 경유 도보 경로는 Montague Pl 후문으로 이어져요 — 따라가지 마세요. Vauxhall Underground(지하철 입구 · 지상 기차 아님)에서 Victoria line 북행 → Oxford Circus 환승 → Central line 동행 1정거장 → Tottenham Court Road 하차 Exit 3 → New Oxford St → Bainbridge St → Streatham St → Bloomsbury St → Great Russell St 정문까지 도보 약 7분. 09:15–09:20 출발해 09:50–09:55 도착 목표(약 29분 · £3.00).', 'vauxhall'],
  '21/museum/horizon22': ['Holborn에서 Central line eastbound → Bank. Bank에서는 Threadneedle Street / Royal Exchange 방면 표지를 보고 22 Bishopsgate로 걸어요.'],
  '21/garden120/leicester': ['Monument에서 District 또는 Circle line westbound → Embankment. Strand / Charing Cross 방면으로 나와 레스터 스퀘어까지 걸어요.'],
  '21/oxfordst/marble': ['사람이 많으면 Oxford Circus에서 Central line westbound를 타고 Bond Street를 지나 두 번째 역 Marble Arch에서 내려요. Hyde Park 방면 출구로 나가세요.'],
  '21/winter/home': ['행사장 출구에 따라 Green Park 또는 Victoria로 걸어요. Victoria line southbound (Brixton 방향)에서 Vauxhall에 내려요.', 'vauxhall'],
  '22/home/burgerlobster': ['12:00~12:05 숙소(17 Harleyford Rd)에서 나와 Vauxhall Underground(지하철 입구 · 지상 기차 아님)에서 Victoria line northbound(Green Park 방면) → Green Park에서 Piccadilly line eastbound(Piccadilly Circus 방면) → Piccadilly Circus. Exit 4 Shaftesbury Avenue로 나와 Coventry St → Wardour St → Lisle St로 걸어가요. 도보 약 8분 포함 25–28분, 12:30 도착 기준이에요.', 'vauxhall'],
  '22/burgerlobster/gallery': ['Lisle St에서 Wardour St → Whitcomb St → Pall Mall E를 지나 내셔널 갤러리 Sainsbury Wing 입구로 걸어가요. 큰 가방과 큰 우산은 전시실 반입이 안 되니 들어가며 클로크룸에 맡기세요.'],
  '22/lyceum/home': ['극장에서 Strand를 거쳐 Temple역까지 약 10분 걸어요. District 또는 Circle line westbound로 Victoria 하차 → Victoria line southbound(Brixton 방향)로 환승 → Vauxhall에서 내려 Bus Station 표지를 따라가요.', 'vauxhall'],
  '23/home/tesco': ['09:42 숙소(17 Harleyford Rd)에서 나와 Harleyford Rd를 따라 Kennington Ln 방향으로 도보 약 8분(600m) → 09:50 Tesco Superstore 도착. 수(12/23) 06:00 오픈이에요. 빈손으로 초콜릿·소분 과자를 사서 10:20까지 계산하고, 같은 길로 도보 8분 복귀해요.'],
  '23/tesco/home': ['10:20 계산 후 Kennington Ln에서 Harleyford Rd 방향으로 도보 8분(600m) 복귀해요. 산 과자를 캐리어에 넣고 냉장고·쓰레기를 정리한 뒤 10:45 체크아웃 — 현관문을 잠그고 열쇠를 POST BOX(편지 투입구)에 넣은 다음 증거사진을 찍어요. 숙소 안내문 기준 체크아웃 마감은 11:00이고, 늦으면 1인당 시간당 £5예요.'],
  '23/home/vivwestwood': ['10:50 숙소(17 Harleyford Rd)에서 Vauxhall Underground(지하철 입구 · 지상 기차 아님)까지 도보 약 5분(300m)이에요. ⚠️ Vauxhall역은 버스정류장 쪽 엘리베이터가 고장 나 계단으로만 오갈 수 있어요 — 캐리어가 무거우면 램프가 있는 Wandsworth Rd 입구를 이용하세요. 10:55 Victoria line northbound(Walthamstow Central 방면) 4정거장(약 8분 · £2.80) → 11:03 Oxford Circus역 → Argyll St → Great Marlborough St → Regent St → Conduit St로 도보 약 4분 → 44 Conduit St 비비안 웨스트우드 플래그십(11:00–11:20, 수 10:00–18:00).', 'vauxhall'],
  '23/vivwestwood/msvictoria': ['11:20 44 Conduit St에서 Oxford Circus역까지 도보 약 4분 → Victoria line southbound(Brixton 방면) 2정거장(약 4분 · £3.00) → London Victoria역. 개찰구 안으로 들어가기 전 콘코스에 있는 M&S Simply Food(수 07:00–23:00)에서 쇼트브레드·피스타치오 쿠키·Percy Pig 등 기념품을 사요. 11:45까지 Southern 전용 개찰구(보통 15~19번)로 이동해요.'],
  '23/msvictoria/gatwick': ['예매 불필요 — 컨택리스(애플페이·트래블월렛 등) 또는 오이스터 카드로 그대로 찍고 탑승해요. 오프피크 Southern 컨택리스 약 £10.70(일반 현장 표 약 £15, Gatwick Express 컨택리스 £24.00). ⚠️ Victoria역에서는 Southern 전용 개찰구(보통 15~19번)로 찍고 들어가야 £10.70만 차감돼요. 13·14번 Gatwick Express 개찰구로 들어가면 £24 요금으로 찍힐 수 있어요. 11:45까지 개찰구로 이동해 추천 11:54 Southern → 12:25 개트윅 South Terminal(31분), 대안 12:05 Southern → 12:41(36분). 도착 후 항공권에 적힌 South Terminal 표지를 따라가요.'],
};

const stopToilets = {
  '19/portobello': 'Westbourne Grove 유인 공중화장실(토 07:00–18:45, 장애인실·기저귀교환대 있음). Lonsdale Rd·Tavistock Piazza 자동 화장실은 현재 폐쇄 중.',
  '19/covent': "Jubilee Hall(Jubilee Market Hall, 20 The Building, WC2E 7PA · 매일 08:00–19:30). 메인 마켓 안 2theloo는 £1.50 유료, St Paul's Church 옆은 50p 유료.",
  '19/piccadilly': 'Piccadilly Circus 지하철역 안(Exit 1 · 토 07:00–23:00).',
  '19/waterstones': '서점 내부 무료 화장실(남녀 분리).',
  '19/southbank': 'Royal Festival Hall(Southbank Centre) 내부 화장실(토 10:00–23:00, 무료 입장 · 넓고 쾌적함).'
};

function renderStopToilet(date, key) {
  const info = stopToilets[date + '/' + key];
  if (!info) return '';
  return `<details class="transit-tip toilet-tip"><summary>🚻 무료 화장실</summary><p>${info}</p></details>`;
}

function renderTransitTip(day, from, to) {
  const tip = transitTips[day.date + '/' + from + '/' + to];
  if (!tip) return '';
  const [directions, photoKey] = tip;
  let figure = '';
  if (photoKey) {
    const [file, caption, author, source, license, licenseUrl] = stationPhotos[photoKey];
    figure = '<figure><a href="transit/' + file + '.webp" target="_blank" rel="noopener">' +
      '<img src="transit/' + file + '.webp" loading="lazy" alt="' + caption + '"></a>' +
      '<figcaption>' + caption + ' · <a href="https://commons.wikimedia.org/wiki/File:' + source +
      '">' + author + '</a> · <a href="' + licenseUrl + '">' + license + '</a> · 크기 조정</figcaption></figure>';
  }
  return '<details class="transit-tip"><summary>교통·환승 안내</summary><p>' + directions + '</p>' + figure + '</details>';
}

const transferPhotos = {
  sign: 'https://avatars.mds.yandex.net/get-vertis-journal/4080458/screenshot.663.jpg_1728915318288/orig',
  desk: 'https://image.m.dragonpass.com/uploadFile/undefined/20230202/facc1431-aac3-47c4-9f39-de6dde1078b4.png?x-oss-process=image%2Fresize%2Cm_lfit%2Cw_3840%2Cimage%2Fquality%2Cq_75',
  lounge: 'https://oss-images.dragonpass.com.cn/uploadFile/share/20240204/5af27309-1c91-4de5-b61c-78035f4114e2.jpeg'
};

function transferFigure(key, caption, credit, source) {
  return `<figure class="transfer-photo">
    <button type="button" aria-label="${caption} 확대">
      <img src="${transferPhotos[key]}" loading="lazy" referrerpolicy="no-referrer" alt="${caption}">
    </button>
    <figcaption>${caption} · <a href="${source}" target="_blank" rel="noopener">${credit} ↗</a></figcaption>
  </figure>`;
}

const icnDeparture = `
  <article class="travel-leg" aria-label="인천공항 1터미널 출국 수속">
    <span class="travel-leg-arrow" aria-hidden="true">✈</span>
    <div>
      <strong>09:25 인천 T1 → 베이징 다싱 · CZ316</strong>
      <small>체크인 카운터 <strong>E19~E36</strong> · 3층 출국장</small>
      <small>탑승구 <strong>123</strong> · 탑승동이라 셔틀트레인(약 15분) 이동</small>
      <small><strong>체크인 마감 08:05</strong>(출발 80분 전) · 보안검색대는 08:30까지 통과 목표</small>
      <details class="transit-tip">
        <summary>인천공항 수속 순서 · 카운터·탑승구 확인</summary>
        <p><strong>① 3층 출국장 E 카운터 (E19~E36)</strong><br>
          전에 안내된 H1~H18은 중국동방항공(MU) 카운터예요. 오늘 CZ316은 <strong>E19~E36</strong>이고, 3·4·5번 출입문 쪽이 가까워요. 카운터는 보통 출발 3시간 전쯤 열고, 공항 전광판에서 카운터와 탑승구를 한 번 더 확인하세요.</p>
        <p><strong>② 위탁 수하물 1개 23kg · 기내 8kg(55×40×20)</strong><br>
          짐표 끝이 LHR인지, CZ673 탑승권도 함께 받았는지 카운터에서 확인하세요. 통로석은 카운터에서 요청하세요.</p>
        <p><strong>③ 보안검색·출국심사 → 123 탑승구</strong><br>
          123번은 탑승동(Concourse)이라 출국심사 후 셔틀트레인으로 이동해요. 대기까지 합쳐 15~20분 잡으세요. 탑승구 마감은 보통 출발 20분 전(09:05)이고, 탑승구는 출발 직전에 바뀔 수 있어 안내 화면을 다시 확인하세요.</p>
        <p><strong>출국 전에 준비</strong> · 더라운지 앱에서 오늘 이용권을 발급할 수 있는지 확인하고 QR을 미리 뽑아 캡처해 두세요(중국 공항 와이파이에서 한국 앱이 느리거나 막힐 수 있어요). 여권과 CZ673 탑승권은 손에 들고 다니세요.</p>
      </details>
    </div>
  </article>`;

const daxingTransfer = `
  <article class="travel-leg" aria-label="베이징 다싱공항 국제선 환승">
    <span class="travel-leg-arrow" aria-hidden="true">✈</span>
    <div>
      <strong>10:40–14:35 · 베이징 다싱 PKX</strong>
      <small>중국 현지 시각 · 환승 3시간 55분</small>
      <small>CZ316 도착 → 2층 국제선 환승 → 3층 출국장 E구역 → 4층 남방항공 라운지</small>
      <small>라운지 11:45–13:15 · 최대 2시간 · 점심 뷔페 11:00–14:30</small>
      <small><strong>13:15 탑승구로 출발 권장</strong> · CZ673 런던행 14:35 출발</small>
      <details class="transit-tip">
        <summary>환승 표지판 · 라운지 사진 · 길 찾기</summary>
        <p><strong>인천 T1 · 09:25 출발 (한국 시각)</strong><br>
          인천 수속은 위 안내를 따라가세요. 여기서는 환승 보안검색 이후 길찾기부터예요.</p>
        <p><strong>① 2층 · International Transfer / 国际转国际</strong><br>
          내리면 국제선 환승 표지판을 따라가세요. LHR 연결 수하물은 항공사가 옮겨 줘요. 짐표가 PKX까지만 찍혔거나 탑승권이 없으면 환승 직원에게 먼저 문의하세요.</p>
        ${transferFigure('sign', 'Int’l, HK/Macao/Taiwan Transfer 표지 · 현장 화살표를 따라가세요', 'Yandex Travel', 'https://travel.yandex.ru/journal/chem-zanyatsya-vo-vremya-peresadki-v-pekine/')}
        <p><strong>② 3층 · International Departures / 国际出发</strong><br>
          2층 환승카운터에서 여권과 런던행 탑승권을 제시하고 현장 안내에 따라 서류 확인과 보안검색을 거쳐 전용 에스컬레이터로 올라가세요. 전광판에서 CZ673의 탑승구와 탑승 시각을 확인하세요.</p>
        <p><strong>③ 3층 E구역 나오자마자 오른쪽 → 4층 · 1순위 China Southern International Lounge</strong><br>
          환승 보안검색을 마치고 3층 국제선 출국장(E구역)으로 나오면 <strong>오른쪽(E80 게이트 방향)으로 약 50m</strong> → 4층으로 올라가는 에스컬레이터·엘리베이터를 타세요. 南航国际明珠休息室 / China Southern International Lounge 표지를 따라가면 돼요.</p>
        <p><strong>운영 05:00–마지막 편 · 최대 2시간</strong> · 점심 뷔페 11:00–14:30(저녁은 16:30부터) · 안마의자·수면실·샤워실·라커 · 자리가 차면 다른 VIP룸으로 안내될 수 있어요.<br>
          입장은 여권 + CZ673 탑승권 + 더라운지 이용권(QR)이에요.</p>
        ${transferFigure('desk', '접수대 · 中国南方航空 / CHINA SOUTHERN 로고 확인', 'DragonPass', 'https://www.dragonpass.com/explore/lounge/A33391/N03563')}
        ${transferFigure('lounge', '라운지 내부 · VIP LOUNGE 안내 화면', 'DragonPass', 'https://tw.dragonpass.com.cn/airport/PKX/l437400/')}
        <p lang="zh">请问，南航国际贵宾休息室怎么走？</p>
        <p>중국남방항공 국제선 라운지는 어디로 가나요?</p>
        <p><strong>④ 안 되면 3층 E구역 대안 2곳</strong><br>
          <strong>CHUM 인터내셔널 라운지(더 라운지)</strong> · 3층 E80 게이트 근처 · 06:30–22:30 · 최대 2시간 · 샤워·안마의자<br>
          <strong>이스트 퍼시픽 패신저 라운지(둥하이)</strong> · 3층 E80~E98 쪽 · 'Pay Lounge' / 'Timed Lounge' 표지 · 24시간 · 최대 3시간 · 샤워·캡슐호텔(유료)<br>
          남방항공 라운지가 만석이거나 입장이 막히면 안내 직원에게 CHUM이나 Pay Lounge 방향을 물어보세요.</p>
        <p><strong>⑤ 11:45–13:15 휴식 예상</strong><br>
          식사·샤워 가능. 13:15에 CZ673 탑승구를 다시 확인하고 출발장 안에서 바로 이동하세요. 탑승권과 전광판 안내가 우선이에요. 게이트가 멀면 더 일찍 출발하고, 환승이 늦어지면 라운지를 건너뛰세요.</p>
        <p><a href="https://csair.com/tw/zh/tourguide/airport_service/transfers/beijing/transferProcess_dx/resource/bd48301e91d4cfb3d7f1a2001dd951e3.png" target="_blank" rel="noopener">남방항공 환승 그림 ↗</a> ·
          <a href="https://www.dragonpass.com/explore/lounge/A33391/N03563" target="_blank" rel="noopener">라운지 위치·시설 ↗</a></p>
      </details>
      <details class="transit-tip">
        <summary>더라운지 QR이 안 열릴 때 · 무료 Wi-Fi</summary>
        <p><strong>출국 전 더라운지 앱에서</strong> · 오늘 이용권을 발급할 수 있는지 확인하고 QR을 미리 발급해 캡처해 두세요. 중국 현지 와이파이에서 한국 앱이 느리거나 막힐 수 있어요. 화면 캡처만으로 입장할 수 있는지는 현장 확인이 필요하니, 앱 로그인 상태도 함께 준비하세요. 여권과 CZ673 탑승권을 같이 제시해야 해요.</p>
        <p><strong>BDIA-FREE-WIFI</strong> · 공항 안내판의 이름과 대조하고 연결하세요. 인증 화면에서 여권 정보면 촬영 또는 휴대폰 인증을 선택하세요. 연결이 안 되면 공항 Wi-Fi 인증 기기를 찾아보세요.</p>
        <p lang="zh">请问，机场免费Wi-Fi认证机在哪里？</p>
        <p>공항 무료 와이파이 인증 기기는 어디에 있나요?</p>
        <p><strong>KT 초이스90 이용 시</strong> · 중국 현지망에서 기본 데이터 로밍 최대 400Kbps. 마이KT에서 요금제와 로밍 차단 여부를 확인한 뒤, 필요하면 아이폰 설정 → 셀룰러 → 셀룰러 데이터에서 KT 선택 → KT 회선의 데이터 로밍 켜기. 이용 후 끄고 영국 도착 시 데이터 회선을 영국 eSIM으로 바꾸세요.</p>
        <a href="https://english.beijing.gov.cn/latest/news/202512/t20251205_4322494.html" target="_blank" rel="noopener">공항 Wi-Fi 인증 안내 ↗</a>
      </details>
    </div>
  </article>`;

function legTransportLabel(mode, label) {
  if (mode === 'walking' || (mode == null && label.includes('도보'))) return '도보';
  if (mode === 'driving') return label.startsWith('지정 집결지까지 도보') ? '도보 + 투어 버스' : label.startsWith('투어 차량') ? '투어 차량' : '투어 버스';
  if (mode === 'transit') {
    if (label.includes('지하철 + 철도')) return '지하철 + 일반 열차';
    if (label.includes('오버그라운드')) return '오버그라운드 열차';
    if (/SWR|South Western Railway|Southern/.test(label)) return label.includes('도보') ? '일반 열차 + 도보' : '일반 열차';
    if (label.includes('버스')) return '버스';
    return label.includes('도보') ? '지하철 + 도보' : '지하철';
  }
  return '교통수단 미정';
}
function renderTravelLeg(day, index) {
  if (index === 0) return day.date === '17' ? icnDeparture + daxingTransfer : '';
  const previous = day.stops[index - 1];
  const current = day.stops[index];
  const leg = travelLegs[day.date]?.find(([from, to]) => from === previous.key && to === current.key);
  if (!leg) return '';
  const [, , mode, label, detail, alternative, fare] = leg;
  const place = stop => encodeURIComponent(mapPlaces[stop.key] || stop.name + ', London, UK');
  const link = mode ? `<a href="https://www.google.com/maps/dir/?api=1&origin=${place(previous)}&destination=${place(current)}&travelmode=${mode}" target="_blank" rel="noopener" aria-label="${previous.name}에서 ${current.name}까지 길찾기">길찾기 ↗</a>` : '';
  return `<div class="travel-leg"><span class="travel-leg-arrow" aria-hidden="true">↓</span><div><small class="travel-leg-mode"><strong>교통수단</strong> · ${legTransportLabel(mode, label)}</small><strong>${label}</strong>${fare ? `<small><strong>요금</strong> · ${fare}</small>` : ''}${detail ? `<small>${detail}</small>` : ''}${alternative ? `<small>대안 · ${alternative}</small>` : ''}${renderTransitTip(day, previous.key, current.key)}</div>${link}</div>`;
}
const $=id=>document.getElementById(id);
const stopNumber=(stops,n)=>{const main=stops.slice(0,n+1).filter(x=>!x.sub).length;return stops[n].sub?`${main}-${stops.slice(0,n+1).reverse().findIndex(x=>!x.sub)}`:String(main)};
const mapPlaces={lyceum:"Lyceum Theatre, 21 Wellington Street, London WC2E 7RQ",va:'Victoria and Albert Museum, Cromwell Road, London SW7 2RL',vacafe:'V&A Main Café, Victoria and Albert Museum, Cromwell Road, London SW7 2RL',nhm:'Natural History Museum, Cromwell Road, London SW7 5BD, UK',portobello:'Portobello Road Market, London W11 1LJ, UK',
home:'17 Harleyford Rd, London SE11 5AX, UK',oqs:'Old Queen Street Cafe, 6 Old Queen Street, London SW1H 9HP, UK',bigben:'Big Ben, Westminster, London, UK',park:"St James's Park, London, UK",palace:'Buckingham Palace, London, UK',tower:'Tower of London, London, UK',borough:'Borough Market, London, UK',risotto:'Turnips, 43 Borough Market, Three Crown Square, London SE1 9AH, UK',bridge:'Tower Bridge, London, UK',theatre:'Palace Theatre, 113 Shaftesbury Avenue, London, UK',heathrow:'Heathrow Terminal 4, London, UK',olympia:'Kensington (Olympia) Rail Station, London, UK',merton:'Merton College, Oxford, UK',univ:'University College, High Street, Oxford, UK',sighs:'Bridge of Sighs, Oxford, UK',oxfordscience:'History of Science Museum, Broad Street, Oxford OX1 3AZ, UK',blackwell:'Blackwell’s Bookshop, Oxford, UK',martyrs:'Martyrs Memorial, Oxford, UK',bibury:'Bibury, Cotswolds, UK',notting:'Notting Hill, London, UK',bookshop:'The Notting Hill Bookshop, 13 Blenheim Crescent, London W11 2EE, UK',covent:'Covent Garden, London, UK',neal:"Neal's Yard, London, UK",piccadilly:'Piccadilly Circus, London, UK',southbank:'Southbank Centre Winter Market, London, UK',museum:'51.51815, -0.12696',leicester:'Leicester Square, London, UK',mm:"M&M's World London, Leicester Square, UK",winter:'Hyde Park Winter Wonderland, London, UK',burgerlobster:'Burger & Lobster Leicester Square, 10 Wardour St, London W1D 6QF, UK',gallery:'The National Gallery, Trafalgar Square, London, UK',fortnum:'Fortnum & Mason, 181 Piccadilly, London W1A 1ER, UK',regent:'Regent Street, London, UK',carnaby:'Carnaby Street, London, UK',marble:'Marble Arch, London, UK',oxfordst:'Oxford Circus, London, UK',englishrose:'The English Rose Cafe and Tea Shop, 4 Lower Grosvenor Place, London SW1W 0EJ, UK',daunt:'Daunt Books, 21 Kensington Park Road, London, UK',waterstones:'Waterstones Piccadilly, 203 Piccadilly, London, UK',greenpark:'Green Park Underground Station, London, UK',chipotle:'Chipotle Mexican Grill, 114-116 Charing Cross Road, London, UK',clapham:'Clapham Junction Station, London, UK',gatwick:'Gatwick Airport, UK',tesco:'Tesco Superstore, Kennington Ln, London SE11 5QU, UK',victoria:'London Victoria Station, Victoria Street, London SW1E 5ND, UK',tescovictoria:'Tesco Express, 18-28 Warwick Way, London SW1V 1RX, UK',msvictoria:'M&S Simply Food, Victoria Mainline Station, London SW1V 1JU, UK',vivwestwood:'Vivienne Westwood Flagship, 44 Conduit St, London W1S 2YL, UK',sky:'Sky Garden Entrance, 1 Sky Garden Walk, London EC3M 8AF, UK',horizon22:'Horizon 22, 22 Bishopsgate, London EC2N 4BQ, UK',garden120:'The Garden at 120, 120 Fenchurch Street, London EC3M 5BA, UK',liverpool:'Liverpool Street Station, London, UK',hammersmith:'Starbucks Coffee, Unit 36, 36 Hammersmith Broadway, London W6 9YE',sevensisters:'Seven Sisters, Eastbourne BN20 0AB, UK',brighton:'Brighton, UK'};
const stopSources = {
  tesco: [['매장 안내·영업시간', 'https://www.tesco.com/store-locator/london/kennington-lane']],
  victoria: [['London Victoria 실시간 출발', 'https://www.nationalrail.co.uk/live-trains/departures/london-victoria/']],
  tescovictoria: [['매장 안내·영업시간', 'https://www.tesco.com/store-locator/london/tesco-stores-ltd-06d1c188-03b6-4ba7-b4d6-3d03556d90dc']],
  msvictoria: [['Victoria역 M&S Simply Food', 'https://www.marksandspencer.com/stores/london-victoria-east-simply-food-7579'], ['London Victoria 실시간 출발', 'https://www.nationalrail.co.uk/live-trains/departures/london-victoria/']],
  vivwestwood: [['44 Conduit St 매장 안내·영업시간', 'https://www.viviennewestwood.com/en-gb/storedetails/?storeID=London-Flagship-44-Conduit']],
  heathrow: [['TfL 파업 안내', 'https://tfl.gov.uk/status-updates/strikes'], ['히스로 엘리자베스선 요금·운행', 'https://www.londonairports.uk/heathrow/elizabeth-line']],
  paddington: [['36번 노선·정류장', 'https://tfl.gov.uk/bus/route/36'], ['TfL 편도 요금 찾기', 'https://tfl.gov.uk/fares/find-fares/single-fare-finder'], ['택시 요금표(4마일 £23–32)', 'https://tfl.gov.uk/how-to-pay/check-travel-costs/taxi-fares'], ['패딩턴 실시간 출발', 'https://www.nationalrail.co.uk/live-trains/departures/paddington/']],
  oxfordscience: [
    ['박물관 공식 운영·입장 안내', 'https://www.hsm.ox.ac.uk/plan-your-visit'],
    ['아인슈타인 칠판 공식 해설', 'https://www.hsm.ox.ac.uk/blackboard-used-by-albert-einstein']
  ],
  lyceum: [

    ['공연 공식 안내', 'https://www.thelionking.co.uk/']
  ],
  burgerlobster: [['지점 안내·영업시간', 'https://www.burgerandlobster.com/locations/london/leicester-square/'], ['메뉴·가격', 'https://www.burgerandlobster.com/locations/london/leicester-square/menu/']],
  gallery: [
    ['빨간바지 · 내셔널 갤러리 투어', 'https://experiences.myrealtrip.com/products/3427263'],
    ['무료 한국어 오디오 가이드', 'https://www.nationalgallery.org.uk/visiting/audio-guides']
  ],
  horizon22: [
    ['당일권 · Walk-in tickets for today', 'https://horizon22.co.uk/qr'],
    ['공식 무료권 예매', 'https://horizon22.co.uk/book'],
    ['운영시간·입구 안내', 'https://horizon22.co.uk/visit'],
    ['일몰 시각', 'https://www.timeanddate.com/sun/uk/london?month=12&year=2026'],
    ['Horizon 22에서 레스터 스퀘어로 바로 이동', 'https://www.google.com/maps/dir/?api=1&origin=Horizon%2022%2C%20London&destination=Leicester%20Square%2C%20London&travelmode=transit'],
    ['사진 The wub · CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Horizon_22_viewing_gallery.jpg']
  ],
  garden120: [
    ['공식 운영시간·입장 안내', 'https://fen-court.com/faqs/'],
    ['대영박물관에서 The Garden at 120으로 바로 이동', 'https://www.google.com/maps/dir/?api=1&origin=British%20Museum%2C%20London&destination=The%20Garden%20at%20120%2C%20London&travelmode=transit'],
    ['사진 AndyScott · CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:The_Garden_120_Fenchurch_Street_(1).jpg']
  ],
  sighs: [["사진 Peter Trimming · CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Hertford_Bridge,_Oxford_(32544126966).jpg"]],
  blackwell: [["사진 Soham Banerjee · CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Blackwell_bookstore.jpg"]],
  martyrs: [["사진 Nikos D. Karabelas · CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Martyrs_Memorial_Oxford.jpg"]],
  clapham: [['실시간 출발 전광판','https://www.nationalrail.co.uk/live-trains/departures/clapham-junction/']],
  chipotle: [['지점 운영시간', 'https://locations.chipotle.co.uk/london/114-116-charing-cross-road']],
  hammersmith: [['스타벅스 해머스미스 브로드웨이 위치 · Google Maps', 'https://maps.google.com/?cid=9546835269600985953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA'], ['세브 투어 오픈채팅방', 'https://open.kakao.com/o/gsu1J91i']],
  oqs: [['공식 음료 메뉴·가격', 'https://oldqueenstreet.com/drinks-menu/'], ['카페 안내·영업시간', 'https://oldqueenstreet.com/'], ['카페에서 빅벤까지 도보 길찾기', 'https://www.google.com/maps/dir/?api=1&origin=Old%20Queen%20Street%20Cafe%2C%20London&destination=Big%20Ben%2C%20London&travelmode=walking']],
  tower: [['입장권 가격·예매', 'https://www.hrp.org.uk/tower-of-london/visit/tickets-and-prices/'], ['개장·마감', 'https://www.hrp.org.uk/tower-of-london/visit/opening-and-closing-times/?selectedDate=2026-12-18']],
  borough: [['연말 공식 운영시간', 'https://boroughmarket.org.uk/events/bank-holiday-opening-times/']],
  risotto: [['Turnips 공식 메뉴·운영시간 · 사진 © Kim Lightbody', 'https://www.turnipsboroughmarket.com/turnips-market/wild-mushroom-risotto/']],
  univ: [['칼리지 안내', 'https://www.univ.ox.ac.uk/about/history/']],
  bookshop: [['The Notting Hill Bookshop · Google Maps', 'https://maps.google.com/?cid=12350148047283049266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA'], ['공식 홈페이지', 'https://www.thenottinghillbookshop.co.uk/'], ['사진 Sanshiro KUBOTA · CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:The_Notting_Hill_Bookshop.jpg']],
  daunt: [['서점 공식 운영시간', 'https://dauntbooks.co.uk/shops/notting-hill/'], ["서점 사진 · Slightly Foxed","https://foxedquarterly.com/bookshop-of-the-quarter-autumn-2025-daunt-books-notting-hill/"]],
  southbank: [['Southbank Centre 공식 마켓 안내', 'https://www.southbankcentre.co.uk/activity/winter-market/'], ["마켓 참고 사진 · Time Out","https://www.timeout.com/london/shopping/christmas-markets-and-fairs-in-london"]],
  leicester: [['공식 마켓·스케이트 안내', 'https://skateleicestersquare.co.uk/about/']],
  waterstones: [['사진 Ewan-M · CC BY-SA 2.0', "https://commons.wikimedia.org/wiki/File:Waterstone's,_Piccadilly,_W1.jpg"]],
  mm: [['사진 Ed6767 · CC BY-SA 4.0', "https://commons.wikimedia.org/wiki/File:Panorama_showing_the_Lego_Store_and_M%26M's_world_in_Leicester_Square,_London.jpg"]]
};

function meetingInfo(date, key) {
  const photo = (file, caption) => `<figure class="transfer-photo">
    <button type="button"><img loading="lazy" src="transit/${file}.jpg" alt="${caption}"></button>
    <figcaption>${caption}</figcaption>
  </figure>`;
  if (date === '17' && key === 'home') {
    return `<details class="transit-tip">
      <summary>숙소 안내 · 만나는 장소와 찾아가는 길 · 체크인</summary>
      <p><strong>숙소 주소</strong> · 17 Harleyford Rd, London SE11 5AX · Vauxhall역에서 도보 약 3–5분 → <a href="https://www.google.com/maps/search/?api=1&query=17+Harleyford+Rd+London+SE11+5AX" target="_blank" rel="noopener">숙소 위치 열기 ↗</a></p>
      <p><strong>만나는 장소</strong> · 호스트 안내대로 Nando’s Vauxhall Arch (숙소에서 도보 약 2분, 복스홀역 근처 난도스 치킨 가게 앞). 구글맵에서 “Nandors Vauxhall Arch”로 검색 → <a href="https://www.google.com/maps/search/?api=1&query=Nandos+Vauxhall+Arches+London" target="_blank" rel="noopener">난도스 입구 찾기 ↗</a></p>
      ${photo('nandos', '① 숙소 안내 카드 · 만나는 장소와 공항별 교통')}
      ${photo('cafe-open', '② 난도스 출입구 앞 건널목을 건너 직진 → CAFE OPEN 간판 앞에서 멈춤')}
      <p><strong>찾아가는 길</strong> · 난도스 치킨 출입구 앞 건널목을 건너서 안내 사진의 건물 쪽으로 직진하세요. 이동 전면에 ‘CAFE OPEN’ 간판이 작게 보이고, <strong>간판 도착 후 카톡</strong>을 보내면 돼요. 간판을 지나가지 마세요.</p>
      <p><strong>히스로 공항</strong> · 12/17 파업이 보류되어 <strong>Piccadilly line → Green Park → Victoria line 남행(Brixton 방면) → Vauxhall</strong>을 우선 이용하세요. Elizabeth line + 패딩턴 경유는 지하철 운행 차질 시 대안이에요.</p>
      <p><strong>개트윅 공항</strong> · 런던브릿지역으로는 가지 마세요. Clapham Junction에서 내려 환승해 Vauxhall역 또는 Victoria역으로 오세요.</p>
      <p><strong>도착 시간</strong> · 항공편 도착 시각 + 연락·수하물 시간에 <strong>30분을 더해서</strong> 계산하세요. 복솔역 도착 30분 전에 호스트에게 카톡으로 알려 주세요.</p>
      <p><strong>기억할 점</strong> · 런던 지하철은 일부 구간에서 와이파이가 되지 않아요. 런던은 핸드폰 도난이 많으니 손에 든 폰을 조심하세요. 카톡이 너무 늦은 밤에 도착해 체크인이 어려우면 다음 날 오세요.</p>
      <p><strong>체크인 요금</strong> · 1인당 현금 결제, 짐 보관도 같은 요금</p>
      <p>B 조기 09:00–13:00 £5 (취침·샤워·세면 가능)<br>C 레이트 18:00–22:00 £5<br>D 22:00 이후 £10</p>
      <p>수건 지참 또는 대여 가능. 지연되면 미리 호스트에게 알려요.</p>
    </details>`;
  }
  if (date === '20' && key === 'hammersmith') {
    return `<details class="transit-tip">
      <summary>솔앤비투어 세브 투어 미팅 안내 · 07:30</summary>
      <p><strong>미팅 07:30 · 07:40 정시 출발</strong> · <strong>해머스미스역(Hammersmith station) Broadway exit and cross road 출구 쪽 스타벅스</strong> · Starbucks Coffee, Unit 36, 36 Hammersmith Broadway, London W6 9YE · 일요일 06:00–20:30 영업 · <a href="https://maps.google.com/?cid=9546835269600985953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA" target="_blank" rel="noopener">스타벅스 위치 열기 ↗</a></p>
      <p><strong>오픈채팅방</strong> · <a href="https://open.kakao.com/o/gsu1J91i" target="_blank" rel="noopener">https://open.kakao.com/o/gsu1J91i</a> · 입장 형식: 예약자명 (인원수), 예: 홍길동 (3) · 입장 후 상단의 미팅안내 공지를 꼭 읽어 주세요.</p>
      <p><strong>현장 지불</strong> · 김밥 £5(원치 않으면 제외 가능) + 수신기 비용 — 당일 아침 가이드에게 현금 또는 계좌이체로 지불해요.</p>
      <p>07:40 정시 출발이라 늦으면 기다리지 않으며 중간 합류는 불가능해요. 해머스미스역 Broadway 출구로 나와 길 건너편 스타벅스를 찾으세요. 투어는 미팅 장소였던 해머스미스역에 약 18:00경 종료돼요.</p>
    </details>`;
  }
  if (key !== 'museum' && key !== 'gallery') return '';
  if (key === 'museum') {
    return `<details class="transit-tip">
      <summary>빨간바지투어 정문 집결 · 준비물</summary>
      ${photo('british', '정문 보안검색 후 8개 기둥 중 좌측 맨 끝 기둥 앞 · 10:30')}
      <p><strong>⚠️ 반드시 정문(Great Russell St)으로 입장</strong> · 후문(Montague Pl)으로 가면 찾기 매우 어려워요. 보안검색 줄이 상당히 길어 미팅 30–40분 전(09:50–10:00)에 도착하세요. 단체 투어 특성상 지각 시 기다리지 않고 중간 합류는 불가능해요.</p>
      <p><strong>미팅 장소</strong> · 정문 보안검색 통과 후, 정면에서 봤을 때 8개의 기둥 중 좌측 맨 끝 기둥 앞 · 오전 투어 10:30.</p>
      <p><strong>준비물</strong> · 수신기 대여료 1인 £2(거스름돈이 없을 수 있음, 한화 계좌이체 가능) · 3.5mm 유선 이어폰 필수(블루투스·C타입 불가, 현장에서 £3 구매 가능).</p>
    </details>`;
  }
  return `<details class="transit-tip">
    <summary>빨간바지투어 집결 사진 · 준비물</summary>
    ${photo('gallery', '중앙 기둥 왼쪽 철문 앞 입장 줄 · 14:30')}
    <p><strong>입장</strong> · 새로 연 <strong>Sainsbury Wing</strong> 입구로 들어가요. General Admission 입장객 표지판을 따라가세요. 큰 가방과 큰 우산은 전시실 반입이 안 되며, 들어가는 길에 있는 클로크룸을 이용할 수 있어요.</p>
    <p>수신기 현장 대여 £2 · 3.5mm 유선 이어폰 지참. 블루투스와 아이폰 전용 단자는 사용할 수 없어요. 미지참 시 현장 구매 £3.</p>
  </details>`;
}

function renderStopSources(stop) {
  return (stopSources[stop.key] || []).map(([label, url]) =>
    ` · <a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`).join('');
}

const searchURL=st=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapPlaces[st.key]||st.name+', London, UK');
let map,group,route,traveler,markers=[],dayIndex=1,position=0,playing=false,raf,last=0,active=-1;
if(window.L){map=L.map('map',{zoomControl:false,scrollWheelZoom:true}).setView([51.507,-.12],12);L.control.zoom({position:'bottomright'}).addTo(map);const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);let errors=0;tiles.on('tileerror',()=>{if(++errors===4){$('progressText').textContent='지도를 불러오지 못했어요. 연결을 확인해 주세요.'}});group=L.layerGroup().addTo(map)}else{$('map').innerHTML='<p style="padding:90px 30px">지도 라이브러리를 불러오지 못했어요. 시간표와 구글맵 링크를 이용해 주세요.</p>';$('play').disabled=true;$('fit').disabled=true}
const icon=(n,optional,selected=false)=>L.divIcon({className:'',html:`<div class="pin ${optional?'optional':''} ${selected?'active':''}" style="width:28px;height:28px">${n}</div>`,iconSize:[28,28],iconAnchor:[14,14]});
$('days').innerHTML=days.map((d,i)=>`<button data-day="${i}" aria-pressed="false"><strong>12.${d.date}</strong><small>${d.dow}</small><span>${d.short}</span></button>`).join('');
$('days').addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(b)selectDay(+b.dataset.day)});
function fit(){if(map)map.fitBounds(days[dayIndex].stops.map(s=>P[s.key]),{paddingTopLeft:[45,75],paddingBottomRight:[45,150],maxZoom:14,animate:!matchMedia('(prefers-reduced-motion: reduce)').matches})}
function stop(){playing=false;cancelAnimationFrame(raf);$('play').textContent='▶';$('play').setAttribute('aria-label','동선 재생')}
function selectDay(i){stop();dayIndex=i;position=0;active=-1;const d=days[i];document.querySelectorAll('[data-day]').forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',String(i===j))});$('daylabel').textContent=`DAY ${String(i+1).padStart(2,'0')} / DECEMBER ${d.date}`;$('title').textContent=d.title;$('summary').textContent=d.summary;$('note').textContent=d.note;$('travelGuide').innerHTML=renderTravelGuide(d);$('timeline').innerHTML=d.stops.map((st,n)=>`${renderTravelLeg(d,n)}<article class="stop" data-stop="${n}"><span class="num">${stopNumber(d.stops,n)}</span><button data-focus="${n}"><img class="stop-thumb" data-photo-key="${st.key}" alt="" loading="lazy" hidden><time>${st.time}</time><h3>${st.name}</h3><p>${st.desc}</p></button><a href="${searchURL(st)}" target="_blank" rel="noopener">구글맵에서 보기 ↗</a>${renderStopSources(st)}${meetingInfo(d.date,st.key)}${st.key==='portobello'?` · <a href="https://www.visitportobello.com/visit/opening-times" target="_blank" rel="noopener">포토벨로 마켓 운영시간 안내 ↗</a>`:''}${st.key==='va'?` · <a href="https://www.vam.ac.uk/south-kensington/visit" target="_blank" rel="noopener">V&A 방문 안내 ↗</a>`:''}${st.key==='vacafe'?` · <a href="https://www.vam.ac.uk/info/va-cafe" target="_blank" rel="noopener">공식 카페 메뉴 안내 ↗</a><br><small>Gamble Room 사진 <a href="https://commons.wikimedia.org/wiki/File:The_Gamble_Room,_the_original_cafe_at_the_Victoria_and_Albert_Museum_-_geograph.org.uk_-_1578323.jpg" target="_blank" rel="noopener">tristan forward</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener">CC BY-SA 2.0</a></small>`:''}${st.key==='nhm'?` · <a href="https://ticketing.nhm.ac.uk/events/GENAD-ADM" target="_blank" rel="noopener">자연사박물관 입장권 안내 ↗</a>`:st.key==='winter'?` · <a href="https://hydeparkwinterwonderland.com/tickets-guide/" target="_blank" rel="noopener">입장권·운영시간 ↗</a>`:''}${st.key==='theatre'?` · <a href="https://nimaxtheatres.com/shows/harry-potter-cursed-child/" target="_blank" rel="noopener">공식 예매 사이트 ↗</a>`:''}${d.date==='21'&&st.key==='museum'?` · <a href="https://experiences.myrealtrip.com/products/3427264" target="_blank" rel="noopener">예약한 도슨트 상품 보기 ↗</a>`:''}${d.date==='19'&&st.key==='notting'&&st.time==='12:20–12:45'?` · <a href="https://www.ladbrokearms.com/menus" target="_blank" rel="noopener">펍 메뉴 ↗</a>`:''}${renderStopToilet(d.date,st.key)}${placeGuides[st.key]?`<details class="self-guide"><summary>📖 현장 가이드 보기 <span>· 장소 해설</span></summary><div class="guide-body"><p class="guide-intro">현장에서 읽는 장소 해설</p>${placeGuides[st.key].map((p,j)=>p.startsWith("【스포일러")?`<details class="guide-spoiler"><summary>⚠️ 결말 스포일러 보기</summary><p>${p.replace(/^【[^】]+】\s*/,"")}</p></details>`:`<p class="guide-paragraph">${p.replace(/^【[^】]+】\s*/,"")}</p>`).join('')}</div></details>`:''}</article>`).join('');loadStopPhotos();document.querySelector('aside').scrollTop=0;if(map){group.clearLayers();const coords=d.stops.map(st=>P[st.key]);L.polyline(coords,{color:'#637b67',weight:3,opacity:.65,dashArray:'5 9'}).addTo(group);route=L.polyline([],{color:'#af513b',weight:4,opacity:.8}).addTo(group);markers=d.stops.map((st,n)=>L.marker(P[st.key],{icon:icon(stopNumber(d.stops,n),st.optional),title:st.name,zIndexOffset:st.sub?100:0}).addTo(group).on('click',()=>focusStop(n)));traveler=L.marker(coords[0],{icon:L.divIcon({className:'traveler',iconSize:[16,16],iconAnchor:[8,8]}),interactive:false,zIndexOffset:1000}).addTo(group);fit()}update(0);$('now').textContent='오늘의 동선 미리보기';$('progressText').textContent='재생하면 여행 순서대로 이동해요'}
function update(p){position=p;const sts=days[dayIndex].stops;const idx=Math.min(Math.floor(p),sts.length-1),fraction=p-idx;if(map){const a=P[sts[idx].key],b=P[sts[Math.min(idx+1,sts.length-1)].key];const pt=[a[0]+(b[0]-a[0])*fraction,a[1]+(b[1]-a[1])*fraction];traveler.setLatLng(pt);route.setLatLngs([...sts.slice(0,idx+1).map(st=>P[st.key]),pt])}$('seek').value=String(p/(sts.length-1)*100);if(active!==idx){active=idx;document.querySelectorAll('.stop').forEach((el,n)=>el.classList.toggle('selected',idx===n));markers.forEach((m,n)=>m.setIcon(icon(stopNumber(sts,n),sts[n].optional,idx===n)));$('now').textContent=`${stopNumber(sts,idx)}. ${sts[idx].name}`;$('progressText').textContent=`${sts[idx].time} · ${idx+1} / ${sts.length} 장소`;if(playing){const el=document.querySelector(`[data-stop="${idx}"]`),aside=document.querySelector('aside');aside.scrollTo({top:el.offsetTop-aside.offsetTop-20,behavior:'smooth'})}}}
function focusStop(n){stop();update(n);if(map){const st=days[dayIndex].stops[n];map.panTo(P[st.key]);L.popup().setLatLng(P[st.key]).setContent(`<strong>${st.name}</strong><br>${st.time}<br><a href="${searchURL(st)}" target="_blank" rel="noopener">구글맵 열기 ↗</a>`).openOn(map)}}
const photoViewer=$('photoViewer');const photoViewerImage=$('photoViewerImage');let photoRequestId=0;
$('timeline').addEventListener('click',async e=>{
 const photoButton = e.target.closest('.transfer-photo button');
 if (photoButton) {
   const photo = photoButton.querySelector('img');
   if (!photo.naturalWidth) return;
   photoRequestId++;
   photoViewerImage.src = photo.src;
   photoViewerImage.alt = photo.alt;
   photoViewer.showModal();
   return;
 }
 const thumb=e.target.closest('.stop-thumb');
 if(!thumb||thumb.hidden||!thumb.src)return;
 e.preventDefault();e.stopImmediatePropagation();
 const requestId=++photoRequestId;
 photoViewerImage.src=thumb.src;
 photoViewerImage.alt=thumb.closest('.stop')?.querySelector('h3')?.textContent||'여행 장소 사진';
 photoViewer.showModal();
 if(directPhotos[thumb.dataset.photoKey])return;
 try{
  const endpoint='https://en.wikipedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',prop:'pageimages',pithumbsize:'1200',titles:photoPages[thumb.dataset.photoKey],origin:'*'});
  const response=await fetch(endpoint);if(!response.ok)throw Error('image request failed');
  const json=await response.json();
  const large=Object.values(json.query?.pages||{})[0]?.thumbnail?.source;
  if(large&&requestId===photoRequestId&&photoViewer.open)photoViewerImage.src=large;
 }catch{}
},true);
photoViewer.addEventListener('click',e=>{if(e.target===photoViewer||e.target===photoViewerImage)photoViewer.close()});
photoViewer.addEventListener('close',()=>{photoRequestId++});
$('timeline').addEventListener('click',e=>{const b=e.target.closest('[data-focus]');if(b)focusStop(+b.dataset.focus)});
function tick(t){if(!playing)return;if(last)update(Math.min(days[dayIndex].stops.length-1,position+(t-last)/3000*Number($('speed').value)));last=t;if(position>=days[dayIndex].stops.length-1){stop();$('progressText').textContent='오늘의 여행 끝 · 다시 재생할 수 있어요';return}raf=requestAnimationFrame(tick)}
$('play').onclick=()=>{if(playing){stop();return}if(position>=days[dayIndex].stops.length-1)update(0);playing=true;last=0;map?.closePopup();fit();$('play').textContent='Ⅱ';$('play').setAttribute('aria-label','재생 일시정지');raf=requestAnimationFrame(tick)};$('seek').oninput=()=>{stop();update(Number($('seek').value)/100*(days[dayIndex].stops.length-1))};$('fit').onclick=fit;document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
const checks=['12/18 런던탑 입장권 · 왕관 보석 포함','12/18 해리포터 연극 · 19:00 예매 완료 · Balcony C28','12/20 솔앤비투어 세브 투어 · 07:30 해머스미스역 스타벅스 미팅 · 07:40 정시 출발','12/21 대영박물관 빨간바지투어 · 10:30–13:00 예약 완료','12/21 윈터 원더랜드 · 구매 완료 · 18:00–19:00 입장','영국 ETA 승인 여부 확인','12/17~20 파업 보류 확인 · 당일 실제 운행 확인','ISIC · 12월 신청 자격 및 승인 확인','12/22 자연사박물관 · 11:15 무료 예매 완료 · 성인 1명','12/22 내셔널 갤러리 · 14:00 무료 예매 완료 · 주문번호 10902669','12/21 Horizon 22 · 14:35 당일권 확인 · 대안 The Garden at 120','12/19 포토벨로 마켓 · 토요일 전체 시장 · 무료·예약 불필요','12/20 세브 투어 현장 지불 · 김밥 £5(제외 가능) + 수신기 비용 현금 준비 · 오픈채팅방 입장','12/19 더트리퍼 기존 투어 전액 환불 입금 확인','12/17 인천 T1 E19~E36 카운터 · 123 탑승구(셔틀 15분) · 08:05 마감','12/22 내셔널 갤러리 빨간바지투어 · 14:30 예약 완료','12/22 라이온 킹 19:30 · 예매 완료 · Grand Circle E19',
'12/17 수건과 체크인 현금 £5 준비 · 22시 이후 £10',
'12/17 복솔역 도착 30분 전 카톡 · 숙소 17 Harleyford Rd, CAFE OPEN 앞에서 다시 연락',
'12/21·22 수신기 대여료 매일 £2와 3.5mm 유선 이어폰 준비',
'12/22 라이온 킹 모바일 티켓 저장','12/17 다싱 4층 남방항공 라운지(최대 2시간·점심 11:00–14:30) · 13:15 탑승구로 출발','12/17 더라운지 QR 출국 전 미리 발급·캡처 · LHR 짐표와 CZ673 탑승권 확인'];const confirmedChecks=[2,3,4,8,9,11,15,16];let saved=[];try{const v=JSON.parse(localStorage.getItem('london2026checks')||'[]');if(Array.isArray(v))saved=v}catch{}$('checks').innerHTML=checks.map((txt,i)=>`<label><input type="checkbox" data-check="${i}" ${saved.includes(i)||confirmedChecks.includes(i)?'checked':''} ${confirmedChecks.includes(i)?'disabled':''}>${txt}</label>`).join('');function count(){$('count').textContent=document.querySelectorAll('#checks input:checked').length+'/'+checks.length}count();$('checks').onchange=()=>{saved=[...document.querySelectorAll('#checks input:checked')].map(x=>+x.dataset.check);try{localStorage.setItem('london2026checks',JSON.stringify(saved))}catch{}count()};$('checkToggle').onclick=()=>$('checklist').showModal();document.querySelector('.close').onclick=()=>$('checklist').close();$('checklist').addEventListener('click',e=>{if(e.target===$('checklist')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});selectDay(1);

if(map){const resizeMap=()=>{map.invalidateSize({pan:false});if(!playing)fit()};new ResizeObserver(()=>requestAnimationFrame(resizeMap)).observe(document.querySelector(".maparea"));window.addEventListener("pageshow",resizeMap);}
