window.__B='https://raw.githubusercontent.com/JAoreiro/undatomas-miniaturas/2cd7c6a781085862b49225bbd5a77d1b30c7f002/dic20/';
window.__run=async(k)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const n=k.slice(1);
 const M=await (await fetch(__B+'meta.json')).json();const m=M[k];
 let inp;for(let i=0;i<20&&!(inp=document.querySelector('ytcp-uploads-file-picker input[type=file]'));i++)await sl(500);
 const vb=await (await fetch(__B+`d${n}.mp4`)).blob();const dt=new DataTransfer();dt.items.add(new File([vb],`dia${n}.mp4`,{type:'video/mp4'}));inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));
 let tbs=[];for(let i=0;i<60&&(tbs=[...document.querySelectorAll('ytcp-uploads-dialog #textbox')]).length<2;i++)await sl(500);await sl(1500);
 const set=(el,v)=>{el.focus();document.execCommand('selectAll');document.execCommand('insertText',false,v);el.dispatchEvent(new Event('input',{bubbles:true}))};
 set(tbs[0],m.title);set(tbs[1],m.desc);
 const tb=await (await fetch(__B+`d${n}.jpg`)).blob();const ti=document.querySelector('ytcp-uploads-dialog input[type=file][accept*=image]');if(ti){const d2=new DataTransfer();d2.items.add(new File([tb],`d${n}.jpg`,{type:'image/jpeg'}));ti.files=d2.files;ti.dispatchEvent(new Event('change',{bubbles:true}))}
 const q=s=>document.querySelector('ytcp-uploads-dialog '+s);
 q('tp-yt-paper-radio-button[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]').click();q('#toggle-button')?.click();await sl(1200);
 q('tp-yt-paper-radio-button[name=VIDEO_HAS_ALTERED_CONTENT_NO]').click();await sl(800);
 for(let i=0;i<3;i++){q('#next-button').click();await sl(1500)}
 q('#second-container-expand-button')?.click();await sl(1000);
 return [tbs[0].innerText.slice(0,30),!!ti,(q('#second-container')?.innerText||'').replace(/\s+/g,' ').slice(0,60)]};
