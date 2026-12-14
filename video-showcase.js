(() => {
 const track=document.getElementById('motionTrack'); if(!track)return;
 const entries=window.PROTOLEAP_VIDEOS||[];
 for(let copy=0;copy<2;copy++){
  const group=document.createElement('div');group.className='motion-group';
  if(copy)group.setAttribute('aria-hidden','true');
  for(const item of entries){
   const a=document.createElement('a');a.className='motion-card';a.href=item.url||'https://www.youtube.com/@ProtoleapInnovations';a.target='_blank';a.rel='noopener noreferrer';if(copy)a.tabIndex=-1;
   const img=document.createElement('img');img.src=item.poster;img.alt='';img.decoding='async';
   const play=document.createElement('span');play.className='motion-play';play.textContent=item.url?'▶':'↗';
   const title=document.createElement('strong');title.textContent=item.title;
   const label=document.createElement('span');label.className='motion-card-label';label.textContent=item.url?'Watch video ↗':'Concept preview · Channel ↗';
   a.append(img,play,title,label);group.append(a);
  }track.append(group);
 }
 if(entries.some(x=>x.url))document.getElementById('motionNote').textContent='Select a card to watch its video or visit our channel. Concept previews are labelled.';
})();
