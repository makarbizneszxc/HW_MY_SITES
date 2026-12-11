'use strict';
const menu=document.querySelector('.menu'), nav=document.querySelector('#navigation');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('img[data-optional]').forEach(img=>{const show=()=>{img.hidden=false};img.addEventListener('load',show);if(img.complete&&img.naturalWidth)show();});
const music=document.getElementById('music'), btn=document.getElementById('btn'), status=document.getElementById('music-status'), record=document.querySelector('.record'), volume=document.getElementById('volume');
if(music&&btn){
 const sync=()=>{btn.textContent=music.paused?'▶ Включить симфонию':'⏸ Выключить музыку';record?.classList.toggle('playing',!music.paused);};
 const missing=()=>{status.textContent='Не найден аудиофайл. Помести гачиремикс.mp3 в папку images.';sync();};
 music.volume=.7;
 btn.addEventListener('click',async()=>{if(!music.paused){music.pause();return;}try{await music.play();status.textContent='Симфония играет.';}catch{missing();}});
 music.addEventListener('play',sync);music.addEventListener('pause',()=>{sync();if(!music.error)status.textContent='На паузе.';});music.addEventListener('error',missing);
 volume?.addEventListener('input',()=>{music.volume=Number(volume.value);document.getElementById('volume-value').textContent=Math.round(music.volume*100)+'%';});
}
const video=document.getElementById('clip');
if(video){const missing=()=>{document.getElementById('video-status').textContent='Видео не найдено. Помести larp.mp4 в папку images.';};video.addEventListener('error',missing);video.querySelector('source')?.addEventListener('error',missing);}
