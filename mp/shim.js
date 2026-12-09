(function(){
var B=window.__MPB=window.__MPB||{};B["pose_solution_simd_wasm_bin.data"]="";B["pose_solution_wasm_bin.data"]="";
var cache={};
function key(u){u=String(u&&u.url||u);for(var k in B){if(u.split('?')[0].slice(-k.length)===k)return k;}return null;}
function buf(k){if(!cache[k]){var s=atob(B[k]),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);cache[k]=a.buffer;}return cache[k];}
var of=window.fetch.bind(window);
window.fetch=function(u,o){var k=key(u);if(k!==null)return Promise.resolve(new Response(buf(k).slice(0),{status:200,headers:{'Content-Type':'application/octet-stream'}}));return of(u,o);};
var oo=XMLHttpRequest.prototype.open,os=XMLHttpRequest.prototype.send;
XMLHttpRequest.prototype.open=function(m,u){this.__k=key(u);if(this.__k===null)return oo.apply(this,arguments);};
XMLHttpRequest.prototype.send=function(){var x=this,k=x.__k;if(k==null||k===undefined)return os.apply(this,arguments);
 setTimeout(function(){var b=buf(k).slice(0);
  ['status','readyState','response','responseURL','statusText'].forEach(function(p,i){Object.defineProperty(x,p,{configurable:true,value:[200,4,b,k,'OK'][i]});});
  var ev={type:'load',target:x,loaded:b.byteLength,total:b.byteLength,lengthComputable:true};
  if(x.onprogress)x.onprogress(ev);if(x.onreadystatechange)x.onreadystatechange(ev);if(x.onload)x.onload(ev);
  try{x.dispatchEvent(new ProgressEvent('load',{loaded:b.byteLength,total:b.byteLength}));}catch(e){}
  if(x.onloadend)x.onloadend(ev);},0);};
})();
