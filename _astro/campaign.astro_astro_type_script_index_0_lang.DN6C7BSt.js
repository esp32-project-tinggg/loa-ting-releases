const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/qr.CAykCZYn.js","_astro/order-util.C-twMmW2.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,o as r,r as i}from"./campaign.NIjjk677.js";import{a,r as o}from"./order-util.C-twMmW2.js";import{t as s}from"./preload-helper.DygEbaNj.js";var c=document.getElementById(`cp-list`),l=n=>{let o=n.status===`running`,s=o?n.percent>=100?`<span class="cp-badge cp-done">Đã đạt mục tiêu</span>`:`<span class="cp-badge cp-live">Đang diễn ra</span>`:`<span class="cp-badge cp-ended">Đã kết thúc</span>`,c=[`${n.donors} lượt ủng hộ`,o?i(n.ends_at):``].filter(Boolean).join(` · `),l=o?`<aside class="cp-give">
        <div class="cp-qr" data-qr="${a(n.qr||``)}" data-label="Mã QR chuyển khoản tới ${a(n.bank)} ${a(n.account)}, nội dung ${a(n.note)}"></div>
        <dl>
          <dt>Nội dung</dt><dd class="cp-note"><b>${a(n.note)}</b><button type="button" class="cp-copy" data-copy="${a(n.note)}">Chép</button></dd>
          <dt>${a(n.bank)}</dt><dd><span class="cp-acc">${a(n.account)}</span><button type="button" class="cp-copy" data-copy="${a(n.account)}">Chép</button></dd>
          <dt>Chủ tài khoản</dt><dd>${a(n.holder)}</dd>
        </dl>
        <p class="cp-hint">Quét mã bằng ứng dụng ngân hàng và nhập số tiền bạn muốn ủng hộ. Để hiển thị tên, vui lòng ghi tên sau mã, ví dụ: <b>${a(n.note)} Nguyen An</b>.</p>
      </aside>`:``;return`<article class="cp-card${o?``:` cp-past`}" id="${a(n.code)}">
      <div class="cp-main">
        ${s}
        <h2>${a(n.title)}</h2>
        ${n.summary?`<p class="cp-sum">${a(n.summary)}</p>`:``}
        <p class="cp-amt"><b>${a(r(n.raised))}</b> / ${a(r(n.goal))}<span>${n.percent}%</span></p>
        ${t(n)}
        <p class="cp-meta">${a(c)}</p>
        ${n.body?`<p class="cp-body">${a(n.body)}</p>`:``}
        <h3>Người ủng hộ gần đây</h3>
        ${e(n.recent)}
      </div>
      ${l}
    </article>`};c.addEventListener(`click`,e=>{let t=e.target.closest(`.cp-copy`);t&&o(t,t.dataset.copy||``)}),(async()=>{let e=await n({fresh:!0});if(!e.length){c.innerHTML=`<p class="cp-none">Hiện chưa có chiến dịch nào. Theo dõi <a href="https://www.facebook.com/tinggg.box">Fanpage</a> của Ting để nhận tin khi có chiến dịch mới.</p>`;return}let t=e.filter(e=>e.status===`running`),r=e.filter(e=>e.status!==`running`);c.innerHTML=t.map(l).join(``)+(r.length?`<h2 class="cp-sec">Đã kết thúc</h2>${r.map(l).join(``)}`:``);let i=c.querySelectorAll(`.cp-qr[data-qr]`);if(i.length){let{qrSvg:e}=await s(async()=>{let{qrSvg:e}=await import(`./qr.CAykCZYn.js`).then(e=>e.r);return{qrSvg:e}},__vite__mapDeps([0,1]));i.forEach(t=>{t.dataset.qr&&(t.innerHTML=e(t.dataset.qr,{label:t.dataset.label||`Mã QR`}))})}let a=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));a&&a.scrollIntoView({block:`start`})})();