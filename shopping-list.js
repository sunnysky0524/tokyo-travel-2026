(function(){
const DEFAULT=[{"id":"jp01","category":"藥品","name":"第一三共口內炎貼片","jp":"トラフルダイレクトa 12枚","qty":1,"price":0,"bought":false,"photo":"","note":"口腔潰瘍局部保護與治療","photoSearch":"トラフルダイレクトa 12枚"},{"id":"jp02","category":"保養","name":"小林製藥痘印凝膠","jp":"アットノン ニキビあとケアジェル 10g","qty":1,"price":0,"bought":false,"photo":"","note":"痘印保濕護理","photoSearch":"アットノン ニキビあとケアジェル 10g"},{"id":"jp03","category":"保養","name":"Bioré 深層泥洗面乳","jp":"ビオレ おうちdeエステ ディープクレイ洗顔","qty":1,"price":0,"bought":false,"photo":"","note":"清潔皮脂與毛孔污垢","photoSearch":"ビオレ おうちdeエステ ディープクレイ洗顔"},{"id":"jp04","category":"日用品","name":"Deonatulle 足指消臭石","jp":"薬用デオナチュレ ソフトストーン足指","qty":1,"price":0,"bought":false,"photo":"","note":"足部止汗除臭","photoSearch":"薬用デオナチュレ ソフトストーン足指"},{"id":"jp05","category":"藥品","name":"曼秀雷敦 Acnes 抗痘霜 EX","jp":"メンソレータム アクネス メディカルクリームEX","qty":1,"price":0,"bought":false,"photo":"","note":"痘痘局部用藥","photoSearch":"メンソレータム アクネス メディカルクリームEX"},{"id":"jp06","category":"藥品","name":"久光冷感痠痛貼布","jp":"のびのびサロンシップフィット 冷感 20枚","qty":1,"price":0,"bought":false,"photo":"","note":"短期緩解肌肉痠痛","photoSearch":"のびのびサロンシップフィット 冷感 20枚"},{"id":"jp07","category":"藥品","name":"科研製藥消炎止痛貼布","jp":"ロキソプロフェンNaテープ100mg「科研」（處方用，規格請確認）","qty":1,"price":0,"bought":false,"photo":"","note":"日本處方醫藥品，須由醫師評估，不是一般藥妝店自行選購的止痛貼布。","photoSearch":"ロキソプロフェンNaテープ100mg「科研」7枚"},{"id":"jp08","category":"零食","name":"Kabaya 鹽分補充糖","jp":"塩分チャージタブレッツ","qty":1,"price":0,"bought":false,"photo":"","note":"補充鹽分","photoSearch":"塩分チャージタブレッツ"},{"id":"jp09","category":"藥品","name":"大正百保能黃金A感冒藥","jp":"パブロンゴールドA 130錠","qty":1,"price":0,"bought":false,"photo":"","note":"緩解感冒症狀；依藥師指示","photoSearch":"パブロンゴールドA 130錠"},{"id":"jp10","category":"零食","name":"伊勢龍蝦風味米果","jp":"伊勢海老 あられ","qty":1,"price":0,"bought":false,"photo":"","note":"龍蝦風味零食","photoSearch":"伊勢海老 あられ"},{"id":"jp11","category":"零食","name":"螃蟹風味米果","jp":"カニのツメ","qty":1,"price":0,"bought":false,"photo":"","note":"螃蟹風味零食","photoSearch":"カニのツメ"},{"id":"jp12","category":"日用品","name":"超商折疊雨傘","jp":"折りたたみ傘","qty":1,"price":0,"bought":false,"photo":"","note":"雨天遮雨","photoSearch":"折りたたみ傘"},{"id":"jp13","category":"保養","name":"Dr. Althea 345 舒緩修護面霜","jp":"ドクターエルシア 345 リリーフクリーム 50ml","qty":1,"price":0,"bought":false,"photo":"","note":"保濕舒緩","photoSearch":"ドクターエルシア 345 リリーフクリーム 50ml"},{"id":"jp14","category":"日用品","name":"樂敦 me+me 隱形眼鏡配戴液","jp":"ロート me+me マイシャインドロップ","qty":1,"price":0,"bought":false,"photo":"","note":"隱形眼鏡配戴前滴在鏡片正反面，再戴上；不是眼藥水，請勿直接點眼睛。","photoSearch":"ロート me+me マイシャインドロップ"},{"id":"jp15","category":"藥品","name":"樂敦 me+me 保濕眼藥水","jp":"ロート me+me モイスチャーティアセラム 12mL","qty":1,"price":0,"bought":false,"photo":"","note":"眼睛乾澀；確認隱眼適用性","photoSearch":"ロート me+me モイスチャーティアセラム 12mL"},{"id":"jp16","category":"彩妝","name":"CEZANNE 藍色提亮遮瑕液","jp":"セザンヌ ブライトカラーシーラー 10","qty":1,"price":0,"bought":false,"photo":"","note":"修飾暗沉","photoSearch":"セザンヌ ブライトカラーシーラー 10"},{"id":"jp17","category":"彩妝","name":"CEZANNE 藍色控油妝前乳","jp":"セザンヌ 皮脂テカリ防止下地 ライトブルー","qty":1,"price":0,"bought":false,"photo":"","note":"控油與修飾膚色","photoSearch":"セザンヌ 皮脂テカリ防止下地 ライトブルー"},{"id":"jp18","category":"彩妝","name":"CANMAKE 水光打亮膏","jp":"キャンメイク むにゅっとハイライター（色號待確認）","qty":1,"price":0,"bought":false,"photo":"","note":"局部提亮","photoSearch":"キャンメイク むにゅっとハイライター（色號待確認）"},{"id":"jp19","category":"彩妝","name":"CANMAKE 棉花糖蜜粉 Abloom","jp":"キャンメイク マシュマロフィニッシュパウダー Abloom（色號待確認）","qty":1,"price":0,"bought":false,"photo":"","note":"定妝與修飾膚色","photoSearch":"キャンメイク マシュマロフィニッシュパウダー Abloom（色號待確認）"},{"id":"jp20","category":"服飾","name":"GUNZE SABRINA 自然膚色絲襪 L–LL","jp":"グンゼ SABRINA ナチュラル ストッキング L-LL","qty":1,"price":0,"bought":false,"photo":"","note":"自然膚色絲襪，尺寸 L–LL；圖片為同系列示意，膚色依包裝確認。","photoSearch":"グンゼ SABRINA ナチュラル ストッキング L-LL"},{"id":"jp21","category":"保養","name":"MEDIPEEL 頸霜","jp":"メディピール コラーゲン ネッククリーム 100ml","qty":1,"price":3025,"bought":false,"photo":"","note":"頸部保濕、舒緩乾燥，不能保證消除頸紋。","photoSearch":"メディピール コラーゲン ネッククリーム 100ml"},{"id":"jp22","category":"彩妝","name":"CANMAKE 漸層腮紅","jp":"グラデーションチークス","qty":1,"price":990,"bought":false,"photo":"","note":"腮紅＋打亮二合一；顏色依實際色號與膚色決定。","photoSearch":"グラデーションチークス"},{"id":"jp23","category":"彩妝","name":"MUJI 唇膏 110","jp":"無印良品 リップ 110（品番要確認）","qty":1,"price":1290,"bought":false,"photo":"","note":"型號及價格待核實","photoSearch":"無印良品 リップ 110（品番要確認）"},{"id":"jp24","category":"零食","name":"LeTAO 紅茶巧克力餅乾","jp":"テノワール","qty":1,"price":1000,"bought":false,"photo":"","note":"大吉嶺紅茶巧克力夾心餅乾，適合當伴手禮。","photoSearch":"テノワール"},{"id":"jp25","category":"彩妝","name":"CEZANNE 臉部＆眼部五色盤 03","jp":"セザンヌ フェイスアイパレット 03","qty":1,"price":847,"bought":false,"photo":"","note":"五色腮紅、眼影與提亮多用途彩妝；照片為03號。","photoSearch":"セザンヌ アイパレット 03（品番要確認）"},{"id":"jp26","category":"日用品","name":"HAIR DOLCE 修護髮乳","jp":"ヘアドルチェ シルキータッチヘアミルク","qty":1,"price":1628,"bought":false,"photo":"","note":"免沖洗護髮，減少毛躁、提升柔順感。","photoSearch":"ヘアドルチェ シルキータッチヘアミルク"},{"id":"jp27","category":"保養","name":"KUMARGIC 眼霜","jp":"クマージック アイクリーム","qty":1,"price":1500,"bought":false,"photo":"","note":"黑眼圈效果因成因而異","photoSearch":"クマージック アイクリーム"},{"id":"jp28","category":"日用品","name":"ReFa 愛心折疊梳","jp":"リファハートコーム アイラ","qty":1,"price":2970,"bought":false,"photo":"","note":"便攜梳","photoSearch":"リファハートコーム アイラ"},{"id":"jp29","category":"彩妝","name":"KATE 單色眼影","jp":"ケイト 単色アイシャドウ（色番要確認）","qty":1,"price":715,"bought":false,"photo":"","note":"KATE 單色眼影；圖片為 P208 系列示意，原本想買的色號尚待確認。","photoSearch":"ケイト 単色アイシャドウ（色番要確認）"},{"id":"jp30","category":"保養","name":"TSUBUPORON 眼周精華","jp":"つぶぽろん 目元温和漢","qty":1,"price":1925,"bought":false,"photo":"","note":"不建議用於自行去除肉芽","photoSearch":"つぶぽろん 目元温和漢"},{"id":"jp31","category":"零食","name":"不二家蘋果軟糖","jp":"不二家 まるでりんごグミ","qty":1,"price":200,"bought":false,"photo":"","note":"蘋果風味軟糖，照片為不二家「まるでりんごグミ」。","photoSearch":"不二家 まるでりんごグミ"},{"id":"jp32","category":"日用品","name":"第一三共美白牙膏","jp":"クリーンデンタル 美白ケア","qty":1,"price":1452,"bought":false,"photo":"","note":"牙膏，清潔表面色漬。","photoSearch":"クリーンデンタル 美白ケア"},{"id":"jp33","category":"彩妝","name":"CANMAKE 毛孔隱形霜","jp":"ポアレスエアリーベース","qty":1,"price":770,"bought":false,"photo":"","note":"妝前暫時柔焦毛孔。","photoSearch":"ポアレスエアリーベース"},{"id":"jp34","category":"彩妝","name":"CEZANNE 濾鏡打亮粉 01","jp":"トーンフィルターハイライト 01","qty":1,"price":693,"bought":false,"photo":"","note":"眼下及局部提亮。","photoSearch":"トーンフィルターハイライト 01"},{"id":"jp35","category":"彩妝","name":"YSL 冰藍粉盒","jp":"YSL（商品名要確認）","qty":1,"price":0,"bought":false,"photo":"","note":"確切粉盒型號待確認。","photoSearch":"YSL（商品名要確認）"},{"id":"jp36","category":"彩妝","name":"CANMAKE 銀色蝴蝶結蜜粉","jp":"クリアヴェールセッティングパウダー","qty":1,"price":1078,"bought":false,"photo":"","note":"銀色蝴蝶結透明定妝蜜粉，圖片為同款外盒。","photoSearch":"クリアヴェールセッティングパウダー"},{"id":"jp37","category":"零食","name":"7-11 奶油砂糖樹餅乾（原味／楓糖）","jp":"シュガーバターの木／メープルブリュレ","qty":1,"price":289,"bought":false,"photo":"","note":"7-11 砂糖奶油夾心餅乾，照片為藍色原味；橘色為楓糖布蕾。","photoSearch":"シュガーバターの木／メープルブリュレ"},{"id":"jp38","category":"彩妝","name":"CANMAKE 珠光腮紅膏（色號待確認）","jp":"キャンメイク クリームチーク パールタイプ（色番要確認）","qty":1,"price":638,"bought":false,"photo":"","note":"修飾氣色並帶細緻光澤；照片為 P02 系列示意，色號待現場確認。","photoSearch":"クリームチーク（色番要確認）"},{"id":"jp39","category":"彩妝","name":"CEZANNE 潤色唇膏（色號待確認）","jp":"セザンヌ リップカラーシールド（色番要確認）","qty":1,"price":660,"bought":false,"photo":"","note":"潤色口紅；照片為03 Cocoa Brown 系列參考，尚未確認原圖的色號。","photoSearch":"セザンヌ リップ（品番要確認）"},{"id":"jp40","category":"日用品","name":"3COINS and us 金屬抗靜電梳","jp":"メタルコーム／and us 2421-AUS-14-000","qty":1,"price":2200,"bought":false,"photo":"","note":"減少梳髮摩擦與靜電、整理毛躁。官方含稅價；12/11 Ecute上野及東京巨蛋LaQua顯示有庫存，現場為準。"},{"id":"jp41","category":"日用品","name":"保冷袋","jp":"保冷バッグ","qty":1,"price":0,"bought":false,"photo":"","note":"12/18 取貨前備妥；尺寸依原包裝確認，選隔熱款。","photoSearch":"保冷バッグ"},{"id":"jp42","category":"日用品","name":"保冷劑","jp":"保冷剤","qty":1,"price":0,"bought":false,"photo":"","note":"數量與規格依保冷需求及航空安檢確認；避免直接接觸藥品造成凍結。","photoSearch":"保冷剤"}];
const IMAGES={"jp01":"https://sundrug-online.com/cdn/shop/files/4987107626769_800x.jpg?v=1727066206","jp03":"https://www.kao-kirei.com/content/dam/sites/kao/www-kao-kirei-com/jp/ja/item/khg/biore/25337644/GG01.jpg","jp04":"https://item-shopping.c.yimg.jp/i/n/fuku-kitaru_fuku-z-2038_2_d_20251001182845","jp05":"https://www.niconicomall.com/data/item/MD40950011/thumb-MD40950011_600x600.jpg","jp06":"https://www.matsukiyococokara-online.com/store/media/catalog/product/4/9/4987188151457_01_0350b660c2f99f14eba7fe41f028656b.jpg","jp08":"https://tshop.r10s.jp/kurashikenkou/cabinet/wh9/7279386.jpg?fitin=720%3A720","jp13":"https://www.bigw.com.au/medias/sys_master/images/images/h27/h32/149788311552030.jpg","jp15":"https://shop.r10s.jp/nice/cabinet/00585522/4987241195992.jpg","jp16":"https://img-maquia.hpplus.jp/common/large/image/87/8771e507-ae57-4916-b249-4eb71d34e33f-1200x1200.png","jp17":"https://cache-cdn.cosme.net/media/cur-contents/file/parts/I0023540/2fa446f89853949d82d73c16e2ef162a.jpg","jp18":"https://static.wixstatic.com/media/77ecb5_f586e1fb7ca347a0b06c319c71f61c92~mv2.jpg/v1/fit/w_500%2Ch_500%2Cq_90/file.jpg","jp21":"https://www.boozyshop.nl/cdn/shop/files/medi-peel-collagen-naite-thread-neck-cream-premium-20-66582108012927.png","jp22":"https://prcdn.freetls.fastly.net/release_image/19685/244/19685-244-e285fe0cb80c93029751f80af8d10bed-600x600.jpg?auto=webp&bg-color=fff&fit=bounds&format=jpeg&height=1350&quality=85&width=1950","jp24":"https://assets.st-note.com/img/1780749070-7dgqpAnzPZVY3hx0R29rJL54.jpg?width=1200","jp26":"https://sundrug-online.com/cdn/shop/files/4573473130179.jpg","jp40":"https://contents.palcloset.jp/static/images/item/579638_2533027_3.jpg","jp28":"https://furusato.ana.co.jp/shop_assets/contents/23100/img/goods/1/23100-KJ114VC05.jpg","jp30":"https://item-shopping.c.yimg.jp/i/n/kaityanomise_tsubuporon2481","jp32":"https://shop.r10s.jp/healthy-good/cabinet/item/d_21/dis-674067.jpg","jp33":"https://shop.r10s.jp/axas-co/cabinet/chokh01/4901008312262.jpg","jp34":"https://netshop.create-sd.co.jp/img/goods/L/4939553530299.png","jp36":"https://www.fashion-press.net/img/news/144626/P0U.jpg","jp14":"https://img4.shop2000.com.tw/117763/p14/59918341-3o.jpg","jp19":"https://cloudflare.lipscosme.com/image/2025-12-13-b43431b072b3ff44d94bb7f6.png?auto=avif%2Cwebp&fio=1&orient=1&width=430","jp02":"https://int.japanesetaste.com/cdn/shop/files/P-1-KBY-ATOGEL-10-Kobayashi_Atnon_Acne_Treatment_Gel_10g.jpg?crop=center&height=1200&v=1743436580&width=1200","jp09":"https://image1.shopserve.jp/kenko-sakas.com/pic-labo/4987306045125.jpg","jp20":"https://www.tanomail.com/imgcv/product/67/6774365_01.jpg","jp25":"https://img-maquia.hpplus.jp/o/common/large/image/58/58840934-3e1e-4a7b-8c0b-d37f7f9aa4d1-1200x841.jpg","jp27":"https://japanesetaste.co.uk/cdn/shop/files/Hadariki-Kumargic-Eye-Cream-for-Dark-Circles-Under-Eyes-20g-4-2024-08-19T03_50_59.169Z.jpg?v=1743425348&width=600","jp29":"https://www.kao-kirei.com/content/dam/sites/kao/www-kao-kirei-com/jp/ja/item/kbb/kate/25420119/IY01.jpg","jp31":"https://japangoodsdirect.com/cdn/shop/files/JGDS3966.png?v=1777304827&width=416","jp37":"https://delivery.youmetown.com/img/goods/L/4534315051625_l.jpg","jp38":"https://tshop.r10s.jp/luminous81023/cabinet/onesell517/rumfe954557ab.jpg?fitin=720%3A720","jp39":"https://shop.r10s.jp/cosmecomonline/cabinet/item-img2032/item_1000175117_1.jpg","jp12":"https://www.muji.com/public/media/jp/img/store/article/45331_20220514_05.JPG","jp41":"https://jp.daisonet.com/cdn/shop/files/9250cbafb5cf1427b20bd9726d2d7d6e.jpg?v=1747899276","jp42":"https://cdn.macaro-ni.jp/image/summary/170/170443/bI25leNa59XAEP1xReoYUffYuCMpkyV5v9rFpV6I.jpg"};

'use strict';
const root=document.getElementById('view');
if(!root)return;
const KEY='tokyo26shopping',DELETED_KEY='tokyo26shopDeleted';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const categories=['全部','藥品','保養','彩妝','日用品','零食','服飾'];
const RECOMMEND={"jp01":4,"jp02":3,"jp03":4,"jp04":4,"jp05":3,"jp06":4,"jp07":0,"jp08":3,"jp09":3,"jp10":3,"jp11":3,"jp12":5,"jp13":4,"jp14":4,"jp15":4,"jp16":4,"jp17":4,"jp18":4,"jp19":4,"jp20":4,"jp21":3,"jp22":3,"jp23":2,"jp24":4,"jp25":4,"jp26":4,"jp27":3,"jp28":4,"jp29":3,"jp30":2,"jp31":3,"jp32":4,"jp33":4,"jp34":4,"jp35":0,"jp36":4,"jp37":4,"jp38":4,"jp39":4,"jp40":4,"jp41":5,"jp42":5};
const PRODUCT_PAGES={jp41:"https://jp.daisonet.com/products/4550480536439",jp42:"https://jp.daisonet.com/collections/leisure0226"};
const df=DEFAULT.map(x=>({...x}));
function load(){
 let stored=null,deleted=[];
 try{const x=JSON.parse(localStorage.getItem(KEY)||'null');if(Array.isArray(x))stored=x}catch(_){}
 try{const x=JSON.parse(localStorage.getItem(DELETED_KEY)||'[]');if(Array.isArray(x))deleted=x}catch(_){}
 const omit=new Set(deleted);
 if(!stored)return df.filter(x=>!omit.has(x.id));
 const ids=new Set(stored.map(x=>x?.id));
 return [...df.filter(x=>!omit.has(x.id)&&!ids.has(x.id)),...stored.filter(x=>x&&typeof x.id==='string'&&!omit.has(x.id)).map(x=>({...df.find(d=>d.id===x.id),...x}))].slice(0,200);
}
let items=load(),filter='全部',search='',onlyMissing=false,urls=[],dbPromise=null;
const fmt=n=>Math.round(n).toLocaleString('ja-JP');
function rate(){const v=Number(localStorage.getItem('tokyo26rate'));return v>0&&v<2?v:0.205}
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(items));return true}
 catch(e){alert('儲存失敗：請確認手機剩餘空間，原畫面資料暫時保留');return false}
}
function getDB(){
 if(!('indexedDB' in window))return Promise.reject(Error('此瀏覽器不支援照片儲存'));
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open('tokyo26ShoppingPhotos',1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('photos'))req.result.createObjectStore('photos')};
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
 });return dbPromise;
}
async function photoGet(id){const d=await getDB();return new Promise((ok,no)=>{const r=d.transaction('photos','readonly').objectStore('photos').get(id);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function photoPut(id,blob){const d=await getDB();return new Promise((ok,no)=>{const t=d.transaction('photos','readwrite');t.objectStore('photos').put(blob,id);t.oncomplete=ok;t.onerror=()=>no(t.error)})}
async function photoDelete(id){const d=await getDB();return new Promise((ok,no)=>{const t=d.transaction('photos','readwrite');t.objectStore('photos').delete(id);t.oncomplete=ok;t.onerror=()=>no(t.error)})}
async function reducePhoto(file){
 if(!file.type.startsWith('image/')||file.size>12000000)throw Error('請選擇 12MB 以下的圖片');
 const src=URL.createObjectURL(file);
 try{
  const img=await new Promise((ok,no)=>{const a=new Image();a.onload=()=>ok(a);a.onerror=()=>no(Error('無法開啟照片'));a.src=src});
  const scale=Math.min(1,1000/Math.max(img.naturalWidth,img.naturalHeight));
  const can=document.createElement('canvas');
  can.width=Math.max(1,Math.round(img.naturalWidth*scale));can.height=Math.max(1,Math.round(img.naturalHeight*scale));
  can.getContext('2d').drawImage(img,0,0,can.width,can.height);
  return await new Promise((ok,no)=>can.toBlob(b=>b?ok(b):no(Error('照片壓縮失敗')),'image/jpeg',.8));
 }finally{URL.revokeObjectURL(src)}
}
const dialog=document.createElement('dialog');dialog.className='shop-image-dialog';
dialog.innerHTML='<img alt="商品照片放大"><button type="button" data-shop-close>關閉 ✕</button>';
document.body.append(dialog);
dialog.querySelector('[data-shop-close]').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
function clearUrls(){urls.forEach(URL.revokeObjectURL);urls=[]}
function showPhoto(slot,url,label,searchTerm){
 slot.innerHTML='<button type="button" class="shop-image-open" aria-label="放大'+esc(label)+'照片"><img class="shop-photo" alt="'+esc(label)+'" loading="lazy"></button><div class="shop-thumbnail" hidden>🛍️<br>圖片無法載入<br><a href="https://www.google.com/search?tbm=isch&amp;q='+encodeURIComponent(searchTerm||label)+'" target="_blank" rel="noopener">搜尋商品圖</a></div>';
 const img=slot.querySelector('img'),btn=slot.querySelector('button'),fallback=slot.querySelector('.shop-thumbnail');
 img.onerror=()=>{btn.hidden=true;fallback.hidden=false};
 img.src=url;
 btn.onclick=()=>{dialog.querySelector('img').src=url;if(!dialog.open)dialog.showModal()};
}
async function fillPhotos(host){
 clearUrls();
 for(const card of host.querySelectorAll('[data-shop-id]')){
  if(!card.isConnected)break;
  const id=card.dataset.shopId,slot=card.querySelector('.shop-thumb-slot');
  if(IMAGES[id])showPhoto(slot,IMAGES[id],(['jp12','jp41','jp42'].includes(id)?'同類商品示意，非指定款式':'商品參考'),items.find(x=>x.id===id)?.jp);else {const item=items.find(x=>x.id===id);const a=document.createElement('a');a.href='https://www.google.com/search?tbm=isch&q='+encodeURIComponent(item?.jp||item?.name||'');a.target='_blank';a.rel='noopener';a.textContent='查看商品圖片';slot.append(a);}
  try{
   const blob=await photoGet(id);if(!card.isConnected)return;
   if(blob){const u=URL.createObjectURL(blob);urls.push(u);showPhoto(slot,u,'自己收藏的商品',items.find(x=>x.id===id)?.jp)}
  }catch(_){}
 }
}
function render(){
 const host=root.querySelector('#tokyo-shoplist');if(!host)return;
 const visible=items.filter(x=>(filter==='全部'||x.category===filter)&&(!onlyMissing||!x.bought)&&(!search||[x.name,x.jp,x.category].join(' ').toLowerCase().includes(search.toLowerCase())));
 const bought=items.filter(x=>x.bought).length,sum=items.reduce((n,x)=>n+(+x.price||0)*Math.max(1,+x.qty||1),0),spent=items.filter(x=>x.bought).reduce((n,x)=>n+(+x.price||0)*Math.max(1,+x.qty||1),0);
 host.innerHTML='<h2>🛍️ 我的日本購物清單</h2>'+
 '<p class="muted2">共 '+items.length+' 項／已購買 '+bought+' 項／未購買 '+(items.length-bought)+' 項</p>'+
 '<div class="shop-progress"><div style="width:'+(items.length?100*bought/items.length:0)+'%"></div></div>'+
 '<p class="muted2">清單合計 ¥'+fmt(sum)+'（約 NT$'+fmt(sum*rate())+'）<br>已購合計 ¥'+fmt(spent)+'（約 NT$'+fmt(spent*rate())+'）<br>匯率參考 1日圓≈NT$'+rate().toFixed(3)+'；金額以結帳與信用卡匯率為準。未填單價 ¥0 不代表免費。</p>'+
 '<div class="shop-controls"><input id="shop-search" placeholder="搜尋中文或日文商品" aria-label="搜尋商品" value="'+esc(search)+'"><select id="shop-filter" aria-label="商品分類">'+categories.map(c=>'<option '+(filter===c?'selected':'')+'>'+c+'</option>').join('')+'</select></div>'+
 '<label class="shop-bought"><input type="checkbox" id="shop-only-missing" '+(onlyMissing?'checked':'')+'>只看未購買</label>'+
 '<div id="shop-list">'+(visible.length?visible.map(x=>{
 const rating=RECOMMEND[x.id]||0;
 const purpose=DEFAULT.find(y=>y.id===x.id)?.note||x.note||'用途待確認';
 return '<article class="shop-card'+(x.bought?' is-bought':'')+'" data-shop-id="'+esc(x.id)+'">'+
 '<div class="shop-row" style="align-items:flex-start"><div class="shop-thumb-slot"><div class="shop-thumbnail">🛍️<br>照片待補</div></div><div style="flex:1;min-width:0">'+
 '<span class="tag">'+esc(x.category)+'</span><h3>'+esc(x.name)+'</h3>'+
 '<p style="color:#986019;font-weight:600">推薦指數：'+(rating?'★'.repeat(rating)+'☆'.repeat(5-rating)+' '+rating+'/5':'待確認／不評分')+'</p>'+ (PRODUCT_PAGES[x.id]?'<p><a href="'+PRODUCT_PAGES[x.id]+'" target="_blank" rel="noopener">官方商品照片／款式參考</a></p>':'')+
 '<p class="shop-purpose">用途：'+esc(purpose)+'</p>'+
 '<p class="shop-japanese" lang="ja">'+esc(x.jp||'日文名稱待確認')+'</p>'+
 '<p class="muted2">日幣 ¥'+fmt(+x.price||0)+'｜約 NT$'+fmt((+x.price||0)*rate())+'（每件參考）</p>'+
 '<button type="button" data-shop-copy>📋 複製日文</button></div></div>'+
 '<div class="shop-fields"><label class="shop-bought"><input type="checkbox" data-shop-bought '+(x.bought?'checked':'')+'>已購買</label>'+
 '<label>數量 <input data-shop-qty type="number" inputmode="numeric" min="1" max="99" value="'+Math.max(1,+x.qty||1)+'"></label>'+
 '<label>單價¥ <input data-shop-price type="number" inputmode="numeric" min="0" max="9999999" value="'+(+x.price||0)+'"></label></div>'+
 '<div class="shop-row"><label class="shop-photo-upload">📷 更換／上傳照片<input type="file" accept="image/*" data-shop-upload></label>'+
 '<button type="button" data-shop-remove-photo>清除個人照片</button><button type="button" data-shop-delete>刪商品</button></div></article>';
 }).join(''):'<p class="muted2">目前沒有符合條件的商品。</p>')+'</div>'+
 '<form id="shop-add" class="shop-add"><h3>＋ 新增想買的東西</h3>'+
 '<input name="name" maxlength="100" required placeholder="中文商品名稱"><input name="jp" maxlength="140" placeholder="日文名稱（可不填）">'+
 '<select name="category">'+categories.slice(1).map(c=>'<option>'+c+'</option>').join('')+'</select>'+
 '<button type="submit">新增到清單</button></form>'+
 '<p class="muted2">推薦星等為實用性主觀評估，非顧客評價或藥效評分；處方藥不評分。商品照片來自可核對的官方／商家商品頁，點圖可以放大；沒找到可靠照片的項目不亂配圖。網路圖片需連線，自己上傳的照片只存在這台手機、可離線查看，不會公開或放進 JSON 備份。購買紀錄、數量及日幣單價可使用「工具 → JSON 備份」。</p>';
 host.querySelector('#shop-search').oninput=e=>{search=e.target.value;host.querySelectorAll('[data-shop-id]').forEach(c=>{const d=items.find(x=>x.id===c.dataset.shopId);c.hidden=!d||![d.name,d.jp,d.category].join(' ').toLowerCase().includes(search.toLowerCase())})};
 host.querySelector('#shop-filter').onchange=e=>{filter=e.target.value;render()};
 host.querySelector('#shop-only-missing').onchange=e=>{onlyMissing=e.target.checked;render()};
 host.querySelector('#shop-add').onsubmit=e=>{
  e.preventDefault();const f=e.target,name=f.elements.name.value.trim();
  if(!name)return;
  items.push({id:'custom-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),name,jp:f.elements.jp.value.trim(),category:f.elements.category.value,qty:1,price:0,bought:false,note:'用途待確認'});
  if(save())render();
 };
 host.querySelectorAll('[data-shop-id]').forEach(card=>{
  const id=card.dataset.shopId,item=items.find(x=>x.id===id);if(!item)return;
  card.querySelector('[data-shop-copy]').onclick=async()=>{const t=item.jp||item.name;try{await navigator.clipboard.writeText(t);alert('已複製日文名稱')}catch(_){prompt('請長按複製',t)}};
  card.querySelector('[data-shop-bought]').onchange=e=>{item.bought=e.target.checked;if(save())render()};
  card.querySelector('[data-shop-qty]').onchange=e=>{item.qty=Math.min(99,Math.max(1,Math.floor(+e.target.value||1)));if(save())render()};
  card.querySelector('[data-shop-price]').onchange=e=>{item.price=Math.min(9999999,Math.max(0,Math.floor(+e.target.value||0)));if(save())render()};
  card.querySelector('[data-shop-upload]').onchange=async e=>{const f=e.target.files?.[0];if(!f)return;try{await photoPut(id,await reducePhoto(f));render()}catch(error){alert('照片儲存失敗：'+error.message)}};
  card.querySelector('[data-shop-remove-photo]').onclick=async()=>{if(!confirm('清除此商品的個人照片？官方商品圖會保留。'))return;try{await photoDelete(id);render()}catch(error){alert('清除失敗：'+error.message)}};
  card.querySelector('[data-shop-delete]').onclick=()=>{if(!confirm('刪除「'+item.name+'」？'))return;try{const a=JSON.parse(localStorage.getItem(DELETED_KEY)||'[]');if(!a.includes(id))a.push(id);localStorage.setItem(DELETED_KEY,JSON.stringify(a))}catch(_){}items=items.filter(x=>x.id!==id);if(save())render()};
 });
 fillPhotos(host);
}
new MutationObserver(()=>{if(root.querySelector('#tokyo-shoplist')&&!root.querySelector('#shop-list'))render()}).observe(root,{childList:true,subtree:false});
document.addEventListener('click',e=>{if(e.target.closest('[data-tab="3"]'))setTimeout(render,0)});
render();

})();