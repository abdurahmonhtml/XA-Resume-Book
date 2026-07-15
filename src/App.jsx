import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import HTMLFlipBook from 'react-pageflip';
import avatarImg from "./assets/photo_2026-07-14_14-39-25.jpg"

function App() {
  const githubProjects = [
    { name: "XA-Weather", link: "https://github.com/abdurahmonhtml/XA-Weather" },
    { name: "XA-Book", link: "https://github.com/abdurahmonhtml/XA-Book" },
    { name: "XA-Card React", link: "https://github.com/abdurahmonhtml/XA-card-react.js" },
    { name: "XA-Clock", link: "https://github.com/abdurahmonhtml/XA-clock" },
    { name: "XA-Amaliyot", link: "https://github.com/abdurahmonhtml/XA-Amaliyot" },
    { name: "XA-Amaliyot CSS", link: "https://github.com/abdurahmonhtml/XA-Amaliyot_css" },
    { name: "XA-Random-user", link: "https://github.com/abdurahmonhtml/XA-Random-user" },
    { name: "XA-Google Form", link: "https://github.com/abdurahmonhtml/XA-google-form" },
    { name: "XA-QR Screen", link: "https://github.com/abdurahmonhtml/XA-QR-Screen" },
    { name: "XA-Timer", link: "https://github.com/abdurahmonhtml/XA-Timer" }
  ];

  return (
    <div className="app-container">
      <HTMLFlipBook
        width={450}
        height={600}
        size="fixed"
        showCover={true}
        drawShadow={true}
        maxShadowOpacity={0.5}
        flippingTime={800}
        usePortrait={false}
        startPage={0}
        className="flip-book"
      >
        <div className="page cover">
          <div className="cover-bg-pattern"></div>
          <div className="cover-content">
            <div className="avatar-ring">
              <div className="avatar">
                <img
                  src={avatarImg}
                  alt="Abdurahmon Xolmatov"
                />
              </div>
            </div>
            <h1 className="name">Abdurahmon Xolmatov</h1>
            <p className="role">Veb Dasturchi</p>
            <div className="stats">
              <div className="stat">
                <span className="stat-num">1</span>
                <span className="stat-label">Yil Tajriba</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <span className="stat-num">8</span>
                <span className="stat-label">Texnologiya</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <span className="stat-num">10</span>
                <span className="stat-label">Loyiha</span>
              </div>
            </div>
          </div>
        </div>

        <div className="page page-inner">
          <div className="page-wrapper">
            <div className="section-title mb-4">
              <span className="title-dot"></span>
              <h2>Men Haqimda</h2>
            </div>
            <div className="bio mb-4">
              <p className="mb-3">
                Salom! Men Abdurahmon Xolmatov. 2010-yil 22-aprelda tug'ilganman. Yoshim 16 da.
              </p>
              <p>
                1 yildan beri IT sohasida o'rganib yuribman va HTML, CSS, Sass,
                Tailwind CSS, Bootstrap, JavaScript, TypeScript va React JS
                bilan ishlayapman.
              </p>
            </div>
            <div className="info-list">
              <div className="info-item">
                <div className="info-icon-box">📅</div>
                <div className="info-text">
                  <strong>Tug'ilgan sana</strong>
                  <span>22 aprel 2010</span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon-box">📚</div>
                <div className="info-text">
                  <strong>Ta'lim</strong>
                  <span>9-sinf</span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon-box">💻</div>
                <div className="info-text">
                  <strong>Yo'nalish</strong>
                  <span>Frontend Dasturlash</span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon-box">🌍</div>
                <div className="info-text">
                  <strong>Manzil</strong>
                  <span>O'zbekiston</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="page page-inner">
          <div className="page-wrapper">
            <div className="section-title mb-4">
              <span className="title-dot"></span>
              <h2>Ko'nikmalar</h2>
            </div>
            <div className="skills-list">
              <div className="skill-item">
                <div className="skill-header">
                  <span className="skill-icon">📄</span>
                  <span className="skill-name">HTML</span>
                  <span className="skill-percent">90%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: '90%' }}></div>
                </div>
              </div>

              <div className="skill-item">
                <div className="skill-header">
                  <span className="skill-icon">🎨</span>
                  <span className="skill-name">CSS</span>
                  <span className="skill-percent">85%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: '85%' }}></div>
                </div>
              </div>

              <div className="skill-item">
                <div className="skill-header">
                  <span className="skill-icon">💅</span>
                  <span className="skill-name">Sass</span>
                  <span className="skill-percent">75%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: '75%' }}></div>
                </div>
              </div>

              <div className="skill-item">
                <div className="skill-header">
                  <span className="skill-icon">🎯</span>
                  <span className="skill-name">Tailwind CSS</span>
                  <span className="skill-percent">80%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: '80%' }}></div>
                </div>
              </div>

              <div className="skill-item">
                <div className="skill-header">
                  <span className="skill-icon">🅱️</span>
                  <span className="skill-name">Bootstrap</span>
                  <span className="skill-percent">82%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: '82%' }}></div>
                </div>
              </div>

              <div className="skill-item">
                <div className="skill-header">
                  <span className="skill-icon">⚡</span>
                  <span className="skill-name">JavaScript</span>
                  <span className="skill-percent">78%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: '78%' }}></div>
                </div>
              </div>

              <div className="skill-item">
                <div className="skill-header">
                  <span className="skill-icon">🔷</span>
                  <span className="skill-name">TypeScript</span>
                  <span className="skill-percent">70%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: '70%' }}></div>
                </div>
              </div>

              <div className="skill-item">
                <div className="skill-header">
                  <span className="skill-icon">⚛️</span>
                  <span className="skill-name">React JS</span>
                  <span className="skill-percent">72%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: '72%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {githubProjects.map((project, index) => (
          <div className="page page-inner" key={index}>
            <div className="page-wrapper">
              <div className="project-top mb-3">
                <span className="project-num">{index + 1}</span>
                <h2 className="project-title">{project.name}</h2>
              </div>
              <div className="project-card">
                <div className="project-visual">
                  <div className="project-placeholder">
                    <span className="project-placeholder-icon">🚀</span>
                    <span>{project.name} Preview</span>
                  </div>
                </div>
                <p className="project-desc">
                  Bu loyiha zamonaviy veb-ilova bo'lib, yuqoridagi
                  texnologiyalar yordamida yaratilgan.
                </p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-btn"
                >
                  🐙 GitHubda Ko'rish
                </a>
              </div>
            </div>
          </div>
        ))}

        <div className="page back-cover">
          <div className="back-cover-content">
            <div className="back-cover-icon">💻</div>
            <h2>Rahmat!</h2>
            <p>Diqqatingiz uchun tashakkur</p>
            <div className="back-cover-links">
              <a
                href="https://github.com/abdurahmonhtml"
                target="_blank"
                rel="noopener noreferrer"
                className="back-link"
              >
                🐙 GitHub
              </a>
              <a
                href="https://web.telegram.org/@x_a_010"
                target="_blank"
                rel="noopener noreferrer"
                className="back-link"
              >
                ✈️ Telegram
              </a>
              <a
                href="tel:+998980778002"
                className="back-link"
              >
                📞 Telefon
              </a>
              <a
                href="mailto:xolmatovabdurahmon27@gmail.com"
                className="back-link"
              >
                ✉️ Email
              </a>
            </div>
          </div>
        </div>
      </HTMLFlipBook>
    </div>
  );
}

export default App;