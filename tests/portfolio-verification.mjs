import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

test("All referenced project thumbnails, gallery screenshots, profile images, and CV PDF exist and are valid", () => {
  const projectsSrc = readText("src/data/projects.ts");
  const profileSrc = readText("src/data/profile.ts");
  const githubSectionSrc = readText("src/components/GitHubSection.tsx");

  const assetMatches = [
    ...projectsSrc.matchAll(/src:\s*"(\/[^"]+)"/g),
    ...profileSrc.matchAll(/:\s*"(\/(?:images|cv)\/[^"]+)"/g),
    ...githubSectionSrc.matchAll(/src="(\/images\/[^"]+)"/g),
  ].map((m) => m[1]);

  assert.ok(assetMatches.length >= 25, "Expected at least 25 local asset references");

  for (const rel of new Set(assetMatches)) {
    const diskPath = path.join(ROOT, "public", rel);
    assert.ok(fs.existsSync(diskPath), `Missing public asset on disk: ${rel}`);
    const stat = fs.statSync(diskPath);
    assert.ok(stat.size > 400, `Asset ${rel} is unexpectedly tiny (${stat.size} bytes)`);

    const head = fs.readFileSync(diskPath).subarray(0, 64).toString("utf8");
    assert.ok(
      !head.startsWith("version https://git-lfs.github.com"),
      `Asset ${rel} is an unresolved Git LFS pointer`
    );
  }
});

test("All 6 prioritized GitHub repositories and ALAM-CAFE team attribution are verified", () => {
  const projectsSrc = readText("src/data/projects.ts");
  const requiredUrls = [
    "https://github.com/AtiaAbk/ACCESS",
    "https://github.com/AtiaAbk/Vehicle-Tracking-System",
    "https://github.com/AtiaAbk/ALAM-CAFE",
    "https://github.com/AtiaAbk/Queflow-app",
    "https://github.com/AtiaAbk/2x12-Spark--Birth-of-36-july",
    "https://github.com/AtiaAbk/Ecommerce-customer-analysis",
    "https://alamcafe.golden-bengal.workers.dev/",
  ];

  for (const url of requiredUrls) {
    assert.ok(projectsSrc.includes(url), `Missing required project URL: ${url}`);
  }

  assert.ok(
    projectsSrc.includes("Team Project • Homepage UI Designer"),
    "ALAM-CAFE must explicitly credit team project status and homepage design contribution"
  );
});

test("CV research numbers, academic CGPA, and ongoing training separation are accurate", () => {
  const profileSrc = readText("src/data/profile.ts");
  const expSrc = readText("src/data/experience.ts");
  const certSrc = readText("src/data/certificates.ts");

  assert.ok(profileSrc.includes("3.72"), "Missing verified CGPA 3.72");
  assert.ok(profileSrc.includes("3rd Year, 2nd Semester"), "Missing academic semester");
  assert.ok(profileSrc.includes("learner and security researcher"), "Missing AtiaAbk learner & security researcher subtitle");
  assert.ok(profileSrc.includes("B.Sc. in ICE • BAUET"), "Missing B.Sc. in ICE • BAUET badge");
  assert.ok(!profileSrc.includes("AI & Software Developer"), "Must not retain old AI & Software Developer label");
  for (const contactItem of [
    "atia.abk@gmail.com",
    "atiasanjida1209@gmail.com",
    "https://github.com/AtiaAbk",
    "https://www.linkedin.com/in/atia-sanjida-085947233/",
    "https://twitter.com/AtiaOishe",
    "https://discord.com/users/atia_abk",
    "https://www.facebook.com/AtiaAbk",
    "https://www.reddit.com/user/Funny_Trust8933/",
  ]) {
    assert.ok(profileSrc.includes(contactItem), `Missing AtiaAbk profile contact item: ${contactItem}`);
  }

  for (const metric of [
    "3,407",
    "11,915",
    "8,295",
    "14,152",
    "7,695",
    "4,824",
    "3,279",
    "7,471",
    "3,932",
    "4,577",
  ]) {
    assert.ok(expSrc.includes(metric), `Missing verified research figure ${metric}`);
  }

  assert.ok(
    certSrc.includes("COMPLETED_CERTIFICATES: CertificateRecord[] = []"),
    "Ongoing courses must not be listed under COMPLETED_CERTIFICATES"
  );
  assert.ok(certSrc.includes("Arena Web Security"));
  assert.ok(certSrc.includes("Harvard University"));
  assert.ok(certSrc.includes("Unique IT"));
});

test("Security & Privacy: no tokens, secrets, or private phone numbers exposed in source", () => {
  const dirsToScan = ["src"];
  const forbiddenPatterns = [
    /gho_[A-Za-z0-9_]+/,
    /ghp_[A-Za-z0-9_]+/,
    /github_pat_[A-Za-z0-9_]+/,
    /NEXT_PUBLIC_GITHUB_TOKEN/,
    /1707-533471/,
    /1746-377565/,
  ];

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) {
        const content = fs.readFileSync(full, "utf8");
        for (const pat of forbiddenPatterns) {
          assert.ok(!pat.test(content), `Forbidden sensitive pattern ${pat} found in ${full}`);
        }
        // Check target="_blank" safety
        const blankCount = (content.match(/target="_blank"/g) || []).length;
        const relCount = (content.match(/rel="noopener noreferrer"/g) || []).length;
        assert.equal(
          blankCount,
          relCount,
          `Every target="_blank" in ${full} must include rel="noopener noreferrer"`
        );
      }
    }
  }

  for (const d of dirsToScan) walk(path.join(ROOT, d));
});

test("Multi-page menu routing and Renuvo About page specifications are verified", () => {
  const homeSrc = readText("src/app/page.tsx");
  const aboutComponentSrc = readText("src/components/AboutTemplatePage.tsx");
  const profileSrc = readText("src/data/profile.ts");

  // Home page must only render HeroSection (no stacked sections below)
  assert.ok(homeSrc.includes("<HeroSection />"), "Home page must render HeroSection");
  for (const stacked of ["<SkillsSection", "<ProjectsSection", "<ResearchSection", "<ContactSection"]) {
    assert.ok(!homeSrc.includes(stacked), `Home page must not stack ${stacked} below Hero`);
  }

  // Required palette, typography, and absence of template placeholder strings
  for (const token of [
    "#1c1f20",
    "#0b0d0e",
    "#d62223",
    "#282828",
    "#2e3233",
    "Roboto",
    "About me",
    "Education",
    "Cybersecurity",
    "AI / ML",
    "System Engineering",
  ]) {
    assert.ok(aboutComponentSrc.includes(token), `About page missing required token: ${token}`);
  }
  for (const forbidden of ["RENUVO", "Creative Resume Template", "Ren Nolan", "Freelance", "Developer"]) {
    assert.ok(!aboutComponentSrc.includes(forbidden), `About page must not contain "${forbidden}"`);
  }

  // Exact biography, handle, and subtitle line
  assert.ok(
    profileSrc.includes("I'm Atia Sanjida, Co-Founder of Foxbat Intelligence, a cybersecurity startup") &&
      profileSrc.includes("vulnerability assessment") &&
      profileSrc.includes("malware removal") &&
      profileSrc.includes("system engineering (Linux, networking, and DevOps) and cybersecurity") &&
      profileSrc.includes("exploring AI/ML with Python") &&
      profileSrc.includes("All of my work and projects are available on GitHub."),
    "About page paragraph must match Foxbat startup lead, system engineering + cybersecurity focus, exploring AI/ML, and GitHub projects"
  );
  assert.ok(
    !profileSrc.includes("cybersecurity research"),
    "About page paragraph must not say 'cybersecurity research'"
  );
  assert.ok(profileSrc.includes("@atia_abk"), "Missing @atia_abk handle");
  assert.ok(profileSrc.includes("Student / Rajshahi / Bangladesh"), "Missing Student / Rajshahi / Bangladesh subtitle line");

  // Fixed 1120x885 desktop layout dimensions via real CSS layout scaling (no transform: scale or will-change blur)
  for (const dimToken of [
    "BASE_CARD_WIDTH = 1120",
    "BASE_CARD_HEIGHT = 885",
    "calc(96px*var(--s))",
    "calc(822px*var(--s))",
    "calc(451px*var(--s))",
    "calc(885px*var(--s))",
    "calc(573px*var(--s))",
    "(stageWidth - sidePadding) / BASE_CARD_WIDTH",
    "(vh - NAVBAR_HEIGHT - 24) / BASE_CARD_HEIGHT",
    "quality={95}",
    'sizes="(min-width: 768px) 451px, 100vw"',
    "priority",
  ]) {
    assert.ok(aboutComponentSrc.includes(dimToken), `About page missing 1120x885 / HiDPI sharpness token: ${dimToken}`);
  }
  assert.ok(!aboutComponentSrc.includes("will-change"), "About page photo must not use will-change");
  assert.ok(!aboutComponentSrc.includes("transform: `scale("), "About page card must use real layout scaling instead of CSS transform: scale");

  // Verify full-resolution >= 1598x2000 PNG dimensions on public/images/profile/atia-cutout.png
  const cutoutBuf = fs.readFileSync(path.join(ROOT, "public/images/profile/atia-cutout.png"));
  const pngW = cutoutBuf.readUInt32BE(16);
  const pngH = cutoutBuf.readUInt32BE(20);
  assert.ok(pngW >= 1598 && pngH >= 2000, `Expected full-res >=1598x2000 cutout PNG, got ${pngW}x${pngH}`);

  // Verify themed top Navbar, Mini-Resume side panel, and 3:4 aspect ratio rule
  const miniResumeSrc = readText("src/components/AboutMiniResume.tsx");
  const navbarSrc = readText("src/components/Navbar.tsx");
  assert.ok(aboutComponentSrc.includes('<Navbar variant="about" />'), "About page must include themed top Navbar");
  assert.ok(navbarSrc.includes('variant === "about"'), "Navbar must support isolated about theme variant");
  assert.ok(aboutComponentSrc.includes("WIDE_ASPECT_THRESHOLD = 3 / 4"), "About page must enforce 3:4 aspect ratio rule for side resume");
  assert.ok(miniResumeSrc.includes("PORTRAIT") || miniResumeSrc.includes("portraitOriginal"), "Mini-resume must use formal original portrait photo");
  assert.ok(miniResumeSrc.includes("PROFILE_DATA.phone") && miniResumeSrc.includes("PROFILE_DATA.email") && miniResumeSrc.includes("PROFILE_DATA.location"), "Mini-resume Contact must include phone, email, and location");
});
