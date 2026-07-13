/* 選択式サポートボット（シナリオ分岐型・API不要＝無料）
   使い方：各ページの </body> 直前に <script src="bot.js"></script> を1行入れるだけ */
(function(){
  const MAIL='mailto:frawork968@gmail.com?subject='+encodeURIComponent('【ストレスチェック】お問い合わせ')+'&body='+encodeURIComponent('会社名：\nご担当者名：\nご質問：\n');
  const BACK=[['◀ 他の質問を見る','root'],['✉ 担当者にメール','mail']];

  const T={
    root:{msg:'こんにちは！ストレスチェックサービスのご案内です。知りたいことを選んでください。',opts:[
      ['料金・契約について','price'],['申し込み〜受検の流れ','flow'],['高ストレス者・面接','high'],
      ['個人情報・セキュリティ','privacy'],['法律・義務化について','law'],['画面の使い方','usage'],
      ['困ったとき（自動診断）','diag'],['担当者に質問する','mail']]},

    diag:{msg:'画面の状態を自動で調べて、対処法までご案内する「自動診断ページ」があります。\n・受検リンクが開けない\n・IDが通らない\n・決済メールが来ない\n・エラーが出た\nなどは、まず自動診断をお試しください。',opts:[
      ['🩹 自動診断ページを開く','__diag'],['◀ 最初に戻る','root']]},

    price:{msg:'料金・契約について、どれを知りたいですか？',opts:[
      ['料金はいくら？','price_amount'],['何が含まれる？','price_include'],['オプションは？','price_opt'],['支払い方法は？','price_pay'],['◀ 最初に戻る','root']]},
    price_amount:{msg:'契約規模により3段階です（1事業場あたり・年額・税別）。\n・通常 20,000円（最低契約1年／単独・小口）\n・交渉 15,000円（最低2年／複数事業場・年額一括）\n・本部一括 10,000円（最低3年／数百〜数千事業場・本部一括請求）\n\nいずれもストレスチェック費用・実施時の産業医対応・FAQ対応込み。競合の下値3万円に対して価格優位があります。',opts:BACK},
    price_include:{msg:'基本パッケージに含まれるもの：\n・受検環境（57項目 または 80項目）\n・QRコードによる受検導線\n・従業員本人への結果表示\n・高ストレス者の自動判定\n・CSV出力\n・操作マニュアル\n・メール問い合わせ対応',opts:BACK},
    price_opt:{msg:'別オプションは2つです（本体料金に含まれません）。\n・医師面接：50,000〜60,000円／名（面接・結果報告書・就業上の措置に関する医師意見・記録管理を含む）\n・メンタルヘルス窓口（カウンセラー）\n\nなお50人未満の事業場は、医師の面接指導を「地域産業保健センター」に無料で依頼することもできます。',opts:BACK},
    price_pay:{msg:'クレジットカード決済（GMOペイメントゲートウェイ）です。お申し込み後にGMOからメールが届き、GMOの安全な画面でカードを登録します。カード番号は当社のシステムを一切経由・保存しません。',opts:BACK},

    flow:{msg:'申し込み〜受検の流れについて、どれを知りたいですか？',opts:[
      ['申し込み方法','flow_apply'],['従業員の受検方法','flow_exam'],['受検状況の確認','flow_status'],['会社側の作業は？','flow_work'],['◀ 最初に戻る','root']]},
    flow_apply:{msg:'手順は4つです。\n① WEBフォームで会社情報・従業員数を入力（調査票57/80もここで選択）\n② プライバシーポリシーに同意して送信\n③ GMOからのメールでカード登録\n④ 決済確認後、受検用QRコードが発行されます',opts:BACK},
    flow_exam:{msg:'配られたQRコード／URLをスマホかPCで開いて回答するだけです。57項目で約5〜10分、80項目で約10〜15分。結果はその場で本人にだけ表示されます。',opts:BACK},
    flow_status:{msg:'オーナー用マイページで「受検が終わった人数」とQRコードの再表示ができます。従業員個人の結果は、法律上オーナー・会社には表示されません。',opts:BACK},
    flow_work:{msg:'会社（オーナー）側の作業は3つだけです。\n① 申し込みフォームの入力\n② カード登録\n③ QRコードを従業員に配る\n\nあとの配信・判定・医師の確認はすべて自動＋実施者側で完結します。',opts:BACK},

    high:{msg:'高ストレス者・面接について、どれを知りたいですか？',opts:[
      ['判定基準は？','high_criteria'],['高ストレス者が出たら？','high_next'],['面接は誰が行う？','high_who'],['会社の義務は？','high_duty'],['◀ 最初に戻る','root']]},
    high_criteria:{msg:'厚生労働省の数値基準（合計点数法）で自動判定します。\n・領域B（心身の反応）が77点以上、または\n・A＋C合算が76点以上かつBが63点以上\n\n判定結果は医師（実施者）が確認・承認します。',opts:BACK},
    high_next:{msg:'結果は本人にだけ通知され、高ストレス該当者にのみ相談・面接の窓口が案内されます。受ける・受けないは本人の自由で、会社側の作業はありません。本人が面接を申し出た場合のみ、会社に面接指導の義務が発生します。',opts:BACK},
    high_who:{msg:'面接指導は医師が行います（産業医が望ましいとされています）。当社がアサインする産業医のほか、50人未満の事業場は「地域産業保健センター」の医師面接を無料で利用できます。',opts:BACK},
    high_duty:{msg:'本人から面接の申出があった場合、会社は「申出から概ね1か月以内」に医師の面接指導を受けさせ、医師の意見を聴いたうえで必要な就業上の配慮（労働時間の短縮など）を行う義務があります。',opts:BACK},

    privacy:{msg:'個人情報・セキュリティについて、どれを知りたいですか？',opts:[
      ['会社は結果を見られる？','pv_see'],['カード情報は安全？','pv_card'],['データの保存・管理は？','pv_store'],['◀ 最初に戻る','root']]},
    pv_see:{msg:'見られません。本人の同意なく個人結果を会社（人事権者）へ提供することは法律で禁止されています。オーナー画面に表示されるのは「受検が終わった人数」だけです。従業員が安心して正直に答えられることが制度の前提です。',opts:BACK},
    pv_card:{msg:'安全です。カード番号は当社では保持せず、決済代行のGMOペイメントゲートウェイが管理します（トークン決済）。カード情報の国際セキュリティ基準（PCI DSS）への準拠は決済代行側で担保されます。',opts:BACK},
    pv_store:{msg:'結果データと請求データは完全に分離し、結果は実施者（医師等）のみが閲覧できます。従業員は匿名コードで表示、操作は監査ログに記録、結果・面接記録は法令に基づき5年保存します。',opts:BACK},

    law:{msg:'法律・義務化について、どれを知りたいですか？',opts:[
      ['いつから義務？','law_when'],['対象になる会社は？','law_target'],['やらないとどうなる？','law_penalty'],['◀ 最初に戻る','root']]},
    law_when:{msg:'従業員50人以上の事業場は2015年12月からすでに義務です。50人未満は、2025年5月14日公布の改正労働安全衛生法により【2028年4月1日】から義務化されます。',opts:BACK},
    law_target:{msg:'労働者を1人でも雇っている全ての事業場が対象です。パート・アルバイトの方も、契約期間1年以上かつ週の労働時間が正社員の4分の3以上であれば受検対象になります。',opts:BACK},
    law_penalty:{msg:'実施しないと法律上の義務違反の状態となり、労働基準監督署の行政指導の対象になり得ます。施行（2028年4月）までに体制を整えておくことをお勧めします。',opts:BACK},

    usage:{msg:'どの画面の使い方を知りたいですか？',opts:[
      ['オーナー（加盟店）の画面','us_owner'],['産業医（実施者）の画面','us_doc'],['管理本部の画面','us_hq'],['詳しい資料が欲しい','us_docs'],['◀ 最初に戻る','root']]},
    us_owner:{msg:'お申し込みは「register.html」、申込後の管理は「owner.html（オーナー用マイページ）」です。マイページでは受検の進み具合（人数）とQRコードの再表示ができます。',opts:BACK},
    us_doc:{msg:'実施者ダッシュボード「sanpoi.html」を使います。月1回の「月次まとめ確認」ボタンで、全社の高ストレス者一覧を1画面で確認し、1クリックで承認できます（作業目安：月1時間程度）。',opts:BACK},
    us_hq:{msg:'管理本部ダッシュボード「hq.html」で、加盟店の登録一覧・GMO決済の確認・受検配信・取引先CSVの出力を行います。個人の結果は管理本部には表示されません。',opts:BACK},
    us_docs:{msg:'「代理店向け 全仕様ガイド（agency.html）」に、料金・フロー・法令・FAQまで全仕様をまとめています。操作手順は「操作マニュアル（manual.html）」をご覧ください。',opts:BACK},

    mail:{msg:'担当者宛のメールを作成します。下のボタンを押すとメールソフトが開きます（会社名・ご質問を書いてお送りください）。',opts:[
      ['✉ メールを開く','__mail'],['◀ 最初に戻る','root']]}
  };

  const css=[
    '#scbot-btn{position:fixed;right:18px;bottom:18px;z-index:9000;border:none;border-radius:28px;',
    'background:#0f6e56;color:#fff;font:600 14px/1 system-ui,-apple-system,"Hiragino Sans",sans-serif;',
    'padding:14px 20px;cursor:pointer;box-shadow:0 4px 14px rgba(15,110,86,.35);transition:transform .12s}',
    '#scbot-btn:hover{transform:scale(1.05)}',
    '#scbot{position:fixed;right:18px;bottom:74px;z-index:9001;width:min(340px,calc(100vw - 36px));',
    'background:#fff;border:1px solid #e4e7eb;border-radius:14px;box-shadow:0 10px 34px rgba(20,28,38,.18);',
    'display:none;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif}',
    '#scbot.open{display:flex}',
    '#scbot .hd{background:#0f6e56;color:#fff;padding:11px 14px;font-size:14px;font-weight:600;display:flex;justify-content:space-between;align-items:center}',
    '#scbot .hd button{background:none;border:none;color:#fff;font-size:17px;cursor:pointer;line-height:1}',
    '#scbot .msgs{padding:12px;overflow-y:auto;max-height:46vh;display:flex;flex-direction:column;gap:8px}',
    '#scbot .b{background:#f1f4f3;border-radius:12px 12px 12px 4px;padding:9px 12px;font-size:13px;line-height:1.65;color:#1c2530;white-space:pre-line;max-width:92%}',
    '#scbot .u{background:#e1f5ee;color:#0f6e56;border-radius:12px 12px 4px 12px;padding:8px 12px;font-size:13px;font-weight:600;align-self:flex-end;max-width:88%}',
    '#scbot .opts{padding:10px 12px 12px;border-top:1px solid #eef0f2;display:flex;flex-direction:column;gap:6px}',
    '#scbot .opts button{border:1px solid #d9dee2;background:#fff;border-radius:9px;padding:9px 12px;',
    'font:500 13px/1.4 inherit;color:#1c2530;text-align:left;cursor:pointer;transition:background .12s,border-color .12s}',
    '#scbot .opts button:hover{background:#e1f5ee;border-color:#0f6e56;color:#0f6e56}',
    '#scbot .ft{font-size:10px;color:#8a939e;text-align:center;padding:0 0 8px}'
  ].join('');

  const style=document.createElement('style'); style.textContent=css; document.head.appendChild(style);

  const btn=document.createElement('button'); btn.id='scbot-btn'; btn.type='button';
  btn.textContent='💬 質問する'; btn.setAttribute('aria-label','サポートボットを開く');
  const panel=document.createElement('div'); panel.id='scbot';
  panel.innerHTML='<div class="hd"><span>サポートボット（選択式）</span><button type="button" aria-label="閉じる">×</button></div>'
    +'<div class="msgs"></div><div class="opts"></div><div class="ft">選択式の自動応答です・個人情報は入力されません</div>';
  document.body.appendChild(btn); document.body.appendChild(panel);

  const msgs=panel.querySelector('.msgs'), opts=panel.querySelector('.opts');

  function show(nodeId,fromLabel){
    if(nodeId==='__mail'){ window.location.href=MAIL; return; }
    if(nodeId==='__diag'){ window.location.href='diagnose.html'; return; }
    const n=T[nodeId]; if(!n) return;
    if(fromLabel){const u=document.createElement('div');u.className='u';u.textContent=fromLabel;msgs.appendChild(u);}
    const b=document.createElement('div'); b.className='b'; b.textContent=n.msg; msgs.appendChild(b);
    opts.innerHTML='';
    n.opts.forEach(function(o){
      const x=document.createElement('button'); x.type='button'; x.textContent=o[0];
      x.onclick=function(){show(o[1],o[0]);};
      opts.appendChild(x);
    });
    msgs.scrollTop=msgs.scrollHeight;
  }
  btn.onclick=function(){
    const open=panel.classList.toggle('open');
    if(open && !msgs.children.length) show('root');
  };
  panel.querySelector('.hd button').onclick=function(){panel.classList.remove('open');};
})();
