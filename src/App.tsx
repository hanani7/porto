import { useRef, useEffect } from 'react'
import { Github, Linkedin, Mail, Phone, MapPin, ChevronDown, ExternalLink, Briefcase, Code, GraduationCap } from 'lucide-react'

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const profile = {
  name: 'Hasna Nur Hanani',
  pronouns: 'She/Her',
  title: 'IT Developer',
  degree: 'Bachelor Degree of Informatic Engineering',
  uni: 'UPN "Veteran" Yogyakarta',
  links: [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/hashasna', label: 'linkedin.com/in/hashasna' },
    { icon: Github, href: 'https://github.com/hashasna', label: 'github.com/hashasna' },
    { icon: Mail, href: 'mailto:hasnanani@gmail.com', label: 'hasnanani@gmail.com' },
    { icon: Phone, href: 'tel:+62895379572477', label: '+62 895 3795 72477' },
  ],
}

const experiences = [
  {
    role: 'IT Developer',
    company: 'PT. Adidata Informatika Jakarta',
    location: 'Jakarta',
    periods: [
      {
        desc: 'Risk Operational Website Bank Project',
        date: 'Apr 2023 – Jul 2023',
        points: [
          'Developed APIs as Java developer in Risk Operational Website',
          'Analyzed entity-relational data in development environment',
          'Tested APIs in Postman',
        ],
      },
      {
        desc: 'Mobile Banking Project — API Gateway',
        date: 'Jul 2023 – Now',
        points: [
          'Developed Internal & External APIs for Mobile Banking API Gateway',
          'Documented APIs in Git, supported testing, bug fixing & deployment',
          'Tested connections, integrated APIs, collaborated cross-team',
        ],
      },
    ],
  },
  {
    role: 'Junior Java Developer',
    company: 'PT. Infosys Solusi Terpadu Yogyakarta',
    location: 'Yogyakarta',
    periods: [
      {
        desc: 'Mobile Banking Project — Backend',
        date: 'Jan 2022 – Jan 2023',
        points: [
          'Implemented Java code to build menu & backend logic',
          'Managed database with SQL queries',
          'Supported QA testing, bug fixing & UAT',
          'Collaborated with developers on issue resolution',
        ],
      },
    ],
  },
]

const skills = [
  { category: 'Programming Language', items: ['Java', 'JavaScript', 'TypeScript'] },
  { category: 'Database', items: ['SQL (MySQL)', 'DBeaver'] },
  { category: 'Tools', items: ['NetBeans', 'IntelliJ IDEA', 'Axway API Gateway', 'VS Code'] },
  { category: 'Version Control', items: ['Git', 'GitHub'] },
  { category: 'Web', items: ['React', 'Tailwind CSS', 'HTML/CSS'] },
]

const education = {
  school: 'Universitas Pembangunan Nasional "Veteran" Yogyakarta',
  degree: 'Bachelor of Informatic Engineering',
  period: '2015 – 2021',
  gpa: '3.30',
  thesis: 'Fuzzy String Matching For Semi-Automation of Words Matching With Jaro Winkler Distance Algorithm on Microsoft Word Documents',
  thesisDesc: [
    'Built a desktop app for foreign word detection & italicizing in Word documents',
    'Used Java, MySQL, Apache POI for Word document parsing',
    'Designed with UML (class, activity, use case diagrams)',
  ],
  presenter: true,
}

/* ------------------------------------------------------------------ */
/*  Background Shader                                                  */
/* ------------------------------------------------------------------ */

const vertexSrc = `#version 300 es
precision highp float;
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`

const fragmentSrc = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 fragColor;
uniform float u_time;
void main() {
  vec2 uv = v_uv;
  float t = u_time * 0.1;
  float wave1 = sin(uv.x * 5.0 + t) * cos(uv.y * 4.0 + t * 0.7) * 0.15;
  float wave2 = sin(uv.y * 6.0 - t * 0.9 + uv.x * 3.0) * 0.12;
  float wave = wave1 + wave2;
  vec3 white = vec3(1.0);
  vec3 lightBlue = vec3(0.85, 0.92, 1.0);
  vec3 mediumBlue = vec3(0.7, 0.84, 1.0);
  float grad = uv.y * 0.6 + uv.x * 0.4;
  vec3 col = mix(white, lightBlue, grad);
  col = mix(col, mediumBlue, wave * 2.0 + 0.2);
  vec2 center = uv - 0.5;
  float vignette = 1.0 - dot(center, center) * 0.3;
  col *= vignette;
  fragColor = vec4(col, 1.0);
}`

function Background() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl2', { alpha: false })
    if (!gl) return

    const vs = gl.createShader(gl.VERTEX_SHADER)!; gl.shaderSource(vs, vertexSrc); gl.compileShader(vs)
    const fs = gl.createShader(gl.FRAGMENT_SHADER)!; gl.shaderSource(fs, fragmentSrc); gl.compileShader(fs)
    if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS) || !gl.getShaderParameter(fs, gl.COMPILE_STATUS)) return

    const prog = gl.createProgram()!
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog); gl.useProgram(prog)

    const pos = gl.getAttribLocation(prog, 'a_position')
    const timeLoc = gl.getUniformLocation(prog, 'u_time')

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(pos)
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)

    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio
      canvas.height = window.innerHeight * devicePixelRatio
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    const start = performance.now()
    let raf: number
    const frame = () => {
      gl.uniform1f(timeLoc, (performance.now() - start) / 1000)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={ref} className="fixed inset-0 w-full h-full block" style={{ zIndex: 0 }} />
}

/* ------------------------------------------------------------------ */
/*  Components                                                         */
/* ------------------------------------------------------------------ */

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-blue-200 bg-white/80 backdrop-blur-md shadow-sm ${className}`}>{children}</div>
}

function ContactBar() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
      <div className="flex flex-wrap justify-center gap-3">
        {profile.links.map(({ icon: Icon, href, label }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/80 border border-blue-200
                       hover:bg-blue-100 transition-all text-sm text-blue-700 hover:text-blue-800">
            <Icon className="w-4 h-4" />
            <span className="hidden sm:inline">{label}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        ))}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 sm:pt-28 pb-8 text-center">
      <div className="space-y-4">
        <div className="inline-block px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-600 text-xs font-medium">
          {profile.pronouns}
        </div>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
          <span className="text-black">Hasna</span>{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">Nur Hanani</span>
        </h1>
        <p className="text-lg sm:text-xl text-black max-w-xl mx-auto">
          {profile.title} — {profile.degree}
        </p>
        <p className="text-sm text-black">{profile.uni}</p>
      </div>
      <div className="mt-12">
        <ChevronDown className="w-6 h-6 text-black/40 mx-auto animate-bounce" />
      </div>
    </header>
  )
}

function Experience() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-lg bg-blue-100 border border-blue-200"><Briefcase className="w-5 h-5 text-blue-600" /></div>
        <h2 className="text-2xl sm:text-3xl font-bold text-black">Experience</h2>
      </div>
      <div className="space-y-6">
        {experiences.map((exp, i) => (
          <Card key={i} className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-4">
              <div>
                <h3 className="text-xl font-semibold text-black">{exp.role}</h3>
                <p className="text-blue-600 text-sm">{exp.company}</p>
              </div>
              <span className="text-xs text-black/60 flex items-center gap-1 shrink-0">
                <MapPin className="w-3 h-3" /> {exp.location}
              </span>
            </div>
            {exp.periods.map((period, pIdx) => (
              <div key={pIdx} className={pIdx > 0 ? 'mt-6 pt-6 border-t border-blue-100' : ''}>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-medium text-black">{period.desc}</p>
                  <span className="text-xs text-black/60 shrink-0 ml-4">{period.date}</span>
                </div>
                <ul className="space-y-2">
                  {period.points.map((pt, ptIdx) => (
                    <li key={ptIdx} className="flex items-start gap-2 text-sm text-black">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Card>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-lg bg-blue-100 border border-blue-200"><Code className="w-5 h-5 text-blue-600" /></div>
        <h2 className="text-2xl sm:text-3xl font-bold text-black">Skills</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((group) => (
          <Card key={group.category} className="p-5">
            <h3 className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-3">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span key={skill} className="px-3 py-1 rounded-lg bg-blue-50 border border-blue-100 text-sm text-black">
                  {skill}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-lg bg-blue-100 border border-blue-200"><GraduationCap className="w-5 h-5 text-blue-600" /></div>
        <h2 className="text-2xl sm:text-3xl font-bold text-black">Education</h2>
      </div>
      <Card className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-4">
          <div>
            <h3 className="text-xl font-semibold text-black">{education.degree}</h3>
            <p className="text-blue-600 text-sm">{education.school}</p>
          </div>
          <span className="text-xs text-black/60 shrink-0">{education.period}</span>
        </div>
        <div className="mb-6">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs">
            GPA: {education.gpa}
          </span>
        </div>
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-semibold text-black mb-2">Final Project</h4>
            <p className="text-sm text-black leading-relaxed mb-3">{education.thesis}</p>
            <ul className="space-y-1.5">
              {education.thesisDesc.map((d, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-black">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" /> {d}
                </li>
              ))}
            </ul>
          </div>
          {education.presenter && (
            <div className="pt-4 border-t border-blue-100">
              <p className="text-sm text-black">
                <span className="text-blue-600 font-medium">Presenter</span> — SemnasIF at UPN Veteran Yogyakarta (Oct 2021)
              </p>
            </div>
          )}
        </div>
      </Card>
    </section>
  )
}

function Footer() {
  return (
    <footer className="max-w-4xl mx-auto px-4 sm:px-6 pb-8 text-center">
      <p className="text-xs text-black/50">&copy; {new Date().getFullYear()} Hasna Nur Hanani</p>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  return (
    <div className="relative min-h-screen bg-white">
      <Background />
      <div className="relative" style={{ zIndex: 10 }}>
        <ContactBar />
        <Hero />
        <Experience />
        <Skills />
        <Education />
        <Footer />
      </div>
    </div>
  )
}
