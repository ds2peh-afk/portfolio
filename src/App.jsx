import { useEffect, useState } from 'react'

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 5h11v11M19 5 5 19" />
  </svg>
)

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7.4A5.8 5.8 0 0 0 19.2 3 5.4 5.4 0 0 0 19 .8S17.8.4 15 2.4a13.4 13.4 0 0 0-7 0C5.2.4 4 .8 4 .8A5.4 5.4 0 0 0 3.8 3a5.8 5.8 0 0 0-1.6 4.1c0 5.8 3.5 7 6.8 7.4a4.8 4.8 0 0 0-1 3.5v4" />
  </svg>
)

const projects = [
  {
    id: '01',
    title: 'Moodary',
    category: 'WEB APP',
    type: 'frontend',
    description: '하루의 감정을 기록하고 돌아보는 감성 다이어리 서비스',
    tags: ['React', 'TypeScript', 'Firebase'],
    theme: 'purple',
    visual: (
      <div className="moodary-ui">
        <div className="mini-nav"><span>moodary.</span><i /></div>
        <div className="mood-card">
          <small>오늘 기분은 어땠나요?</small>
          <div className="moods">
            <span>☀</span><span>☺</span><span>☁</span><span>☂</span>
          </div>
        </div>
        <div className="mood-lines"><i /><i /><i /></div>
      </div>
    ),
  },
  {
    id: '02',
    title: 'WeMeet',
    category: 'MOBILE UI/UX',
    type: 'design',
    description: '복잡한 일정 조율을 쉽고 빠르게 만드는 약속 관리 앱',
    tags: ['Figma', 'React', 'Node.js'],
    theme: 'blue',
    visual: (
      <div className="phones-ui">
        <div className="phone">
          <div className="phone-head"><i /><b>6월</b><i /></div>
          <div className="calendar-dots">
            {Array.from({ length: 20 }).map((_, index) => <i key={index} />)}
          </div>
          <span className="schedule-pill">팀 프로젝트</span>
        </div>
        <div className="phone phone-back">
          <b>새 약속</b>
          <div className="avatar-row"><i /><i /><i /></div>
          <div className="phone-lines"><span /><span /><span /></div>
          <button>약속 만들기</button>
        </div>
      </div>
    ),
  },
  {
    id: '03',
    title: 'Green Step',
    category: 'WEB SERVICE',
    type: 'frontend',
    description: '작은 친환경 실천을 습관으로 연결하는 챌린지 플랫폼',
    tags: ['Next.js', 'SCSS', 'Supabase'],
    theme: 'green',
    visual: (
      <div className="green-ui">
        <div className="leaf">g</div>
        <div className="green-copy">
          <small>TODAY'S STEP</small>
          <b>일회용 컵 대신<br />텀블러 사용하기</b>
          <span><i style={{ width: '72%' }} /></span>
        </div>
        <div className="step-count"><b>12</b><small>days</small></div>
      </div>
    ),
  },
]

const skills = [
  ['01', 'Frontend', 'React · JavaScript · TypeScript · HTML/CSS'],
  ['02', 'Design', 'Figma · Responsive UI · Design System'],
  ['03', 'Tools', 'Git · Vite · Firebase · REST API'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
      }),
      { threshold: 0.15 },
    )

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [filter])

  const visibleProjects = projects.filter(
    (project) => filter === 'all' || project.type === filter,
  )

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <a className="logo" href="#top" onClick={closeMenu}>HEEJOON<span>.</span></a>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="메뉴 열기"
          aria-expanded={menuOpen}
        >
          <span /><span />
        </button>
        <nav className={menuOpen ? 'open' : ''}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Contact <ArrowIcon /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-copy">
            <p className="eyebrow">FRONTEND DEVELOPER · UI DESIGNER</p>
            <h1>
              생각을 <span className="accent-text">경험</span>으로,<br />
              아이디어를 <span className="outlined-text">화면</span>으로.
            </h1>
            <p className="hero-description">
              안녕하세요, 사용자와 기술 사이를 연결하는<br />
              프론트엔드 개발자 <strong>박희준</strong>입니다.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#work">프로젝트 보기 <ArrowIcon /></a>
              <a className="text-button" href="#contact">함께 이야기하기 <span>↗</span></a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <span className="code-tag tag-open">&lt;create&gt;</span>
            <div className="portrait">
              <div className="portrait-shadow" />
              <div className="portrait-head">
                <div className="hair" />
                <div className="ear left" />
                <div className="ear right" />
                <div className="face">
                  <i className="eye left" /><i className="eye right" />
                  <i className="nose" /><i className="smile" />
                </div>
              </div>
              <div className="portrait-body">
                <div className="neck" />
                <div className="shirt" />
              </div>
            </div>
            <span className="code-tag tag-close">&lt;/create&gt;</span>
            <div className="status-card"><i /> AVAILABLE FOR WORK</div>
          </div>
          <a className="scroll-hint" href="#about"><span>SCROLL</span><i /></a>
        </section>

        <section className="about section" id="about">
          <div className="section-label reveal"><span>01</span> ABOUT ME</div>
          <div className="about-grid reveal">
            <h2>좋은 화면은<br />좋은 <em>이해</em>에서<br />시작된다고 믿습니다.</h2>
            <div className="about-copy">
              <p>
                예쁜 화면을 넘어, 사용자가 자연스럽게 이해하고 행동할 수 있는
                경험을 만듭니다. 작은 디테일을 놓치지 않으면서도 전체 흐름을
                바라보는 개발자가 되고 싶습니다.
              </p>
              <p>
                새로운 기술을 배우고 적용하는 과정을 좋아하며, 동료와 아이디어를
                나누고 더 나은 답을 찾아가는 일에 즐거움을 느낍니다.
              </p>
              <div className="quick-facts">
                <div><b>03+</b><span>완성한 프로젝트</span></div>
                <div><b>100%</b><span>배움에 대한 열정</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="work-head reveal">
            <div>
              <div className="section-label light"><span>02</span> SELECTED WORK</div>
              <h2>만든 것들<span>.</span></h2>
            </div>
            <div className="filters" aria-label="프로젝트 필터">
              {[
                ['all', '전체'],
                ['frontend', '개발'],
                ['design', '디자인'],
              ].map(([value, label]) => (
                <button
                  key={value}
                  className={filter === value ? 'active' : ''}
                  onClick={() => setFilter(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="project-list">
            {visibleProjects.map((project) => (
              <article className="project-card reveal" key={project.id}>
                <div className={`project-visual ${project.theme}`}>{project.visual}</div>
                <div className="project-info">
                  <div className="project-number">{project.id}</div>
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <a href="#contact" aria-label={`${project.title} 자세히 보기`}>
                    프로젝트 보기 <ExternalIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-label reveal"><span>03</span> WHAT I DO</div>
          <div className="skills-heading reveal">
            <h2>기술은 도구,<br /><em>경험</em>이 목적.</h2>
            <p>아이디어를 실제 서비스로 연결하기 위해<br />필요한 기술을 꾸준히 익힙니다.</p>
          </div>
          <div className="skill-list reveal">
            {skills.map(([number, title, detail]) => (
              <div className="skill-row" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
                <i>↗</i>
              </div>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-orbit" />
          <div className="contact-content reveal">
            <div className="section-label light"><span>04</span> CONTACT</div>
            <p>새로운 아이디어가 있으신가요?</p>
            <h2>같이 멋진 걸<br /><em>만들어봐요.</em></h2>
            <a href="mailto:hello@heejoon.dev">hello@heejoon.dev <ArrowIcon /></a>
          </div>
        </section>
      </main>

      <footer>
        <a className="logo footer-logo" href="#top">HEEJOON<span>.</span></a>
        <p>© 2026 PARK HEEJOON. ALL RIGHTS RESERVED.</p>
        <div>
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a href="#top" aria-label="맨 위로">↑</a>
        </div>
      </footer>
    </>
  )
}

export default App
