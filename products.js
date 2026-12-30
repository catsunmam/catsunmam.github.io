// 편별 상품. [이름, 쿠팡 링크, 네이버 링크, 네이버 표시]  표시: ''=같은 상품, 's'=비슷한 상품, 'q'=개수·용량이 다름
// open: 영상 공개 시각(한국 시간). 그 전에는 페이지에 보이지 않음. 공개 시각이 바뀌면 여기도 바꿀 것.
const cp=id=>'https://link.coupang.com/a/'+id,nv=id=>'https://naver.me/'+id;
const re=(page,item,vendor,trace,req,token,rest)=>`https://link.coupang.com/re/AFFSDP?lptag=AF9071290&pageKey=${page}&itemId=${item}&vendorItemId=${vendor}&traceid=${trace}&requestid=${req}&token=${token}&${rest}`;
const MIX='31850C%7CMIXED';
const EPISODES=[
{no:31,open:'2027-01-03T19:00:00+09:00',topic:'냉장고 냄새와 정리',title:'냉장고 열 때마다 냄새에 한숨? 정리까지 끝내는 3가지',items:[
 ['nimin 냉장고 탈취제 레몬향 3개',cp('jkrSIfx3UO'),nv('Fdq0SFC6'),'s'],
 ['달팽이리빙 계란 한 판 보관함 30구',re('7136860724','17909609821','85072304621','V0-153-8bc3d3cd88336d7b','20261209080218895017286719',MIX,'pt=0&slot=9'),nv('5FDVvrM0'),''],
 ['말랑핏 휘어지는 냉동실 정리용기 1.3L 6개',cp('jkrWDFJdvM'),nv('F93f9nSw'),'q']]},
{no:30,open:'2027-01-03T08:00:00+09:00',topic:'가스레인지 기름때',title:'닦아도 끈적한 가스레인지 기름때, 힘 안 주고 지우는 법',items:[
 ['코코즈 오븐크리너 골드',re('7126978062','491076413','4242907999','V0-153-bc0c82bc8fb04f34&clickBeacon=67c763d0-f35b-11f1-8537-c6e0ada9cb86%7E3','20261209080213314255299757',MIX,'pt=1&slot=2'),nv('5IfWax8a'),''],
 ['독일 매직블럭 10매',cp('jkrJL5IYLI'),nv('G9UnDA0H'),'q'],
 ['리메아 자석 주방 후드 필터 커버 1세트',cp('jkrL9aneH6'),nv('5reDph8v'),'s']]},
{no:29,open:'2027-01-02T19:00:00+09:00',topic:'욕실 하수구 냄새',title:'욕실에서 올라오는 하수구 냄새, 이 3가지로 끝',items:[
 ['에스엠지 냄새제로 하수구 트랩',re('7380618078','20382297822','3000239352','V0-153-88bebec6dbc48265','20261209080209127147428175',MIX,'pt=0&slot=3'),nv('5ECoylFS'),'s'],
 ['홈스타 보글보글 발포 배수구 세정제',cp('jkrBquKunQ'),nv('FXnB9OoJ'),''],
 ['더자카 스텐 욕조 거름망 4개',cp('jklKUhFb88'),nv('GwfqQgz5'),'s']]},
{no:28,open:'2027-01-02T08:00:00+09:00',topic:'빨래 쉰내',title:'빨았는데 왜 쉰내가? 겨울 실내 건조 냄새 잡는 3가지',items:[
 ['홈스타 세탁조 클리너 버블워시 2포',cp('jkrnrPpZAW'),nv('x52nBgZF'),''],
 ['레인보우샵 과탄산소다 3kg',re('6333551452','17748027176','3146261533','V0-153-2a421bea187e0878','20261209080206437115008897',MIX,'pt=0&slot=6'),nv('GJZyhYCj'),'s'],
 ['액츠 퍼펙트 실내건조 세제 3.2L',re('9711973763','23804197823','85574305199','V0-153-758202ceb21ad815','20261209080207782137468774',MIX,'pt=0&slot=6'),nv('GtYEuLll'),'s']]},
{no:26,open:'2027-01-01T19:00:00+09:00',topic:'창문 외풍',title:'보일러 틀어도 발이 시리다면? 범인은 창문 틈이에요',items:[
 ['바로문풍지 우레탄 문풍지 3개',cp('jklJM3YpbM'),nv('FYrHgDIJ'),'s'],
 ['베란다 샷시 틈막이 패드 2M',cp('jkqXDY32iW'),nv('xpjhyxR9'),'s'],
 ['탐사 3중 단열 뽁뽁이',re('320451654','1025435884','5468543804','V0-153-2b49858fd71a0041','20261209080159654037655649',MIX,'pt=0&slot=6'),nv('FmG7h8EE'),'s']]},
{no:25,open:'2027-01-01T08:00:00+09:00',topic:'차 앞유리 성에',title:'아침마다 앞유리 긁느라 지각? 성에 잡는 3가지',items:[
 ['데고트 자동차 앞유리 성에방지 커버',cp('jkqIgJNgHY'),nv('GtYEupRY'),'s'],
 ['지엔 성에싹 성에제거 스프레이 2개',cp('jklJAlX0Ls'),nv('xllarJiH'),''],
 ['자동차 유리 김서림방지제',cp('jkqNsmrjzw'),nv('FRoSAEfD'),'s']]},
{no:24,topic:'벽에 붙이는 트리',title:'트리 놓을 자리 없다고요? 벽에 붙이면 돼요',items:[
 ['아웃팅 크리스마스 트리 풀세트',re('2044348611','15738380264','71465602175','V0-153-bd9586140ba27154','20261124131135046233633728',MIX,'pt=0&slot=6'),nv('IGsl95X8'),'s'],
 ['아웃팅 하프벽트리',re('9261990037','3377491396','71364175440','V0-153-c344edb9003158ff','20261124131136663291841994',MIX,'pt=0&slot=3'),nv('551Sid4B'),'s'],
 ['지아이비 LED 와이어 전구 500구 17m',cp('iVO2XAcduS'),nv('58qiIwEE'),'s']]},
{no:23,topic:'출근길 방한',title:'패딩만 입고 나가면 귀랑 목이 얼어요! 방한 3종',items:[
 ['칸투칸 방한 귀마개',cp('iY43uYOng5'),nv('GIIro8vA'),''],
 ['다마브로 기모 방한 장갑 2개',cp('iY6zoV3siq'),nv('5OlNpfUL'),'s'],
 ['블랙야크 S-소프트 넥게이터',cp('iY54J5VBIG'),nv('xqbJqXUu'),'s']]},
{no:22,topic:'창문 결로와 습기',title:'아침마다 창문이 운다면? 결로·습기 잡는 3가지',items:[
 ['물먹는하마 옷장용 300g 8개',cp('iVO2q0vGEK'),nv('5NetzhOT'),'q'],
 ['펠코스 욕실 물기제거 스퀴지',cp('iY0I6OVGa4'),nv('GHL0zPd2'),'s'],
 ['스코라 물흡수 결로방지 테이프 2개',cp('iY0KJxjUce'),nv('5yhuAFo8'),'']]},
{no:21,topic:'따뜻한 잠자리',title:'보일러 안 틀고 자는 집의 비밀, 잠자리 3종',items:[
 ['한일의료기 탄소열선 전기요 100x180',cp('iVO17AYs9c'),nv('G4dnEhTX'),'s'],
 ['빈슨메시프 포그닝 원터치 난방텐트',cp('iY0CmKuA7U'),nv('58qiIGBL'),'s'],
 ['극세사 밍크 담요 중형 100x160cm',cp('iY4YczUNPw'),nv('F4Wz4tSK'),'']]},
{no:20,topic:'겨울 정전기',title:'니트 벗을 때마다 따닥! 겨울 정전기 잡는 3가지',items:[
 ['피죤 건조기용 시트 40매 5개',cp('iY4Dsz4SJg'),nv('Ix0mzDYO'),'s'],
 ['부케가르니 섬유탈취제 소프트코튼',cp('iY5LACkgmq'),nv('xfb7uC5W'),'s'],
 ['코멧 홈 양모 드라이어볼 6개',re('7871746353','21505796318','88559345524','V0-153-fe4c705081fbf466','20261124131120379046347874',MIX,'pt=0&slot=2'),nv('xvCMlceJ'),'s']]},
{no:19,topic:'손·배·발 핫팩',title:'핫팩 아무거나 사면 손해! 손·배·발 따로 있어요',items:[
 ['불온기 포켓용 핫팩 100g 30개',cp('iY4yujCgc8'),nv('FmGSzTDB'),'s'],
 ['하루온 붙이는 핫팩 50g 20개',cp('iVO1Ofy5v2'),nv('GwfrQohE'),'s'],
 ['리빙공식 부착형 발난로 핫팩',cp('iY6q8pAv12'),nv('Frif6J0P'),'s']]},
{no:17,topic:'대용량 가습기',title:'가습기 살 때 이것부터 보세요! 대용량 가습기 3종',items:[
 ['Rotima 대용량 초음파 가습기 4L',cp('iWAwiybJAW')],
 ['홈해락 대용량 가습기 4구 분사 4L',cp('iWAwoDqDsG')],
 ['신일 초음파 가습기',cp('iWAwuJjDgW')]]}
];
