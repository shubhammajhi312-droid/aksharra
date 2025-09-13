function nextCard(n){
  document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
  document.getElementById('card'+n).classList.add('active');
  if(n===0 || n===4) generateRoses();
}

// Overlay Tap Me
function openFirstCard(){
  document.getElementById('overlay').style.display = 'none';
  document.getElementById('card0').classList.add('active');
  const bgMusic = document.getElementById("bgMusic");
  bgMusic.muted = false;
  bgMusic.play();
}

// Floating hearts
setInterval(()=>{
  const heart = document.createElement('div');
  heart.className='heart';
  heart.innerHTML='❤️';
  heart.style.left=Math.random()*100+'vw';
  heart.style.fontSize=(Math.random()*20+15)+'px';
  heart.style.animationDuration=(5+Math.random()*3)+'s';
  document.body.appendChild(heart);
  setTimeout(()=>heart.remove(),8000);
},700);

// Roses
function generateRoses(){
  for(let i=0;i<20;i++){
    const rose=document.createElement('div');
    rose.className='rose';
    rose.innerHTML='🌹';
    rose.style.left=Math.random()*100+'vw';
    rose.style.fontSize=(Math.random()*25+20)+'px';
    rose.style.animationDuration=(5+Math.random()*5)+'s';
    document.body.appendChild(rose);
    setTimeout(()=>rose.remove(),10000);
  }
}

// Auto-play muted until first tap
window.onload=()=>{
  const bgMusic=document.getElementById("bgMusic");
  bgMusic.play().catch(()=>{
    document.addEventListener('click',()=>{ bgMusic.play(); }, {once:true});
  });
  generateRoses();
};
