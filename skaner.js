/* Odczyt kodu AZTEC na urządzeniu, poza głównym oknem. Zdjęcie nigdzie nie jest wysyłane ani zapisywane. */
importScripts('vendor/zxing.js');
ZXingWASM.prepareZXingModule({overrides:{locateFile:p=>new URL('vendor/zxing.wasm',self.location.href).href}});
onmessage=async e=>{const{n,img,deep}=e.data;let t='',err=0;try{const r=await ZXingWASM.readBarcodes(img,{formats:['Aztec'],tryHarder:!!deep,tryRotate:true,tryInvert:false,tryDownscale:!!deep,maxNumberOfSymbols:1});t=r.find(x=>x.isValid)?.text||''}catch(x){err=1}postMessage({n,t,err})};
