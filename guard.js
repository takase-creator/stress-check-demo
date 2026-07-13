/* 全ページ共通エラーガード
   - JSエラー/Promise失敗を自動捕捉 → scd_errors に記録（個人情報は記録しない）
   - ユーザーには診断ページへの案内を表示
   - ブラウザがデータ保存不可（プライベートモード等）の場合は先回りで警告 */
(function(){
  function store(entry){
    try{
      var a=[];try{a=JSON.parse(localStorage.getItem('scd_errors'))||[];}catch(e){a=[];}
      a.unshift(entry);
      localStorage.setItem('scd_errors',JSON.stringify(a.slice(0,100)));
    }catch(e){}
  }
  function notice(){
    try{
      if(document.getElementById('scd-errbar'))return;
      var d=document.createElement('div');
      d.id='scd-errbar';
      d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:74px;z-index:9500;'
        +'background:#fff;border:2px solid #e0862a;border-radius:12px;padding:10px 14px;'
        +'font:13px/1.6 system-ui,-apple-system,"Hiragino Sans",sans-serif;color:#1c2530;'
        +'box-shadow:0 8px 24px rgba(0,0,0,.16);max-width:92vw;display:flex;gap:8px;align-items:center';
      d.innerHTML='<span>⚠ 問題が発生しました。<a href="diagnose.html" style="color:#0e7a5f;font-weight:700">自動診断ページ</a>で状態と対処法を確認できます。</span>'
        +'<button type="button" aria-label="閉じる" style="border:none;background:none;cursor:pointer;font-size:16px;color:#5d6d66">×</button>';
      d.querySelector('button').onclick=function(){d.remove();};
      (document.body||document.documentElement).appendChild(d);
    }catch(e){}
  }
  window.addEventListener('error',function(ev){
    store({ts:new Date().toLocaleString('ja-JP'),page:location.pathname,
      msg:String(ev.message||'不明なエラー').slice(0,200),
      src:String(ev.filename||'').split('/').pop()+':'+(ev.lineno||0)});
    notice();
  });
  window.addEventListener('unhandledrejection',function(ev){
    store({ts:new Date().toLocaleString('ja-JP'),page:location.pathname,
      msg:('非同期処理の失敗: '+String(ev.reason||'')).slice(0,200),src:''});
    notice();
  });
  try{localStorage.setItem('scd_ping','1');localStorage.removeItem('scd_ping');}
  catch(e){
    var warn=function(){
      var d=document.createElement('div');
      d.style.cssText='background:#fdf1e3;color:#b45309;text-align:center;font:600 12px/1.7 system-ui,sans-serif;padding:8px 12px';
      d.textContent='お使いのブラウザ設定（プライベートモード等）ではデータを保存できないため、受検・登録が完了できません。通常モードのブラウザで開き直してください。';
      document.body.insertBefore(d,document.body.firstChild);
    };
    if(document.body)warn();else document.addEventListener('DOMContentLoaded',warn);
  }
})();
