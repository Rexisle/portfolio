"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/* ================= YOUR CONTENT ================= */
const NAME = "Okere Promise Chinonso";
const ROLE = "Full-Stack & Mobile App Developer";
const LOCATION = "Port Harcourt, Nigeria (UTC+1) · Open to remote roles";
const EMAIL = "promiseokere0@gmail.com";
const PHONE = "+234 812 816 2907"; // set to "" to hide it from the public site
const WHATSAPP = "08136005505"; // opens https://wa.me/2348136005505
const INSTAGRAM = "rex_isle";
const FACEBOOK = "https://www.facebook.com/share/14wcYHyqbm7/?mibextid=wwXIfr";
const whatsappLink = `https://wa.me/234${WHATSAPP.replace(/\D/g, "").replace(/^0/, "")}`;
const SKILLS: [string, string[]][] = [
  ["Mobile", ["React Native", "Expo", "EAS"]],
  ["Frontend", ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"]],
  ["Backend", ["Node.js", "Express.js", "PHP", "Laravel", "REST APIs"]],
  ["Data", ["MySQL", "MongoDB", "Sequelize ORM"]],
  ["Tools", ["Git", "GitHub", "Cloudinary", "Paystack", "Vercel", "Cloudflare", "VS Code"]],
  ["Practices", ["Responsive UI", "API integration", "Authentication", "Payments", "SEO", "Performance", "App security"]],
];

const PROJECTS = [
  {
    name: "QtMenu & QtMenu Events",
    url: "https://www.qtmenupro.com/",
    tags: ["Web", "Mobile", "QR", "Admin dashboard"],
    points: [
      "QR-powered platform for restaurants, bars and hotels: guests scan a table code, browse the menu and order.",
      "Waiter notification workflows, a waiter mobile app and an admin dashboard with business insights.",
      "Extended into event ticketing with online sales, QR-coded tickets and mobile check-in scanning.",
    ],
  },
  {
    name: "EasyHowz",
    url: "https://www.easyhowz.com/",
    tags: ["Next.js", "React Native", "Payments"],
    points: [
      "Property discovery and matching platform connecting renters with verified agents and landlords.",
      "iOS and Android experiences for property requests, real-time matching, media and inspection bookings.",
      "Responsive web presence with integrated payment workflows.",
    ],
  },
  {
    name: "ESAP Link",
    url: "https://www.smartesap.com/",
    tags: ["React Native", "Location", "Payments"],
    points: [
      "Marketplace connecting customers with verified technicians for solar, AC, electrical, plumbing and more.",
      "Location-based technician matching, live map dispatch and job-status workflows.",
      "In-app payments, with release tied to the customer confirming the job is complete.",
    ],
  },
  {
    name: "Fanstribe",
    url: "https://fanstribehq.com/",
    tags: ["Laravel", "PHP", "Bootstrap", "YouTube API"],
    points: [
      "Dynamic sports and video content platform with post management and an admin interface.",
      "YouTube API content, with an interface built using Laravel Blade, Bootstrap and custom CSS.",
    ],
  },
];

const EDUCATION = [
  ["2012 – 2016", "B.Sc. Computer Science", "Rivers State University"],
  ["2023", "Google Cybersecurity Professional Certificate", "Google"],
  ["2022", "Diploma in Computer Networking", "Alison"],
  ["2022", "Backend Web Development", "Traversy Media"],
  ["2019", "Web Design and Development", "VoiSip Telecommunications"],
];
/* ================================================ */

type Section = { group: string; body: ReactNode };

const SECTIONS: Section[] = [
  {
    group: "Home",
    body: (
      <div className="hero">
        <p className="kicker">{"// transmission received"}</p>
        <h1>{NAME}</h1>
        <p className="role">{ROLE}</p>
       
        <p className="hint">Scroll to start the spacewalk ↓</p>
      </div>
    ),
  },
  {
    group: "About",
    body: <TerminalAbout />,
  },
  {
    group: "Skills",
    body: (
      <div className="holo">
        <p className="kicker">Skills</p>
        
        <dl>
          {SKILLS.map(([area, items]) => (
            <div key={area}>
              <dt>{area}</dt>
              <dd>{items.map((item) => <span key={item}>{item}</span>)}</dd>
            </div>
          ))}
        </dl>
      </div>
    ),
  },
  ...PROJECTS.map((p, i) => ({
    group: "Work",
    body: (
      <div className="holo">
        <p className="kicker">Mission {String(i + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</p>
        <h2>{p.name}</h2>
        <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
        <ul>{p.points.map((point) => <li key={point}>{point}</li>)}</ul>
        <a className="btn" href={p.url} target="_blank" rel="noreferrer">Visit site ↗</a>
      </div>
    ),
  })),
  {
    group: "Education",
    body: (
      <div className="holo">
        <p className="kicker">Flight log</p>
        <h2>Education & training</h2>
        <ol>
          {EDUCATION.map(([year, title, place]) => (
            <li key={title}>
              <small>{year}</small>
              <strong>{title}</strong>
              <em>{place}</em>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
  {
    group: "Contact",
    body: (
      <div className="holo contact-card">
        <p className="kicker">Open channel</p>
        <h2>Let&apos;s build your next mission.</h2>
        <p className="where"><Icon name="pin" /> {LOCATION}</p>

        <div className="rows">
          <a className="row" href={`mailto:${EMAIL}`}>
            <span className="chip"><Icon name="mail" /></span>
            <span className="txt"><small>Email</small>{EMAIL}</span>
            <span className="go"><Icon name="arrow" /></span>
          </a>
          {PHONE && (
            <a className="row" href={`tel:${PHONE.replace(/\s/g, "")}`}>
              <span className="chip"><Icon name="phone" /></span>
              <span className="txt"><small>Phone</small>{PHONE}</span>
              <span className="go"><Icon name="arrow" /></span>
            </a>
          )}
        </div>

        <div className="socials">
          <a className="soc wa" href={whatsappLink} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${WHATSAPP}`}>
            <Icon name="whatsapp" /><span>WhatsApp</span>
          </a>
          <a className="soc ig" href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noreferrer" aria-label={`Instagram @${INSTAGRAM}`}>
            <Icon name="instagram" /><span>Instagram</span>
          </a>
          <a className="soc fb" href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook">
            <Icon name="facebook" /><span>Facebook</span>
          </a>
        </div>

        <a className="btn wide" href={`mailto:${EMAIL}`}>Send a message</a>
      </div>
    ),
  },
];

/* Small line icons (24x24), drawn inline so no icon package is needed */
function Icon({ name }: { name: "pin" | "mail" | "phone" | "arrow" | "whatsapp" | "instagram" | "facebook" }) {
  const phone = "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z";
  const shapes: Record<string, ReactNode> = {
    pin: (<><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>),
    mail: (<><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>),
    phone: <path d={phone} />,
    arrow: (<><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>),
    whatsapp: (<><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /><path d={phone} transform="translate(7 6.6) scale(.42)" /></>),
    instagram: (<><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></>),
    facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      {shapes[name]}
    </svg>
  );
}

const GROUPS = Array.from(new Set(SECTIONS.map((s) => s.group)));

/* ================= TERMINAL ABOUT CARD ================= */

const COMMANDS = [
  "ls -la", "cd /home/rex", "cat about.txt", "npm start", "git clone", "yarn install",
  "ssh user@server", "curl -O", "wget", "ping google.com", 'echo "About me!"',
];

function TerminalAbout() {
  const [typed, setTyped] = useState("");

  // Types one command at a time, waits 3 seconds, clears it and moves to the next.
  useEffect(() => {
    let word = 0;
    let count = 0;
    let timer: ReturnType<typeof setTimeout>;
    const type = () => {
      const text = COMMANDS[word];
      if (count < text.length) {
        count++;
        setTyped(text.slice(0, count));
        timer = setTimeout(type, 80);
      } else {
        timer = setTimeout(() => {
          word = (word + 1) % COMMANDS.length;
          count = 0;
          setTyped("");
          type();
        }, 3000);
      }
    };
    type();
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="term">
      <div className="term-bar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="m7 11 2-2-2-2" />
          <path d="M11 13h4" />
        </svg>
        <span>rex@about:~$</span>
        <span className="cmd">
          {typed}
          <b className="cursor">_</b>
        </span>
      </div>
      <p>
        Hey! I&apos;m <span className="hl">Promise</span>, a full-stack and mobile app developer who builds web and
        mobile products with React, Next.js, React Native, Node.js, Express and Laravel.
      </p>
      <p className="hl">
        I work with relational and document databases, so I can build complete solutions from start to finish
        
      </p>
     
    </div>
  );
}

/* ================= 3D SCENE ================= */

function glowTexture(color: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const fill = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  fill.addColorStop(0, color);
  fill.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = fill;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function galaxyTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.globalCompositeOperation = "lighter";
  const core = g.createRadialGradient(128, 128, 0, 128, 128, 60);
  core.addColorStop(0, "rgba(255,240,210,.95)");
  core.addColorStop(1, "rgba(255,240,210,0)");
  g.fillStyle = core;
  g.fillRect(0, 0, 256, 256);
  for (let arm = 0; arm < 2; arm++) {
    for (let i = 0; i < 900; i++) {
      const t = i / 900;
      const a = t * 9 + arm * Math.PI + Math.sin(i * 12.9898) * 0.35;
      const r = 12 + t * 108 + Math.sin(i * 78.233) * 7;
      g.fillStyle = `rgba(${150 + 90 * (1 - t)},${160 + 40 * (1 - t)},255,${0.5 * (1 - t) + 0.07})`;
      g.fillRect(128 + Math.cos(a) * r, 128 + Math.sin(a) * r * 0.45, 2, 2);
    }
  }
  return new THREE.CanvasTexture(c);
}

function planetTexture(colors = ["#2b1a66", "#4a2fa3", "#1e5f9e", "#6c46c9", "#17356f"], freq = 0.071) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d")!;
  for (let y = 0; y < 256; y += 4) {
    g.fillStyle = colors[Math.floor(Math.abs(Math.sin(y * freq) * (colors.length - 0.1)))];
    g.fillRect(0, y, 512, 4);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeAstronaut() {
  const suit = new THREE.MeshStandardMaterial({ color: 0xe8ecf5, roughness: 0.55, metalness: 0.15 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x293049, roughness: 0.5, metalness: 0.5 });
  const neon = new THREE.MeshBasicMaterial({ color: 0x4ff7e8 });
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0x071a33, roughness: 0.08, metalness: 0.95, emissive: 0x0b5c7a, emissiveIntensity: 0.6,
  });

  const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const capsule = (r: number, len: number) => new THREE.CapsuleGeometry(r, len, 6, 16);
  const box = (w: number, h: number, d: number) => new RoundedBoxGeometry(w, h, d, 4, Math.min(w, h, d) * 0.3);

  const body = new THREE.Group(); // faces -z
  const upper = new THREE.Group();
  upper.position.y = 1.18;
  body.add(upper);

  add(upper, box(0.74, 0.8, 0.46), suit, 0, 0.43, 0);
  add(upper, box(0.62, 0.16, 0.42), dark, 0, 0.03, 0);
  add(upper, box(0.62, 0.76, 0.3), suit, 0, 0.5, 0.36); // life-support pack
  add(upper, box(0.4, 0.44, 0.06), dark, 0, 0.52, 0.53);
  [-0.12, 0, 0.12].forEach((x) => add(upper, new THREE.SphereGeometry(0.028, 12, 8), neon, x, 0.62, 0.57));
  add(upper, box(0.32, 0.2, 0.06), dark, 0, 0.5, -0.25); // chest console
  add(upper, box(0.2, 0.025, 0.02), neon, 0, 0.53, -0.285);

  add(upper, new THREE.TorusGeometry(0.25, 0.06, 12, 32), dark, 0, 0.87, 0).rotation.x = Math.PI / 2;
  add(upper, new THREE.SphereGeometry(0.39, 40, 28), suit, 0, 1.17, 0);
  const visor = add(upper, new THREE.SphereGeometry(0.34, 40, 28), visorMat, 0, 1.17, -0.1);
  visor.scale.set(1, 0.84, 1);
  [-0.39, 0.39].forEach((x) => add(upper, new THREE.SphereGeometry(0.07, 16, 12), neon, x, 1.17, 0));

  const limb = (parent: THREE.Object3D, x: number, y: number, r: number, len: number, end: THREE.BufferGeometry, forward: number) => {
    const top = new THREE.Group();
    top.position.set(x, y, 0);
    parent.add(top);
    add(top, capsule(r, len), suit, 0, -len / 2, 0);
    const joint = new THREE.Group();
    joint.position.y = -len - r * 0.4;
    top.add(joint);
    add(joint, new THREE.TorusGeometry(r * 0.95, 0.025, 8, 24), neon).rotation.x = Math.PI / 2;
    add(joint, capsule(r * 0.9, len * 0.85), suit, 0, -len * 0.48, 0);
    add(joint, end, dark, 0, -len - r * 0.55, forward);
    return { top, joint };
  };

  const legs = [-0.21, 0.21].map((x) => limb(body, x, 1.14, 0.15, 0.42, box(0.3, 0.2, 0.46), -0.08));
  const arms = [-0.52, 0.52].map((x) => limb(upper, x, 0.7, 0.12, 0.34, new THREE.SphereGeometry(0.13, 16, 12), 0));

  // amp 0 = standing still, 1 = full stride. Easing amp lets him settle into a standing pose.
  const walk = (phase: number, amp: number, time: number) => {
    legs.forEach((leg, i) => {
      const p = phase + i * Math.PI;
      leg.top.rotation.x = Math.sin(p) * 0.52 * amp;
      leg.joint.rotation.x = -Math.max(0, Math.cos(p)) * 0.95 * amp - 0.04;
    });
    arms.forEach((arm, i) => {
      const p = phase + (i + 1) * Math.PI;
      arm.top.rotation.x = Math.sin(p) * 0.42 * amp;
      arm.top.rotation.z = (i ? 1 : -1) * (0.1 + 0.06 * amp);
      arm.joint.rotation.x = 0.2 + (0.15 + Math.max(0, Math.sin(p)) * 0.3) * amp;
    });
    // Low-gravity bounce while walking, a slow float while standing
    body.position.y = Math.abs(Math.cos(phase)) * 0.12 * amp + Math.sin(time * 1.3) * 0.025 * (1 - amp);
    upper.rotation.y = Math.sin(phase) * 0.07 * amp;
    upper.rotation.x = -0.07 * amp;
  };

  return { body, walk };
}

function createSpace(mount: HTMLDivElement) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03040d);
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 400);

  scene.add(new THREE.HemisphereLight(0x8fb4ff, 0x1a0b33, 1.4));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(-4, 6, 5);
  scene.add(sun);
  const rim = new THREE.PointLight(0x8a5cff, 40, 20);
  rim.position.set(3, 2.5, -2);
  scene.add(rim);

  // Nebula clouds
  const clouds: [string, number, number, number, number][] = [
    ["rgba(110,60,255,0.55)", -30, 10, -90, 80],
    ["rgba(0,190,220,0.38)", 35, -8, -100, 75],
    ["rgba(230,60,170,0.28)", 8, 28, -110, 60],
  ];
  clouds.forEach(([color, x, y, z, size]) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture(color), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    sprite.position.set(x, y, z);
    sprite.scale.setScalar(size);
    scene.add(sprite);
  });

  // Stars
  const count = window.innerWidth < 700 ? 1200 : 2600;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 120;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
    positions[i * 3 + 2] = -Math.random() * 120 + 8;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
    map: glowTexture("rgba(255,255,255,1)"), size: 0.32, transparent: true, depthWrite: false,
  })));

  // Ringed planet and a moon
  const planet = new THREE.Group();
  const globe = new THREE.Mesh(
    new THREE.SphereGeometry(6, 48, 32),
    new THREE.MeshStandardMaterial({ map: planetTexture(), roughness: 0.9 }),
  );
  planet.add(globe);
  [8.2, 9.4].forEach((r) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.08, 8, 128),
      new THREE.MeshBasicMaterial({ color: 0x77d9ff, transparent: true, opacity: 0.45 }),
    );
    ring.rotation.x = Math.PI / 2.25;
    planet.add(ring);
  });
  planet.position.set(9, 10, -42);
  scene.add(planet);
  const moon = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.5, 2),
    new THREE.MeshStandardMaterial({ color: 0x8b8fa8, flatShading: true }),
  );
  moon.position.set(-14, 6, -30);
  scene.add(moon);

  // Walkway, gates and astronaut share one angle, so the walk is seen from the side-rear
  const rig = new THREE.Group();
  rig.rotation.y = -0.18;
  scene.add(rig);

  const TILE = 1.25;
  const tileGeo = new THREE.BoxGeometry(2.4, 0.08, 1.05);
  const edgeGeo = new THREE.EdgesGeometry(tileGeo);
  const tiles = Array.from({ length: 34 }, () => {
    const material = new THREE.LineBasicMaterial({ color: 0x35e8ff, transparent: true });
    const fill = new THREE.MeshBasicMaterial({ color: 0x0b2c55, transparent: true });
    const tile = new THREE.Mesh(tileGeo, fill);
    tile.add(new THREE.LineSegments(edgeGeo, material));
    rig.add(tile);
    return { tile, fill, material };
  });

  const gates = Array.from({ length: 4 }, (_, i) => {
    const material = new THREE.MeshBasicMaterial({ color: i % 2 ? 0x8a5cff : 0x35e8ff, transparent: true });
    const gate = new THREE.Mesh(new THREE.TorusGeometry(2.9, 0.025, 8, 6), material);
    gate.position.y = 1.4;
    rig.add(gate);
    return { gate, material };
  });

  const astronaut = makeAstronaut();
  rig.add(astronaut.body);

  // Floating tech shapes
  const shapes = Array.from({ length: 14 }, (_, i) => {
    const mesh = new THREE.Mesh(
      i % 2 ? new THREE.OctahedronGeometry(0.35) : new THREE.BoxGeometry(0.45, 0.45, 0.45),
      new THREE.MeshBasicMaterial({ color: i % 3 ? 0x4ff7e8 : 0xa77bff, wireframe: true, transparent: true, opacity: 0.6 }),
    );
    mesh.position.set((i % 2 ? 1 : -1) * (4 + ((i * 7) % 9)), ((i * 5) % 11) - 3, -4 - ((i * 11) % 26));
    scene.add(mesh);
    return mesh;
  });

  // Scenery that drifts past as he walks: planets, asteroids and galaxies at different depths.
  // Nearer things pass faster than far ones (parallax). Walking back brings them back again.
  const LOOP = 170;
  type Item = { obj: THREE.Object3D; base: number; speed: number; spin: number; mats: [THREE.Material, number][] };
  const scenery: Item[] = [];
  const addItem = (obj: THREE.Object3D, x: number, y: number, base: number, speed: number, spin: number) => {
    obj.position.set(x, y, 0);
    const mats: [THREE.Material, number][] = [];
    obj.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.Material | undefined;
      if (m) {
        m.transparent = true;
        mats.push([m, m.opacity]);
      }
    });
    scene.add(obj);
    scenery.push({ obj, base, speed, spin, mats });
  };

  const palettes = [
    ["#6b2515", "#c2552f", "#e89a55"],
    ["#12577a", "#2fa0c9", "#c4ecf7"],
    ["#33384f", "#6a728f", "#a6aecb"],
    ["#4c2178", "#a24bd1", "#eaa8f7"],
    ["#14584a", "#2fb594", "#b5f0df"],
  ];
  palettes.forEach((colors, i) => {
    const size = 2.6 + (i % 3) * 1.4;
    const group = new THREE.Group();
    group.add(new THREE.Mesh(
      new THREE.SphereGeometry(size, 40, 28),
      new THREE.MeshStandardMaterial({ map: planetTexture(colors, 0.05 + i * 0.017), roughness: 0.9 }),
    ));
    if (i % 2 === 0) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(size * 1.5, size * 0.07, 6, 96),
        new THREE.MeshBasicMaterial({ color: 0xbfe8ff, opacity: 0.4 }),
      );
      ring.rotation.x = Math.PI / 2.4;
      group.add(ring);
    }
    const side = i % 2 ? 1 : -1;
    addItem(group, side * (11 + (i * 3) % 7), 1 + ((i * 5) % 7), i * (LOOP / palettes.length), 2.4 - i * 0.2, 0.05);
  });

  for (let i = 0; i < 16; i++) {
    const rock = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.25 + ((i * 7) % 5) * 0.14, 1),
      new THREE.MeshStandardMaterial({ color: 0x80859c, flatShading: true, roughness: 1 }),
    );
    const side = i % 2 ? 1 : -1;
    addItem(rock, side * (4.5 + ((i * 13) % 9)), -1.5 + ((i * 17) % 10), i * (LOOP / 16) + 3, 3, 0.3 + (i % 4) * 0.1);
  }

  [-1, 1].forEach((side, i) => {
    const galaxy = new THREE.Sprite(new THREE.SpriteMaterial({
      map: galaxyTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85,
    }));
    galaxy.scale.setScalar(46);
    addItem(galaxy, side * 34, 14 + i * 4, i * (LOOP / 2) + 20, 0.5, 0);
  });

  let distance = 7;
  const resize = () => {
    const w = mount.clientWidth;
    const h = mount.clientHeight;
    const wide = w > 860;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    distance = wide ? 7.6 : 10.5;
    // Move the walker to the right on wide screens and to the bottom on phones
    camera.setViewOffset(w, h, wide ? -w * 0.1 : 0, wide ? 0 : -h * 0.3, w, h);
  };

  const wrap = (v: number, size: number) => ((v % size) + size) % size;

  // leg: stride phase, travel: signed distance walked, amp: 0 standing..1 walking,
  // facing: 0 = walking away, PI = turned round and walking back, flow: star drift per frame
  const render = (leg: number, travel: number, amp: number, facing: number, time: number, progress: number,
    pointerX: number, pointerY: number, flow: number) => {
    const travelled = travel;
    astronaut.walk(leg, amp, time);
    astronaut.body.rotation.y = facing;

    tiles.forEach(({ tile, fill, material }, i) => {
      const z = wrap(i * TILE + travelled, tiles.length * TILE) - 34;
      tile.position.set(0, -0.12, z);
      const fade = Math.min(1, (z + 34) / 14) * Math.min(1, Math.max(0, (8 - z) / 4));
      fill.opacity = fade * 0.55;
      material.opacity = fade;
    });

    gates.forEach(({ gate, material }, i) => {
      const z = wrap(i * 11 + travelled, 44) - 38;
      gate.position.z = z;
      gate.rotation.z = time * (i % 2 ? 0.15 : -0.15);
      material.opacity = Math.min(1, (z + 38) / 15) * Math.min(1, Math.max(0, -z / 7)) * 0.7;
    });

    const p = starGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      const z = p.getZ(i) + flow;
      p.setZ(i, z > 8 ? z - 120 : z < -112 ? z + 120 : z);
    }
    p.needsUpdate = true;

    shapes.forEach((s, i) => {
      s.rotation.x = time * 0.3 + i;
      s.rotation.y = time * 0.22 + i;
    });
    scenery.forEach((item) => {
      const z = (((item.base + travelled * item.speed) % LOOP) + LOOP) % LOOP - (LOOP - 22);
      item.obj.position.z = z;
      item.obj.rotation.y = time * item.spin;
      const fade = Math.max(0, Math.min(1, (z + (LOOP - 22)) / 40, (4 - z) / 10));
      item.obj.visible = fade > 0.01;
      item.mats.forEach(([m, max]) => { m.opacity = max * fade; });
    });
    globe.rotation.y = time * 0.05;
    planet.rotation.z = 0.25 + progress * 0.03;
    moon.rotation.y = time * 0.1;

    camera.position.set(pointerX * 0.7 + Math.sin(progress * 0.7) * 0.6, 2.5 - pointerY * 0.4, distance);
    camera.lookAt(0, 1.25, 0);
    renderer.render(scene, camera);
  };

  const dispose = () => {
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      mesh.geometry?.dispose();
      const materials = ([] as THREE.Material[]).concat(mesh.material ?? []);
      materials.forEach((m) => {
        (m as THREE.MeshBasicMaterial).map?.dispose();
        m.dispose();
      });
    });
    renderer.dispose();
    renderer.domElement.remove();
  };

  return { resize, render, dispose };
}

/* ================= PAGE ================= */

export default function Page() {
  const space = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const panels = useRef<(HTMLElement | null)[]>([]);
  const links = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const last = SECTIONS.length - 1;

    let world: ReturnType<typeof createSpace> | null = null;
    try {
      world = createSpace(space.current!);
      world.resize();
    } catch (error) {
      console.warn("3D background unavailable", error); // the content still works
    }

    const pointer = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    };
    const onResize = () => world?.resize();
    window.addEventListener("pointermove", onPointer);
    window.addEventListener("resize", onResize);

    let frame = 0;
    let current = -1;
    // Walking state: he only walks while you scroll. Scroll down and he walks away from you;
    // scroll up and he turns round and walks back.
    let leg = 0.6;
    let walked = 0;
    let amp = 0;
    let speed = 0;
    let facing = 0;
    let heading = 0;
    let before = performance.now();

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min(0.05, Math.max(0, (now - before) / 1000));
      before = now;

      const el = track.current!;
      const travel = el.offsetHeight - window.innerHeight;
      const goal = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / travel)) * last;

      if (motion.matches) {
        panels.current.forEach((panel) => panel?.removeAttribute("style"));
        current = -1;
        world?.render(0.6, 0, 0, 0, 0, 0, 0, 0, 0); // still picture
        return;
      }

      if (current < 0) current = goal;
      const previous = current;
      current += (goal - current) * (1 - Math.exp(-dt * 5.5));
      // Scroll speed (sections per second, positive = down) decides walking
      const raw = dt > 0 ? (current - previous) / dt : 0;
      speed += (raw - speed) * (1 - Math.exp(-dt * 6));
      const moving = Math.abs(speed) > 0.04;
      if (moving) heading = speed > 0 ? 0 : Math.PI;
      facing += (heading - facing) * (1 - Math.exp(-dt * 5));
      // He has to finish turning round before he walks; until then he stands
      const aligned = Math.max(0, Math.cos(facing - heading));
      amp += ((moving ? aligned : 0) - amp) * (1 - Math.exp(-dt * 7));
      const stride = Math.abs(speed) * dt * 14 * amp;
      leg += stride;
      const step = Math.sign(speed) * stride * 0.55;
      walked += step;
      const flow = 0.015 + step * 1.4;

      const base = Math.floor(current);
      const t = Math.min(1, Math.max(0, (current - base - 0.15) / 0.7));
      const view = base + t * t * (3 - 2 * t);

      panels.current.forEach((panel, i) => {
        if (!panel) return;
        const d = i - view; // > 0: far away, < 0: already passed
        const z = d > 0 ? -d * 2000 : -d * 850;
        const opacity = Math.max(0, d > 0 ? 1 - d * 1.05 : 1 + d * 1.6);
        const tilt = Math.max(-1, Math.min(1, d));
        panel.style.transform = `translate3d(${-tilt * 14}vw, ${tilt * 4}vh, ${z}px) rotateY(${tilt * 35}deg)`;
        panel.style.opacity = String(opacity);
        panel.style.visibility = opacity < 0.02 ? "hidden" : "visible";
        panel.style.pointerEvents = Math.abs(d) < 0.3 ? "auto" : "none";
      });

      const group = SECTIONS[Math.round(view)].group;
      links.current.forEach((link, i) => link?.setAttribute("aria-current", String(GROUPS[i] === group)));
      if (bar.current) bar.current.style.transform = `scaleX(${current / last})`;

      world?.render(leg, walked, amp, facing, now / 1000, current, pointer.x, pointer.y, flow);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      world?.dispose();
    };
  }, []);

  const goTo = (group: string) => {
    const i = SECTIONS.findIndex((s) => s.group === group);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      panels.current[i]?.scrollIntoView();
      return;
    }
    const el = track.current!;
    const start = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: start + (i / (SECTIONS.length - 1)) * travel, behavior: "smooth" });
  };

  return (
    <main>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div ref={space} className="space" aria-hidden="true" />

      <nav aria-label="Sections">
        {GROUPS.map((g, i) => (
          <button key={g} ref={(el) => { links.current[i] = el; }} onClick={() => goTo(g)}>{g}</button>
        ))}
        <i ref={bar} className="progress" />
      </nav>

      <div ref={track} className="track" style={{ height: `${(SECTIONS.length - 1) * 120 + 100}vh` }}>
        <div className="stage">
          {SECTIONS.map((s, i) => (
            <section key={i} className="panel" ref={(el) => { panels.current[i] = el; }}>
              <div className="inner">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

const CSS = `
html, body { margin: 0; padding: 0; background: #03040d; }
main { color: #eef4ff; font-family: system-ui, -apple-system, sans-serif; }
main * { box-sizing: border-box; }
.space { position: fixed; top: 0; left: 0; width: 100%; height: 100vh; height: 100lvh; z-index: 0; }
.space canvas { display: block; width: 100%; height: 100%; }
.track { position: relative; z-index: 1; }

nav { position: fixed; top: 12px; left: 50%; transform: translateX(-50%); z-index: 10; display: flex;
  max-width: calc(100vw - 16px); overflow-x: auto; padding: 5px; border-radius: 12px;
  border: 1px solid rgba(79,247,232,.25); background: rgba(5,10,28,.7); backdrop-filter: blur(10px); }
nav button { border: 0; background: none; color: #bcd0f5; cursor: pointer; padding: 8px 12px; border-radius: 8px;
  font: 500 12px ui-monospace, Menlo, monospace; text-transform: uppercase; }
nav button[aria-current="true"] { background: #4ff7e8; color: #031019; }
.progress { position: absolute; left: 0; bottom: 0; width: 100%; height: 2px; background: #a77bff;
  transform: scaleX(0); transform-origin: left; }

.stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; perspective: 1100px; }
.panel { position: absolute; inset: 0; display: flex; overflow-y: auto; padding: 76px 6vw 28px;
  opacity: 0; visibility: hidden; will-change: transform, opacity; }
.panel:first-of-type { opacity: 1; visibility: visible; }
.inner { margin: auto 0; width: min(560px, 100%); }

.term { padding: 24px; border: 1px solid #22c55e; border-radius: 8px; background: #0d0d0d; color: #4ade80;
  font-family: ui-monospace, Menlo, Consolas, monospace; box-shadow: 0 0 34px rgba(34,197,94,.2); }
.term-bar { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; color: #22c55e; }
.term-bar .cmd { color: #86efac; }
.cursor { font-weight: 400; animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
.term p { margin: 0 0 14px; padding-left: 24px; color: #4ade80; font-size: 15px; line-height: 1.65; }
.term .hl { color: #86efac; }

.holo { position: relative; padding: clamp(18px, 2.6vw, 32px); border: 1px solid rgba(79,247,232,.28);
  border-radius: 6px; background: linear-gradient(145deg, rgba(8,22,52,.84), rgba(20,10,48,.72));
  box-shadow: 0 0 45px rgba(53,232,255,.14), inset 0 0 30px rgba(53,232,255,.05); }
.holo::before, .holo::after { content: ""; position: absolute; width: 22px; height: 22px; border: 2px solid #4ff7e8; }
.holo::before { top: -2px; left: -2px; border-right: 0; border-bottom: 0; }
.holo::after { bottom: -2px; right: -2px; border-left: 0; border-top: 0; }

h1 { font-size: clamp(2.6rem, 6.5vw, 5.6rem); line-height: .98; letter-spacing: -.04em; margin: .25em 0;
  background: linear-gradient(110deg, #fff 35%, #4ff7e8 65%, #a77bff);
  -webkit-background-clip: text; background-clip: text; color: transparent; }
h2 { font-size: clamp(1.6rem, 3.4vw, 2.6rem); line-height: 1.1; letter-spacing: -.02em; margin: .3em 0 .5em; }
p, li { line-height: 1.6; color: #c3d1ee; }
.kicker { margin: 0; color: #4ff7e8; text-transform: uppercase; letter-spacing: .22em;
  font: 500 12px ui-monospace, Menlo, monospace; }
.hero { text-shadow: 0 2px 20px #03040d; }
.role { font-size: clamp(1.1rem, 2.2vw, 1.5rem); color: #fff; margin: 10px 0; }
.muted { color: #92a4cb; }
.hint { margin-top: 36px; font: 12px ui-monospace, Menlo, monospace; color: #4ff7e8; }

dl { margin: 0; }
dl > div { display: grid; grid-template-columns: 88px 1fr; gap: 8px; padding: 9px 0;
  border-top: 1px solid rgba(255,255,255,.09); }
dt { color: #a77bff; font: 600 12px/2 ui-monospace, Menlo, monospace; }
dd { margin: 0; display: flex; flex-wrap: wrap; gap: 5px; }
dd span, .tags span { padding: 3px 9px; font-size: 12px; border-radius: 4px; border: 1px solid rgba(79,247,232,.3);
  background: rgba(79,247,232,.08); }
.tags { display: flex; flex-wrap: wrap; gap: 6px; }
.holo ul { padding-left: 18px; }
.holo li { margin-bottom: 7px; }
li::marker { color: #4ff7e8; }
ol { list-style: none; margin: 0; padding: 0; }
ol li { display: grid; padding: 8px 0 8px 14px; margin: 0; border-left: 2px solid #4ff7e8; }
ol small { font: 11px ui-monospace, Menlo, monospace; color: #a77bff; }
ol em { font-size: 13px; color: #92a4cb; }
a { color: #4ff7e8; }

.contact-card { backdrop-filter: blur(14px); }
.contact-card svg { width: 20px; height: 20px; flex: none; }
.where { display: flex; align-items: center; gap: 8px; margin: 0 0 16px; color: #92a4cb; font-size: 14px; }
.where svg { color: #4ff7e8; }
.rows { display: grid; gap: 10px; margin-bottom: 12px; }
.row, .soc { color: #eef4ff; text-decoration: none; border: 1px solid rgba(255,255,255,.12);
  background: rgba(255,255,255,.05); border-radius: 12px; transition: transform .2s, border-color .2s, background .2s, box-shadow .2s; }
.row { display: flex; align-items: center; gap: 12px; padding: 10px 12px; }
.row:hover { transform: translateY(-2px); border-color: rgba(79,247,232,.6); background: rgba(79,247,232,.08); }
.chip { display: grid; place-items: center; width: 38px; height: 38px; flex: none; border-radius: 10px;
  background: rgba(79,247,232,.12); color: #4ff7e8; }
.txt { display: flex; flex-direction: column; min-width: 0; flex: 1; overflow-wrap: anywhere; font-size: 15px; }
.txt small { color: #92a4cb; font: 11px ui-monospace, Menlo, monospace; letter-spacing: .1em; text-transform: uppercase; }
.go { color: #92a4cb; display: grid; }
.row:hover .go { color: #4ff7e8; }
.socials { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 14px; }
.soc { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 14px 6px; font-size: 12px; }
.contact-card .soc svg { width: 26px; height: 26px; }
.soc:hover { transform: translateY(-3px); }
.soc.wa:hover { color: #25d366; border-color: #25d366; box-shadow: 0 0 22px rgba(37,211,102,.3); }
.soc.ig:hover { color: #ff5c8a; border-color: #ff5c8a; box-shadow: 0 0 22px rgba(255,92,138,.3); }
.soc.fb:hover { color: #4a9bff; border-color: #4a9bff; box-shadow: 0 0 22px rgba(74,155,255,.3); }
.btn.wide { display: block; margin-top: 0; text-align: center; }
.btn { display: inline-block; margin-top: 6px; padding: 11px 20px; border-radius: 5px; background: #4ff7e8;
  color: #031019; font-weight: 700; text-decoration: none; }

@media (max-width: 860px) {
  .panel { padding: 64px 14px 27svh; }
  .inner { margin: auto; }
  .holo { padding: 16px; }
  .where { margin-bottom: 10px; font-size: 13px; }
  .row { padding: 7px 10px; }
  .chip { width: 32px; height: 32px; }
  .txt { font-size: 14px; }
  .soc { padding: 10px 4px; gap: 5px; }
  .contact-card .soc svg { width: 22px; height: 22px; }
  .term { padding: 14px; }
  .term p { padding-left: 12px; font-size: 13px; line-height: 1.5; margin-bottom: 8px; }
  .term-bar { margin-bottom: 10px; font-size: 13px; }
  nav button { padding: 7px 6px; font-size: 10px; }
  p, li { font-size: 14px; line-height: 1.5; }
  dl > div { grid-template-columns: 66px 1fr; padding: 5px 0; }
  dd span { font-size: 11px; padding: 1px 6px; }
  ol li { padding-top: 4px; padding-bottom: 4px; }
  .hint { margin-top: 14px; }
}

/* Motion turned off: a normal scrolling page over a still scene. */
@media (prefers-reduced-motion: reduce) {
  .track { height: auto !important; }
  .stage { position: static; height: auto; overflow: visible; perspective: none; }
  .panel { position: static; opacity: 1; visibility: visible; min-height: 100vh; }
}
`;