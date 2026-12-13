'use strict';
const examples=[['명절 가족 선물',30,3],['여행',240,12],['이사 비용',350,18],['자동차 보험료',84,12],['가전 교체',200,24],['반려동물 검진',36,6],['결혼 준비',3000,36],['전세 보증금 증액',5000,60],['자녀 대학 등록금',4000,120],['부모님 환갑',300,30],['직무 교육',150,9],['휴직 생활비',1800,48]];
const shocks=[['자동차 수리',40],['갑작스러운 병원비',120],['반려동물 응급진료',80],['누수 공사',150],['노트북 고장',95],['경조사',20]];
let plans=[],editing=-1;
function clearPlans(){plans=[];editing=-1}
const cash=v=>v.toLocaleString('ko-KR')+'원';
function funds(mode,photo=false){
const box=document.querySelector('#app'),get=id=>document.getElementById(id),risk=mode==='shock',long=mode==='special',list=risk?shocks:examples;
const field=(id,label,v,unit='',max=10000000,min=0,step=.0001)=>`<label>${label}<span><input id="${id}" required value="${v}" ${unit?`type="number" inputmode="${step===1?'numeric':'decimal'}" min="${min}" step="${step}" max="${max}"`:'type="text" maxlength="30" autocomplete="off"'}><i>${unit}</i></span></label>`;
renderMoney(box,`<a class="s" href="#tools">← 모든 계산기</a><div class="funds"><div class="fHead"><div><small>RISE NORTE　 /　 MONEY PLAN</small><h1>특별자금 관리</h1></div><img src="c3.webp" alt="목돈이 필요한 순간 찾아오는 짤그랑이"></div>
<nav aria-label="자금 유형">${[['hill','예정된 목돈'],['special','중장기 목적자금'],['shock','돌발 지출']].map(([k,t])=>`<a href="#${k}" ${mode===k?'aria-current="page"':''}>${t}</a>`).join('')}</nav>
<p>${risk?'예고 없이 생긴 일에 쓸 수 있는 비상금만 적어 보세요. 목표에 배정한 돈은 빼고요.':long?'오늘 가격으로 적으면 물가에 따라 달라지는 목표액과 매달 모을 돈을 계산합니다.':'한꺼번에 나갈 돈을 남은 월급날로 나눠 보세요. 금액과 이름은 모두 바꿀 수 있어요.'}</p>
<button type="button" id="jumpForecast"></button><div class="fGrid"><form id="fInputs" autocomplete="off"><div class="pick"><b>예시로 채우기</b> <button type="button" id="blank">직접 입력 ↗</button></div><div class="fchips">${list.map((e,i)=>`<button type="button" data-sample="${i}">${e[0]}</button>`).join('')}</div>
${field('purpose',risk?'어떤 일이 생겼나요?':'무엇을 준비하나요?','')}
${long?'<label>입력할 금액 기준<select id="basis"><option value="now">현재 가격 · 물가 반영</option><option value="fixed">미래 확정 금액 · 물가 제외</option></select></label>':''}<div class="pair">${field('cost',risk?'갑자기 필요한 돈':long?'목표 금액':'필요한 목돈',0,'만 원',10000000,.0001)}${field('have',risk?'쓸 수 있는 비상금':'이미 모은 돈',0,'만 원')}</div>
${risk?'':long?`<div class="pair">${field('yrs','준비 기간',5,'년',50,0,1)}${field('mos','추가 개월',0,'개월',11,0,1)}</div><div id="adjust">${field('rate','연 물가상승률 가정',2,'%',20,0,.01)}<div class="fchips rates">${[0,1,2,3,5].map(r=>`<button type="button" data-rate="${r}">${r}%</button>`).join('')}</div><small>낮게 1% · 기준 2% · 높게 3%는 연간 가정 예시입니다. 전망치가 아닙니다.</small></div>`:field('mos','남은 월급날',3,'회',600,1,1)}
${risk?'':field('save','실제로 매달 넣을 수 있는 돈',30,'만 원')}</form><div><div id="forecast" aria-live="polite"></div>${risk?'':`<button id="savePlan" type="button"></button><button type="button" id="leave" hidden>수정 취소</button>`}<p class="fNote">${risk?'비상금은 이 화면에서만 비교합니다. 목표별 월 합계에는 더하지 않습니다.':'한 달에 한 번씩 모은다고 가정합니다. 이자·투자수익·세금은 제외하며 이미 모은 돈은 그대로 둡니다.'}</p></div></div>
${risk?'':`<div class="ledger"><h2>함께 준비할 목표</h2><div id="plans"></div><div id="total" role="status"></div><small>같은 저축액을 여러 목표에 중복으로 넣지 마세요. 이 페이지를 떠나거나 새로고침하면 목록이 사라집니다.</small></div>`}
<div class="flex"><a class="btn plain" href="#today">이번 달 잔액 보기 →</a><a class="btn plain" href="#story2">짤그랑이 이야기 보기 →</a></div></div>`);
let current;
function read(){
const fixed=long&&get('basis').value==='fixed';if(long){get('adjust').hidden=fixed;get('rate').disabled=fixed}const name=get('purpose').value.trim(),v=k=>get(k)?Number(get(k).value):0,n=v('yrs')*12+v('mos'),rate=fixed?0:v('rate'),save=Math.round(v('save')*1e4),cost=Math.round(v('cost')*1e4),have=Math.round(v('have')*1e4);
current=null;get('jumpForecast').textContent='금액과 기간 확인 ↓';const out=get('forecast');if(!risk){get('savePlan').disabled=true;get('savePlan').textContent=editing<0?'이 목표를 목록에 추가 ＋':'수정한 목표 반영'}
if(!name||!get('fInputs').checkValidity()||(!risk&&(n<1||n>600))){renderMoney(out,'<p>이름과 금액을 확인해 주세요. 금액은 1원 단위로 최대 1,000억 원까지 가능합니다.'+(risk?'':' 기간은 1~600개월, 물가상승률은 0~20%입니다.')+'</p>');return}
function target(month){if(!rate)return cost;if(month%12===0){const t=BigInt(month/12),den=10000n**t;return Number((BigInt(cost)*BigInt(10000+Math.round(rate*100))**t+den-1n)/den)}return Math.ceil(cost*Math.pow(1+rate/100,month/12))}const future=target(n),gap=Math.max(0,future-have),monthly=risk?0:Math.ceil(gap/n),pct=Math.min(100,have/future*100),base=risk?0:Math.ceil(Math.max(0,cost-have)/n),last=gap&&((gap-1)%monthly+1),times=monthly?Math.ceil(gap/monthly):0;
const row=(a,b)=>`<div class="frow"><span>${a}</span><b>${b}</b></div>`;
renderMoney(out,`<small id="fname"></small><h3>${risk?(gap?'비상금으로 부족한 돈':'쓰고 남을 비상금'):gap?'매달 모을 돈':'이미 목표를 채웠어요'}</h3><strong>${cash(risk?Math.abs(future-have):monthly)}</strong><div class="meter"><div style="width:${pct}%"></div></div><small>준비율 ${Math.floor(pct)}%　 /　 ${cash(have)} 보유</small>
${row(risk?'필요한 금액':n+'개월 뒤 목표액',cash(future))}
${long?row('적용 기준',fixed?'미래 확정액 · 물가 제외':'현재 가격 · 연 '+rate+'%')+row('물가로 늘어난 금액','+'+cash(future-cost))+row('물가 0%일 때 매달',cash(base))+row('매달 더 모을 돈','+'+cash(monthly-base)):''}
${risk?'':row(gap?'더 모을 총액':'목표 초과액',cash(Math.abs(future-have)))+(times?row(times+'회차 마지막 납입',cash(last)):'')}
${risk?'':row('월 예산대로 모으면',cash(Math.abs(have+save*n-future))+(have+save*n>=future?' 여유':' 부족'))+(n<=598?row('두 달 더 모을 때 매달',cash(Math.ceil(Math.max(0,target(n+2)-have)/(n+2)))):'')}${long&&!fixed?`<details><summary>계산 근거</summary><p>${cash(cost)} × (1 + ${rate} / 100) ^ (${n} / 12). 목표액은 원 단위로 올림합니다. 모은 돈을 빼고 남은 금액을 ${n}개월로 나눠 올림하고 마지막 납입액을 조정합니다.</p></details>`:''}`);
get('fname').textContent=name;get('jumpForecast').textContent=out.querySelector('h3').textContent+'　'+out.querySelector('strong').textContent+' ↓';
if(!risk){current={name,mode,n,cost,have,rate,save,fixed,monthly,future};get('savePlan').disabled=false}
}
function fill(x){get('purpose').value=x.name;get('cost').value=x.cost/10000;get('have').value=x.have/10000;if(!risk)get('mos').value=long?x.n%12:x.n;if(!risk)get('save').value=(x.save??300000)/1e4;if(long){get('basis').value=x.fixed?'fixed':'now';get('yrs').value=Math.floor(x.n/12);get('rate').value=x.rate}read()}
function sample(i){const [name,c,n]=list[i];fill({name,cost:c*1e4,have:risk?350000:0,n,rate:long?2:0,fixed:i===7})}
function ledger(){
if(risk)return;
let area=get('plans');area.replaceChildren();plans.forEach((x,i)=>{let line=document.createElement('div');line.className='plan';renderMoney(line,`<b></b><span>${x.n}개월 · ${x.rate}%<br>${cash(x.future)}</span><strong>월 ${cash(x.monthly)}</strong><button>수정</button><button>삭제</button>`);line.firstChild.textContent=x.name;
line.children[3].onclick=()=>{editing=i;if(mode!==x.mode||location.hash==='#move')location.hash=x.mode;else funds(mode)};line.lastChild.onclick=()=>{plans.splice(i,1);if(editing===i){editing=-1;funds(mode)}else{if(editing>i)editing--;ledger()}};area.append(line)});
get('total').textContent=plans.length?`목표 ${plans.length}개　·　첫 달 합계 ${cash(plans.reduce((s,x)=>s+x.monthly,0))}`:'위에서 계산한 뒤 목록에 추가해 보세요.';
}
get('jumpForecast').onclick=()=>get('forecast').scrollIntoView({block:'start'});get('fInputs').oninput=read;get('fInputs').onsubmit=e=>e.preventDefault();get('blank').onclick=()=>{get('purpose').value=get('cost').value='';get('have').value=0;if(long)get('basis').value='now';get('purpose').focus();read()};
box.querySelectorAll('[data-sample]').forEach(b=>b.onclick=()=>sample(+b.dataset.sample));box.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{get('rate').value=b.dataset.rate;read()});
if(!risk){get('savePlan').onclick=()=>{if(!current)return;if(editing<0)plans.push(current);else plans[editing]=current;editing=-1;get('leave').hidden=true;ledger();get('savePlan').disabled=true;get('savePlan').textContent='목록에 반영했어요 ✓';get('total').scrollIntoView({block:'nearest'})};get('leave').onclick=()=>{editing=-1;funds(mode)}}
if(plans[editing]?.mode===mode){get('leave').hidden=false;fill(plans[editing])}else{editing=-1;if(photo)fill({name:'가족사진 촬영',cost:300000,have:0,n:3,save:100000,rate:0,fixed:true});else sample(long?8:0)}ledger();window.scrollTo(0,0);
}
