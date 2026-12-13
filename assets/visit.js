(()=>{
const q=id=>document.getElementById(id),on=(id,f)=>q(id).onclick=f;
const toggle=show=>{q('allNav').hidden=!show;q('menuOpen').setAttribute('aria-expanded',String(show))};
on('menuOpen',()=>toggle(q('allNav').hidden));document.addEventListener('click',e=>{if(!q('menuOpen').contains(e.target))toggle(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const val=id=>q(id).value.trim(),say=(id,t)=>q(id).textContent=t;
function outline(){const valid=q('people').checkValidity()&&val('people');q('copy53').disabled=!valid;say('copy53','문의 내용 복사');say('outline',valid?[val('aud')+' '+val('people')+'명 대상 금융교육을 문의합니다.','교육 목표는 '+val('aim')+'입니다.','일정과 장소는 '+(val('place53')||'협의 희망')+'입니다.','실습 구성과 가능 일정을 알려주세요.'].join(' '):'인원을 1~10,000명 사이의 정수로 적어 주세요.')}
for(let id of ['people','aim','place53'])q(id).oninput=outline;
q('aud').oninput=()=>{q('aim').selectedIndex=[0,1,2][q('aud').selectedIndex];outline()};
outline();
on('copy53',async()=>{try{await navigator.clipboard.writeText(q('outline').textContent);say('copy53','복사 완료')}catch{say('copy53','위 내용을 선택해 복사하세요')}});
})();
