/* ==========================================================================
   文艺清新风格个人网站核心 JS 逻辑 (Core JavaScript)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 初始化主题设置
  initTheme();

  // 初始化移动端导航菜单
  initMobileMenu();

  // 初始化滚动效果与阅读进度条
  initScrollEffects();

  // 初始化回忆录阅读工具面板（字号调节、阅读背景切换）
  initReadingTools();

  // 初始化滚动渐显动效 (Scroll Reveal)
  initScrollReveal();
});

/**
 * 1. 主题切换与初始化
 */
function initTheme() {
  const themeBtns = document.querySelectorAll('.theme-btn');
  if (!themeBtns.length) return;

  // 从本地存储读取主题，若无则默认为 'light'
  const savedTheme = localStorage.getItem('site-theme') || 'light';
  setTheme(savedTheme);

  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-set-theme');
      setTheme(theme);
    });
  });
}

function setTheme(themeName) {
  // 设置文档属性
  if (themeName === 'light') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', themeName);
  }

  // 保存至本地存储
  localStorage.setItem('site-theme', themeName);

  // 更新控制按钮的高亮状态
  const themeBtns = document.querySelectorAll('.theme-btn');
  themeBtns.forEach(btn => {
    if (btn.getAttribute('data-set-theme') === themeName) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // 触发一次阅读面板背景的联动（如果存在）
  const warmBtn = document.querySelector('.panel-btn[data-action="theme-warm"]');
  const darkBtn = document.querySelector('.panel-btn[data-action="theme-dark"]');
  const lightBtn = document.querySelector('.panel-btn[data-action="theme-light"]');
  
  if (warmBtn && darkBtn && lightBtn) {
    [warmBtn, darkBtn, lightBtn].forEach(b => b.classList.remove('active'));
    if (themeName === 'warm') warmBtn.classList.add('active');
    else if (themeName === 'dark') darkBtn.classList.add('active');
    else lightBtn.classList.add('active');
  }
}

/**
 * 2. 移动端导航菜单
 */
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (!menuToggle || !navMenu) return;

  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    navMenu.classList.toggle('active');
    
    // 改变按钮图标
    const icon = menuToggle.querySelector('i');
    if (icon) {
      if (navMenu.classList.contains('active')) {
        icon.className = 'ri-close-line'; // 使用 Remix Icon 风格
      } else {
        icon.className = 'ri-menu-line';
      }
    }
  });

  // 点击外部关闭菜单
  document.addEventListener('click', () => {
    if (navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      const icon = menuToggle.querySelector('i');
      if (icon) icon.className = 'ri-menu-line';
    }
  });
}

/**
 * 3. 滚动效果与阅读进度条
 */
function initScrollEffects() {
  const header = document.querySelector('header');
  const progressBar = document.querySelector('.progress-bar');
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;

    // 1) 导航栏滚动阴影与缩减高度
    if (header) {
      if (scrollTop > 50) {
        header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.03)';
        header.querySelector('.nav-container').style.height = '3.8rem';
      } else {
        header.style.boxShadow = 'none';
        header.querySelector('.nav-container').style.height = '4.5rem';
      }
    }

    // 2) 动态阅读进度条
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const scrolled = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrolled + '%';
      }
    }
  });
}

/**
 * 4. 回忆录沉浸阅读工具面板 (字号调节、文章页主题切换)
 */
function initReadingTools() {
  const articleContent = document.querySelector('.article-content');
  const fontDecBtn = document.querySelector('.panel-btn[data-action="font-dec"]');
  const fontIncBtn = document.querySelector('.panel-btn[data-action="font-inc"]');
  
  const themeWarmBtn = document.querySelector('.panel-btn[data-action="theme-warm"]');
  const themeDarkBtn = document.querySelector('.panel-btn[data-action="theme-dark"]');
  const themeLightBtn = document.querySelector('.panel-btn[data-action="theme-light"]');

  if (!articleContent) return;

  // 1) 字号缩放逻辑
  let currentFontSizeLevel = 0; // 0: 正常, 1: 较大(large), 2: 特大(xlarge)
  
  if (fontDecBtn && fontIncBtn) {
    fontIncBtn.addEventListener('click', () => {
      if (currentFontSizeLevel < 2) {
        currentFontSizeLevel++;
        updateFontSizeClass();
      }
    });

    fontDecBtn.addEventListener('click', () => {
      if (currentFontSizeLevel > 0) {
        currentFontSizeLevel--;
        updateFontSizeClass();
      }
    });
  }

  function updateFontSizeClass() {
    articleContent.classList.remove('font-large', 'font-xlarge');
    if (currentFontSizeLevel === 1) {
      articleContent.classList.add('font-large');
    } else if (currentFontSizeLevel === 2) {
      articleContent.classList.add('font-xlarge');
    }
  }

  // 2) 阅读面板内的背景主题快捷切换
  if (themeWarmBtn) {
    themeWarmBtn.addEventListener('click', () => setTheme('warm'));
  }
  if (themeDarkBtn) {
    themeDarkBtn.addEventListener('click', () => setTheme('dark'));
  }
  if (themeLightBtn) {
    themeLightBtn.addEventListener('click', () => setTheme('light'));
  }
}

/**
 * 5. 滚动渐显动效 (Scroll Reveal)
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // 一旦显示，就取消观察，减少性能开销
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1, // 元素显示 10% 时触发
    rootMargin: '0px 0px -50px 0px' // 视口底部收缩 50px 触发
  });

  revealElements.forEach(el => {
    observer.observe(el);
    // 增加初始 CSS 状态（淡出、微向下偏移）
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1), transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
  });

  // 编写专用的 CSS 控制 active 状态
  const style = document.createElement('style');
  style.innerHTML = `
    .reveal.active {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);
}
