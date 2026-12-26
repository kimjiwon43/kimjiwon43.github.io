{
  const toast = document.getElementById('toast');
  let timer;
  const say = text => {
    toast.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(() => { toast.textContent = ''; }, 2600);
  };

  // 휴대폰은 공유 창, PC는 주소 복사
  document.getElementById('share').addEventListener('click', async () => {
    const url = 'https://kimjiwon43.github.io/';
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ title: '찌워잉 게임방', text: '설치 없이 바로 하는 작은 게임들', url }); } catch { /* 공유 취소 */ }
      return;
    }
    try { await navigator.clipboard.writeText(url); say('주소를 복사했어요'); }
    catch { say(url); }
  });

  // 플레이 장면(GIF)은 용량이 커서 눌렀을 때만 불러온다
  for (const button of document.querySelectorAll('[data-gif]')) {
    const img = button.parentElement.querySelector('img');
    const still = { src: img.src, alt: img.alt };
    const label = button.textContent;
    let playing = false;
    button.addEventListener('click', () => {
      if (playing) {
        img.src = still.src; img.alt = still.alt;
        button.textContent = label; playing = false;
        return;
      }
      button.disabled = true;
      button.textContent = '불러오는 중';
      const gif = new Image();
      gif.onload = () => {
        img.src = gif.src; img.alt = button.dataset.alt;
        button.textContent = '표지 보기'; button.disabled = false; playing = true;
      };
      gif.onerror = () => {
        button.textContent = label; button.disabled = false;
        say('장면을 불러오지 못했어요');
      };
      gif.src = button.dataset.gif;
    });
  }
}
