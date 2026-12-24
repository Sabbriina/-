(function(){
function slug(s){
  try{return s.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/\s+/g,'-');}
  catch(e){return s.trim().toLowerCase().replace(/[^a-z0-9\s_-]/g,'').replace(/\s+/g,'-');}
}
function findHashTarget(hash){
  if(!hash||hash==='#')return null;
  var raw=hash.charAt(0)==='#'?hash.slice(1):hash;
  var dec=raw;
  try{dec=decodeURIComponent(raw);}catch(e){}
  var el=document.getElementById(raw)||document.getElementById(dec);
  if(el)return el;
  try{
    if(typeof CSS!=='undefined'&&CSS.escape){
      el=document.querySelector('[name="'+CSS.escape(raw)+'"]')||
         document.querySelector('[name="'+CSS.escape(dec)+'"]');
    }else{
      var named=document.getElementsByName(raw);
      if(named&&named.length>0)return named[0];
    }
  }catch(e){}
  if(el)return el;
  var targetSlug=slug(dec);
  if(targetSlug){
    var headings=document.querySelectorAll('h1,h2,h3,h4,h5,h6');
    for(var i=0;i<headings.length;i++){
      if(slug(headings[i].textContent||'')===targetSlug)return headings[i];
    }
  }
  return null;
}
function getInPageHash(a,href){
  if(href.charAt(0)==='#')return href;
  try{
    var u=new URL(href,window.location.href);
    if(u.hash&&u.origin===window.location.origin&&u.pathname===window.location.pathname){
      return u.hash;
    }
  }catch(e){}
  return null;
}
function findAnchor(target){
  var el=target instanceof Element?target:(target&&target.parentElement?target.parentElement:null);
  return el&&typeof el.closest==='function'?el.closest('a'):null;
}
function configureAnchor(a){
  var href=a.getAttribute('href');
  if(!href||href.trim().toLowerCase().indexOf('javascript:')===0||a.hasAttribute('download'))return;
  if(getInPageHash(a,href)!==null)return;
  var t=a.getAttribute('target');
  if(!t||t.toLowerCase()!=='_blank'){a.setAttribute('target','_blank');}
  if(!a.getAttribute('rel')){a.setAttribute('rel','noopener noreferrer');}
}
function configureAllAnchors(){
  var anchors=document.querySelectorAll('a[href]');
  for(var i=0;i<anchors.length;i++){configureAnchor(anchors[i]);}
}
if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',configureAllAnchors,{once:true});
}else{
  configureAllAnchors();
}
document.addEventListener('click',function(event){
  var a=findAnchor(event.target);
  if(a)configureAnchor(a);
},{capture:true});
document.addEventListener('click',function(event){
  if(event.defaultPrevented)return;
  var a=findAnchor(event.target);
  if(!a)return;
  var href=a.getAttribute('href');
  if(!href||href.trim().toLowerCase().indexOf('javascript:')===0||a.hasAttribute('download'))return;
  var hash=getInPageHash(a,href);
  if(hash===null)return;
  event.preventDefault();
  if(hash==='#'){window.scrollTo({top:0,behavior:'smooth'});return;}
  var targetEl=findHashTarget(hash);
  if(targetEl){targetEl.scrollIntoView({behavior:'smooth',block:'start'});}
});
})();

    // 開啟與關閉「詳細資訊」彈出視窗
    function openBioModal() {
      const modal = document.getElementById('bio-modal');
      if (!modal) return;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    function closeBioModal() {
      const modal = document.getElementById('bio-modal');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    function handleBioBackdropClick(event) {
      if (event.target && event.target.id === 'bio-modal') {
        closeBioModal();
      }
    }

    // 開啟與關閉「公開行程」彈出視窗
    function openScheduleModal() {
      const modal = document.getElementById('schedule-modal');
      if (!modal) return;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    function closeScheduleModal() {
      const modal = document.getElementById('schedule-modal');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    function handleScheduleBackdropClick(event) {
      if (event.target && event.target.id === 'schedule-modal') {
        closeScheduleModal();
      }
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeBioModal();
        closeScheduleModal();
      }
    });


window.addEventListener('message', function (event) {
  const frame = document.getElementById('schedule-frame');
  if (frame && event.source === frame.contentWindow && event.data && event.data.type === 'close-schedule-modal') {
    closeScheduleModal();
  }
});

// 意見回饋視窗
document.addEventListener('DOMContentLoaded', function () {
  const dialog = document.getElementById('feedback-dialog');
  const open = document.getElementById('feedback-open');
  const close = document.getElementById('feedback-close');
  if (!dialog || !open || !close) return;

  open.addEventListener('click', function () {
    dialog.showModal();
  });
  close.addEventListener('click', function () {
    dialog.close();
  });
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });
});

// 依年份篩選歷年作品
document.addEventListener('DOMContentLoaded', function () {
  const filters = document.getElementById('works-filters');
  const works = document.querySelectorAll('#works-list .work-item');
  let selectedYear = '2026';
  function updateWorksVisibility() {
    works.forEach(function (work) {
      const matchesYear = selectedYear === 'all' || work.dataset.year === selectedYear;
      work.hidden = !matchesYear;
    });
  }
  if (!filters || !works.length) return;

  filters.addEventListener('click', function (event) {
    const button = event.target.closest('[data-filter-year]');
    if (!button) return;

    selectedYear = button.dataset.filterYear;
    filters.querySelectorAll('[data-filter-year]').forEach(function (filterButton) {
      const active = filterButton === button;
      filterButton.classList.toggle('is-active', active);
      filterButton.setAttribute('aria-pressed', String(active));
    });

    updateWorksVisibility();
  });
  const defaultButton = filters.querySelector('[data-filter-year="2026"]');
  if (defaultButton) {
    filters.querySelectorAll('[data-filter-year]').forEach(function (filterButton) {
      const active = filterButton === defaultButton;
      filterButton.classList.toggle('is-active', active);
      filterButton.setAttribute('aria-pressed', String(active));
    });
  }
  updateWorksVisibility();
});
