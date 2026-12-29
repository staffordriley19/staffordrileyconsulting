(() => {
  const id = 'G-TYN89EQ4K5', key = 'srcg_analytics';
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  let enabled = false;
  const panel = document.createElement('aside');
  panel.setAttribute('aria-label','Website analytics preference');
  panel.style.cssText='position:fixed;bottom:12px;left:12px;width:min(390px,calc(100vw - 24px));z-index:10000;padding:16px;background:white;color:#102d4c;border:1px solid #bdcddd;box-shadow:0 3px 18px #102d4c26;font:15px/1.5 system-ui;box-sizing:border-box';
  panel.innerHTML='<strong>Website analytics</strong><p style="font:inherit;color:inherit;margin:6px 0 12px">May we use Google Analytics cookies to measure visits and email link clicks? You can change this choice in the footer. <a style="color:inherit" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">How Google uses data</a></p>';
  const settings=document.createElement('button');
  settings.textContent='Analytics settings';
  settings.style.cssText='color:inherit;background:none;text-decoration:underline;border:0;cursor:pointer;padding:8px';
  (document.querySelector('footer .wrap,footer div,footer')||document.body).append(settings);
  settings.onclick=()=>{panel.hidden=false};
  function enable(){
    if(enabled)return;
    enabled=true;
    window.dataLayer=window.dataLayer||[];
    function gtag(){window.dataLayer.push(arguments)}
    gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
    const script=document.createElement('script');
    script.async=true;
    script.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(script);
    document.addEventListener('click',e=>{
      if(enabled && e.target.closest('a[href^="mailto:"]'))gtag('event','email_click',{service_page:location.pathname});
    },true);
  }
  for(const label of ['Allow','Decline']){
    const b=document.createElement('button');
    b.textContent=label;
    b.style.cssText='background:#123558;color:white;border:0;padding:10px 18px;margin-right:8px;font:inherit;cursor:pointer';
    b.onclick=()=>{
      try{localStorage.setItem(key,label)}catch{}
      panel.hidden=true;
      if(label==='Allow')enable();
      else if(enabled){enabled=false;window['ga-disable-'+id]=true;location.reload()}
    };
    panel.append(b);
  }
  document.body.append(panel);
  let saved;
  try{saved=localStorage.getItem(key)}catch{}
  panel.hidden=!!saved;
  if(saved==='Allow')enable();
})();