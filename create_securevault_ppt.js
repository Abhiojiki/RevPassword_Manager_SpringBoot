const pptxgen = require('pptxgenjs');

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5
pptx.author = 'Team SecureVault';
pptx.company = 'Revature Project 2';
pptx.subject = 'SecureVault Password Manager';
pptx.title = 'SecureVault Password Manager - Updated Project Deck';
pptx.lang = 'en-US';
pptx.theme = {
  headFontFace: 'Segoe UI',
  bodyFontFace: 'Calibri',
  lang: 'en-US'
};

const C = {
  bg: '0B1020',
  panel: '111A2E',
  accent: 'E83E8C',
  accent2: '22D3EE',
  text: 'F8FAFC',
  muted: '94A3B8',
  good: '10B981',
  warn: 'F59E0B'
};

function base(slide, title, subtitle) {
  slide.background = { color: C.bg };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.33, h: 0.55, fill: { color: C.accent } , line: { color: C.accent }});
  slide.addText('SecureVault | RevPasswordManager', { x: 0.4, y: 0.13, w: 7.5, h: 0.25, color: 'FFFFFF', fontSize: 13, bold: true });
  slide.addText('Project 2 Update', { x: 10.6, y: 0.13, w: 2.3, h: 0.25, color: 'FFFFFF', fontSize: 12, align: 'right' });
  slide.addText(title, { x: 0.6, y: 0.8, w: 12.2, h: 0.55, color: C.text, fontSize: 30, bold: true });
  if (subtitle) {
    slide.addText(subtitle, { x: 0.6, y: 1.35, w: 12.2, h: 0.4, color: C.muted, fontSize: 15 });
  }
}

function bulletPanel(slide, x, y, w, h, title, bullets) {
  slide.addShape(pptx.ShapeType.roundRect, { x, y, w, h, radius: 0.08, fill: { color: C.panel }, line: { color: '24324F', pt: 1 } });
  slide.addText(title, { x: x + 0.22, y: y + 0.12, w: w - 0.4, h: 0.3, color: C.accent2, fontSize: 15, bold: true });
  const runs = [];
  bullets.forEach((b, i) => {
    runs.push({ text: `• ${b}${i < bullets.length - 1 ? '\n' : ''}`, options: { bullet: { indent: 14 } } });
  });
  slide.addText(runs, { x: x + 0.22, y: y + 0.5, w: w - 0.38, h: h - 0.62, color: C.text, fontSize: 13, valign: 'top' });
}

// 1
let s = pptx.addSlide();
base(s, 'SecureVault Password Manager', 'Updated implementation + design alignment + missing artifacts');
s.addShape(pptx.ShapeType.roundRect, { x: 0.75, y: 2.1, w: 11.9, h: 3.9, radius: 0.1, fill: { color: C.panel }, line: { color: '223150', pt: 1.25 } });
s.addText('Team focus:\nSecure credential storage, improved recovery flows, and vault usability with low-risk incremental upgrades.', {
  x: 1.2, y: 2.7, w: 11.0, h: 1.0, color: C.text, fontSize: 22, bold: false, align: 'center', valign: 'mid'
});
s.addText('Tech: Java | Spring Boot | SQL | Thymeleaf | JUnit4 | Git | Log4J | Maven', {
  x: 1.2, y: 4.35, w: 11.0, h: 0.5, color: C.muted, fontSize: 14, align: 'center'
});

// 2
s = pptx.addSlide();
base(s, 'Application Overview', 'Full-stack monolithic web application');
bulletPanel(s, 0.7, 2.0, 6.0, 4.8, 'Problem We Solve', [
  'Users manage many online accounts and weak/reused passwords increase risk.',
  'Manual password tracking is insecure and difficult to audit.',
  'Recovery and sensitive actions need secure verification.'
]);
bulletPanel(s, 6.95, 2.0, 5.7, 4.8, 'Solution Highlights', [
  'Master-password protected encrypted vault for account credentials.',
  'Random password generator with strength guidance.',
  'Security controls: re-auth for sensitive views, OTP simulation, audit reporting.',
  'User-centric dashboard, search/filter/sort, and import/export backup support.'
]);

// 3
s = pptx.addSlide();
base(s, 'Core Functional Coverage', 'Mapped to Project 2 requirements');
bulletPanel(s, 0.7, 1.95, 4.1, 4.95, 'Authentication & Account', [
  'Signup/login with username/email + master password.',
  'Profile updates (name, email, phone).',
  'Master password change with current password validation.',
  'Forgot-password flow via security questions and OTP simulation.',
  '2FA toggle simulation and logout.'
]);
bulletPanel(s, 4.95, 1.95, 4.1, 4.95, 'Vault Management', [
  'Add/view/edit/delete password entries.',
  'Search, category filter, favorite entries.',
  'Sort by name/date added/date modified.',
  'List/Grid view toggle for better UX.',
  'Sensitive info reveal requires master password re-entry.'
]);
bulletPanel(s, 9.2, 1.95, 3.45, 4.95, 'Security + Generator', [
  'Strong password generation with custom rules.',
  'Strength indicators and security scoring.',
  'Security audit for weak/reused credentials.',
  'Encrypted vault export and import.'
]);

// 4 Added
s = pptx.addSlide();
base(s, 'What We Added in This Update', 'Incremental fixes without architecture rewrite');
bulletPanel(s, 0.7, 2.0, 6.0, 4.8, 'High-Impact Additions', [
  'Security questions increased to required minimum of 3 at registration.',
  'Profile flow includes secure security-question update endpoint.',
  'Encrypted vault import added (paired with export).',
  'Duplicate-safe import behavior to avoid repeated records.',
  'Dashboard weak-password metric included in summary.'
]);
bulletPanel(s, 6.95, 2.0, 5.7, 4.8, 'Usability Improvements', [
  'Vault sorting options: name, created date, updated date.',
  'Vault List/Grid view toggle while preserving list as default.',
  'Navigation links improved for easier return paths.',
  'Documentation and slides aligned to implemented scope.'
]);

// 5 Security Questions deep dive
s = pptx.addSlide();
base(s, 'Security Questions Flow (3 Required)', 'Registration, recovery, and secure updates');
s.addShape(pptx.ShapeType.roundRect, { x: 0.8, y: 2.0, w: 12.0, h: 4.7, radius: 0.08, fill: { color: C.panel }, line: { color: '27385D', pt: 1 } });
['Register with Q1/Q2/Q3', 'Store hashed answers', 'Forgot Password verifies all 3', 'Profile update needs master password', 'Only questions are shown, answers hidden'].forEach((t, i) => {
  const x = 1.1 + i * 2.25;
  s.addShape(pptx.ShapeType.roundRect, { x, y: 3.2, w: 2.0, h: 1.6, radius: 0.05, fill: { color: '1A2744' }, line: { color: C.accent2, pt: 1 } });
  s.addText(t, { x: x + 0.1, y: 3.45, w: 1.8, h: 1.15, fontSize: 11.5, color: C.text, align: 'center', valign: 'mid' });
  if (i < 4) {
    s.addShape(pptx.ShapeType.chevron, { x: x + 2.03, y: 3.78, w: 0.18, h: 0.45, fill: { color: C.accent }, line: { color: C.accent } });
  }
});

// 6 Vault capabilities
s = pptx.addSlide();
base(s, 'Vault Management Capabilities', 'Search, organize, protect, and recover');
bulletPanel(s, 0.8, 2.0, 4.0, 4.8, 'Operations', [
  'Create, update, delete entries',
  'View details with re-auth',
  'Favorite and quick access list',
  'Category-based organization'
]);
bulletPanel(s, 4.95, 2.0, 4.0, 4.8, 'Discovery & UX', [
  'Search by account/site/username',
  'Filter by category',
  'Sort by name/created/updated',
  'List and Grid toggle views'
]);
bulletPanel(s, 9.1, 2.0, 3.6, 4.8, 'Backup & Recovery', [
  'Encrypted export backup',
  'Encrypted import restore',
  'Validation checks on rows',
  'Duplicate detection on import'
]);

// 7 Password generator
s = pptx.addSlide();
base(s, 'Password Generator', 'Customizable strong credential generation');
bulletPanel(s, 0.9, 2.0, 5.9, 4.8, 'User Controls', [
  'Length range: 8-64',
  'Toggle uppercase, lowercase, numbers, special chars',
  'Exclude similar characters (0,O,l,1)',
  'Generate multiple options and choose preferred',
  'Copy to clipboard and save to vault'
]);
bulletPanel(s, 7.0, 2.0, 5.4, 4.8, 'Quality Indicators', [
  'Strength labels: Weak / Medium / Strong / Very Strong',
  'Strength scoring supports dashboard and security analysis',
  'Encourages users away from predictable passwords'
]);

// 8 Security controls
s = pptx.addSlide();
base(s, 'Security Controls & Audit', 'Defense-in-depth across user flows');
s.addShape(pptx.ShapeType.roundRect, { x: 0.8, y: 2.0, w: 12.0, h: 4.8, radius: 0.08, fill: { color: C.panel }, line: { color: '27385D', pt: 1 } });
const controls = [
  ['Encryption', 'Vault data stored encrypted with master-password based flow'],
  ['Verification', 'OTP simulation for sensitive operations with expiry/single use'],
  ['Re-auth', 'Master password required again before revealing secrets'],
  ['Audit', 'Weak/reused password detection and account-level audit insights'],
  ['2FA', 'Enable/disable authenticator-app style simulation']
];
controls.forEach((c, i) => {
  s.addShape(pptx.ShapeType.rect, { x: 1.1, y: 2.35 + i*0.83, w: 2.2, h: 0.62, fill: { color: i%2===0 ? '14213D' : '182A4A' }, line: { color: C.accent2, pt: 0.5 } });
  s.addText(c[0], { x: 1.22, y: 2.52 + i*0.83, w: 1.95, h: 0.3, color: C.accent2, bold: true, fontSize: 13 });
  s.addText(c[1], { x: 3.5, y: 2.43 + i*0.83, w: 8.8, h: 0.48, color: C.text, fontSize: 12 });
});

// 9 ER Diagram
s = pptx.addSlide();
base(s, 'ER Diagram (Core Data Model)', 'Entity relationship view for project submission');
function entity(x,y,w,h,name,fields){
  s.addShape(pptx.ShapeType.roundRect,{x,y,w,h,radius:0.04,fill:{color:'152342'},line:{color:C.accent2,pt:1}});
  s.addShape(pptx.ShapeType.rect,{x,y,w,h:0.4,fill:{color:C.accent},line:{color:C.accent}});
  s.addText(name,{x:x+0.08,y:y+0.08,w:w-0.16,h:0.24,color:'FFFFFF',bold:true,fontSize:12});
  s.addText(fields.join('\n'),{x:x+0.12,y:y+0.48,w:w-0.2,h:h-0.56,color:C.text,fontSize:10.5,breakLine:true});
}
entity(0.8,2.0,2.6,2.4,'users',[
  'PK id', 'username', 'email', 'master_password_hash',
  'security_question1..3', 'security_answer_hash1..3', 'two_factor_enabled'
]);
entity(4.0,2.0,2.9,2.8,'password_entries',[
  'PK id', 'FK user_id -> users.id', 'account_name', 'website_url',
  'username_or_email', 'encrypted_password', 'encrypted_notes',
  'category', 'favorite', 'password_strength_score', 'created_at, updated_at'
]);
entity(7.4,2.0,2.6,2.2,'verification_codes',[
  'PK id', 'FK user_id -> users.id', 'code', 'type', 'expires_at', 'used'
]);
entity(10.4,2.0,2.2,1.9,'security_questions*',[
  'PK id', 'FK user_id -> users.id', 'question', 'answer_hash'
]);
s.addText('*Optional/fallback table in some flows', {x:10.4,y:4.0,w:2.5,h:0.3,color:C.warn,fontSize:9});
// relation lines
s.addShape(pptx.ShapeType.line, { x: 3.4, y: 3.0, w: 0.6, h: 0.0, line: { color: C.good, pt: 1.5, beginArrowType: 'none', endArrowType: 'triangle' } });
s.addShape(pptx.ShapeType.line, { x: 3.4, y: 3.6, w: 4.0, h: 0.0, line: { color: C.good, pt: 1.5, beginArrowType: 'none', endArrowType: 'triangle' } });
s.addShape(pptx.ShapeType.line, { x: 3.4, y: 4.1, w: 7.0, h: -0.95, line: { color: C.good, pt: 1.5, beginArrowType: 'none', endArrowType: 'triangle' } });
s.addText('1', {x:3.55,y:2.8,w:0.2,h:0.2,color:C.good,fontSize:10,bold:true});
s.addText('N', {x:3.85,y:2.8,w:0.2,h:0.2,color:C.good,fontSize:10,bold:true});

// 10 Architecture diagram
s = pptx.addSlide();
base(s, 'Application Architecture Diagram', 'Monolithic Spring Boot web architecture');
const box = (x,y,w,h,t,fc)=>{
  s.addShape(pptx.ShapeType.roundRect,{x,y,w,h,radius:0.05,fill:{color:fc},line:{color:'29406D',pt:1}});
  s.addText(t,{x:x+0.1,y:y+0.12,w:w-0.2,h:h-0.2,color:'FFFFFF',fontSize:12,align:'center',valign:'mid',bold:true});
};
box(0.8,2.4,2.0,1.0,'User Browser','1B2A4A');
box(3.2,2.0,2.3,1.8,'Thymeleaf UI\nControllers','223B66');
box(5.9,2.0,2.3,1.8,'Service Layer\n(Auth/Vault/Security)','223B66');
box(8.6,2.0,2.3,1.8,'Repository Layer\n(JPA)','223B66');
box(11.2,2.4,1.5,1.0,'MySQL','1B2A4A');
box(3.2,4.5,2.3,1.2,'Spring Security\nSession + CSRF','283C63');
box(5.9,4.5,2.3,1.2,'Encryption Utils\nPassword Strength','283C63');
box(8.6,4.5,2.3,1.2,'Mail/OTP Sim\nVerification Codes','283C63');
function arrow(x,y,w,h){ s.addShape(pptx.ShapeType.chevron,{x,y,w,h,fill:{color:C.accent},line:{color:C.accent}}); }
arrow(2.85,2.75,0.25,0.3); arrow(5.55,2.75,0.25,0.3); arrow(8.25,2.75,0.25,0.3); arrow(10.95,2.75,0.2,0.3);

// 11 Test & quality
s = pptx.addSlide();
base(s, 'Testing, Logging, and Quality', 'Definition-of-done evidence alignment');
bulletPanel(s, 0.8, 2.0, 4.0, 4.8, 'Testing Artifacts', [
  'JUnit4 unit tests for core service behavior',
  'Validation tests for registration and security question flows',
  'Import/export and sorting behavior checks',
  'Manual UI walkthrough checklist for core journeys'
]);
bulletPanel(s, 5.0, 2.0, 4.0, 4.8, 'Quality Controls', [
  'Centralized exception handling and user-safe messaging',
  'Log4J logging for traceability and debugging',
  'Input validation and secure defaults',
  'Incremental changes to reduce regression risk'
]);
bulletPanel(s, 9.2, 2.0, 3.4, 4.8, 'Repo Deliverables', [
  'README updated',
  'ER diagram included',
  'Architecture diagram included',
  'Security documentation and notes'
]);

// 12 Risks + roadmap
s = pptx.addSlide();
base(s, 'Known Limitations & Roadmap', 'Transparent status and next steps');
bulletPanel(s, 0.8, 2.0, 6.0, 4.8, 'Current Constraints', [
  'Forgot-password full data recovery depends on key architecture strategy.',
  'Oracle migration intentionally deferred to avoid destabilizing current release.',
  'Further hardening can improve secret management in config.'
]);
bulletPanel(s, 7.0, 2.0, 5.6, 4.8, 'Next Iteration Plan', [
  'Introduce key-wrapping design for safe password reset without data loss.',
  'Enhance import report (imported/skipped/error rows) for better visibility.',
  'Broaden automated integration tests for security-critical paths.',
  'Finalize production deployment checklist.'
]);

// 13 Closing
s = pptx.addSlide();
base(s, 'Thank You', 'SecureVault Password Manager - Project 2');
s.addShape(pptx.ShapeType.roundRect, { x: 1.3, y: 2.3, w: 10.8, h: 3.2, radius: 0.12, fill: { color: C.panel }, line: { color: '2E4373', pt: 1.25 } });
s.addText('Demo Ready Artifacts\n- Updated feature set\n- ER Diagram\n- Architecture Diagram\n- Testing + Security documentation', {
  x: 2.1, y: 2.9, w: 9.2, h: 1.8, color: C.text, fontSize: 22, align: 'center', valign: 'mid', bold: true
});
s.addText('Questions?', { x: 0.8, y: 6.3, w: 12.0, h: 0.5, color: C.accent2, fontSize: 22, align: 'center', bold: true });

pptx.writeFile({ fileName: 'C:/Users/Ojas/3D Objects/Revature/FinalProjectGroup/SecureVault_PasswordManager_updated_v2.pptx' });

