// 見本の宿の入れ物: この頁の中だけの しまう所に すりかえる。本物の宿と同じ住所で開いても、本物の しまった物には さわらない・何も残さない
function 棚() { var m = {}; var o = { getItem: function (k) { k = String(k); return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; }, setItem: function (k, v) { m[String(k)] = String(v); }, removeItem: function (k) { delete m[String(k)]; }, clear: function () { m = {}; }, key: function (i) { return Object.keys(m)[i] || null; } }; return typeof Proxy === 'undefined' ? o : new Proxy(o, { ownKeys: function () { return Object.keys(m); }, getOwnPropertyDescriptor: function (t, k) { return k in m ? { value: m[k], enumerable: true, configurable: true } : undefined; }, get: function (t, k) { return k === 'length' ? Object.keys(m).length : t[k]; } }); }
function 替える(名, 値) { try { Object.defineProperty(w, 名, { value: 値, configurable: true }); } catch (e) { } return w[名] === 値; }
var ok = 替える('localStorage', 棚()) && 替える('sessionStorage', 棚());
替える('indexedDB', undefined); 替える('caches', undefined); 替える('BroadcastChannel', undefined); 替える('SharedWorker', undefined);
替える('fetch', function () { return Promise.reject(new Error('見本は どこにも つながらない')); }); 替える('XMLHttpRequest', undefined); 替える('WebSocket', undefined); 替える('EventSource', undefined);
try { Object.defineProperty(navigator, 'serviceWorker', { value: undefined, configurable: true }); Object.defineProperty(navigator, 'sendBeacon', { value: function () { return false; }, configurable: true }); } catch (e) { }
if (!ok) { document.body.textContent = 'このブラウザでは 見本を開けないよ'; throw new Error('入れ物を用意できない'); }
w.open = function () { return null; };
