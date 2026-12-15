const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/qr.Bx2C1HZv.js","_astro/order-util.B8P4HGyG.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,o as r,r as i}from"./campaign.CigHGEOA.js";import{a,r as o}from"./order-util.B8P4HGyG.js";import{t as s}from"./preload-helper.DygEbaNj.js";var c=document.getElementById(`cp-list`),l=i=>{let o=i.status===`running`,s=o?n(i.ends_at):null,c=o?i.percent>=100?`<span class="cp-badge cp-done">Đã đạt mục tiêu</span>`:`<span class="cp-badge cp-live">Đang diễn ra</span>`:`<span class="cp-badge cp-ended">Đã kết thúc</span>`,l=[`${i.donors} lượt ủng hộ`,s===null?``:s>0?`còn ${s} ngày`:`hôm nay là ngày cuối`].filter(Boolean).join(` · `),u=o?`<aside class="cp-give">
        <div class="cp-qr" data-qr="${a(i.qr||``)}" data-label="Mã QR chuyển khoản tới ${a(i.bank)} ${a(i.account)}, nội dung ${a(i.note)}"></div>
        <dl>
          <dt>Nội dung</dt><dd class="cp-note"><b>${a(i.note)}</b><button type="button" class="cp-copy" data-copy="${a(i.note)}">Chép</button></dd>
          <dt>${a(i.bank)}</dt><dd><span class="cp-acc">${a(i.account)}</span><button type="button" class="cp-copy" data-copy="${a(i.account)}">Chép</button></dd>
          <dt>Chủ tài khoản</dt><dd>${a(i.holder)}</dd>
        </dl>
        <p class="cp-hint">Quét mã bằng ứng dụng ngân hàng và nhập số tiền bạn muốn ủng hộ. Để hiển thị tên, vui lòng ghi tên sau mã, ví dụ: <b>${a(i.note)} Nguyen An</b>.</p>
      </aside>`:``;return`<article class="cp-card${o?``:` cp-past`}" id="${a(i.code)}">
      <div class="cp-main">
        ${c}
        <h2>${a(i.title)}</h2>
        ${i.summary?`<p class="cp-sum">${a(i.summary)}</p>`:``}
        <p class="cp-amt"><b>${a(r(i.raised))}</b> / ${a(r(i.goal))}<span>${i.percent}%</span></p>
        ${t(i)}
        <p class="cp-meta">${a(l)}</p>
        ${i.body?`<p class="cp-body">${a(i.body)}</p>`:``}
        <h3>Người ủng hộ gần đây</h3>
        ${e(i.recent)}
      </div>
      ${u}
    </article>`};c.addEventListener(`click`,e=>{let t=e.target.closest(`.cp-copy`);t&&o(t,t.dataset.copy||``)}),(async()=>{let e=await i({fresh:!0});if(!e.length){c.innerHTML=`<p class="cp-none">Hiện chưa có chiến dịch nào. Theo dõi <a href="https://www.facebook.com/tinggg.box">Fanpage</a> của Ting để nhận tin khi có chiến dịch mới.</p>`;return}let t=e.filter(e=>e.status===`running`),n=e.filter(e=>e.status!==`running`);c.innerHTML=t.map(l).join(``)+(n.length?`<h2 class="cp-sec">Đã kết thúc</h2>${n.map(l).join(``)}`:``);let r=c.querySelectorAll(`.cp-qr[data-qr]`);if(r.length){let{qrSvg:e}=await s(async()=>{let{qrSvg:e}=await import(`./qr.Bx2C1HZv.js`).then(e=>e.r);return{qrSvg:e}},__vite__mapDeps([0,1]));r.forEach(t=>{t.dataset.qr&&(t.innerHTML=e(t.dataset.qr,{label:t.dataset.label||`Mã QR`}))})}let a=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));a&&a.scrollIntoView({block:`start`})})();