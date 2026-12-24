{
const $=i=>document.getElementById(i),reel=$('reel'),dlg=$('dlg');
reel.onclick=e=>{const b=e.target.closest('button');if(!b)return;const im=b.querySelector('img');
  $('di').src=im.src;$('di').alt=im.alt;$('dh').textContent=b.querySelector('strong').textContent;$('ds').textContent=b.querySelector('small span').textContent;$('dt').textContent=b.dataset.text;dlg.showModal()};
$('dx').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const go=d=>reel.scrollBy({left:d*(reel.firstElementChild.offsetWidth+18),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);
reel.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(d)}};
const cp=$('copy');
cp.onclick=async()=>{const t=cp.textContent;try{await navigator.clipboard.writeText('leero1126@gmail.com');cp.textContent=cp.dataset.done}catch{return}setTimeout(()=>cp.textContent=t,2000)};
// 컴퓨터에는 메일 앱이 없는 경우가 많아 주소를 누르면 Gmail 쓰기 창을 엽니다. 휴대폰은 메일 앱을 엽니다.
if(matchMedia('(hover:hover) and (pointer:fine)').matches){const a=$('addr');a.href='https://mail.google.com/mail/?view=cm&fs=1&to=leero1126@gmail.com';a.target='_blank';a.rel='noopener'}
}
