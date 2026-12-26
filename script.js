// 图片点击放大 + 本地 UI 上传面板。学生一般不需要改这个文件。

/* ---------- 1. 作品图点击放大 ---------- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCap = document.getElementById('lightbox-cap');
const lightboxDesc = document.getElementById('lightbox-desc');
const lightboxKeywords = document.getElementById('lightbox-keywords');
const lightboxBehind = document.getElementById('lightboxBehind');
const lightboxBehindText = document.getElementById('lightboxBehindText');
const lightboxBehindImgs = document.getElementById('lightboxBehindImgs');
const closeBtn = document.querySelector('.lightbox-close');

document.querySelectorAll('.lightbox-item').forEach((item) => {
  const img = item.querySelector('img');
  const cap = item.querySelector('figcaption');
  if (!img) return;

  item.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    // 标题只取名称与副标题，排除「创作花絮」按钮的文字
    if (cap) {
      const name = cap.querySelector('span');
      const sub = cap.querySelector('small');
      lightboxCap.textContent = [name && name.textContent.trim(), sub && sub.textContent.trim()]
        .filter(Boolean).join(' ');
    } else {
      lightboxCap.textContent = '';
    }

    // 场景图：显示描述与关键词（写在卡片的 data-desc / data-keywords 上）
    const desc = item.dataset.desc;
    const keywords = item.dataset.keywords;
    if (desc) {
      lightboxDesc.textContent = desc;
      lightboxDesc.hidden = false;
    } else {
      lightboxDesc.hidden = true;
    }
    if (keywords) {
      lightboxKeywords.innerHTML = '';
      keywords.split('/').forEach((word) => {
        const tag = document.createElement('span');
        tag.textContent = word.trim();
        if (tag.textContent) lightboxKeywords.appendChild(tag);
      });
      lightboxKeywords.hidden = false;
    } else {
      lightboxKeywords.hidden = true;
    }

    // 创作花絮：卡片写了 data-behind，点开大图后直接显示内容
    if (lightboxBehind) {
      const behind = item.dataset.behind ? item.dataset.behind.trim() : '';
      const behindImgs = item.dataset.behindImgs
        ? item.dataset.behindImgs.split(',').map((s) => s.trim()).filter(Boolean)
        : [];
      const behindLabel = item.dataset.behindLabel ? item.dataset.behindLabel.trim() : '';
      const summaryLabel = lightboxBehind.querySelector('.work-behind-label');
      if (summaryLabel) summaryLabel.textContent = behindLabel || '✦ 创作花絮';
      if (behind || behindImgs.length) {
        lightboxBehindText.textContent = behind;
        lightboxBehind.removeAttribute('open'); // 每次打开都从收起状态开始
        lightboxBehind.hidden = false;
        if (lightboxBehindImgs) {
          lightboxBehindImgs.innerHTML = '';
          behindImgs.forEach((src) => {
            const thumb = document.createElement('img');
            thumb.src = src;
            thumb.alt = '查看缩略图';
            thumb.loading = 'lazy';
            thumb.style.cursor = 'zoom-in';
            thumb.addEventListener('click', () => {
              lightboxImg.src = src;
              lightboxImg.alt = thumb.alt;
            });
            lightboxBehindImgs.appendChild(thumb);
          });
          lightboxBehindImgs.hidden = behindImgs.length === 0;
        }
      } else {
        lightboxBehind.hidden = true;
      }
    }

    lightbox.hidden = false;
  });
});

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = '';
  lightboxDesc.hidden = true;
  lightboxKeywords.hidden = true;
  if (lightboxBehind) lightboxBehind.hidden = true;
  if (lightboxBehindImgs) { lightboxBehindImgs.innerHTML = ''; lightboxBehindImgs.hidden = true; }
}

closeBtn.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!lightbox.hidden) closeLightbox();
  if (!charModal.hidden) closeCharModal();
});

/* ---------- 1.6 角色详情：切图 + 信息按钮 ---------- */
const charModal = document.getElementById('charModal');
const charModalImg = document.getElementById('charModalImg');
const charImgLabel = document.getElementById('charImgLabel');
const charImgTabs = document.getElementById('charImgTabs');
const charInfoTabs = document.getElementById('charInfoTabs');
const charInfoBody = document.getElementById('charInfoBody');
const charColorStrip = document.getElementById('charColorStrip');
const charBehind = document.getElementById('charBehind');
const charBehindText = document.getElementById('charBehindText');
const charBehindImgs = document.getElementById('charBehindImgs');

// 角色声音按钮与播放器（模块级定义，供下方事件绑定使用）
const voiceBtn = document.getElementById('charVoiceBtn');
const voiceAudio = document.getElementById('charVoiceAudio');

document.querySelectorAll('.char-card').forEach((card) => {
  card.addEventListener('click', () => {
    const nameEl = card.querySelector('figcaption span');
    const roleEl = card.querySelector('figcaption small');
    document.getElementById('charModalName').textContent = nameEl ? nameEl.textContent.trim() : '';
    document.getElementById('charModalRole').textContent = roleEl ? roleEl.textContent.trim() : '';

    // 创作花絮：卡片写了 data-behind / data-behind-imgs，点开角色详情直接显示
    if (charBehind) {
      const behind = card.dataset.behind ? card.dataset.behind.trim() : '';
      const behindImgs = card.dataset.behindImgs
        ? card.dataset.behindImgs.split(',').map((s) => s.trim()).filter(Boolean)
        : [];
      if (behind || behindImgs.length) {
        charBehindText.textContent = behind;
        charBehind.removeAttribute('open'); // 每次打开都从收起状态开始
        charBehind.hidden = false;
        if (charBehindImgs) {
          charBehindImgs.innerHTML = '';
          behindImgs.forEach((src) => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = '创作花絮图';
            img.loading = 'lazy';
            charBehindImgs.appendChild(img);
          });
          charBehindImgs.hidden = behindImgs.length === 0;
        }
      } else {
        charBehind.hidden = true;
        if (charBehindImgs) { charBehindImgs.innerHTML = ''; charBehindImgs.hidden = true; }
      }
    }

    const data = card.querySelector('.char-detail-data');
    // <template> 的内容在 .content 里，不在普通 DOM 里，必须查 content
    const scope = data ? data.content : null;
    const images = scope ? [...scope.querySelectorAll('.char-image')] : [];
    // 信息按钮：性格等特点 + 材质与纹理 + 角色纹样 走同一套「文字 + 可选配图」渲染
    const fields = scope ? [...scope.querySelectorAll('.char-field, .char-material, .char-pattern')] : [];
    // 角色色卡单独渲染：一组带名称与色值的色块
    const colorCards = scope ? [...scope.querySelectorAll('.char-color-card')] : [];

    // 角色口号 slogan
    const sloganNode = scope ? scope.querySelector('.char-slogan') : null;
    const sloganEl = document.getElementById('charSlogan');
    if (sloganNode && sloganNode.textContent.trim()) {
      sloganEl.textContent = `“${sloganNode.textContent.trim()}”`;
      sloganEl.hidden = false;
    } else {
      sloganEl.hidden = true;
    }

    // 角色声音：点按钮播放，再点暂停
    const voiceNode = scope ? scope.querySelector('.char-voice') : null;
    const voiceSrc = voiceNode && voiceNode.dataset.src ? voiceNode.dataset.src.trim() : '';
    const voiceWrap = document.getElementById('charVoiceWrap');
    voiceAudio.pause();
    voiceBtn.textContent = '▶ 听角色的声音';
    if (voiceSrc) {
      voiceAudio.src = voiceSrc;
      voiceWrap.hidden = false;
    } else {
      voiceAudio.removeAttribute('src');
      voiceWrap.hidden = true;
    }

    // 图片切换按钮 + 主图
    charImgTabs.innerHTML = '';
    images.forEach((node, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = node.dataset.label || `图 ${index + 1}`;
      btn.addEventListener('click', () => showCharImage(node));
      charImgTabs.appendChild(btn);
    });
    if (images.length) showCharImage(images[0]);
    else {
      const img = card.querySelector('img');
      showCharImage({ dataset: { label: '角色形象', src: img ? img.src : '' } });
    }

    // 信息按钮（性格特点 / 角色背景 / 种族 / 宠物 / 技能 / 武器 / 服饰细节…）
    charInfoTabs.innerHTML = '';
    charInfoBody.textContent = '';
    fields.forEach((node) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = node.dataset.label || '细节';
      btn.addEventListener('click', () => {
        charInfoTabs.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        charInfoBody.innerHTML = '';
        const text = document.createElement('p');
        text.textContent = node.textContent.trim();
        charInfoBody.appendChild(text);
        // 可选：data-img 指向一张细节图，点按钮时显示在文字下方
        const imgSrc = node.dataset.img ? node.dataset.img.trim() : '';
        if (imgSrc) {
          const img = document.createElement('img');
          img.className = 'char-info-img';
          img.src = imgSrc;
          img.alt = node.dataset.label || '细节图';
          img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxCap.textContent = node.dataset.label || '';
            lightboxDesc.hidden = true;
            lightboxKeywords.hidden = true;
            lightbox.hidden = false;
          });
          charInfoBody.appendChild(img);
        }
      });
      charInfoTabs.appendChild(btn);
    });
    // 角色色卡：渲染到左侧立绘下方，打开详情即可看到，不用再点信息按钮
    charColorStrip.innerHTML = '';
    const swatches = colorCards.length
      ? [...colorCards[0].querySelectorAll('.char-color')]
      : [];
    if (swatches.length) {
      const title = document.createElement('p');
      title.className = 'char-color-strip-title';
      title.textContent = colorCards[0].dataset.label || '角色色卡';
      charColorStrip.appendChild(title);
      const grid = document.createElement('div');
      grid.className = 'char-color-grid';
      swatches.forEach((c) => {
        const item = document.createElement('div');
        item.className = 'char-color-item';
        const chip = document.createElement('span');
        chip.className = 'char-color-chip';
        chip.style.background = c.dataset.value || '#888';
        const label = document.createElement('span');
        label.className = 'char-color-name';
        label.textContent = c.dataset.name || '未命名';
        const val = document.createElement('small');
        val.className = 'char-color-value';
        val.textContent = c.dataset.value || '';
        item.appendChild(chip);
        item.appendChild(label);
        item.appendChild(val);
        grid.appendChild(item);
      });
      charColorStrip.appendChild(grid);
      charColorStrip.hidden = false;
    } else {
      charColorStrip.hidden = true;
    }

    if (fields.length) {
      charInfoTabs.querySelector('button').click();
      charInfoTabs.style.display = '';
    } else {
      charInfoTabs.style.display = 'none';
      charInfoBody.textContent = '这张卡片还没有填写角色信息，在 <template> 里加一个 char-field 即可。';
    }

    charModal.hidden = false;
  });
});

function showCharImage(node) {
  charModalImg.src = node.dataset.src || '';
  charModalImg.alt = node.dataset.label || '角色图片';
  charImgLabel.textContent = node.dataset.label || '';
  charImgTabs.querySelectorAll('button').forEach((b) => {
    b.classList.toggle('active', b.textContent.trim() === (node.dataset.label || ''));
  });
}

voiceBtn.addEventListener('click', () => {
  if (voiceAudio.paused) {
    voiceAudio.play().then(() => { voiceBtn.textContent = '❚❚ 暂停'; }).catch(() => {});
  } else {
    voiceAudio.pause();
    voiceBtn.textContent = '▶ 听角色的声音';
  }
});
voiceAudio.addEventListener('ended', () => { voiceBtn.textContent = '▶ 听角色的声音'; });

function closeCharModal() {
  charModal.hidden = true;
  charModalImg.src = '';
  if (charColorStrip) {
    charColorStrip.hidden = true;
    charColorStrip.innerHTML = '';
  }
  if (charBehind) charBehind.hidden = true;
  if (charBehindImgs) { charBehindImgs.innerHTML = ''; charBehindImgs.hidden = true; }
  document.getElementById('charVoiceAudio').pause();
}

charModal.querySelector('.char-modal-close').addEventListener('click', closeCharModal);
charModal.addEventListener('click', (event) => {
  if (event.target === charModal) closeCharModal();
});

/* ---------- 1.5 标题头图：点 Banner 上的按钮直接换 ---------- */
document.querySelectorAll('.banner-replace').forEach((btn) => {
  btn.addEventListener('click', (event) => {
    // 头图按钮在创作花絮折叠卡片的 summary 里，点替换时不要顺带展开卡片
    if (btn.closest('summary')) {
      event.preventDefault();
      event.stopPropagation();
    }
    const id = btn.dataset.banner;
    const input = document.querySelector(`.banner-file[data-banner="${id}"]`);
    if (input) input.click();
  });
});

document.querySelectorAll('.banner-file').forEach((input) => {
  input.addEventListener('click', (event) => {
    if (input.closest('summary')) event.stopPropagation();
  });
  input.addEventListener('change', () => {
    const file = input.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('图片建议小于 2MB，避免浏览器存储不足。');
      return;
    }
    const id = input.dataset.banner;
    const reader = new FileReader();
    reader.onload = () => {
      applyTarget(id, reader.result);
      settings.images[id] = reader.result;
      saveSettings();
    };
    reader.readAsDataURL(file);
  });
});

/* ---------- 1.6 首屏背景：点「替换背景」直接换 ---------- */
const heroReplace = document.getElementById('heroReplace');
const heroFile = document.getElementById('heroFile');
if (heroReplace && heroFile) {
  heroReplace.addEventListener('click', () => heroFile.click());
  heroFile.addEventListener('change', () => {
    const file = heroFile.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('图片建议小于 2MB，避免浏览器存储不足。');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      applyTarget('hero', reader.result);
      settings.images.hero = reader.result;
      saveSettings();
    };
    reader.readAsDataURL(file);
  });
}

/* ---------- 2. 本地 UI 上传面板 ---------- */
const STORAGE_KEY = 'magic-world-ui-v1';
const uiToggle = document.getElementById('uiToggle');
const uiPanel = document.getElementById('uiPanel');
const uiClose = document.getElementById('uiClose');
const uiReset = document.getElementById('uiReset');

let settings = { images: {}, colors: {} };

function applyTarget(target, value) {
  if (target === 'logo') {
    document.getElementById('siteLogo').src = value;
  } else if (target === 'hero') {
    const heroBg = document.getElementById('heroBg');
    // 叠一层半透明暗色，保证标题文字可读
    heroBg.style.backgroundImage = `linear-gradient(rgba(16,22,15,0.5), rgba(16,22,15,0.5)), url("${value}")`;
    heroBg.style.opacity = '1';
  } else {
    const banner = document.getElementById(target);
    const img = banner && banner.querySelector('img');
    if (img) img.src = value;
  }
}

function applyColor(name, value) {
  document.documentElement.style.setProperty(name, value);
  const input = document.querySelector(`[data-color="${name}"]`);
  if (input) input.value = value;
}

function saveSettings() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (error) {
    alert('浏览器存储空间不足，建议换更小的图片。');
  }
}

function loadSettings() {
  try {
    // 首次加载前清除旧版本手动上传的缓存背景，避免覆盖默认 KV
    localStorage.removeItem(STORAGE_KEY);
    settings = { images: {}, colors: {} };
  } catch (error) {
    settings = { images: {}, colors: {} };
  }
}

// 初始化颜色输入框的默认值
const goldInput = document.querySelector('[data-color="--gold"]');
if (goldInput) {
  goldInput.value = getComputedStyle(document.documentElement)
    .getPropertyValue('--gold').trim() || '#d8b46a';
}

if (uiToggle && uiPanel) {
  uiToggle.addEventListener('click', () => {
    const willShow = uiPanel.hidden;
    uiPanel.hidden = !willShow;
    uiToggle.setAttribute('aria-expanded', String(willShow));
  });
}

if (uiClose && uiPanel && uiToggle) {
  uiClose.addEventListener('click', () => {
    uiPanel.hidden = true;
    uiToggle.setAttribute('aria-expanded', 'false');
  });
}

document.querySelectorAll('[data-target]').forEach((input) => {
  input.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('图片建议小于 2MB，避免浏览器存储不足。');
      return;
    }
    const target = input.dataset.target;
    const reader = new FileReader();
    reader.onload = () => {
      applyTarget(target, reader.result);
      settings.images[target] = reader.result;
      saveSettings();
    };
    reader.readAsDataURL(file);
  });
});

document.querySelectorAll('[data-color]').forEach((input) => {
  input.addEventListener('input', () => {
    const name = input.dataset.color;
    applyColor(name, input.value);
    settings.colors[name] = input.value;
    saveSettings();
  });
});

if (uiReset) {
  uiReset.addEventListener('click', () => {
    if (confirm('恢复默认？你上传的图片和配色会清除。')) {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    }
  });
}

loadSettings();

/* ---------- 角色营地可点击热区 ---------- */
// 各热区对应的跳转锚点；后续补充文案时可同时调整这里的目标
const campTargets = {
  profile: '#top',
  mail: '#characters',
  task: '#world',
  store: '#scenes',
  coin: '#characters',
  setting: '#top',
  title: '#camp',
  enter: '#characters',
  role: '#characters',
  rest: '#world',
  start: '#video'
};
document.querySelectorAll('.hotspot').forEach((btn) => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    const target = campTargets[action];
    if (target) {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ---------- 3. 交互增强：苔藓小花生长、滚动入场、点击微粒、滚动高亮 ---------- */
(function () {
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 3.1 导航项：自动生成一枚悬停生长的小苔藓花 */
  const navLinks = [...document.querySelectorAll('.site-header nav a')];
  navLinks.forEach((a) => {
    const sprout = document.createElement('span');
    sprout.className = 'nav-sprout';
    sprout.setAttribute('aria-hidden', 'true');
    sprout.innerHTML = '<i class="stem"></i><i class="leaf l"></i><i class="leaf r"></i><i class="bloom"></i>';
    a.appendChild(sprout);
  });

  /* 3.2 滚动入场：进入视口后淡入上浮 */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const upTargets = document.querySelectorAll('.section-head, .world-grid, .world-keywords, .video-wrap, .camp-ui');
    const fadeTargets = document.querySelectorAll('.card, .media-card, .world-dim');
    upTargets.forEach((el) => el.classList.add('reveal', 'up'));
    fadeTargets.forEach((el) => el.classList.add('reveal'));

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  }

  /* 3.3 点击 / 按下时在光标处迸发苔藓与小花微粒 */
  const layer = document.createElement('div');
  layer.className = 'burst-layer';
  document.body.appendChild(layer);
  const burstColors = ['#c8a25a', '#6f8a5a', '#8aa86a', '#b3b6a4'];

  function burst(x, y) {
    if (reduceMotion) return;
    const count = 7;
    for (let i = 0; i < count; i += 1) {
      const p = document.createElement('span');
      const leaf = i % 2 === 0;
      p.className = 'burst-particle' + (leaf ? ' leaf' : '');
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const dist = 28 + Math.random() * 26;
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.background = burstColors[i % burstColors.length];
      p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      p.style.setProperty('--dy', `${Math.sin(angle) * dist - 12}px`);
      layer.appendChild(p);
      p.addEventListener('animationend', () => p.remove());
    }
  }

  const burstSelector = '.site-header nav a, .btn, .card, .media-card, .hotspot, .world-keywords span, .world-dim summary, .cta, .card-label';
  document.addEventListener('pointerdown', (event) => {
    const target = event.target.closest(burstSelector);
    if (!target) return;
    burst(event.clientX, event.clientY);
  });

  /* 3.4 首屏飘叶：缓慢上浮的小叶片 */
  const petalsBox = document.querySelector('.hero-petals');
  if (petalsBox && !reduceMotion) {
    for (let i = 0; i < 10; i += 1) {
      const leaf = document.createElement('i');
      leaf.style.left = `${Math.random() * 100}%`;
      leaf.style.animationDuration = `${9 + Math.random() * 7}s`;
      leaf.style.animationDelay = `${-Math.random() * 12}s`;
      const scale = 0.6 + Math.random() * 0.8;
      leaf.style.transform = `scale(${scale})`;
      petalsBox.appendChild(leaf);
    }
  }

  /* 3.5 滚动监听：当前所在板块的导航项高亮 */
  const sections = [...document.querySelectorAll('main section[id]')];
  const linkByHash = {};
  navLinks.forEach((a) => { linkByHash[a.getAttribute('href')] = a; });

  function onScroll() {
    const y = window.scrollY + 140;
    let current = '';
    sections.forEach((sec) => {
      if (sec.offsetTop <= y) current = sec.id;
    });
    navLinks.forEach((a) => a.classList.remove('active'));
    if (linkByHash[`#${current}`]) linkByHash[`#${current}`].classList.add('active');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
