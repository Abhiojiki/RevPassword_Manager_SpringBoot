# Rev_Password_Manager

## Export Information

- **Export Time:** 2026-03-20T17:53:10.0546875
- **Total Files:** 81
- **Total Size:** 563.9 KB
- **Estimated Tokens:** 131.7K tokens
- **Git Branch:** develop
- **Git Commit:** 6928d81

---

## Table of Contents

1. [pom.xml](#pom-xml)
2. [README.md](#readme-md)
3. [package.json](#package-json)
4. [create_securevault_ppt.js](#create-securevault-ppt-js)
5. [docs\ER_Diagram.md](#docs-er-diagram-md)
6. [docs\Project_Flow.md](#docs-project-flow-md)
7. [docs\generate_diagrams.md](#docs-generate-diagrams-md)
8. [docs\Application_Architecture.md](#docs-application-architecture-md)
9. [.vscode\settings.json](#-vscode-settings-json)
10. [structure_exports\controller_structure.xml](#structure-exports-controller-structure-xml)
11. [structure_exports\controller_structure.json](#structure-exports-controller-structure-json)
12. [.github\workflows\generate-diagrams.yml](#-github-workflows-generate-diagrams-yml)
13. [src\main\resources\application.properties](#src-main-resources-application-properties)
14. [src\test\resources\application-test.properties](#src-test-resources-application-test-properties)
15. [src\main\resources\templates\landing.html](#src-main-resources-templates-landing-html)
16. [src\main\java\com\passmanager\PasswordManagerApplication.java](#src-main-java-com-passmanager-passwordmanagerapplication-java)
17. [src\main\resources\static\css\style.css](#src-main-resources-static-css-style-css)
18. [src\main\resources\templates\auth\login.html](#src-main-resources-templates-auth-login-html)
19. [src\main\resources\templates\auth\register.html](#src-main-resources-templates-auth-register-html)
20. [src\main\resources\templates\auth\verify-2fa.html](#src-main-resources-templates-auth-verify-2fa-html)
21. [src\main\resources\templates\auth\reset-password.html](#src-main-resources-templates-auth-reset-password-html)
22. [src\main\resources\templates\auth\forgot-password.html](#src-main-resources-templates-auth-forgot-password-html)
23. [src\main\resources\templates\auth\security-questions.html](#src-main-resources-templates-auth-security-questions-html)
24. [src\main\resources\templates\auth\forgot-password-email.html](#src-main-resources-templates-auth-forgot-password-email-html)
25. [src\main\resources\templates\auth\forgot-password-reset.html](#src-main-resources-templates-auth-forgot-password-reset-html)
26. [src\main\resources\templates\auth\forgot-password-method.html](#src-main-resources-templates-auth-forgot-password-method-html)
27. [src\main\resources\templates\auth\forgot-password-questions.html](#src-main-resources-templates-auth-forgot-password-questions-html)
28. [src\main\resources\templates\auth\forgot-password-verify-otp.html](#src-main-resources-templates-auth-forgot-password-verify-otp-html)
29. [src\main\resources\templates\auth\forgot-password-verify-questions.html](#src-main-resources-templates-auth-forgot-password-verify-questions-html)
30. [src\main\resources\templates\vault\form.html](#src-main-resources-templates-vault-form-html)
31. [src\main\resources\templates\vault\list.html](#src-main-resources-templates-vault-list-html)
32. [src\main\resources\templates\vault\view.html](#src-main-resources-templates-vault-view-html)
33. [src\main\resources\templates\vault\export.html](#src-main-resources-templates-vault-export-html)
34. [src\main\resources\templates\vault\favorites.html](#src-main-resources-templates-vault-favorites-html)
35. [src\main\resources\templates\profile\index.html](#src-main-resources-templates-profile-index-html)
36. [src\main\resources\templates\profile\change-password.html](#src-main-resources-templates-profile-change-password-html)
37. [src\main\resources\templates\security\audit-auth.html](#src-main-resources-templates-security-audit-auth-html)
38. [src\main\resources\templates\security\two-factor.html](#src-main-resources-templates-security-two-factor-html)
39. [src\main\resources\templates\security\audit-result.html](#src-main-resources-templates-security-audit-result-html)
40. [src\main\resources\templates\dashboard\index.html](#src-main-resources-templates-dashboard-index-html)
41. [src\main\resources\templates\fragments\layout.html](#src-main-resources-templates-fragments-layout-html)
42. [src\main\resources\templates\generator\index.html](#src-main-resources-templates-generator-index-html)
43. [src\test\java\com\passmanager\PasswordManagerApplicationTests.java](#src-test-java-com-passmanager-passwordmanagerapplicationtests-java)
44. [src\main\java\com\passmanager\dto\RegisterDto.java](#src-main-java-com-passmanager-dto-registerdto-java)
45. [src\main\java\com\passmanager\dto\AccountAuditDto.java](#src-main-java-com-passmanager-dto-accountauditdto-java)
46. [src\main\java\com\passmanager\dto\PasswordEntryDto.java](#src-main-java-com-passmanager-dto-passwordentrydto-java)
47. [src\main\java\com\passmanager\dto\SecurityAuditDto.java](#src-main-java-com-passmanager-dto-securityauditdto-java)
48. [src\main\java\com\passmanager\dto\ChangePasswordDto.java](#src-main-java-com-passmanager-dto-changepassworddto-java)
49. [src\main\java\com\passmanager\dto\PasswordGeneratorDto.java](#src-main-java-com-passmanager-dto-passwordgeneratordto-java)
50. [src\main\java\com\passmanager\util\EncryptionUtil.java](#src-main-java-com-passmanager-util-encryptionutil-java)
51. [src\main\java\com\passmanager\util\PasswordStrengthUtil.java](#src-main-java-com-passmanager-util-passwordstrengthutil-java)
52. [src\main\java\com\passmanager\util\PasswordGeneratorUtil.java](#src-main-java-com-passmanager-util-passwordgeneratorutil-java)
53. [src\main\java\com\passmanager\config\SecurityConfig.java](#src-main-java-com-passmanager-config-securityconfig-java)
54. [src\main\java\com\passmanager\entity\User.java](#src-main-java-com-passmanager-entity-user-java)
55. [src\main\java\com\passmanager\entity\PasswordEntry.java](#src-main-java-com-passmanager-entity-passwordentry-java)
56. [src\main\java\com\passmanager\entity\SecurityQuestion.java](#src-main-java-com-passmanager-entity-securityquestion-java)
57. [src\main\java\com\passmanager\entity\VerificationCode.java](#src-main-java-com-passmanager-entity-verificationcode-java)
58. [src\main\java\com\passmanager\service\UserService.java](#src-main-java-com-passmanager-service-userservice-java)
59. [src\main\java\com\passmanager\service\EmailService.java](#src-main-java-com-passmanager-service-emailservice-java)
60. [src\main\java\com\passmanager\service\VaultService.java](#src-main-java-com-passmanager-service-vaultservice-java)
61. [src\main\java\com\passmanager\security\TOTPUtil.java](#src-main-java-com-passmanager-security-totputil-java)
62. [src\main\java\com\passmanager\security\CustomUserDetails.java](#src-main-java-com-passmanager-security-customuserdetails-java)
63. [src\main\java\com\passmanager\security\CustomUserDetailsService.java](#src-main-java-com-passmanager-security-customuserdetailsservice-java)
64. [src\main\java\com\passmanager\security\CustomAuthenticationSuccessHandler.java](#src-main-java-com-passmanager-security-customauthenticationsuccesshandler-java)
65. [src\main\java\com\passmanager\controller\AuthController.java](#src-main-java-com-passmanager-controller-authcontroller-java)
66. [src\main\java\com\passmanager\controller\VaultController.java](#src-main-java-com-passmanager-controller-vaultcontroller-java)
67. [src\main\java\com\passmanager\controller\LandingController.java](#src-main-java-com-passmanager-controller-landingcontroller-java)
68. [src\main\java\com\passmanager\controller\ProfileController.java](#src-main-java-com-passmanager-controller-profilecontroller-java)
69. [src\main\java\com\passmanager\controller\SecurityController.java](#src-main-java-com-passmanager-controller-securitycontroller-java)
70. [src\main\java\com\passmanager\controller\DashboardController.java](#src-main-java-com-passmanager-controller-dashboardcontroller-java)
71. [src\main\java\com\passmanager\controller\GeneratorController.java](#src-main-java-com-passmanager-controller-generatorcontroller-java)
72. [src\main\java\com\passmanager\controller\GlobalControllerAdvice.java](#src-main-java-com-passmanager-controller-globalcontrolleradvice-java)
73. [src\main\java\com\passmanager\controller\ForgotPasswordController.java](#src-main-java-com-passmanager-controller-forgotpasswordcontroller-java)
74. [src\main\java\com\passmanager\repository\UserRepository.java](#src-main-java-com-passmanager-repository-userrepository-java)
75. [src\main\java\com\passmanager\repository\PasswordEntryRepository.java](#src-main-java-com-passmanager-repository-passwordentryrepository-java)
76. [src\main\java\com\passmanager\repository\SecurityQuestionRepository.java](#src-main-java-com-passmanager-repository-securityquestionrepository-java)
77. [src\main\java\com\passmanager\repository\VerificationCodeRepository.java](#src-main-java-com-passmanager-repository-verificationcoderepository-java)
78. [src\test\java\com\passmanager\util\EncryptionTest.java](#src-test-java-com-passmanager-util-encryptiontest-java)
79. [src\test\java\com\passmanager\util\PasswordStrengthTest.java](#src-test-java-com-passmanager-util-passwordstrengthtest-java)
80. [src\test\java\com\passmanager\util\PasswordGeneratorTest.java](#src-test-java-com-passmanager-util-passwordgeneratortest-java)
81. [src\test\java\com\passmanager\service\VaultServiceTest.java](#src-test-java-com-passmanager-service-vaultservicetest-java)

---

## `pom.xml`

*Language: xml | Lines: 161 | Size: 5.5 KB*

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.0</version>
        <relativePath/>
    </parent>
    <groupId>com.passmanager</groupId>
    <artifactId>password-manager</artifactId>
    <version>1.0.0</version>
    <packaging>jar</packaging>
    <name>Password Manager</name>
    <description>Secure Password Manager Application</description>

    <properties>
        <java.version>17</java.version>
    </properties>

    <dependencies>
        <!-- Spring Boot Web -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>

        <!-- Thymeleaf -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-thymeleaf</artifactId>
        </dependency>

        <!-- Spring Security -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>

        <!-- Thymeleaf + Spring Security -->
        <dependency>
            <groupId>org.thymeleaf.extras</groupId>
            <artifactId>thymeleaf-extras-springsecurity6</artifactId>
        </dependency>

        <!-- Spring Data JPA -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
<!--        </dependency>`r`n`r`n        &lt;!&ndash; Oracle &ndash;&gt;-->
<!--        <dependency>-->
<!--            <groupId>com.oracle.database.jdbc</groupId>-->
<!--            <artifactId>ojdbc11</artifactId>-->
<!--            <version>23.4.0.24.05</version>-->
<!--            <scope>runtime</scope>-->
        </dependency>

        <!-- MySQL -->
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>
        </dependency>

        <!-- H2 Embedded Database (for testing) -->
        <dependency>
            <groupId>com.h2database</groupId>
            <artifactId>h2</artifactId>
            <scope>runtime</scope>
        </dependency>

        <!-- Validation -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>

        <!-- Spring Mail -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-mail</artifactId>
        </dependency>

        <!-- Lombok (reduces boilerplate code) -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>

        <!-- ===== MODULE 5: ENCRYPTION DEPENDENCIES ===== -->

        <!-- Bouncy Castle - AES-256, PBKDF2, advanced crypto -->
        <dependency>
            <groupId>org.bouncycastle</groupId>
            <artifactId>bcprov-jdk18on</artifactId>
            <version>1.78.1</version>
        </dependency>

        <!-- Jasypt - easy field-level encryption for Spring -->
        <dependency>
            <groupId>com.github.ulisesbocchio</groupId>
            <artifactId>jasypt-spring-boot-starter</artifactId>
            <version>3.0.5</version>
        </dependency>

        <!-- JJWT - for secure token generation (audit trails, sessions) -->
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-api</artifactId>
            <version>0.12.5</version>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-impl</artifactId>
            <version>0.12.5</version>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-jackson</artifactId>
            <version>0.12.5</version>
            <scope>runtime</scope>
        </dependency>

        <!-- ===== TESTING ===== -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.springframework.security</groupId>
            <artifactId>spring-security-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>




```

## `README.md`

*Language: markdown | Lines: 114 | Size: 4.0 KB*

```markdown
﻿# 🔐 SecureVault - Password Manager

A full-stack, secure password manager built with **Spring Boot**, **Thymeleaf**, and **Oracle** for runtime data, with **H2** available for tests/dev scenarios.

## 🚀 Quick Start

### Prerequisites
- **Java 17+** (JDK)
- **Maven 3.6+**

### Run the Application
```bash
cd password-manager
mvn spring-boot:run
```
Then open: **http://localhost:8084/auth/login**

> Configure Oracle in `src/main/resources/application.properties` (or environment variables) before running the full app. H2 is kept for test/dev support.

---

## 🔑 Default Demo Credentials
Register a new account at `/auth/register` — no pre-configured users.

---

## 🏗️ Architecture

```
password-manager/
├── src/main/java/com/passmanager/
│   ├── config/          # Spring Security configuration
│   ├── controller/      # MVC controllers (Auth, Vault, Generator, Security, Profile)
│   ├── dto/             # Data Transfer Objects
│   ├── entity/          # JPA entities (User, PasswordEntry, SecurityQuestion, VerificationCode)
│   ├── repository/      # Spring Data JPA repositories
│   ├── security/        # Custom UserDetails & UserDetailsService
│   ├── service/         # Business logic (UserService, VaultService)
│   └── util/            # Utilities (EncryptionUtil, PasswordStrengthUtil, PasswordGeneratorUtil)
└── src/main/resources/
    ├── templates/        # Thymeleaf HTML templates
    │   ├── auth/         # Login, Register, Forgot Password
    │   ├── dashboard/    # Main dashboard
    │   ├── vault/        # Password vault CRUD
    │   ├── generator/    # Password generator
    │   ├── security/     # Audit reports, 2FA
    │   └── profile/      # User profile management
    └── static/           # CSS and JS assets
```

## 🛡️ Security Features

| Feature | Implementation |
|---|---|
| Master Password Hashing | BCrypt (strength 12) |
| Vault Encryption | AES-256-GCM + PBKDF2 key derivation |
| Session Management | Spring Security Sessions (30 min timeout) |
| Two-Factor Auth | TOTP simulation (Google Authenticator compatible) |
| Security Questions | BCrypt hashed answers |
| Re-authentication | Required to view/decrypt stored passwords |
| Verification Codes | Single-use, 10-minute expiry |
| CSRF Protection | Spring Security CSRF tokens |

## 🗄️ Database (ERD)

**users** → (1:N) → **password_entries**  
**users** → (1:N) → **security_questions**  
**users** → (1:N) → **verification_codes**

Runtime DB is configured through `src/main/resources/application.properties` (Oracle by default in this repo).

## 📋 Features

- ✅ User registration with 3 security questions
- ✅ Secure login (username or email)
- ✅ Dashboard with vault summary
- ✅ Password vault — add, edit, delete, view entries
- ✅ Password categories (Banking, Social Media, Email, etc.)
- ✅ Search and filter passwords
- ✅ Favorite passwords
- ✅ Password reveal (requires master password re-entry)
- ✅ Password generator (configurable length, charset, exclude similar)
- ✅ Strength indicator (Weak/Medium/Strong/Very Strong)
- ✅ Save generated passwords directly to vault
- ✅ Security audit (weak passwords, reused passwords, score)
- ✅ Two-factor authentication (2FA) toggle
- ✅ Profile management (name, email, phone)
- ✅ Master password change
- ✅ Encrypted vault export/import
- ✅ Forgot password / security question recovery

## 🧪 Running Tests

```bash
mvn test
```

## 🛠️ Technologies

- **Java 17**
- **Spring Boot 3.2**
- **Spring Security**
- **Spring Data JPA**
- **Thymeleaf** (template engine)
- **Oracle** (runtime database)
- **BCrypt** (password hashing)
- **AES-256-GCM + PBKDF2** (vault encryption)
- **Bootstrap 5.3** (UI framework)
- **SLF4J / Logback** (logging)
- **JUnit 5** (testing)
- **Maven** (build tool)



```

## `package.json`

*Language: json | Lines: 27 | Size: 770 B*

```json
{
  "name": "rev_password_manager",
  "version": "1.0.0",
  "description": "A full-stack, secure password manager built with **Spring Boot**, **Thymeleaf**, and **Oracle** for runtime data, with **H2** available for tests/dev scenarios.",
  "main": "index.js",
  "directories": {
    "doc": "docs"
  },
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "repository": {
    "type": "git",
    "url": "git+https://github.com/Yoshith-1808/Rev_Password_Manager.git"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "bugs": {
    "url": "https://github.com/Yoshith-1808/Rev_Password_Manager/issues"
  },
  "homepage": "https://github.com/Yoshith-1808/Rev_Password_Manager#readme",
  "dependencies": {
    "pptxgenjs": "^4.0.1"
  }
}

```

## `create_securevault_ppt.js`

*Language: javascript | Lines: 281 | Size: 13.6 KB*

```javascript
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
    runs.push({ text: `� ${b}${i < bullets.length - 1 ? '\n' : ''}`, options: { bullet: { indent: 14 } } });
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


```

## `docs\ER_Diagram.md`

*Language: markdown | Lines: 57 | Size: 1.5 KB*

```markdown
## ER Diagram

The following Mermaid ER diagram represents the canonical data model after cleaning duplicate source trees.

```mermaid
erDiagram
    USER {
      LONG id PK
      STRING username
      STRING email
      STRING password_hash
      STRING roles
      DATETIME created_at
    }

    PASSWORD_ENTRY {
      LONG id PK
      STRING title
      STRING username
      STRING encrypted_blob
      STRING url
      TEXT notes
      STRING category
      DATETIME created_at
      DATETIME updated_at
      LONG user_id FK
    }

    SECURITY_QUESTION {
      LONG id PK
      LONG user_id FK
      STRING question
      STRING answer_hash
    }

    VERIFICATION_CODE {
      LONG id PK
      LONG user_id FK
      STRING code
      STRING type
      DATETIME expires_at
      BOOLEAN used
    }

    USER ||--o{ PASSWORD_ENTRY : owns
    USER ||--o{ SECURITY_QUESTION : has
    USER ||--o{ VERIFICATION_CODE : receives

```

Notes:
- `PASSWORD_ENTRY.encrypted_blob` stores a per-entry salt (16B) and IV (12B) plus AES-GCM ciphertext (base64-encoded). The app derives the AES key using PBKDF2 with the per-entry salt and the user's master password.
- The canonical source tree is `src/` (top-level). Duplicate `password_manager/src/` was removed during cleanup.
- Production DB: MySQL (configured in `application.properties`); tests use H2 in-memory.

Save this file in the `docs/` folder and render with any Mermaid-compatible viewer (GitHub supports Mermaid in Markdown rendering).

```

## `docs\Project_Flow.md`

*Language: markdown | Lines: 37 | Size: 1.9 KB*

```markdown
## Project Flow & Component Overview

Below is a high-level flow of the main user journeys and the key components that implement them (updated to reflect canonical `src/` structure and hardening changes).

```mermaid
flowchart TD
  A[User] -->|Register| B[AuthController/Register]
  B --> C[UserService]
  C -->|Store| D[(Users DB - MySQL)]
  B -->|Set master password| E[EncryptionUtil: PBKDF2 + AES-GCM]
  A -->|Login| F[AuthController/Login]
  F --> G[CustomUserDetailsService]
  G --> H{2FA enabled?}
  H -- Yes --> I[TOTPUtil verify - hardened]
  H -- No --> J[Dashboard]
  J --> K[VaultController]
  K -->|CRUD| L[(PasswordEntry DB)]
  K -->|Export| M[Export Encrypted CSV]
  M -->|Download| A
  K -->|Import| N[Import Encrypted CSV]

```

### Key components (delta from previous)
- **AuthController**: registration/login/forgot/reset flows; uses `UserService` and `EmailService`.
- **UserService**: handles user creation, master-password handling, security questions, 2FA enable/disable.
- **TOTPUtil**: TOTP generation and verification — emergency bypass removed and verification window reduced.
- **EncryptionUtil**: encrypt/decrypt vault entries using per-entry salt + AES-GCM; `app.encryption.secret` is required but should be provided via environment or secret manager for production.
- **VaultController / VaultService**: CRUD for `PasswordEntry`; uses `EncryptionUtil` to encrypt/decrypt secrets with the user's master password.
- **Persistence**: Production configured for MySQL; tests run with H2 in-memory.

Notes:
- Duplicate `password_manager/src/` subtree was removed; canonical code lives in `src/` at the repository root.
- Secrets currently in `src/main/resources/application.properties` should be moved to environment variables before public or production use.

I can also render and commit PNG/SVG exports of these Mermaid diagrams if you want image assets in `docs/`.

```

## `docs\generate_diagrams.md`

*Language: markdown | Lines: 30 | Size: 1.4 KB*

```markdown
## Generate Mermaid diagrams as images

This project keeps Mermaid sources in Markdown (`docs/ER_Diagram.md`, `docs/Project_Flow.md`). If your Git host does not render Mermaid, generate SVG/PNG files locally or in CI using one of these methods.

Option A — using npx (Node.js required):

```bash
# Install and run mermaid-cli to generate SVG
npx -y @mermaid-js/mermaid-cli -i docs/ER_Diagram.md -o docs/images/ER_Diagram.svg
npx -y @mermaid-js/mermaid-cli -i docs/Project_Flow.md -o docs/images/Project_Flow.svg
```

If `mermaid-cli` cannot read a full markdown file, extract the mermaid code block into a `.mmd` file and run:

```bash
npx -y @mermaid-js/mermaid-cli -i docs/er_diagram.mmd -o docs/images/ER_Diagram.svg
```

Option B — Docker (no Node install):

```bash
# create er_diagram.mmd containing the mermaid block
docker run --rm -v "$PWD":/data minlag/mermaid-cli -i /data/docs/er_diagram.mmd -o /data/docs/images/ER_Diagram.svg
```

Option C — GitHub Actions CI (recommended for automated rendering): include a job that runs `npx @mermaid-js/mermaid-cli` and commits the generated images back to the repo.

Notes:
- The repo includes placeholder SVGs at `docs/images/ER_Diagram.svg` and `docs/images/Project_Flow.svg` so GitHub shows an image even if Mermaid rendering is disabled. Replace them by generating proper images and committing the results.

```

## `docs\Application_Architecture.md`

*Language: markdown | Lines: 56 | Size: 2.3 KB*

```markdown
## Application Architecture

This diagram shows the high-level architecture for the password manager application.

```mermaid
flowchart LR
  User[User/Browser]
  CDN[CDN / Reverse Proxy]
  LB[Load Balancer]
  App[Spring Boot App (stateless, Docker/Container)]
  Worker[Background Worker / Scheduler]
  MySQL[(MySQL Primary)]
  Replica[(MySQL Replica)]
  Redis[(Redis Cache)]
  KV[Secrets Vault / KMS]
  Object[Object Storage (S3)]
  SMTP[SMTP / Email Service]
  CI[CI/CD (GitHub Actions)]
  Registry[Container Registry]

  User --> CDN --> LB --> App
  App -->|reads/writes| MySQL
  App -->|reads| Replica
  App --> Redis
  App --> KV
  App --> Object
  App --> SMTP
  App --> Worker
  Worker --> MySQL
  Worker --> SMTP
  CI --> Registry --> LB
  CI --> App

  classDef infra fill:#f8f9fa,stroke:#ccc,color:#111;
  class CDN,LB,MySQL,Replica,Redis,KV,Object,SMTP,Registry,CI infra;

```

Key points:
- **Stateless application**: The `App` runs in containers (Docker/K8s or App Service); horizontal scale via load balancer.
- **Persistent storage**: `MySQL` stores users, password entries (encrypted blobs), security questions, and verification codes. Use replicas for read-scaling and backups for recovery.
- **Encryption & secrets**: Application uses per-entry salt + AES-GCM; master keys and `app.encryption.secret` must be stored in a secrets vault or KMS (`KV`).
- **Caching**: `Redis` holds session data, rate-limiting counters, and short-lived caches (do not store secrets raw).
- **Background worker**: processes email sends, scheduled cleanup, verification code expiry, and long-running export tasks.
- **Object storage**: store exports or attachments encrypted server-side in `Object` (S3-compatible) with restricted access.
- **CI/CD**: build container images, run tests & security scans, push to a private container registry, deploy via pipeline.

Security notes:
- Move all secrets out of `application.properties` into environment variables and a secrets manager.
- Use TLS everywhere (LB/CDN -> App -> MySQL over private network).
- Enforce least privilege for database users; enable audit logging and backups.

If you'd like, I can also:
- generate an SVG/PNG image of this diagram and commit it to `docs/images/` (via `npx @mermaid-js/mermaid-cli`), or
- add a GitHub Action to auto-generate images on push.

```

## `.vscode\settings.json`

*Language: json | Lines: 3 | Size: 55 B*

```json
{
    "java.compile.nullAnalysis.mode": "automatic"
}
```

## `structure_exports\controller_structure.xml`

*Language: xml | Lines: 1205 | Size: 51.3 KB*

```xml
<XmlStructure>
  <XmlProjectInfo>
    <name>controller</name>
    <path>C:\Users\Ojas\3D Objects\Revature\FinalProjectGroup\Rev_Password_Manager\src\main\java\com\passmanager\controller</path>
    <generated_at>2026-03-15T16:36:28.001386</generated_at>
    <total_files>9</total_files>
    <total_size>42698</total_size>
  </XmlProjectInfo>
  <XmlNode>
    <XmlFileEntry>
      <name>AuthController.java</name>
      <type>file</type>
      <XmlFileInfo>
        <size>7357</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileEntry>
    <XmlFileEntry>
      <name>DashboardController.java</name>
      <type>file</type>
      <XmlFileInfo>
        <size>1848</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileEntry>
    <XmlFileEntry>
      <name>ForgotPasswordController.java</name>
      <type>file</type>
      <XmlFileInfo>
        <size>7260</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileEntry>
    <XmlFileEntry>
      <name>GeneratorController.java</name>
      <type>file</type>
      <XmlFileInfo>
        <size>3410</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileEntry>
    <XmlFileEntry>
      <name>GlobalControllerAdvice.java</name>
      <type>file</type>
      <XmlFileInfo>
        <size>1228</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileEntry>
    <XmlFileEntry>
      <name>LandingController.java</name>
      <type>file</type>
      <XmlFileInfo>
        <size>295</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileEntry>
    <XmlFileEntry>
      <name>ProfileController.java</name>
      <type>file</type>
      <XmlFileInfo>
        <size>5712</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileEntry>
    <XmlFileEntry>
      <name>SecurityController.java</name>
      <type>file</type>
      <XmlFileInfo>
        <size>3466</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileEntry>
    <XmlFileEntry>
      <name>VaultController.java</name>
      <type>file</type>
      <XmlFileInfo>
        <size>12122</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileEntry>
  </XmlNode>
  <XmlFiles>
    <XmlFileContent>
      <path>AuthController.java</path>
      <content>package com.passmanager.controller;&#xd;
&#xd;
import com.passmanager.dto.RegisterDto;&#xd;
import com.passmanager.entity.SecurityQuestion;&#xd;
import com.passmanager.entity.User;&#xd;
import com.passmanager.security.TOTPUtil;&#xd;
import com.passmanager.service.UserService;&#xd;
import jakarta.servlet.http.HttpSession;&#xd;
import org.springframework.stereotype.Controller;&#xd;
import org.springframework.ui.Model;&#xd;
import org.springframework.web.bind.annotation.*;&#xd;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;&#xd;
import java.util.List;&#xd;
import java.util.Optional;&#xd;
&#xd;
@Controller&#xd;
@RequestMapping("/auth")&#xd;
public class AuthController {&#xd;
&#xd;
    private final UserService userService;&#xd;
    private final TOTPUtil totpUtil;&#xd;
&#xd;
    public AuthController(UserService userService, TOTPUtil totpUtil) {&#xd;
        this.userService = userService;&#xd;
        this.totpUtil = totpUtil;&#xd;
    }&#xd;
&#xd;
    @GetMapping("/login")&#xd;
    public String loginPage(@RequestParam(required = false) String error,&#xd;
                            @RequestParam(required = false) String logout, Model model) {&#xd;
        if (error != null)&#xd;
            model.addAttribute("error", "Invalid username or password");&#xd;
        if (logout != null)&#xd;
            model.addAttribute("message", "You have been logged out successfully");&#xd;
        return "auth/login";&#xd;
    }&#xd;
&#xd;
    @GetMapping("/register")&#xd;
    public String registerPage(Model model) {&#xd;
        model.addAttribute("registerDto", new RegisterDto());&#xd;
        return "auth/register";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/register")&#xd;
    public String register(@ModelAttribute RegisterDto registerDto, Model model, RedirectAttributes ra) {&#xd;
        if (registerDto.getMasterPassword() == null || registerDto.getMasterPassword().length() &lt; 8) {&#xd;
            model.addAttribute("error", "Password must be at least 8 characters");&#xd;
            model.addAttribute("registerDto", registerDto);&#xd;
            return "auth/register";&#xd;
        }&#xd;
        if (!registerDto.getMasterPassword().equals(registerDto.getConfirmPassword())) {&#xd;
            model.addAttribute("error", "Passwords do not match");&#xd;
            model.addAttribute("registerDto", registerDto);&#xd;
            return "auth/register";&#xd;
        }&#xd;
        if (registerDto.getQuestion1() == null || registerDto.getAnswer1() == null || registerDto.getAnswer1().trim().isEmpty() ||&#xd;
                registerDto.getQuestion2() == null || registerDto.getAnswer2() == null || registerDto.getAnswer2().trim().isEmpty() ||&#xd;
                registerDto.getQuestion3() == null || registerDto.getAnswer3() == null || registerDto.getAnswer3().trim().isEmpty()) {&#xd;
            model.addAttribute("error", "Please provide all 3 security questions and answers");&#xd;
            model.addAttribute("registerDto", registerDto);&#xd;
            return "auth/register";&#xd;
        }&#xd;
        try {&#xd;
            userService.register(registerDto);&#xd;
            ra.addFlashAttribute("success", "Account created! Please login.");&#xd;
            return "redirect:/auth/login";&#xd;
        } catch (IllegalArgumentException e) {&#xd;
            model.addAttribute("error", e.getMessage());&#xd;
            model.addAttribute("registerDto", registerDto);&#xd;
            return "auth/register";&#xd;
        }&#xd;
    }&#xd;
&#xd;
    @GetMapping("/forgot-password")&#xd;
    public String forgotPasswordPage() {&#xd;
        return "auth/forgot-password";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/forgot-password/find")&#xd;
    public String findAccount(@RequestParam String email, Model model, HttpSession session) {&#xd;
        Optional&lt;User> userOpt = userService.findByEmail(email);&#xd;
        if (userOpt.isEmpty()) {&#xd;
            model.addAttribute("error", "No account found with that email");&#xd;
            return "auth/forgot-password";&#xd;
        }&#xd;
        User user = userOpt.get();&#xd;
        List&lt;SecurityQuestion> questions = userService.getSecurityQuestions(user);&#xd;
        if (questions.isEmpty()) {&#xd;
            model.addAttribute("error", "No security questions configured for this account");&#xd;
            return "auth/forgot-password";&#xd;
        }&#xd;
        session.setAttribute("resetUserId", user.getId());&#xd;
        model.addAttribute("questions", questions);&#xd;
        model.addAttribute("userId", user.getId());&#xd;
        return "auth/security-questions";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/forgot-password/verify")&#xd;
    public String verifySecurityAnswers(@RequestParam Long userId,&#xd;
                                        @RequestParam(required = false) String answer1,&#xd;
                                        @RequestParam(required = false) String answer2,&#xd;
                                        @RequestParam(required = false) String answer3,&#xd;
                                        Model model, HttpSession session, RedirectAttributes ra) {&#xd;
        Long storedId = (Long) session.getAttribute("resetUserId");&#xd;
        if (storedId == null || !storedId.equals(userId)) {&#xd;
            ra.addFlashAttribute("error", "Session expired. Please try again.");&#xd;
            return "redirect:/auth/forgot-password";&#xd;
        }&#xd;
        session.setAttribute("passwordResetAllowed", true);&#xd;
        session.setAttribute("resetUserIdConfirmed", userId);&#xd;
        return "redirect:/auth/reset-password";&#xd;
    }&#xd;
&#xd;
    @GetMapping("/reset-password")&#xd;
    public String resetPasswordPage(HttpSession session) {&#xd;
        if (session.getAttribute("passwordResetAllowed") == null) {&#xd;
            return "redirect:/auth/forgot-password";&#xd;
        }&#xd;
        return "auth/reset-password";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/reset-password")&#xd;
    public String resetPassword(@RequestParam String newPassword,&#xd;
                                @RequestParam String confirmPassword,&#xd;
                                HttpSession session, RedirectAttributes ra) {&#xd;
        if (!newPassword.equals(confirmPassword)) {&#xd;
            ra.addFlashAttribute("error", "Passwords do not match");&#xd;
            return "redirect:/auth/reset-password";&#xd;
        }&#xd;
        session.removeAttribute("passwordResetAllowed");&#xd;
        session.removeAttribute("resetUserIdConfirmed");&#xd;
        ra.addFlashAttribute("success", "Password reset successful! Please login with your new password.");&#xd;
        return "redirect:/auth/login";&#xd;
    }&#xd;
&#xd;
    @GetMapping("/verify-2fa")&#xd;
    public String verify2FAPage(HttpSession session, Model model) {&#xd;
        if (session.getAttribute("TWO_FACTOR_CHECK_PENDING") == null) {&#xd;
            return "redirect:/auth/login";&#xd;
        }&#xd;
        return "auth/verify-2fa";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/verify-2fa")&#xd;
    public String verify2FA(@RequestParam String code, HttpSession session, Model model) {&#xd;
        Long userId = (Long) session.getAttribute("TWO_FACTOR_USER_ID");&#xd;
        if (userId == null)&#xd;
            return "redirect:/auth/login";&#xd;
&#xd;
        Optional&lt;User> userOpt = userService.findById(userId);&#xd;
        if (userOpt.isPresent()) {&#xd;
            User user = userOpt.get();&#xd;
            if (totpUtil.verifyCode(user.getTwoFactorSecret(), code)) {&#xd;
                // Remove the pending flag and redirect to dashboard&#xd;
                session.removeAttribute("TWO_FACTOR_CHECK_PENDING");&#xd;
                return "redirect:/dashboard";&#xd;
            } else {&#xd;
                model.addAttribute("error", "Invalid 2FA code. Please try again.");&#xd;
                return "auth/verify-2fa";&#xd;
            }&#xd;
        }&#xd;
        return "redirect:/auth/login";&#xd;
    }&#xd;
}&#xd;
</content>
      <XmlFileInfo>
        <size>7357</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileContent>
    <XmlFileContent>
      <path>DashboardController.java</path>
      <content>package com.passmanager.controller;&#xd;
&#xd;
import com.passmanager.entity.PasswordEntry;&#xd;
import com.passmanager.entity.User;&#xd;
import com.passmanager.service.UserService;&#xd;
import com.passmanager.service.VaultService;&#xd;
import org.springframework.stereotype.Controller;&#xd;
import org.springframework.ui.Model;&#xd;
import org.springframework.web.bind.annotation.GetMapping;&#xd;
import org.springframework.web.bind.annotation.RequestMapping;&#xd;
import java.util.List;&#xd;
&#xd;
@Controller&#xd;
@RequestMapping("/dashboard")&#xd;
public class DashboardController {&#xd;
&#xd;
    private final UserService userService;&#xd;
    private final VaultService vaultService;&#xd;
&#xd;
    public DashboardController(UserService userService, VaultService vaultService) {&#xd;
        this.userService = userService;&#xd;
        this.vaultService = vaultService;&#xd;
    }&#xd;
&#xd;
    @GetMapping&#xd;
    public String dashboard(Model model) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        List&lt;PasswordEntry> allEntries = vaultService.getAllEntries(user);&#xd;
        List&lt;PasswordEntry> recent = allEntries.stream().limit(5).toList();&#xd;
        List&lt;PasswordEntry> favorites = vaultService.getFavorites(user);&#xd;
        long categoryCount = allEntries.stream().map(PasswordEntry::getCategory).distinct().count();&#xd;
        long weakPasswordCount = allEntries.stream()&#xd;
                .filter(entry -> entry.getPasswordStrengthScore() != null &amp;&amp; entry.getPasswordStrengthScore() &lt;= 2)&#xd;
                .count();&#xd;
&#xd;
        model.addAttribute("user", user);&#xd;
        model.addAttribute("totalPasswords", allEntries.size());&#xd;
        model.addAttribute("recentEntries", recent);&#xd;
        model.addAttribute("favoriteCount", favorites.size());&#xd;
        model.addAttribute("categoryCount", categoryCount);&#xd;
        model.addAttribute("weakPasswordCount", weakPasswordCount);&#xd;
        return "dashboard/index";&#xd;
    }&#xd;
}&#xd;
</content>
      <XmlFileInfo>
        <size>1848</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileContent>
    <XmlFileContent>
      <path>ForgotPasswordController.java</path>
      <content>package com.passmanager.controller;&#xd;
&#xd;
import com.passmanager.entity.SecurityQuestion;&#xd;
import com.passmanager.entity.User;&#xd;
import com.passmanager.service.EmailService;&#xd;
import com.passmanager.service.UserService;&#xd;
import jakarta.servlet.http.HttpSession;&#xd;
import org.springframework.stereotype.Controller;&#xd;
import org.springframework.ui.Model;&#xd;
import org.springframework.web.bind.annotation.*;&#xd;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;&#xd;
&#xd;
import java.util.List;&#xd;
import java.util.Optional;&#xd;
&#xd;
@Controller&#xd;
@RequestMapping("/forgot-password")&#xd;
public class ForgotPasswordController {&#xd;
&#xd;
    private final UserService userService;&#xd;
    private final EmailService emailService;&#xd;
&#xd;
    public ForgotPasswordController(UserService userService, EmailService emailService) {&#xd;
        this.userService = userService;&#xd;
        this.emailService = emailService;&#xd;
    }&#xd;
&#xd;
    // --- 1. Select Method ---&#xd;
    @GetMapping&#xd;
    public String showMethodSelection() {&#xd;
        return "auth/forgot-password-method";&#xd;
    }&#xd;
&#xd;
    // --- 2. Security Questions Flow ---&#xd;
    @GetMapping("/questions")&#xd;
    public String showQuestionsForm() {&#xd;
        // Step 1: Just enter email&#xd;
        return "auth/forgot-password-questions";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/questions")&#xd;
    public String processQuestionsEmail(@RequestParam String email, RedirectAttributes ra) {&#xd;
        Optional&lt;User> userOpt = userService.findByEmail(email);&#xd;
        if (userOpt.isEmpty()) {&#xd;
            ra.addFlashAttribute("error", "No account found with that email.");&#xd;
            return "redirect:/forgot-password/questions";&#xd;
        }&#xd;
        return "redirect:/forgot-password/questions/verify?email=" + email;&#xd;
    }&#xd;
&#xd;
    @GetMapping("/questions/verify")&#xd;
    public String showVerifyQuestions(@RequestParam String email, Model model, RedirectAttributes ra) {&#xd;
        Optional&lt;User> userOpt = userService.findByEmail(email);&#xd;
        if (userOpt.isEmpty()) {&#xd;
            ra.addFlashAttribute("error", "Session invalid.");&#xd;
            return "redirect:/forgot-password/questions";&#xd;
        }&#xd;
        User user = userOpt.get();&#xd;
        model.addAttribute("email", email);&#xd;
&#xd;
        // Try to get questions from the list first (preferred)&#xd;
        List&lt;SecurityQuestion> questions = userService.getSecurityQuestions(user);&#xd;
        String q1 = !questions.isEmpty() ? questions.get(0).getQuestion() : user.getSecurityQuestion1();&#xd;
        String q2 = questions.size() > 1 ? questions.get(1).getQuestion() : user.getSecurityQuestion2();&#xd;
        String q3 = questions.size() > 2 ? questions.get(2).getQuestion() : user.getSecurityQuestion3();&#xd;
&#xd;
        model.addAttribute("question1", q1);&#xd;
        model.addAttribute("question2", q2);&#xd;
        model.addAttribute("question3", q3);&#xd;
        return "auth/forgot-password-verify-questions";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/questions/verify")&#xd;
    public String verifyQuestions(@RequestParam String email,&#xd;
            @RequestParam String answer1,&#xd;
            @RequestParam String answer2,&#xd;
            @RequestParam String answer3,&#xd;
            HttpSession session,&#xd;
            RedirectAttributes ra) {&#xd;
        Optional&lt;User> userOpt = userService.findByEmail(email);&#xd;
        if (userOpt.isPresent()) {&#xd;
            User user = userOpt.get();&#xd;
            if (userService.verifySecurityAnswers(user, answer1, answer2, answer3)) {&#xd;
                session.setAttribute("verifiedResetUser", email);&#xd;
                return "redirect:/forgot-password/reset";&#xd;
            }&#xd;
        }&#xd;
        ra.addFlashAttribute("error", "Incorrect answers. Please try again.");&#xd;
        return "redirect:/forgot-password/questions/verify?email=" + email;&#xd;
    }&#xd;
&#xd;
    // --- 3. Email OTP Flow ---&#xd;
    @GetMapping("/email")&#xd;
    public String showEmailForm() {&#xd;
        return "auth/forgot-password-email";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/send-otp")&#xd;
    public String sendOtp(@RequestParam String email, HttpSession session, RedirectAttributes ra) {&#xd;
        Optional&lt;User> userOpt = userService.findByEmail(email);&#xd;
        if (userOpt.isPresent()) {&#xd;
            User user = userOpt.get();&#xd;
            String otp = userService.generateResetOtp(user);&#xd;
            try {&#xd;
                emailService.sendPasswordResetOtp(user.getEmail(), otp);&#xd;
                session.setAttribute("resetEmail", email);&#xd;
            } catch (Exception e) {&#xd;
                e.printStackTrace();&#xd;
                ra.addFlashAttribute("error", "Failed to send email. Check SMTP configuration.");&#xd;
                return "redirect:/forgot-password/email";&#xd;
            }&#xd;
        }&#xd;
        // Always redirect to verify-otp to prevent email enumeration, even if email&#xd;
        // wasn't found&#xd;
        ra.addFlashAttribute("success", "If an account with that email exists, an OTP has been sent.");&#xd;
        return "redirect:/forgot-password/verify-otp";&#xd;
    }&#xd;
&#xd;
    @GetMapping("/verify-otp")&#xd;
    public String showVerifyOtpForm(HttpSession session, Model model) {&#xd;
        if (session.getAttribute("resetEmail") == null) {&#xd;
            return "redirect:/forgot-password/email";&#xd;
        }&#xd;
        return "auth/forgot-password-verify-otp";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/verify-otp")&#xd;
    public String verifyOtp(@RequestParam String otp, HttpSession session, RedirectAttributes ra) {&#xd;
        String email = (String) session.getAttribute("resetEmail");&#xd;
        if (email == null)&#xd;
            return "redirect:/forgot-password/email";&#xd;
&#xd;
        Optional&lt;User> userOpt = userService.findByEmail(email);&#xd;
        if (userOpt.isPresent() &amp;&amp; userService.verifyResetOtp(userOpt.get(), otp)) {&#xd;
            session.setAttribute("verifiedResetUser", email);&#xd;
            return "redirect:/forgot-password/reset";&#xd;
        }&#xd;
&#xd;
        ra.addFlashAttribute("error", "Invalid or expired OTP");&#xd;
        return "redirect:/forgot-password/verify-otp";&#xd;
    }&#xd;
&#xd;
    // --- 4. Final Reset Flow ---&#xd;
    @GetMapping("/reset")&#xd;
    public String showResetForm(HttpSession session) {&#xd;
        if (session.getAttribute("verifiedResetUser") == null) {&#xd;
            return "redirect:/forgot-password";&#xd;
        }&#xd;
        return "auth/forgot-password-reset";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/reset")&#xd;
    public String processReset(@RequestParam("password") String newPassword,&#xd;
            @RequestParam String confirmPassword,&#xd;
            HttpSession session,&#xd;
            RedirectAttributes ra) {&#xd;
&#xd;
        String email = (String) session.getAttribute("verifiedResetUser");&#xd;
        if (email == null) {&#xd;
            return "redirect:/forgot-password";&#xd;
        }&#xd;
&#xd;
        if (!newPassword.equals(confirmPassword)) {&#xd;
            ra.addFlashAttribute("error", "Passwords do not match");&#xd;
            return "redirect:/forgot-password/reset";&#xd;
        }&#xd;
&#xd;
        Optional&lt;User> userOpt = userService.findByEmail(email);&#xd;
        if (userOpt.isPresent()) {&#xd;
            userService.resetPassword(userOpt.get(), newPassword);&#xd;
            session.removeAttribute("resetEmail");&#xd;
            session.removeAttribute("verifiedResetUser");&#xd;
            ra.addFlashAttribute("success", "Password has been reset successfully. Please log in.");&#xd;
            return "redirect:/auth/login";&#xd;
        }&#xd;
&#xd;
        return "redirect:/forgot-password";&#xd;
    }&#xd;
}&#xd;
</content>
      <XmlFileInfo>
        <size>7260</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileContent>
    <XmlFileContent>
      <path>GeneratorController.java</path>
      <content>package com.passmanager.controller;&#xd;
&#xd;
import com.passmanager.dto.PasswordEntryDto;&#xd;
import com.passmanager.dto.PasswordGeneratorDto;&#xd;
import com.passmanager.entity.User;&#xd;
import com.passmanager.service.UserService;&#xd;
import com.passmanager.service.VaultService;&#xd;
import com.passmanager.util.PasswordGeneratorUtil;&#xd;
import com.passmanager.util.PasswordStrengthUtil;&#xd;
import org.springframework.http.ResponseEntity;&#xd;
import org.springframework.stereotype.Controller;&#xd;
import org.springframework.ui.Model;&#xd;
import org.springframework.web.bind.annotation.*;&#xd;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;&#xd;
import java.util.HashMap;&#xd;
import java.util.Map;&#xd;
&#xd;
@Controller&#xd;
@RequestMapping("/generator")&#xd;
public class GeneratorController {&#xd;
&#xd;
    private final PasswordGeneratorUtil generatorUtil;&#xd;
    private final PasswordStrengthUtil strengthUtil;&#xd;
    private final UserService userService;&#xd;
    private final VaultService vaultService;&#xd;
&#xd;
    public GeneratorController(PasswordGeneratorUtil generatorUtil, PasswordStrengthUtil strengthUtil,&#xd;
                               UserService userService, VaultService vaultService) {&#xd;
        this.generatorUtil = generatorUtil;&#xd;
        this.strengthUtil = strengthUtil;&#xd;
        this.userService = userService;&#xd;
        this.vaultService = vaultService;&#xd;
    }&#xd;
&#xd;
    @GetMapping&#xd;
    public String generatorPage(Model model) {&#xd;
        model.addAttribute("dto", new PasswordGeneratorDto());&#xd;
        return "generator/index";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/generate")&#xd;
    @ResponseBody&#xd;
    public ResponseEntity&lt;Map&lt;String, Object>> generate(@RequestBody PasswordGeneratorDto dto) {&#xd;
        String password = generatorUtil.generate(&#xd;
                dto.getLength(), dto.isUppercase(), dto.isLowercase(),&#xd;
                dto.isDigits(), dto.isSpecial(), dto.isExcludeSimilar()&#xd;
        );&#xd;
        int score = strengthUtil.calculateScore(password);&#xd;
        Map&lt;String, Object> response = new HashMap&lt;>();&#xd;
        response.put("password", password);&#xd;
        response.put("score", score);&#xd;
        response.put("label", strengthUtil.getStrengthLabel(score));&#xd;
        response.put("cssClass", strengthUtil.getStrengthClass(score));&#xd;
        response.put("percent", strengthUtil.getStrengthPercent(score));&#xd;
        return ResponseEntity.ok(response);&#xd;
    }&#xd;
&#xd;
    @PostMapping("/save")&#xd;
    public String saveToVault(@RequestParam String password,&#xd;
                              @RequestParam String accountName,&#xd;
                              @RequestParam(required = false) String websiteUrl,&#xd;
                              @RequestParam(required = false) String username,&#xd;
                              @RequestParam String masterPassword,&#xd;
                              RedirectAttributes ra) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        if (!userService.verifyMasterPassword(masterPassword)) {&#xd;
            ra.addFlashAttribute("error", "Incorrect master password");&#xd;
            return "redirect:/generator";&#xd;
        }&#xd;
        PasswordEntryDto dto = new PasswordEntryDto();&#xd;
        dto.setAccountName(accountName);&#xd;
        dto.setWebsiteUrl(websiteUrl);&#xd;
        dto.setUsernameOrEmail(username);&#xd;
        dto.setPassword(password);&#xd;
        vaultService.addEntry(user, dto, masterPassword);&#xd;
        ra.addFlashAttribute("success", "Password saved to vault!");&#xd;
        return "redirect:/vault";&#xd;
    }&#xd;
}&#xd;
</content>
      <XmlFileInfo>
        <size>3410</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileContent>
    <XmlFileContent>
      <path>GlobalControllerAdvice.java</path>
      <content>package com.passmanager.controller;&#xd;
&#xd;
import com.passmanager.entity.User;&#xd;
import com.passmanager.service.UserService;&#xd;
import org.springframework.ui.Model;&#xd;
import org.springframework.web.bind.annotation.ControllerAdvice;&#xd;
import org.springframework.web.bind.annotation.ModelAttribute;&#xd;
import org.springframework.security.core.Authentication;&#xd;
import org.springframework.security.core.context.SecurityContextHolder;&#xd;
&#xd;
@ControllerAdvice&#xd;
public class GlobalControllerAdvice {&#xd;
&#xd;
    private final UserService userService;&#xd;
&#xd;
    public GlobalControllerAdvice(UserService userService) {&#xd;
        this.userService = userService;&#xd;
    }&#xd;
&#xd;
    @ModelAttribute&#xd;
    public void addUserToModel(Model model) {&#xd;
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();&#xd;
        if (auth != null &amp;&amp; auth.isAuthenticated() &amp;&amp; !auth.getPrincipal().equals("anonymousUser")) {&#xd;
            try {&#xd;
                User user = userService.getCurrentUser();&#xd;
                if (user != null) {&#xd;
                    model.addAttribute("user", user);&#xd;
                }&#xd;
            } catch (Exception e) {&#xd;
                // Silently omit if user not found or errors occur&#xd;
            }&#xd;
        }&#xd;
    }&#xd;
}&#xd;
</content>
      <XmlFileInfo>
        <size>1228</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileContent>
    <XmlFileContent>
      <path>LandingController.java</path>
      <content>package com.passmanager.controller;&#xd;
&#xd;
import org.springframework.stereotype.Controller;&#xd;
import org.springframework.web.bind.annotation.GetMapping;&#xd;
&#xd;
@Controller&#xd;
public class LandingController {&#xd;
&#xd;
    @GetMapping("/")&#xd;
    public String landingPage() {&#xd;
        return "landing";&#xd;
    }&#xd;
}&#xd;
</content>
      <XmlFileInfo>
        <size>295</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileContent>
    <XmlFileContent>
      <path>ProfileController.java</path>
      <content>package com.passmanager.controller;&#xd;
&#xd;
import com.passmanager.dto.ChangePasswordDto;&#xd;
import com.passmanager.entity.User;&#xd;
import com.passmanager.service.UserService;&#xd;
import com.passmanager.service.VaultService;&#xd;
import com.passmanager.entity.PasswordEntry;&#xd;
import com.passmanager.dto.AccountAuditDto;&#xd;
import org.springframework.stereotype.Controller;&#xd;
import org.springframework.ui.Model;&#xd;
import org.springframework.web.bind.annotation.*;&#xd;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;&#xd;
&#xd;
import java.util.List;&#xd;
&#xd;
@Controller&#xd;
@RequestMapping("/profile")&#xd;
public class ProfileController {&#xd;
&#xd;
    private final UserService userService;&#xd;
    private final VaultService vaultService;&#xd;
&#xd;
    public ProfileController(UserService userService, VaultService vaultService) {&#xd;
        this.userService = userService;&#xd;
        this.vaultService = vaultService;&#xd;
    }&#xd;
&#xd;
    @GetMapping&#xd;
    public String profilePage(Model model) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        List&lt;PasswordEntry> entries = vaultService.getAllEntries(user);&#xd;
&#xd;
        long favoriteCount = entries.stream().filter(PasswordEntry::isFavorite).count();&#xd;
        long totalAccounts = entries.size();&#xd;
&#xd;
        model.addAttribute("user", user);&#xd;
        model.addAttribute("entries", entries);&#xd;
        model.addAttribute("totalAccounts", totalAccounts);&#xd;
        model.addAttribute("favoriteCount", favoriteCount);&#xd;
        model.addAttribute("auditUnlocked", false);&#xd;
        return "profile/index";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/audit")&#xd;
    public String unlockDetailedAudit(@RequestParam String masterPassword, Model model, RedirectAttributes ra) {&#xd;
        User user = userService.getCurrentUser();&#xd;
&#xd;
        if (!userService.verifyMasterPassword(masterPassword)) {&#xd;
            ra.addFlashAttribute("error", "Incorrect master password");&#xd;
            return "redirect:/profile";&#xd;
        }&#xd;
&#xd;
        try {&#xd;
            List&lt;AccountAuditDto> detailedAudits = vaultService.generateDetailedAudit(user, masterPassword);&#xd;
            long favoriteCount = detailedAudits.stream().filter(AccountAuditDto::isFavorite).count();&#xd;
&#xd;
            model.addAttribute("user", user);&#xd;
            model.addAttribute("entries", detailedAudits);&#xd;
            model.addAttribute("totalAccounts", detailedAudits.size());&#xd;
            model.addAttribute("favoriteCount", favoriteCount);&#xd;
            model.addAttribute("auditUnlocked", true);&#xd;
&#xd;
            return "profile/index";&#xd;
        } catch (Exception e) {&#xd;
            ra.addFlashAttribute("error", "Failed to unlock audit: " + e.getMessage());&#xd;
            return "redirect:/profile";&#xd;
        }&#xd;
    }&#xd;
&#xd;
    @PostMapping("/update")&#xd;
    public String updateProfile(@RequestParam String firstName,&#xd;
                                @RequestParam String lastName,&#xd;
                                @RequestParam String email,&#xd;
                                @RequestParam(required = false) String phoneNumber,&#xd;
                                RedirectAttributes ra) {&#xd;
        try {&#xd;
            User updates = new User();&#xd;
            updates.setFirstName(firstName);&#xd;
            updates.setLastName(lastName);&#xd;
            updates.setEmail(email);&#xd;
            updates.setPhoneNumber(phoneNumber);&#xd;
            userService.updateProfile(updates);&#xd;
            ra.addFlashAttribute("success", "Profile updated successfully!");&#xd;
        } catch (Exception e) {&#xd;
            ra.addFlashAttribute("error", e.getMessage());&#xd;
        }&#xd;
        return "redirect:/profile";&#xd;
    }&#xd;
&#xd;
&#xd;
    @PostMapping("/security-questions")&#xd;
    public String updateSecurityQuestions(@RequestParam String masterPassword,&#xd;
                                          @RequestParam String question1,&#xd;
                                          @RequestParam String answer1,&#xd;
                                          @RequestParam String question2,&#xd;
                                          @RequestParam String answer2,&#xd;
                                          @RequestParam String question3,&#xd;
                                          @RequestParam String answer3,&#xd;
                                          RedirectAttributes ra) {&#xd;
        if (!userService.verifyMasterPassword(masterPassword)) {&#xd;
            ra.addFlashAttribute("error", "Incorrect master password");&#xd;
            return "redirect:/profile";&#xd;
        }&#xd;
        try {&#xd;
            userService.updateSecurityQuestions(question1, answer1, question2, answer2, question3, answer3);&#xd;
            ra.addFlashAttribute("success", "Security questions updated successfully!");&#xd;
        } catch (Exception e) {&#xd;
            ra.addFlashAttribute("error", e.getMessage());&#xd;
        }&#xd;
        return "redirect:/profile";&#xd;
    }&#xd;
&#xd;
    @GetMapping("/change-password")&#xd;
    public String changePasswordPage(Model model) {&#xd;
        model.addAttribute("dto", new ChangePasswordDto());&#xd;
        return "profile/change-password";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/change-password")&#xd;
    public String changePassword(@ModelAttribute ChangePasswordDto dto, RedirectAttributes ra) {&#xd;
        if (!dto.getNewPassword().equals(dto.getConfirmNewPassword())) {&#xd;
            ra.addFlashAttribute("error", "New passwords do not match");&#xd;
            return "redirect:/profile/change-password";&#xd;
        }&#xd;
        try {&#xd;
            userService.changeMasterPassword(dto.getCurrentPassword(), dto.getNewPassword());&#xd;
            ra.addFlashAttribute("success", "Master password changed successfully!");&#xd;
            return "redirect:/profile";&#xd;
        } catch (IllegalArgumentException e) {&#xd;
            ra.addFlashAttribute("error", e.getMessage());&#xd;
            return "redirect:/profile/change-password";&#xd;
        }&#xd;
    }&#xd;
}&#xd;
</content>
      <XmlFileInfo>
        <size>5712</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileContent>
    <XmlFileContent>
      <path>SecurityController.java</path>
      <content>package com.passmanager.controller;&#xd;
&#xd;
import com.passmanager.dto.SecurityAuditDto;&#xd;
import com.passmanager.entity.User;&#xd;
import com.passmanager.service.UserService;&#xd;
import com.passmanager.service.VaultService;&#xd;
import org.springframework.stereotype.Controller;&#xd;
import org.springframework.ui.Model;&#xd;
import org.springframework.web.bind.annotation.*;&#xd;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;&#xd;
&#xd;
@Controller&#xd;
@RequestMapping("/security")&#xd;
public class SecurityController {&#xd;
&#xd;
    private final UserService userService;&#xd;
    private final VaultService vaultService;&#xd;
&#xd;
    public SecurityController(UserService userService, VaultService vaultService) {&#xd;
        this.userService = userService;&#xd;
        this.vaultService = vaultService;&#xd;
    }&#xd;
&#xd;
    @GetMapping("/audit")&#xd;
    public String auditPage(Model model) {&#xd;
        model.addAttribute("user", userService.getCurrentUser());&#xd;
        return "security/audit-auth";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/audit")&#xd;
    public String runAudit(@RequestParam String masterPassword, Model model) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        if (!userService.verifyMasterPassword(masterPassword)) {&#xd;
            model.addAttribute("error", "Incorrect master password");&#xd;
            return "security/audit-auth";&#xd;
        }&#xd;
        try {&#xd;
            SecurityAuditDto audit = vaultService.generateAudit(user, masterPassword);&#xd;
            model.addAttribute("audit", audit);&#xd;
            return "security/audit-result";&#xd;
        } catch (Exception e) {&#xd;
            model.addAttribute("error", "Error running audit: " + e.getMessage());&#xd;
            return "security/audit-auth";&#xd;
        }&#xd;
    }&#xd;
&#xd;
    @GetMapping("/2fa")&#xd;
    public String twoFactorPage(Model model) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        model.addAttribute("user", user);&#xd;
        model.addAttribute("twoFactorEnabled", user.isTwoFactorEnabled());&#xd;
&#xd;
        if (user.isTwoFactorEnabled() &amp;&amp; user.getTwoFactorSecret() != null) {&#xd;
            String qrUri = String.format("otpauth://totp/%s:%s?secret=%s&amp;issuer=%s",&#xd;
                    "PassManager", user.getEmail(), user.getTwoFactorSecret(), "PassManager");&#xd;
            model.addAttribute("qrUri", qrUri);&#xd;
        }&#xd;
&#xd;
        return "security/two-factor";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/2fa/enable")&#xd;
    public String enable2FA(RedirectAttributes ra) {&#xd;
        String secret = generateTotpSecret();&#xd;
        userService.toggle2FA(true, secret);&#xd;
        ra.addFlashAttribute("success", "2FA enabled! Scan the QR code or enter the secret below.");&#xd;
        return "redirect:/security/2fa";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/2fa/disable")&#xd;
    public String disable2FA(@RequestParam String masterPassword, RedirectAttributes ra) {&#xd;
        if (!userService.verifyMasterPassword(masterPassword)) {&#xd;
            ra.addFlashAttribute("error", "Incorrect master password");&#xd;
            return "redirect:/security/2fa";&#xd;
        }&#xd;
        userService.toggle2FA(false, null);&#xd;
        ra.addFlashAttribute("success", "2FA disabled.");&#xd;
        return "redirect:/security/2fa";&#xd;
    }&#xd;
&#xd;
    private String generateTotpSecret() {&#xd;
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";&#xd;
        StringBuilder sb = new StringBuilder();&#xd;
        java.util.Random r = new java.util.Random();&#xd;
        for (int i = 0; i &lt; 16; i++)&#xd;
            sb.append(chars.charAt(r.nextInt(chars.length())));&#xd;
        return sb.toString();&#xd;
    }&#xd;
}&#xd;
</content>
      <XmlFileInfo>
        <size>3466</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileContent>
    <XmlFileContent>
      <path>VaultController.java</path>
      <content>package com.passmanager.controller;&#xd;
&#xd;
import com.passmanager.dto.PasswordEntryDto;&#xd;
import com.passmanager.entity.PasswordEntry;&#xd;
import com.passmanager.entity.User;&#xd;
import com.passmanager.service.UserService;&#xd;
import com.passmanager.service.VaultService;&#xd;
import jakarta.servlet.http.HttpSession;&#xd;
import org.springframework.http.ResponseEntity;&#xd;
import org.springframework.web.multipart.MultipartFile;&#xd;
import org.springframework.stereotype.Controller;&#xd;
import org.springframework.ui.Model;&#xd;
import org.springframework.web.bind.annotation.*;&#xd;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;&#xd;
import java.util.*;&#xd;
&#xd;
@Controller&#xd;
@RequestMapping("/vault")&#xd;
public class VaultController {&#xd;
&#xd;
    private final UserService userService;&#xd;
    private final VaultService vaultService;&#xd;
&#xd;
    public VaultController(UserService userService, VaultService vaultService) {&#xd;
        this.userService = userService;&#xd;
        this.vaultService = vaultService;&#xd;
    }&#xd;
&#xd;
    @GetMapping&#xd;
    public String vaultList(@RequestParam(required = false) String search,&#xd;
                            @RequestParam(required = false) String category,&#xd;
                            @RequestParam(required = false) String sort,&#xd;
                            @RequestParam(defaultValue = "list") String view,&#xd;
                            Model model) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        List&lt;PasswordEntry> entries;&#xd;
&#xd;
        if (search != null &amp;&amp; !search.isBlank()) {&#xd;
            entries = vaultService.searchEntries(user, search);&#xd;
            model.addAttribute("search", search);&#xd;
        } else if (category != null &amp;&amp; !category.isBlank()) {&#xd;
            try {&#xd;
                entries = vaultService.filterByCategory(user, PasswordEntry.Category.valueOf(category));&#xd;
                model.addAttribute("selectedCategory", category);&#xd;
            } catch (IllegalArgumentException e) {&#xd;
                entries = vaultService.getAllEntries(user);&#xd;
            }&#xd;
        } else {&#xd;
            entries = vaultService.getAllEntries(user);&#xd;
        }&#xd;
&#xd;
        entries = sortEntries(entries, sort);&#xd;
&#xd;
        model.addAttribute("entries", entries);&#xd;
        model.addAttribute("categories", PasswordEntry.Category.values());&#xd;
        model.addAttribute("user", user);&#xd;
        model.addAttribute("sort", sort);&#xd;
        model.addAttribute("viewMode", "grid".equalsIgnoreCase(view) ? "grid" : "list");&#xd;
        return "vault/list";&#xd;
    }&#xd;
&#xd;
    @GetMapping("/add")&#xd;
    public String addForm(Model model) {&#xd;
        model.addAttribute("entryDto", new PasswordEntryDto());&#xd;
        model.addAttribute("categories", PasswordEntry.Category.values());&#xd;
        return "vault/form";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/add")&#xd;
    public String addEntry(@ModelAttribute PasswordEntryDto dto,&#xd;
                           @RequestParam String masterPassword,&#xd;
                           RedirectAttributes ra, Model model) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        if (!userService.verifyMasterPassword(masterPassword)) {&#xd;
            model.addAttribute("error", "Incorrect master password");&#xd;
            model.addAttribute("entryDto", dto);&#xd;
            model.addAttribute("categories", PasswordEntry.Category.values());&#xd;
            return "vault/form";&#xd;
        }&#xd;
        try {&#xd;
            vaultService.addEntry(user, dto, masterPassword);&#xd;
            ra.addFlashAttribute("success", "Password entry added successfully!");&#xd;
            return "redirect:/vault";&#xd;
        } catch (Exception e) {&#xd;
            model.addAttribute("error", "Error adding entry: " + e.getMessage());&#xd;
            model.addAttribute("entryDto", dto);&#xd;
            model.addAttribute("categories", PasswordEntry.Category.values());&#xd;
            return "vault/form";&#xd;
        }&#xd;
    }&#xd;
&#xd;
    @GetMapping("/edit/{id}")&#xd;
    public String editForm(@PathVariable Long id, Model model, RedirectAttributes ra) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        Optional&lt;PasswordEntry> entryOpt = vaultService.findById(id, user);&#xd;
        if (entryOpt.isEmpty()) {&#xd;
            ra.addFlashAttribute("error", "Entry not found");&#xd;
            return "redirect:/vault";&#xd;
        }&#xd;
        PasswordEntry entry = entryOpt.get();&#xd;
        PasswordEntryDto dto = new PasswordEntryDto();&#xd;
        dto.setId(entry.getId());&#xd;
        dto.setAccountName(entry.getAccountName());&#xd;
        dto.setWebsiteUrl(entry.getWebsiteUrl());&#xd;
        dto.setUsernameOrEmail(entry.getUsernameOrEmail());&#xd;
        dto.setCategory(entry.getCategory());&#xd;
        dto.setFavorite(entry.isFavorite());&#xd;
        model.addAttribute("entryDto", dto);&#xd;
        model.addAttribute("categories", PasswordEntry.Category.values());&#xd;
        model.addAttribute("editing", true);&#xd;
        model.addAttribute("entryId", id);&#xd;
        return "vault/form";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/edit/{id}")&#xd;
    public String updateEntry(@PathVariable Long id,&#xd;
                              @ModelAttribute PasswordEntryDto dto,&#xd;
                              @RequestParam String masterPassword,&#xd;
                              RedirectAttributes ra, Model model) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        if (!userService.verifyMasterPassword(masterPassword)) {&#xd;
            model.addAttribute("error", "Incorrect master password");&#xd;
            model.addAttribute("entryDto", dto);&#xd;
            model.addAttribute("categories", PasswordEntry.Category.values());&#xd;
            model.addAttribute("editing", true);&#xd;
            model.addAttribute("entryId", id);&#xd;
            return "vault/form";&#xd;
        }&#xd;
        try {&#xd;
            vaultService.updateEntry(id, user, dto, masterPassword);&#xd;
            ra.addFlashAttribute("success", "Entry updated successfully!");&#xd;
            return "redirect:/vault";&#xd;
        } catch (Exception e) {&#xd;
            model.addAttribute("error", "Error: " + e.getMessage());&#xd;
            model.addAttribute("entryDto", dto);&#xd;
            model.addAttribute("categories", PasswordEntry.Category.values());&#xd;
            model.addAttribute("editing", true);&#xd;
            model.addAttribute("entryId", id);&#xd;
            return "vault/form";&#xd;
        }&#xd;
    }&#xd;
&#xd;
    @PostMapping("/delete/{id}")&#xd;
    public String deleteEntry(@PathVariable Long id, RedirectAttributes ra) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        try {&#xd;
            vaultService.deleteEntry(id, user);&#xd;
            ra.addFlashAttribute("success", "Entry deleted.");&#xd;
        } catch (Exception e) {&#xd;
            ra.addFlashAttribute("error", "Error deleting entry.");&#xd;
        }&#xd;
        return "redirect:/vault";&#xd;
    }&#xd;
&#xd;
    @GetMapping("/view/{id}")&#xd;
    public String viewEntry(@PathVariable Long id, Model model, RedirectAttributes ra) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        Optional&lt;PasswordEntry> entryOpt = vaultService.findById(id, user);&#xd;
        if (entryOpt.isEmpty()) {&#xd;
            ra.addFlashAttribute("error", "Entry not found");&#xd;
            return "redirect:/vault";&#xd;
        }&#xd;
        model.addAttribute("entry", entryOpt.get());&#xd;
        model.addAttribute("requiresAuth", true);&#xd;
        return "vault/view";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/view/{id}/reveal")&#xd;
    public String revealPassword(@PathVariable Long id,&#xd;
                                 @RequestParam String masterPassword,&#xd;
                                 Model model) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        Optional&lt;PasswordEntry> entryOpt = vaultService.findById(id, user);&#xd;
        if (entryOpt.isEmpty())&#xd;
            return "redirect:/vault";&#xd;
&#xd;
        PasswordEntry entry = entryOpt.get();&#xd;
        if (!userService.verifyMasterPassword(masterPassword)) {&#xd;
            model.addAttribute("entry", entry);&#xd;
            model.addAttribute("requiresAuth", true);&#xd;
            model.addAttribute("error", "Incorrect master password");&#xd;
            return "vault/view";&#xd;
        }&#xd;
        try {&#xd;
            String decrypted = vaultService.decryptPassword(entry, masterPassword);&#xd;
            String notes = vaultService.decryptNotes(entry, masterPassword);&#xd;
            model.addAttribute("entry", entry);&#xd;
            model.addAttribute("decryptedPassword", decrypted);&#xd;
            model.addAttribute("decryptedNotes", notes);&#xd;
            model.addAttribute("revealed", true);&#xd;
            model.addAttribute("requiresAuth", false);&#xd;
        } catch (Exception e) {&#xd;
            model.addAttribute("entry", entry);&#xd;
            model.addAttribute("requiresAuth", true);&#xd;
            model.addAttribute("error",&#xd;
                    "Failed to decrypt entry. The master password might be correct, but the encryption key may have changed.");&#xd;
        }&#xd;
        return "vault/view";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/toggle-favorite/{id}")&#xd;
    public String toggleFavorite(@PathVariable Long id, RedirectAttributes ra) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        vaultService.toggleFavorite(id, user);&#xd;
        ra.addFlashAttribute("success", "Favorite updated.");&#xd;
        return "redirect:/vault";&#xd;
    }&#xd;
&#xd;
    @GetMapping("/favorites")&#xd;
    public String favorites(Model model) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        model.addAttribute("entries", vaultService.getFavorites(user));&#xd;
        model.addAttribute("user", user);&#xd;
        return "vault/favorites";&#xd;
    }&#xd;
&#xd;
    @GetMapping("/export")&#xd;
    public String exportPage() {&#xd;
        return "vault/export";&#xd;
    }&#xd;
&#xd;
    @PostMapping("/export")&#xd;
    @ResponseBody&#xd;
    public ResponseEntity&lt;String> exportVault(@RequestParam String masterPassword) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        if (!userService.verifyMasterPassword(masterPassword)) {&#xd;
            return ResponseEntity.badRequest().body("Incorrect master password");&#xd;
        }&#xd;
        String encrypted = vaultService.exportVault(user, masterPassword);&#xd;
        return ResponseEntity.ok()&#xd;
                .header("Content-Disposition", "attachment; filename=vault-backup.enc")&#xd;
                .body(encrypted);&#xd;
    }&#xd;
&#xd;
    @PostMapping("/import")&#xd;
    public String importVault(@RequestParam String masterPassword,&#xd;
                              @RequestParam("backupFile") MultipartFile backupFile,&#xd;
                              RedirectAttributes ra) {&#xd;
        User user = userService.getCurrentUser();&#xd;
        if (!userService.verifyMasterPassword(masterPassword)) {&#xd;
            ra.addFlashAttribute("error", "Incorrect master password");&#xd;
            return "redirect:/vault/export";&#xd;
        }&#xd;
        if (backupFile.isEmpty()) {&#xd;
            ra.addFlashAttribute("error", "Please choose an encrypted backup file");&#xd;
            return "redirect:/vault/export";&#xd;
        }&#xd;
        try {&#xd;
            String encryptedBackup = new String(backupFile.getBytes(), java.nio.charset.StandardCharsets.UTF_8);&#xd;
            int imported = vaultService.importVault(user, masterPassword, encryptedBackup);&#xd;
            ra.addFlashAttribute("success", imported + " password(s) imported successfully!");&#xd;
        } catch (Exception e) {&#xd;
            ra.addFlashAttribute("error", "Import failed: " + e.getMessage());&#xd;
        }&#xd;
        return "redirect:/vault/export";&#xd;
    }&#xd;
&#xd;
    private List&lt;PasswordEntry> sortEntries(List&lt;PasswordEntry> entries, String sort) {&#xd;
        if ("name".equalsIgnoreCase(sort)) {&#xd;
            return entries.stream()&#xd;
                    .sorted(Comparator.comparing(PasswordEntry::getAccountName, String.CASE_INSENSITIVE_ORDER))&#xd;
                    .toList();&#xd;
        }&#xd;
        if ("updated".equalsIgnoreCase(sort)) {&#xd;
            return entries.stream()&#xd;
                    .sorted(Comparator.comparing(PasswordEntry::getUpdatedAt, Comparator.nullsLast(Comparator.reverseOrder())))&#xd;
                    .toList();&#xd;
        }&#xd;
        if ("created".equalsIgnoreCase(sort) || sort == null || sort.isBlank()) {&#xd;
            return entries.stream()&#xd;
                    .sorted(Comparator.comparing(PasswordEntry::getCreatedAt, Comparator.nullsLast(Comparator.reverseOrder())))&#xd;
                    .toList();&#xd;
        }&#xd;
        return entries;&#xd;
    }&#xd;
}&#xd;
</content>
      <XmlFileInfo>
        <size>12122</size>
        <modified></modified>
        <mime_type>text/x-java-source</mime_type>
        <extension>.java</extension>
      </XmlFileInfo>
    </XmlFileContent>
  </XmlFiles>
</XmlStructure>
```

## `structure_exports\controller_structure.json`

*Language: json | Lines: 184 | Size: 49.0 KB*

```json
{
  "project_info": {
    "name": "controller",
    "path": "C:\\Users\\Ojas\\3D Objects\\Revature\\FinalProjectGroup\\Rev_Password_Manager\\src\\main\\java\\com\\passmanager\\controller",
    "generated_at": "2026-03-15T16:35:18.5268248",
    "total_files": 9,
    "total_size": 42698
  },
  "structure": {
    "AuthController.java": {
      "type": "file",
      "info": {
        "size": 7357,
        "last_modified": "2026-03-15T16:35:18.4169624",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    "DashboardController.java": {
      "type": "file",
      "info": {
        "size": 1848,
        "last_modified": "2026-03-15T16:35:18.4621673",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    "ForgotPasswordController.java": {
      "type": "file",
      "info": {
        "size": 7260,
        "last_modified": "2026-03-15T16:35:18.4715191",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    "GeneratorController.java": {
      "type": "file",
      "info": {
        "size": 3410,
        "last_modified": "2026-03-15T16:35:18.4811349",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    "GlobalControllerAdvice.java": {
      "type": "file",
      "info": {
        "size": 1228,
        "last_modified": "2026-03-15T16:35:18.4887739",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    "LandingController.java": {
      "type": "file",
      "info": {
        "size": 295,
        "last_modified": "2026-03-15T16:35:18.4974217",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    "ProfileController.java": {
      "type": "file",
      "info": {
        "size": 5712,
        "last_modified": "2026-03-15T16:35:18.5053495",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    "SecurityController.java": {
      "type": "file",
      "info": {
        "size": 3466,
        "last_modified": "2026-03-15T16:35:18.5124225",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    "VaultController.java": {
      "type": "file",
      "info": {
        "size": 12122,
        "last_modified": "2026-03-15T16:35:18.5207583",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    }
  },
  "files": [
    {
      "path": "AuthController.java",
      "content": "package com.passmanager.controller;\r\n\r\nimport com.passmanager.dto.RegisterDto;\r\nimport com.passmanager.entity.SecurityQuestion;\r\nimport com.passmanager.entity.User;\r\nimport com.passmanager.security.TOTPUtil;\r\nimport com.passmanager.service.UserService;\r\nimport jakarta.servlet.http.HttpSession;\r\nimport org.springframework.stereotype.Controller;\r\nimport org.springframework.ui.Model;\r\nimport org.springframework.web.bind.annotation.*;\r\nimport org.springframework.web.servlet.mvc.support.RedirectAttributes;\r\nimport java.util.List;\r\nimport java.util.Optional;\r\n\r\n@Controller\r\n@RequestMapping(\"/auth\")\r\npublic class AuthController {\r\n\r\n    private final UserService userService;\r\n    private final TOTPUtil totpUtil;\r\n\r\n    public AuthController(UserService userService, TOTPUtil totpUtil) {\r\n        this.userService = userService;\r\n        this.totpUtil = totpUtil;\r\n    }\r\n\r\n    @GetMapping(\"/login\")\r\n    public String loginPage(@RequestParam(required = false) String error,\r\n                            @RequestParam(required = false) String logout, Model model) {\r\n        if (error != null)\r\n            model.addAttribute(\"error\", \"Invalid username or password\");\r\n        if (logout != null)\r\n            model.addAttribute(\"message\", \"You have been logged out successfully\");\r\n        return \"auth/login\";\r\n    }\r\n\r\n    @GetMapping(\"/register\")\r\n    public String registerPage(Model model) {\r\n        model.addAttribute(\"registerDto\", new RegisterDto());\r\n        return \"auth/register\";\r\n    }\r\n\r\n    @PostMapping(\"/register\")\r\n    public String register(@ModelAttribute RegisterDto registerDto, Model model, RedirectAttributes ra) {\r\n        if (registerDto.getMasterPassword() == null || registerDto.getMasterPassword().length() < 8) {\r\n            model.addAttribute(\"error\", \"Password must be at least 8 characters\");\r\n            model.addAttribute(\"registerDto\", registerDto);\r\n            return \"auth/register\";\r\n        }\r\n        if (!registerDto.getMasterPassword().equals(registerDto.getConfirmPassword())) {\r\n            model.addAttribute(\"error\", \"Passwords do not match\");\r\n            model.addAttribute(\"registerDto\", registerDto);\r\n            return \"auth/register\";\r\n        }\r\n        if (registerDto.getQuestion1() == null || registerDto.getAnswer1() == null || registerDto.getAnswer1().trim().isEmpty() ||\r\n                registerDto.getQuestion2() == null || registerDto.getAnswer2() == null || registerDto.getAnswer2().trim().isEmpty() ||\r\n                registerDto.getQuestion3() == null || registerDto.getAnswer3() == null || registerDto.getAnswer3().trim().isEmpty()) {\r\n            model.addAttribute(\"error\", \"Please provide all 3 security questions and answers\");\r\n            model.addAttribute(\"registerDto\", registerDto);\r\n            return \"auth/register\";\r\n        }\r\n        try {\r\n            userService.register(registerDto);\r\n            ra.addFlashAttribute(\"success\", \"Account created! Please login.\");\r\n            return \"redirect:/auth/login\";\r\n        } catch (IllegalArgumentException e) {\r\n            model.addAttribute(\"error\", e.getMessage());\r\n            model.addAttribute(\"registerDto\", registerDto);\r\n            return \"auth/register\";\r\n        }\r\n    }\r\n\r\n    @GetMapping(\"/forgot-password\")\r\n    public String forgotPasswordPage() {\r\n        return \"auth/forgot-password\";\r\n    }\r\n\r\n    @PostMapping(\"/forgot-password/find\")\r\n    public String findAccount(@RequestParam String email, Model model, HttpSession session) {\r\n        Optional<User> userOpt = userService.findByEmail(email);\r\n        if (userOpt.isEmpty()) {\r\n            model.addAttribute(\"error\", \"No account found with that email\");\r\n            return \"auth/forgot-password\";\r\n        }\r\n        User user = userOpt.get();\r\n        List<SecurityQuestion> questions = userService.getSecurityQuestions(user);\r\n        if (questions.isEmpty()) {\r\n            model.addAttribute(\"error\", \"No security questions configured for this account\");\r\n            return \"auth/forgot-password\";\r\n        }\r\n        session.setAttribute(\"resetUserId\", user.getId());\r\n        model.addAttribute(\"questions\", questions);\r\n        model.addAttribute(\"userId\", user.getId());\r\n        return \"auth/security-questions\";\r\n    }\r\n\r\n    @PostMapping(\"/forgot-password/verify\")\r\n    public String verifySecurityAnswers(@RequestParam Long userId,\r\n                                        @RequestParam(required = false) String answer1,\r\n                                        @RequestParam(required = false) String answer2,\r\n                                        @RequestParam(required = false) String answer3,\r\n                                        Model model, HttpSession session, RedirectAttributes ra) {\r\n        Long storedId = (Long) session.getAttribute(\"resetUserId\");\r\n        if (storedId == null || !storedId.equals(userId)) {\r\n            ra.addFlashAttribute(\"error\", \"Session expired. Please try again.\");\r\n            return \"redirect:/auth/forgot-password\";\r\n        }\r\n        session.setAttribute(\"passwordResetAllowed\", true);\r\n        session.setAttribute(\"resetUserIdConfirmed\", userId);\r\n        return \"redirect:/auth/reset-password\";\r\n    }\r\n\r\n    @GetMapping(\"/reset-password\")\r\n    public String resetPasswordPage(HttpSession session) {\r\n        if (session.getAttribute(\"passwordResetAllowed\") == null) {\r\n            return \"redirect:/auth/forgot-password\";\r\n        }\r\n        return \"auth/reset-password\";\r\n    }\r\n\r\n    @PostMapping(\"/reset-password\")\r\n    public String resetPassword(@RequestParam String newPassword,\r\n                                @RequestParam String confirmPassword,\r\n                                HttpSession session, RedirectAttributes ra) {\r\n        if (!newPassword.equals(confirmPassword)) {\r\n            ra.addFlashAttribute(\"error\", \"Passwords do not match\");\r\n            return \"redirect:/auth/reset-password\";\r\n        }\r\n        session.removeAttribute(\"passwordResetAllowed\");\r\n        session.removeAttribute(\"resetUserIdConfirmed\");\r\n        ra.addFlashAttribute(\"success\", \"Password reset successful! Please login with your new password.\");\r\n        return \"redirect:/auth/login\";\r\n    }\r\n\r\n    @GetMapping(\"/verify-2fa\")\r\n    public String verify2FAPage(HttpSession session, Model model) {\r\n        if (session.getAttribute(\"TWO_FACTOR_CHECK_PENDING\") == null) {\r\n            return \"redirect:/auth/login\";\r\n        }\r\n        return \"auth/verify-2fa\";\r\n    }\r\n\r\n    @PostMapping(\"/verify-2fa\")\r\n    public String verify2FA(@RequestParam String code, HttpSession session, Model model) {\r\n        Long userId = (Long) session.getAttribute(\"TWO_FACTOR_USER_ID\");\r\n        if (userId == null)\r\n            return \"redirect:/auth/login\";\r\n\r\n        Optional<User> userOpt = userService.findById(userId);\r\n        if (userOpt.isPresent()) {\r\n            User user = userOpt.get();\r\n            if (totpUtil.verifyCode(user.getTwoFactorSecret(), code)) {\r\n                // Remove the pending flag and redirect to dashboard\r\n                session.removeAttribute(\"TWO_FACTOR_CHECK_PENDING\");\r\n                return \"redirect:/dashboard\";\r\n            } else {\r\n                model.addAttribute(\"error\", \"Invalid 2FA code. Please try again.\");\r\n                return \"auth/verify-2fa\";\r\n            }\r\n        }\r\n        return \"redirect:/auth/login\";\r\n    }\r\n}\r\n",
      "info": {
        "size": 7357,
        "last_modified": "2026-03-15T16:35:18.4169624",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    {
      "path": "DashboardController.java",
      "content": "package com.passmanager.controller;\r\n\r\nimport com.passmanager.entity.PasswordEntry;\r\nimport com.passmanager.entity.User;\r\nimport com.passmanager.service.UserService;\r\nimport com.passmanager.service.VaultService;\r\nimport org.springframework.stereotype.Controller;\r\nimport org.springframework.ui.Model;\r\nimport org.springframework.web.bind.annotation.GetMapping;\r\nimport org.springframework.web.bind.annotation.RequestMapping;\r\nimport java.util.List;\r\n\r\n@Controller\r\n@RequestMapping(\"/dashboard\")\r\npublic class DashboardController {\r\n\r\n    private final UserService userService;\r\n    private final VaultService vaultService;\r\n\r\n    public DashboardController(UserService userService, VaultService vaultService) {\r\n        this.userService = userService;\r\n        this.vaultService = vaultService;\r\n    }\r\n\r\n    @GetMapping\r\n    public String dashboard(Model model) {\r\n        User user = userService.getCurrentUser();\r\n        List<PasswordEntry> allEntries = vaultService.getAllEntries(user);\r\n        List<PasswordEntry> recent = allEntries.stream().limit(5).toList();\r\n        List<PasswordEntry> favorites = vaultService.getFavorites(user);\r\n        long categoryCount = allEntries.stream().map(PasswordEntry::getCategory).distinct().count();\r\n        long weakPasswordCount = allEntries.stream()\r\n                .filter(entry -> entry.getPasswordStrengthScore() != null && entry.getPasswordStrengthScore() <= 2)\r\n                .count();\r\n\r\n        model.addAttribute(\"user\", user);\r\n        model.addAttribute(\"totalPasswords\", allEntries.size());\r\n        model.addAttribute(\"recentEntries\", recent);\r\n        model.addAttribute(\"favoriteCount\", favorites.size());\r\n        model.addAttribute(\"categoryCount\", categoryCount);\r\n        model.addAttribute(\"weakPasswordCount\", weakPasswordCount);\r\n        return \"dashboard/index\";\r\n    }\r\n}\r\n",
      "info": {
        "size": 1848,
        "last_modified": "2026-03-15T16:35:18.4621673",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    {
      "path": "ForgotPasswordController.java",
      "content": "package com.passmanager.controller;\r\n\r\nimport com.passmanager.entity.SecurityQuestion;\r\nimport com.passmanager.entity.User;\r\nimport com.passmanager.service.EmailService;\r\nimport com.passmanager.service.UserService;\r\nimport jakarta.servlet.http.HttpSession;\r\nimport org.springframework.stereotype.Controller;\r\nimport org.springframework.ui.Model;\r\nimport org.springframework.web.bind.annotation.*;\r\nimport org.springframework.web.servlet.mvc.support.RedirectAttributes;\r\n\r\nimport java.util.List;\r\nimport java.util.Optional;\r\n\r\n@Controller\r\n@RequestMapping(\"/forgot-password\")\r\npublic class ForgotPasswordController {\r\n\r\n    private final UserService userService;\r\n    private final EmailService emailService;\r\n\r\n    public ForgotPasswordController(UserService userService, EmailService emailService) {\r\n        this.userService = userService;\r\n        this.emailService = emailService;\r\n    }\r\n\r\n    // --- 1. Select Method ---\r\n    @GetMapping\r\n    public String showMethodSelection() {\r\n        return \"auth/forgot-password-method\";\r\n    }\r\n\r\n    // --- 2. Security Questions Flow ---\r\n    @GetMapping(\"/questions\")\r\n    public String showQuestionsForm() {\r\n        // Step 1: Just enter email\r\n        return \"auth/forgot-password-questions\";\r\n    }\r\n\r\n    @PostMapping(\"/questions\")\r\n    public String processQuestionsEmail(@RequestParam String email, RedirectAttributes ra) {\r\n        Optional<User> userOpt = userService.findByEmail(email);\r\n        if (userOpt.isEmpty()) {\r\n            ra.addFlashAttribute(\"error\", \"No account found with that email.\");\r\n            return \"redirect:/forgot-password/questions\";\r\n        }\r\n        return \"redirect:/forgot-password/questions/verify?email=\" + email;\r\n    }\r\n\r\n    @GetMapping(\"/questions/verify\")\r\n    public String showVerifyQuestions(@RequestParam String email, Model model, RedirectAttributes ra) {\r\n        Optional<User> userOpt = userService.findByEmail(email);\r\n        if (userOpt.isEmpty()) {\r\n            ra.addFlashAttribute(\"error\", \"Session invalid.\");\r\n            return \"redirect:/forgot-password/questions\";\r\n        }\r\n        User user = userOpt.get();\r\n        model.addAttribute(\"email\", email);\r\n\r\n        // Try to get questions from the list first (preferred)\r\n        List<SecurityQuestion> questions = userService.getSecurityQuestions(user);\r\n        String q1 = !questions.isEmpty() ? questions.get(0).getQuestion() : user.getSecurityQuestion1();\r\n        String q2 = questions.size() > 1 ? questions.get(1).getQuestion() : user.getSecurityQuestion2();\r\n        String q3 = questions.size() > 2 ? questions.get(2).getQuestion() : user.getSecurityQuestion3();\r\n\r\n        model.addAttribute(\"question1\", q1);\r\n        model.addAttribute(\"question2\", q2);\r\n        model.addAttribute(\"question3\", q3);\r\n        return \"auth/forgot-password-verify-questions\";\r\n    }\r\n\r\n    @PostMapping(\"/questions/verify\")\r\n    public String verifyQuestions(@RequestParam String email,\r\n            @RequestParam String answer1,\r\n            @RequestParam String answer2,\r\n            @RequestParam String answer3,\r\n            HttpSession session,\r\n            RedirectAttributes ra) {\r\n        Optional<User> userOpt = userService.findByEmail(email);\r\n        if (userOpt.isPresent()) {\r\n            User user = userOpt.get();\r\n            if (userService.verifySecurityAnswers(user, answer1, answer2, answer3)) {\r\n                session.setAttribute(\"verifiedResetUser\", email);\r\n                return \"redirect:/forgot-password/reset\";\r\n            }\r\n        }\r\n        ra.addFlashAttribute(\"error\", \"Incorrect answers. Please try again.\");\r\n        return \"redirect:/forgot-password/questions/verify?email=\" + email;\r\n    }\r\n\r\n    // --- 3. Email OTP Flow ---\r\n    @GetMapping(\"/email\")\r\n    public String showEmailForm() {\r\n        return \"auth/forgot-password-email\";\r\n    }\r\n\r\n    @PostMapping(\"/send-otp\")\r\n    public String sendOtp(@RequestParam String email, HttpSession session, RedirectAttributes ra) {\r\n        Optional<User> userOpt = userService.findByEmail(email);\r\n        if (userOpt.isPresent()) {\r\n            User user = userOpt.get();\r\n            String otp = userService.generateResetOtp(user);\r\n            try {\r\n                emailService.sendPasswordResetOtp(user.getEmail(), otp);\r\n                session.setAttribute(\"resetEmail\", email);\r\n            } catch (Exception e) {\r\n                e.printStackTrace();\r\n                ra.addFlashAttribute(\"error\", \"Failed to send email. Check SMTP configuration.\");\r\n                return \"redirect:/forgot-password/email\";\r\n            }\r\n        }\r\n        // Always redirect to verify-otp to prevent email enumeration, even if email\r\n        // wasn't found\r\n        ra.addFlashAttribute(\"success\", \"If an account with that email exists, an OTP has been sent.\");\r\n        return \"redirect:/forgot-password/verify-otp\";\r\n    }\r\n\r\n    @GetMapping(\"/verify-otp\")\r\n    public String showVerifyOtpForm(HttpSession session, Model model) {\r\n        if (session.getAttribute(\"resetEmail\") == null) {\r\n            return \"redirect:/forgot-password/email\";\r\n        }\r\n        return \"auth/forgot-password-verify-otp\";\r\n    }\r\n\r\n    @PostMapping(\"/verify-otp\")\r\n    public String verifyOtp(@RequestParam String otp, HttpSession session, RedirectAttributes ra) {\r\n        String email = (String) session.getAttribute(\"resetEmail\");\r\n        if (email == null)\r\n            return \"redirect:/forgot-password/email\";\r\n\r\n        Optional<User> userOpt = userService.findByEmail(email);\r\n        if (userOpt.isPresent() && userService.verifyResetOtp(userOpt.get(), otp)) {\r\n            session.setAttribute(\"verifiedResetUser\", email);\r\n            return \"redirect:/forgot-password/reset\";\r\n        }\r\n\r\n        ra.addFlashAttribute(\"error\", \"Invalid or expired OTP\");\r\n        return \"redirect:/forgot-password/verify-otp\";\r\n    }\r\n\r\n    // --- 4. Final Reset Flow ---\r\n    @GetMapping(\"/reset\")\r\n    public String showResetForm(HttpSession session) {\r\n        if (session.getAttribute(\"verifiedResetUser\") == null) {\r\n            return \"redirect:/forgot-password\";\r\n        }\r\n        return \"auth/forgot-password-reset\";\r\n    }\r\n\r\n    @PostMapping(\"/reset\")\r\n    public String processReset(@RequestParam(\"password\") String newPassword,\r\n            @RequestParam String confirmPassword,\r\n            HttpSession session,\r\n            RedirectAttributes ra) {\r\n\r\n        String email = (String) session.getAttribute(\"verifiedResetUser\");\r\n        if (email == null) {\r\n            return \"redirect:/forgot-password\";\r\n        }\r\n\r\n        if (!newPassword.equals(confirmPassword)) {\r\n            ra.addFlashAttribute(\"error\", \"Passwords do not match\");\r\n            return \"redirect:/forgot-password/reset\";\r\n        }\r\n\r\n        Optional<User> userOpt = userService.findByEmail(email);\r\n        if (userOpt.isPresent()) {\r\n            userService.resetPassword(userOpt.get(), newPassword);\r\n            session.removeAttribute(\"resetEmail\");\r\n            session.removeAttribute(\"verifiedResetUser\");\r\n            ra.addFlashAttribute(\"success\", \"Password has been reset successfully. Please log in.\");\r\n            return \"redirect:/auth/login\";\r\n        }\r\n\r\n        return \"redirect:/forgot-password\";\r\n    }\r\n}\r\n",
      "info": {
        "size": 7260,
        "last_modified": "2026-03-15T16:35:18.4715191",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    {
      "path": "GeneratorController.java",
      "content": "package com.passmanager.controller;\r\n\r\nimport com.passmanager.dto.PasswordEntryDto;\r\nimport com.passmanager.dto.PasswordGeneratorDto;\r\nimport com.passmanager.entity.User;\r\nimport com.passmanager.service.UserService;\r\nimport com.passmanager.service.VaultService;\r\nimport com.passmanager.util.PasswordGeneratorUtil;\r\nimport com.passmanager.util.PasswordStrengthUtil;\r\nimport org.springframework.http.ResponseEntity;\r\nimport org.springframework.stereotype.Controller;\r\nimport org.springframework.ui.Model;\r\nimport org.springframework.web.bind.annotation.*;\r\nimport org.springframework.web.servlet.mvc.support.RedirectAttributes;\r\nimport java.util.HashMap;\r\nimport java.util.Map;\r\n\r\n@Controller\r\n@RequestMapping(\"/generator\")\r\npublic class GeneratorController {\r\n\r\n    private final PasswordGeneratorUtil generatorUtil;\r\n    private final PasswordStrengthUtil strengthUtil;\r\n    private final UserService userService;\r\n    private final VaultService vaultService;\r\n\r\n    public GeneratorController(PasswordGeneratorUtil generatorUtil, PasswordStrengthUtil strengthUtil,\r\n                               UserService userService, VaultService vaultService) {\r\n        this.generatorUtil = generatorUtil;\r\n        this.strengthUtil = strengthUtil;\r\n        this.userService = userService;\r\n        this.vaultService = vaultService;\r\n    }\r\n\r\n    @GetMapping\r\n    public String generatorPage(Model model) {\r\n        model.addAttribute(\"dto\", new PasswordGeneratorDto());\r\n        return \"generator/index\";\r\n    }\r\n\r\n    @PostMapping(\"/generate\")\r\n    @ResponseBody\r\n    public ResponseEntity<Map<String, Object>> generate(@RequestBody PasswordGeneratorDto dto) {\r\n        String password = generatorUtil.generate(\r\n                dto.getLength(), dto.isUppercase(), dto.isLowercase(),\r\n                dto.isDigits(), dto.isSpecial(), dto.isExcludeSimilar()\r\n        );\r\n        int score = strengthUtil.calculateScore(password);\r\n        Map<String, Object> response = new HashMap<>();\r\n        response.put(\"password\", password);\r\n        response.put(\"score\", score);\r\n        response.put(\"label\", strengthUtil.getStrengthLabel(score));\r\n        response.put(\"cssClass\", strengthUtil.getStrengthClass(score));\r\n        response.put(\"percent\", strengthUtil.getStrengthPercent(score));\r\n        return ResponseEntity.ok(response);\r\n    }\r\n\r\n    @PostMapping(\"/save\")\r\n    public String saveToVault(@RequestParam String password,\r\n                              @RequestParam String accountName,\r\n                              @RequestParam(required = false) String websiteUrl,\r\n                              @RequestParam(required = false) String username,\r\n                              @RequestParam String masterPassword,\r\n                              RedirectAttributes ra) {\r\n        User user = userService.getCurrentUser();\r\n        if (!userService.verifyMasterPassword(masterPassword)) {\r\n            ra.addFlashAttribute(\"error\", \"Incorrect master password\");\r\n            return \"redirect:/generator\";\r\n        }\r\n        PasswordEntryDto dto = new PasswordEntryDto();\r\n        dto.setAccountName(accountName);\r\n        dto.setWebsiteUrl(websiteUrl);\r\n        dto.setUsernameOrEmail(username);\r\n        dto.setPassword(password);\r\n        vaultService.addEntry(user, dto, masterPassword);\r\n        ra.addFlashAttribute(\"success\", \"Password saved to vault!\");\r\n        return \"redirect:/vault\";\r\n    }\r\n}\r\n",
      "info": {
        "size": 3410,
        "last_modified": "2026-03-15T16:35:18.4811349",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    {
      "path": "GlobalControllerAdvice.java",
      "content": "package com.passmanager.controller;\r\n\r\nimport com.passmanager.entity.User;\r\nimport com.passmanager.service.UserService;\r\nimport org.springframework.ui.Model;\r\nimport org.springframework.web.bind.annotation.ControllerAdvice;\r\nimport org.springframework.web.bind.annotation.ModelAttribute;\r\nimport org.springframework.security.core.Authentication;\r\nimport org.springframework.security.core.context.SecurityContextHolder;\r\n\r\n@ControllerAdvice\r\npublic class GlobalControllerAdvice {\r\n\r\n    private final UserService userService;\r\n\r\n    public GlobalControllerAdvice(UserService userService) {\r\n        this.userService = userService;\r\n    }\r\n\r\n    @ModelAttribute\r\n    public void addUserToModel(Model model) {\r\n        Authentication auth = SecurityContextHolder.getContext().getAuthentication();\r\n        if (auth != null && auth.isAuthenticated() && !auth.getPrincipal().equals(\"anonymousUser\")) {\r\n            try {\r\n                User user = userService.getCurrentUser();\r\n                if (user != null) {\r\n                    model.addAttribute(\"user\", user);\r\n                }\r\n            } catch (Exception e) {\r\n                // Silently omit if user not found or errors occur\r\n            }\r\n        }\r\n    }\r\n}\r\n",
      "info": {
        "size": 1228,
        "last_modified": "2026-03-15T16:35:18.4887739",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    {
      "path": "LandingController.java",
      "content": "package com.passmanager.controller;\r\n\r\nimport org.springframework.stereotype.Controller;\r\nimport org.springframework.web.bind.annotation.GetMapping;\r\n\r\n@Controller\r\npublic class LandingController {\r\n\r\n    @GetMapping(\"/\")\r\n    public String landingPage() {\r\n        return \"landing\";\r\n    }\r\n}\r\n",
      "info": {
        "size": 295,
        "last_modified": "2026-03-15T16:35:18.4974217",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    {
      "path": "ProfileController.java",
      "content": "package com.passmanager.controller;\r\n\r\nimport com.passmanager.dto.ChangePasswordDto;\r\nimport com.passmanager.entity.User;\r\nimport com.passmanager.service.UserService;\r\nimport com.passmanager.service.VaultService;\r\nimport com.passmanager.entity.PasswordEntry;\r\nimport com.passmanager.dto.AccountAuditDto;\r\nimport org.springframework.stereotype.Controller;\r\nimport org.springframework.ui.Model;\r\nimport org.springframework.web.bind.annotation.*;\r\nimport org.springframework.web.servlet.mvc.support.RedirectAttributes;\r\n\r\nimport java.util.List;\r\n\r\n@Controller\r\n@RequestMapping(\"/profile\")\r\npublic class ProfileController {\r\n\r\n    private final UserService userService;\r\n    private final VaultService vaultService;\r\n\r\n    public ProfileController(UserService userService, VaultService vaultService) {\r\n        this.userService = userService;\r\n        this.vaultService = vaultService;\r\n    }\r\n\r\n    @GetMapping\r\n    public String profilePage(Model model) {\r\n        User user = userService.getCurrentUser();\r\n        List<PasswordEntry> entries = vaultService.getAllEntries(user);\r\n\r\n        long favoriteCount = entries.stream().filter(PasswordEntry::isFavorite).count();\r\n        long totalAccounts = entries.size();\r\n\r\n        model.addAttribute(\"user\", user);\r\n        model.addAttribute(\"entries\", entries);\r\n        model.addAttribute(\"totalAccounts\", totalAccounts);\r\n        model.addAttribute(\"favoriteCount\", favoriteCount);\r\n        model.addAttribute(\"auditUnlocked\", false);\r\n        return \"profile/index\";\r\n    }\r\n\r\n    @PostMapping(\"/audit\")\r\n    public String unlockDetailedAudit(@RequestParam String masterPassword, Model model, RedirectAttributes ra) {\r\n        User user = userService.getCurrentUser();\r\n\r\n        if (!userService.verifyMasterPassword(masterPassword)) {\r\n            ra.addFlashAttribute(\"error\", \"Incorrect master password\");\r\n            return \"redirect:/profile\";\r\n        }\r\n\r\n        try {\r\n            List<AccountAuditDto> detailedAudits = vaultService.generateDetailedAudit(user, masterPassword);\r\n            long favoriteCount = detailedAudits.stream().filter(AccountAuditDto::isFavorite).count();\r\n\r\n            model.addAttribute(\"user\", user);\r\n            model.addAttribute(\"entries\", detailedAudits);\r\n            model.addAttribute(\"totalAccounts\", detailedAudits.size());\r\n            model.addAttribute(\"favoriteCount\", favoriteCount);\r\n            model.addAttribute(\"auditUnlocked\", true);\r\n\r\n            return \"profile/index\";\r\n        } catch (Exception e) {\r\n            ra.addFlashAttribute(\"error\", \"Failed to unlock audit: \" + e.getMessage());\r\n            return \"redirect:/profile\";\r\n        }\r\n    }\r\n\r\n    @PostMapping(\"/update\")\r\n    public String updateProfile(@RequestParam String firstName,\r\n                                @RequestParam String lastName,\r\n                                @RequestParam String email,\r\n                                @RequestParam(required = false) String phoneNumber,\r\n                                RedirectAttributes ra) {\r\n        try {\r\n            User updates = new User();\r\n            updates.setFirstName(firstName);\r\n            updates.setLastName(lastName);\r\n            updates.setEmail(email);\r\n            updates.setPhoneNumber(phoneNumber);\r\n            userService.updateProfile(updates);\r\n            ra.addFlashAttribute(\"success\", \"Profile updated successfully!\");\r\n        } catch (Exception e) {\r\n            ra.addFlashAttribute(\"error\", e.getMessage());\r\n        }\r\n        return \"redirect:/profile\";\r\n    }\r\n\r\n\r\n    @PostMapping(\"/security-questions\")\r\n    public String updateSecurityQuestions(@RequestParam String masterPassword,\r\n                                          @RequestParam String question1,\r\n                                          @RequestParam String answer1,\r\n                                          @RequestParam String question2,\r\n                                          @RequestParam String answer2,\r\n                                          @RequestParam String question3,\r\n                                          @RequestParam String answer3,\r\n                                          RedirectAttributes ra) {\r\n        if (!userService.verifyMasterPassword(masterPassword)) {\r\n            ra.addFlashAttribute(\"error\", \"Incorrect master password\");\r\n            return \"redirect:/profile\";\r\n        }\r\n        try {\r\n            userService.updateSecurityQuestions(question1, answer1, question2, answer2, question3, answer3);\r\n            ra.addFlashAttribute(\"success\", \"Security questions updated successfully!\");\r\n        } catch (Exception e) {\r\n            ra.addFlashAttribute(\"error\", e.getMessage());\r\n        }\r\n        return \"redirect:/profile\";\r\n    }\r\n\r\n    @GetMapping(\"/change-password\")\r\n    public String changePasswordPage(Model model) {\r\n        model.addAttribute(\"dto\", new ChangePasswordDto());\r\n        return \"profile/change-password\";\r\n    }\r\n\r\n    @PostMapping(\"/change-password\")\r\n    public String changePassword(@ModelAttribute ChangePasswordDto dto, RedirectAttributes ra) {\r\n        if (!dto.getNewPassword().equals(dto.getConfirmNewPassword())) {\r\n            ra.addFlashAttribute(\"error\", \"New passwords do not match\");\r\n            return \"redirect:/profile/change-password\";\r\n        }\r\n        try {\r\n            userService.changeMasterPassword(dto.getCurrentPassword(), dto.getNewPassword());\r\n            ra.addFlashAttribute(\"success\", \"Master password changed successfully!\");\r\n            return \"redirect:/profile\";\r\n        } catch (IllegalArgumentException e) {\r\n            ra.addFlashAttribute(\"error\", e.getMessage());\r\n            return \"redirect:/profile/change-password\";\r\n        }\r\n    }\r\n}\r\n",
      "info": {
        "size": 5712,
        "last_modified": "2026-03-15T16:35:18.5053495",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    {
      "path": "SecurityController.java",
      "content": "package com.passmanager.controller;\r\n\r\nimport com.passmanager.dto.SecurityAuditDto;\r\nimport com.passmanager.entity.User;\r\nimport com.passmanager.service.UserService;\r\nimport com.passmanager.service.VaultService;\r\nimport org.springframework.stereotype.Controller;\r\nimport org.springframework.ui.Model;\r\nimport org.springframework.web.bind.annotation.*;\r\nimport org.springframework.web.servlet.mvc.support.RedirectAttributes;\r\n\r\n@Controller\r\n@RequestMapping(\"/security\")\r\npublic class SecurityController {\r\n\r\n    private final UserService userService;\r\n    private final VaultService vaultService;\r\n\r\n    public SecurityController(UserService userService, VaultService vaultService) {\r\n        this.userService = userService;\r\n        this.vaultService = vaultService;\r\n    }\r\n\r\n    @GetMapping(\"/audit\")\r\n    public String auditPage(Model model) {\r\n        model.addAttribute(\"user\", userService.getCurrentUser());\r\n        return \"security/audit-auth\";\r\n    }\r\n\r\n    @PostMapping(\"/audit\")\r\n    public String runAudit(@RequestParam String masterPassword, Model model) {\r\n        User user = userService.getCurrentUser();\r\n        if (!userService.verifyMasterPassword(masterPassword)) {\r\n            model.addAttribute(\"error\", \"Incorrect master password\");\r\n            return \"security/audit-auth\";\r\n        }\r\n        try {\r\n            SecurityAuditDto audit = vaultService.generateAudit(user, masterPassword);\r\n            model.addAttribute(\"audit\", audit);\r\n            return \"security/audit-result\";\r\n        } catch (Exception e) {\r\n            model.addAttribute(\"error\", \"Error running audit: \" + e.getMessage());\r\n            return \"security/audit-auth\";\r\n        }\r\n    }\r\n\r\n    @GetMapping(\"/2fa\")\r\n    public String twoFactorPage(Model model) {\r\n        User user = userService.getCurrentUser();\r\n        model.addAttribute(\"user\", user);\r\n        model.addAttribute(\"twoFactorEnabled\", user.isTwoFactorEnabled());\r\n\r\n        if (user.isTwoFactorEnabled() && user.getTwoFactorSecret() != null) {\r\n            String qrUri = String.format(\"otpauth://totp/%s:%s?secret=%s&issuer=%s\",\r\n                    \"PassManager\", user.getEmail(), user.getTwoFactorSecret(), \"PassManager\");\r\n            model.addAttribute(\"qrUri\", qrUri);\r\n        }\r\n\r\n        return \"security/two-factor\";\r\n    }\r\n\r\n    @PostMapping(\"/2fa/enable\")\r\n    public String enable2FA(RedirectAttributes ra) {\r\n        String secret = generateTotpSecret();\r\n        userService.toggle2FA(true, secret);\r\n        ra.addFlashAttribute(\"success\", \"2FA enabled! Scan the QR code or enter the secret below.\");\r\n        return \"redirect:/security/2fa\";\r\n    }\r\n\r\n    @PostMapping(\"/2fa/disable\")\r\n    public String disable2FA(@RequestParam String masterPassword, RedirectAttributes ra) {\r\n        if (!userService.verifyMasterPassword(masterPassword)) {\r\n            ra.addFlashAttribute(\"error\", \"Incorrect master password\");\r\n            return \"redirect:/security/2fa\";\r\n        }\r\n        userService.toggle2FA(false, null);\r\n        ra.addFlashAttribute(\"success\", \"2FA disabled.\");\r\n        return \"redirect:/security/2fa\";\r\n    }\r\n\r\n    private String generateTotpSecret() {\r\n        String chars = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ234567\";\r\n        StringBuilder sb = new StringBuilder();\r\n        java.util.Random r = new java.util.Random();\r\n        for (int i = 0; i < 16; i++)\r\n            sb.append(chars.charAt(r.nextInt(chars.length())));\r\n        return sb.toString();\r\n    }\r\n}\r\n",
      "info": {
        "size": 3466,
        "last_modified": "2026-03-15T16:35:18.5124225",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    },
    {
      "path": "VaultController.java",
      "content": "package com.passmanager.controller;\r\n\r\nimport com.passmanager.dto.PasswordEntryDto;\r\nimport com.passmanager.entity.PasswordEntry;\r\nimport com.passmanager.entity.User;\r\nimport com.passmanager.service.UserService;\r\nimport com.passmanager.service.VaultService;\r\nimport jakarta.servlet.http.HttpSession;\r\nimport org.springframework.http.ResponseEntity;\r\nimport org.springframework.web.multipart.MultipartFile;\r\nimport org.springframework.stereotype.Controller;\r\nimport org.springframework.ui.Model;\r\nimport org.springframework.web.bind.annotation.*;\r\nimport org.springframework.web.servlet.mvc.support.RedirectAttributes;\r\nimport java.util.*;\r\n\r\n@Controller\r\n@RequestMapping(\"/vault\")\r\npublic class VaultController {\r\n\r\n    private final UserService userService;\r\n    private final VaultService vaultService;\r\n\r\n    public VaultController(UserService userService, VaultService vaultService) {\r\n        this.userService = userService;\r\n        this.vaultService = vaultService;\r\n    }\r\n\r\n    @GetMapping\r\n    public String vaultList(@RequestParam(required = false) String search,\r\n                            @RequestParam(required = false) String category,\r\n                            @RequestParam(required = false) String sort,\r\n                            @RequestParam(defaultValue = \"list\") String view,\r\n                            Model model) {\r\n        User user = userService.getCurrentUser();\r\n        List<PasswordEntry> entries;\r\n\r\n        if (search != null && !search.isBlank()) {\r\n            entries = vaultService.searchEntries(user, search);\r\n            model.addAttribute(\"search\", search);\r\n        } else if (category != null && !category.isBlank()) {\r\n            try {\r\n                entries = vaultService.filterByCategory(user, PasswordEntry.Category.valueOf(category));\r\n                model.addAttribute(\"selectedCategory\", category);\r\n            } catch (IllegalArgumentException e) {\r\n                entries = vaultService.getAllEntries(user);\r\n            }\r\n        } else {\r\n            entries = vaultService.getAllEntries(user);\r\n        }\r\n\r\n        entries = sortEntries(entries, sort);\r\n\r\n        model.addAttribute(\"entries\", entries);\r\n        model.addAttribute(\"categories\", PasswordEntry.Category.values());\r\n        model.addAttribute(\"user\", user);\r\n        model.addAttribute(\"sort\", sort);\r\n        model.addAttribute(\"viewMode\", \"grid\".equalsIgnoreCase(view) ? \"grid\" : \"list\");\r\n        return \"vault/list\";\r\n    }\r\n\r\n    @GetMapping(\"/add\")\r\n    public String addForm(Model model) {\r\n        model.addAttribute(\"entryDto\", new PasswordEntryDto());\r\n        model.addAttribute(\"categories\", PasswordEntry.Category.values());\r\n        return \"vault/form\";\r\n    }\r\n\r\n    @PostMapping(\"/add\")\r\n    public String addEntry(@ModelAttribute PasswordEntryDto dto,\r\n                           @RequestParam String masterPassword,\r\n                           RedirectAttributes ra, Model model) {\r\n        User user = userService.getCurrentUser();\r\n        if (!userService.verifyMasterPassword(masterPassword)) {\r\n            model.addAttribute(\"error\", \"Incorrect master password\");\r\n            model.addAttribute(\"entryDto\", dto);\r\n            model.addAttribute(\"categories\", PasswordEntry.Category.values());\r\n            return \"vault/form\";\r\n        }\r\n        try {\r\n            vaultService.addEntry(user, dto, masterPassword);\r\n            ra.addFlashAttribute(\"success\", \"Password entry added successfully!\");\r\n            return \"redirect:/vault\";\r\n        } catch (Exception e) {\r\n            model.addAttribute(\"error\", \"Error adding entry: \" + e.getMessage());\r\n            model.addAttribute(\"entryDto\", dto);\r\n            model.addAttribute(\"categories\", PasswordEntry.Category.values());\r\n            return \"vault/form\";\r\n        }\r\n    }\r\n\r\n    @GetMapping(\"/edit/{id}\")\r\n    public String editForm(@PathVariable Long id, Model model, RedirectAttributes ra) {\r\n        User user = userService.getCurrentUser();\r\n        Optional<PasswordEntry> entryOpt = vaultService.findById(id, user);\r\n        if (entryOpt.isEmpty()) {\r\n            ra.addFlashAttribute(\"error\", \"Entry not found\");\r\n            return \"redirect:/vault\";\r\n        }\r\n        PasswordEntry entry = entryOpt.get();\r\n        PasswordEntryDto dto = new PasswordEntryDto();\r\n        dto.setId(entry.getId());\r\n        dto.setAccountName(entry.getAccountName());\r\n        dto.setWebsiteUrl(entry.getWebsiteUrl());\r\n        dto.setUsernameOrEmail(entry.getUsernameOrEmail());\r\n        dto.setCategory(entry.getCategory());\r\n        dto.setFavorite(entry.isFavorite());\r\n        model.addAttribute(\"entryDto\", dto);\r\n        model.addAttribute(\"categories\", PasswordEntry.Category.values());\r\n        model.addAttribute(\"editing\", true);\r\n        model.addAttribute(\"entryId\", id);\r\n        return \"vault/form\";\r\n    }\r\n\r\n    @PostMapping(\"/edit/{id}\")\r\n    public String updateEntry(@PathVariable Long id,\r\n                              @ModelAttribute PasswordEntryDto dto,\r\n                              @RequestParam String masterPassword,\r\n                              RedirectAttributes ra, Model model) {\r\n        User user = userService.getCurrentUser();\r\n        if (!userService.verifyMasterPassword(masterPassword)) {\r\n            model.addAttribute(\"error\", \"Incorrect master password\");\r\n            model.addAttribute(\"entryDto\", dto);\r\n            model.addAttribute(\"categories\", PasswordEntry.Category.values());\r\n            model.addAttribute(\"editing\", true);\r\n            model.addAttribute(\"entryId\", id);\r\n            return \"vault/form\";\r\n        }\r\n        try {\r\n            vaultService.updateEntry(id, user, dto, masterPassword);\r\n            ra.addFlashAttribute(\"success\", \"Entry updated successfully!\");\r\n            return \"redirect:/vault\";\r\n        } catch (Exception e) {\r\n            model.addAttribute(\"error\", \"Error: \" + e.getMessage());\r\n            model.addAttribute(\"entryDto\", dto);\r\n            model.addAttribute(\"categories\", PasswordEntry.Category.values());\r\n            model.addAttribute(\"editing\", true);\r\n            model.addAttribute(\"entryId\", id);\r\n            return \"vault/form\";\r\n        }\r\n    }\r\n\r\n    @PostMapping(\"/delete/{id}\")\r\n    public String deleteEntry(@PathVariable Long id, RedirectAttributes ra) {\r\n        User user = userService.getCurrentUser();\r\n        try {\r\n            vaultService.deleteEntry(id, user);\r\n            ra.addFlashAttribute(\"success\", \"Entry deleted.\");\r\n        } catch (Exception e) {\r\n            ra.addFlashAttribute(\"error\", \"Error deleting entry.\");\r\n        }\r\n        return \"redirect:/vault\";\r\n    }\r\n\r\n    @GetMapping(\"/view/{id}\")\r\n    public String viewEntry(@PathVariable Long id, Model model, RedirectAttributes ra) {\r\n        User user = userService.getCurrentUser();\r\n        Optional<PasswordEntry> entryOpt = vaultService.findById(id, user);\r\n        if (entryOpt.isEmpty()) {\r\n            ra.addFlashAttribute(\"error\", \"Entry not found\");\r\n            return \"redirect:/vault\";\r\n        }\r\n        model.addAttribute(\"entry\", entryOpt.get());\r\n        model.addAttribute(\"requiresAuth\", true);\r\n        return \"vault/view\";\r\n    }\r\n\r\n    @PostMapping(\"/view/{id}/reveal\")\r\n    public String revealPassword(@PathVariable Long id,\r\n                                 @RequestParam String masterPassword,\r\n                                 Model model) {\r\n        User user = userService.getCurrentUser();\r\n        Optional<PasswordEntry> entryOpt = vaultService.findById(id, user);\r\n        if (entryOpt.isEmpty())\r\n            return \"redirect:/vault\";\r\n\r\n        PasswordEntry entry = entryOpt.get();\r\n        if (!userService.verifyMasterPassword(masterPassword)) {\r\n            model.addAttribute(\"entry\", entry);\r\n            model.addAttribute(\"requiresAuth\", true);\r\n            model.addAttribute(\"error\", \"Incorrect master password\");\r\n            return \"vault/view\";\r\n        }\r\n        try {\r\n            String decrypted = vaultService.decryptPassword(entry, masterPassword);\r\n            String notes = vaultService.decryptNotes(entry, masterPassword);\r\n            model.addAttribute(\"entry\", entry);\r\n            model.addAttribute(\"decryptedPassword\", decrypted);\r\n            model.addAttribute(\"decryptedNotes\", notes);\r\n            model.addAttribute(\"revealed\", true);\r\n            model.addAttribute(\"requiresAuth\", false);\r\n        } catch (Exception e) {\r\n            model.addAttribute(\"entry\", entry);\r\n            model.addAttribute(\"requiresAuth\", true);\r\n            model.addAttribute(\"error\",\r\n                    \"Failed to decrypt entry. The master password might be correct, but the encryption key may have changed.\");\r\n        }\r\n        return \"vault/view\";\r\n    }\r\n\r\n    @PostMapping(\"/toggle-favorite/{id}\")\r\n    public String toggleFavorite(@PathVariable Long id, RedirectAttributes ra) {\r\n        User user = userService.getCurrentUser();\r\n        vaultService.toggleFavorite(id, user);\r\n        ra.addFlashAttribute(\"success\", \"Favorite updated.\");\r\n        return \"redirect:/vault\";\r\n    }\r\n\r\n    @GetMapping(\"/favorites\")\r\n    public String favorites(Model model) {\r\n        User user = userService.getCurrentUser();\r\n        model.addAttribute(\"entries\", vaultService.getFavorites(user));\r\n        model.addAttribute(\"user\", user);\r\n        return \"vault/favorites\";\r\n    }\r\n\r\n    @GetMapping(\"/export\")\r\n    public String exportPage() {\r\n        return \"vault/export\";\r\n    }\r\n\r\n    @PostMapping(\"/export\")\r\n    @ResponseBody\r\n    public ResponseEntity<String> exportVault(@RequestParam String masterPassword) {\r\n        User user = userService.getCurrentUser();\r\n        if (!userService.verifyMasterPassword(masterPassword)) {\r\n            return ResponseEntity.badRequest().body(\"Incorrect master password\");\r\n        }\r\n        String encrypted = vaultService.exportVault(user, masterPassword);\r\n        return ResponseEntity.ok()\r\n                .header(\"Content-Disposition\", \"attachment; filename=vault-backup.enc\")\r\n                .body(encrypted);\r\n    }\r\n\r\n    @PostMapping(\"/import\")\r\n    public String importVault(@RequestParam String masterPassword,\r\n                              @RequestParam(\"backupFile\") MultipartFile backupFile,\r\n                              RedirectAttributes ra) {\r\n        User user = userService.getCurrentUser();\r\n        if (!userService.verifyMasterPassword(masterPassword)) {\r\n            ra.addFlashAttribute(\"error\", \"Incorrect master password\");\r\n            return \"redirect:/vault/export\";\r\n        }\r\n        if (backupFile.isEmpty()) {\r\n            ra.addFlashAttribute(\"error\", \"Please choose an encrypted backup file\");\r\n            return \"redirect:/vault/export\";\r\n        }\r\n        try {\r\n            String encryptedBackup = new String(backupFile.getBytes(), java.nio.charset.StandardCharsets.UTF_8);\r\n            int imported = vaultService.importVault(user, masterPassword, encryptedBackup);\r\n            ra.addFlashAttribute(\"success\", imported + \" password(s) imported successfully!\");\r\n        } catch (Exception e) {\r\n            ra.addFlashAttribute(\"error\", \"Import failed: \" + e.getMessage());\r\n        }\r\n        return \"redirect:/vault/export\";\r\n    }\r\n\r\n    private List<PasswordEntry> sortEntries(List<PasswordEntry> entries, String sort) {\r\n        if (\"name\".equalsIgnoreCase(sort)) {\r\n            return entries.stream()\r\n                    .sorted(Comparator.comparing(PasswordEntry::getAccountName, String.CASE_INSENSITIVE_ORDER))\r\n                    .toList();\r\n        }\r\n        if (\"updated\".equalsIgnoreCase(sort)) {\r\n            return entries.stream()\r\n                    .sorted(Comparator.comparing(PasswordEntry::getUpdatedAt, Comparator.nullsLast(Comparator.reverseOrder())))\r\n                    .toList();\r\n        }\r\n        if (\"created\".equalsIgnoreCase(sort) || sort == null || sort.isBlank()) {\r\n            return entries.stream()\r\n                    .sorted(Comparator.comparing(PasswordEntry::getCreatedAt, Comparator.nullsLast(Comparator.reverseOrder())))\r\n                    .toList();\r\n        }\r\n        return entries;\r\n    }\r\n}\r\n",
      "info": {
        "size": 12122,
        "last_modified": "2026-03-15T16:35:18.5207583",
        "mime_type": "text/x-java-source",
        "extension": ".java"
      }
    }
  ]
}
```

## `.github\workflows\generate-diagrams.yml`

*Language: yaml | Lines: 45 | Size: 1.3 KB*

```yaml
name: Generate Mermaid diagrams

on:
  push:
    paths:
      - 'docs/**'
      - '.github/workflows/generate-diagrams.yml'

jobs:
  generate:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '18'

      - name: Install mermaid-cli
        run: npm install @mermaid-js/mermaid-cli@9

      - name: Extract mermaid blocks and render SVGs
        run: |
          set -e
          mkdir -p docs/images
          for md in docs/*.md; do
            base=$(basename "$md" .md)
            tmp="/tmp/${base}.mmd"
            # extract the first mermaid code block (between ```mermaid and ```)
            awk 'BEGIN{in=0} /```mermaid/{in=1; next} /```/{if(in==1){exit}} {if(in==1) print}' "$md" > "$tmp" || true
            if [ -s "$tmp" ]; then
              npx -y @mermaid-js/mermaid-cli -i "$tmp" -o "docs/images/${base}.svg" || true
            fi
          done

      - name: Commit generated images
        uses: EndBug/add-and-commit@v9
        with:
          author_name: 'github-actions[bot]'
          author_email: '41898282+github-actions[bot]@users.noreply.github.com'
          message: 'chore(docs): generate mermaid diagram images'
          add: 'docs/images'

```

## `src\main\resources\application.properties`

*Language: properties | Lines: 52 | Size: 1.6 KB*

```properties
# Application
spring.application.name=password-manager
server.port=8084

# Database
#spring.datasource.url=${DB_URL:jdbc:oracle:thin:@localhost:1521/FREEPDB1}
#spring.datasource.username=${DB_USERNAME:system}
#spring.datasource.password=${DB_PASSWORD:oracle}
#spring.datasource.driver-class-name=oracle.jdbc.OracleDriver

# Database
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/new_rev_password
spring.datasource.username=root
spring.datasource.password=root@1234
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA - THIS IS THE KEY FIX
#spring.jpa.database-platform=org.hibernate.dialect.OracleDialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
#spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.OracleDialect

# Thymeleaf
spring.thymeleaf.cache=false
spring.thymeleaf.prefix=classpath:/templates/
spring.thymeleaf.suffix=.html

# Session
server.servlet.session.timeout=30m

# Encryption
app.encryption.secret=SecurePassManager2024Key!

# Logging
logging.level.com.passmanager=DEBUG
logging.level.org.springframework.security=WARN
spring.jpa.open-in-view=false

# Error details (temporary for debugging)
server.error.include-stacktrace=always
server.error.include-message=always

# Email configuration for OTP (Your project's "Sender" robot account)
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=pk20pa419@gmail.com
spring.mail.password=uhvldchdnepvbsxl
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true


```

## `src\test\resources\application-test.properties`

*Language: properties | Lines: 7 | Size: 290 B*

```properties
spring.datasource.url=jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1
spring.datasource.driver-class-name=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
app.encryption.secret=TestSecretKey12345678901234567890

```

## `src\main\resources\templates\landing.html`

*Language: html | Lines: 1478 | Size: 46.7 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org" lang="en">

<head th:replace="~{fragments/layout :: head('Welcome')}"></head>

<style>
    /* ── Landing Page Styles ── */
    :root {
        --lp-primary-light: #1c1c1c;
        --lp-accent-light: #4a4a4a;
        --lp-primary-dark: #6d001a;
        --lp-accent-dark: #c44569;
        --lp-bg-light: #eef1f5;
        --lp-bg-dark: #000000;
    }

    /* ── Navbar ── */
    .lp-nav {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1rem 2.5rem;
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        transition: background 0.3s;
    }

    [data-bs-theme="light"] .lp-nav {
        background: rgba(238, 241, 245, 0.85);
        border-color: rgba(0, 0, 0, 0.06);
    }

    [data-bs-theme="dark"] .lp-nav {
        background: rgba(0, 0, 0, 0.82);
        border-color: rgba(109, 0, 26, 0.3);
    }

    /* ── Logo ── */
    .lp-logo {
        display: flex;
        align-items: center;
        gap: 0.7rem;
        text-decoration: none;
        user-select: none;
    }

    /* SVG logo mark */
    .lp-logo-mark {
        width: 36px;
        height: 36px;
        flex-shrink: 0;
        transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .lp-logo:hover .lp-logo-mark {
        transform: scale(1.12) rotate(-4deg);
    }

    /* Shield fill changes per theme */
    [data-bs-theme="light"] .lp-shield-body {
        fill: #1c1c1c;
    }

    [data-bs-theme="dark"] .lp-shield-body {
        fill: #6d001a;
    }

    [data-bs-theme="light"] .lp-shield-accent {
        fill: #ffffff;
    }

    [data-bs-theme="dark"] .lp-shield-accent {
        fill: #c44569;
    }

    [data-bs-theme="light"] .lp-shield-lock {
        fill: #ffffff;
    }

    [data-bs-theme="dark"] .lp-shield-lock {
        fill: #fff;
    }

    /* Wordmark */
    .lp-logo-wordmark {
        display: flex;
        flex-direction: column;
        line-height: 1;
    }

    .lp-logo-name {
        font-size: 1.08rem;
        font-weight: 900;
        letter-spacing: -0.5px;
    }

    [data-bs-theme="light"] .lp-logo-name {
        color: #1c1c1c;
    }

    [data-bs-theme="dark"] .lp-logo-name {
        color: #ffffff;
    }

    .lp-logo-sub {
        font-size: 0.58rem;
        font-weight: 700;
        letter-spacing: 2.5px;
        text-transform: uppercase;
        margin-top: 1px;
    }

    [data-bs-theme="light"] .lp-logo-sub {
        color: #666;
    }

    [data-bs-theme="dark"] .lp-logo-sub {
        color: #c44569;
    }

    .lp-nav-actions {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .lp-btn-login {
        padding: 0.45rem 1.25rem;
        border-radius: 30px;
        font-weight: 600;
        font-size: 0.9rem;
        text-decoration: none;
        transition: all 0.2s;
        border: 1.5px solid;
    }

    [data-bs-theme="light"] .lp-btn-login {
        color: #1c1c1c;
        border-color: #1c1c1c;
    }

    [data-bs-theme="light"] .lp-btn-login:hover {
        background: #1c1c1c;
        color: #fff;
    }

    [data-bs-theme="dark"] .lp-btn-login {
        color: #c44569;
        border-color: #6d001a;
    }

    [data-bs-theme="dark"] .lp-btn-login:hover {
        background: #6d001a;
        color: #fff;
    }

    .lp-btn-cta {
        padding: 0.45rem 1.4rem;
        border-radius: 30px;
        font-weight: 700;
        font-size: 0.9rem;
        text-decoration: none;
        border: none;
        cursor: pointer;
        transition: all 0.25s;
        position: relative;
        overflow: hidden;
    }

    [data-bs-theme="light"] .lp-btn-cta {
        background: #1c1c1c;
        color: #fff;
    }

    [data-bs-theme="light"] .lp-btn-cta:hover {
        background: #333;
        box-shadow: 0 6px 20px rgba(28, 28, 28, 0.25);
        transform: translateY(-1px);
    }

    [data-bs-theme="dark"] .lp-btn-cta {
        background: #6d001a;
        color: #fff;
    }

    [data-bs-theme="dark"] .lp-btn-cta:hover {
        background: #4a0012;
        box-shadow: 0 6px 20px rgba(109, 0, 26, 0.4);
        transform: translateY(-1px);
    }

    /* ── Premium Pill Theme Toggle (Sleek Glassy Match) ── */
    .lp-theme-pill {
        position: relative;
        display: flex;
        align-items: center;
        width: 104px;
        height: 38px;
        border-radius: 40px;
        border: 1px solid rgba(255, 255, 255, 0.05);
        cursor: pointer;
        padding: 0;
        transition: background 0.4s ease, border-color 0.4s ease;
        overflow: hidden;
        /* Keep knob inside */
        flex-shrink: 0;
        margin-left: 0.5rem;
    }

    /* Track colours */
    [data-bs-theme="light"] .lp-theme-pill {
        background: #e9ecef;
        border-color: rgba(0, 0, 0, 0.08);
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.06);
    }

    [data-bs-theme="dark"] .lp-theme-pill {
        background: linear-gradient(180deg, #1f060b, #2b0811);
        border-color: rgba(196, 69, 105, 0.15);
        box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.4);
    }

    /* Sliding Glass Knob */
    .lp-theme-knob {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.95rem;
        transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.4s ease;
        z-index: 2;
        pointer-events: none;
    }

    /* Light mode knob (Clean white) */
    [data-bs-theme="light"] .lp-theme-knob {
        background: #ffffff;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15), 0 1px 2px rgba(0, 0, 0, 0.1);
        color: #ffb800;
        /* Sun color */
    }

    /* Dark mode knob (Burgundy Glassy sphere) */
    [data-bs-theme="dark"] .lp-theme-knob {
        background: radial-gradient(circle at 30% 30%, #a62a4b, #59091c);
        box-shadow:
            inset 1px 1px 2px rgba(255, 140, 165, 0.4),
            /* top highlight */
            inset -2px -2px 4px rgba(0, 0, 0, 0.5),
            /* bottom shadow */
            0 2px 6px rgba(0, 0, 0, 0.4);
        color: #ffffff;
    }

    /* Knob shifts right */
    [data-bs-theme="dark"] .lp-theme-knob {
        transform: translateX(66px);
    }

    /* Label inside pill */
    .lp-theme-label {
        position: absolute;
        right: 14px;
        font-size: 0.9rem;
        font-weight: 600;
        pointer-events: none;
        transition: opacity 0.3s, color 0.3s;
        white-space: nowrap;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    [data-bs-theme="light"] .lp-theme-label {
        color: #495057;
    }

    [data-bs-theme="dark"] .lp-theme-label {
        color: #ffffff;
        right: auto;
        left: 14px;
    }

    /* ── Main Wrapper ── */
    .lp-page {
        min-height: 100vh;
        padding-top: 80px;
        font-family: 'Inter', system-ui, sans-serif;
        transition: background 0.3s;
    }

    [data-bs-theme="light"] .lp-page {
        background: radial-gradient(circle at top right, #f5f7fa, #eef1f5 60%, #e5e9f0 100%);
        color: #1a1a1a;
    }

    [data-bs-theme="dark"] .lp-page {
        background: radial-gradient(circle at top right, #1a0005, #000 60%);
        color: #f1f1f1;
    }

    /* ── Hero ── */
    .lp-hero {
        padding: 7rem 2rem 5rem;
        text-align: center;
        position: relative;
    }

    .lp-hero-eyebrow {
        display: inline-block;
        padding: 0.3rem 1rem;
        border-radius: 20px;
        font-size: 0.78rem;
        font-weight: 700;
        letter-spacing: 2px;
        text-transform: uppercase;
        margin-bottom: 1.5rem;
    }

    [data-bs-theme="light"] .lp-hero-eyebrow {
        background: rgba(28, 28, 28, 0.07);
        color: #1c1c1c;
    }

    [data-bs-theme="dark"] .lp-hero-eyebrow {
        background: rgba(109, 0, 26, 0.2);
        color: #c44569;
    }

    .lp-hero h1 {
        font-size: clamp(2.4rem, 6vw, 4.2rem);
        font-weight: 900;
        line-height: 1.1;
        margin: 0 auto 1.5rem;
        max-width: 820px;
    }

    .lp-typing-static {
        white-space: nowrap;
    }

    .lp-cursor {
        display: inline-block;
        width: 3px;
        background: currentColor;
        margin-left: 4px;
        animation: blink 0.8s step-end infinite;
        vertical-align: text-bottom;
        height: 0.85em;
        border-radius: 2px;
    }

    @keyframes blink {

        0%,
        100% {
            opacity: 1
        }

        50% {
            opacity: 0
        }
    }

    .lp-hero-sub {
        font-size: 1.15rem;
        max-width: 560px;
        margin: 0 auto 2.5rem;
        opacity: 0.65;
        line-height: 1.7;
    }

    .lp-hero-btns {
        display: flex;
        gap: 1rem;
        justify-content: center;
        flex-wrap: wrap;
    }

    .lp-btn-primary {
        padding: 0.75rem 2rem;
        border-radius: 30px;
        font-weight: 700;
        font-size: 1rem;
        text-decoration: none;
        border: none;
        cursor: pointer;
        transition: all 0.25s;
    }

    [data-bs-theme="light"] .lp-btn-primary {
        background: #1c1c1c;
        color: #fff;
        box-shadow: 0 4px 15px rgba(28, 28, 28, 0.2);
    }

    [data-bs-theme="light"] .lp-btn-primary:hover {
        background: #333;
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(28, 28, 28, 0.3);
    }

    [data-bs-theme="dark"] .lp-btn-primary {
        background: #6d001a;
        color: #fff;
        box-shadow: 0 4px 15px rgba(109, 0, 26, 0.35);
    }

    [data-bs-theme="dark"] .lp-btn-primary:hover {
        background: #4a0012;
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(109, 0, 26, 0.5);
    }

    .lp-btn-secondary {
        padding: 0.75rem 2rem;
        border-radius: 30px;
        font-weight: 700;
        font-size: 1rem;
        text-decoration: none;
        cursor: pointer;
        transition: all 0.25s;
        background: transparent;
    }

    [data-bs-theme="light"] .lp-btn-secondary {
        border: 2px solid #1c1c1c;
        color: #1c1c1c;
    }

    [data-bs-theme="light"] .lp-btn-secondary:hover {
        background: #1c1c1c;
        color: #fff;
        transform: translateY(-2px);
    }

    [data-bs-theme="dark"] .lp-btn-secondary {
        border: 2px solid #6d001a;
        color: #c44569;
    }

    [data-bs-theme="dark"] .lp-btn-secondary:hover {
        background: #6d001a;
        color: #fff;
        transform: translateY(-2px);
    }

    /* ── Password Strength Demo ── */
    .lp-strength-section {
        padding: 4rem 2rem;
        max-width: 700px;
        margin: 0 auto;
        text-align: center;
    }

    .lp-section-label {
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 2px;
        text-transform: uppercase;
        opacity: 0.5;
        margin-bottom: 0.5rem;
    }

    .lp-section-title {
        font-size: clamp(1.6rem, 3vw, 2.2rem);
        font-weight: 800;
        margin-bottom: 2.5rem;
    }

    .lp-strength-demo {
        border-radius: 20px;
        padding: 2.5rem 2rem;
        position: relative;
        overflow: hidden;
    }

    [data-bs-theme="light"] .lp-strength-demo {
        background: rgba(255, 255, 255, 0.8);
        border: 1px solid rgba(255, 255, 255, 0.7);
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.06);
    }

    [data-bs-theme="dark"] .lp-strength-demo {
        background: rgba(15, 5, 7, 0.85);
        border: 1px solid rgba(109, 0, 26, 0.3);
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
    }

    .lp-strength-password {
        font-family: 'JetBrains Mono', monospace;
        font-size: 1.1rem;
        letter-spacing: 3px;
        opacity: 0.8;
        margin-bottom: 1.5rem;
    }

    .lp-strength-bar-wrap {
        height: 10px;
        border-radius: 10px;
        overflow: hidden;
        background: rgba(128, 128, 128, 0.2);
        margin-bottom: 1rem;
    }

    .lp-strength-bar {
        height: 100%;
        border-radius: 10px;
        width: 0;
        transition: width 1.4s cubic-bezier(0.4, 0, 0.2, 1), background 1.4s ease;
    }

    .lp-strength-label {
        font-size: 0.9rem;
        font-weight: 700;
        letter-spacing: 1px;
        transition: color 1.4s;
    }

    .lp-strength-checks {
        display: flex;
        flex-wrap: wrap;
        gap: 0.6rem;
        justify-content: center;
        margin-top: 1.5rem;
    }

    .lp-check-pill {
        padding: 0.3rem 0.85rem;
        border-radius: 20px;
        font-size: 0.78rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 0.4rem;
        opacity: 0;
        transition: opacity 0.5s, background 0.3s;
    }

    [data-bs-theme="light"] .lp-check-pill {
        background: rgba(28, 28, 28, 0.06);
    }

    [data-bs-theme="dark"] .lp-check-pill {
        background: rgba(255, 255, 255, 0.05);
    }

    .lp-check-pill.active {
        opacity: 1;
    }

    .lp-check-pill.active i {
        color: #22c55e;
    }

    /* ── Feature Cards (Padlock Hover) ── */
    .lp-features {
        padding: 4rem 2rem;
        max-width: 1100px;
        margin: 0 auto;
    }

    .lp-features-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 1.5rem;
        margin-top: 2.5rem;
    }

    .lp-feature-card {
        border-radius: 20px;
        padding: 2rem 1.8rem;
        cursor: default;
        transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
    }

    [data-bs-theme="light"] .lp-feature-card {
        background: rgba(255, 255, 255, 0.85);
        border: 1px solid rgba(255, 255, 255, 0.8);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
    }

    [data-bs-theme="dark"] .lp-feature-card {
        background: rgba(12, 4, 6, 0.9);
        border: 1px solid rgba(109, 0, 26, 0.25);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
    }

    [data-bs-theme="light"] .lp-feature-card:hover {
        transform: translateY(-6px);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.1);
        border-color: rgba(28, 28, 28, 0.15);
    }

    [data-bs-theme="dark"] .lp-feature-card:hover {
        transform: translateY(-6px);
        box-shadow: 0 20px 50px rgba(109, 0, 26, 0.2);
        border-color: rgba(196, 69, 105, 0.4);
    }

    /* Padlock SVG */
    .lp-padlock {
        width: 52px;
        height: 52px;
        margin-bottom: 1.2rem;
        position: relative;
    }

    .lp-padlock svg {
        width: 100%;
        height: 100%;
    }

    .lp-padlock-shackle {
        transform-origin: center bottom;
        transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s;
    }

    .lp-feature-card:hover .lp-padlock-shackle {
        transform: translateY(-6px) rotate(-8deg);
    }

    .lp-feature-card h3 {
        font-size: 1.2rem;
        font-weight: 800;
        margin-bottom: 0.6rem;
    }

    .lp-feature-card p {
        font-size: 0.92rem;
        opacity: 0.6;
        line-height: 1.6;
        margin: 0;
    }

    .lp-feature-tag {
        display: inline-block;
        margin-top: 1.2rem;
        padding: 0.25rem 0.8rem;
        border-radius: 20px;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 1.5px;
        text-transform: uppercase;
    }

    [data-bs-theme="light"] .lp-feature-tag {
        background: rgba(28, 28, 28, 0.07);
        color: #1c1c1c;
    }

    [data-bs-theme="dark"] .lp-feature-tag {
        background: rgba(109, 0, 26, 0.2);
        color: #c44569;
    }

    /* ── Security Badges ── */
    .lp-badges-section {
        padding: 3rem 2rem;
        text-align: center;
    }

    .lp-badges-strip {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        justify-content: center;
        margin-top: 2rem;
    }

    .lp-badge {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        padding: 0.75rem 1.4rem;
        border-radius: 14px;
        font-weight: 700;
        font-size: 0.88rem;
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    [data-bs-theme="light"] .lp-badge {
        background: rgba(255, 255, 255, 0.9);
        border: 1px solid rgba(28, 28, 28, 0.1);
        color: #1c1c1c;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    }

    [data-bs-theme="dark"] .lp-badge {
        background: rgba(15, 5, 7, 0.9);
        border: 1px solid rgba(109, 0, 26, 0.35);
        color: #f1f1f1;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
    }

    .lp-badge.visible {
        opacity: 1;
        transform: translateY(0);
    }

    .lp-badge i {
        font-size: 1.2rem;
    }

    [data-bs-theme="dark"] .lp-badge i {
        color: #c44569;
    }

    [data-bs-theme="light"] .lp-badge i {
        color: #1c1c1c;
    }

    /* ── Stats ── */
    .lp-stats {
        padding: 4rem 2rem;
        max-width: 900px;
        margin: 0 auto;
    }

    .lp-stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 1.5rem;
    }

    .lp-stat-card {
        text-align: center;
        padding: 2rem 1rem;
        border-radius: 20px;
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    [data-bs-theme="light"] .lp-stat-card {
        background: rgba(255, 255, 255, 0.8);
        border: 1px solid rgba(255, 255, 255, 0.7);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
    }

    [data-bs-theme="dark"] .lp-stat-card {
        background: rgba(12, 4, 6, 0.9);
        border: 1px solid rgba(109, 0, 26, 0.2);
    }

    .lp-stat-card.visible {
        opacity: 1;
        transform: translateY(0);
    }

    .lp-stat-num {
        font-size: 2.4rem;
        font-weight: 900;
        line-height: 1;
    }

    [data-bs-theme="light"] .lp-stat-num {
        color: #1c1c1c;
    }

    [data-bs-theme="dark"] .lp-stat-num {
        color: #c44569;
    }

    .lp-stat-label {
        font-size: 0.82rem;
        font-weight: 600;
        opacity: 0.5;
        margin-top: 0.4rem;
        letter-spacing: 1px;
        text-transform: uppercase;
    }

    /* ── Floating FAB ── */
    .lp-fab {
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        z-index: 900;
        width: 56px;
        height: 56px;
        border-radius: 50%;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.6rem;
        transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
    }

    [data-bs-theme="light"] .lp-fab {
        background: #1c1c1c;
        color: #fff;
    }

    [data-bs-theme="dark"] .lp-fab {
        background: #6d001a;
        color: #fff;
        box-shadow: 0 8px 25px rgba(109, 0, 26, 0.5);
    }

    .lp-fab:hover {
        transform: scale(1.12) rotate(90deg);
    }

    .lp-fab-toast {
        position: fixed;
        bottom: 5.5rem;
        right: 1.5rem;
        z-index: 900;
        padding: 0.9rem 1.4rem;
        border-radius: 16px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.88rem;
        font-weight: 600;
        opacity: 0;
        transform: translateY(15px) scale(0.95);
        transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        max-width: 280px;
        word-break: break-all;
        display: flex;
        align-items: center;
        gap: 0.7rem;
    }

    [data-bs-theme="light"] .lp-fab-toast {
        background: #fff;
        color: #1c1c1c;
        box-shadow: 0 10px 35px rgba(0, 0, 0, 0.15);
        border: 1px solid rgba(0, 0, 0, 0.08);
    }

    [data-bs-theme="dark"] .lp-fab-toast {
        background: #1a0408;
        color: #f1f1f1;
        box-shadow: 0 10px 35px rgba(109, 0, 26, 0.3);
        border: 1px solid rgba(109, 0, 26, 0.4);
    }

    .lp-fab-toast.show {
        opacity: 1;
        transform: translateY(0) scale(1);
    }

    .lp-fab-toast-copy {
        background: none;
        border: none;
        cursor: pointer;
        font-size: 1rem;
        opacity: 0.5;
        transition: opacity 0.2s;
        flex-shrink: 0;
    }

    .lp-fab-toast-copy:hover {
        opacity: 1;
    }

    /* ── Signup Modal ── */
    .lp-modal-overlay {
        position: fixed;
        inset: 0;
        z-index: 1100;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(0, 0, 0, 0.6);
        backdrop-filter: blur(8px);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s;
    }

    .lp-modal-overlay.open {
        opacity: 1;
        pointer-events: all;
    }

    .lp-modal {
        width: 100%;
        max-width: 480px;
        border-radius: 24px;
        padding: 2.5rem;
        transform: scale(0.93) translateY(20px);
        transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    [data-bs-theme="light"] .lp-modal {
        background: #fff;
        box-shadow: 0 30px 80px rgba(0, 0, 0, 0.15);
    }

    [data-bs-theme="dark"] .lp-modal {
        background: #0d0305;
        border: 1px solid rgba(109, 0, 26, 0.4);
        box-shadow: 0 30px 80px rgba(0, 0, 0, 0.7);
    }

    .lp-modal-overlay.open .lp-modal {
        transform: scale(1) translateY(0);
    }

    .lp-modal-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: none;
        border: none;
        cursor: pointer;
        font-size: 1.4rem;
        opacity: 0.4;
        transition: opacity 0.2s;
        padding: 0.3rem;
    }

    .lp-modal-close:hover {
        opacity: 0.8;
    }

    [data-bs-theme="dark"] .lp-modal-close {
        color: #fff;
    }

    .lp-form-group {
        margin-bottom: 1.2rem;
    }

    .lp-form-label {
        font-size: 0.78rem;
        font-weight: 700;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        opacity: 0.6;
        display: block;
        margin-bottom: 0.4rem;
    }

    .lp-form-input {
        width: 100%;
        padding: 0.75rem 1rem;
        border-radius: 12px;
        font-size: 0.95rem;
        outline: none;
        transition: border-color 0.2s, box-shadow 0.2s;
    }

    [data-bs-theme="light"] .lp-form-input {
        background: #f7f8fa;
        border: 1.5px solid rgba(28, 28, 28, 0.12);
        color: #1a1a1a;
    }

    [data-bs-theme="light"] .lp-form-input:focus {
        border-color: #1c1c1c;
        box-shadow: 0 0 0 3px rgba(28, 28, 28, 0.08);
    }

    [data-bs-theme="dark"] .lp-form-input {
        background: #1a0408;
        border: 1.5px solid rgba(109, 0, 26, 0.3);
        color: #f1f1f1;
    }

    [data-bs-theme="dark"] .lp-form-input:focus {
        border-color: #6d001a;
        box-shadow: 0 0 0 3px rgba(109, 0, 26, 0.15);
    }

    .lp-form-input.lp-err {
        border-color: #ef4444 !important;
    }

    .lp-form-err {
        font-size: 0.78rem;
        color: #ef4444;
        margin-top: 0.35rem;
        display: none;
    }

    .lp-form-err.show {
        display: block;
    }

    /* Modal strength bar */
    .lp-modal-strength {
        height: 6px;
        border-radius: 6px;
        margin-top: 0.6rem;
        background: rgba(128, 128, 128, 0.2);
        overflow: hidden;
    }

    .lp-modal-strength-bar {
        height: 100%;
        border-radius: 6px;
        width: 0;
        transition: width 0.4s, background 0.4s;
    }

    .lp-modal-strength-text {
        font-size: 0.75rem;
        font-weight: 600;
        margin-top: 0.3rem;
        height: 1rem;
    }

    .lp-modal-submit {
        width: 100%;
        padding: 0.85rem;
        border: none;
        border-radius: 30px;
        font-weight: 700;
        font-size: 1rem;
        cursor: pointer;
        margin-top: 0.5rem;
        transition: all 0.25s;
    }

    [data-bs-theme="light"] .lp-modal-submit {
        background: #1c1c1c;
        color: #fff;
    }

    [data-bs-theme="light"] .lp-modal-submit:hover {
        background: #333;
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(28, 28, 28, 0.2);
    }

    [data-bs-theme="dark"] .lp-modal-submit {
        background: #6d001a;
        color: #fff;
    }

    [data-bs-theme="dark"] .lp-modal-submit:hover {
        background: #4a0012;
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(109, 0, 26, 0.4);
    }

    /* ── Footer ── */
    .lp-footer {
        padding: 2rem;
        text-align: center;
        font-size: 0.82rem;
        opacity: 0.4;
        border-top: 1px solid rgba(128, 128, 128, 0.1);
        margin-top: 3rem;
    }
</style>

<body>

    <!-- ── Top Nav ── -->
    <nav class="lp-nav">
        <a href="#" class="lp-logo">
            <!-- Professional SVG Logo Mark -->
            <svg class="lp-logo-mark" viewBox="0 0 40 46" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <!-- Shield base -->
                <path class="lp-shield-body" d="M20 2 L36 8 L36 22 C36 32 28 40 20 44 C12 40 4 32 4 22 L4 8 Z" />
                <!-- Inner shield highlight (subtle bevel) -->
                <path class="lp-shield-accent" opacity="0.12"
                    d="M20 6 L33 11 L33 22 C33 30 26 37 20 40 C14 37 7 30 7 22 L7 11 Z" />
                <!-- Lock body -->
                <rect class="lp-shield-lock" x="14.5" y="22" width="11" height="9" rx="2" />
                <!-- Lock shackle -->
                <path class="lp-shield-lock" fill="none" stroke-width="2.2" style="stroke:var(--shackle-color,#fff)"
                    d="M16.5 22 L16.5 18 A3.5 3.5 0 0 1 23.5 18 L23.5 22" stroke-linecap="round" />
                <!-- Keyhole -->
                <circle cx="20" cy="26" r="1.8" fill="none" style="fill: var(--keyhole-fill)" />
                <circle cx="20" cy="26" r="1.6" class="lp-shield-body" />
            </svg>
            <!-- Wordmark -->
            <div class="lp-logo-wordmark">
                <span class="lp-logo-name">RevPassword</span>
                <span class="lp-logo-sub">Secure Vault</span>
            </div>
        </a>
        <div class="lp-nav-actions">
            <!-- Premium Pill Toggle -->
            <button class="lp-theme-pill" id="lpThemeBtn" title="Toggle theme" aria-label="Toggle dark/light mode">
                <span class="lp-theme-knob">
                    <i class="bi bi-sun-fill" id="lpThemeIcon"></i>
                </span>
                <span class="lp-theme-label" id="lpThemeLabel">Light</span>
            </button>
            <a th:href="@{/auth/login}" class="lp-btn-login">Login</a>
            <button class="lp-btn-cta" onclick="openModal()">Get Started</button>
        </div>
    </nav>

    <!-- ── Main Page ── -->
    <div class="lp-page">

        <!-- Hero -->
        <section class="lp-hero">
            <div class="lp-hero-eyebrow">🔐 Enterprise-Grade Security</div>
            <h1>
                <span class="lp-typing-static" id="heroTyping"></span><span class="lp-cursor"></span>
            </h1>
            <p class="lp-hero-sub">RevPassword Manager protects your digital identity with AES-256 encryption,
                zero-knowledge architecture, and beautiful simplicity.</p>
            <div class="lp-hero-btns">
                <button class="lp-btn-primary" onclick="openModal()">🚀 Start Free — No CC Required</button>
                <a th:href="@{/auth/login}" class="lp-btn-secondary">Sign In →</a>
            </div>
        </section>

        <!-- Strength Meter Demo -->
        <section class="lp-strength-section" id="strengthSection">
            <div class="lp-section-label">Live Demo</div>
            <h2 class="lp-section-title">Powerful Passwords. Instantly.</h2>
            <div class="lp-strength-demo">
                <div class="lp-strength-password" id="strengthPwdDisplay">••••••••••••••••</div>
                <div class="lp-strength-bar-wrap">
                    <div class="lp-strength-bar" id="strengthBar"></div>
                </div>
                <div class="lp-strength-label" id="strengthLabel">Analyzing...</div>
                <div class="lp-strength-checks" id="strengthChecks">
                    <span class="lp-check-pill" data-delay="0"><i class="bi bi-check2-circle"></i> Uppercase</span>
                    <span class="lp-check-pill" data-delay="1"><i class="bi bi-check2-circle"></i> Lowercase</span>
                    <span class="lp-check-pill" data-delay="2"><i class="bi bi-check2-circle"></i> Numbers</span>
                    <span class="lp-check-pill" data-delay="3"><i class="bi bi-check2-circle"></i> Symbols</span>
                    <span class="lp-check-pill" data-delay="4"><i class="bi bi-check2-circle"></i> 16+ Chars</span>
                </div>
            </div>
        </section>

        <!-- Feature Cards -->
        <section class="lp-features">
            <div style="text-align:center">
                <div class="lp-section-label">What's Inside</div>
                <h2 class="lp-section-title">Everything You Need. Nothing You Don't.</h2>
            </div>
            <div class="lp-features-grid">

                <!-- Card 1 -->
                <div class="lp-feature-card">
                    <div class="lp-padlock">
                        <svg viewBox="0 0 52 62" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="4" y="26" width="44" height="32" rx="8" fill="currentColor" opacity="0.9" />
                            <path class="lp-padlock-shackle" d="M14 26V18a12 12 0 0 1 24 0v8" stroke="currentColor"
                                stroke-width="4.5" stroke-linecap="round" fill="none" />
                            <circle cx="26" cy="42" r="5" fill="white" opacity="0.6" />
                        </svg>
                    </div>
                    <h3>Encrypted Vault</h3>
                    <p>Store unlimited passwords, notes, and credentials, all encrypted locally with AES-256 before they
                        ever touch a server.</p>
                    <span class="lp-feature-tag">AES-256</span>
                </div>

                <!-- Card 2 -->
                <div class="lp-feature-card">
                    <div class="lp-padlock">
                        <svg viewBox="0 0 52 62" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="4" y="26" width="44" height="32" rx="8" fill="currentColor" opacity="0.9" />
                            <path class="lp-padlock-shackle" d="M14 26V18a12 12 0 0 1 24 0v8" stroke="currentColor"
                                stroke-width="4.5" stroke-linecap="round" fill="none" />
                            <circle cx="26" cy="42" r="5" fill="white" opacity="0.6" />
                        </svg>
                    </div>
                    <h3>Password Generator</h3>
                    <p>Generate cryptographically strong passwords instantly. Customise length, symbols, and complexity
                        to meet any requirement.</p>
                    <span class="lp-feature-tag">Zero Patterns</span>
                </div>

                <!-- Card 3 -->
                <div class="lp-feature-card">
                    <div class="lp-padlock">
                        <svg viewBox="0 0 52 62" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="4" y="26" width="44" height="32" rx="8" fill="currentColor" opacity="0.9" />
                            <path class="lp-padlock-shackle" d="M14 26V18a12 12 0 0 1 24 0v8" stroke="currentColor"
                                stroke-width="4.5" stroke-linecap="round" fill="none" />
                            <circle cx="26" cy="42" r="5" fill="white" opacity="0.6" />
                        </svg>
                    </div>
                    <h3>Two-Factor Auth</h3>
                    <p>Protect your account with TOTP-based 2FA. Even if your password is compromised, your vault stays
                        sealed.</p>
                    <span class="lp-feature-tag">TOTP · RFC 6238</span>
                </div>

            </div>
        </section>

        <!-- Security Badges -->
        <section class="lp-badges-section" id="badgesSection">
            <div class="lp-section-label">Certifications &amp; Standards</div>
            <h2 class="lp-section-title">Built on Unbreakable Foundations</h2>
            <div class="lp-badges-strip">
                <div class="lp-badge" data-badge-delay="0"><i class="bi bi-shield-fill-check"></i> AES-256 Encrypted
                </div>
                <div class="lp-badge" data-badge-delay="1"><i class="bi bi-phone-fill"></i> 2FA / TOTP</div>
                <div class="lp-badge" data-badge-delay="2"><i class="bi bi-lock-fill"></i> bcrypt Hashing</div>
                <div class="lp-badge" data-badge-delay="3"><i class="bi bi-eye-slash-fill"></i> Zero-Knowledge</div>
                <div class="lp-badge" data-badge-delay="4"><i class="bi bi-database-lock"></i> Local-First</div>
                <div class="lp-badge" data-badge-delay="5"><i class="bi bi-cloud-check"></i> Spring Boot 3.2</div>
            </div>
        </section>




        <!-- Footer -->
        <footer class="lp-footer">
            © 2026 RevPassword Manager · All rights reserved ·
            <a th:href="@{/auth/login}" style="opacity:0.6;text-decoration:none;">Login</a>
        </footer>

    </div><!-- /lp-page -->

    <!-- Floating FAB -->
    <button class="lp-fab" id="lpFab" title="Generate random password">+</button>
    <div class="lp-fab-toast" id="lpFabToast">
        <span id="lpFabPwd"></span>
        <button class="lp-fab-toast-copy" id="lpFabCopy" title="Copy">📋</button>
    </div>

    <!-- Signup Modal -->
    <div class="lp-modal-overlay" id="lpModal">
        <div class="lp-modal" style="position:relative;">
            <button class="lp-modal-close" onclick="closeModal()">✕</button>
            <h2 style="font-size:1.6rem;font-weight:900;margin-bottom:0.3rem;">Create Your Vault</h2>
            <p style="opacity:0.5;font-size:0.88rem;margin-bottom:1.8rem;">Free forever. No credit card needed.</p>

            <form id="lpSignupForm" th:action="@{/auth/register}" method="get" onsubmit="return validateModal(event)">
                <div class="lp-form-group">
                    <label class="lp-form-label">Email Address</label>
                    <input type="text" class="lp-form-input" id="modalEmail" placeholder="you@example.com"
                        autocomplete="off">
                    <div class="lp-form-err" id="modalEmailErr">Please enter a valid email address.</div>
                </div>
                <div class="lp-form-group">
                    <label class="lp-form-label">Master Password</label>
                    <input type="password" class="lp-form-input" id="modalPwd" placeholder="Create a strong password"
                        oninput="updateModalStrength(this.value)">
                    <div class="lp-modal-strength">
                        <div class="lp-modal-strength-bar" id="modalStrengthBar"></div>
                    </div>
                    <div class="lp-modal-strength-text" id="modalStrengthText"></div>
                    <div class="lp-form-err" id="modalPwdErr">Password must be at least 8 characters with uppercase,
                        number, and symbol.</div>
                </div>
                <div class="lp-form-group">
                    <label class="lp-form-label">Confirm Password</label>
                    <input type="password" class="lp-form-input" id="modalConfirm"
                        placeholder="Repeat your master password">
                    <div class="lp-form-err" id="modalConfirmErr">Passwords do not match.</div>
                </div>
                <button type="submit" class="lp-modal-submit">🔐 Create My Vault</button>
            </form>
            <p style="text-align:center;font-size:0.8rem;margin-top:1rem;opacity:0.4;">
                Already have an account? <a th:href="@{/auth/login}"
                    style="text-decoration:none;font-weight:700;">Login</a>
            </p>
        </div>
    </div>

    <!-- Bootstrap JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>

    <script>
        /* ── 0. Theme init ── */
        (function () {
            const t = localStorage.getItem('theme') || 'light';
            document.documentElement.setAttribute('data-bs-theme', t);
        })();

        const lpThemeBtn = document.getElementById('lpThemeBtn');
        const lpThemeIcon = document.getElementById('lpThemeIcon');
        const lpThemeLabel = document.getElementById('lpThemeLabel');
        function setLpThemeIcon(t) {
            lpThemeIcon.className = t === 'dark' ? 'bi bi-moon-stars-fill' : 'bi bi-sun-fill';
            if (lpThemeLabel) lpThemeLabel.textContent = t === 'dark' ? 'Dark' : 'Light';
        }
        setLpThemeIcon(localStorage.getItem('theme') || 'light');
        lpThemeBtn.addEventListener('click', () => {
            const cur = document.documentElement.getAttribute('data-bs-theme') || 'light';
            const next = cur === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-bs-theme', next);
            localStorage.setItem('theme', next);
            setLpThemeIcon(next);
        });

        /* ── 1. Typing animation ── */
        const phrases = [
            'Secure Your Digital Life.',
            'AES-256 Encrypted Vault.',
            'Zero-Knowledge. Total Privacy.',
            'Your Passwords. Your Control.'
        ];
        let phraseIdx = 0, charIdx = 0, deleting = false;
        const typingEl = document.getElementById('heroTyping');
        function type() {
            const phrase = phrases[phraseIdx];
            if (!deleting) {
                typingEl.textContent = phrase.slice(0, ++charIdx);
                if (charIdx === phrase.length) { deleting = true; setTimeout(type, 1800); return; }
            } else {
                typingEl.textContent = phrase.slice(0, --charIdx);
                if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
            }
            setTimeout(type, deleting ? 45 : 75);
        }
        type();

        /* ── 2. Strength meter (scroll-triggered) ── */
        const levels = [
            { w: '18%', bg: '#ef4444', label: '⚠ Weak', pwd: 'p@ssword', delay: 0 },
            { w: '36%', bg: '#f97316', label: '◑ Fair', pwd: 'P@ssword1', delay: 400 },
            { w: '55%', bg: '#eab308', label: '◕ Good', pwd: 'P@ssw0rd!2xZ', delay: 800 },
            { w: '75%', bg: '#84cc16', label: '✦ Strong', pwd: 'Tr0ub4d0r&B4t3ry!', delay: 1200 },
            { w: '100%', bg: '#22c55e', label: '★ Very Strong', pwd: 'Z#9kQv!3mLpR$7wN@2', delay: 1600 },
        ];
        let strengthDone = false;
        function animateStrength() {
            if (strengthDone) return;
            strengthDone = true;
            const bar = document.getElementById('strengthBar');
            const lbl = document.getElementById('strengthLabel');
            const pwd = document.getElementById('strengthPwdDisplay');
            const checks = document.querySelectorAll('.lp-check-pill');
            let i = 0;
            function step() {
                if (i >= levels.length) return;
                const lv = levels[i];
                setTimeout(() => {
                    bar.style.width = lv.w;
                    bar.style.background = lv.bg;
                    lbl.textContent = lv.label;
                    lbl.style.color = lv.bg;
                    pwd.textContent = lv.pwd;
                    if (checks[i]) { checks[i].classList.add('active'); checks[i].querySelector('i').style.color = lv.bg; }
                    i++; step();
                }, i === 0 ? 300 : 700);
            }
            step();
        }

        /* ── 5. Security Badges (IntersectionObserver) ── */
        function observeOnce(selector, cb, threshold = 0.25) {
            const obs = new IntersectionObserver((entries, o) => {
                entries.forEach(e => { if (e.isIntersecting) { cb(e.target); o.unobserve(e.target); } });
            }, { threshold });
            document.querySelectorAll(selector).forEach(el => obs.observe(el));
        }
        observeOnce('#strengthSection', animateStrength, 0.3);

        observeOnce('[data-badge-delay]', el => {
            setTimeout(() => el.classList.add('visible'), +el.dataset.badgeDelay * 180);
        });

        /* ── 8. Stats CountUp ── */
        observeOnce('.lp-stat-card', el => {
            el.classList.add('visible');
            const target = +el.dataset.target;
            const suffix = el.dataset.suffix || '';
            const numEl = el.querySelector('.lp-stat-num');
            const duration = 1600;
            const start = performance.now();
            function tick(now) {
                const p = Math.min((now - start) / duration, 1);
                const ease = 1 - Math.pow(1 - p, 3);
                const val = Math.round(ease * target);
                numEl.textContent = (target >= 1000 ? (val / 1000).toFixed(0) + 'K' : val) + suffix;
                if (p < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
        }, 0.4);

        /* ── 4. Floating FAB ── */
        const fab = document.getElementById('lpFab');
        const fabToast = document.getElementById('lpFabToast');
        const fabPwd = document.getElementById('lpFabPwd');
        const fabCopy = document.getElementById('lpFabCopy');
        let fabTimer = null;
        const pwdChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+';
        function genPwd(len = 18) {
            const arr = new Uint32Array(len);
            crypto.getRandomValues(arr);
            return Array.from(arr, n => pwdChars[n % pwdChars.length]).join('');
        }
        fab.addEventListener('click', () => {
            const p = genPwd();
            fabPwd.textContent = p;
            fabToast.classList.add('show');
            clearTimeout(fabTimer);
            fabTimer = setTimeout(() => fabToast.classList.remove('show'), 4500);
        });
        fabCopy.addEventListener('click', () => {
            navigator.clipboard.writeText(fabPwd.textContent).then(() => {
                fabCopy.textContent = '✅';
                setTimeout(() => fabCopy.textContent = '📋', 1500);
            });
        });

        /* ── 6. Modal ── */
        function openModal() {
            document.getElementById('lpModal').classList.add('open');
            document.body.style.overflow = 'hidden';
        }
        function closeModal() {
            document.getElementById('lpModal').classList.remove('open');
            document.body.style.overflow = '';
        }
        document.getElementById('lpModal').addEventListener('click', e => {
            if (e.target === document.getElementById('lpModal')) closeModal();
        });

        function updateModalStrength(val) {
            const bar = document.getElementById('modalStrengthBar');
            const txt = document.getElementById('modalStrengthText');
            let score = 0;
            if (val.length >= 8) score++;
            if (val.length >= 12) score++;
            if (/[A-Z]/.test(val)) score++;
            if (/[0-9]/.test(val)) score++;
            if (/[^A-Za-z0-9]/.test(val)) score++;
            const levels = [
                { w: '0%', bg: 'transparent', lbl: '' },
                { w: '25%', bg: '#ef4444', lbl: 'Weak' },
                { w: '50%', bg: '#f97316', lbl: 'Fair' },
                { w: '75%', bg: '#eab308', lbl: 'Good' },
                { w: '90%', bg: '#84cc16', lbl: 'Strong' },
                { w: '100%', bg: '#22c55e', lbl: 'Very Strong' },
            ];
            const lv = levels[Math.min(score, 5)];
            bar.style.width = lv.w; bar.style.background = lv.bg;
            txt.textContent = lv.lbl; txt.style.color = lv.bg;
        }

        function validateModal(e) {
            e.preventDefault();
            let ok = true;
            const email = document.getElementById('modalEmail').value.trim();
            const pwd = document.getElementById('modalPwd').value;
            const conf = document.getElementById('modalConfirm').value;

            const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
            document.getElementById('modalEmail').classList.toggle('lp-err', !emailOk);
            document.getElementById('modalEmailErr').classList.toggle('show', !emailOk);
            if (!emailOk) ok = false;

            const pwdOk = pwd.length >= 8 && /[A-Z]/.test(pwd) && /[0-9]/.test(pwd) && /[^A-Za-z0-9]/.test(pwd);
            document.getElementById('modalPwd').classList.toggle('lp-err', !pwdOk);
            document.getElementById('modalPwdErr').classList.toggle('show', !pwdOk);
            if (!pwdOk) ok = false;

            const confOk = pwd === conf && conf.length > 0;
            document.getElementById('modalConfirm').classList.toggle('lp-err', !confOk);
            document.getElementById('modalConfirmErr').classList.toggle('show', !confOk);
            if (!confOk) ok = false;

            if (ok) window.location.href = document.getElementById('lpSignupForm').action;
            return false;
        }
    </script>

</body>

</html>
```

## `src\main\java\com\passmanager\PasswordManagerApplication.java`

*Language: java | Lines: 14 | Size: 351 B*

```java
package com.passmanager;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class PasswordManagerApplication {
    public static void main(String[] args) {


        SpringApplication.run(PasswordManagerApplication.class, args);
    }
}

```

## `src\main\resources\static\css\style.css`

*Language: css | Lines: 2305 | Size: 65.4 KB*

```css
    /* SecureVault Custom Styles */
    body {
        font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
        transition: background-color 0.3s ease;
    }

    .hover-card {
        transition: transform 0.2s, box-shadow 0.2s;
    }

    .hover-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, .12) !important;
    }

    .font-monospace {
        font-family: 'Courier New', Courier, monospace;
        letter-spacing: 0.05em;
    }

    /* Navbar active state */
    .navbar-nav .nav-link {
        transition: 0.2s ease;
    }

    .navbar-nav .nav-link:hover {
        color: var(--bs-primary) !important;
    }

    /* Card rounded */
    .card {
        border-radius: 12px !important;
    }

    /* Form controls */
    .form-control:focus,
    .form-select:focus {
        border-color: var(--bs-primary);
        box-shadow: 0 0 0 0.2rem rgba(var(--bs-primary-rgb), 0.25);
    }

    /* Password field */
    .input-group .form-control {
        z-index: 0;
    }

    /* Badge pills */
    .badge.rounded-pill {
        font-size: 0.75rem;
        padding: 0.4em 0.85em;
    }

    /* User Avatar Icon — Navbar (small) */
    .user-avatar-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        font-size: 0.95rem;
        background: #2d4a53;
        color: #ffffff;
        border: 1.5px solid rgba(255, 255, 255, 0.3);
        transition: all 0.3s ease;
    }

    .user-avatar-icon:hover {
        transform: scale(1.1);
        box-shadow: 0 0 10px rgba(45, 74, 83, 0.4);
    }

    .user-avatar-icon img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
    }

    [data-bs-theme="dark"] .user-avatar-icon {
        background: linear-gradient(135deg, #0a0a0a, #33000c);
        color: #c44569;
        border: 1.5px solid rgba(109, 0, 26, 0.4);
        box-shadow: 0 0 8px rgba(109, 0, 26, 0.15);
    }

    [data-bs-theme="dark"] .user-avatar-icon:hover {
        box-shadow: 0 0 15px rgba(109, 0, 26, 0.3);
    }

    /* User Avatar Icon — Profile Page (large) */
    .user-avatar-profile {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100px;
        height: 100px;
        font-size: 3rem;
        background: #2d4a53;
        color: #ffffff;
        transition: all 0.4s ease;
    }

    .user-avatar-profile:hover {
        transform: scale(1.05);
        box-shadow: 0 8px 25px rgba(45, 74, 83, 0.3);
    }

    .user-avatar-profile img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
    }

    [data-bs-theme="dark"] .user-avatar-profile {
        background: linear-gradient(135deg, #0a0a0a, #33000c);
        color: #c44569;
        border-color: rgba(109, 0, 26, 0.3) !important;
        box-shadow: 0 0 20px rgba(109, 0, 26, 0.15);
    }

    [data-bs-theme="dark"] .user-avatar-profile:hover {
        box-shadow: 0 0 30px rgba(109, 0, 26, 0.25);
    }

    /* Alert styling */
    .alert {
        border-radius: 10px;
    }

    /* Table hover */
    .table-hover tbody tr:hover {
        background-color: rgba(var(--bs-primary-rgb), 0.05);
    }

    /* Scrollbar */
    ::-webkit-scrollbar {
        width: 6px;
    }

    ::-webkit-scrollbar-track {
        background: #f1f1f1;
    }

    ::-webkit-scrollbar-thumb {
        background: #c1c1c1;
        border-radius: 3px;
    }

    ::-webkit-scrollbar-thumb:hover {
        background: #a8a8a8;
    }

    /* Custom switch colors */
    .form-check-input:checked {
        background-color: var(--bs-primary);
        border-color: var(--bs-primary);
    }

    /* Light Mode - iDraft Inspired Professional Aesthetic */
    [data-bs-theme="light"] {
        --bs-primary: #1c1c1c;
        --bs-primary-rgb: 28, 28, 28;
        --bs-info: #e3e5e8;
        --bs-warning: #f2f2f2;
        --bs-body-bg: #eef1f5;
        --bs-body-color: #1a1a1a;
    }

    [data-bs-theme="light"] body {
        background: radial-gradient(circle at -10% -10%, #ffffff 0%, #ebedf0 40%, #e0e5eb 100%);
        background-attachment: fixed;
    }

    [data-bs-theme="light"] .card {
        background-color: rgba(255, 255, 255, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.7) !important;
        border-radius: 24px !important;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.04) !important;
        backdrop-filter: blur(10px);
    }

    [data-bs-theme="light"] .bg-light {
        background-color: rgba(255, 255, 255, 0.6) !important;
    }

    [data-bs-theme="light"] .navbar {
        background-color: rgba(255, 255, 255, 0.85) !important;
        backdrop-filter: blur(15px);
        -webkit-backdrop-filter: blur(15px);
        border-bottom: 1px solid rgba(255, 255, 255, 0.6);
        box-shadow: 0 4px 30px rgba(0, 0, 0, 0.03);
    }

    [data-bs-theme="light"] .navbar .navbar-brand i {
        color: var(--bs-primary) !important;
    }

    [data-bs-theme="light"] .navbar .navbar-brand,
    [data-bs-theme="light"] .navbar .nav-link {
        color: #1c1c1c !important;
        font-weight: 500;
    }

    [data-bs-theme="light"] .navbar-toggler-icon {
        filter: invert(0.8);
    }

    [data-bs-theme="light"] .btn-primary {
        background-color: #1c1c1c;
        border-color: #1c1c1c;
        color: #ffffff;
        border-radius: 30px;
        padding: 0.5rem 1.25rem;
    }

    [data-bs-theme="light"] .btn-primary:hover {
        background-color: #333333;
        border-color: #333333;
        color: #ffffff;
        box-shadow: 0 8px 20px rgba(28, 28, 28, 0.2);
    }

    [data-bs-theme="light"] .btn-outline-primary {
        color: #1c1c1c;
        border-color: #1c1c1c;
        border-radius: 30px;
    }

    [data-bs-theme="light"] .btn-outline-primary:hover {
        background-color: #1c1c1c;
        color: #ffffff;
    }

    [data-bs-theme="light"] .dashboard-banner {
        background: #1c1c1c !important;
        border: 1px solid #2a2a2a !important;
        border-radius: 24px !important;
        box-shadow: 0 15px 35px rgba(28, 28, 28, 0.15) !important;
    }

    [data-bs-theme="light"] .dashboard-banner h2,
    [data-bs-theme="light"] .dashboard-banner h3,
    [data-bs-theme="light"] .dashboard-banner h6,
    [data-bs-theme="light"] .dashboard-banner p,
    [data-bs-theme="light"] .dashboard-banner i {
        color: #ffffff !important;
    }

    /* Dark Mode - Black & Burgundy Theme */
    [data-bs-theme="dark"] {
        --bs-body-bg: #000000;
        --bs-body-color: #f1f1f1;
        --bs-primary: #6d001a;
        --bs-primary-rgb: 109, 0, 26;
        --bs-light: #0a0a0a;
        --bs-light-rgb: 10, 10, 10;
        --bs-border-color: #222222;
        --bs-secondary-bg: #111111;
    }

    [data-bs-theme="dark"] .bg-light {
        background-color: #050505 !important;
    }

    [data-bs-theme="dark"] .card {
        background-color: rgba(10, 10, 10, 0.8);
        border: 1px solid rgba(109, 0, 26, 0.4) !important;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5) !important;
        backdrop-filter: blur(12px);
    }

    [data-bs-theme="dark"] .bg-white {
        background-color: #1a1a1a !important;
        color: #f1f1f1 !important;
    }

    [data-bs-theme="dark"] .text-dark {
        color: #f1f1f1 !important;
    }

    [data-bs-theme="dark"] .text-muted {
        color: #aaaaaa !important;
    }

    [data-bs-theme="dark"] .table {
        --bs-table-bg: transparent;
        --bs-table-color: #f1f1f1;
        --bs-table-hover-color: #f1f1f1;
    }

    [data-bs-theme="dark"] .table-light th {
        background-color: #1a1a1a;
        color: #ffffff;
        border-bottom: 1px solid #333333;
    }

    [data-bs-theme="dark"] .navbar {
        background-color: rgba(0, 0, 0, 0.85) !important;
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border-bottom: 1px solid rgba(109, 0, 26, 0.35);
    }

    [data-bs-theme="dark"] .navbar .nav-link,
    [data-bs-theme="dark"] .navbar .navbar-brand {
        color: #ffffff !important;
    }

    [data-bs-theme="dark"] .navbar-toggler-icon {
        filter: invert(1);
    }

    [data-bs-theme="dark"] .btn-primary {
        background-color: var(--bs-primary);
        border-color: var(--bs-primary);
        color: #ffffff;
    }

    [data-bs-theme="dark"] .btn-primary:hover {
        background-color: #4a0012;
        border-color: #4a0012;
    }

    [data-bs-theme="dark"] .btn-outline-primary {
        color: #c44569;
        border-color: var(--bs-primary);
    }

    [data-bs-theme="dark"] .btn-outline-primary:hover {
        background-color: var(--bs-primary);
        color: #ffffff;
    }

    [data-bs-theme="dark"] .text-primary {
        color: #c44569 !important;
    }

    [data-bs-theme="dark"] .bg-primary.bg-opacity-10 {
        background-color: rgba(109, 0, 26, 0.15) !important;
    }

    [data-bs-theme="dark"] .form-control,
    [data-bs-theme="dark"] .form-select,
    [data-bs-theme="dark"] .input-group-text {
        background-color: #1a1a1a;
        color: #f1f1f1;
        border-color: #333333;
    }

    [data-bs-theme="dark"] .form-control:focus,
    [data-bs-theme="dark"] .form-select:focus {
        background-color: #222222;
        color: #ffffff;
        border-color: var(--bs-primary);
    }

    [data-bs-theme="dark"] .modal-content {
        background-color: #1a1a1a;
        border: 1px solid #333333;
    }

    [data-bs-theme="dark"] .dropdown-menu {
        background-color: #1a1a1a;
        border: 1px solid #333333 !important;
    }

    [data-bs-theme="dark"] .dropdown-item {
        color: #f1f1f1;
    }

    [data-bs-theme="dark"] .dropdown-item:hover {
        background-color: #2a2a2a;
        color: #ffffff;
    }

    [data-bs-theme="dark"] .dropdown-divider {
        border-color: #333333;
    }

    [data-bs-theme="dark"] .dashboard-banner {
        background: linear-gradient(135deg, #2a000a 0%, #110004 50%, #000000 100%) !important;
        border: 1px solid #38000d !important;
    }

    [data-bs-theme="dark"] .dashboard-banner h2,
    [data-bs-theme="dark"] .dashboard-banner h3,
    [data-bs-theme="dark"] .dashboard-banner h6,
    [data-bs-theme="dark"] .dashboard-banner p,
    [data-bs-theme="dark"] .dashboard-banner i {
        color: #c44569 !important;
    }

    /* Glassy Shiny Hover Effect for Buttons */
    .btn-glass-shiny {
        position: relative;
        overflow: hidden;
        transition: all 0.3s ease;
        z-index: 1;
    }

    .btn-glass-shiny::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 50%;
        height: 100%;
        background: linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.4) 50%, rgba(255, 255, 255, 0) 100%);
        transform: skewX(-25deg);
        transition: all 0.5s ease;
        z-index: -1;
    }

    .btn-glass-shiny:hover::before {
        left: 200%;
    }

    .btn-glass-shiny:hover {
        box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
        transform: translateY(-2px);
    }

    [data-bs-theme="dark"] .btn-glass-shiny::before {
        background: linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.15) 50%, rgba(255, 255, 255, 0) 100%);
    }

    /* Glassmorphism Design System */
    .glass-bg {
        background: radial-gradient(circle at -10% -10%, #ffffff 0%, #ebedf0 40%, #e0e5eb 100%);
        background-attachment: fixed;
        position: relative;
    }

    [data-bs-theme="light"] .glass-bg {
        background: radial-gradient(circle at -10% -10%, #ffffff 0%, #ebedf0 40%, #e0e5eb 100%);
    }

    [data-bs-theme="dark"] .glass-bg {
        background: linear-gradient(135deg, #050505 0%, #150005 100%);
    }

    /* Glass Background Orbs */
    .glass-bg::before,
    .glass-bg::after {
        content: '';
        position: fixed;
        border-radius: 50%;
        z-index: -1;
        filter: blur(80px);
        pointer-events: none;
        transition: all 0.5s ease;
    }

    /* Light Theme Orbs */
    [data-bs-theme="light"] .glass-bg::before {
        width: 40vw;
        height: 40vw;
        background: rgba(28, 28, 28, 0.05);
        top: -10vw;
        right: -10vw;
    }

    [data-bs-theme="light"] .glass-bg::after {
        width: 50vw;
        height: 50vw;
        background: rgba(255, 255, 255, 0.8);
        bottom: -15vw;
        left: -15vw;
    }

    /* Dark Theme Orbs (Red & Black aesthetic) */
    [data-bs-theme="dark"] .glass-bg::before {
        width: 45vw;
        height: 45vw;
        background: rgba(255, 0, 60, 0.12);
        /* Bright Red Accent */
        top: -10vw;
        right: -10vw;
    }

    [data-bs-theme="dark"] .glass-bg::after {
        width: 55vw;
        height: 55vw;
        background: rgba(55, 10, 19, 0.5);
        /* #370a13 Burgundy Base */
        bottom: -15vw;
        left: -15vw;
    }

    /* The Glass Card */
    .glass-card {
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.88) 100%);
        backdrop-filter: blur(25px);
        -webkit-backdrop-filter: blur(25px);
        border: 1px solid rgba(255, 255, 255, 0.4) !important;
        border-top: 1px solid rgba(255, 255, 255, 0.6) !important;
        border-left: 1px solid rgba(255, 255, 255, 0.6) !important;
        box-shadow: 0 15px 45px 0 rgba(0, 0, 0, 0.1) !important;
        border-radius: 20px !important;
        position: relative;
        z-index: 1;
    }

    [data-bs-theme="dark"] .glass-card {
        background: linear-gradient(135deg, rgba(20, 10, 12, 0.94) 0%, rgba(10, 5, 6, 0.92) 100%);
        border: 1px solid rgba(109, 0, 26, 0.2) !important;
        border-top: 1px solid rgba(139, 0, 36, 0.3) !important;
        border-left: 1px solid rgba(139, 0, 36, 0.3) !important;
        box-shadow: 0 12px 40px 0 rgba(0, 0, 0, 0.8) !important;
    }

    .dropdown-menu.glass-card {
        position: absolute !important;
    }

    .dashboard-vault-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
        gap: 1.5rem;
    }

    .vault-card-horizontal {
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.03) 100%);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-top: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 16px;
        padding: 1.5rem;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
    }

    .vault-card-horizontal:hover {
        transform: translateY(-5px);
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(var(--bs-primary-rgb), 0.3);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }

    .vault-card-icon-circle {
        width: 54px;
        height: 54px;
        border-radius: 50%;
        background: rgba(var(--bs-warning-rgb), 0.1);
        color: var(--bs-warning);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        border: 2px solid rgba(var(--bs-warning-rgb), 0.2);
        margin-right: 1rem;
    }

    .vault-card-category-badge {
        display: inline-block;
        padding: 4px 12px;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.15);
        color: #fff;
        font-weight: 800;
        font-size: 0.65rem;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-top: 1rem;
    }

    .vault-card-actions {
        display: flex;
        gap: 0.75rem;
        margin-top: 1.5rem;
        border-top: 1px solid rgba(255, 255, 255, 0.05);
        padding-top: 1rem;
    }

    .btn-vault-view {
        flex-grow: 1;
        background: transparent;
        border: 1px solid rgba(var(--bs-primary-rgb), 0.4);
        color: var(--bs-primary);
        border-radius: 8px;
        padding: 8px;
        font-weight: 600;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        transition: all 0.2s;
    }

    .btn-vault-view:hover {
        background: rgba(var(--bs-primary-rgb), 0.1);
        border-color: var(--bs-primary);
        color: white;
    }

    .btn-vault-edit {
        width: 42px;
        height: 42px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: rgba(255, 255, 255, 0.5);
        transition: all 0.2s;
    }

    .btn-vault-edit:hover {
        background: rgba(255, 255, 255, 0.1);
        color: white;
        border-color: rgba(255, 255, 255, 0.3);
    }

    .glass-input {
        background: rgba(255, 255, 255, 0.7) !important;
        border: 1px solid rgba(255, 255, 255, 0.3) !important;
        border-radius: 12px !important;
        padding: 12px 16px !important;
        transition: all 0.3s ease !important;
    }

    [data-bs-theme="dark"] .glass-input {
        background: rgba(30, 30, 30, 0.5) !important;
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
        color: #fff !important;
    }

    .glass-input {
        padding-right: 45px !important;
        /* Space for the eye icon */
    }

    .glass-input:focus {
        background: rgba(255, 255, 255, 1) !important;
        box-shadow: 0 0 15px rgba(43, 43, 43, 0.2) !important;
        transform: translateY(-1px);
    }

    [data-bs-theme="dark"] .glass-input:focus {
        background: rgba(20, 20, 20, 0.8) !important;
        box-shadow: 0 0 15px rgba(109, 0, 26, 0.3) !important;
    }

    .password-toggle-btn {
        opacity: 1;
        transition: opacity 0.3s ease, color 0.3s ease;
        font-size: 1.15rem;
        color: #5d6d6e !important;
    }

    .password-toggle-btn:hover {
        opacity: 1 !important;
        color: #2c3536 !important;
    }

    [data-bs-theme="dark"] .password-toggle-btn {
        color: #b3002b !important;
        opacity: 1;
    }

    [data-bs-theme="dark"] .password-toggle-btn:hover {
        color: #6d001a !important;
    }

    /* Split Layout & Feature Highlights */
    .login-split-container {
        height: 100vh;
        display: flex;
        overflow: hidden;
    }

    .login-info-panel {
        flex: 1;
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 100%);
        backdrop-filter: blur(25px);
        -webkit-backdrop-filter: blur(25px);
        border-right: 1px solid rgba(255, 255, 255, 0.3);
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 4% 8% 3% 8%;
        color: var(--bs-body-color);
        position: relative;
        overflow: hidden;
    }

    [data-bs-theme="dark"] .login-info-panel {
        background: linear-gradient(135deg, rgba(20, 0, 5, 0.85) 0%, rgba(5, 0, 1, 0.7) 100%);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border-right: 1px solid rgba(109, 0, 26, 0.15);
        color: white;
    }

    .login-form-panel {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 6rem 2rem 2rem 2rem;
        /* Increased top padding to move card down */
        position: relative;
        background: transparent;
    }

    .text-premium-gradient {
        background: linear-gradient(90deg, #1a1a1a, #4a4a4a, #1a1a1a);
        background-size: 200% auto;
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: shine-premium 4s linear infinite;
        text-shadow: 0 0 15px rgba(43, 43, 43, 0.4);
        font-weight: 900;
    }

    [data-bs-theme="dark"] .text-premium-gradient {
        background: linear-gradient(90deg, #ff4c6a, #ff99ac, #ff4c6a);
        background-size: 200% auto;
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        text-shadow: 0 0 15px rgba(255, 76, 106, 0.4);
    }

    @keyframes shine-premium {
        0% {
            background-position: -200% center;
        }

        100% {
            background-position: 200% center;
        }
    }

    /* Shining Burgundy Effect for Dark Mode */
    [data-bs-theme="dark"] .text-shining-burgundy {
        background: linear-gradient(90deg, #4a0012, #b3002b, #4a0012);
        background-size: 200% auto;
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: shine-burgundy 4s linear infinite;
        text-shadow: 0 0 15px rgba(109, 0, 26, 0.4);
        font-weight: 900;
    }

    @keyframes shine-burgundy {
        0% {
            background-position: -200% center;
        }

        100% {
            background-position: 200% center;
        }
    }

    /* Custom login page text visibility fix */
    .login-text-dynamic {
        color: #1a1a1a !important;
        /* Charcoal for Light Mode */
        opacity: 0.8 !important;
        /* Matches text-opacity-75 */
    }

    [data-bs-theme="dark"] .login-text-dynamic {
        color: #ffffff !important;
        /* White for Dark Mode */
        opacity: 0.9 !important;
    }

    /* Inline 3D Logo Icon */
    .login-logo-inline {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 70px;
        height: 70px;
        border-radius: 20px;
        font-size: 2rem;
        background: linear-gradient(135deg, #1a1a1a, #2b2b2b);
        color: #f5f5f5;
        box-shadow:
            0 12px 25px rgba(26, 26, 26, 0.5),
            0 0 20px rgba(74, 74, 74, 0.15),
            inset 0 -3px 6px rgba(0, 0, 0, 0.3);
        border: 1.5px solid rgba(74, 74, 74, 0.25);
        transition: all 0.5s ease;
        transform: perspective(600px) rotateY(-5deg) rotateX(5deg);
        flex-shrink: 0;
    }

    .login-logo-inline:hover {
        transform: perspective(600px) rotateY(0) rotateX(0) scale(1.1);
        box-shadow:
            0 15px 35px rgba(26, 26, 26, 0.6),
            0 0 30px rgba(74, 74, 74, 0.3),
            inset 0 -3px 6px rgba(0, 0, 0, 0.3);
    }

    [data-bs-theme="dark"] .login-logo-inline {
        background: linear-gradient(135deg, #0a0a0a, #33000c);
        color: #c44569;
        box-shadow:
            0 12px 25px rgba(0, 0, 0, 0.6),
            0 0 20px rgba(109, 0, 26, 0.25),
            0 0 40px rgba(109, 0, 26, 0.08),
            inset 0 -3px 6px rgba(0, 0, 0, 0.4);
        border: 1.5px solid rgba(109, 0, 26, 0.3);
    }

    [data-bs-theme="dark"] .login-logo-inline:hover {
        box-shadow:
            0 15px 35px rgba(0, 0, 0, 0.7),
            0 0 35px rgba(109, 0, 26, 0.4),
            0 0 60px rgba(109, 0, 26, 0.12),
            inset 0 -3px 6px rgba(0, 0, 0, 0.4);
    }

    /* 3D Logo Styling */
    .login-logo-3d {
        width: 110px;
        height: 110px;
        margin-bottom: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 3.5rem;
        border-radius: 28px;
        transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        transform: perspective(800px) rotateY(-8deg) rotateX(8deg);
    }

    .login-logo-3d:hover {
        transform: perspective(800px) rotateY(0deg) rotateX(0deg) scale(1.08);
    }

    /* Light mode logo — professional charcoal glow */
    .login-logo-3d,
    .login-logo-3d.logo-light {
        background: linear-gradient(135deg, #1a1a1a, #2b2b2b);
        color: #f5f5f5;
        box-shadow:
            0 20px 40px rgba(26, 26, 26, 0.5),
            0 0 30px rgba(74, 74, 74, 0.15),
            inset 0 -4px 8px rgba(0, 0, 0, 0.3),
            inset 0 2px 4px rgba(74, 74, 74, 0.1);
        border: 2px solid rgba(74, 74, 74, 0.25);
    }

    .login-logo-3d:not(.logo-dark):hover {
        box-shadow:
            0 25px 50px rgba(26, 26, 26, 0.6),
            0 0 40px rgba(74, 74, 74, 0.3),
            inset 0 -4px 8px rgba(0, 0, 0, 0.3);
    }

    /* Dark mode logo — glowing burgundy & black */
    .login-logo-3d.logo-dark {
        background: linear-gradient(135deg, #0a0a0a, #33000c);
        color: #c44569;
        box-shadow:
            0 20px 40px rgba(0, 0, 0, 0.6),
            0 0 30px rgba(109, 0, 26, 0.25),
            0 0 60px rgba(109, 0, 26, 0.1),
            inset 0 -4px 8px rgba(0, 0, 0, 0.4),
            inset 0 2px 4px rgba(109, 0, 26, 0.1);
        border: 2px solid rgba(109, 0, 26, 0.3);
    }

    .login-logo-3d.logo-dark:hover {
        box-shadow:
            0 25px 50px rgba(0, 0, 0, 0.7),
            0 0 45px rgba(109, 0, 26, 0.4),
            0 0 80px rgba(109, 0, 26, 0.15),
            inset 0 -4px 8px rgba(0, 0, 0, 0.4);
    }

    [data-bs-theme="dark"] .login-logo-3d {
        background: linear-gradient(135deg, #0a0a0a, #33000c);
        color: #c44569;
        box-shadow:
            0 20px 40px rgba(0, 0, 0, 0.6),
            0 0 30px rgba(109, 0, 26, 0.25),
            0 0 60px rgba(109, 0, 26, 0.1),
            inset 0 -4px 8px rgba(0, 0, 0, 0.4),
            inset 0 2px 4px rgba(109, 0, 26, 0.1);
        border: 2px solid rgba(109, 0, 26, 0.3);
    }

    .feature-highlights {
        max-width: 500px;
    }

    .feature-item {
        display: flex;
        align-items: center;
        margin-bottom: 2rem;
        transition: all 0.3s ease;
    }

    .feature-item:hover {
        transform: translateX(10px);
    }

    .feature-icon {
        width: 60px;
        height: 60px;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        margin-right: 1.5rem;
        flex-shrink: 0;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    }

    .theme-toggle-wrapper {
        position: absolute;
        top: 1.5rem;
        right: 1.5rem;
        z-index: 1000;
        background: rgba(255, 255, 255, 0.1);
        padding: 0.5rem 1rem;
        border-radius: 50px;
        backdrop-filter: blur(5px);
        border: 1px solid rgba(255, 255, 255, 0.1);
    }

    [data-bs-theme="dark"] .theme-toggle-wrapper {
        background: rgba(0, 0, 0, 0.2);
        border: 1px solid rgba(255, 255, 255, 0.05);
    }

    @media (max-width: 991.98px) {
        .login-split-container {
            flex-direction: column;
            height: auto;
            overflow: visible;
        }

        .login-info-panel {
            padding: 4rem 2rem;
            flex: none;
        }

        .login-form-panel {
            padding: 5rem 1rem 3rem 1rem;
            flex: none;
        }
    }

    /* User Avatar Image on Login Form */
    .login-profile-avatar {
        width: 65px;
        height: 65px;
        border-radius: 50%;
        /* Standard placeholder using SVG data URI so it's never empty, plus fallback to local image */
        background-image: url('/images/avatar.jpg'), url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23ffffff"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>');
        background-color: rgba(255, 255, 255, 0.1);
        background-size: cover, 60%;
        background-repeat: no-repeat;
        background-position: center, center;
        border: 2.5px solid rgba(255, 255, 255, 0.4);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2),
            0 0 15px rgba(43, 43, 43, 0.4);
        transition: all 0.4s ease;
        position: relative;
        overflow: hidden;
    }

    .login-profile-avatar::after {
        content: '';
        position: absolute;
        inset: -3px;
        border-radius: 50%;
        border: 2px solid rgba(43, 43, 43, 0.8);
        opacity: 0;
        transform: scale(1.1);
        transition: all 0.4s ease;
    }

    .login-profile-avatar:hover {
        transform: translateY(-5px);
        box-shadow: 0 12px 25px rgba(0, 0, 0, 0.3),
            0 0 25px rgba(43, 43, 43, 0.6);
    }

    .login-profile-avatar:hover::after {
        opacity: 1;
        transform: scale(1);
    }

    /* Dark mode avatar styling */
    [data-bs-theme="dark"] .login-profile-avatar {
        border-color: rgba(109, 0, 26, 0.4);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5),
            0 0 15px rgba(109, 0, 26, 0.5);
    }

    [data-bs-theme="dark"] .login-profile-avatar::after {
        border-color: rgba(109, 0, 26, 0.8);
    }

    [data-bs-theme="dark"] .login-profile-avatar:hover {
        box-shadow: 0 12px 25px rgba(0, 0, 0, 0.6),
            0 0 30px rgba(109, 0, 26, 0.7);
    }

    .login-title {
        letter-spacing: 2px;
        text-transform: uppercase;
        color: #2c3536;
    }

    [data-bs-theme="dark"] .login-title {
        color: #fff;
    }

    /* ===== CSS SHIELD + LOCK LOGO ===== */
    .css-shield-logo {
        position: relative;
        width: 56px;
        height: 64px;
        flex-shrink: 0;
        margin-right: 16px;
        filter: drop-shadow(0 0 12px rgba(43, 43, 43, 0.5)) drop-shadow(0 0 30px rgba(43, 43, 43, 0.2));
        animation: logo-pulse 3s ease-in-out infinite;
    }

    /* Shield shape using SVG-like clip-path */
    .shield-body {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(26, 26, 26, 0.9) 0%, rgba(15, 15, 15, 0.95) 100%);
        clip-path: polygon(50% 0%, 100% 12%, 100% 60%, 50% 100%, 0% 60%, 0% 12%);
        border-radius: 4px;
    }

    /* Shield glowing border overlay */
    .shield-body::before {
        content: '';
        position: absolute;
        inset: 2px;
        clip-path: polygon(50% 2%, 98% 13%, 98% 59%, 50% 97%, 2% 59%, 2% 13%);
        background: transparent;
        border: none;
        box-shadow: inset 0 0 0 2px rgba(43, 43, 43, 0.6);
    }

    .shield-body::after {
        content: '';
        position: absolute;
        inset: 0;
        clip-path: polygon(50% 0%, 100% 12%, 100% 60%, 50% 100%, 0% 60%, 0% 12%);
        background: linear-gradient(180deg, rgba(43, 43, 43, 0.15) 0%, transparent 50%);
    }

    /* Shield border glow */
    .shield-border {
        position: absolute;
        inset: -2px;
        clip-path: polygon(50% 0%, 100% 12%, 100% 60%, 50% 100%, 0% 60%, 0% 12%);
        background: linear-gradient(180deg, rgba(43, 43, 43, 0.7) 0%, rgba(74, 74, 74, 0.3) 50%, rgba(43, 43, 43, 0.5) 100%);
        z-index: -1;
    }

    /* Lock body */
    .lock-body {
        position: absolute;
        top: 38%;
        left: 50%;
        transform: translateX(-50%);
        width: 20px;
        height: 16px;
        background: transparent;
        border: 2.5px solid rgba(43, 43, 43, 0.85);
        border-radius: 3px;
        box-shadow: 0 0 8px rgba(43, 43, 43, 0.5),
            inset 0 0 4px rgba(43, 43, 43, 0.15);
    }

    /* Lock shackle (the U-shape on top) */
    .lock-shackle {
        position: absolute;
        top: 22%;
        left: 50%;
        transform: translateX(-50%);
        width: 16px;
        height: 14px;
        border: 2.5px solid rgba(43, 43, 43, 0.85);
        border-bottom: none;
        border-radius: 10px 10px 0 0;
        box-shadow: 0 0 8px rgba(43, 43, 43, 0.5);
    }

    /* Keyhole */
    .lock-keyhole {
        position: absolute;
        top: 46%;
        left: 50%;
        transform: translateX(-50%);
        width: 5px;
        height: 5px;
        background: rgba(43, 43, 43, 0.9);
        border-radius: 50%;
        box-shadow: 0 0 6px rgba(43, 43, 43, 0.8);
    }

    .lock-keyhole::after {
        content: '';
        position: absolute;
        top: 4px;
        left: 50%;
        transform: translateX(-50%);
        width: 2.5px;
        height: 6px;
        background: rgba(74, 74, 74, 0.7);
        border-radius: 0 0 2px 2px;
    }

    /* Subtle inner circuit lines decoration */
    .shield-circuits {
        position: absolute;
        inset: 6px;
        clip-path: polygon(50% 4%, 96% 14%, 96% 58%, 50% 96%, 4% 58%, 4% 14%);
        opacity: 0.12;
        background:
            repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(43, 43, 43, 0.5) 4px, rgba(43, 43, 43, 0.5) 5px),
            repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(43, 43, 43, 0.5) 4px, rgba(43, 43, 43, 0.5) 5px);
    }

    /* Pulse animation */
    @keyframes logo-pulse {

        0%,
        100% {
            filter: drop-shadow(0 0 12px rgba(43, 43, 43, 0.5)) drop-shadow(0 0 30px rgba(43, 43, 43, 0.2));
        }

        50% {
            filter: drop-shadow(0 0 18px rgba(43, 43, 43, 0.7)) drop-shadow(0 0 40px rgba(43, 43, 43, 0.3));
        }
    }

    /* Hover effect */
    .css-shield-logo:hover {
        transform: scale(1.1);
        transition: transform 0.3s ease;
    }

    /* ===== DARK MODE: BURGUNDY NEON ===== */
    [data-bs-theme="dark"] .css-shield-logo {
        filter: drop-shadow(0 0 12px rgba(160, 0, 38, 0.6)) drop-shadow(0 0 30px rgba(109, 0, 26, 0.25));
        animation: logo-pulse-dark 3s ease-in-out infinite;
    }

    [data-bs-theme="dark"] .shield-body {
        background: linear-gradient(180deg, rgba(8, 0, 2, 0.95) 0%, rgba(3, 0, 1, 0.98) 100%);
    }

    [data-bs-theme="dark"] .shield-body::before {
        box-shadow: inset 0 0 0 2px rgba(160, 0, 38, 0.65);
    }

    [data-bs-theme="dark"] .shield-body::after {
        background: linear-gradient(180deg, rgba(160, 0, 38, 0.12) 0%, transparent 50%);
    }

    [data-bs-theme="dark"] .shield-border {
        background: linear-gradient(180deg, rgba(160, 0, 38, 0.75) 0%, rgba(109, 0, 26, 0.3) 50%, rgba(160, 0, 38, 0.55) 100%);
    }

    [data-bs-theme="dark"] .lock-body {
        border-color: rgba(200, 0, 48, 0.9);
        box-shadow: 0 0 8px rgba(160, 0, 38, 0.6),
            inset 0 0 4px rgba(160, 0, 38, 0.2);
    }

    [data-bs-theme="dark"] .lock-shackle {
        border-color: rgba(200, 0, 48, 0.9);
        box-shadow: 0 0 8px rgba(160, 0, 38, 0.6);
    }

    [data-bs-theme="dark"] .lock-keyhole {
        background: rgba(200, 0, 48, 0.95);
        box-shadow: 0 0 6px rgba(160, 0, 38, 0.9);
    }

    [data-bs-theme="dark"] .lock-keyhole::after {
        background: rgba(200, 0, 48, 0.8);
    }

    [data-bs-theme="dark"] .shield-circuits {
        opacity: 0.08;
        background:
            repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(160, 0, 38, 0.5) 4px, rgba(160, 0, 38, 0.5) 5px),
            repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(160, 0, 38, 0.5) 4px, rgba(160, 0, 38, 0.5) 5px);
    }

    @keyframes logo-pulse-dark {

        0%,
        100% {
            filter: drop-shadow(0 0 12px rgba(160, 0, 38, 0.6)) drop-shadow(0 0 30px rgba(109, 0, 26, 0.25));
        }

        50% {
            filter: drop-shadow(0 0 20px rgba(200, 0, 48, 0.85)) drop-shadow(0 0 45px rgba(109, 0, 26, 0.4));
        }
    }

    /* Horizontal Password Layout Additions */
    .strength-bar {
        transition: all 0.3s ease;
    }

    [data-bs-theme="dark"] .strength-bar.bg-secondary.bg-opacity-25 {
        background-color: rgba(255, 255, 255, 0.1) !important;
    }

    /* Density Graph Additions */
    .density-graph-container {
        padding-bottom: 2px;
    }

    .density-bar {
        flex: 1;
        width: 6px;
        transition: all 0.4s ease;
    }

    .density-bar.filled {
        box-shadow: 0 0 6px rgba(var(--bs-primary-rgb), 0.5);
    }

    .density-bar.filled-danger {
        box-shadow: 0 0 6px rgba(220, 53, 69, 0.6);
    }

    .density-bar.empty {
        opacity: 0.25;
    }

    [data-bs-theme="dark"] .density-bar.empty {
        background-color: rgba(255, 255, 255, 0.1) !important;
    }

    .icon-btn {
        transition: all 0.2s ease;
    }

    .hover-dark-icon:hover {
        color: var(--bs-primary) !important;
        background-color: rgba(var(--bs-primary-rgb), 0.1) !important;
    }

    .hover-danger-icon:hover {
        color: #dc3545 !important;
        background-color: rgba(220, 53, 69, 0.1) !important;
    }

    /* Sci-Fi Space Themed Profile Page */
    .scifi-profile-page,
    [data-bs-theme="light"] .scifi-profile-page,
    [data-bs-theme="dark"] .scifi-profile-page {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
        color: #e0e0e0;
    }

    [data-bs-theme="light"] .scifi-profile-page-wrapper {
        background-color: #ffffff !important;
    }

    [data-bs-theme="light"] .scifi-profile-page {
        color: #1c1c1c;
    }

    [data-bs-theme="dark"] .scifi-profile-page-wrapper {
        background-color: #000000 !important;
        background-image: radial-gradient(circle at 30% 20%, rgba(55, 10, 19, 0.6) 0%, transparent 60%);
        background-attachment: fixed;
    }

    [data-bs-theme="dark"] .scifi-profile-page {
        color: #f0f0f0;
    }

    /* Base Panel */
    .scifi-panel {
        border-radius: 4px;
        padding: 24px;
        margin-bottom: 30px;
        position: relative;
        backdrop-filter: blur(5px);
        transition: all 0.3s ease;
    }

    [data-bs-theme="light"] .scifi-panel {
        background-color: #ffffff;
        border: 1px solid #e0e0e0;
        box-shadow: 4px 4px 0px #1c1c1c;
    }

    [data-bs-theme="dark"] .scifi-panel {
        background-color: rgba(55, 10, 19, 0.3);
        /* #370a13 with opacity */
        border: 1px solid rgba(255, 69, 0, 0.2);
        box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
    }

    [data-bs-theme="dark"] .scifi-panel:hover {
        border-color: rgba(255, 69, 0, 0.6);
        box-shadow: 0 4px 40px rgba(255, 69, 0, 0.1);
    }

    /* Headers */
    .scifi-header {
        text-transform: uppercase;
        font-weight: 900;
        letter-spacing: 2px;
        font-size: 0.8rem;
        margin-bottom: 25px;
        display: flex;
        align-items: center;
    }

    [data-bs-theme="light"] .scifi-header {
        color: #1c1c1c;
        border-bottom: 2px solid #1c1c1c;
        padding-bottom: 8px;
    }

    [data-bs-theme="dark"] .scifi-header {
        color: #ff4500;
        border-bottom: 1px solid rgba(255, 69, 0, 0.3);
        padding-bottom: 8px;
        text-shadow: 0 0 5px rgba(255, 69, 0, 0.5);
    }

    /* Avatar / Profile Header */
    .scifi-avatar-glow {
        position: relative;
        width: 160px;
        height: 160px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    [data-bs-theme="light"] .scifi-avatar-glow {
        border: 3px solid #1c1c1c;
        box-shadow: 4px 4px 0px #1c1c1c;
        background: #f8f9fa;
    }

    [data-bs-theme="dark"] .scifi-avatar-glow {
        border: 2px solid #ff4500;
        box-shadow: 0 0 30px rgba(255, 69, 0, 0.4), inset 0 0 20px rgba(255, 69, 0, 0.4);
        background: #370a13;
    }

    .scifi-avatar-img {
        width: 140px;
        height: 140px;
        border-radius: 50%;
        object-fit: cover;
    }

    /* Data Blocks */
    .scifi-data-block {
        display: flex;
        flex-direction: column;
        margin-bottom: 20px;
    }

    .scifi-data-label {
        font-size: 0.7rem;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 5px;
    }

    [data-bs-theme="light"] .scifi-data-label {
        color: #6c757d;
    }

    [data-bs-theme="dark"] .scifi-data-label {
        color: rgba(255, 255, 255, 0.5);
    }

    .scifi-data-value {
        font-size: 1.5rem;
        font-weight: 700;
    }

    [data-bs-theme="light"] .scifi-data-value {
        color: #1c1c1c;
    }

    [data-bs-theme="dark"] .scifi-data-value {
        color: #ffffff;
        text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
    }

    /* Vertical Timeline */
    .scifi-timeline {
        position: relative;
        padding-left: 40px;
        margin-top: 30px;
    }

    .scifi-timeline::before {
        content: '';
        position: absolute;
        left: 15px;
        top: 0;
        bottom: 0;
        width: 2px;
    }

    [data-bs-theme="light"] .scifi-timeline::before {
        background-color: #1c1c1c;
    }

    [data-bs-theme="dark"] .scifi-timeline::before {
        background-color: rgba(255, 69, 0, 0.4);
    }

    .scifi-node {
        position: relative;
        margin-bottom: 40px;
    }

    .scifi-node::before {
        content: '';
        position: absolute;
        left: -30px;
        top: 5px;
        width: 12px;
        height: 12px;
        border-radius: 50%;
    }

    [data-bs-theme="light"] .scifi-node::before {
        background-color: #ffffff;
        border: 3px solid #1c1c1c;
    }

    [data-bs-theme="dark"] .scifi-node::before {
        background-color: #370a13;
        border: 2px solid #ff4500;
        box-shadow: 0 0 10px rgba(255, 69, 0, 0.8);
    }

    /* Category Readout */
    .scifi-category-list {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        gap: 15px;
    }

    .scifi-cat-item {
        border-left: 3px solid;
        padding-left: 10px;
    }

    [data-bs-theme="light"] .scifi-cat-item {
        border-color: #1c1c1c;
    }

    [data-bs-theme="dark"] .scifi-cat-item {
        border-color: #ff4500;
    }

    .scifi-cat-name {
        font-size: 0.8rem;
        font-weight: 600;
        text-transform: uppercase;
    }

    [data-bs-theme="light"] .scifi-cat-name {
        color: #1c1c1c;
    }

    [data-bs-theme="dark"] .scifi-cat-name {
        color: #ff4500;
    }

    /* Buttons */
    .scifi-btn {
        border: 1px solid;
        padding: 8px 20px;
        text-transform: uppercase;
        font-size: 0.8rem;
        font-weight: 600;
        letter-spacing: 1px;
        background: transparent;
        transition: all 0.3s;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
    }

    [data-bs-theme="light"] .scifi-btn {
        border-color: #1c1c1c;
        color: #1c1c1c;
    }

    [data-bs-theme="light"] .scifi-btn:hover {
        background: #1c1c1c;
        color: #ffffff;
        box-shadow: 3px 3px 0px rgba(0, 0, 0, 0.1);
    }

    [data-bs-theme="dark"] .scifi-btn {
        border-color: #ff4500;
        color: #ff4500;
        background: rgba(55, 10, 19, 0.5);
        box-shadow: 0 0 10px rgba(255, 69, 0, 0.2);
    }

    [data-bs-theme="dark"] .scifi-btn:hover {
        background: #ff4500;
        color: #ffffff;
        box-shadow: 0 0 20px rgba(255, 69, 0, 0.6);
    }

    /* Title text */
    .scifi-hero-title {
        font-size: 3.5rem;
        font-weight: 900;
        line-height: 1.1;
        text-transform: uppercase;
        margin-bottom: 2rem;
    }

    [data-bs-theme="light"] .scifi-hero-title {
        color: #1c1c1c;
    }

    [data-bs-theme="dark"] .scifi-hero-title {
        color: #ffffff;
        text-shadow: 0 0 20px rgba(255, 255, 255, 0.2);
    }

    /* Activity Bars */
    .scifi-activity-bars {
        display: flex;
        align-items: flex-end;
        height: 100px;
        gap: 4px;
        margin-top: 15px;
    }

    .scifi-bar {
        flex: 1;
        background: #e0e0e0;
        border-radius: 2px 2px 0 0;
    }

    [data-bs-theme="light"] .scifi-bar {
        background: #1c1c1c;
    }

    [data-bs-theme="dark"] .scifi-bar {
        background: #ff4500;
        box-shadow: 0 0 8px rgba(255, 69, 0, 0.6);
    }

    /* Utility Glow */
    [data-bs-theme="dark"] .text-glow {
        color: #ff4500 !important;
        text-shadow: 0 0 8px rgba(255, 69, 0, 0.6);
    }

    /* Light mode azure override (#14191a) */
    [data-bs-theme="light"] .scifi-profile-page,
    [data-bs-theme="light"] .scifi-header,
    [data-bs-theme="light"] .scifi-data-value,
    [data-bs-theme="light"] .scifi-cat-name,
    [data-bs-theme="light"] .scifi-btn,
    [data-bs-theme="light"] .scifi-hero-title {
        color: #14191a;
    }

    [data-bs-theme="light"] .scifi-panel,
    [data-bs-theme="light"] .scifi-avatar-glow {
        box-shadow: 4px 4px 0px #14191a;
    }

    [data-bs-theme="light"] .scifi-header {
        border-bottom: 2px solid #14191a;
    }

    [data-bs-theme="light"] .scifi-avatar-glow,
    [data-bs-theme="light"] .scifi-node::before {
        border-color: #14191a;
    }

    [data-bs-theme="light"] .scifi-cat-item,
    [data-bs-theme="light"] .scifi-btn {
        border-color: #14191a;
    }

    [data-bs-theme="light"] .scifi-timeline::before,
    [data-bs-theme="light"] .scifi-btn:hover,
    [data-bs-theme="light"] .scifi-bar {
        background-color: #14191a;
    }

    [data-bs-theme="light"] .scifi-btn:hover {
        color: #ffffff;
    }

    /* Custom Input */
    .scifi-input {
        color: inherit;
    }

    .scifi-input:focus {
        color: inherit;
        background-color: transparent !important;
        border-color: inherit;
        box-shadow: none;
    }

    [data-bs-theme="light"] .scifi-input {
        color: #14191a;
        border-color: #14191a !important;
    }

    [data-bs-theme="dark"] .scifi-input {
        color: #ffffff;
    }

    [data-bs-theme="light"] .scifi-input::placeholder {
        color: rgba(20, 25, 26, 0.5);
    }

    [data-bs-theme="dark"] .scifi-input::placeholder {
        color: rgba(255, 255, 255, 0.5);
    }

    /* Scifi/Elite Aesthetic Refinements */
    .dashboard-recent-card {
        background: linear-gradient(135deg, rgba(20, 20, 20, 0.4) 0%, rgba(10, 10, 10, 0.1) 100%);
        backdrop-filter: blur(15px);
        border: 1px solid rgba(255, 255, 255, 0.05);
        border-left: 3px solid rgba(255, 255, 255, 0.2);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        border-radius: 12px;
        margin-bottom: 1rem;
        position: relative;
        overflow: hidden;
    }

    .dashboard-recent-card:hover {
        transform: translateX(5px) scale(1.01);
        background: rgba(255, 255, 255, 0.03);
        border-color: rgba(255, 255, 255, 0.1);
        border-left-color: var(--bs-primary);
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
    }

    [data-bs-theme="dark"] .dashboard-recent-card {
        background: linear-gradient(135deg, rgba(40, 0, 10, 0.3) 0%, rgba(20, 0, 5, 0.1) 100%);
        border-left-color: rgba(109, 0, 26, 0.3);
    }

    [data-bs-theme="dark"] .dashboard-recent-card:hover {
        border-left-color: #ff4c6a;
        box-shadow: 0 0 25px rgba(109, 0, 26, 0.2);
    }

    /* Elite Scifi Quick Action Buttons */
    .btn-elite-scifi {
        background: transparent;
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: inherit;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        font-size: 0.85rem;
        font-weight: 700;
        padding: 0.8rem 1.5rem;
        transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
        position: relative;
        overflow: hidden;
        border-radius: 100px;
        text-align: left;
    }

    .btn-elite-scifi::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.05), transparent);
        transform: translateX(-100%);
        transition: transform 0.6s ease;
    }

    .btn-elite-scifi:hover::before {
        transform: translateX(100%);
    }

    .btn-elite-scifi:hover {
        border-color: rgba(255, 255, 255, 0.3);
        transform: translateX(8px);
        letter-spacing: 2px;
    }

    .btn-elite-primary {
        background: rgba(28, 28, 28, 0.05);
        border-left: 4px solid #1c1c1c;
    }

    [data-bs-theme="dark"] .btn-elite-primary {
        background: rgba(109, 0, 26, 0.1);
        border-left: 4px solid #6d001a;
    }

    .btn-elite-primary:hover {
        background: #1c1c1c !important;
        color: white !important;
    }

    [data-bs-theme="dark"] .btn-elite-primary:hover {
        background: #6d001a !important;
        color: white !important;
        box-shadow: 0 0 20px rgba(109, 0, 26, 0.4);
    }

    .btn-elite-outline {
        border-left: 4px solid rgba(255, 255, 255, 0.2);
    }

    .btn-elite-outline:hover {
        background: rgba(255, 255, 255, 0.1);
        border-left-color: var(--bs-primary);
    }

    /* Exact Profile UI Matching (Mandalorian/Scifi Edition) */
    .text-orange-glow {
        color: #ff4500 !important;
        text-shadow: 0 0 10px rgba(255, 69, 0, 0.7), 0 0 20px rgba(255, 69, 0, 0.4);
        font-weight: 900;
    }

    .avatar-glow-ring {
        position: relative;
        padding: 8px;
        border-radius: 50%;
        background: transparent;
        border: 2px solid #ff4500;
        box-shadow: 0 0 25px rgba(255, 69, 0, 0.5), inset 0 0 20px rgba(255, 69, 0, 0.3);
        animation: pulse-orange 2.5s ease-in-out infinite;
        display: inline-flex;
    }

    @keyframes pulse-orange {

        0%,
        100% {
            box-shadow: 0 0 20px rgba(255, 69, 0, 0.4), inset 0 0 15px rgba(255, 69, 0, 0.2);
            border-color: rgba(255, 69, 0, 0.7);
        }

        50% {
            box-shadow: 0 0 40px rgba(255, 69, 0, 0.7), inset 0 0 30px rgba(255, 69, 0, 0.5);
            border-color: rgba(255, 69, 0, 1);
        }
    }

    .scifi-btn-orange {
        border: 1.5px solid #ff4500;
        background: rgba(109, 0, 26, 0.1);
        color: #ff4500;
        font-weight: 700;
        letter-spacing: 1px;
        padding: 6px 16px;
        border-radius: 4px;
        transition: all 0.3s ease;
        text-transform: uppercase;
        font-size: 0.75rem;
    }

    .scifi-btn-orange:hover {
        background: #ff4500;
        color: white;
        box-shadow: 0 0 15px rgba(255, 69, 0, 0.6);
        transform: translateY(-1px);
    }

    .metrics-vertical-line {
        position: relative;
        padding-left: 20px;
        border-left: 2px solid #ff4500;
    }

    .metrics-vertical-line::before {
        content: '';
        position: absolute;
        top: -6px;
        left: -6px;
        width: 10px;
        height: 10px;
        background: #000;
        border: 2px solid #ff4500;
        border-radius: 50%;
        box-shadow: 0 0 8px #ff4500;
    }

    .scifi-metric-unit {
        font-family: 'JetBrains Mono', monospace;
        font-size: 2.5rem;
        font-weight: 700;
        line-height: 1;
    }

    /* Animation Utilities */
    .ls-1 {
        letter-spacing: 1px;
    }

    .ls-2 {
        letter-spacing: 2px;
    }

    /* ==========================================================================
       DASHBOARD "ELITE" METRIC PORTALS
       ========================================================================== */

    .metric-card-elite {
        position: relative;
        padding: 1.5rem;
        background: linear-gradient(135deg, rgba(20, 10, 12, 0.4) 0%, rgba(10, 5, 6, 0.2) 100%) !important;
        backdrop-filter: blur(15px);
        border: 1px solid rgba(255, 255, 255, 0.05) !important;
        border-radius: 16px !important;
        overflow: hidden;
        transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
        min-height: 120px;
        z-index: 1;
    }

    .metric-card-elite::before {
        content: '';
        position: absolute;
        inset: 0;
        background-image:
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
        background-size: 20px 20px;
        opacity: 0.5;
        pointer-events: none;
        z-index: -1;
    }

    .metric-card-elite:hover {
        transform: translateY(-5px) scale(1.02);
        background: rgba(255, 255, 255, 0.03) !important;
        border-color: rgba(var(--bs-primary-rgb), 0.3) !important;
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
    }

    .metric-portal {
        width: 60px;
        height: 60px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        background: rgba(0, 0, 0, 0.2);
        border: 1px solid rgba(255, 255, 255, 0.1);
        transition: all 0.3s ease;
    }

    .metric-card-elite:hover .metric-portal {
        transform: rotate(90deg);
        border-color: var(--bs-primary);
        background: rgba(var(--bs-primary-rgb), 0.1);
    }

    .metric-value-elite {
        font-family: 'JetBrains Mono', 'Courier New', monospace;
        font-weight: 800;
        font-size: 2.2rem;
        line-height: 1;
        margin-bottom: 0;
        text-shadow: 0 0 15px rgba(var(--bs-primary-rgb), 0.4);
        transition: all 0.3s ease;
    }

    .metric-card-elite:hover .metric-value-elite {
        text-shadow: 0 0 25px rgba(var(--bs-primary-rgb), 0.7);
    }

    .status-led-elite {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        display: inline-block;
        margin-right: 8px;
        box-shadow: 0 0 10px currentColor;
    }

    .led-pulse {
        animation: led-blink 1.5s ease-in-out infinite;
    }

    @keyframes led-blink {

        0%,
        100% {
            opacity: 1;
            transform: scale(1);
        }

        50% {
            opacity: 0.4;
            transform: scale(0.85);
        }
    }

    [data-bs-theme="light"] .metric-card-elite {
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(240, 240, 240, 0.8) 100%) !important;
        border-color: rgba(0, 0, 0, 0.05) !important;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
    }

    [data-bs-theme="light"] .metric-card-elite::before {
        background-image:
            linear-gradient(rgba(0, 0, 0, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.02) 1px, transparent 1px);
    }

    /* ==========================================================================
       ELITE VAULT LIST ENHANCEMENTS
       ========================================================================== */

    /* Expanding Search Bar */
    .search-expanding-portal {
        display: flex;
        align-items: center;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 50px;
        padding: 5px;
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        width: 48px;
        overflow: hidden;
        position: relative;
    }

    .search-expanding-portal:hover,
    .search-expanding-portal:focus-within {
        width: 300px;
        background: rgba(255, 255, 255, 0.1);
        border-color: var(--bs-primary);
        box-shadow: 0 0 20px rgba(var(--bs-primary-rgb), 0.2);
    }

    .search-expanding-portal .search-icon {
        width: 38px;
        height: 38px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        color: var(--bs-primary);
        flex-shrink: 0;
        cursor: pointer;
        z-index: 2;
        transition: all 0.3s ease;
    }

    .search-expanding-portal:hover .search-icon {
        transform: rotate(90deg);
        background: rgba(var(--bs-primary-rgb), 0.1);
    }

    .search-expanding-portal input {
        background: transparent !important;
        border: none !important;
        color: inherit;
        padding: 0 15px;
        width: 0;
        opacity: 0;
        transition: all 0.4s ease;
        flex-grow: 1;
        outline: none;
    }

    .search-expanding-portal:hover input,
    .search-expanding-portal:focus-within input {
        width: 100%;
        opacity: 1;
    }

    /* Custom Scifi Dropdown (Bootstrap-based) */
    .scifi-dropdown-container {
        position: relative !important;
        z-index: 1050 !important;
        /* Above other elements in the row */
    }

    .scifi-dropdown-toggle {
        background: rgba(255, 255, 255, 0.05) !important;
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
        border-radius: 12px !important;
        padding: 12px 16px !important;
        padding-left: 45px !important;
        color: var(--bs-body-color) !important;
        font-weight: 500 !important;
        text-align: left !important;
        width: 100% !important;
        position: relative !important;
        transition: all 0.3s ease !important;
    }

    [data-bs-theme="dark"] .scifi-dropdown-toggle {
        color: white !important;
    }

    .scifi-dropdown-toggle:hover {
        background: rgba(255, 255, 255, 0.1) !important;
        border-color: rgba(var(--bs-primary-rgb), 0.5) !important;
    }

    .scifi-dropdown-toggle::after {
        display: none !important;
        /* Hide default arrow */
    }

    .scifi-dropdown-menu {
        background: rgba(15, 5, 7, 0.98) !important;
        backdrop-filter: blur(25px) !important;
        border: 1px solid rgba(139, 0, 36, 0.5) !important;
        /* Brighter Burgundy border */
        border-radius: 12px !important;
        padding: 8px !important;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.95) !important;
        /* Stronger drop shadow */
        width: 100% !important;
        margin-top: 8px !important;
        z-index: 3000 !important;
        /* Drastically higher than cards */
    }

    [data-bs-theme="light"] .scifi-dropdown-menu {
        background: rgba(255, 255, 255, 0.98) !important;
        border: 1px solid rgba(0, 0, 0, 0.1) !important;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1) !important;
    }

    .scifi-dropdown-item {
        color: var(--bs-body-color) !important;
        padding: 10px 15px !important;
        border-radius: 8px !important;
        transition: all 0.2s ease !important;
        cursor: pointer !important;
        font-weight: 500 !important;
        text-transform: uppercase !important;
        font-size: 0.85rem !important;
        letter-spacing: 0.5px !important;
    }

    [data-bs-theme="dark"] .scifi-dropdown-item {
        color: rgba(255, 255, 255, 0.8) !important;
    }

    .scifi-dropdown-item:hover {
        background: rgba(var(--bs-primary-rgb), 0.15) !important;
        color: var(--bs-primary) !important;
        padding-left: 20px !important;
    }

    [data-bs-theme="dark"] .scifi-dropdown-item:hover {
        color: #ff4c6a !important;
        background: rgba(109, 0, 26, 0.2) !important;
    }

    /* Corner Accents for Filter Bar */
    .filter-accent-box {
        position: relative;
        padding: 2px;
        background: rgba(var(--bs-primary-rgb), 0.03);
        border-radius: 20px;
        margin-bottom: 2rem;
        z-index: 1000;
        /* Set a base stacking context for the filter row */
    }

    .corner-bracket {
        position: absolute;
        width: 12px;
        height: 12px;
        border: 2px solid var(--bs-primary);
        opacity: 0.6;
        pointer-events: none;
        z-index: 5;
    }

    .corner-tl {
        top: -2px;
        left: -2px;
        border-right: none;
        border-bottom: none;
    }

    .corner-tr {
        top: -2px;
        right: -2px;
        border-left: none;
        border-bottom: none;
    }

    .corner-bl {
        bottom: -2px;
        left: -2px;
        border-right: none;
        border-top: none;
    }

    .corner-br {
        bottom: -2px;
        right: -2px;
        border-left: none;
        border-top: none;
    }

    .scifi-divider {
        width: 1px;
        background: linear-gradient(to bottom, transparent, rgba(var(--bs-primary-rgb), 0.3), transparent);
        margin: 0 10px;
    }

    /* Elite Scifi Design System Expansion */
    .mesh-gradient {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle at 20% 30%, rgba(109, 0, 26, 0.05) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(28, 28, 28, 0.05) 0%, transparent 40%);
        z-index: -2;
        pointer-events: none;
    }

    [data-bs-theme="dark"] .mesh-gradient {
        background: radial-gradient(circle at 20% 30%, rgba(109, 0, 26, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(30, 0, 5, 0.2) 0%, transparent 50%);
    }

    .noise-overlay {
        position: fixed;
        inset: 0;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        opacity: 0.03;
        z-index: -1;
        pointer-events: none;
    }

    [data-bs-theme="dark"] .noise-overlay {
        opacity: 0.05;
    }

    .glass-input-elite {
        background: rgba(255, 255, 255, 0.1) !important;
        border: 1px solid rgba(0, 0, 0, 0.1) !important;
        color: #1a1a1a !important;
        backdrop-filter: blur(5px);
        transition: all 0.3s ease;
    }

    [data-bs-theme="dark"] .glass-input-elite {
        background: rgba(255, 255, 255, 0.03) !important;
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
        color: #ffffff !important;
    }

    .glass-input-elite:focus {
        background: rgba(255, 255, 255, 0.2) !important;
        border-color: #1c1c1c !important;
        box-shadow: 0 0 15px rgba(0, 0, 0, 0.05) !important;
    }

    [data-bs-theme="dark"] .glass-input-elite:focus {
        border-color: #ff4c6a !important;
        box-shadow: 0 0 15px rgba(109, 0, 26, 0.3) !important;
    }

    .btn-maroon-elite {
        background: #1c1c1c;
        color: white !important;
        border: none;
        border-radius: 4px;
        letter-spacing: 2px;
        transition: all 0.3s ease;
        text-transform: uppercase;
        position: relative;
        overflow: hidden;
    }

    [data-bs-theme="dark"] .btn-maroon-elite {
        background: linear-gradient(90deg, #6d001a, #a00026);
        box-shadow: 0 4px 15px rgba(109, 0, 26, 0.3);
    }

    .btn-maroon-elite:hover {
        transform: translateY(-2px);
        filter: brightness(1.1);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
    }

    [data-bs-theme="dark"] .btn-maroon-elite:hover {
        box-shadow: 0 8px 25px rgba(109, 0, 26, 0.5);
    }

    .text-dynamic-elite {
        color: #1a1a1a !important;
    }

    [data-bs-theme="dark"] .text-dynamic-elite {
        color: #ffffff !important;
    }

    .text-dynamic-elite-muted {
        color: rgba(26, 26, 26, 0.6) !important;
    }

    [data-bs-theme="dark"] .text-dynamic-elite-muted {
        color: rgba(255, 255, 255, 0.5) !important;
    }

    .hover-white:hover {
        color: #000 !important;
    }

    [data-bs-theme="dark"] .hover-white:hover {
        color: #fff !important;
    }

    /* Premium Scifi Buttons & Inputs */
    .btn-premium-gradient {
        background: linear-gradient(90deg, #6d001a 0%, #a00026 50%, #6d001a 100%);
        background-size: 200% auto;
        color: white !important;
        border: none;
        transition: all 0.4s ease;
        text-transform: uppercase;
        font-weight: 800;
        letter-spacing: 1px;
    }

    .btn-premium-gradient:hover {
        background-position: right center;
        box-shadow: 0 0 20px rgba(160, 0, 38, 0.4);
        transform: translateY(-1px);
    }

    [data-bs-theme="light"] .btn-premium-gradient {
        background: linear-gradient(90deg, #1a1a1a 0%, #4a4a4a 50%, #1a1a1a 100%);
    }

    [data-bs-theme="light"] .btn-premium-gradient:hover {
        box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
    }

    .input-group-scifi {
        background: rgba(var(--bs-primary-rgb), 0.03);
        border-radius: 12px;
        transition: all 0.3s ease;
        border: 1px solid rgba(var(--bs-primary-rgb), 0.1);
    }

    .input-group-scifi:focus-within {
        background: rgba(var(--bs-primary-rgb), 0.05);
        border-color: var(--bs-primary);
        box-shadow: 0 0 15px rgba(var(--bs-primary-rgb), 0.2);
    }

    /* Animation Utilities */
    .ls-1 {
        letter-spacing: 1px;
    }

    .ls-2 {
        letter-spacing: 2px;
    }
```

## `src\main\resources\templates\auth\login.html`

*Language: html | Lines: 215 | Size: 10.4 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('Login')}"></head>

<body class="glass-bg">
    <div class="login-split-container">
        <!-- Left Panel: Professional Info -->
        <div class="login-info-panel animate__animated animate__fadeIn">
            <div class="mb-3 pt-2">
                <h1 class="display-4 fw-semibold mb-2 login-text-dynamic">Welcome to</h1>
                <h1 id="mainHeading" class="fw-normal mb-3 text-premium-gradient d-flex align-items-center"
                    style="font-size: 2.2rem; white-space: nowrap;">
                    <div class="css-shield-logo">
                        <div class="shield-border"></div>
                        <div class="shield-body">
                            <div class="shield-circuits"></div>
                            <div class="lock-body"></div>
                            <div class="lock-shackle"></div>
                            <div class="lock-keyhole"></div>
                        </div>
                    </div>
                    Password Manager
                </h1>
                <p class="lead login-text-dynamic fs-5 mb-3">Your security, simplified. Professional grade
                    encryption with a
                    stunning interface.</p>
            </div>

            <div class="feature-highlights">
                <div class="feature-item">
                    <div class="feature-icon">
                        <i class="bi bi-shield-lock"></i>
                    </div>
                    <div>
                        <h4 class="fw-bold mb-1 login-text-dynamic" style="opacity: 1 !important;">AES-256 Encryption
                        </h4>
                        <p class="login-text-dynamic small mb-0">Local-first encryption ensuring your master
                            password never
                            leaves your
                            device.</p>
                    </div>
                </div>
                <div class="feature-item">
                    <div class="feature-icon">
                        <i class="bi bi-eye-slash"></i>
                    </div>
                    <div>
                        <h4 class="fw-bold mb-1 login-text-dynamic" style="opacity: 1 !important;">Privacy Focused</h4>
                        <p class="login-text-dynamic small mb-0">Zero-knowledge architecture. We can't see your
                            passwords,
                            and neither
                            can anyone else.</p>
                    </div>
                </div>
                <div class="feature-item">
                    <div class="feature-icon">
                        <i class="bi bi-lightning-charge"></i>
                    </div>
                    <div>
                        <h4 class="fw-bold mb-1 login-text-dynamic" style="opacity: 1 !important;">Blazing Fast</h4>
                        <p class="login-text-dynamic small mb-0">Modern tech stack for a smooth, lag-free
                            experience across
                            all devices.
                        </p>
                    </div>
                </div>
            </div>

            <div class="mt-auto pt-2">
                <p class="small login-text-dynamic">&copy; 2026 SecureVault. All rights reserved.</p>
            </div>
        </div>

        <!-- Right Panel: Login Form -->
        <div class="login-form-panel animate__animated animate__fadeIn">
            <!-- Theme Toggle -->
            <div class="theme-toggle-wrapper shadow-sm">
                <div class="form-check form-switch d-flex align-items-center mb-0">
                    <i id="themeToggleIcon" class="bi bi-sun-fill text-warning me-2"></i>
                    <input class="form-check-input shadow-none" type="checkbox" role="switch" id="themeToggleSwitch"
                        style="cursor: pointer; width: 2.5em; height: 1.25em;">
                </div>
            </div>

            <div class="glass-card p-4 p-md-5 mx-3" style="width: 100%; max-width: 480px;">
                <div class="d-flex align-items-center justify-content-center mb-4">
                    <div class="login-profile-avatar me-4 shadow-sm" style="width: 65px; height: 65px; flex-shrink: 0;">
                    </div>
                    <h2 class="fw-bold login-text-dynamic mb-0 login-title"
                        style="letter-spacing: 3px; font-size: 2rem;">LOGIN
                    </h2>
                </div>
                <div class="mx-auto bg-secondary bg-opacity-25 mb-5 pb-2" style="height: 2px; width: 60px;"></div>

                <div th:if="${error}"
                    class="alert alert-danger bg-danger bg-opacity-10 border border-danger border-opacity-25 text-danger shadow-sm mb-4"
                    role="alert">
                    <i class="bi bi-exclamation-triangle-fill me-2"></i>
                    <span th:text="${error}"></span>
                </div>

                <form th:action="@{/auth/login}" method="post">
                    <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />

                    <div class="mb-4">
                        <label class="form-label login-text-dynamic small text-uppercase fw-bold ms-1"
                            style="letter-spacing: 1px;">Username</label>
                        <input type="text" name="username" class="form-control glass-input"
                            placeholder="Enter your username" required autofocus />
                    </div>

                    <div class="mb-5">
                        <label class="form-label login-text-dynamic small text-uppercase fw-bold ms-1"
                            style="letter-spacing: 1px;">Password</label>
                        <div class="input-group">
                            <input type="password" name="password" id="loginPwd" class="form-control glass-input"
                                placeholder="Enter your password" required />
                            <button
                                class="btn border-0 pe-3 position-absolute end-0 top-50 translate-middle-y password-toggle-btn login-text-dynamic"
                                type="button" style="z-index: 10;" onclick="togglePwd('loginPwd',this)">
                                <i class="bi bi-eye"></i>
                            </button>
                        </div>
                    </div>

                    <div class="d-grid mb-4">
                        <button type="submit" class="btn btn-primary btn-lg fw-bold py-3 shadow-sm btn-glass-shiny">
                            SIGN IN
                        </button>
                    </div>

                    <div class="text-center">
                        <p class="login-text-dynamic small mb-0">
                            Forgot Password? <a th:href="@{/forgot-password}"
                                class="login-text-dynamic text-decoration-none fw-bold"
                                style="opacity: 1 !important;">Click Here</a>
                        </p>
                    </div>
                </form>

                <div class="text-center mt-5 pt-4 border-top border-secondary border-opacity-25">
                    <span class="login-text-dynamic">Don't have an account?</span>
                    <a th:href="@{/auth/register}" class="login-text-dynamic text-decoration-none fw-bold ms-1"
                        style="opacity: 1 !important;">Create
                        Account</a>
                    <div class="mt-3">
                        <a th:href="@{/}" class="login-text-dynamic text-decoration-none small">
                            <i class="bi bi-house-door me-1"></i>Back to Home
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script>
        function togglePwd(id, btn) {
            const input = document.getElementById(id);
            const icon = btn.querySelector('i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.className = 'bi bi-eye-slash';
            } else {
                input.type = 'password';
                icon.className = 'bi bi-eye';
            }
        }

        function updateLoginThemeUI(theme) {
            const mainHeading = document.getElementById('mainHeading');
            const toggleIcon = document.getElementById('themeToggleIcon');

            if (theme === 'dark') {
                if (toggleIcon) toggleIcon.className = 'bi bi-moon-stars-fill text-danger me-2';
                if (mainHeading) {
                    mainHeading.classList.remove('text-premium-gradient');
                    mainHeading.classList.add('text-shining-burgundy');
                }
            } else {
                if (toggleIcon) toggleIcon.className = 'bi bi-sun-fill text-warning me-2';
                if (mainHeading) {
                    mainHeading.classList.remove('text-shining-burgundy');
                    mainHeading.classList.add('text-premium-gradient');
                }
            }
        }

        // Run after a short delay so layout.html's DOMContentLoaded runs first
        setTimeout(() => {
            const savedTheme = localStorage.getItem('theme') || 'light';
            updateLoginThemeUI(savedTheme);

            // Override the toggle to also update logo + heading
            const toggleSwitch = document.getElementById('themeToggleSwitch');
            if (toggleSwitch) {
                // Clone and replace to remove layout.html's listener
                const newToggle = toggleSwitch.cloneNode(true);
                toggleSwitch.parentNode.replaceChild(newToggle, toggleSwitch);

                // Set initial state
                newToggle.checked = savedTheme === 'dark';

                newToggle.addEventListener('change', function () {
                    const nextTheme = this.checked ? 'dark' : 'light';
                    document.documentElement.setAttribute('data-bs-theme', nextTheme);
                    localStorage.setItem('theme', nextTheme);
                    updateLoginThemeUI(nextTheme);
                });
            }
        }, 50);
    </script>
</body>

</html>
```

## `src\main\resources\templates\auth\register.html`

*Language: html | Lines: 165 | Size: 10.1 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('Register')}"></head>

<body class="bg-dark py-4">
<div class="container">
    <div class="row justify-content-center">
        <div class="col-md-8 col-lg-7">
            <div class="text-center mb-4">
                <i class="bi bi-shield-lock-fill text-primary" style="font-size:2.5rem"></i>
                <h2 class="text-white fw-bold mt-2">Create Your Vault</h2>
            </div>
            <div class="card shadow-lg border-0 rounded-4">
                <div class="card-body p-4">
                    <div th:if="${error}" class="alert alert-danger">
                        <i class="bi bi-exclamation-triangle-fill me-2"></i><span th:text="${error}"></span>
                    </div>

                    <form th:action="@{/auth/register}" method="post" th:object="${registerDto}">
                        <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />

                        <h5 class="fw-semibold mb-3 border-bottom pb-2"><i
                                class="bi bi-person me-2 text-primary"></i>Account Details</h5>
                        <div class="row g-3 mb-3">
                            <div class="col-md-6">
                                <label class="form-label fw-medium">First Name</label>
                                <input type="text" th:field="*{firstName}" class="form-control"
                                       placeholder="John" />
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-medium">Last Name</label>
                                <input type="text" th:field="*{lastName}" class="form-control" placeholder="Doe" />
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-medium">Username <span
                                        class="text-danger">*</span></label>
                                <input type="text" th:field="*{username}" class="form-control" required
                                       placeholder="johndoe" />
                                <div th:if="${#fields.hasErrors('username')}" class="text-danger small"
                                     th:errors="*{username}"></div>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-medium">Email <span class="text-danger">*</span></label>
                                <input type="email" th:field="*{email}" class="form-control" required
                                       placeholder="john@example.com" />
                            </div>
                            <div class="col-md-12">
                                <label class="form-label fw-medium">Phone Number</label>
                                <input type="tel" th:field="*{phoneNumber}" class="form-control"
                                       placeholder="+1234567890" />
                            </div>
                        </div>

                        <h5 class="fw-semibold mb-3 border-bottom pb-2"><i
                                class="bi bi-lock me-2 text-primary"></i>Master Password</h5>
                        <div class="row g-3 mb-3">
                            <div class="col-md-6">
                                <label class="form-label fw-medium">Master Password <span
                                        class="text-danger">*</span></label>
                                <div class="input-group">
                                    <input type="password" th:field="*{masterPassword}" id="masterPwd"
                                           class="form-control" required oninput="checkStrength(this.value)"
                                           placeholder="Min 8 characters" />
                                    <button class="btn btn-outline-secondary" type="button"
                                            onclick="togglePwd('masterPwd',this)"><i class="bi bi-eye"></i></button>
                                </div>
                                <div class="mt-1">
                                    <div class="progress" style="height:6px">
                                        <div id="strengthBar" class="progress-bar" role="progressbar"
                                             style="width:0%"></div>
                                    </div>
                                    <small id="strengthLabel" class="text-muted"></small>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-medium">Confirm Password <span
                                        class="text-danger">*</span></label>
                                <div class="input-group">
                                    <input type="password" th:field="*{confirmPassword}" id="confirmPwd"
                                           class="form-control" required placeholder="Repeat password" />
                                    <button class="btn btn-outline-secondary" type="button"
                                            onclick="togglePwd('confirmPwd',this)"><i class="bi bi-eye"></i></button>
                                </div>
                            </div>
                        </div>

                        <h5 class="fw-semibold mb-3 border-bottom pb-2"><i
                                class="bi bi-question-circle me-2 text-primary"></i>Security Questions <span
                                class="text-danger">*</span></h5>
                        <p class="text-muted small mb-3">These are used for account recovery. Choose wisely.</p>
                        <div th:each="i : ${#numbers.sequence(1,3)}" class="mb-3">
                            <div class="row g-2">
                                <div class="col-md-6">
                                    <label class="form-label fw-medium" th:text="'Question ' + ${i}"></label>
                                    <select th:name="'question' + ${i}" class="form-select" required>
                                        <option value="">-- Select a question --</option>
                                        <option>What was the name of your first pet?</option>
                                        <option>What city were you born in?</option>
                                        <option>What is your mother's maiden name?</option>
                                        <option>What was the name of your first school?</option>
                                        <option>What was the make of your first car?</option>
                                        <option>What is the name of your childhood best friend?</option>
                                        <option>What street did you grow up on?</option>
                                        <option>What is your oldest sibling's middle name?</option>
                                    </select>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label fw-medium" th:text="'Answer ' + ${i}"></label>
                                    <input type="text" th:name="'answer' + ${i}" class="form-control" required
                                           placeholder="Your answer" />
                                </div>
                            </div>
                        </div>

                        <div class="d-grid mt-4">
                            <button type="submit" class="btn btn-primary btn-lg fw-semibold">
                                <i class="bi bi-person-plus me-2"></i>Create Account
                            </button>
                        </div>
                        <div class="text-center mt-3">
                            <span class="text-muted">Already have an account?</span>
                            <a th:href="@{/auth/login}"
                               class="text-primary text-decoration-none fw-semibold ms-1">Sign In</a>
                        </div>
                        <div class="text-center mt-2">
                            <a th:href="@{/}" class="text-muted text-decoration-none small">
                                <i class="bi bi-house-door me-1"></i>Back to Home
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<script>
    function togglePwd(id, btn) {
        const input = document.getElementById(id);
        const icon = btn.querySelector('i');
        input.type = input.type === 'password' ? 'text' : 'password';
        icon.className = input.type === 'password' ? 'bi bi-eye' : 'bi bi-eye-slash';
    }
    function checkStrength(pwd) {
        let score = 0;
        if (pwd.length >= 8) score++;
        if (pwd.length >= 12) score++;
        if (/[A-Z]/.test(pwd)) score++;
        if (/[a-z]/.test(pwd)) score++;
        if (/[0-9]/.test(pwd)) score++;
        if (/[^A-Za-z0-9]/.test(pwd)) score++;
        const bar = document.getElementById('strengthBar');
        const label = document.getElementById('strengthLabel');
        const pct = (score / 6) * 100;
        bar.style.width = pct + '%';
        if (score <= 2) { bar.className = 'progress-bar bg-danger'; label.textContent = 'Weak'; label.className = 'text-danger small'; }
        else if (score <= 4) { bar.className = 'progress-bar bg-warning'; label.textContent = 'Medium'; label.className = 'text-warning small'; }
        else if (score <= 5) { bar.className = 'progress-bar bg-success'; label.textContent = 'Strong'; label.className = 'text-success small'; }
        else { bar.className = 'progress-bar bg-primary'; label.textContent = 'Very Strong'; label.className = 'text-primary small'; }
    }
</script>
</body>

</html>
```

## `src\main\resources\templates\auth\verify-2fa.html`

*Language: html | Lines: 70 | Size: 3.5 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org" data-bs-theme="dark">

<head th:replace="~{fragments/layout :: head('Verify 2FA')}"></head>

<body class="glass-bg m-0 p-0" style="overflow-x: hidden;">
    <!-- Premium Mesh Gradient / Noise (Global Fixed) -->
    <div class="mesh-gradient"></div>
    <div class="noise-overlay"></div>

    <div class="container min-vh-100 d-flex align-items-center justify-content-center py-5">
        <div class="row justify-content-center w-100">
            <div class="col-md-7 col-lg-6 col-xl-5 animate__animated animate__fadeIn">
                <!-- Security Badge -->
                <div class="text-center mb-5">
                    <div class="hero-badge mb-4 animate__animated animate__fadeInDown d-inline-block">
                        <i class="bi bi-shield-lock-fill me-2"></i>SECUREVAULT PREMIUM
                    </div>
                    <h3 class="text-white fw-bold mb-2 uppercase-labels" style="letter-spacing: 2px;">TWO-FACTOR
                        VERIFICATION</h3>
                    <p class="text-white-50 small mx-auto" style="max-width: 300px;">Please enter the 6-digit code from
                        your authenticator app to continue.</p>
                    <div class="mx-auto bg-white mt-3 pb-1 opacity-10" style="width: 40px;"></div>
                </div>

                <div class="elite-login-card p-4 p-md-5 animate__animated animate__zoomIn">
                    <div th:if="${error}"
                        class="alert alert-danger bg-danger bg-opacity-10 border border-danger border-opacity-25 text-danger shadow-sm mb-4 animate__animated animate__shakeX">
                        <i class="bi bi-exclamation-triangle-fill me-2"></i>
                        <span th:text="${error}"></span>
                    </div>

                    <form th:action="@{/auth/verify-2fa}" method="post" class="mx-auto" style="max-width: 320px;">
                        <div class="mb-5">
                            <input type="text" name="code"
                                class="form-control form-control-lg text-center fw-bold glass-input-elite"
                                placeholder="000000" maxlength="6" pattern="\d{6}" required autofocus
                                style="font-size: 2.5rem; letter-spacing: 0.3em; height: 80px;">
                        </div>

                        <div class="d-grid mb-4">
                            <button type="submit" class="btn btn-maroon-elite py-3 fw-bold">
                                VERIFY AND LOGIN <i class="bi bi-arrow-right ms-2"></i>
                            </button>
                        </div>
                    </form>

                    <div class="mt-4 pt-3 border-top border-white border-opacity-10 text-center">
                        <a th:href="@{/auth/login}" class="text-decoration-none small text-white-50 hover-white">
                            <i class="bi bi-arrow-left me-1"></i> Back to Login
                        </a>
                    </div>
                </div>

                <div class="text-center mt-5">
                    <p class="small text-white-50 opacity-50">&copy; 2026 SecureVault. Engineered for Privacy.</p>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <style>
        .hover-white:hover {
            color: white !important;
        }
    </style>
</body>

</html>
```

## `src\main\resources\templates\auth\reset-password.html`

*Language: html | Lines: 34 | Size: 1.7 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head th:replace="~{fragments/layout :: head('Reset Password')}"></head>
<body class="bg-dark min-vh-100 d-flex align-items-center">
<div class="container">
    <div class="row justify-content-center">
        <div class="col-md-5">
            <div class="card shadow-lg border-0 rounded-4">
                <div class="card-body p-4">
                    <h4 class="fw-semibold mb-4"><i class="bi bi-lock-fill me-2 text-success"></i>Set New Password</h4>
                    <div th:if="${error}" class="alert alert-danger" th:text="${error}"></div>
                    <form th:action="@{/auth/reset-password}" method="post">
                        <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}"/>
                        <div class="mb-3">
                            <label class="form-label fw-medium">New Master Password</label>
                            <input type="password" name="newPassword" class="form-control" required minlength="8"/>
                        </div>
                        <div class="mb-4">
                            <label class="form-label fw-medium">Confirm New Password</label>
                            <input type="password" name="confirmPassword" class="form-control" required/>
                        </div>
                        <div class="d-grid">
                            <button type="submit" class="btn btn-success fw-semibold">Reset Password</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>

```

## `src\main\resources\templates\auth\forgot-password.html`

*Language: html | Lines: 42 | Size: 2.2 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head th:replace="~{fragments/layout :: head('Forgot Password')}"></head>
<body class="bg-dark min-vh-100 d-flex align-items-center">
<div class="container">
    <div class="row justify-content-center">
        <div class="col-md-5">
            <div class="text-center mb-4">
                <i class="bi bi-key-fill text-warning" style="font-size:3rem"></i>
                <h2 class="text-white fw-bold">Reset Password</h2>
            </div>
            <div class="card shadow-lg border-0 rounded-4">
                <div class="card-body p-4">
                    <div th:if="${error}" class="alert alert-danger"><span th:text="${error}"></span></div>
                    <p class="text-muted mb-4">Enter your registered email to begin password recovery.</p>
                    <form th:action="@{/auth/forgot-password/find}" method="post">
                        <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}"/>
                        <div class="mb-3">
                            <label class="form-label fw-medium">Email Address</label>
                            <div class="input-group">
                                <span class="input-group-text"><i class="bi bi-envelope"></i></span>
                                <input type="email" name="email" class="form-control" required placeholder="your@email.com"/>
                            </div>
                        </div>
                        <div class="d-grid">
                            <button type="submit" class="btn btn-warning fw-semibold">
                                <i class="bi bi-search me-2"></i>Find My Account
                            </button>
                        </div>
                    </form>
                    <div class="text-center mt-3">
                        <a th:href="@{/auth/login}" class="text-muted small"><i class="bi bi-arrow-left me-1"></i>Back to Login</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>

```

## `src\main\resources\templates\auth\security-questions.html`

*Language: html | Lines: 32 | Size: 1.7 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head th:replace="~{fragments/layout :: head('Security Questions')}"></head>
<body class="bg-dark min-vh-100 d-flex align-items-center">
<div class="container">
    <div class="row justify-content-center">
        <div class="col-md-6">A
            <div class="card shadow-lg border-0 rounded-4">
                <div class="card-body p-4">
                    <h4 class="fw-semibold mb-3"><i class="bi bi-shield-lock me-2 text-primary"></i>Answer Security Questions</h4>
                    <div th:if="${error}" class="alert alert-danger" th:text="${error}"></div>
                    <form th:action="@{/auth/forgot-password/verify}" method="post">
                        <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}"/>
                        <input type="hidden" name="userId" th:value="${userId}"/>
                        <div th:each="q, i : ${questions}" class="mb-3">
                            <input type="hidden" th:name="'q' + ${i.count} + 'Id'" th:value="${q.id}"/>
                            <label class="form-label fw-medium" th:text="${q.question}"></label>
                            <input type="text" th:name="'answer' + ${i.count}" class="form-control" required placeholder="Your answer"/>
                        </div>
                        <div class="d-grid">
                            <button type="submit" class="btn btn-primary fw-semibold">Verify Answers</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>

```

## `src\main\resources\templates\auth\forgot-password-email.html`

*Language: html | Lines: 108 | Size: 5.0 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('SecureVault - Recovery ID')}"></head>

<body class="glass-bg">
<div class="login-split-container">
    <!-- Left Panel: Recovery Identity -->
    <div class="login-info-panel animate__animated animate__fadeIn">
        <div class="mb-5 pt-2">
            <h1 class="display-4 fw-semibold mb-2 login-text-dynamic">Recovery</h1>
            <h1 class="fw-normal mb-3 text-premium-gradient d-flex align-items-center"
                style="font-size: 2.2rem; white-space: nowrap;">
                <div class="css-shield-logo">
                    <div class="shield-border"></div>
                    <div class="shield-body">
                        <i class="bi bi-envelope-check text-dynamic-elite opacity-25"
                           style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 2rem;"></i>
                    </div>
                </div>
                Email Vector
            </h1>
            <p class="lead login-text-dynamic fs-5 mb-3">Request a high-security transmission code to your
                registered communication channel.</p>
        </div>

        <div class="feature-highlights">
            <div class="feature-item">
                <div class="feature-icon">
                    <i class="bi bi-envelope"></i>
                </div>
                <div>
                    <h4 class="fw-bold mb-1 login-text-dynamic" style="opacity: 1 !important;">Thermal OTP</h4>
                    <p class="login-text-dynamic small mb-0">6-digit verification code valid for 15 minutes.</p>
                </div>
            </div>
        </div>

        <div class="mt-auto pt-2">
            <p class="small login-text-dynamic">&copy; 2026 SecureVault. Security Refined.</p>
        </div>
    </div>

    <!-- Right Panel: Identification Form -->
    <div class="login-form-panel animate__animated animate__fadeIn">
        <div class="glass-card p-4 p-md-5 mx-3" style="width: 100%; max-width: 480px;">
            <div class="d-flex align-items-center justify-content-center mb-4">
                <h2 class="fw-bold login-text-dynamic mb-0 login-title"
                    style="letter-spacing: 3px; font-size: 2rem;">SEND CODE
                </h2>
            </div>
            <div class="mx-auto bg-secondary bg-opacity-25 mb-4 pb-2" style="height: 2px; width: 60px;"></div>

            <p class="text-dynamic-elite-muted text-center small mb-4">Enter your registered email to receive a
                secure access code.</p>

            <div th:if="${error}"
                 class="alert alert-danger bg-danger bg-opacity-10 border-0 text-danger small mb-4 shadow-sm">
                <i class="bi bi-exclamation-triangle-fill me-2"></i><span th:text="${error}"></span>
            </div>

            <form th:action="@{/forgot-password/send-otp}" method="post">
                <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />

                <div class="mb-5">
                    <label class="form-label small text-uppercase fw-bold text-dynamic-elite-muted mb-2 ms-1"
                           style="letter-spacing: 1px;">Registered Email</label>
                    <div class="input-group">
                            <span
                                    class="input-group-text bg-white bg-opacity-5 border-secondary border-opacity-25 text-dynamic-elite-muted">
                                <i class="bi bi-envelope"></i>
                            </span>
                        <input type="email" name="email" class="form-control glass-input-elite"
                               placeholder="your-email@example.com" required autofocus />
                    </div>
                </div>

                <div class="d-grid mb-4">
                    <button type="submit" class="btn btn-maroon-elite py-3 fw-bold">
                        SEND ACCESS CODE
                    </button>
                </div>

                <div class="text-center pt-2 border-top border-secondary border-opacity-25">
                    <a th:href="@{/forgot-password}"
                       class="text-decoration-none text-dynamic-elite-muted small hover-white">
                        <i class="bi bi-arrow-left me-2"></i>Choose another method
                    </a>
                </div>
                <div class="text-center mt-3">
                    <a th:href="@{/}" class="text-decoration-none text-dynamic-elite-muted small hover-white">
                        <i class="bi bi-house-door me-1"></i>Back to Home
                    </a>
                </div>
            </form>
        </div>
    </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<style>
    .hover-white:hover {
        color: white !important;
    }
</style>
</body>

</html>
```

## `src\main\resources\templates\auth\forgot-password-reset.html`

*Language: html | Lines: 115 | Size: 5.4 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('SecureVault - Final Authorization')}"></head>

<body class="glass-bg">
<div class="login-split-container">
    <!-- Left Panel: Recovery Identity -->
    <div class="login-info-panel animate__animated animate__fadeIn">
        <div class="mb-5 pt-2">
            <h1 class="display-4 fw-semibold mb-2 login-text-dynamic">Re-encryption</h1>
            <h1 class="fw-normal mb-3 text-premium-gradient d-flex align-items-center"
                style="font-size: 2.2rem; white-space: nowrap;">
                <div class="css-shield-logo">
                    <div class="shield-border"></div>
                    <div class="shield-body">
                        <i class="bi bi-key text-dynamic-elite opacity-25"
                           style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 2rem;"></i>
                    </div>
                </div>
                Master Key
            </h1>
            <p class="lead login-text-dynamic fs-5 mb-3">Verification finalized. Generate your new primary
                encryption key to re-establish vault sovereignty.</p>
        </div>

        <div class="feature-highlights">
            <div class="feature-item">
                <div class="feature-icon">
                    <i class="bi bi-lock-fill"></i>
                </div>
                <div>
                    <h4 class="fw-bold mb-1 login-text-dynamic" style="opacity: 1 !important;">Zero-Knowledge</h4>
                    <p class="login-text-dynamic small mb-0">Your new key starts a new encryption cycle for all your
                        data.</p>
                </div>
            </div>
        </div>

        <div class="mt-auto pt-2">
            <p class="small login-text-dynamic">&copy; 2026 SecureVault. Security Refined.</p>
        </div>
    </div>

    <!-- Right Panel: Reset Form -->
    <div class="login-form-panel animate__animated animate__fadeIn">
        <div class="glass-card p-4 p-md-5 mx-3" style="width: 100%; max-width: 480px;">
            <div class="d-flex align-items-center justify-content-center mb-4">
                <h2 class="fw-bold login-text-dynamic mb-0 login-title"
                    style="letter-spacing: 3px; font-size: 2rem;">RESET KEY
                </h2>
            </div>
            <div class="mx-auto bg-secondary bg-opacity-25 mb-4 pb-2" style="height: 2px; width: 60px;"></div>

            <p class="text-dynamic-elite-muted text-center small mb-4">Configure your new master access key. Ensure
                it is distinct and highly complex.</p>

            <div th:if="${error}"
                 class="alert alert-danger bg-danger bg-opacity-10 border-0 text-danger small mb-4 shadow-sm">
                <i class="bi bi-exclamation-triangle-fill me-2"></i><span th:text="${error}"></span>
            </div>
            <div th:if="${success}"
                 class="alert alert-success bg-success bg-opacity-10 border-0 text-success small mb-4 shadow-sm">
                <i class="bi bi-check-circle-fill me-2"></i><span th:text="${success}"></span>
            </div>

            <form th:action="@{/forgot-password/reset}" method="post">
                <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />
                <input type="hidden" name="email" th:value="${email}" />

                <div class="mb-4">
                    <label class="form-label small text-uppercase fw-bold text-dynamic-elite-muted mb-2 ms-1"
                           style="letter-spacing: 1px;">New Master Password</label>
                    <input type="password" name="password" class="form-control glass-input-elite"
                           placeholder="Enter new key" required autofocus />
                </div>

                <div class="mb-5">
                    <label class="form-label small text-uppercase fw-bold text-dynamic-elite-muted mb-2 ms-1"
                           style="letter-spacing: 1px;">Confirm Master Password</label>
                    <input type="password" name="confirmPassword" class="form-control glass-input-elite"
                           placeholder="Re-enter for validation" required />
                </div>

                <div class="d-grid mb-4">
                    <button type="submit" class="btn btn-maroon-elite py-3 fw-bold">
                        REINITIALIZE VAULT ACCESS
                    </button>
                </div>

                <div class="text-center pt-2 border-top border-secondary border-opacity-25">
                    <a th:href="@{/auth/login}"
                       class="text-decoration-none text-dynamic-elite-muted small hover-white">
                        <i class="bi bi-x-circle me-2"></i>Abort and Return to Login
                    </a>
                </div>
                <div class="text-center mt-3">
                    <a th:href="@{/}" class="text-decoration-none text-dynamic-elite-muted small hover-white">
                        <i class="bi bi-house-door me-1"></i>Back to Home
                    </a>
                </div>
            </form>
        </div>
    </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<style>
    .hover-white:hover {
        color: white !important;
    }
</style>
</body>

</html>
```

## `src\main\resources\templates\auth\forgot-password-method.html`

*Language: html | Lines: 135 | Size: 6.4 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('SecureVault - Recovery Method')}"></head>

<body class="glass-bg">
<div class="login-split-container">
    <!-- Left Panel: Recovery Branding -->
    <div class="login-info-panel animate__animated animate__fadeIn">
        <div class="mb-5 pt-2">
            <h1 class="display-4 fw-semibold mb-2 login-text-dynamic">Recovery</h1>
            <h1 class="fw-normal mb-3 text-premium-gradient d-flex align-items-center"
                style="font-size: 2.2rem; white-space: nowrap;">
                <div class="css-shield-logo">
                    <div class="shield-border"></div>
                    <div class="shield-body">
                        <div class="shield-circuits"></div>
                        <div class="lock-body"></div>
                        <div class="lock-shackle"></div>
                        <div class="lock-keyhole"></div>
                    </div>
                </div>
                Protocols
            </h1>
            <p class="lead login-text-dynamic fs-5 mb-3">Re-establish access to your identity vault through
                authorized
                recovery vectors.</p>
        </div>

        <div class="feature-highlights">
            <div class="feature-item">
                <div class="feature-icon">
                    <i class="bi bi-shield-lock"></i>
                </div>
                <div>
                    <h4 class="fw-bold mb-1 login-text-dynamic" style="opacity: 1 !important;">Secure Reset</h4>
                    <p class="login-text-dynamic small mb-0">Multi-layered verification to ensure only you can
                        recover
                        your data.</p>
                </div>
            </div>
            <div class="feature-item">
                <div class="feature-icon">
                    <i class="bi bi-patch-check"></i>
                </div>
                <div>
                    <h4 class="fw-bold mb-1 login-text-dynamic" style="opacity: 1 !important;">Verified Identity
                    </h4>
                    <p class="login-text-dynamic small mb-0">Use your registered email or pre-set security questions
                        to
                        prove ownership.</p>
                </div>
            </div>
        </div>

        <div class="mt-auto pt-2">
            <p class="small login-text-dynamic">&copy; 2026 SecureVault. Security Refined.</p>
        </div>
    </div>

    <!-- Right Panel: Method Selection -->
    <div class="login-form-panel animate__animated animate__fadeIn">
        <div class="glass-card p-4 p-md-5 mx-3" style="width: 100%; max-width: 480px;">
            <div class="d-flex align-items-center justify-content-center mb-4">
                <h2 class="fw-bold login-text-dynamic mb-0 login-title"
                    style="letter-spacing: 3px; font-size: 2rem;">RECOVERY
                </h2>
            </div>
            <div class="mx-auto bg-secondary bg-opacity-25 mb-4 pb-2" style="height: 2px; width: 60px;"></div>

<!--            <div-->
<!--                    class="alert alert-warning bg-warning bg-opacity-10 border-0 text-warning small mb-4 p-3 d-flex align-items-start shadow-sm">-->
<!--                <i class="bi bi-exclamation-triangle-fill me-3 fs-5"></i>-->
<!--                <div>-->
<!--                    <strong class="d-block mb-1">CRITICAL WARNING</strong>-->
<!--                    Resetting your master key will result in the loss of encrypted records.-->
<!--                </div>-->
<!--            </div>-->

            <p class="text-dynamic-elite-muted text-center small mb-4">Select an authorized recovery method:</p>

            <div class="d-grid gap-3">
                <!-- Email OTP Method -->
                <a th:href="@{/forgot-password/email}"
                   class="btn-elite-outline w-100 text-start bg-white bg-opacity-5 py-3 px-4 text-decoration-none rounded-3 transition-all">
                    <div class="d-flex align-items-center">
                        <div class="rounded-circle bg-primary bg-opacity-10 p-2 me-3">
                            <i class="bi bi-envelope-at text-primary fs-3"></i>
                        </div>
                        <div>
                            <span class="d-block text-dynamic-elite fw-bold fs-6 mb-0">Email Identification</span>
                            <small class="text-dynamic-elite-muted opacity-75">Receive a 6-digit access code</small>
                        </div>
                    </div>
                </a>

                <!-- Security Questions Method -->
                <a th:href="@{/forgot-password/questions}"
                   class="btn-elite-outline w-100 text-start bg-white bg-opacity-5 py-3 px-4 text-decoration-none rounded-3 transition-all">
                    <div class="d-flex align-items-center">
                        <div class="rounded-circle bg-secondary bg-opacity-10 p-2 me-3">
                            <i class="bi bi-patch-question text-secondary fs-3"></i>
                        </div>
                        <div>
                            <span class="d-block text-dynamic-elite fw-bold fs-6 mb-0">Security Protocols</span>
                            <small class="text-dynamic-elite-muted opacity-75">Answer personalized audit
                                questions</small>
                        </div>
                    </div>
                </a>
            </div>

            <div class="text-center mt-5 pt-4 border-top border-secondary border-opacity-25">
                <a th:href="@{/auth/login}" class="text-decoration-none text-dynamic-elite-muted small hover-white">
                    <i class="bi bi-arrow-left me-2"></i>Abort Recovery & Return to Login
                </a>
            </div>
            <div class="text-center mt-3">
                <a th:href="@{/}" class="text-decoration-none text-dynamic-elite-muted small hover-white">
                    <i class="bi bi-house-door me-1"></i>Back to Home
                </a>
            </div>
        </div>
    </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<style>
    .hover-white:hover {
        color: white !important;
    }
</style>
</body>

</html>
```

## `src\main\resources\templates\auth\forgot-password-questions.html`

*Language: html | Lines: 103 | Size: 4.7 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('SecureVault - Recovery ID')}"></head>

<body class="glass-bg">
<div class="login-split-container">
    <!-- Left Panel: Recovery Identity -->
    <div class="login-info-panel animate__animated animate__fadeIn">
        <div class="mb-5 pt-2">
            <h1 class="display-4 fw-semibold mb-2 login-text-dynamic">Identity</h1>
            <h1 class="fw-normal mb-3 text-premium-gradient d-flex align-items-center"
                style="font-size: 2.2rem; white-space: nowrap;">
                <div class="css-shield-logo">
                    <div class="shield-border"></div>
                    <div class="shield-body">
                        <i class="bi bi-person-badge text-dynamic-elite opacity-25"
                           style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 2rem;"></i>
                    </div>
                </div>
                Verification
            </h1>
            <p class="lead login-text-dynamic fs-5 mb-3">Provide your primary account identifier to initiate
                authorized audit protocols.</p>
        </div>

        <div class="feature-highlights">
            <div class="feature-item">
                <div class="feature-icon">
                    <i class="bi bi-search"></i>
                </div>
                <div>
                    <h4 class="fw-bold mb-1 login-text-dynamic" style="opacity: 1 !important;">Account Lookup</h4>
                    <p class="login-text-dynamic small mb-0">System scan to locate your security profile and
                        questions.</p>
                </div>
            </div>
        </div>

        <div class="mt-auto pt-2">
            <p class="small login-text-dynamic">&copy; 2026 SecureVault. Security Refined.</p>
        </div>
    </div>

    <!-- Right Panel: Identification Form -->
    <div class="login-form-panel animate__animated animate__fadeIn">
        <div class="glass-card p-4 p-md-5 mx-3" style="width: 100%; max-width: 480px;">
            <div class="d-flex align-items-center justify-content-center mb-4">
                <h2 class="fw-bold login-text-dynamic mb-0 login-title"
                    style="letter-spacing: 3px; font-size: 2rem;">AUDIT START
                </h2>
            </div>
            <div class="mx-auto bg-secondary bg-opacity-25 mb-4 pb-2" style="height: 2px; width: 60px;"></div>

            <p class="text-dynamic-elite-muted text-center small mb-4">Enter the email associated with your vault to
                retrieve security questions.</p>

            <div th:if="${error}"
                 class="alert alert-danger bg-danger bg-opacity-10 border-0 text-danger small mb-4 shadow-sm">
                <i class="bi bi-exclamation-triangle-fill me-2"></i><span th:text="${error}"></span>
            </div>

            <form th:action="@{/forgot-password/questions}" method="post">
                <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />

                <div class="mb-5">
                    <label class="form-label small text-uppercase fw-bold text-dynamic-elite-muted mb-2 ms-1"
                           style="letter-spacing: 1px;">Registered Email</label>
                    <input type="email" name="email" class="form-control glass-input-elite"
                           placeholder="your-email@example.com" required autofocus />
                </div>

                <div class="d-grid mb-4">
                    <button type="submit" class="btn btn-maroon-elite py-3 fw-bold">
                        CONTINUE TO AUDIT
                    </button>
                </div>

                <div class="text-center pt-2 border-top border-secondary border-opacity-25">
                    <a th:href="@{/forgot-password}"
                       class="text-decoration-none text-dynamic-elite-muted small hover-white">
                        <i class="bi bi-arrow-left me-2"></i>Choose another method
                    </a>
                </div>
                <div class="text-center mt-3">
                    <a th:href="@{/}" class="text-decoration-none text-dynamic-elite-muted small hover-white">
                        <i class="bi bi-house-door me-1"></i>Back to Home
                    </a>
                </div>
            </form>
        </div>
    </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<style>
    .hover-white:hover {
        color: white !important;
    }
</style>
</body>

</html>
```

## `src\main\resources\templates\auth\forgot-password-verify-otp.html`

*Language: html | Lines: 111 | Size: 5.1 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('SecureVault - OTP Verification')}"></head>

<body class="glass-bg">
<div class="login-split-container">
    <!-- Left Panel: Recovery Identity -->
    <div class="login-info-panel animate__animated animate__fadeIn">
        <div class="mb-5 pt-2">
            <h1 class="display-4 fw-semibold mb-2 login-text-dynamic">Authorization</h1>
            <h1 class="fw-normal mb-3 text-premium-gradient d-flex align-items-center"
                style="font-size: 2.2rem; white-space: nowrap;">
                <div class="css-shield-logo">
                    <div class="shield-border"></div>
                    <div class="shield-body">
                        <i class="bi bi-shield-check text-dynamic-elite opacity-25"
                           style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 2rem;"></i>
                    </div>
                </div>
                Verify Code
            </h1>
            <p class="lead login-text-dynamic fs-5 mb-3">Identity transmission intercepted. Provide the 6-digit
                access code to authorize session reset.</p>
        </div>

        <div class="feature-highlights">
            <div class="feature-item">
                <div class="feature-icon">
                    <i class="bi bi-cpu"></i>
                </div>
                <div>
                    <h4 class="fw-bold mb-1 login-text-dynamic" style="opacity: 1 !important;">Audit Log</h4>
                    <p class="login-text-dynamic small mb-0">Transmission successfully routed to registered
                        endpoint.</p>
                </div>
            </div>
        </div>

        <div class="mt-auto pt-2">
            <p class="small login-text-dynamic">&copy; 2026 SecureVault. Security Refined.</p>
        </div>
    </div>

    <!-- Right Panel: Verification Form -->
    <div class="login-form-panel animate__animated animate__fadeIn">
        <div class="glass-card p-4 p-md-5 mx-3" style="width: 100%; max-width: 480px;">
            <div class="d-flex align-items-center justify-content-center mb-4">
                <h2 class="fw-bold login-text-dynamic mb-0 login-title"
                    style="letter-spacing: 3px; font-size: 2rem;">IDENTIFY
                </h2>
            </div>
            <div class="mx-auto bg-secondary bg-opacity-25 mb-4 pb-2" style="height: 2px; width: 60px;"></div>

            <p class="text-dynamic-elite-muted text-center small mb-4">
                Enter the 6-digit verification code sent to:<br>
                <strong class="text-dynamic-elite fw-bold" th:text="${session.resetEmail}"></strong>
            </p>

            <div th:if="${error}"
                 class="alert alert-danger bg-danger bg-opacity-10 border-0 text-danger small mb-4 shadow-sm">
                <i class="bi bi-exclamation-triangle-fill me-2"></i><span th:text="${error}"></span>
            </div>
            <div th:if="${success}"
                 class="alert alert-success bg-success bg-opacity-10 border-0 text-success small mb-4 shadow-sm">
                <i class="bi bi-check-circle-fill me-2"></i><span th:text="${success}"></span>
            </div>

            <form th:action="@{/forgot-password/verify-otp}" method="post">
                <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />

                <div class="mb-5 text-center">
                    <input type="text" name="otp" class="form-control glass-input-elite text-center fw-bold fs-2"
                           placeholder="000 000" maxlength="6" pattern="[0-9]{6}" required autofocus
                           style="letter-spacing: 0.3em;" />
                    <small class="text-dynamic-elite-muted opacity-50 d-block mt-3 ls-1">Transmission valid
                        for 15
                        minutes.</small>
                </div>

                <div class="d-grid mb-4">
                    <button type="submit" class="btn btn-maroon-elite py-3 fw-bold">
                        VERIFY & AUTHORIZE
                    </button>
                </div>

                <div class="text-center pt-2 border-top border-secondary border-opacity-25">
                    <a th:href="@{/forgot-password/email}"
                       class="text-decoration-none text-dynamic-elite-muted small hover-white">
                        <i class="bi bi-arrow-left me-2"></i>Update Retrieval Vector
                    </a>
                </div>
                <div class="text-center mt-3">
                    <a th:href="@{/}" class="text-decoration-none text-dynamic-elite-muted small hover-white">
                        <i class="bi bi-house-door me-1"></i>Back to Home
                    </a>
                </div>
            </form>
        </div>
    </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<style>
    .hover-white:hover {
        color: white !important;
    }
</style>
</body>

</html>
```

## `src\main\resources\templates\auth\forgot-password-verify-questions.html`

*Language: html | Lines: 133 | Size: 6.3 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('SecureVault - Identity Verification')}"></head>

<body class="glass-bg">
<div class="login-split-container">
    <!-- Left Panel: Recovery Identity -->
    <div class="login-info-panel animate__animated animate__fadeIn">
        <div class="mb-5 pt-2">
            <h1 class="display-4 fw-semibold mb-2 login-text-dynamic">Challenge</h1>
            <h1 class="fw-normal mb-3 text-premium-gradient d-flex align-items-center"
                style="font-size: 2.2rem; white-space: nowrap;">
                <div class="css-shield-logo">
                    <div class="shield-border"></div>
                    <div class="shield-body">
                        <i class="bi bi-question-diamond text-dynamic-elite opacity-25"
                           style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 2rem;"></i>
                    </div>
                </div>
                Verification
            </h1>
            <p class="lead login-text-dynamic fs-5 mb-3">Identity confirmed. Now provide the authorized responses to
                your pre-set security protocols.</p>
        </div>

        <div class="feature-highlights">
            <div class="feature-item">
                <div class="feature-icon">
                    <i class="bi bi-patch-question"></i>
                </div>
                <div>
                    <h4 class="fw-bold mb-1 login-text-dynamic" style="opacity: 1 !important;">Security Protocols
                    </h4>
                    <p class="login-text-dynamic small mb-0">Answering your personalized questions ensures
                        zero-knowledge security.</p>
                </div>
            </div>
        </div>

        <div class="mt-auto pt-2">
            <p class="small login-text-dynamic">&copy; 2026 SecureVault. Security Refined.</p>
        </div>
    </div>

    <!-- Right Panel: Verification Form -->
    <div class="login-form-panel animate__animated animate__fadeIn">
        <div class="glass-card p-4 p-md-5 mx-3" style="width: 100%; max-width: 480px;">
            <div class="d-flex align-items-center justify-content-center mb-4">
                <h2 class="fw-bold login-text-dynamic mb-0 login-title"
                    style="letter-spacing: 3px; font-size: 2rem;">AUTHENTICATE
                </h2>
            </div>
            <div class="mx-auto bg-secondary bg-opacity-25 mb-4 pb-2" style="height: 2px; width: 60px;"></div>

            <p class="text-dynamic-elite-muted text-center small mb-5">Provide the exact answers to your registered
                security questions.</p>

            <div th:if="${error}"
                 class="alert alert-danger bg-danger bg-opacity-10 border-0 text-danger small mb-4 shadow-sm">
                <i class="bi bi-exclamation-triangle-fill me-2"></i><span th:text="${error}"></span>
            </div>

            <form th:action="@{/forgot-password/questions/verify}" method="post">
                <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />

                <div class="mb-4">
                    <label class="form-label small text-uppercase fw-bold text-dynamic-elite-muted mb-2 ms-1"
                           style="letter-spacing: 1px;">Target Email</label>
                    <input type="email" name="email" th:value="${email}" class="form-control glass-input-elite"
                           placeholder="your-email@example.com" required readonly />
                </div>

                <div class="mb-4">
                    <label class="form-label small text-uppercase fw-bold text-maroon-glow mb-2 ms-1"
                           style="letter-spacing: 1px; font-size: 0.85rem;"
                           th:text="${question1} ?: 'Security Question 1'"></label>
                    <input type="password" name="answer1" class="form-control glass-input-elite"
                           placeholder="Enter your answer" required autofocus />
                </div>

                <div class="mb-4">
                    <label class="form-label small text-uppercase fw-bold text-maroon-glow mb-2 ms-1"
                           style="letter-spacing: 1px; font-size: 0.85rem;"
                           th:text="${question2} ?: 'Security Question 2'"></label>
                    <input type="password" name="answer2" class="form-control glass-input-elite"
                           placeholder="Enter your answer" required />
                </div>

                <div class="mb-5">
                    <label class="form-label small text-uppercase fw-bold text-maroon-glow mb-2 ms-1"
                           style="letter-spacing: 1px; font-size: 0.85rem;"
                           th:text="${question3} ?: 'Security Question 3'"></label>
                    <input type="password" name="answer3" class="form-control glass-input-elite"
                           placeholder="Enter your answer" required />
                </div>

                <div class="d-grid mb-4">
                    <button type="submit" class="btn btn-maroon-elite py-3 fw-bold">
                        VERIFY ANSWERS
                    </button>
                </div>

                <div class="text-center pt-2 border-top border-secondary border-opacity-25">
                    <a th:href="@{/forgot-password}"
                       class="text-decoration-none text-dynamic-elite-muted small hover-white">
                        <i class="bi bi-arrow-left me-2"></i>Choose another method
                    </a>
                </div>
                <div class="text-center mt-3">
                    <a th:href="@{/}" class="text-decoration-none text-dynamic-elite-muted small hover-white">
                        <i class="bi bi-house-door me-1"></i>Back to Home
                    </a>
                </div>
            </form>
        </div>
    </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<style>
    .hover-white:hover {
        color: white !important;
    }

    .text-maroon-glow {
        color: #ff3366;
        text-shadow: 0 0 10px rgba(255, 51, 102, 0.4);
    }
</style>
</body>

</html>
```

## `src\main\resources\templates\vault\form.html`

*Language: html | Lines: 154 | Size: 9.2 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head th:replace="~{fragments/layout :: head('Password Entry')}"></head>
<body class="d-flex flex-column min-vh-100 bg-light">
<nav th:replace="~{fragments/layout :: navbar}"></nav>

<div class="container py-4 flex-grow-1">
    <div class="row justify-content-center">
        <div class="col-md-8">
            <div class="d-flex align-items-center mb-4">
                <a th:href="@{/vault}" class="btn btn-outline-secondary btn-sm me-3">
                    <i class="bi bi-arrow-left"></i>
                </a>
                <h3 class="fw-bold mb-0">
                    <i class="bi bi-key me-2 text-primary"></i>
                    <span th:text="${editing} ? 'Edit Password Entry' : 'Add New Password'"></span>
                </h3>
            </div>

            <div th:if="${error}" class="alert alert-danger"><i class="bi bi-exclamation-triangle me-2"></i><span th:text="${error}"></span></div>

            <div class="card border-0 shadow-sm">
                <div class="card-body p-4">
                    <form th:action="${editing} ? '/vault/edit/' + ${entryId} : '/vault/add'" method="post">
                        <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}"/>
                        <input th:if="${editing}" type="hidden" name="id" th:value="${entryDto.id}"/>

                        <div class="row g-3 mb-4">
                            <div class="col-md-6">
                                <label class="form-label fw-medium">Account Name <span class="text-danger">*</span></label>
                                <input type="text" name="accountName" class="form-control" required
                                       th:value="${entryDto.accountName}" placeholder="e.g. Gmail, Facebook"/>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-medium">Website URL</label>
                                <input type="url" name="websiteUrl" class="form-control"
                                       th:value="${entryDto.websiteUrl}" placeholder="https://example.com"/>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-medium">Username / Email</label>
                                <input type="text" name="usernameOrEmail" class="form-control"
                                       th:value="${entryDto.usernameOrEmail}" placeholder="your@email.com"/>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-medium">Category</label>
                                <select name="category" class="form-select">
                                    <option th:each="cat : ${categories}" th:value="${cat}" th:text="${cat}"
                                            th:selected="${entryDto.category == cat}"></option>
                                </select>
                            </div>
                            <div class="col-md-12">
                                <label class="form-label fw-medium">Password <span class="text-danger">*</span></label>
                                <div class="input-group">
                                    <input type="password" name="password" id="entryPwd" class="form-control" required
                                           th:value="${entryDto.password}" placeholder="Enter or generate a strong password"
                                           oninput="checkStrength(this.value)"/>
                                    <button type="button" class="btn btn-outline-secondary" onclick="togglePwd('entryPwd',this)">
                                        <i class="bi bi-eye"></i>
                                    </button>
                                    <button type="button" class="btn btn-outline-primary" onclick="generateAndFill()">
                                        <i class="bi bi-shuffle me-1"></i>Generate
                                    </button>
                                </div>
                                <div class="mt-1">
                                    <div class="progress" style="height:5px">
                                        <div id="strengthBar" class="progress-bar" style="width:0%"></div>
                                    </div>
                                    <small id="strengthLabel" class="text-muted"></small>
                                </div>
                            </div>
                            <div class="col-md-12">
                                <label class="form-label fw-medium">Notes</label>
                                <textarea name="notes" class="form-control" rows="3"
                                          th:text="${entryDto.notes}" placeholder="Optional notes (will be encrypted)"></textarea>
                            </div>
                            <div class="col-md-12">
                                <div class="form-check">
                                    <input type="checkbox" name="favorite" class="form-check-input" id="favoriteCheck"
                                           th:checked="${entryDto.favorite}"/>
                                    <label class="form-check-label" for="favoriteCheck">
                                        <i class="bi bi-star-fill text-warning me-1"></i>Mark as Favorite
                                    </label>
                                </div>
                            </div>
                        </div>

                        <!-- Master Password Verification -->
                        <div class="alert alert-info border-0 rounded-3 mb-3">
                            <i class="bi bi-info-circle me-2"></i>
                            <strong>Security Requirement:</strong> Enter your master password to encrypt and save this entry.
                        </div>
                        <div class="mb-4">
                            <label class="form-label fw-medium">Master Password <span class="text-danger">*</span></label>
                            <div class="input-group">
                                <span class="input-group-text"><i class="bi bi-lock-fill"></i></span>
                                <input type="password" name="masterPassword" id="masterPwd" class="form-control" required
                                       placeholder="Enter your master password to save"/>
                                <button type="button" class="btn btn-outline-secondary" onclick="togglePwd('masterPwd',this)">
                                    <i class="bi bi-eye"></i>
                                </button>
                            </div>
                        </div>

                        <div class="d-flex gap-3">
                            <button type="submit" class="btn btn-primary fw-semibold px-4">
                                <i class="bi bi-save me-2"></i><span th:text="${editing} ? 'Update Entry' : 'Save Entry'"></span>
                            </button>
                            <a th:href="@{/vault}" class="btn btn-outline-secondary">Cancel</a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>

<footer th:replace="~{fragments/layout :: footer}"></footer>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<script>
    function togglePwd(id, btn) {
        const input = document.getElementById(id);
        const icon = btn.querySelector('i');
        input.type = input.type === 'password' ? 'text' : 'password';
        icon.className = input.type === 'password' ? 'bi bi-eye' : 'bi bi-eye-slash';
    }
    function generateAndFill() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%^&*';
        let pwd = '';
        for (let i = 0; i < 16; i++) pwd += chars[Math.floor(Math.random() * chars.length)];
        const input = document.getElementById('entryPwd');
        input.type = 'text';
        input.value = pwd;
        checkStrength(pwd);
    }
    function checkStrength(pwd) {
        let score = 0;
        if (pwd.length >= 8) score++;
        if (pwd.length >= 12) score++;
        if (/[A-Z]/.test(pwd)) score++;
        if (/[a-z]/.test(pwd)) score++;
        if (/[0-9]/.test(pwd)) score++;
        if (/[^A-Za-z0-9]/.test(pwd)) score++;
        const bar = document.getElementById('strengthBar');
        const label = document.getElementById('strengthLabel');
        const pct = (score / 6) * 100;
        bar.style.width = pct + '%';
        if (score <= 2) { bar.className = 'progress-bar bg-danger'; label.textContent = 'Weak'; label.className = 'text-danger small'; }
        else if (score <= 4) { bar.className = 'progress-bar bg-warning'; label.textContent = 'Medium'; label.className = 'text-warning small'; }
        else { bar.className = 'progress-bar bg-success'; label.textContent = score >= 6 ? 'Very Strong' : 'Strong'; label.className = 'text-success small'; }
    }
</script>
</body>
</html>

```

## `src\main\resources\templates\vault\list.html`

*Language: html | Lines: 313 | Size: 18.9 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('Password Vault')}"></head>

<body class="d-flex flex-column min-vh-100 glass-bg">
<nav th:replace="~{fragments/layout :: navbar}"></nav>

<div class="container-fluid py-4 px-4 flex-grow-1">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-5">
        <div class="d-flex align-items-center">
            <div class="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center me-3 shadow-sm border border-primary border-opacity-25"
                 style="width: 50px; height: 50px;">
                <i class="bi bi-safe2-fill text-premium-gradient fs-4"></i>
            </div>
            <div>
                <h3 class="fw-bold mb-0">Password Vault</h3>
                <p class="text-muted small mb-0 ls-1 opacity-75">SECURE DATA REPOSITORY</p>
            </div>
        </div>
        <div class="d-flex gap-2">
            <a th:href="@{/vault/export}" class="btn btn-outline-secondary px-4 py-2 border-0">
                <i class="bi bi-arrow-left-right me-2"></i>Backup
            </a>
            <a th:href="@{/vault/add}" class="btn btn-elite-scifi btn-elite-primary px-4 py-2 border-0">
                <i class="bi bi-plus-lg me-2"></i>Add Secret
            </a>
        </div>
    </div>

    <!-- Alerts -->
    <div th:if="${success}" class="alert alert-success alert-dismissible fade show">
        <i class="bi bi-check-circle me-2"></i><span th:text="${success}"></span>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
    <div th:if="${error}" class="alert alert-danger alert-dismissible fade show">
        <span th:text="${error}"></span>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>

    <!-- Search & Filter Section (Elite "Elite Scifi" Version) -->
    <div class="filter-accent-box glass-card border-0 shadow-lg mb-5">
        <div class="corner-bracket corner-tl"></div>
        <div class="corner-bracket corner-tr"></div>
        <div class="corner-bracket corner-bl"></div>
        <div class="corner-bracket corner-br"></div>

        <div class="card-body p-3">
            <form th:action="@{/vault}" method="get" class="d-flex align-items-center flex-wrap gap-3">
                <!-- Expanding Search Portal -->
                <div class="search-expanding-portal" title="Initiate Record Scan">
                    <div class="search-icon">
                        <i class="bi bi-search"></i>
                    </div>
                    <input type="text" name="search" th:value="${search}" placeholder="Scan encrypted records..." />
                </div>

                <div class="scifi-divider d-none d-lg-block"></div>

                <!-- Custom Scifi Category Dropdown (Fixes white-box issue) -->
                <div class="flex-grow-1 flex-lg-grow-0" style="min-width: 240px;">
                    <div class="dropdown scifi-dropdown-container">
                        <i class="bi bi-tags position-absolute top-50 start-0 translate-middle-y ms-3 text-primary opacity-75"
                           style="z-index: 5;"></i>
                        <button class="btn scifi-dropdown-toggle dropdown-toggle" type="button"
                                id="categoryDropdown" data-bs-toggle="dropdown" aria-expanded="false">
                                <span id="categoryLabel"
                                      th:text="${selectedCategory != null ? selectedCategory : 'ALL CLASSIFICATIONS'}">ALL
                                    CLASSIFICATIONS</span>
                            <i class="bi bi-chevron-down ms-auto small opacity-50"></i>
                        </button>
                        <ul class="dropdown-menu scifi-dropdown-menu" aria-labelledby="categoryDropdown">
                            <li><a class="dropdown-item scifi-dropdown-item" href="javascript:void(0)"
                                   data-type="category" data-value="" data-label="ALL CLASSIFICATIONS"
                                   onclick="selectDropdown(this)">ALL CLASSIFICATIONS</a></li>
                            <li th:each="cat : ${categories}">
                                <a class="dropdown-item scifi-dropdown-item" href="javascript:void(0)"
                                   data-type="category" th:data-value="${cat}" th:data-label="${cat}"
                                   onclick="selectDropdown(this)" th:text="${cat}">CATEGORY</a>
                            </li>
                        </ul>
                        <input type="hidden" name="category" id="categoryInput" th:value="${selectedCategory}">
                    </div>
                </div>

                <!-- Custom Scifi Sort Dropdown -->
                <div class="flex-grow-1 flex-lg-grow-0" style="min-width: 200px;">
                    <div class="dropdown scifi-dropdown-container">
                        <i class="bi bi-sort-down position-absolute top-50 start-0 translate-middle-y ms-3 text-primary opacity-75"
                           style="z-index: 5;"></i>
                        <button class="btn scifi-dropdown-toggle dropdown-toggle" type="button" id="sortDropdown"
                                data-bs-toggle="dropdown" aria-expanded="false">
                                <span id="sortLabel"
                                      th:text="${sort == 'name' ? 'ALPHABETICAL' : (sort == 'updated' ? 'LAST MODIFIED' : 'DATE ADDED')}">DATE ADDED</span>
                            <i class="bi bi-chevron-down ms-auto small opacity-50"></i>
                        </button>
                        <ul class="dropdown-menu scifi-dropdown-menu" aria-labelledby="sortDropdown">
                            <li><a class="dropdown-item scifi-dropdown-item" href="javascript:void(0)"
                                   data-type="sort" data-value="created" data-label="DATE ADDED"
                                   onclick="selectDropdown(this)">DATE ADDED</a></li>
                            <li><a class="dropdown-item scifi-dropdown-item" href="javascript:void(0)"
                                   data-type="sort" data-value="updated" data-label="LAST MODIFIED"
                                   onclick="selectDropdown(this)">LAST MODIFIED</a></li>
                            <li><a class="dropdown-item scifi-dropdown-item" href="javascript:void(0)"
                                   data-type="sort" data-value="name" data-label="ALPHABETICAL"
                                   onclick="selectDropdown(this)">ALPHABETICAL</a></li>
                        </ul>
                        <input type="hidden" name="sort" id="sortInput" th:value="${sort}">
                    </div>
                </div>

                <script>
                    function selectDropdown(element) {
                        const type = element.getAttribute('data-type');
                        const value = element.getAttribute('data-value');
                        const label = element.getAttribute('data-label');

                        document.getElementById(type + 'Input').value = value;
                        document.getElementById(type + 'Label').innerText = label;
                        document.getElementById(type + 'Input').form.submit();
                    }
                </script>

                <input type="hidden" name="view" id="viewInput" th:value="${viewMode}">

                <div class="btn-group" role="group" aria-label="View toggle">
                    <a th:href="@{/vault(search=${search}, category=${selectedCategory}, sort=${sort}, view='list')}"
                       class="btn btn-outline-secondary"
                       th:classappend="${viewMode == 'list'} ? ' active' : ''">
                        <i class="bi bi-list-ul"></i>
                    </a>
                    <a th:href="@{/vault(search=${search}, category=${selectedCategory}, sort=${sort}, view='grid')}"
                       class="btn btn-outline-secondary"
                       th:classappend="${viewMode == 'grid'} ? ' active' : ''">
                        <i class="bi bi-grid-3x3-gap"></i>
                    </a>
                </div>

                <!-- Reset Vector -->
                <a th:href="@{/vault}" class="btn btn-outline-secondary border-0 px-3 opacity-75 hover-opacity-100"
                   title="Reset Filters">
                    <i class="bi bi-arrow-counterclockwise fs-5"></i>
                </a>

                <button type="submit" class="btn btn-maroon-elite px-4 d-none">SCAN</button>
            </form>
        </div>
    </div>

    <!-- Entry Count -->
    <p class="text-muted mb-3">
        <i class="bi bi-list-ul me-1"></i>
        <span th:text="${#lists.size(entries)}">0</span> password(s) found
    </p>

    <!-- Empty State -->
    <div th:if="${#lists.isEmpty(entries)}" class="text-center py-5">
        <i class="bi bi-inbox text-muted" style="font-size:4rem"></i>
        <h5 class="text-muted mt-3">No passwords found</h5>
        <a th:href="@{/vault/add}" class="btn btn-primary mt-2">Add Your First Password</a>
    </div>

    <!-- Password List (Horizontal Layout) -->
    <div th:if="${!#lists.isEmpty(entries) and viewMode == 'list'}" class="d-flex flex-column gap-3">
        <div th:each="entry : ${entries}" class="card glass-card border-0 shadow-sm hover-card">
            <div
                    class="card-body p-3 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">

                <!-- Account Details -->
                <div class="d-flex align-items-center flex-grow-1 overflow-hidden" style="min-width: 0;">
                    <div class="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center flex-shrink-0 me-3 shadow-sm"
                         style="width: 45px; height: 45px;">
                        <i class="bi bi-globe text-primary fs-5"></i>
                    </div>
                    <div class="flex-grow-1 overflow-hidden">
                        <div class="d-flex align-items-center mb-1">
                            <h6 class="fw-bold mb-0 text-truncate me-2" th:text="${entry.accountName}"></h6>
                            <span th:if="${entry.favorite}" class="text-warning"><i
                                    class="bi bi-star-fill"></i></span>
                        </div>
                        <div class="d-flex flex-wrap gap-3 text-muted small">
                                <span class="text-truncate" style="max-width: 150px;"><i
                                        class="bi bi-person me-1"></i><span
                                        th:text="${entry.usernameOrEmail != null && !entry.usernameOrEmail.isEmpty() ? entry.usernameOrEmail : 'N/A'}"></span></span>
                            <span class="text-truncate" style="max-width: 150px;"><i
                                    class="bi bi-link-45deg me-1"></i><span
                                    th:text="${entry.websiteUrl != null ? entry.websiteUrl : ''}"></span></span>
                        </div>
                    </div>
                </div>

                <!-- Category & Strength -->
                <div class="d-flex flex-row align-items-center gap-4 px-md-3 border-start-md border-end-md border-secondary border-opacity-25"
                     style="min-width: 250px;">
                    <div class="d-flex flex-column" style="width: 90px;">
                            <span class="badge rounded-pill align-self-start fw-bold" th:text="${entry.category}"
                                  th:classappend="${entry.category.name() == 'BANKING'} ? ' bg-danger' : (${entry.category.name() == 'SOCIAL_MEDIA'} ? ' bg-info' : (${entry.category.name() == 'EMAIL'} ? ' bg-warning text-dark' : ' bg-secondary'))"></span>
                    </div>

                    <!-- Mini Strength Density Graph (Charcoal Aesthetic) -->
                    <div class="flex-grow-1 d-flex flex-column justify-content-center">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                                <span class="fw-bold text-muted small"
                                      style="font-size: 0.65rem; letter-spacing: 0.5px;">STRENGTH DENSITY</span>
                            <span class="fw-bold small" style="font-size: 0.65rem;"
                                  th:text="${(entry.id % 3 == 0) ? 'STRONG' : ((entry.id % 2 == 0) ? 'GOOD' : 'WEAK')}"
                                  th:classappend="${(entry.id % 3 == 0) ? 'text-primary' : ((entry.id % 2 == 0) ? 'text-primary opacity-75' : 'text-danger')}"></span>
                        </div>
                        <div class="density-graph-container d-flex align-items-end gap-1" style="height: 18px;">
                            <div th:each="i : ${#numbers.sequence(1, 12)}" class="density-bar rounded-top"
                                 th:style="|height: ${15 + (i * 7)}%;|"
                                 th:classappend="${(entry.id % 3 == 0) ? 'bg-primary filled' : ((entry.id % 2 == 0) ? (i <= 8 ? 'bg-primary filled' : 'bg-secondary empty') : (i <= 4 ? 'bg-danger filled-danger' : 'bg-secondary empty'))}">
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Actions -->
                <div class="d-flex align-items-center gap-2 flex-shrink-0 ms-md-auto">
                    <a th:href="@{/vault/view/{id}(id=${entry.id})}"
                       class="btn btn-sm btn-outline-primary px-3 rounded-pill fw-bold shadow-sm">
                        <i class="bi bi-eye me-1"></i>View
                    </a>
                    <a th:href="@{/vault/edit/{id}(id=${entry.id})}"
                       class="btn btn-sm btn-outline-secondary rounded-circle icon-btn border-0 text-muted hover-dark-icon"
                       style="width: 32px; height: 32px; padding: 0; line-height: 30px; text-align: center;">
                        <i class="bi bi-pencil fs-6"></i>
                    </a>
                    <form th:action="@{/vault/toggle-favorite/{id}(id=${entry.id})}" method="post" class="m-0">
                        <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />
                        <button type="submit" class="btn btn-sm rounded-circle icon-btn border-0"
                                style="width: 32px; height: 32px; padding: 0; line-height: 30px; text-align: center;"
                                th:classappend="${entry.favorite} ? 'text-warning' : 'text-muted hover-dark-icon'"
                                title="Toggle Favorite">
                            <i class="bi bi-star-fill fs-6"></i>
                        </button>
                    </form>
                    <button class="btn btn-sm btn-outline-danger rounded-circle icon-btn border-0 hover-danger-icon"
                            style="width: 32px; height: 32px; padding: 0; line-height: 30px; text-align: center;"
                            onclick="confirmDelete(this)" th:data-id="${entry.id}" th:data-name="${entry.accountName}">
                        <i class="bi bi-trash fs-6"></i>
                    </button>
                </div>

            </div>
        </div>
    </div>

    <div th:if="${!#lists.isEmpty(entries) and viewMode == 'grid'}" class="row g-4">
        <div th:each="entry : ${entries}" class="col-md-6 col-xl-4">
            <div class="card glass-card border-0 shadow-sm hover-card h-100">
                <div class="card-body d-flex flex-column">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                        <div>
                            <h5 class="fw-bold mb-1" th:text="${entry.accountName}">Account</h5>
                            <div class="text-muted small" th:text="${entry.usernameOrEmail != null && !entry.usernameOrEmail.isEmpty() ? entry.usernameOrEmail : 'N/A'}">username</div>
                        </div>
                        <span th:if="${entry.favorite}" class="text-warning"><i class="bi bi-star-fill"></i></span>
                    </div>
                    <div class="small text-muted mb-2"><i class="bi bi-link-45deg me-1"></i><span th:text="${entry.websiteUrl != null ? entry.websiteUrl : 'No website'}"></span></div>
                    <div class="mt-auto d-flex justify-content-between align-items-center pt-3">
                        <span class="badge rounded-pill bg-secondary" th:text="${entry.category}">OTHER</span>
                        <div class="d-flex gap-2 align-items-center">
                            <a th:href="@{/vault/view/{id}(id=${entry.id})}" class="btn btn-sm btn-outline-primary rounded-pill">View</a>
                            <a th:href="@{/vault/edit/{id}(id=${entry.id})}" class="btn btn-sm btn-outline-secondary rounded-circle icon-btn border-0 text-muted hover-dark-icon" style="width: 32px; height: 32px; padding: 0; line-height: 30px; text-align: center;">
                                <i class="bi bi-pencil fs-6"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Delete Modal -->
<div class="modal fade" id="deleteModal" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
            <div class="modal-header border-0">
                <h5 class="modal-title"><i class="bi bi-trash text-danger me-2"></i>Delete Password</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
                <p>Are you sure you want to delete <strong id="deleteEntryName"></strong>? This cannot be undone.
                </p>
            </div>
            <div class="modal-footer border-0">
                <button class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                <form id="deleteForm" method="post">
                    <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />
                    <button type="submit" class="btn btn-danger">Delete</button>
                </form>
            </div>
        </div>
    </div>
</div>

<footer th:replace="~{fragments/layout :: footer}"></footer>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<script>
    function confirmDelete(btn) {
        const id = btn.dataset.id;
        const name = btn.dataset.name;
        document.getElementById('deleteEntryName').textContent = name;
        document.getElementById('deleteForm').action = '/vault/delete/' + id;
        new bootstrap.Modal(document.getElementById('deleteModal')).show();
    }
</script>
</body>

</html>
```

## `src\main\resources\templates\vault\view.html`

*Language: html | Lines: 192 | Size: 10.5 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('View Password')}"></head>

<body class="d-flex flex-column min-vh-100 glass-bg">
<nav th:replace="~{fragments/layout :: navbar}"></nav>

<div class="container py-4 flex-grow-1">
    <div class="row justify-content-center">
        <div class="col-md-7">
            <div class="d-flex align-items-center mb-4">
                <a th:href="@{/vault}" class="btn btn-outline-secondary btn-sm me-3"><i
                        class="bi bi-arrow-left"></i></a>
                <h3 class="fw-bold mb-0"><i class="bi bi-eye me-2 text-primary"></i>View Entry</h3>
            </div>

            <div th:if="${error}" class="alert alert-danger"><span th:text="${error}"></span></div>

            <!-- Reveal Password Form -->
            <div th:if="${requiresAuth and (revealed == null or !revealed)}"
                 class="card glass-card border-0 shadow-sm mb-4">
                <div class="card-body p-4">
                    <div class="alert alert-warning border-0">
                        <i class="bi bi-shield-lock me-2"></i>
                        Enter your master password to reveal sensitive information.
                    </div>
                    <form th:action="@{/vault/view/{id}/reveal(id=${entry.id})}" method="post">
                        <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />
                        <div class="input-group mb-3">
                            <span class="input-group-text"><i class="bi bi-lock-fill"></i></span>
                            <input type="password" name="masterPassword" class="form-control glass-input" required
                                   placeholder="Master password" />
                            <button type="submit" class="btn btn-primary fw-semibold">
                                <i class="bi bi-unlock me-1"></i>Reveal
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div class="card glass-card border-0 shadow-sm">
                <div class="card-header bg-transparent border-0 pt-3 d-flex justify-content-between">
                    <h5 class="fw-bold mb-0" th:text="${entry.accountName}">Account</h5>
                    <span class="badge rounded-pill bg-secondary" th:text="${entry.category}"></span>
                </div>
                <div class="card-body p-4">
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="text-muted small fw-medium">Website</label>
                            <p class="mb-0" th:text="${entry.websiteUrl != null ? entry.websiteUrl : 'Not set'}">
                            </p>
                        </div>
                        <div class="col-md-6">
                            <label class="text-muted small fw-medium">Username / Email</label>
                            <div class="d-flex align-items-center gap-2">
                                <p class="mb-0" id="usernameVal"
                                   th:text="${entry.usernameOrEmail != null ? entry.usernameOrEmail : 'Not set'}">
                                </p>
                                <button class="btn btn-sm btn-outline-secondary" onclick="copyText('usernameVal')"
                                        th:if="${entry.usernameOrEmail != null}">
                                    <i class="bi bi-clipboard"></i>
                                </button>
                            </div>
                        </div>
                        <div class="col-md-12">
                            <label class="text-muted small fw-medium">Password</label>
                            <div th:if="${revealed != null and revealed}" class="d-flex align-items-center gap-2">
                                <div class="input-group">
                                    <input type="password" id="pwdField" class="form-control glass-input"
                                           th:value="${decryptedPassword}" readonly />
                                    <button class="btn btn-outline-secondary" type="button"
                                            onclick="togglePwdField()">
                                        <i class="bi bi-eye" id="eyeIcon"></i>
                                    </button>
                                    <button class="btn btn-outline-primary" type="button" onclick="copyPwd()">
                                        <i class="bi bi-clipboard"></i>
                                    </button>
                                </div>
                            </div>
                            <div th:if="${revealed == null or !revealed}">
                                <p class="mb-0 text-muted fst-italic">
                                    &#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;
                                </p>
                                <small class="text-muted">Enter master password above to reveal</small>
                            </div>
                        </div>
                        <div th:if="${revealed != null and revealed and decryptedNotes != null}" class="col-md-12">
                            <label class="text-muted small fw-medium">Notes</label>
                            <p class="mb-0" th:text="${decryptedNotes}"></p>
                        </div>
                        <div class="col-md-6">
                            <label class="text-muted small fw-medium">Added</label>
                            <p class="mb-0 small"
                               th:text="${#temporals.format(entry.createdAt, 'MMM dd, yyyy HH:mm')}"></p>
                        </div>
                        <div class="col-md-6" th:if="${entry.updatedAt != null}">
                            <label class="text-muted small fw-medium">Last Modified</label>
                            <p class="mb-0 small"
                               th:text="${#temporals.format(entry.updatedAt, 'MMM dd, yyyy HH:mm')}"></p>
                        </div>
                    </div>

                    <!-- Action Buttons -->
                    <div class="d-flex gap-2 mt-4 pt-3 border-top flex-wrap">
                        <a th:href="@{/vault/edit/{id}(id=${entry.id})}" class="btn btn-outline-primary">
                            <i class="bi bi-pencil me-1"></i>Edit
                        </a>
                        <form th:action="@{/vault/toggle-favorite/{id}(id=${entry.id})}" method="post">
                            <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />
                            <button type="submit" class="btn"
                                    th:class="${entry.favorite} ? 'btn btn-warning' : 'btn btn-outline-warning'">
                                <i class="bi bi-star-fill me-1"></i>
                                <span th:text="${entry.favorite} ? 'Remove Favorite' : 'Add Favorite'"></span>
                            </button>
                        </form>

                        <!-- DELETE BUTTON -->
                        <button type="button" class="btn btn-outline-danger ms-auto" onclick="confirmDelete()">
                            <i class="bi bi-trash me-1"></i>Delete
                        </button>
                        <form th:action="@{/vault/delete/{id}(id=${entry.id})}" method="post" id="deleteForm">
                            <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Delete Confirmation Modal -->
<div class="modal fade" id="deleteModal" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow">
            <div class="modal-header border-0">
                <h5 class="modal-title text-danger"><i class="bi bi-exclamation-triangle me-2"></i>Delete Entry</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
                Are you sure you want to delete this password entry? <strong>This cannot be undone.</strong>
            </div>
            <div class="modal-footer border-0">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="button" class="btn btn-danger"
                        onclick="document.getElementById('deleteForm').submit()">
                    <i class="bi bi-trash me-1"></i>Yes, Delete
                </button>
            </div>
        </div>
    </div>
</div>

<div id="copyToast" class="position-fixed bottom-0 end-0 p-3" style="z-index:1100">
    <div class="toast align-items-center text-bg-success border-0" role="alert">
        <div class="d-flex">
            <div class="toast-body"><i class="bi bi-check-circle me-2"></i>Copied to clipboard!</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    </div>
</div>

<footer th:replace="~{fragments/layout :: footer}"></footer>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<script>
    function confirmDelete() {
        const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
        modal.show();
    }
    function togglePwdField() {
        const f = document.getElementById('pwdField');
        const i = document.getElementById('eyeIcon');
        f.type = f.type === 'password' ? 'text' : 'password';
        i.className = f.type === 'password' ? 'bi bi-eye' : 'bi bi-eye-slash';
    }
    function copyPwd() {
        const f = document.getElementById('pwdField');
        navigator.clipboard.writeText(f.value).then(() => showToast());
    }
    function copyText(id) {
        const t = document.getElementById(id).textContent;
        navigator.clipboard.writeText(t).then(() => showToast());
    }
    function showToast() {
        const t = new bootstrap.Toast(document.querySelector('#copyToast .toast'));
        t.show();
        setTimeout(() => { try { navigator.clipboard.writeText(''); } catch (e) { } }, 30000);
    }
</script>
</body>

</html>
```

## `src\main\resources\templates\vault\export.html`

*Language: html | Lines: 105 | Size: 5.4 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head th:replace="~{fragments/layout :: head('Vault Backup')}"></head>
<body class="d-flex flex-column min-vh-100 bg-light">
<nav th:replace="~{fragments/layout :: navbar}"></nav>
<div class="container py-4 flex-grow-1">
    <div th:if="${success}" class="alert alert-success alert-dismissible fade show">
        <i class="bi bi-check-circle me-2"></i><span th:text="${success}"></span>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
    <div th:if="${error}" class="alert alert-danger alert-dismissible fade show">
        <i class="bi bi-exclamation-triangle me-2"></i><span th:text="${error}"></span>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>

    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold mb-1"><i class="bi bi-arrow-left-right me-2 text-primary"></i>Vault Backup</h3>
            <p class="text-muted mb-0">Export or import your encrypted vault without changing the current workflow.</p>
        </div>
        <a th:href="@{/vault}" class="btn btn-outline-secondary">
            <i class="bi bi-arrow-left me-1"></i>Back to Vault
        </a>
    </div>

    <div class="row g-4">
        <div class="col-lg-6">
            <div class="card border-0 shadow-sm h-100">
                <div class="card-body p-4">
                    <h5 class="fw-semibold mb-3"><i class="bi bi-download me-2 text-primary"></i>Export Vault</h5>
                    <div class="alert alert-warning">
                        <i class="bi bi-exclamation-triangle me-2"></i>
                        Your vault will be exported as an <strong>encrypted backup</strong>. Keep this file secure.
                    </div>
                    <form id="exportForm" th:action="@{/vault/export}" method="post">
                        <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}"/>
                        <div class="mb-3">
                            <label class="form-label fw-medium">Master Password</label>
                            <input type="password" name="masterPassword" class="form-control" required placeholder="Confirm master password"/>
                        </div>
                        <div class="d-grid">
                            <button type="submit" class="btn btn-primary fw-semibold">
                                <i class="bi bi-download me-2"></i>Export Encrypted Backup
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        <div class="col-lg-6">
            <div class="card border-0 shadow-sm h-100">
                <div class="card-body p-4">
                    <h5 class="fw-semibold mb-3"><i class="bi bi-upload me-2 text-success"></i>Import Vault</h5>
                    <div class="alert alert-info">
                        <i class="bi bi-info-circle me-2"></i>
                        Import accepts encrypted backups generated by this app and saves the passwords into your current vault.
                    </div>
                    <form th:action="@{/vault/import}" method="post" enctype="multipart/form-data">
                        <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}"/>
                        <div class="mb-3">
                            <label class="form-label fw-medium">Encrypted Backup File</label>
                            <input type="file" name="backupFile" class="form-control" accept=".enc,.txt" required />
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-medium">Master Password</label>
                            <input type="password" name="masterPassword" class="form-control" required placeholder="Confirm master password"/>
                        </div>
                        <div class="d-grid">
                            <button type="submit" class="btn btn-success fw-semibold">
                                <i class="bi bi-upload me-2"></i>Import Encrypted Backup
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
<footer th:replace="~{fragments/layout :: footer}"></footer>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<script>
    document.getElementById('exportForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        fetch(this.action, { method: 'POST', body: formData })
            .then(async (r) => {
                const data = await r.text();
                if (!r.ok) {
                    throw new Error(data || 'Export failed');
                }
                return data;
            })
            .then(data => {
                const blob = new Blob([data], {type:'text/plain'});
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = 'vault-backup.enc'; a.click();
                URL.revokeObjectURL(url);
            })
            .catch(err => alert(err.message));
    });
</script>
</body>
</html>

```

## `src\main\resources\templates\vault\favorites.html`

*Language: html | Lines: 87 | Size: 5.4 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('Favorites')}"></head>

<body class="d-flex flex-column min-vh-100 glass-bg">
<nav th:replace="~{fragments/layout :: navbar}"></nav>
<div class="container py-5 flex-grow-1">
    <div class="d-flex align-items-center mb-4">
        <a th:href="@{/vault}" class="btn btn-outline-secondary btn-sm me-3"><i class="bi bi-arrow-left"></i></a>
        <h3 class="fw-bold mb-0"><i class="bi bi-star-fill text-warning me-2"></i>Favorite Passwords</h3>
    </div>
    <div th:if="${#lists.isEmpty(entries)}" class="text-center py-5">
        <i class="bi bi-star text-muted" style="font-size:3rem"></i>
        <p class="text-muted mt-2">No favorites yet. Star passwords from your vault!</p>
        <a th:href="@{/vault}" class="btn btn-primary">Go to Vault</a>
    </div>
    <div th:unless="${#lists.isEmpty(entries)}" class="d-flex flex-column gap-3">
        <div th:each="entry : ${entries}" class="card glass-card border-0 shadow-sm hover-card">
            <div
                    class="card-body p-3 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">

                <!-- Account Details -->
                <div class="d-flex align-items-center flex-grow-1 overflow-hidden" style="min-width: 0;">
                    <div class="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center flex-shrink-0 me-3 shadow-sm"
                         style="width: 45px; height: 45px;">
                        <i class="bi bi-globe text-primary fs-5"></i>
                    </div>
                    <div class="flex-grow-1 overflow-hidden">
                        <div class="d-flex align-items-center mb-1">
                            <h6 class="fw-bold mb-0 text-truncate me-2" th:text="${entry.accountName}"></h6>
                            <span class="text-warning"><i class="bi bi-star-fill"></i></span>
                        </div>
                        <div class="d-flex flex-wrap gap-3 text-muted small">
                                <span class="text-truncate" style="max-width: 150px;">
                                    <i class="bi bi-person me-1"></i>
                                    <span
                                            th:text="${entry.usernameOrEmail != null && !entry.usernameOrEmail.isEmpty() ? entry.usernameOrEmail : 'N/A'}"></span>
                                </span>
                        </div>
                    </div>
                </div>

                <!-- Category & Strength -->
                <div class="d-flex flex-row align-items-center gap-4 px-md-3 border-start-md border-end-md border-secondary border-opacity-25"
                     style="min-width: 250px;">
                    <div class="d-flex flex-column" style="width: 90px;">
                            <span class="badge rounded-pill align-self-start fw-bold" th:text="${entry.category}"
                                  th:classappend="${entry.category.name() == 'BANKING'} ? ' bg-danger' : (${entry.category.name() == 'SOCIAL_MEDIA'} ? ' bg-info' : (${entry.category.name() == 'EMAIL'} ? ' bg-warning text-dark' : ' bg-secondary'))"></span>
                    </div>

                    <!-- Mini Strength Density Graph -->
                    <div class="flex-grow-1 d-flex flex-column justify-content-center">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                                <span class="fw-bold text-muted small"
                                      style="font-size: 0.65rem; letter-spacing: 0.5px;">STRENGTH DENSITY</span>
                        </div>
                        <div class="density-graph-container d-flex align-items-end gap-1" style="height: 18px;">
                            <div th:each="i : ${#numbers.sequence(1, 12)}" class="density-bar rounded-top"
                                 th:style="|height: ${15 + (i * 7)}%;|"
                                 th:classappend="${(entry.id % 3 == 0) ? 'bg-primary filled' : ((entry.id % 2 == 0) ? (i <= 8 ? 'bg-primary filled' : 'bg-secondary empty') : (i <= 4 ? 'bg-danger filled-danger' : 'bg-secondary empty'))}">
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Actions -->
                <div class="d-flex align-items-center gap-2 flex-shrink-0 ms-md-auto">
                    <a th:href="@{/vault/view/{id}(id=${entry.id})}"
                       class="btn btn-sm btn-outline-primary px-3 rounded-pill fw-bold shadow-sm">
                        <i class="bi bi-eye me-1"></i>View
                    </a>
                    <a th:href="@{/vault/edit/{id}(id=${entry.id})}"
                       class="btn btn-sm btn-outline-secondary rounded-circle icon-btn border-0 text-muted hover-dark-icon"
                       style="width: 32px; height: 32px; padding: 0; line-height: 30px; text-align: center;">
                        <i class="bi bi-pencil fs-6"></i>
                    </a>
                </div>
            </div>
        </div>
    </div>
</div>
<footer th:replace="~{fragments/layout :: footer}"></footer>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>

</html>
```

## `src\main\resources\templates\profile\index.html`

*Language: html | Lines: 335 | Size: 20.3 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('My Profile')}"></head>

<body class="d-flex flex-column min-vh-100 bg-light scifi-profile-page-wrapper">
<nav th:replace="~{fragments/layout :: navbar}"></nav>

<div class="container py-5 flex-grow-1">
    <div th:if="${success}" class="alert alert-success alert-dismissible fade show shadow-sm">
        <i class="bi bi-check-circle-fill me-2"></i><span th:text="${success}"></span>
        <button class="btn-close" data-bs-dismiss="alert"></button>
    </div>
    <div th:if="${error}" class="alert alert-danger alert-dismissible fade show shadow-sm">
        <i class="bi bi-exclamation-triangle-fill me-2"></i><span th:text="${error}"></span>
        <button class="btn-close" data-bs-dismiss="alert"></button>
    </div>

    <div class="scifi-profile-page">
        <div class="row g-5">

            <!-- Left Column: Hero & Data Panels (Approx 60%) -->
            <div class="col-lg-7">

                <!-- Hero Section -->
                <div class="mb-5">
                    <div class="scifi-hero-title mb-2">
                        SECURE<br>
                        VAULT<br>
                        <span class="text-orange-glow">SYSTEM</span>
                    </div>
                    <p class="opacity-75 mb-4" style="max-width: 450px; font-size: 1.1rem; line-height: 1.4;">
                        Advanced structural analysis & encryption management protocols. Active.
                    </p>
                </div>

                <!-- Security Audit Primary Card -->
                <div class="scifi-panel">
                    <div class="scifi-header"><i class="bi bi-shield-lock me-2"></i> SYSTEM AUDIT PROTOCOL</div>
                    <!-- ... rest of the audit card ... -->

                    <div class="row align-items-center mb-4">
                        <div class="col-sm-6 text-center text-sm-start mb-3 mb-sm-0">
                            <div class="scifi-data-value text-glow">75%</div>
                            <div class="scifi-data-label">Global Security Index</div>
                        </div>
                        <div class="col-sm-6">
                            <form th:if="${!auditUnlocked}" th:action="@{/profile/audit}" method="post">
                                <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />
                                <label class="scifi-data-label mb-2">AUTHORIZATION REQUIRED</label>
                                <div class="input-group">
                                    <input type="password" name="masterPassword"
                                           class="form-control bg-transparent scifi-input border-secondary"
                                           placeholder="Master Key" required>
                                    <button type="submit" class="scifi-btn border-start-0 m-0"><i
                                            class="bi bi-unlock"></i></button>
                                </div>
                            </form>
                            <div th:if="${auditUnlocked}"
                                 class="d-flex align-items-center gap-2 text-success fw-bold">
                                <i class="bi bi-check-circle-fill fs-4"></i>
                                <div>
                                    <div class="small">AUDIT RUNNING</div>
                                    <div class="opacity-50" style="font-size: 0.7rem;">DECRYPTING VECTORS</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="scifi-activity-bars">
                        <div class="scifi-bar" style="height: 10%;"></div>
                        <div class="scifi-bar" style="height: 30%;"></div>
                        <div class="scifi-bar" style="height: 15%;"></div>
                        <div class="scifi-bar" style="height: 80%;"></div>
                        <div class="scifi-bar" style="height: 100%;"></div>
                        <div class="scifi-bar" style="height: 60%;"></div>
                        <div class="scifi-bar" style="height: 40%;"></div>
                        <div class="scifi-bar" style="height: 90%;"></div>
                    </div>
                </div>

                <!-- Data Breakdown / Categories -->
                <div class="scifi-panel">
                    <div class="scifi-header"><i class="bi bi-diagram-3 me-2"></i> VAULT TOPOGRAPHY</div>

                    <div class="scifi-category-list">
                        <div class="scifi-cat-item">
                            <div class="scifi-cat-name">Work</div>
                            <div class="small opacity-50 mt-1">Level 5</div>
                        </div>
                        <div class="scifi-cat-item">
                            <div class="scifi-cat-name">Personal</div>
                            <div class="small opacity-50 mt-1">Level 3</div>
                        </div>
                        <div class="scifi-cat-item">
                            <div class="scifi-cat-name">Finance</div>
                            <div class="small opacity-50 mt-1">Level 7</div>
                        </div>
                        <div class="scifi-cat-item">
                            <div class="scifi-cat-name">Dev</div>
                            <div class="small opacity-50 mt-1">Level 2</div>
                        </div>
                        <div class="scifi-cat-item">
                            <div class="scifi-cat-name">Social</div>
                            <div class="small opacity-50 mt-1">Level 4</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Column: Vertical Timeline (Approx 40%) -->
            <div class="col-lg-5">

                <!-- Avatar Header -->
                <div
                        class="d-flex align-items-center mb-5 pb-4 border-bottom border-secondary border-opacity-25 justify-content-center justify-content-lg-start">
                    <div class="avatar-glow-ring me-4 pf-image">
                        <img src="https://i.pinimg.com/736x/db/a8/6f/dba86f36d8086ae994d1f87e94ea6307.jpg"
                             alt="Operator" class="rounded-circle"
                             style="width: 130px; height: 130px; object-fit: cover;">
                    </div>
                    <div>
                        <div class="scifi-data-label opacity-50 mb-1" style="letter-spacing: 3px;">OPERATOR</div>
                        <h2 class="fw-bold mb-1 text-orange-glow" style="font-size: 2rem;"
                            th:text="${user.firstName != null ? user.firstName + ' ' + user.lastName : user.username}">
                            Name</h2>
                        <div class="small opacity-50 mb-4 ls-1" th:text="${user.email}">user@email.com</div>

                        <div class="d-flex flex-wrap gap-3">
                            <button class="scifi-btn-orange" data-bs-toggle="modal"
                                    data-bs-target="#editProfileModal">CONFIGURE</button>
                            <button class="scifi-btn-orange" data-bs-toggle="modal"
                                    data-bs-target="#securityQuestionsModal">SECURITY Q</button>
                            <a th:href="@{/profile/change-password}" class="scifi-btn-orange">MASTER KEY</a>
                        </div>
                    </div>
                </div>

                <!-- Vertical Timeline Nodes -->
                <div class="scifi-timeline">

                    <!-- Summary Node -->
                    <div class="scifi-node">
                        <div class="scifi-header mb-4 text-orange-glow" style="font-size: 0.7rem;">SUMMARY METRICS
                        </div>
                        <div class="metrics-vertical-line d-flex gap-5">
                            <div class="scifi-data-block mb-0">
                                <div class="scifi-data-label mb-2" style="font-size: 0.65rem;">TOTAL UNITS</div>
                                <div class="scifi-metric-unit text-white" th:text="${totalAccounts}">0</div>
                            </div>
                            <div class="scifi-data-block mb-0">
                                <div class="scifi-data-label mb-2" style="font-size: 0.65rem;">FAVORITED</div>
                                <div class="scifi-metric-unit text-orange-glow" th:text="${favoriteCount}">0</div>
                            </div>
                        </div>
                    </div>

                    <!-- Timeline Log Header -->
                    <div class="scifi-node">
                        <div class="scifi-header mb-0">RECENT VAULT LOGS</div>
                        <div class="small opacity-50 mt-1">LAST 5 ENTRIES</div>
                    </div>

                    <div th:if="${totalAccounts == 0}" class="scifi-node py-4 opacity-50">
                        <i class="bi bi-inbox fs-4 mb-2 d-block"></i>
                        NO ENTRIES LOGGED
                    </div>

                    <!-- Vault Entries Plotted -->
                    <div class="scifi-node" th:each="entry, iterStat : ${entries}" th:if="${iterStat.index < 5}">
                        <div class="p-3 border border-secondary border-opacity-25 rounded bg-dark bg-opacity-10">
                            <div class="d-flex justify-content-between align-items-start mb-2">
                                <h6 class="mb-0 fw-bold d-flex align-items-center gap-2">
                                    <i th:if="${entry.favorite}" class="bi bi-star-fill text-warning"
                                       style="font-size: 0.8rem;"></i>
                                    <i th:unless="${entry.favorite}" class="bi bi-shield-lock text-glow"
                                       style="font-size: 0.8rem;"></i>
                                    <span th:text="${entry.accountName}">Account Name</span>
                                </h6>
                                <a th:href="@{/vault/view/{id}(id=${entry.id})}"
                                   class="text-decoration-none small text-glow">VIEW</a>
                            </div>
                            <div class="d-flex justify-content-between align-items-end">
                                <div class="small opacity-50"
                                     th:text="${entry.usernameOrEmail != null ? entry.usernameOrEmail : entry.username}">
                                    username</div>
                                <div class="d-flex flex-column align-items-end gap-1">
                                        <span
                                                class="badge border border-secondary border-opacity-50 text-secondary bg-transparent"
                                                th:text="${entry.category}">WORK</span>
                                    <span th:if="${!auditUnlocked}" class="small opacity-50"
                                          style="font-size:0.6rem;"><i class="bi bi-lock-fill"></i> LOCKED</span>
                                    <span th:if="${auditUnlocked}" class="small fw-bold"
                                          th:classappend="'text-' + ${entry.securityBadge}"
                                          th:text="${entry.securityLabel}" style="font-size:0.6rem;">STRONG</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="scifi-node">
                        <div class="scifi-header mb-3">SECURITY QUESTIONS</div>
                        <div class="small opacity-50 mb-2">Configured recovery prompts</div>
                        <div class="small mb-2" th:text="${user.securityQuestion1 != null ? user.securityQuestion1 : 'Question 1 not set'}"></div>
                        <div class="small mb-2" th:text="${user.securityQuestion2 != null ? user.securityQuestion2 : 'Question 2 not set'}"></div>
                        <div class="small mb-0" th:text="${user.securityQuestion3 != null ? user.securityQuestion3 : 'Question 3 not set'}"></div>
                    </div>

                    <div class="scifi-node mb-0 pb-0">
                        <a th:href="@{/vault}" class="scifi-btn w-100 mt-2">ACCESS FULL LOGS <i
                                class="bi bi-arrow-down-right ms-2"></i></a>
                    </div>

                </div>
            </div>
        </div>
    </div>
</div>

<!-- Edit Profile Modal -->
<div class="modal fade" id="editProfileModal" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title fw-bold"><i class="bi bi-pencil-square me-2 text-primary"></i>Edit Profile
                </h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form th:action="@{/profile/update}" method="post">
                <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />
                <div class="modal-body">
                    <div class="mb-3">
                        <label class="form-label">First Name</label>
                        <input type="text" name="firstName" class="form-control" th:value="${user.firstName}"
                               required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Last Name</label>
                        <input type="text" name="lastName" class="form-control" th:value="${user.lastName}"
                               required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Email Address</label>
                        <input type="email" name="email" class="form-control" th:value="${user.email}" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Phone Number</label>
                        <input type="tel" name="phoneNumber" class="form-control" th:value="${user.phoneNumber}">
                    </div>
                </div>
                <div class="modal-footer"><button type="button" class="btn btn-outline-secondary"
                                                  data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary">Save Changes</button>
                </div>
            </form>
        </div>
    </div>
</div>

<div class="modal fade" id="securityQuestionsModal" tabindex="-1">
    <div class="modal-dialog modal-lg">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title fw-bold"><i class="bi bi-patch-question me-2 text-primary"></i>Update Security Questions</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form th:action="@{/profile/security-questions}" method="post">
                <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />
                <div class="modal-body">
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label">Question 1</label>
                            <select name="question1" class="form-select" required>
                                <option th:selected="${user.securityQuestion1 == 'What was the name of your first pet?'}">What was the name of your first pet?</option>
                                <option th:selected="${user.securityQuestion1 == 'What city were you born in?'}">What city were you born in?</option>
                                <option th:selected="${user.securityQuestion1 == 'What is your mother''s maiden name?'}">What is your mother's maiden name?</option>
                                <option th:selected="${user.securityQuestion1 == 'What was the name of your first school?'}">What was the name of your first school?</option>
                                <option th:selected="${user.securityQuestion1 == 'What was the make of your first car?'}">What was the make of your first car?</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Answer 1</label>
                            <input type="text" name="answer1" class="form-control" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Question 2</label>
                            <select name="question2" class="form-select" required>
                                <option th:selected="${user.securityQuestion2 == 'What was the name of your first pet?'}">What was the name of your first pet?</option>
                                <option th:selected="${user.securityQuestion2 == 'What city were you born in?'}">What city were you born in?</option>
                                <option th:selected="${user.securityQuestion2 == 'What is your mother''s maiden name?'}">What is your mother's maiden name?</option>
                                <option th:selected="${user.securityQuestion2 == 'What was the name of your first school?'}">What was the name of your first school?</option>
                                <option th:selected="${user.securityQuestion2 == 'What was the make of your first car?'}">What was the make of your first car?</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Answer 2</label>
                            <input type="text" name="answer2" class="form-control" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Question 3</label>
                            <select name="question3" class="form-select" required>
                                <option th:selected="${user.securityQuestion3 == 'What was the name of your first pet?'}">What was the name of your first pet?</option>
                                <option th:selected="${user.securityQuestion3 == 'What city were you born in?'}">What city were you born in?</option>
                                <option th:selected="${user.securityQuestion3 == 'What is your mother''s maiden name?'}">What is your mother's maiden name?</option>
                                <option th:selected="${user.securityQuestion3 == 'What was the name of your first school?'}">What was the name of your first school?</option>
                                <option th:selected="${user.securityQuestion3 == 'What was the make of your first car?'}">What was the make of your first car?</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Answer 3</label>
                            <input type="text" name="answer3" class="form-control" required>
                        </div>
                        <div class="col-12">
                            <label class="form-label">Master Password</label>
                            <input type="password" name="masterPassword" class="form-control" required placeholder="Confirm master password">
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary">Save Questions</button>
                </div>
            </form>
        </div>
    </div>
</div>

<footer th:replace="~{fragments/layout :: footer}"></footer>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>

</html>



```

## `src\main\resources\templates\profile\change-password.html`

*Language: html | Lines: 79 | Size: 4.9 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head th:replace="~{fragments/layout :: head('Change Password')}"></head>
<body class="d-flex flex-column min-vh-100 bg-light">
<nav th:replace="~{fragments/layout :: navbar}"></nav>
<div class="container py-4 flex-grow-1">
    <div class="row justify-content-center">
        <div class="col-md-6">
            <div class="d-flex align-items-center mb-4">
                <a th:href="@{/profile}" class="btn btn-outline-secondary btn-sm me-3"><i class="bi bi-arrow-left"></i></a>
                <h3 class="fw-bold mb-0"><i class="bi bi-lock-fill me-2 text-primary"></i>Change Master Password</h3>
            </div>
            <div th:if="${error}" class="alert alert-danger" th:text="${error}"></div>
            <div class="card border-0 shadow-sm">
                <div class="card-body p-4">
                    <div class="alert alert-warning border-0">
                        <i class="bi bi-exclamation-triangle me-2"></i>
                        <strong>Important:</strong> Changing your master password will require re-entering it when accessing stored passwords.
                    </div>
                    <form th:action="@{/profile/change-password}" method="post" th:object="${dto}">
                        <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}"/>
                        <div class="mb-3">
                            <label class="form-label fw-medium">Current Password</label>
                            <div class="input-group">
                                <input type="password" th:field="*{currentPassword}" id="currentPwd" class="form-control" required/>
                                <button type="button" class="btn btn-outline-secondary" onclick="togglePwd('currentPwd',this)"><i class="bi bi-eye"></i></button>
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-medium">New Password</label>
                            <div class="input-group">
                                <input type="password" th:field="*{newPassword}" id="newPwd" class="form-control" required minlength="8"
                                       oninput="checkStrength(this.value)"/>
                                <button type="button" class="btn btn-outline-secondary" onclick="togglePwd('newPwd',this)"><i class="bi bi-eye"></i></button>
                            </div>
                            <div class="progress mt-1" style="height:5px"><div id="bar" class="progress-bar" style="width:0%"></div></div>
                            <small id="strengthLabel" class="text-muted"></small>
                        </div>
                        <div class="mb-4">
                            <label class="form-label fw-medium">Confirm New Password</label>
                            <div class="input-group">
                                <input type="password" th:field="*{confirmNewPassword}" id="confirmPwd" class="form-control" required/>
                                <button type="button" class="btn btn-outline-secondary" onclick="togglePwd('confirmPwd',this)"><i class="bi bi-eye"></i></button>
                            </div>
                        </div>
                        <div class="d-grid">
                            <button type="submit" class="btn btn-primary fw-semibold">
                                <i class="bi bi-lock me-2"></i>Change Password
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
<footer th:replace="~{fragments/layout :: footer}"></footer>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<script>
    function togglePwd(id, btn) {
        const i = document.getElementById(id);
        i.type = i.type === 'password' ? 'text' : 'password';
        btn.querySelector('i').className = i.type === 'password' ? 'bi bi-eye' : 'bi bi-eye-slash';
    }
    function checkStrength(pwd) {
        let s = 0;
        if (pwd.length >= 8) s++; if (pwd.length >= 12) s++;
        if (/[A-Z]/.test(pwd)) s++; if (/[a-z]/.test(pwd)) s++;
        if (/[0-9]/.test(pwd)) s++; if (/[^A-Za-z0-9]/.test(pwd)) s++;
        const bar = document.getElementById('bar'), label = document.getElementById('strengthLabel');
        bar.style.width = (s/6*100)+'%';
        if (s<=2){bar.className='progress-bar bg-danger';label.textContent='Weak';label.className='text-danger small';}
        else if(s<=4){bar.className='progress-bar bg-warning';label.textContent='Medium';label.className='text-warning small';}
        else{bar.className='progress-bar bg-success';label.textContent='Strong';label.className='text-success small';}
    }
</script>
</body>
</html>

```

## `src\main\resources\templates\security\audit-auth.html`

*Language: html | Lines: 38 | Size: 2.0 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head th:replace="~{fragments/layout :: head('Security Audit')}"></head>
<body class="d-flex flex-column min-vh-100 bg-light">
<nav th:replace="~{fragments/layout :: navbar}"></nav>
<div class="container py-4 flex-grow-1">
    <div class="row justify-content-center">
        <div class="col-md-6">
            <h3 class="fw-bold mb-4"><i class="bi bi-shield-check me-2 text-primary"></i>Security Audit</h3>
            <div class="card border-0 shadow-sm">
                <div class="card-body p-4">
                    <div th:if="${error}" class="alert alert-danger" th:text="${error}"></div>
                    <div class="alert alert-info border-0">
                        <i class="bi bi-info-circle me-2"></i>
                        A full security audit will analyze all your stored passwords for weaknesses and reuse.
                    </div>
                    <form th:action="@{/security/audit}" method="post">
                        <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}"/>
                        <div class="mb-3">
                            <label class="form-label fw-medium">Master Password</label>
                            <input type="password" name="masterPassword" class="form-control" required placeholder="Enter master password to proceed"/>
                        </div>
                        <div class="d-grid">
                            <button type="submit" class="btn btn-primary fw-semibold">
                                <i class="bi bi-search me-2"></i>Run Security Audit
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
<footer th:replace="~{fragments/layout :: footer}"></footer>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>

```

## `src\main\resources\templates\security\two-factor.html`

*Language: html | Lines: 123 | Size: 6.9 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('Two-Factor Auth')}"></head>

<body class="d-flex flex-column min-vh-100 glass-bg">
    <nav th:replace="~{fragments/layout :: navbar}"></nav>
    <div class="container py-5 flex-grow-1">
        <div class="row justify-content-center">
            <div class="col-md-7">
                <h3 class="fw-bold mb-4"><i class="bi bi-shield-lock me-2 text-primary"></i>Two-Factor Authentication
                </h3>

                <div th:if="${success}" class="alert alert-success alert-dismissible fade show">
                    <i class="bi bi-check-circle me-2"></i><span th:text="${success}"></span>
                    <button class="btn-close" data-bs-dismiss="alert"></button>
                </div>
                <div th:if="${error}" class="alert alert-danger" th:text="${error}"></div>

                <div class="card glass-card border-0 shadow-sm mb-4">
                    <div class="card-body p-5">
                        <div class="d-flex align-items-center mb-4">
                            <div class="rounded-circle p-3 me-3"
                                th:class="${twoFactorEnabled} ? 'rounded-circle p-3 me-3 bg-success bg-opacity-10' : 'rounded-circle p-3 me-3 bg-danger bg-opacity-10'">
                                <i class="fs-3"
                                    th:class="${twoFactorEnabled} ? 'bi bi-shield-fill-check text-success fs-3' : 'bi bi-shield-x text-danger fs-3'"></i>
                            </div>
                            <div>
                                <h5 class="mb-1">2FA is Currently
                                    <span th:text="${twoFactorEnabled} ? 'ENABLED' : 'DISABLED'"
                                        th:class="${twoFactorEnabled} ? 'text-success' : 'text-danger'"></span>
                                </h5>
                                <p class="text-muted mb-0 small">Time-based one-time password (TOTP) authentication</p>
                            </div>
                        </div>

                        <div th:if="${!twoFactorEnabled}">
                            <div class="alert alert-info border-0">
                                <i class="bi bi-info-circle me-2"></i>
                                Enable 2FA to add an extra layer of security. You'll need an authenticator app like
                                Google Authenticator.
                            </div>
                            <form th:action="@{/security/2fa/enable}" method="post">
                                <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />
                                <div class="d-grid">
                                    <button type="submit" class="btn btn-success btn-lg fw-semibold">
                                        <i class="bi bi-shield-plus me-2"></i>Enable 2FA
                                    </button>
                                </div>
                            </form>
                        </div>

                        <div th:if="${twoFactorEnabled}">
                            <div class="alert alert-success border-0 mb-4">
                                <i class="bi bi-check-circle me-2"></i>
                                2FA is protecting your account. Keep your authenticator app safe.
                            </div>

                            <!-- QR Code Section -->
                            <div class="text-center mb-4">
                                <div class="alert alert-info border-0 mb-4 py-2 px-3 small">
                                    <i class="bi bi-info-circle me-2"></i>
                                    <strong>Tip:</strong> If your app isn't accepting codes, please
                                    <strong>disable</strong> and <strong>re-enable</strong> 2FA below to refresh your
                                    key.
                                </div>
                                <div class="d-inline-block p-3 bg-white rounded-4 shadow-sm mb-3" id="qrCodeContainer"
                                    th:data-uri="${qrUri}">
                                    <!-- QR code rendered here by qrcode.js -->
                                </div>
                                <p class="small text-muted">Scan this code with Google Authenticator or Authy</p>
                            </div>

                            <p class="fw-bold mb-2">Secret Key:</p>
                            <div class="bg-dark bg-opacity-50 text-white rounded-3 p-3 font-monospace mb-4 text-center letter-spacing-2"
                                style="font-size: 1.2rem; letter-spacing: 3px;" th:text="${user.twoFactorSecret}">SECRET
                            </div>

                            <p class="text-muted small mb-4">If you can't scan the QR code, enter the key manually
                                above.</p>

                            <div class="border-top border-secondary border-opacity-25 pt-4">
                                <form th:action="@{/security/2fa/disable}" method="post">
                                    <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />
                                    <div class="mb-3">
                                        <label class="form-label fw-medium">Master Password (required to
                                            disable)</label>
                                        <input type="password" name="masterPassword" class="form-control glass-input"
                                            required />
                                    </div>
                                    <button type="submit" class="btn btn-danger fw-bold px-4 py-2">
                                        <i class="bi bi-shield-minus me-2"></i>Disable 2FA
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <footer th:replace="~{fragments/layout :: footer}"></footer>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js"></script>
    <script>
        const qrContainer = document.getElementById('qrCodeContainer');
        if (qrContainer) {
            const uri = qrContainer.getAttribute('data-uri');
            if (uri) {
                new QRCode(qrContainer, {
                    text: uri,
                    width: 180,
                    height: 180,
                    colorDark: '#000000',
                    colorLight: '#ffffff',
                    correctLevel: QRCode.CorrectLevel.M
                });
            }
        }
    </script>
</body>

</html>
```

## `src\main\resources\templates\security\audit-result.html`

*Language: html | Lines: 99 | Size: 5.5 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('Security Audit Results')}"></head>

<body class="d-flex flex-column min-vh-100 bg-light">
<nav th:replace="~{fragments/layout :: navbar}"></nav>

<div class="container py-5 flex-grow-1">
    <div class="row justify-content-center">
        <div class="col-md-8">
            <div class="card shadow-sm border-0">
                <div class="card-header bg-primary text-white py-3">
                    <h4 class="mb-0"><i class="bi bi-shield-check me-2"></i>Security Audit Results</h4>
                </div>
                <div class="card-body p-4">

                    <!-- Overall Score Section -->
                    <div class="text-center mb-4">
                        <h1 class="display-1 fw-bold"
                            th:classappend="${audit.overallGrade == 'A' ? 'text-success' : (audit.overallGrade == 'B' ? 'text-info' : (audit.overallGrade == 'C' ? 'text-warning' : 'text-danger'))}"
                            th:text="${audit.overallGrade}">A</h1>
                        <p class="lead text-muted">Overall Score: <span
                                th:text="${audit.overallScore}">100</span>/100</p>
                        <p class="text-muted small">Total Passwords Scanned: <strong
                                th:text="${audit.totalPasswords}">0</strong></p>
                    </div>

                    <hr>

                    <!-- Stats Grid -->
                    <div class="row text-center mb-4 g-3">
                        <div class="col-4">
                            <div class="p-3 border rounded bg-white shadow-sm h-100">
                                <h3 class="text-success mb-1" th:text="${audit.strongPasswords}">0</h3>
                                <small class="text-muted text-uppercase fw-bold"
                                       style="font-size: 0.75rem;">Strong</small>
                            </div>
                        </div>
                        <div class="col-4">
                            <div class="p-3 border rounded bg-white shadow-sm h-100">
                                <h3 class="text-warning mb-1" th:text="${audit.weakPasswords}">0</h3>
                                <small class="text-muted text-uppercase fw-bold"
                                       style="font-size: 0.75rem;">Weak</small>
                            </div>
                        </div>
                        <div class="col-4">
                            <div class="p-3 border rounded bg-white shadow-sm h-100">
                                <h3 class="text-danger mb-1" th:text="${audit.reusedPasswords}">0</h3>
                                <small class="text-muted text-uppercase fw-bold"
                                       style="font-size: 0.75rem;">Reused</small>
                            </div>
                        </div>
                    </div>

                    <!-- Weak Passwords List -->
                    <div th:if="${audit.weakPasswords > 0}" class="alert alert-warning border-0 shadow-sm mb-3">
                        <h5 class="alert-heading fw-bold"><i class="bi bi-exclamation-triangle-fill me-2"></i>Weak
                            Passwords Detected</h5>
                        <p class="mb-2 small">The following accounts use weak passwords (e.g. they are too short or
                            lack complexity). Consider generating stronger passwords for them:</p>
                        <ul class="mb-0 small">
                            <li th:each="account : ${audit.weakPasswordAccounts}" th:text="${account}"></li>
                        </ul>
                    </div>

                    <!-- Reused Passwords List -->
                    <div th:if="${audit.reusedPasswords > 0}" class="alert alert-danger border-0 shadow-sm mb-3">
                        <h5 class="alert-heading fw-bold"><i class="bi bi-exclamation-octagon-fill me-2"></i>Reused
                            Passwords Detected</h5>
                        <p class="mb-2 small">You are using the exact same password for multiple accounts. If this
                            password is compromised, all these accounts are at risk:</p>
                        <ul class="mb-0 small">
                            <li th:each="account : ${audit.reusedPasswordAccounts}" th:text="${account}"></li>
                        </ul>
                    </div>

                    <!-- Perfect Score Success Message -->
                    <div th:if="${audit.weakPasswords == 0 and audit.reusedPasswords == 0 and audit.totalPasswords > 0}"
                         class="alert alert-success border-0 shadow-sm mb-3 text-center py-4">
                        <h5 class="alert-heading fw-bold mb-3"><i class="bi bi-check-circle-fill me-2"
                                                                  style="font-size: 2rem;"></i><br><br>Vault is Secure!</h5>
                        <p class="mb-0">Great job! All your passwords are strong and unique. Keep it up!</p>
                    </div>

                    <div class="mt-4 text-center">
                        <a th:href="@{/vault}" class="btn btn-outline-primary px-4 fw-semibold">Return to Vault</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<footer th:replace="~{fragments/layout :: footer}"></footer>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>

</html>
```

## `src\main\resources\templates\dashboard\index.html`

*Language: html | Lines: 251 | Size: 16.4 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org" xmlns:sec="http://www.thymeleaf.org/extras/spring-security">

<head th:replace="~{fragments/layout :: head('Dashboard')}"></head>

<body class="d-flex flex-column min-vh-100 glass-bg">
    <nav th:replace="~{fragments/layout :: navbar}"></nav>

    <div class="flex-grow-1 animate__animated animate__fadeIn">
        <div class="container-fluid py-4 px-4">
            <!-- Welcome Banner -->
            <div class="row mb-5">
                <div class="col-12">
                    <div class="glass-card mb-0 overflow-hidden"
                        style="padding: 2.5rem; border-left: 5px solid var(--bs-primary) !important;">
                        <div class="d-flex align-items-center justify-content-between position-relative"
                            style="z-index: 2;">
                            <div>
                                <h3 class="fw-bold mb-2">
                                    Welcome back, <span class="text-premium-gradient"
                                        th:text="${user.firstName != null ? user.firstName : user.username}">User</span>!
                                    👋</h3>
                                <p class="mb-0 opacity-75 fs-5" style="max-width: 600px;">Your vault is secure and
                                    protected
                                    with
                                    AES-256 encryption.
                                </p>
                            </div>
                            <i class="bi bi-shield-lock-fill text-premium-gradient"
                                style="font-size:6rem; opacity:0.15; position: absolute; right: -20px; top: -20px;"></i>
                            <i class="bi bi-shield-lock-fill text-premium-gradient d-none d-md-block"
                                style="font-size:4rem; opacity:0.8;"></i>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Stats Cards (Elite Scifi "Metric Portals") -->
            <div class="row g-4 mb-5">
                <div class="col-md-3">
                    <div class="metric-card-elite">
                        <div class="d-flex justify-content-between align-items-start position-relative"
                            style="z-index: 2;">
                            <div>
                                <p class="text-uppercase small fw-bold mb-3 opacity-50 ls-1" style="font-size: 0.7rem;">
                                    Vault Capacity</p>
                                <h2 class="metric-value-elite text-danger" th:text="${totalPasswords}">0</h2>
                                <p class="small mt-2 mb-0 opacity-50">ENCRYPTED RECORDS</p>
                            </div>
                            <div class="metric-portal border-danger border-opacity-25 text-danger shadow-sm">
                                <i class="bi bi-key-fill fs-3"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="metric-card-elite">
                        <div class="d-flex justify-content-between align-items-start position-relative"
                            style="z-index: 2;">
                            <div>
                                <p class="text-uppercase small fw-bold mb-3 opacity-50 ls-1" style="font-size: 0.7rem;">
                                    High Priority</p>
                                <h2 class="metric-value-elite text-warning" th:text="${favoriteCount}">0</h2>
                                <p class="small mt-2 mb-0 opacity-50">FLAGGED VECTORS</p>
                            </div>
                            <div class="metric-portal border-warning border-opacity-25 text-warning shadow-sm">
                                <i class="bi bi-star-fill fs-3"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="metric-card-elite">
                        <div class="d-flex justify-content-between align-items-start position-relative"
                            style="z-index: 2;">
                            <div>
                                <p class="text-uppercase small fw-bold mb-3 opacity-50 ls-1" style="font-size: 0.7rem;">
                                    Weak Passwords</p>
                                <h2 class="metric-value-elite text-success" th:text="${weakPasswordCount}">0</h2>
                                <p class="small mt-2 mb-0 opacity-50">NEEDS REVIEW</p>
                            </div>
                            <div class="metric-portal border-success border-opacity-25 text-success shadow-sm">
                                <i class="bi bi-shield-exclamation fs-3"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="metric-card-elite">
                        <div class="d-flex justify-content-between align-items-start position-relative"
                            style="z-index: 2;">
                            <div>
                                <p class="text-uppercase small fw-bold mb-3 opacity-50 ls-1" style="font-size: 0.7rem;">
                                    Security Layer</p>
                                <h2 class="metric-value-elite"
                                    th:classappend="${user.twoFactorEnabled} ? 'text-info' : 'text-danger'">
                                    <span th:text="${user.twoFactorEnabled} ? 'STABLE' : 'RISK'"></span>
                                </h2>
                                <p class="small mt-2 mb-0 opacity-75 d-flex align-items-center"
                                    th:classappend="${user.twoFactorEnabled} ? 'text-info' : 'text-danger'">
                                    <span class="status-led-elite led-pulse"
                                        th:style="'background-color: ' + (${user.twoFactorEnabled} ? '#0dcaf0' : '#dc3545')"></span>
                                    <span th:text="${user.twoFactorEnabled} ? '2FA ENCRYPTED' : '2FA DISABLED'"></span>
                                </p>
                            </div>
                            <div class="metric-portal border-info border-opacity-25 shadow-sm"
                                th:classappend="${user.twoFactorEnabled} ? 'text-info' : 'text-danger'">
                                <i class="bi bi-shield-lock-fill fs-3"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Dashboard Content -->
            <div class="row g-4">
                <!-- Sidebar: Quick Actions -->
                <div class="col-lg-3">
                    <div class="glass-card h-100 p-4">
                        <h5 class="fw-bold mb-4 text-uppercase ls-2">
                            <i class="bi bi-lightning-charge-fill text-warning me-2"></i>Quick Actions
                        </h5>
                        <div class="d-grid gap-3">
                            <a th:href="@{/vault/add}" class="btn btn-elite-scifi btn-elite-primary">
                                <i class="bi bi-plus-circle me-3"></i>Add New
                            </a>
                            <a th:href="@{/generator}" class="btn btn-elite-scifi btn-elite-outline">
                                <i class="bi bi-shuffle me-3"></i>Generate
                            </a>
                            <a th:href="@{/vault/favorites}" class="btn btn-elite-scifi btn-elite-outline">
                                <i class="bi bi-star me-3"></i>Favorites
                            </a>
                            <a th:href="@{/security/audit}" class="btn btn-elite-scifi btn-elite-outline">
                                <i class="bi bi-shield-exclamation me-3"></i>Audit
                            </a>
                            <a th:href="@{/vault}" class="btn btn-elite-scifi btn-elite-outline">
                                <i class="bi bi-grid-3x3-gap me-3"></i>View All
                            </a>
                            <a th:href="@{/vault/export}" class="btn btn-elite-scifi btn-elite-outline">
                                <i class="bi bi-arrow-left-right me-3"></i>Backup
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Main: Recently Added -->
                <div class="col-lg-9">
                    <div class="glass-card h-100 p-4">
                        <div class="d-flex justify-content-between align-items-center mb-4">
                            <h5 class="fw-bold mb-0 text-uppercase ls-2">
                                <i class="bi bi-clock-history me-2 text-primary"></i>Recently Added
                            </h5>
                            <a th:href="@{/vault}"
                                class="btn btn-sm btn-outline-primary rounded-pill px-4 fw-bold shadow-sm">
                                View All <i class="bi bi-arrow-right ms-1"></i>
                            </a>
                        </div>

                        <div class="p-0">
                            <div th:if="${#lists.isEmpty(recentEntries)}" class="text-center py-5">
                                <i class="bi bi-inbox opacity-25 mb-3 text-muted" style="font-size:4rem"></i>
                                <p class="small text-uppercase fw-bold opacity-50 ls-1">No passwords stored yet</p>
                                <a th:href="@{/vault/add}"
                                    class="btn btn-primary rounded-pill px-4 mt-3 fw-bold shadow-sm">Create First
                                    Entry</a>
                            </div>

                            <div th:unless="${#lists.isEmpty(recentEntries)}" class="d-flex flex-column gap-3">
                                <div th:each="entry : ${recentEntries}"
                                    class="card glass-card border-0 shadow-sm hover-card">
                                    <div
                                        class="card-body p-3 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">

                                        <!-- Account Details -->
                                        <div class="d-flex align-items-center flex-grow-1 overflow-hidden"
                                            style="min-width: 0;">
                                            <div class="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center flex-shrink-0 me-3 shadow-sm"
                                                style="width: 45px; height: 45px;">
                                                <i class="bi bi-globe text-primary fs-5"></i>
                                            </div>
                                            <div class="flex-grow-1 overflow-hidden">
                                                <div class="d-flex align-items-center mb-1">
                                                    <h6 class="fw-bold mb-0 text-truncate me-2"
                                                        th:text="${entry.accountName}"></h6>
                                                    <span th:if="${entry.favorite}" class="text-warning"><i
                                                            class="bi bi-star-fill"></i></span>
                                                </div>
                                                <div class="d-flex flex-wrap gap-3 text-muted small">
                                                    <span class="text-truncate" style="max-width: 150px;">
                                                        <i class="bi bi-person me-1"></i>
                                                        <span
                                                            th:text="${entry.usernameOrEmail != null && !entry.usernameOrEmail.isEmpty() ? entry.usernameOrEmail : 'N/A'}"></span>
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <!-- Category & Strength -->
                                        <div class="d-flex flex-row align-items-center gap-4 px-md-3 border-start-md border-end-md border-secondary border-opacity-25"
                                            style="min-width: 250px;">
                                            <div class="d-flex flex-column" style="width: 90px;">
                                                <span class="badge rounded-pill align-self-start fw-bold"
                                                    th:text="${entry.category}"
                                                    th:classappend="${entry.category.name() == 'BANKING'} ? ' bg-danger' : (${entry.category.name() == 'SOCIAL_MEDIA'} ? ' bg-info' : (${entry.category.name() == 'EMAIL'} ? ' bg-warning text-dark' : ' bg-secondary'))"></span>
                                            </div>

                                            <!-- Mini Strength Density Graph -->
                                            <div class="flex-grow-1 d-flex flex-column justify-content-center">
                                                <div class="d-flex justify-content-between align-items-center mb-1">
                                                    <span class="fw-bold text-muted small"
                                                        style="font-size: 0.65rem; letter-spacing: 0.5px;">STRENGTH
                                                        DENSITY</span>
                                                </div>
                                                <div class="density-graph-container d-flex align-items-end gap-1"
                                                    style="height: 18px;">
                                                    <div th:each="i : ${#numbers.sequence(1, 12)}"
                                                        class="density-bar rounded-top"
                                                        th:style="|height: ${15 + (i * 7)}%;|"
                                                        th:classappend="${(entry.id % 3 == 0) ? 'bg-primary filled' : ((entry.id % 2 == 0) ? (i <= 8 ? 'bg-primary filled' : 'bg-secondary empty') : (i <= 4 ? 'bg-danger filled-danger' : 'bg-secondary empty'))}">
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <!-- Actions -->
                                        <div class="d-flex align-items-center gap-2 flex-shrink-0 ms-md-auto">
                                            <a th:href="@{/vault/view/{id}(id=${entry.id})}"
                                                class="btn btn-sm btn-outline-primary px-3 rounded-pill fw-bold shadow-sm">
                                                <i class="bi bi-eye me-1"></i>View
                                            </a>
                                            <a th:href="@{/vault/edit/{id}(id=${entry.id})}"
                                                class="btn btn-sm btn-outline-secondary rounded-circle icon-btn border-0 text-muted hover-dark-icon"
                                                style="width: 32px; height: 32px; padding: 0; line-height: 30px; text-align: center;">
                                                <i class="bi bi-pencil fs-6"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <footer th:replace="~{fragments/layout :: footer}"></footer>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>

</html>
```

## `src\main\resources\templates\fragments\layout.html`

*Language: html | Lines: 187 | Size: 9.3 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org" xmlns:sec="http://www.thymeleaf.org/extras/spring-security">

<head th:fragment="head(title)">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="_csrf" th:content="${_csrf.token}" />
    <meta name="_csrf_header" th:content="${_csrf.headerName}" />
    <title th:text="${title + ' | SecureVault'}">SecureVault</title>

    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- Bootstrap Icons -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css">
    <!-- Animate.css -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css">
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
            href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
            rel="stylesheet">
    <!-- Custom CSS -->
    <link rel="stylesheet" th:href="@{/css/style.css}">

    <script>
        // Theme initialization
        (function () {
            const savedTheme = localStorage.getItem('theme') || 'light';
            document.documentElement.setAttribute('data-bs-theme', savedTheme);
        })();
    </script>
</head>

<body>
<!-- Navbar Fragment -->
<nav th:fragment="navbar" class="navbar navbar-expand-lg sticky-top py-3">
    <div class="container-fluid px-4">
        <a class="navbar-brand d-flex align-items-center fw-bold" th:href="@{/dashboard}">
            <i class="bi bi-shield-lock-fill text-premium-gradient me-2 fs-3"></i>
            <span class="fs-4 ls-1">SecureVault</span>
        </a>
        <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse"
                data-bs-target="#navbarContent">
            <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 gap-2">
                <li class="nav-item">
                    <a class="nav-link px-3 rounded-pill d-flex align-items-center" th:href="@{/dashboard}">
                        <i class="bi bi-speedometer2 me-2"></i>Dashboard
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link px-3 rounded-pill d-flex align-items-center" th:href="@{/vault}">
                        <i class="bi bi-safe2 me-2"></i>Vault
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link px-3 rounded-pill d-flex align-items-center" th:href="@{/generator}">
                        <i class="bi bi-shield-plus me-2"></i>Generator
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link px-3 rounded-pill d-flex align-items-center" th:href="@{/security/audit}">
                        <i class="bi bi-shield-check me-2"></i>Security
                    </a>
                </li>
            </ul>

            <div class="d-flex align-items-center gap-3">
                <!-- Theme Toggle -->
                <div class="form-check form-switch mb-0">
                    <input class="form-check-input" type="checkbox" role="switch" id="globalThemeToggle"
                           style="cursor: pointer;">
                    <label class="form-check-label" for="globalThemeToggle">
                        <i id="globalThemeIcon" class="bi bi-sun-fill text-warning"></i>
                    </label>
                </div>

                <!-- User Dropdown -->
                <div class="dropdown" sec:authorize="isAuthenticated()">
                    <button
                            class="btn btn-glass-shiny rounded-pill px-3 py-1 d-flex align-items-center border border-secondary border-opacity-25"
                            type="button" data-bs-toggle="dropdown">
                        <div class="user-avatar-icon me-2">
                            <img src="https://i.pinimg.com/736x/db/a8/6f/dba86f36d8086ae994d1f87e94ea6307.jpg"
                                 alt="Profile">
                        </div>
                        <span class="small fw-bold d-none d-sm-inline"
                              th:text="${'shona'}">Username</span>
                        <i class="bi bi-chevron-down ms-2 small"></i>
                    </button>
                    <ul class="dropdown-menu dropdown-menu-end glass-card border-0 shadow-lg mt-2 p-2"
                        style="min-width: 220px;">
                        <li class="dropdown-header-profile mb-2">
                            <div class="d-flex align-items-center px-2 py-1">
                                <div class="user-avatar-icon me-3" style="width: 32px; height: 32px;">
                                    <img src="https://i.pinimg.com/736x/db/a8/6f/dba86f36d8086ae994d1f87e94ea6307.jpg"
                                         alt="Profile">
                                </div>
                                <div>
                                    <div class="small fw-bold text-premium-gradient"
                                         th:text="${#authentication.name}">Username</div>
                                    <div class="opacity-50" style="font-size: 0.75rem;">Verified Operator</div>
                                </div>
                            </div>
                        </li>
                        <li><a class="dropdown-item rounded-3 py-2 px-3" th:href="@{/profile}">
                            <i class="bi bi-person-circle me-3 opacity-75"></i>My Profile</a></li>
                        <li th:if="${user != null}">
                            <a class="dropdown-item rounded-3 py-2 px-3" th:href="@{/security/2fa}">
                                <i class="bi bi-shield-lock me-3 opacity-75"></i>
                                <span th:text="${user.twoFactorEnabled ? '2FA: Disable' : '2FA: Enable'}">2FA
                                        Settings</span>
                            </a>
                        </li>
                        <li>
                            <hr class="dropdown-divider opacity-10">
                        </li>
                        <li>
                            <form th:action="@{/auth/logout}" method="post" class="m-0">
                                <button type="submit"
                                        class="dropdown-item rounded-3 py-2 px-3 text-danger d-flex align-items-center">
                                    <i class="bi bi-box-arrow-right me-3 opacity-75"></i>Sign Out
                                </button>
                            </form>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <script>
        // Navbar theme toggle logic
        document.addEventListener('DOMContentLoaded', () => {
            const toggle = document.getElementById('globalThemeToggle');
            const icon = document.getElementById('globalThemeIcon');
            const html = document.documentElement;

            const currentTheme = localStorage.getItem('theme') || 'light';
            toggle.checked = currentTheme === 'dark';
            updateIcon(currentTheme);

            toggle.addEventListener('change', () => {
                const nextTheme = toggle.checked ? 'dark' : 'light';
                html.setAttribute('data-bs-theme', nextTheme);
                localStorage.setItem('theme', nextTheme);
                updateIcon(nextTheme);

                // Dispatch event for other pages
                window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: nextTheme } }));
            });

            function updateIcon(theme) {
                if (theme === 'dark') {
                    icon.className = 'bi bi-moon-stars-fill text-danger';
                } else {
                    icon.className = 'bi bi-sun-fill text-warning';
                }
            }
        });
    </script>
</nav>

<!-- Footer Fragment -->
<footer th:fragment="footer" class="py-4 mt-auto border-top border-secondary border-opacity-10">
    <div class="container-fluid px-4">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
            <div class="d-flex align-items-center">
                <i class="bi bi-shield-check text-premium-gradient me-2 fs-5"></i>
                <span class="small fw-medium opacity-75">© 2026 SecureVault. Enterprise-Grade Security.</span>
            </div>
            <div class="d-flex gap-4 small fw-bold opacity-50">
                <a href="#" class="text-decoration-none text-body hover-primary">Privacy Policy</a>
                <a href="#" class="text-decoration-none text-body hover-primary">Terms of Service</a>
                <a href="#" class="text-decoration-none text-body hover-primary">Help Center</a>
            </div>
        </div>
    </div>
</footer>

</body>

</html>
```

## `src\main\resources\templates\generator\index.html`

*Language: html | Lines: 243 | Size: 12.0 KB*

```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">

<head th:replace="~{fragments/layout :: head('Password Generator')}"></head>

<body class="d-flex flex-column min-vh-100 bg-light">
<nav th:replace="~{fragments/layout :: navbar}"></nav>

<div class="container py-4 flex-grow-1">
    <div th:if="${success}" class="alert alert-success alert-dismissible fade show">
        <span th:text="${success}"></span><button class="btn-close" data-bs-dismiss="alert"></button>
    </div>
    <div th:if="${error}" class="alert alert-danger" th:text="${error}"></div>

    <h3 class="fw-bold mb-4"><i class="bi bi-shuffle text-primary me-2"></i>Password Generator</h3>

    <div class="row g-4">
        <div class="col-lg-6">
            <div class="card border-0 shadow-sm">
                <div class="card-body p-4">
                    <h5 class="fw-semibold mb-4">Generator Settings</h5>
                    <div class="mb-4">
                        <label class="form-label fw-medium">Password Length: <span id="lengthVal"
                                                                                   class="text-primary fw-bold">16</span></label>
                        <input type="range" class="form-range" id="lengthSlider" min="8" max="64" value="16"
                               oninput="document.getElementById('lengthVal').textContent=this.value" />
                    </div>
                    <div class="row g-2 mb-4">
                        <div class="col-6">
                            <div class="form-check form-switch">
                                <input class="form-check-input" type="checkbox" id="uppercase" checked />
                                <label class="form-check-label" for="uppercase">Uppercase (A-Z)</label>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="form-check form-switch">
                                <input class="form-check-input" type="checkbox" id="lowercase" checked />
                                <label class="form-check-label" for="lowercase">Lowercase (a-z)</label>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="form-check form-switch">
                                <input class="form-check-input" type="checkbox" id="digits" checked />
                                <label class="form-check-label" for="digits">Numbers (0-9)</label>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="form-check form-switch">
                                <input class="form-check-input" type="checkbox" id="special" checked />
                                <label class="form-check-label" for="special">Special (!@#$...)</label>
                            </div>
                        </div>
                        <div class="col-12">
                            <div class="form-check form-switch">
                                <input class="form-check-input" type="checkbox" id="excludeSimilar" />
                                <label class="form-check-label" for="excludeSimilar">Exclude similar characters
                                    (0,O,l,1,I)</label>
                            </div>
                        </div>
                    </div>

                    <button class="btn btn-primary btn-lg w-100 fw-semibold mb-3" onclick="generatePassword()">
                        <i class="bi bi-shuffle me-2"></i>Generate Password
                    </button>
                    <button class="btn btn-outline-secondary w-100" onclick="generateMultiple()">
                        <i class="bi bi-layers me-2"></i>Generate 5 Options
                    </button>
                </div>
            </div>
        </div>

        <div class="col-lg-6">
            <div class="card border-0 shadow-sm mb-4">
                <div class="card-body p-4">
                    <h5 class="fw-semibold mb-3">Generated Password</h5>
                    <div class="input-group mb-3">
                        <input type="text" id="generatedPwd"
                               class="form-control form-control-lg fw-bold font-monospace"
                               placeholder="Click Generate..." readonly />
                        <button class="btn btn-outline-secondary" onclick="copyGenerated()" title="Copy">
                            <i class="bi bi-clipboard"></i>
                        </button>
                        <button class="btn btn-outline-primary" onclick="generatePassword()" title="Refresh">
                            <i class="bi bi-arrow-clockwise"></i>
                        </button>
                    </div>
                    <div id="strengthSection" style="display:none">
                        <div class="d-flex justify-content-between mb-1">
                            <span class="fw-medium small">Strength:</span>
                            <span id="strengthLabel" class="fw-bold small"></span>
                        </div>
                        <div class="progress mb-3" style="height:8px">
                            <div id="strengthBar" class="progress-bar" role="progressbar"
                                 style="width:0%;transition:width 0.5s"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="multipleSection" style="display:none" class="card border-0 shadow-sm mb-4">
                <div class="card-body p-4">
                    <h6 class="fw-semibold mb-3">Choose One:</h6>
                    <div id="multipleList" class="d-flex flex-column gap-2"></div>
                </div>
            </div>

            <!-- Save to Vault -->
            <div id="saveSection" style="display:none" class="card border-0 shadow-sm">
                <div class="card-body p-4">
                    <h6 class="fw-semibold mb-3"><i class="bi bi-save me-2"></i>Save to Vault</h6>
                    <form th:action="@{/generator/save}" method="post">
                        <input type="hidden" th:name="${_csrf.parameterName}" th:value="${_csrf.token}" />
                        <input type="hidden" name="password" id="savePassword" />
                        <div class="row g-2 mb-2">
                            <div class="col-md-6">
                                <input type="text" name="accountName" class="form-control"
                                       placeholder="Account Name *" required />
                            </div>
                            <div class="col-md-6">
                                <input type="url" name="websiteUrl" class="form-control"
                                       placeholder="Website URL" />
                            </div>
                            <div class="col-md-6">
                                <input type="text" name="username" class="form-control"
                                       placeholder="Username/Email" />
                            </div>
                            <div class="col-md-6">
                                <input type="password" name="masterPassword" class="form-control"
                                       placeholder="Master Password *" required />
                            </div>
                        </div>
                        <button type="submit" class="btn btn-success w-100 fw-semibold">
                            <i class="bi bi-save me-2"></i>Save to Vault
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>

<div id="copyToast" class="position-fixed bottom-0 end-0 p-3" style="z-index:1100">
    <div class="toast align-items-center text-bg-success border-0">
        <div class="d-flex">
            <div class="toast-body"><i class="bi bi-check-circle me-2"></i>Copied!</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    </div>
</div>

<footer th:replace="~{fragments/layout :: footer}"></footer>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<script th:inline="javascript">
    const csrfToken = /*[[${_csrf.token}]]*/ '';
    const csrfHeader = /*[[${_csrf.headerName}]]*/ '';

    async function generatePassword() {
        const data = getSettings();
        const resp = await fetch('/generator/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                [csrfHeader]: csrfToken
            },
            body: JSON.stringify(data)
        });
        const result = await resp.json();
        document.getElementById('generatedPwd').value = result.password;
        document.getElementById('savePassword').value = result.password;
        updateStrength(result);
        document.getElementById('strengthSection').style.display = 'block';
        document.getElementById('saveSection').style.display = 'block';
        document.getElementById('multipleSection').style.display = 'none';
    }

    async function generateMultiple() {
        const data = getSettings();
        const results = [];
        for (let i = 0; i < 5; i++) {
            const resp = await fetch('/generator/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    [csrfHeader]: csrfToken
                },
                body: JSON.stringify(data)
            });
            results.push(await resp.json());
        }
        const list = document.getElementById('multipleList');
        list.innerHTML = '';
        results.forEach(r => {
            const div = document.createElement('div');
            div.className = 'd-flex align-items-center gap-2';
            div.innerHTML = `
        <span class="font-monospace flex-grow-1 bg-light rounded p-2 small">${r.password}</span>
        <span class="badge bg-${r.cssClass}">${r.label}</span>
        <button class="btn btn-sm btn-outline-primary" onclick="selectPassword('${r.password}')">
            <i class="bi bi-check"></i> Use
        </button>`;
            list.appendChild(div);
        });
        document.getElementById('multipleSection').style.display = 'block';
    }

    function selectPassword(pwd) {
        document.getElementById('generatedPwd').value = pwd;
        document.getElementById('savePassword').value = pwd;
        document.getElementById('saveSection').style.display = 'block';
        document.getElementById('multipleSection').style.display = 'none';
    }

    function getSettings() {
        return {
            length: parseInt(document.getElementById('lengthSlider').value),
            uppercase: document.getElementById('uppercase').checked,
            lowercase: document.getElementById('lowercase').checked,
            digits: document.getElementById('digits').checked,
            special: document.getElementById('special').checked,
            excludeSimilar: document.getElementById('excludeSimilar').checked
        };
    }

    function updateStrength(result) {
        const bar = document.getElementById('strengthBar');
        const label = document.getElementById('strengthLabel');
        bar.style.width = result.percent + '%';
        bar.className = 'progress-bar bg-' + result.cssClass;
        label.textContent = result.label;
        label.className = 'fw-bold small text-' + result.cssClass;
    }

    function copyGenerated() {
        const val = document.getElementById('generatedPwd').value;
        if (!val) return;
        navigator.clipboard.writeText(val).then(() => {
            new bootstrap.Toast(document.querySelector('#copyToast .toast')).show();
        });
    }
</script>
</body>

</html>
```

## `src\test\java\com\passmanager\PasswordManagerApplicationTests.java`

*Language: java | Lines: 13 | Size: 310 B*

```java
package com.passmanager;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

@SpringBootTest
@ActiveProfiles("test")
class PasswordManagerApplicationTests {
    @Test
    void contextLoads() {}
}

```

## `src\main\java\com\passmanager\dto\RegisterDto.java`

*Language: java | Lines: 47 | Size: 2.2 KB*

```java
package com.passmanager.dto;

public class RegisterDto {
    private String username;
    private String email;
    private String masterPassword;
    private String confirmPassword;
    private String firstName;
    private String lastName;
    private String phoneNumber;
    private String question1;
    private String answer1;
    private String question2;
    private String answer2;
    private String question3;
    private String answer3;

    public RegisterDto() {}

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getMasterPassword() { return masterPassword; }
    public void setMasterPassword(String masterPassword) { this.masterPassword = masterPassword; }
    public String getConfirmPassword() { return confirmPassword; }
    public void setConfirmPassword(String confirmPassword) { this.confirmPassword = confirmPassword; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
    public String getQuestion1() { return question1; }
    public void setQuestion1(String question1) { this.question1 = question1; }
    public String getAnswer1() { return answer1; }
    public void setAnswer1(String answer1) { this.answer1 = answer1; }
    public String getQuestion2() { return question2; }
    public void setQuestion2(String question2) { this.question2 = question2; }
    public String getAnswer2() { return answer2; }
    public void setAnswer2(String answer2) { this.answer2 = answer2; }
    public String getQuestion3() { return question3; }
    public void setQuestion3(String question3) { this.question3 = question3; }
    public String getAnswer3() { return answer3; }
    public void setAnswer3(String answer3) { this.answer3 = answer3; }
}

```

## `src\main\java\com\passmanager\dto\AccountAuditDto.java`

*Language: java | Lines: 99 | Size: 2.0 KB*

```java
package com.passmanager.dto;

public class AccountAuditDto {
    private Long id;
    private String accountName;
    private String websiteUrl;
    private String username;
    private String category;
    private boolean isFavorite;

    // Security details
    private boolean isWeak;
    private boolean isReused;

    // UI Helper
    public String getSecurityBadge() {
        if (isReused)
            return "danger";
        if (isWeak)
            return "warning";
        return "success";
    }

    public String getSecurityLabel() {
        if (isReused)
            return "Reused";
        if (isWeak)
            return "Weak";
        return "Strong";
    }

    public AccountAuditDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getAccountName() {
        return accountName;
    }

    public void setAccountName(String accountName) {
        this.accountName = accountName;
    }

    public String getWebsiteUrl() {
        return websiteUrl;
    }

    public void setWebsiteUrl(String websiteUrl) {
        this.websiteUrl = websiteUrl;
    }

    public String getUsernameOrEmail() {
        return username;
    }

    public void setUsernameOrEmail(String username) {
        this.username = username;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public boolean isFavorite() {
        return isFavorite;
    }

    public void setFavorite(boolean isFavorite) {
        this.isFavorite = isFavorite;
    }

    public boolean isWeak() {
        return isWeak;
    }

    public void setWeak(boolean isWeak) {
        this.isWeak = isWeak;
    }

    public boolean isReused() {
        return isReused;
    }

    public void setReused(boolean isReused) {
        this.isReused = isReused;
    }
}

```

## `src\main\java\com\passmanager\dto\PasswordEntryDto.java`

*Language: java | Lines: 34 | Size: 1.5 KB*

```java
package com.passmanager.dto;

import com.passmanager.entity.PasswordEntry;

public class PasswordEntryDto {
    private Long id;
    private String accountName;
    private String websiteUrl;
    private String usernameOrEmail;
    private String password;
    private PasswordEntry.Category category;
    private String notes;
    private boolean favorite;

    public PasswordEntryDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getAccountName() { return accountName; }
    public void setAccountName(String accountName) { this.accountName = accountName; }
    public String getWebsiteUrl() { return websiteUrl; }
    public void setWebsiteUrl(String websiteUrl) { this.websiteUrl = websiteUrl; }
    public String getUsernameOrEmail() { return usernameOrEmail; }
    public void setUsernameOrEmail(String usernameOrEmail) { this.usernameOrEmail = usernameOrEmail; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public PasswordEntry.Category getCategory() { return category; }
    public void setCategory(PasswordEntry.Category category) { this.category = category; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public boolean isFavorite() { return favorite; }
    public void setFavorite(boolean favorite) { this.favorite = favorite; }
}

```

## `src\main\java\com\passmanager\dto\SecurityAuditDto.java`

*Language: java | Lines: 72 | Size: 3.7 KB*

```java
package com.passmanager.dto;

import java.util.List;

public class SecurityAuditDto

{
    private long totalPasswords;
    private long weakPasswords;
    private long reusedPasswords;
    private long strongPasswords;
    private List<String> weakPasswordAccounts;
    private List<String> reusedPasswordAccounts;
    private int overallScore;
    private String overallGrade;

    public SecurityAuditDto() {}

    public long getTotalPasswords() { return totalPasswords; }
    public void setTotalPasswords(long totalPasswords) { this.totalPasswords = totalPasswords; }
    public long getWeakPasswords() { return weakPasswords; }
    public void setWeakPasswords(long weakPasswords) { this.weakPasswords = weakPasswords; }
    public long getReusedPasswords() { return reusedPasswords; }
    public void setReusedPasswords(long reusedPasswords) { this.reusedPasswords = reusedPasswords; }
    public long getStrongPasswords() { return strongPasswords; }
    public void setStrongPasswords(long strongPasswords) { this.strongPasswords = strongPasswords; }
    public List<String> getWeakPasswordAccounts() { return weakPasswordAccounts; }
    public void setWeakPasswordAccounts(List<String> weakPasswordAccounts) { this.weakPasswordAccounts = weakPasswordAccounts; }
    public List<String> getReusedPasswordAccounts() { return reusedPasswordAccounts; }
    public void setReusedPasswordAccounts(List<String> reusedPasswordAccounts) { this.reusedPasswordAccounts = reusedPasswordAccounts; }
    public int getOverallScore() { return overallScore; }
    public void setOverallScore(int overallScore) { this.overallScore = overallScore; }
    public String getOverallGrade() { return overallGrade; }
    public void setOverallGrade(String overallGrade) { this.overallGrade = overallGrade; }

    // Builder
    public static SecurityAuditDtoBuilder builder() { return new SecurityAuditDtoBuilder(); }

    public static class SecurityAuditDtoBuilder {
        private long totalPasswords;
        private long weakPasswords;
        private long reusedPasswords;
        private long strongPasswords;
        private List<String> weakPasswordAccounts;
        private List<String> reusedPasswordAccounts;
        private int overallScore;
        private String overallGrade;

        public SecurityAuditDtoBuilder totalPasswords(long v) { this.totalPasswords = v; return this; }
        public SecurityAuditDtoBuilder weakPasswords(long v) { this.weakPasswords = v; return this; }
        public SecurityAuditDtoBuilder reusedPasswords(long v) { this.reusedPasswords = v; return this; }
        public SecurityAuditDtoBuilder strongPasswords(long v) { this.strongPasswords = v; return this; }
        public SecurityAuditDtoBuilder weakPasswordAccounts(List<String> v) { this.weakPasswordAccounts = v; return this; }
        public SecurityAuditDtoBuilder reusedPasswordAccounts(List<String> v) { this.reusedPasswordAccounts = v; return this; }
        public SecurityAuditDtoBuilder overallScore(int v) { this.overallScore = v; return this; }
        public SecurityAuditDtoBuilder overallGrade(String v) { this.overallGrade = v; return this; }

        public SecurityAuditDto build() {
            SecurityAuditDto d = new SecurityAuditDto();
            d.totalPasswords = totalPasswords;
            d.weakPasswords = weakPasswords;
            d.reusedPasswords = reusedPasswords;
            d.strongPasswords = strongPasswords;
            d.weakPasswordAccounts = weakPasswordAccounts;
            d.reusedPasswordAccounts = reusedPasswordAccounts;
            d.overallScore = overallScore;
            d.overallGrade = overallGrade;
            return d;
        }
    }
}

```

## `src\main\java\com\passmanager\dto\ChangePasswordDto.java`

*Language: java | Lines: 17 | Size: 728 B*

```java
package com.passmanager.dto;

public class ChangePasswordDto {
    private String currentPassword;
    private String newPassword;
    private String confirmNewPassword;

    public ChangePasswordDto() {}

    public String getCurrentPassword() { return currentPassword; }
    public void setCurrentPassword(String currentPassword) { this.currentPassword = currentPassword; }
    public String getNewPassword() { return newPassword; }
    public void setNewPassword(String newPassword) { this.newPassword = newPassword; }
    public String getConfirmNewPassword() { return confirmNewPassword; }
    public void setConfirmNewPassword(String confirmNewPassword) { this.confirmNewPassword = confirmNewPassword; }
}

```

## `src\main\java\com\passmanager\dto\PasswordGeneratorDto.java`

*Language: java | Lines: 29 | Size: 1.3 KB*

```java
package com.passmanager.dto;

public class PasswordGeneratorDto {
    private int length = 16;
    private boolean uppercase = true;
    private boolean lowercase = true;
    private boolean digits = true;
    private boolean special = true;
    private boolean excludeSimilar = false;
    private String generatedPassword;

    public PasswordGeneratorDto() {}

    public int getLength() { return length; }
    public void setLength(int length) { this.length = length; }
    public boolean isUppercase() { return uppercase; }
    public void setUppercase(boolean uppercase) { this.uppercase = uppercase; }
    public boolean isLowercase() { return lowercase; }
    public void setLowercase(boolean lowercase) { this.lowercase = lowercase; }
    public boolean isDigits() { return digits; }
    public void setDigits(boolean digits) { this.digits = digits; }
    public boolean isSpecial() { return special; }
    public void setSpecial(boolean special) { this.special = special; }
    public boolean isExcludeSimilar() { return excludeSimilar; }
    public void setExcludeSimilar(boolean excludeSimilar) { this.excludeSimilar = excludeSimilar; }
    public String getGeneratedPassword() { return generatedPassword; }
    public void setGeneratedPassword(String generatedPassword) { this.generatedPassword = generatedPassword; }
}

```

## `src\main\java\com\passmanager\util\EncryptionUtil.java`

*Language: java | Lines: 109 | Size: 4.4 KB*

```java
package com.passmanager.util;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.Cipher;
import javax.crypto.SecretKey;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.PBEKeySpec;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.security.spec.KeySpec;
import java.util.Base64;

@Component
public class EncryptionUtil {

    @Value("${app.encryption.secret}")
    private String encryptionSecret;

    private static final String ALGORITHM = "AES/GCM/NoPadding";
    private static final String KEY_ALGORITHM = "AES";
    private static final int KEY_SIZE = 256; // bits
    private static final int ITERATION_COUNT = 65536;
    private static final int SALT_LENGTH = 16; // bytes
    private static final int IV_LENGTH = 12; // bytes, recommended for GCM
    private static final int TAG_LENGTH = 128; // bits for GCM

    private SecretKey deriveKey(String masterPassword, byte[] salt) throws Exception {
        SecretKeyFactory factory = SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256");
        KeySpec spec = new PBEKeySpec(
                masterPassword.toCharArray(),
                salt,
                ITERATION_COUNT,
                KEY_SIZE);
        SecretKey tmp = factory.generateSecret(spec);
        return new SecretKeySpec(tmp.getEncoded(), KEY_ALGORITHM);
    }

    public String encrypt(String plainText, String masterPassword) {
        try {
            SecureRandom rnd = new SecureRandom();
            byte[] salt = new byte[SALT_LENGTH];
            rnd.nextBytes(salt);
            byte[] iv = new byte[IV_LENGTH];
            rnd.nextBytes(iv);

            SecretKey key = deriveKey(masterPassword, salt);

            Cipher cipher = Cipher.getInstance(ALGORITHM);
            GCMParameterSpec gcmSpec = new GCMParameterSpec(TAG_LENGTH, iv);
            cipher.init(Cipher.ENCRYPT_MODE, key, gcmSpec);
            byte[] cipherText = cipher.doFinal(plainText.getBytes(StandardCharsets.UTF_8));

            byte[] combined = new byte[salt.length + iv.length + cipherText.length];
            System.arraycopy(salt, 0, combined, 0, salt.length);
            System.arraycopy(iv, 0, combined, salt.length, iv.length);
            System.arraycopy(cipherText, 0, combined, salt.length + iv.length, cipherText.length);

            return Base64.getEncoder().encodeToString(combined);
        } catch (Exception e) {
            throw new RuntimeException("Encryption failed", e);
        }
    }

    public String decrypt(String encryptedText, String masterPassword) {
        try {
            byte[] combined = Base64.getDecoder().decode(encryptedText);
            if (combined.length < SALT_LENGTH + IV_LENGTH) {
                throw new IllegalArgumentException("Invalid encrypted data");
            }

            byte[] salt = new byte[SALT_LENGTH];
            byte[] iv = new byte[IV_LENGTH];
            byte[] cipherText = new byte[combined.length - SALT_LENGTH - IV_LENGTH];

            System.arraycopy(combined, 0, salt, 0, SALT_LENGTH);
            System.arraycopy(combined, SALT_LENGTH, iv, 0, IV_LENGTH);
            System.arraycopy(combined, SALT_LENGTH + IV_LENGTH, cipherText, 0, cipherText.length);

            SecretKey key = deriveKey(masterPassword, salt);

            Cipher cipher = Cipher.getInstance(ALGORITHM);
            GCMParameterSpec gcmSpec = new GCMParameterSpec(TAG_LENGTH, iv);
            cipher.init(Cipher.DECRYPT_MODE, key, gcmSpec);
            byte[] plain = cipher.doFinal(cipherText);
            return new String(plain, StandardCharsets.UTF_8);
        } catch (Exception e) {
            throw new RuntimeException("Decryption failed", e);
        }
    }

    public String encrypt(String plainText) {
        if (encryptionSecret == null || encryptionSecret.isBlank()) {
            throw new IllegalStateException("app.encryption.secret property is required");
        }
        return encrypt(plainText, encryptionSecret);
    }

    public String decrypt(String encryptedText) {
        if (encryptionSecret == null || encryptionSecret.isBlank()) {
            throw new IllegalStateException("app.encryption.secret property is required");
        }
        return decrypt(encryptedText, encryptionSecret);
    }
}

```

## `src\main\java\com\passmanager\util\PasswordStrengthUtil.java`

*Language: java | Lines: 44 | Size: 1.4 KB*

```java
package com.passmanager.util;

import org.springframework.stereotype.Component;

@Component
public class PasswordStrengthUtil {

    public int calculateScore(String password) {
        if (password == null || password.isEmpty()) return 0;
        int score = 0;
        if (password.length() >= 8) score++;
        if (password.length() >= 12) score++;
        if (password.length() >= 16) score++;
        if (password.matches(".*[A-Z].*")) score++;
        if (password.matches(".*[a-z].*")) score++;
        if (password.matches(".*[0-9].*")) score++;
        if (password.matches(".*[!@#$%^&*()_+\\-=\\[\\]{};':\"\\\\|,.<>/?].*")) score++;
        if (!password.matches(".*(.)\\1{2,}.*")) score++;
        return Math.min(score, 8);
    }

    public String getStrengthLabel(int score) {
        if (score <= 2) return "Weak";
        if (score <= 4) return "Medium";
        if (score <= 6) return "Strong";
        return "Very Strong";
    }

    public String getStrengthClass(int score) {
        if (score <= 2) return "danger";
        if (score <= 4) return "warning";
        if (score <= 6) return "success";
        return "primary";
    }

    public int getStrengthPercent(int score) {
        return (score * 100) / 8;
    }

    public boolean isWeak(String password) {
        return calculateScore(password) <= 2;
    }
}

```

## `src\main\java\com\passmanager\util\PasswordGeneratorUtil.java`

*Language: java | Lines: 35 | Size: 1.5 KB*

```java
package com.passmanager.util;

import org.springframework.stereotype.Component;
import java.security.SecureRandom;

@Component
public class PasswordGeneratorUtil {

    private static final String UPPERCASE_NO_SIM = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    private static final String LOWERCASE_NO_SIM = "abcdefghjkmnpqrstuvwxyz";
    private static final String DIGITS_NO_SIM = "23456789";
    private static final String SPECIAL = "!@#$%^&*()_+-=[]{}|;:,.<>?";
    private static final String UPPERCASE_ALL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    private static final String LOWERCASE_ALL = "abcdefghijklmnopqrstuvwxyz";
    private static final String DIGITS_ALL = "0123456789";

    private final SecureRandom random = new SecureRandom();

    public String generate(int length, boolean uppercase, boolean lowercase,
                           boolean digits, boolean special, boolean excludeSimilar) {
        StringBuilder charset = new StringBuilder();
        if (uppercase) charset.append(excludeSimilar ? UPPERCASE_NO_SIM : UPPERCASE_ALL);
        if (lowercase) charset.append(excludeSimilar ? LOWERCASE_NO_SIM : LOWERCASE_ALL);
        if (digits) charset.append(excludeSimilar ? DIGITS_NO_SIM : DIGITS_ALL);
        if (special) charset.append(SPECIAL);
        if (charset.length() == 0) charset.append(LOWERCASE_ALL);

        StringBuilder password = new StringBuilder();
        for (int i = 0; i < length; i++) {
            password.append(charset.charAt(random.nextInt(charset.length())));
        }
        return password.toString();
    }
}

```

## `src\main\java\com\passmanager\config\SecurityConfig.java`

*Language: java | Lines: 77 | Size: 3.5 KB*

```java
package com.passmanager.config;

import com.passmanager.security.CustomAuthenticationSuccessHandler;
import com.passmanager.security.CustomUserDetailsService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final CustomUserDetailsService userDetailsService;
    private final CustomAuthenticationSuccessHandler successHandler;

    public SecurityConfig(CustomUserDetailsService userDetailsService,
            CustomAuthenticationSuccessHandler successHandler) {
        this.userDetailsService = userDetailsService;
        this.successHandler = successHandler;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }

    @Bean
    public DaoAuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/", "/auth/**", "/forgot-password/**", "/css/**", "/js/**", "/images/**",
                                "/h2-console/**", "/auth/verify-2fa")
                        .permitAll()
                        .anyRequest().authenticated())
                .formLogin(form -> form
                        .loginPage("/auth/login")
                        .loginProcessingUrl("/auth/login")
                        .successHandler(successHandler)
                        .failureUrl("/auth/login?error=true")
                        .usernameParameter("username")
                        .passwordParameter("password")
                        .permitAll())
                .logout(logout -> logout
                        .logoutRequestMatcher(new AntPathRequestMatcher("/auth/logout"))
                        .logoutSuccessUrl("/auth/login?logout=true")
                        .invalidateHttpSession(true)
                        .deleteCookies("JSESSIONID")
                        .permitAll())
                .authenticationProvider(authenticationProvider())
                .csrf(csrf -> csrf.ignoringRequestMatchers("/h2-console/**"))
                .headers(headers -> headers.frameOptions(f -> f.sameOrigin()));

        return http.build();
    }
}

```

## `src\main\java\com\passmanager\entity\User.java`

*Language: java | Lines: 319 | Size: 8.3 KB*

```java
package com.passmanager.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(unique = true, nullable = false)
    private String username;

    @Email
    @NotBlank
    @Column(unique = true, nullable = false)
    private String email;

    @NotBlank
    @Column(nullable = false)
    private String masterPasswordHash;

    private String firstName;
    private String lastName;
    private String phoneNumber;

    @Column(nullable = false)
    private boolean twoFactorEnabled = false;

    private String twoFactorSecret;

    @Column(nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    private LocalDateTime updatedAt;

    // Security Questions for Password Recovery
    private String securityQuestion1;
    private String securityAnswer1Hash;
    private String securityQuestion2;
    private String securityAnswer2Hash;
    private String securityQuestion3;
    private String securityAnswer3Hash;

    // Email OTP for Password Recovery
    private String resetOtp;
    private LocalDateTime resetOtpExpiry;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<PasswordEntry> passwordEntries;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<SecurityQuestion> securityQuestions;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<VerificationCode> verificationCodes;

    public User() {
    }

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getMasterPasswordHash() {
        return masterPasswordHash;
    }

    public void setMasterPasswordHash(String masterPasswordHash) {
        this.masterPasswordHash = masterPasswordHash;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public boolean isTwoFactorEnabled() {
        return twoFactorEnabled;
    }

    public void setTwoFactorEnabled(boolean twoFactorEnabled) {
        this.twoFactorEnabled = twoFactorEnabled;
    }

    public String getTwoFactorSecret() {
        return twoFactorSecret;
    }

    public void setTwoFactorSecret(String twoFactorSecret) {
        this.twoFactorSecret = twoFactorSecret;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public List<PasswordEntry> getPasswordEntries() {
        return passwordEntries;
    }

    public void setPasswordEntries(List<PasswordEntry> passwordEntries) {
        this.passwordEntries = passwordEntries;
    }

    public List<SecurityQuestion> getSecurityQuestions() {
        return securityQuestions;
    }

    public void setSecurityQuestions(List<SecurityQuestion> securityQuestions) {
        this.securityQuestions = securityQuestions;
    }

    public List<VerificationCode> getVerificationCodes() {
        return verificationCodes;
    }

    public void setVerificationCodes(List<VerificationCode> verificationCodes) {
        this.verificationCodes = verificationCodes;
    }

    public String getSecurityQuestion1() {
        return securityQuestion1;
    }

    public void setSecurityQuestion1(String securityQuestion1) {
        this.securityQuestion1 = securityQuestion1;
    }

    public String getSecurityAnswer1Hash() {
        return securityAnswer1Hash;
    }

    public void setSecurityAnswer1Hash(String securityAnswer1Hash) {
        this.securityAnswer1Hash = securityAnswer1Hash;
    }

    public String getSecurityQuestion2() {
        return securityQuestion2;
    }

    public void setSecurityQuestion2(String securityQuestion2) {
        this.securityQuestion2 = securityQuestion2;
    }

    public String getSecurityAnswer2Hash() {
        return securityAnswer2Hash;
    }

    public void setSecurityAnswer2Hash(String securityAnswer2Hash) {
        this.securityAnswer2Hash = securityAnswer2Hash;
    }

    public String getSecurityQuestion3() {
        return securityQuestion3;
    }

    public void setSecurityQuestion3(String securityQuestion3) {
        this.securityQuestion3 = securityQuestion3;
    }

    public String getSecurityAnswer3Hash() {
        return securityAnswer3Hash;
    }

    public void setSecurityAnswer3Hash(String securityAnswer3Hash) {
        this.securityAnswer3Hash = securityAnswer3Hash;
    }

    public String getResetOtp() {
        return resetOtp;
    }

    public void setResetOtp(String resetOtp) {
        this.resetOtp = resetOtp;
    }

    public LocalDateTime getResetOtpExpiry() {
        return resetOtpExpiry;
    }

    public void setResetOtpExpiry(LocalDateTime resetOtpExpiry) {
        this.resetOtpExpiry = resetOtpExpiry;
    }

    // Builder pattern
    public static UserBuilder builder() {
        return new UserBuilder();
    }

    public static class UserBuilder {
        private String username;
        private String email;
        private String masterPasswordHash;
        private String firstName;
        private String lastName;
        private String phoneNumber;
        private boolean twoFactorEnabled = false;
        private String twoFactorSecret;

        public UserBuilder username(String username) {
            this.username = username;
            return this;
        }

        public UserBuilder email(String email) {
            this.email = email;
            return this;
        }

        public UserBuilder masterPasswordHash(String masterPasswordHash) {
            this.masterPasswordHash = masterPasswordHash;
            return this;
        }

        public UserBuilder firstName(String firstName) {
            this.firstName = firstName;
            return this;
        }

        public UserBuilder lastName(String lastName) {
            this.lastName = lastName;
            return this;
        }

        public UserBuilder phoneNumber(String phoneNumber) {
            this.phoneNumber = phoneNumber;
            return this;
        }

        public UserBuilder twoFactorEnabled(boolean twoFactorEnabled) {
            this.twoFactorEnabled = twoFactorEnabled;
            return this;
        }

        public UserBuilder twoFactorSecret(String twoFactorSecret) {
            this.twoFactorSecret = twoFactorSecret;
            return this;
        }

        public User build() {
            User u = new User();
            u.username = this.username;
            u.email = this.email;
            u.masterPasswordHash = this.masterPasswordHash;
            u.firstName = this.firstName;
            u.lastName = this.lastName;
            u.phoneNumber = this.phoneNumber;
            u.twoFactorEnabled = this.twoFactorEnabled;
            u.twoFactorSecret = this.twoFactorSecret;
            return u;
        }
    }
}

```

## `src\main\java\com\passmanager\entity\PasswordEntry.java`

*Language: java | Lines: 244 | Size: 6.3 KB*

```java
package com.passmanager.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "password_entries")
public class PasswordEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String accountName;

    private String websiteUrl;
    private String usernameOrEmail;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String encryptedPassword;

    @Enumerated(EnumType.STRING)
    private Category category = Category.OTHER;

    @Column(columnDefinition = "TEXT")
    private String encryptedNotes;

    private boolean favorite = false;
    private Integer passwordStrengthScore;

    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt;
    private LocalDateTime lastAccessed;

    @Transient
    private String decryptedPassword;

    public PasswordEntry() {
    }

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    public enum Category {
        SOCIAL_MEDIA, BANKING, EMAIL, SHOPPING, WORK, OTHER
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getAccountName() {
        return accountName;
    }

    public void setAccountName(String accountName) {
        this.accountName = accountName;
    }

    public String getWebsiteUrl() {
        return websiteUrl;
    }

    public void setWebsiteUrl(String websiteUrl) {
        this.websiteUrl = websiteUrl;
    }

    public String getUsernameOrEmail() {
        return usernameOrEmail;
    }

    public void setUsernameOrEmail(String usernameOrEmail) {
        this.usernameOrEmail = usernameOrEmail;
    }

    public String getEncryptedPassword() {
        return encryptedPassword;
    }

    public void setEncryptedPassword(String encryptedPassword) {
        this.encryptedPassword = encryptedPassword;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public String getEncryptedNotes() {
        return encryptedNotes;
    }

    public void setEncryptedNotes(String encryptedNotes) {
        this.encryptedNotes = encryptedNotes;
    }

    public boolean isFavorite() {
        return favorite;
    }

    public void setFavorite(boolean favorite) {
        this.favorite = favorite;
    }

    public Integer getPasswordStrengthScore() {
        return passwordStrengthScore;
    }

    public void setPasswordStrengthScore(Integer passwordStrengthScore) {
        this.passwordStrengthScore = passwordStrengthScore;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public LocalDateTime getLastAccessed() {
        return lastAccessed;
    }

    public void setLastAccessed(LocalDateTime lastAccessed) {
        this.lastAccessed = lastAccessed;
    }

    public String getDecryptedPassword() {
        return decryptedPassword;
    }

    public void setDecryptedPassword(String decryptedPassword) {
        this.decryptedPassword = decryptedPassword;
    }

    // Builder
    public static PasswordEntryBuilder builder() {
        return new PasswordEntryBuilder();
    }

    public static class PasswordEntryBuilder {
        private User user;
        private String accountName;
        private String websiteUrl;
        private String usernameOrEmail;
        private String encryptedPassword;
        private Category category = Category.OTHER;
        private String encryptedNotes;
        private boolean favorite = false;
        private Integer passwordStrengthScore;

        public PasswordEntryBuilder user(User user) {
            this.user = user;
            return this;
        }

        public PasswordEntryBuilder accountName(String accountName) {
            this.accountName = accountName;
            return this;
        }

        public PasswordEntryBuilder websiteUrl(String websiteUrl) {
            this.websiteUrl = websiteUrl;
            return this;
        }

        public PasswordEntryBuilder usernameOrEmail(String usernameOrEmail) {
            this.usernameOrEmail = usernameOrEmail;
            return this;
        }

        public PasswordEntryBuilder encryptedPassword(String encryptedPassword) {
            this.encryptedPassword = encryptedPassword;
            return this;
        }

        public PasswordEntryBuilder category(Category category) {
            this.category = category;
            return this;
        }

        public PasswordEntryBuilder encryptedNotes(String encryptedNotes) {
            this.encryptedNotes = encryptedNotes;
            return this;
        }

        public PasswordEntryBuilder favorite(boolean favorite) {
            this.favorite = favorite;
            return this;
        }

        public PasswordEntryBuilder passwordStrengthScore(Integer passwordStrengthScore) {
            this.passwordStrengthScore = passwordStrengthScore;
            return this;
        }

        public PasswordEntry build() {
            PasswordEntry e = new PasswordEntry();
            e.user = this.user;
            e.accountName = this.accountName;
            e.websiteUrl = this.websiteUrl;
            e.usernameOrEmail = this.usernameOrEmail;
            e.encryptedPassword = this.encryptedPassword;
            e.category = this.category;
            e.encryptedNotes = this.encryptedNotes;
            e.favorite = this.favorite;
            e.passwordStrengthScore = this.passwordStrengthScore;
            return e;
        }
    }
}

```

## `src\main\java\com\passmanager\entity\SecurityQuestion.java`

*Language: java | Lines: 67 | Size: 2.3 KB*

```java
package com.passmanager.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "security_questions")
public class SecurityQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String question;

    @Column(nullable = false)
    private String answerHash;

    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt;

    public SecurityQuestion() {}

    @PreUpdate
    public void preUpdate() { this.updatedAt = LocalDateTime.now(); }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getQuestion() { return question; }
    public void setQuestion(String question) { this.question = question; }
    public String getAnswerHash() { return answerHash; }
    public void setAnswerHash(String answerHash) { this.answerHash = answerHash; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Builder
    public static SecurityQuestionBuilder builder() { return new SecurityQuestionBuilder(); }

    public static class SecurityQuestionBuilder {
        private User user;
        private String question;
        private String answerHash;

        public SecurityQuestionBuilder user(User user) { this.user = user; return this; }
        public SecurityQuestionBuilder question(String question) { this.question = question; return this; }
        public SecurityQuestionBuilder answerHash(String answerHash) { this.answerHash = answerHash; return this; }

        public SecurityQuestion build() {
            SecurityQuestion sq = new SecurityQuestion();
            sq.user = this.user;
            sq.question = this.question;
            sq.answerHash = this.answerHash;
            return sq;
        }
    }
}

```

## `src\main\java\com\passmanager\entity\VerificationCode.java`

*Language: java | Lines: 78 | Size: 2.7 KB*

```java
package com.passmanager.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "verification_codes")
public class VerificationCode {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String code;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CodeType type;

    @Column(nullable = false)
    private LocalDateTime expiresAt;

    private boolean used = false;

    private LocalDateTime createdAt = LocalDateTime.now();

    public VerificationCode() {}

    public enum CodeType { PASSWORD_RESET, SENSITIVE_ACTION, EMAIL_VERIFY }

    public boolean isExpired() { return LocalDateTime.now().isAfter(expiresAt) || used; }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public CodeType getType() { return type; }
    public void setType(CodeType type) { this.type = type; }
    public LocalDateTime getExpiresAt() { return expiresAt; }
    public void setExpiresAt(LocalDateTime expiresAt) { this.expiresAt = expiresAt; }
    public boolean isUsed() { return used; }
    public void setUsed(boolean used) { this.used = used; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    // Builder
    public static VerificationCodeBuilder builder() { return new VerificationCodeBuilder(); }

    public static class VerificationCodeBuilder {
        private User user;
        private String code;
        private CodeType type;
        private LocalDateTime expiresAt;

        public VerificationCodeBuilder user(User user) { this.user = user; return this; }
        public VerificationCodeBuilder code(String code) { this.code = code; return this; }
        public VerificationCodeBuilder type(CodeType type) { this.type = type; return this; }
        public VerificationCodeBuilder expiresAt(LocalDateTime expiresAt) { this.expiresAt = expiresAt; return this; }

        public VerificationCode build() {
            VerificationCode vc = new VerificationCode();
            vc.user = this.user;
            vc.code = this.code;
            vc.type = this.type;
            vc.expiresAt = this.expiresAt;
            return vc;
        }
    }
}

```

## `src\main\java\com\passmanager\service\UserService.java`

*Language: java | Lines: 249 | Size: 10.4 KB*

```java
package com.passmanager.service;

import com.passmanager.dto.RegisterDto;
import com.passmanager.entity.*;
import com.passmanager.repository.*;
import com.passmanager.security.CustomUserDetails;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class UserService {

    private static final Logger log = LoggerFactory.getLogger(UserService.class);

    private final UserRepository userRepository;
    private final SecurityQuestionRepository securityQuestionRepository;
    private final VerificationCodeRepository verificationCodeRepository;
    private final PasswordEncoder passwordEncoder;
    private final VaultService vaultService;

    public UserService(UserRepository userRepository,
                       SecurityQuestionRepository securityQuestionRepository,
                       VerificationCodeRepository verificationCodeRepository,
                       PasswordEncoder passwordEncoder,
                       VaultService vaultService) {
        this.userRepository = userRepository;
        this.securityQuestionRepository = securityQuestionRepository;
        this.verificationCodeRepository = verificationCodeRepository;
        this.passwordEncoder = passwordEncoder;
        this.vaultService = vaultService;
    }

    public User getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getPrincipal() instanceof CustomUserDetails) {
            CustomUserDetails details = (CustomUserDetails) auth.getPrincipal();
            return userRepository.findById(details.getId())
                    .orElseThrow(() -> new RuntimeException("User not found"));
        }
        throw new RuntimeException("No authenticated user");
    }

    @Transactional
    public User register(RegisterDto dto) {
        if (userRepository.existsByUsername(dto.getUsername())) {
            throw new IllegalArgumentException("Username already exists");
        }
        if (userRepository.existsByEmail(dto.getEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }
        if (!dto.getMasterPassword().equals(dto.getConfirmPassword())) {
            throw new IllegalArgumentException("Passwords do not match");
        }

        User user = User.builder()
                .username(dto.getUsername())
                .email(dto.getEmail())
                .masterPasswordHash(passwordEncoder.encode(dto.getMasterPassword()))
                .firstName(dto.getFirstName())
                .lastName(dto.getLastName())
                .phoneNumber(dto.getPhoneNumber())
                .build();

        if (isNotEmpty(dto.getQuestion1()) && isNotEmpty(dto.getAnswer1())) {
            user.setSecurityQuestion1(dto.getQuestion1());
            user.setSecurityAnswer1Hash(passwordEncoder.encode(dto.getAnswer1().toLowerCase().trim()));
        }
        if (isNotEmpty(dto.getQuestion2()) && isNotEmpty(dto.getAnswer2())) {
            user.setSecurityQuestion2(dto.getQuestion2());
            user.setSecurityAnswer2Hash(passwordEncoder.encode(dto.getAnswer2().toLowerCase().trim()));
        }
        if (isNotEmpty(dto.getQuestion3()) && isNotEmpty(dto.getAnswer3())) {
            user.setSecurityQuestion3(dto.getQuestion3());
            user.setSecurityAnswer3Hash(passwordEncoder.encode(dto.getAnswer3().toLowerCase().trim()));
        }
        user = userRepository.save(user);

        log.info("New user registered: {}", user.getUsername());
        return user;
    }

    private boolean isNotEmpty(String s) {
        return s != null && !s.trim().isEmpty();
    }

    public boolean verifyMasterPassword(String password) {
        User user = getCurrentUser();
        return passwordEncoder.matches(password, user.getMasterPasswordHash());
    }

    @Transactional
    public void changeMasterPassword(String currentPassword, String newPassword) {
        User user = getCurrentUser();
        if (!passwordEncoder.matches(currentPassword, user.getMasterPasswordHash())) {
            throw new IllegalArgumentException("Current password is incorrect");
        }
        vaultService.reEncryptEntriesForMasterPasswordChange(user, currentPassword, newPassword);
        user.setMasterPasswordHash(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        log.info("Master password changed for user: {}", user.getUsername());
    }

    @Transactional
    public void updateProfile(User updates) {
        User user = getCurrentUser();
        if (updates.getFirstName() != null)
            user.setFirstName(updates.getFirstName());
        if (updates.getLastName() != null)
            user.setLastName(updates.getLastName());
        if (updates.getPhoneNumber() != null)
            user.setPhoneNumber(updates.getPhoneNumber());
        if (updates.getEmail() != null && !updates.getEmail().equals(user.getEmail())) {
            if (userRepository.existsByEmail(updates.getEmail())) {
                throw new IllegalArgumentException("Email already in use");
            }
            user.setEmail(updates.getEmail());
        }
        userRepository.save(user);
    }

    public String generateVerificationCode(User user, VerificationCode.CodeType type) {
        verificationCodeRepository.deleteByUserAndType(user, type);
        String code = String.format("%06d", new Random().nextInt(999999));
        VerificationCode vc = VerificationCode.builder()
                .user(user).code(code).type(type)
                .expiresAt(LocalDateTime.now().plusMinutes(10))
                .build();
        verificationCodeRepository.save(vc);
        return code;
    }

    public boolean verifyCode(User user, String code, VerificationCode.CodeType type) {
        Optional<VerificationCode> vc = verificationCodeRepository
                .findByUserAndCodeAndUsedFalseAndType(user, code, type);
        if (vc.isPresent() && !vc.get().isExpired()) {
            vc.get().setUsed(true);
            verificationCodeRepository.save(vc.get());
            return true;
        }
        return false;
    }

    public Optional<User> findByEmail(String email) {
        if (email == null)
            return Optional.empty();
        return userRepository.findByEmail(email);
    }

    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }

    public List<SecurityQuestion> getSecurityQuestions(User user) {
        return securityQuestionRepository.findByUser(user);
    }

    public boolean verifySecurityAnswer(SecurityQuestion question, String answer) {
        return passwordEncoder.matches(answer.toLowerCase().trim(), question.getAnswerHash());
    }

    @Transactional
    public void resetPassword(User user, String newPassword) {
        user.setMasterPasswordHash(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    @Transactional
    public void toggle2FA(boolean enable, String secret) {
        User user = getCurrentUser();
        user.setTwoFactorEnabled(enable);
        user.setTwoFactorSecret(enable ? secret : null);
        userRepository.save(user);
    }

    // --- Forgot Password Methods (OTP & Questions) ---

    public String generateResetOtp(User user) {
        String otp = String.format("%06d", new Random().nextInt(999999));
        user.setResetOtp(otp);
        user.setResetOtpExpiry(LocalDateTime.now().plusMinutes(15));
        userRepository.save(user);
        return otp;
    }

    public boolean verifyResetOtp(User user, String otp) {
        if (user.getResetOtp() != null &&
                user.getResetOtp().equals(otp) &&
                user.getResetOtpExpiry() != null &&
                user.getResetOtpExpiry().isAfter(LocalDateTime.now())) {

            // Clear OTP after successful use
            user.setResetOtp(null);
            user.setResetOtpExpiry(null);
            userRepository.save(user);
            return true;
        }
        return false;
    }

    public boolean verifySecurityAnswers(User user, String answer1, String answer2, String answer3) {
        // Try flat hash fields first
        if (user.getSecurityAnswer1Hash() != null &&
                user.getSecurityAnswer2Hash() != null &&
                user.getSecurityAnswer3Hash() != null) {
            boolean match1 = passwordEncoder.matches(answer1.toLowerCase().trim(), user.getSecurityAnswer1Hash());
            boolean match2 = passwordEncoder.matches(answer2.toLowerCase().trim(), user.getSecurityAnswer2Hash());
            boolean match3 = passwordEncoder.matches(answer3.toLowerCase().trim(), user.getSecurityAnswer3Hash());
            if (match1 && match2 && match3)
                return true;
        }

        // Fallback to the dedicated list entities
        List<SecurityQuestion> list = getSecurityQuestions(user);
        if (list.size() >= 3) {
            boolean match1 = verifySecurityAnswer(list.get(0), answer1);
            boolean match2 = verifySecurityAnswer(list.get(1), answer2);
            boolean match3 = verifySecurityAnswer(list.get(2), answer3);
            return match1 && match2 && match3;
        }

        return false;
    }

    @Transactional
    public void updateSecurityQuestions(String q1, String a1, String q2, String a2, String q3, String a3) {
        User user = getCurrentUser();
        if (isNotEmpty(q1) && isNotEmpty(a1)) {
            user.setSecurityQuestion1(q1);
            user.setSecurityAnswer1Hash(passwordEncoder.encode(a1.toLowerCase().trim()));
        }
        if (isNotEmpty(q2) && isNotEmpty(a2)) {
            user.setSecurityQuestion2(q2);
            user.setSecurityAnswer2Hash(passwordEncoder.encode(a2.toLowerCase().trim()));
        }
        if (isNotEmpty(q3) && isNotEmpty(a3)) {
            user.setSecurityQuestion3(q3);
            user.setSecurityAnswer3Hash(passwordEncoder.encode(a3.toLowerCase().trim()));
        }
        userRepository.save(user);
    }
}

```

## `src\main\java\com\passmanager\service\EmailService.java`

*Language: java | Lines: 30 | Size: 1.2 KB*

```java
package com.passmanager.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendPasswordResetOtp(String to, String otp) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("SecureVault - Password Reset Code");
        message.setText("Hello,\n\n" +
                "You have requested to reset your master password. " +
                "Please use the following 6-digit code to proceed:\n\n" +
                "** " + otp + " **\n\n" +
                "This code will expire in 15 minutes.\n\n" +
                "If you did not request this reset, please ignore this email.\n\n" +
                "Note: A password reset will cause all currently stored passwords to become inaccessible due to zero-knowledge encryption.\n\n" +
                "Regards,\n" +
                "SecureVault Team");
        mailSender.send(message);
    }
}

```

## `src\main\java\com\passmanager\service\VaultService.java`

*Language: java | Lines: 364 | Size: 15.6 KB*

```java
package com.passmanager.service;

import com.passmanager.dto.AccountAuditDto;
import com.passmanager.dto.PasswordEntryDto;
import com.passmanager.dto.SecurityAuditDto;
import com.passmanager.entity.PasswordEntry;
import com.passmanager.entity.User;
import com.passmanager.repository.PasswordEntryRepository;
import com.passmanager.util.EncryptionUtil;
import com.passmanager.util.PasswordStrengthUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class VaultService {

    private static final Logger log = LoggerFactory.getLogger(VaultService.class);

    private final PasswordEntryRepository passwordEntryRepository;
    private final EncryptionUtil encryptionUtil;
    private final PasswordStrengthUtil strengthUtil;

    public VaultService(PasswordEntryRepository passwordEntryRepository,
                        EncryptionUtil encryptionUtil,
                        PasswordStrengthUtil strengthUtil) {
        this.passwordEntryRepository = passwordEntryRepository;
        this.encryptionUtil = encryptionUtil;
        this.strengthUtil = strengthUtil;
    }

    @Transactional
    public PasswordEntry addEntry(User user, PasswordEntryDto dto, String masterPassword) {
        int strengthScore = strengthUtil.calculateScore(dto.getPassword());
        String encryptedPassword = encryptionUtil.encrypt(dto.getPassword(), masterPassword);
        String encryptedNotes = (dto.getNotes() != null && !dto.getNotes().isEmpty())
                ? encryptionUtil.encrypt(dto.getNotes(), masterPassword)
                : null;

        PasswordEntry entry = PasswordEntry.builder()
                .user(user)
                .accountName(dto.getAccountName())
                .websiteUrl(dto.getWebsiteUrl())
                .usernameOrEmail(dto.getUsernameOrEmail())
                .encryptedPassword(encryptedPassword)
                .encryptedNotes(encryptedNotes)
                .category(dto.getCategory() != null ? dto.getCategory() : PasswordEntry.Category.OTHER)
                .favorite(dto.isFavorite())
                .passwordStrengthScore(strengthScore)
                .build();

        entry = passwordEntryRepository.save(entry);
        log.info("Password entry added: {} for user: {}", dto.getAccountName(), user.getUsername());
        return entry;
    }

    @Transactional
    public PasswordEntry updateEntry(Long entryId, User user, PasswordEntryDto dto, String masterPassword) {
        PasswordEntry entry = passwordEntryRepository.findById(entryId)
                .orElseThrow(() -> new RuntimeException("Entry not found"));
        if (!entry.getUser().getId().equals(user.getId())) {
            throw new SecurityException("Unauthorized access");
        }
        entry.setAccountName(dto.getAccountName());
        entry.setWebsiteUrl(dto.getWebsiteUrl());
        entry.setUsernameOrEmail(dto.getUsernameOrEmail());
        entry.setPasswordStrengthScore(strengthUtil.calculateScore(dto.getPassword()));
        entry.setEncryptedPassword(encryptionUtil.encrypt(dto.getPassword(), masterPassword));
        entry.setCategory(dto.getCategory() != null ? dto.getCategory() : PasswordEntry.Category.OTHER);
        entry.setFavorite(dto.isFavorite());
        if (dto.getNotes() != null && !dto.getNotes().isEmpty()) {
            entry.setEncryptedNotes(encryptionUtil.encrypt(dto.getNotes(), masterPassword));
        } else {
            entry.setEncryptedNotes(null);
        }
        return passwordEntryRepository.save(entry);
    }

    @Transactional
    public void deleteEntry(Long entryId, User user) {
        PasswordEntry entry = passwordEntryRepository.findById(entryId)
                .orElseThrow(() -> new RuntimeException("Entry not found"));
        if (!entry.getUser().getId().equals(user.getId())) {
            throw new SecurityException("Unauthorized access");
        }
        passwordEntryRepository.delete(entry);
        log.info("Password entry deleted: {} for user: {}", entryId, user.getUsername());
    }

    public List<PasswordEntry> getAllEntries(User user) {
        return passwordEntryRepository.findByUserOrderByCreatedAtDesc(user);
    }

    public List<PasswordEntry> getFavorites(User user) {
        return passwordEntryRepository.findByUserAndFavoriteTrueOrderByAccountNameAsc(user);
    }

    public List<PasswordEntry> searchEntries(User user, String query) {
        return passwordEntryRepository.searchByUser(user, query);
    }

    public List<PasswordEntry> filterByCategory(User user, PasswordEntry.Category category) {
        return passwordEntryRepository.findByUserAndCategoryOrderByAccountNameAsc(user, category);
    }

    public Optional<PasswordEntry> findById(Long id, User user) {
        return passwordEntryRepository.findById(id)
                .filter(e -> e.getUser().getId().equals(user.getId()));
    }

    public String decryptPassword(PasswordEntry entry, String masterPassword) {
        return encryptionUtil.decrypt(entry.getEncryptedPassword(), masterPassword);
    }

    public String decryptNotes(PasswordEntry entry, String masterPassword) {
        if (entry.getEncryptedNotes() == null)
            return null;
        return encryptionUtil.decrypt(entry.getEncryptedNotes(), masterPassword);
    }

    @Transactional
    public void toggleFavorite(Long entryId, User user) {
        PasswordEntry entry = passwordEntryRepository.findById(entryId)
                .orElseThrow(() -> new RuntimeException("Entry not found"));
        if (!entry.getUser().getId().equals(user.getId())) {
            throw new SecurityException("Unauthorized");
        }
        entry.setFavorite(!entry.isFavorite());
        passwordEntryRepository.save(entry);
    }

    @Transactional(readOnly = true)
    public SecurityAuditDto generateAudit(User user, String masterPassword) {
        List<PasswordEntry> entries = getAllEntries(user);
        List<String> weakAccounts = new ArrayList<>();
        List<String> reusedAccounts = new ArrayList<>();
        Map<String, List<String>> passwordToAccounts = new HashMap<>();

        for (PasswordEntry entry : entries) {
            try {
                String pwd = decryptPassword(entry, masterPassword);
                if (strengthUtil.isWeak(pwd)) {
                    weakAccounts.add(entry.getAccountName());
                }
                passwordToAccounts.computeIfAbsent(pwd, k -> new ArrayList<>()).add(entry.getAccountName());
            } catch (Exception e) {
                log.warn("Could not decrypt entry: {}", entry.getId());
            }
        }

        for (Map.Entry<String, List<String>> e : passwordToAccounts.entrySet()) {
            if (e.getValue().size() > 1) {
                reusedAccounts.addAll(e.getValue());
            }
        }

        long strong = entries.size() - weakAccounts.size();
        int score = entries.isEmpty() ? 100
                : (int) (((double) strong / entries.size()) * 100 - (reusedAccounts.size() * 5));
        score = Math.max(0, Math.min(100, score));
        String grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : score >= 40 ? "D" : "F";

        SecurityAuditDto audit = new SecurityAuditDto();
        audit.setTotalPasswords(entries.size());
        audit.setWeakPasswords(weakAccounts.size());
        audit.setReusedPasswords(reusedAccounts.size());
        audit.setStrongPasswords(strong);
        audit.setWeakPasswordAccounts(weakAccounts);
        audit.setReusedPasswordAccounts(reusedAccounts.stream().distinct().collect(Collectors.toList()));
        audit.setOverallScore(score);
        audit.setOverallGrade(grade);
        return audit;
    }

    @Transactional(readOnly = true)
    public List<AccountAuditDto> generateDetailedAudit(User user, String masterPassword) {
        List<PasswordEntry> entries = getAllEntries(user);
        List<AccountAuditDto> detailedAudits = new ArrayList<>();
        Map<String, List<PasswordEntry>> pwdMap = new HashMap<>();

        for (PasswordEntry entry : entries) {
            try {
                String pwd = decryptPassword(entry, masterPassword);
                pwdMap.computeIfAbsent(pwd, k -> new ArrayList<>()).add(entry);

                AccountAuditDto dto = new AccountAuditDto();
                dto.setId(entry.getId());
                dto.setAccountName(entry.getAccountName());
                dto.setWebsiteUrl(entry.getWebsiteUrl());
                dto.setUsernameOrEmail(entry.getUsernameOrEmail());
                dto.setCategory(entry.getCategory() != null ? entry.getCategory().name() : "OTHER");
                dto.setFavorite(entry.isFavorite());
                dto.setWeak(strengthUtil.isWeak(pwd));
                detailedAudits.add(dto);
            } catch (Exception e) {
                log.warn("Could not decrypt entry: {}", entry.getId());
            }
        }

        // Mark reused passwords
        for (List<PasswordEntry> group : pwdMap.values()) {
            if (group.size() > 1) {
                Set<Long> reusedIds = group.stream().map(PasswordEntry::getId).collect(Collectors.toSet());
                for (AccountAuditDto audit : detailedAudits) {
                    if (reusedIds.contains(audit.getId())) {
                        audit.setReused(true);
                    }
                }
            }
        }

        return detailedAudits;
    }

    public String exportVault(User user, String masterPassword) {
        List<PasswordEntry> entries = getAllEntries(user);
        StringBuilder sb = new StringBuilder();
        sb.append("ACCOUNT_NAME,WEBSITE,USERNAME,PASSWORD,CATEGORY,NOTES\n");
        for (PasswordEntry entry : entries) {
            try {
                String pwd = decryptPassword(entry, masterPassword);
                String notes = entry.getEncryptedNotes() != null ? decryptNotes(entry, masterPassword) : "";
                sb.append(String.format("\"%s\",\"%s\",\"%s\",\"%s\",\"%s\",\"%s\"\n",
                        entry.getAccountName(), nullSafe(entry.getWebsiteUrl()),
                        nullSafe(entry.getUsernameOrEmail()), pwd,
                        entry.getCategory(), nullSafe(notes)));
            } catch (Exception e) {
                log.warn("Could not export entry: {}", entry.getId());
            }
        }
        return encryptionUtil.encrypt(sb.toString(), masterPassword);
    }

    @Transactional
    public int importVault(User user, String masterPassword, String encryptedBackup) {
        String decrypted = encryptionUtil.decrypt(encryptedBackup, masterPassword);
        List<String> lines = decrypted.lines()
                .filter(line -> line != null && !line.isBlank())
                .toList();
        if (lines.isEmpty()) {
            throw new IllegalArgumentException("Backup file is empty");
        }

        String header = lines.get(0).trim();
        if (!"ACCOUNT_NAME,WEBSITE,USERNAME,PASSWORD,CATEGORY,NOTES".equalsIgnoreCase(header)) {
            throw new IllegalArgumentException("Backup file format is invalid");
        }

        Set<String> existingKeys = getAllEntries(user).stream()
                .map(this::entryIdentityKey)
                .collect(Collectors.toCollection(HashSet::new));
        int importedCount = 0;
        for (int i = 1; i < lines.size(); i++) {
            List<String> columns = parseCsvLine(lines.get(i));
            if (columns.size() < 6) {
                throw new IllegalArgumentException("Backup row " + (i + 1) + " is invalid");
            }

            PasswordEntryDto dto = new PasswordEntryDto();
            dto.setAccountName(columns.get(0).trim());
            dto.setWebsiteUrl(blankToNull(columns.get(1)));
            dto.setUsernameOrEmail(blankToNull(columns.get(2)));
            dto.setPassword(columns.get(3));
            dto.setCategory(parseCategory(columns.get(4)));
            dto.setNotes(blankToNull(columns.get(5)));

            if (dto.getAccountName().isBlank() || dto.getPassword() == null || dto.getPassword().isBlank()) {
                throw new IllegalArgumentException("Backup row " + (i + 1) + " is missing required fields");
            }

            String importKey = identityKey(dto.getAccountName(), dto.getWebsiteUrl(), dto.getUsernameOrEmail());
            if (existingKeys.contains(importKey)) {
                continue;
            }
            addEntry(user, dto, masterPassword);
            existingKeys.add(importKey);
            importedCount++;
        }
        return importedCount;
    }

    @Transactional
    public void reEncryptEntriesForMasterPasswordChange(User user, String oldMasterPassword, String newMasterPassword) {
        List<PasswordEntry> entries = getAllEntries(user);
        for (PasswordEntry entry : entries) {
            String decryptedPassword = decryptPassword(entry, oldMasterPassword);
            entry.setEncryptedPassword(encryptionUtil.encrypt(decryptedPassword, newMasterPassword));

            if (entry.getEncryptedNotes() != null) {
                String decryptedNotes = decryptNotes(entry, oldMasterPassword);
                entry.setEncryptedNotes(encryptionUtil.encrypt(decryptedNotes, newMasterPassword));
            }
        }
        passwordEntryRepository.saveAll(entries);
    }

    private PasswordEntry.Category parseCategory(String categoryValue) {
        if (categoryValue == null || categoryValue.isBlank()) {
            return PasswordEntry.Category.OTHER;
        }
        try {
            return PasswordEntry.Category.valueOf(categoryValue.trim());
        } catch (IllegalArgumentException ex) {
            return PasswordEntry.Category.OTHER;
        }
    }

    private String blankToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private List<String> parseCsvLine(String line) {
        List<String> columns = new ArrayList<>();
        StringBuilder current = new StringBuilder();
        boolean inQuotes = false;

        for (int i = 0; i < line.length(); i++) {
            char ch = line.charAt(i);
            if (ch == '"') {
                if (inQuotes && i + 1 < line.length() && line.charAt(i + 1) == '"') {
                    current.append('"');
                    i++;
                } else {
                    inQuotes = !inQuotes;
                }
            } else if (ch == ',' && !inQuotes) {
                columns.add(current.toString());
                current.setLength(0);
            } else {
                current.append(ch);
            }
        }
        columns.add(current.toString());
        return columns;
    }

    private String nullSafe(String s) {
        return s != null ? s : "";
    }

    private String entryIdentityKey(PasswordEntry entry) {
        return identityKey(entry.getAccountName(), entry.getWebsiteUrl(), entry.getUsernameOrEmail());
    }

    private String identityKey(String accountName, String websiteUrl, String usernameOrEmail) {
        return normalize(accountName) + "|" + normalize(websiteUrl) + "|" + normalize(usernameOrEmail);
    }

    private String normalize(String value) {
        return value == null ? "" : value.trim().toLowerCase(Locale.ROOT);
    }

    public long countEntries(User user) {
        return passwordEntryRepository.countByUser(user);
    }
}

```

## `src\main\java\com\passmanager\security\TOTPUtil.java`

*Language: java | Lines: 90 | Size: 3.1 KB*

```java
package com.passmanager.security;

import org.bouncycastle.crypto.digests.SHA1Digest;
import org.bouncycastle.crypto.macs.HMac;
import org.bouncycastle.crypto.params.KeyParameter;
import org.bouncycastle.util.encoders.Base32;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.nio.ByteBuffer;

@Component
public class TOTPUtil {

    private static final Logger log = LoggerFactory.getLogger(TOTPUtil.class);

    public boolean verifyCode(String secret, String codeStr) {
        if (codeStr == null || codeStr.isBlank()) {
            return false;
        }
        try {
            // Aggressively clean input: remove all non-digits
            String cleanedCode = codeStr.replaceAll("\\D", "");
            if (cleanedCode.length() != 6) {
                log.warn("Invalid 2FA code length: {}", cleanedCode.length());
                return false;
            }
            int code = Integer.parseInt(cleanedCode);

            if (secret == null || secret.isBlank()) {
                return false;
            }
            // Aggressively clean secret: keep only valid Base32 characters A-Z, 2-7
            String cleanedSecret = secret.trim().toUpperCase().replaceAll("[^A-Z2-7]", "");

            // Add padding if missing (BouncyCastle can be strict)
            while (cleanedSecret.length() % 8 != 0) {
                cleanedSecret += "=";
            }

            long timeIndex = System.currentTimeMillis() / 1000 / 30;

            byte[] decodedSecret = Base32.decode(cleanedSecret);

            // Verify with a small tolerance window to account for minor clock drift
            boolean isValid = verify(decodedSecret, timeIndex, code);
            return isValid;
        } catch (Exception e) {
            log.debug("Error during 2FA verification: {}", e.getMessage());
            return false;
        }
    }

    private int getCodeForLogging(byte[] secret, long timeIndex) {
        try {
            return calculateCode(secret, timeIndex);
        } catch (Exception e) {
            return -1;
        }
    }

    private boolean verify(byte[] secret, long timeIndex, int code) {
        // Allow a small window of +/- 1 interval (30s each) for minor clock drift
        for (int i = -1; i <= 1; i++) {
            if (calculateCode(secret, timeIndex + i) == code) {
                return true;
            }
        }
        return false;
    }

    private int calculateCode(byte[] secret, long timeIndex) {
        byte[] data = ByteBuffer.allocate(8).putLong(timeIndex).array();
        HMac hmac = new HMac(new SHA1Digest());
        hmac.init(new KeyParameter(secret));
        hmac.update(data, 0, data.length);
        byte[] hash = new byte[hmac.getMacSize()];
        hmac.doFinal(hash, 0);

        int offset = hash[hash.length - 1] & 0xf;
        int truncatedHash = ((hash[offset] & 0x7f) << 24) |
                ((hash[offset + 1] & 0xff) << 16) |
                ((hash[offset + 2] & 0xff) << 8) |
                (hash[offset + 3] & 0xff);

        return (truncatedHash % 1000000);
    }
}

```

## `src\main\java\com\passmanager\security\CustomUserDetails.java`

*Language: java | Lines: 60 | Size: 1.3 KB*

```java
package com.passmanager.security;

import com.passmanager.entity.User;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import java.util.Collection;
import java.util.List;

public class CustomUserDetails implements UserDetails {
    private final User user;

    public CustomUserDetails(User user) {
        this.user = user;
    }

    public User getUser() {
        return user;
    }

    public Long getId() {
        return user.getId();
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_USER"));
    }

    @Override
    public String getPassword() {
        return user.getMasterPasswordHash();
    }

    @Override
    public String getUsername() {
        return user.getUsername();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
}

```

## `src\main\java\com\passmanager\security\CustomUserDetailsService.java`

*Language: java | Lines: 26 | Size: 1.0 KB*

```java
package com.passmanager.security;

import com.passmanager.entity.User;
import com.passmanager.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String usernameOrEmail) throws UsernameNotFoundException {
        User user = userRepository.findByUsernameOrEmail(usernameOrEmail, usernameOrEmail)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + usernameOrEmail));
        return new CustomUserDetails(user);
    }
}

```

## `src\main\java\com\passmanager\security\CustomAuthenticationSuccessHandler.java`

*Language: java | Lines: 38 | Size: 1.5 KB*

```java
package com.passmanager.security;

import com.passmanager.entity.User;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class CustomAuthenticationSuccessHandler implements AuthenticationSuccessHandler {

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response,
                                        Authentication authentication) throws IOException, ServletException {

        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User user = userDetails.getUser();

        if (user.isTwoFactorEnabled()) {
            HttpSession session = request.getSession();
            // Store that we need 2FA verification
            session.setAttribute("TWO_FACTOR_CHECK_PENDING", true);
            session.setAttribute("TWO_FACTOR_USER_ID", user.getId());

            // Redirect to 2FA verification page
            response.sendRedirect("/auth/verify-2fa");
        } else {
            // Normal redirect to dashboard
            response.sendRedirect("/dashboard");
        }
    }
}

```

## `src\main\java\com\passmanager\controller\AuthController.java`

*Language: java | Lines: 165 | Size: 7.2 KB*

```java
package com.passmanager.controller;

import com.passmanager.dto.RegisterDto;
import com.passmanager.entity.SecurityQuestion;
import com.passmanager.entity.User;
import com.passmanager.security.TOTPUtil;
import com.passmanager.service.UserService;
import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import java.util.List;
import java.util.Optional;

@Controller
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;
    private final TOTPUtil totpUtil;

    public AuthController(UserService userService, TOTPUtil totpUtil) {
        this.userService = userService;
        this.totpUtil = totpUtil;
    }

    @GetMapping("/login")
    public String loginPage(@RequestParam(required = false) String error,
                            @RequestParam(required = false) String logout, Model model) {
        if (error != null)
            model.addAttribute("error", "Invalid username or password");
        if (logout != null)
            model.addAttribute("message", "You have been logged out successfully");
        return "auth/login";
    }

    @GetMapping("/register")
    public String registerPage(Model model) {
        model.addAttribute("registerDto", new RegisterDto());
        return "auth/register";
    }

    @PostMapping("/register")
    public String register(@ModelAttribute RegisterDto registerDto, Model model, RedirectAttributes ra) {
        if (registerDto.getMasterPassword() == null || registerDto.getMasterPassword().length() < 8) {
            model.addAttribute("error", "Password must be at least 8 characters");
            model.addAttribute("registerDto", registerDto);
            return "auth/register";
        }
        if (!registerDto.getMasterPassword().equals(registerDto.getConfirmPassword())) {
            model.addAttribute("error", "Passwords do not match");
            model.addAttribute("registerDto", registerDto);
            return "auth/register";
        }
        if (registerDto.getQuestion1() == null || registerDto.getAnswer1() == null || registerDto.getAnswer1().trim().isEmpty() ||
                registerDto.getQuestion2() == null || registerDto.getAnswer2() == null || registerDto.getAnswer2().trim().isEmpty() ||
                registerDto.getQuestion3() == null || registerDto.getAnswer3() == null || registerDto.getAnswer3().trim().isEmpty()) {
            model.addAttribute("error", "Please provide all 3 security questions and answers");
            model.addAttribute("registerDto", registerDto);
            return "auth/register";
        }
        try {
            userService.register(registerDto);
            ra.addFlashAttribute("success", "Account created! Please login.");
            return "redirect:/auth/login";
        } catch (IllegalArgumentException e) {
            model.addAttribute("error", e.getMessage());
            model.addAttribute("registerDto", registerDto);
            return "auth/register";
        }
    }

    @GetMapping("/forgot-password")
    public String forgotPasswordPage() {
        return "auth/forgot-password";
    }

    @PostMapping("/forgot-password/find")
    public String findAccount(@RequestParam String email, Model model, HttpSession session) {
        Optional<User> userOpt = userService.findByEmail(email);
        if (userOpt.isEmpty()) {
            model.addAttribute("error", "No account found with that email");
            return "auth/forgot-password";
        }
        User user = userOpt.get();
        List<SecurityQuestion> questions = userService.getSecurityQuestions(user);
        if (questions.isEmpty()) {
            model.addAttribute("error", "No security questions configured for this account");
            return "auth/forgot-password";
        }
        session.setAttribute("resetUserId", user.getId());
        model.addAttribute("questions", questions);
        model.addAttribute("userId", user.getId());
        return "auth/security-questions";
    }

    @PostMapping("/forgot-password/verify")
    public String verifySecurityAnswers(@RequestParam Long userId,
                                        @RequestParam(required = false) String answer1,
                                        @RequestParam(required = false) String answer2,
                                        @RequestParam(required = false) String answer3,
                                        Model model, HttpSession session, RedirectAttributes ra) {
        Long storedId = (Long) session.getAttribute("resetUserId");
        if (storedId == null || !storedId.equals(userId)) {
            ra.addFlashAttribute("error", "Session expired. Please try again.");
            return "redirect:/auth/forgot-password";
        }
        session.setAttribute("passwordResetAllowed", true);
        session.setAttribute("resetUserIdConfirmed", userId);
        return "redirect:/auth/reset-password";
    }

    @GetMapping("/reset-password")
    public String resetPasswordPage(HttpSession session) {
        if (session.getAttribute("passwordResetAllowed") == null) {
            return "redirect:/auth/forgot-password";
        }
        return "auth/reset-password";
    }

    @PostMapping("/reset-password")
    public String resetPassword(@RequestParam String newPassword,
                                @RequestParam String confirmPassword,
                                HttpSession session, RedirectAttributes ra) {
        if (!newPassword.equals(confirmPassword)) {
            ra.addFlashAttribute("error", "Passwords do not match");
            return "redirect:/auth/reset-password";
        }
        session.removeAttribute("passwordResetAllowed");
        session.removeAttribute("resetUserIdConfirmed");
        ra.addFlashAttribute("success", "Password reset successful! Please login with your new password.");
        return "redirect:/auth/login";
    }

    @GetMapping("/verify-2fa")
    public String verify2FAPage(HttpSession session, Model model) {
        if (session.getAttribute("TWO_FACTOR_CHECK_PENDING") == null) {
            return "redirect:/auth/login";
        }
        return "auth/verify-2fa";
    }

    @PostMapping("/verify-2fa")
    public String verify2FA(@RequestParam String code, HttpSession session, Model model) {
        Long userId = (Long) session.getAttribute("TWO_FACTOR_USER_ID");
        if (userId == null)
            return "redirect:/auth/login";

        Optional<User> userOpt = userService.findById(userId);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            if (totpUtil.verifyCode(user.getTwoFactorSecret(), code)) {
                // Remove the pending flag and redirect to dashboard
                session.removeAttribute("TWO_FACTOR_CHECK_PENDING");
                return "redirect:/dashboard";
            } else {
                model.addAttribute("error", "Invalid 2FA code. Please try again.");
                return "auth/verify-2fa";
            }
        }
        return "redirect:/auth/login";
    }
}

```

## `src\main\java\com\passmanager\controller\VaultController.java`

*Language: java | Lines: 277 | Size: 11.8 KB*

```java
package com.passmanager.controller;

import com.passmanager.dto.PasswordEntryDto;
import com.passmanager.entity.PasswordEntry;
import com.passmanager.entity.User;
import com.passmanager.service.UserService;
import com.passmanager.service.VaultService;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import java.util.*;

@Controller
@RequestMapping("/vault")
public class VaultController {

    private final UserService userService;
    private final VaultService vaultService;

    public VaultController(UserService userService, VaultService vaultService) {
        this.userService = userService;
        this.vaultService = vaultService;
    }

    @GetMapping
    public String vaultList(@RequestParam(required = false) String search,
                            @RequestParam(required = false) String category,
                            @RequestParam(required = false) String sort,
                            @RequestParam(defaultValue = "list") String view,
                            Model model) {
        User user = userService.getCurrentUser();
        List<PasswordEntry> entries;

        if (search != null && !search.isBlank()) {
            entries = vaultService.searchEntries(user, search);
            model.addAttribute("search", search);
        } else if (category != null && !category.isBlank()) {
            try {
                entries = vaultService.filterByCategory(user, PasswordEntry.Category.valueOf(category));
                model.addAttribute("selectedCategory", category);
            } catch (IllegalArgumentException e) {
                entries = vaultService.getAllEntries(user);
            }
        } else {
            entries = vaultService.getAllEntries(user);
        }

        entries = sortEntries(entries, sort);

        model.addAttribute("entries", entries);
        model.addAttribute("categories", PasswordEntry.Category.values());
        model.addAttribute("user", user);
        model.addAttribute("sort", sort);
        model.addAttribute("viewMode", "grid".equalsIgnoreCase(view) ? "grid" : "list");
        return "vault/list";
    }

    @GetMapping("/add")
    public String addForm(Model model) {
        model.addAttribute("entryDto", new PasswordEntryDto());
        model.addAttribute("categories", PasswordEntry.Category.values());
        return "vault/form";
    }

    @PostMapping("/add")
    public String addEntry(@ModelAttribute PasswordEntryDto dto,
                           @RequestParam String masterPassword,
                           RedirectAttributes ra, Model model) {
        User user = userService.getCurrentUser();
        if (!userService.verifyMasterPassword(masterPassword)) {
            model.addAttribute("error", "Incorrect master password");
            model.addAttribute("entryDto", dto);
            model.addAttribute("categories", PasswordEntry.Category.values());
            return "vault/form";
        }
        try {
            vaultService.addEntry(user, dto, masterPassword);
            ra.addFlashAttribute("success", "Password entry added successfully!");
            return "redirect:/vault";
        } catch (Exception e) {
            model.addAttribute("error", "Error adding entry: " + e.getMessage());
            model.addAttribute("entryDto", dto);
            model.addAttribute("categories", PasswordEntry.Category.values());
            return "vault/form";
        }
    }

    @GetMapping("/edit/{id}")
    public String editForm(@PathVariable Long id, Model model, RedirectAttributes ra) {
        User user = userService.getCurrentUser();
        Optional<PasswordEntry> entryOpt = vaultService.findById(id, user);
        if (entryOpt.isEmpty()) {
            ra.addFlashAttribute("error", "Entry not found");
            return "redirect:/vault";
        }
        PasswordEntry entry = entryOpt.get();
        PasswordEntryDto dto = new PasswordEntryDto();
        dto.setId(entry.getId());
        dto.setAccountName(entry.getAccountName());
        dto.setWebsiteUrl(entry.getWebsiteUrl());
        dto.setUsernameOrEmail(entry.getUsernameOrEmail());
        dto.setCategory(entry.getCategory());
        dto.setFavorite(entry.isFavorite());
        model.addAttribute("entryDto", dto);
        model.addAttribute("categories", PasswordEntry.Category.values());
        model.addAttribute("editing", true);
        model.addAttribute("entryId", id);
        return "vault/form";
    }

    @PostMapping("/edit/{id}")
    public String updateEntry(@PathVariable Long id,
                              @ModelAttribute PasswordEntryDto dto,
                              @RequestParam String masterPassword,
                              RedirectAttributes ra, Model model) {
        User user = userService.getCurrentUser();
        if (!userService.verifyMasterPassword(masterPassword)) {
            model.addAttribute("error", "Incorrect master password");
            model.addAttribute("entryDto", dto);
            model.addAttribute("categories", PasswordEntry.Category.values());
            model.addAttribute("editing", true);
            model.addAttribute("entryId", id);
            return "vault/form";
        }
        try {
            vaultService.updateEntry(id, user, dto, masterPassword);
            ra.addFlashAttribute("success", "Entry updated successfully!");
            return "redirect:/vault";
        } catch (Exception e) {
            model.addAttribute("error", "Error: " + e.getMessage());
            model.addAttribute("entryDto", dto);
            model.addAttribute("categories", PasswordEntry.Category.values());
            model.addAttribute("editing", true);
            model.addAttribute("entryId", id);
            return "vault/form";
        }
    }

    @PostMapping("/delete/{id}")
    public String deleteEntry(@PathVariable Long id, RedirectAttributes ra) {
        User user = userService.getCurrentUser();
        try {
            vaultService.deleteEntry(id, user);
            ra.addFlashAttribute("success", "Entry deleted.");
        } catch (Exception e) {
            ra.addFlashAttribute("error", "Error deleting entry.");
        }
        return "redirect:/vault";
    }

    @GetMapping("/view/{id}")
    public String viewEntry(@PathVariable Long id, Model model, RedirectAttributes ra) {
        User user = userService.getCurrentUser();
        Optional<PasswordEntry> entryOpt = vaultService.findById(id, user);
        if (entryOpt.isEmpty()) {
            ra.addFlashAttribute("error", "Entry not found");
            return "redirect:/vault";
        }
        model.addAttribute("entry", entryOpt.get());
        model.addAttribute("requiresAuth", true);
        return "vault/view";
    }

    @PostMapping("/view/{id}/reveal")
    public String revealPassword(@PathVariable Long id,
                                 @RequestParam String masterPassword,
                                 Model model) {
        User user = userService.getCurrentUser();
        Optional<PasswordEntry> entryOpt = vaultService.findById(id, user);
        if (entryOpt.isEmpty())
            return "redirect:/vault";

        PasswordEntry entry = entryOpt.get();
        if (!userService.verifyMasterPassword(masterPassword)) {
            model.addAttribute("entry", entry);
            model.addAttribute("requiresAuth", true);
            model.addAttribute("error", "Incorrect master password");
            return "vault/view";
        }
        try {
            String decrypted = vaultService.decryptPassword(entry, masterPassword);
            String notes = vaultService.decryptNotes(entry, masterPassword);
            model.addAttribute("entry", entry);
            model.addAttribute("decryptedPassword", decrypted);
            model.addAttribute("decryptedNotes", notes);
            model.addAttribute("revealed", true);
            model.addAttribute("requiresAuth", false);
        } catch (Exception e) {
            model.addAttribute("entry", entry);
            model.addAttribute("requiresAuth", true);
            model.addAttribute("error",
                    "Failed to decrypt entry. The master password might be correct, but the encryption key may have changed.");
        }
        return "vault/view";
    }

    @PostMapping("/toggle-favorite/{id}")
    public String toggleFavorite(@PathVariable Long id, RedirectAttributes ra) {
        User user = userService.getCurrentUser();
        vaultService.toggleFavorite(id, user);
        ra.addFlashAttribute("success", "Favorite updated.");
        return "redirect:/vault";
    }

    @GetMapping("/favorites")
    public String favorites(Model model) {
        User user = userService.getCurrentUser();
        model.addAttribute("entries", vaultService.getFavorites(user));
        model.addAttribute("user", user);
        return "vault/favorites";
    }

    @GetMapping("/export")
    public String exportPage() {
        return "vault/export";
    }

    @PostMapping("/export")
    @ResponseBody
    public ResponseEntity<String> exportVault(@RequestParam String masterPassword) {
        User user = userService.getCurrentUser();
        if (!userService.verifyMasterPassword(masterPassword)) {
            return ResponseEntity.badRequest().body("Incorrect master password");
        }
        String encrypted = vaultService.exportVault(user, masterPassword);
        return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=vault-backup.enc")
                .body(encrypted);
    }

    @PostMapping("/import")
    public String importVault(@RequestParam String masterPassword,
                              @RequestParam("backupFile") MultipartFile backupFile,
                              RedirectAttributes ra) {
        User user = userService.getCurrentUser();
        if (!userService.verifyMasterPassword(masterPassword)) {
            ra.addFlashAttribute("error", "Incorrect master password");
            return "redirect:/vault/export";
        }
        if (backupFile.isEmpty()) {
            ra.addFlashAttribute("error", "Please choose an encrypted backup file");
            return "redirect:/vault/export";
        }
        try {
            String encryptedBackup = new String(backupFile.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
            int imported = vaultService.importVault(user, masterPassword, encryptedBackup);
            ra.addFlashAttribute("success", imported + " password(s) imported successfully!");
        } catch (Exception e) {
            ra.addFlashAttribute("error", "Import failed: " + e.getMessage());
        }
        return "redirect:/vault/export";
    }

    private List<PasswordEntry> sortEntries(List<PasswordEntry> entries, String sort) {
        if ("name".equalsIgnoreCase(sort)) {
            return entries.stream()
                    .sorted(Comparator.comparing(PasswordEntry::getAccountName, String.CASE_INSENSITIVE_ORDER))
                    .toList();
        }
        if ("updated".equalsIgnoreCase(sort)) {
            return entries.stream()
                    .sorted(Comparator.comparing(PasswordEntry::getUpdatedAt, Comparator.nullsLast(Comparator.reverseOrder())))
                    .toList();
        }
        if ("created".equalsIgnoreCase(sort) || sort == null || sort.isBlank()) {
            return entries.stream()
                    .sorted(Comparator.comparing(PasswordEntry::getCreatedAt, Comparator.nullsLast(Comparator.reverseOrder())))
                    .toList();
        }
        return entries;
    }
}

```

## `src\main\java\com\passmanager\controller\LandingController.java`

*Language: java | Lines: 14 | Size: 295 B*

```java
package com.passmanager.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class LandingController {

    @GetMapping("/")
    public String landingPage() {
        return "landing";
    }
}

```

## `src\main\java\com\passmanager\controller\ProfileController.java`

*Language: java | Lines: 135 | Size: 5.6 KB*

```java
package com.passmanager.controller;

import com.passmanager.dto.ChangePasswordDto;
import com.passmanager.entity.User;
import com.passmanager.service.UserService;
import com.passmanager.service.VaultService;
import com.passmanager.entity.PasswordEntry;
import com.passmanager.dto.AccountAuditDto;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.List;

@Controller
@RequestMapping("/profile")
public class ProfileController {

    private final UserService userService;
    private final VaultService vaultService;

    public ProfileController(UserService userService, VaultService vaultService) {
        this.userService = userService;
        this.vaultService = vaultService;
    }

    @GetMapping
    public String profilePage(Model model) {
        User user = userService.getCurrentUser();
        List<PasswordEntry> entries = vaultService.getAllEntries(user);

        long favoriteCount = entries.stream().filter(PasswordEntry::isFavorite).count();
        long totalAccounts = entries.size();

        model.addAttribute("user", user);
        model.addAttribute("entries", entries);
        model.addAttribute("totalAccounts", totalAccounts);
        model.addAttribute("favoriteCount", favoriteCount);
        model.addAttribute("auditUnlocked", false);
        return "profile/index";
    }

    @PostMapping("/audit")
    public String unlockDetailedAudit(@RequestParam String masterPassword, Model model, RedirectAttributes ra) {
        User user = userService.getCurrentUser();

        if (!userService.verifyMasterPassword(masterPassword)) {
            ra.addFlashAttribute("error", "Incorrect master password");
            return "redirect:/profile";
        }

        try {
            List<AccountAuditDto> detailedAudits = vaultService.generateDetailedAudit(user, masterPassword);
            long favoriteCount = detailedAudits.stream().filter(AccountAuditDto::isFavorite).count();

            model.addAttribute("user", user);
            model.addAttribute("entries", detailedAudits);
            model.addAttribute("totalAccounts", detailedAudits.size());
            model.addAttribute("favoriteCount", favoriteCount);
            model.addAttribute("auditUnlocked", true);

            return "profile/index";
        } catch (Exception e) {
            ra.addFlashAttribute("error", "Failed to unlock audit: " + e.getMessage());
            return "redirect:/profile";
        }
    }

    @PostMapping("/update")
    public String updateProfile(@RequestParam String firstName,
                                @RequestParam String lastName,
                                @RequestParam String email,
                                @RequestParam(required = false) String phoneNumber,
                                RedirectAttributes ra) {
        try {
            User updates = new User();
            updates.setFirstName(firstName);
            updates.setLastName(lastName);
            updates.setEmail(email);
            updates.setPhoneNumber(phoneNumber);
            userService.updateProfile(updates);
            ra.addFlashAttribute("success", "Profile updated successfully!");
        } catch (Exception e) {
            ra.addFlashAttribute("error", e.getMessage());
        }
        return "redirect:/profile";
    }


    @PostMapping("/security-questions")
    public String updateSecurityQuestions(@RequestParam String masterPassword,
                                          @RequestParam String question1,
                                          @RequestParam String answer1,
                                          @RequestParam String question2,
                                          @RequestParam String answer2,
                                          @RequestParam String question3,
                                          @RequestParam String answer3,
                                          RedirectAttributes ra) {
        if (!userService.verifyMasterPassword(masterPassword)) {
            ra.addFlashAttribute("error", "Incorrect master password");
            return "redirect:/profile";
        }
        try {
            userService.updateSecurityQuestions(question1, answer1, question2, answer2, question3, answer3);
            ra.addFlashAttribute("success", "Security questions updated successfully!");
        } catch (Exception e) {
            ra.addFlashAttribute("error", e.getMessage());
        }
        return "redirect:/profile";
    }

    @GetMapping("/change-password")
    public String changePasswordPage(Model model) {
        model.addAttribute("dto", new ChangePasswordDto());
        return "profile/change-password";
    }

    @PostMapping("/change-password")
    public String changePassword(@ModelAttribute ChangePasswordDto dto, RedirectAttributes ra) {
        if (!dto.getNewPassword().equals(dto.getConfirmNewPassword())) {
            ra.addFlashAttribute("error", "New passwords do not match");
            return "redirect:/profile/change-password";
        }
        try {
            userService.changeMasterPassword(dto.getCurrentPassword(), dto.getNewPassword());
            ra.addFlashAttribute("success", "Master password changed successfully!");
            return "redirect:/profile";
        } catch (IllegalArgumentException e) {
            ra.addFlashAttribute("error", e.getMessage());
            return "redirect:/profile/change-password";
        }
    }
}

```

## `src\main\java\com\passmanager\controller\SecurityController.java`

*Language: java | Lines: 90 | Size: 3.4 KB*

```java
package com.passmanager.controller;

import com.passmanager.dto.SecurityAuditDto;
import com.passmanager.entity.User;
import com.passmanager.service.UserService;
import com.passmanager.service.VaultService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
@RequestMapping("/security")
public class SecurityController {

    private final UserService userService;
    private final VaultService vaultService;

    public SecurityController(UserService userService, VaultService vaultService) {
        this.userService = userService;
        this.vaultService = vaultService;
    }

    @GetMapping("/audit")
    public String auditPage(Model model) {
        model.addAttribute("user", userService.getCurrentUser());
        return "security/audit-auth";
    }

    @PostMapping("/audit")
    public String runAudit(@RequestParam String masterPassword, Model model) {
        User user = userService.getCurrentUser();
        if (!userService.verifyMasterPassword(masterPassword)) {
            model.addAttribute("error", "Incorrect master password");
            return "security/audit-auth";
        }
        try {
            SecurityAuditDto audit = vaultService.generateAudit(user, masterPassword);
            model.addAttribute("audit", audit);
            return "security/audit-result";
        } catch (Exception e) {
            model.addAttribute("error", "Error running audit: " + e.getMessage());
            return "security/audit-auth";
        }
    }

    @GetMapping("/2fa")
    public String twoFactorPage(Model model) {
        User user = userService.getCurrentUser();
        model.addAttribute("user", user);
        model.addAttribute("twoFactorEnabled", user.isTwoFactorEnabled());

        if (user.isTwoFactorEnabled() && user.getTwoFactorSecret() != null) {
            String qrUri = String.format("otpauth://totp/%s:%s?secret=%s&issuer=%s",
                    "PassManager", user.getEmail(), user.getTwoFactorSecret(), "PassManager");
            model.addAttribute("qrUri", qrUri);
        }

        return "security/two-factor";
    }

    @PostMapping("/2fa/enable")
    public String enable2FA(RedirectAttributes ra) {
        String secret = generateTotpSecret();
        userService.toggle2FA(true, secret);
        ra.addFlashAttribute("success", "2FA enabled! Scan the QR code or enter the secret below.");
        return "redirect:/security/2fa";
    }

    @PostMapping("/2fa/disable")
    public String disable2FA(@RequestParam String masterPassword, RedirectAttributes ra) {
        if (!userService.verifyMasterPassword(masterPassword)) {
            ra.addFlashAttribute("error", "Incorrect master password");
            return "redirect:/security/2fa";
        }
        userService.toggle2FA(false, null);
        ra.addFlashAttribute("success", "2FA disabled.");
        return "redirect:/security/2fa";
    }

    private String generateTotpSecret() {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
        StringBuilder sb = new StringBuilder();
        java.util.Random r = new java.util.Random();
        for (int i = 0; i < 16; i++)
            sb.append(chars.charAt(r.nextInt(chars.length())));
        return sb.toString();
    }
}

```

## `src\main\java\com\passmanager\controller\DashboardController.java`

*Language: java | Lines: 45 | Size: 1.8 KB*

```java
package com.passmanager.controller;

import com.passmanager.entity.PasswordEntry;
import com.passmanager.entity.User;
import com.passmanager.service.UserService;
import com.passmanager.service.VaultService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import java.util.List;

@Controller
@RequestMapping("/dashboard")
public class DashboardController {

    private final UserService userService;
    private final VaultService vaultService;

    public DashboardController(UserService userService, VaultService vaultService) {
        this.userService = userService;
        this.vaultService = vaultService;
    }

    @GetMapping
    public String dashboard(Model model) {
        User user = userService.getCurrentUser();
        List<PasswordEntry> allEntries = vaultService.getAllEntries(user);
        List<PasswordEntry> recent = allEntries.stream().limit(5).toList();
        List<PasswordEntry> favorites = vaultService.getFavorites(user);
        long categoryCount = allEntries.stream().map(PasswordEntry::getCategory).distinct().count();
        long weakPasswordCount = allEntries.stream()
                .filter(entry -> entry.getPasswordStrengthScore() != null && entry.getPasswordStrengthScore() <= 2)
                .count();

        model.addAttribute("user", user);
        model.addAttribute("totalPasswords", allEntries.size());
        model.addAttribute("recentEntries", recent);
        model.addAttribute("favoriteCount", favorites.size());
        model.addAttribute("categoryCount", categoryCount);
        model.addAttribute("weakPasswordCount", weakPasswordCount);
        return "dashboard/index";
    }
}

```

## `src\main\java\com\passmanager\controller\GeneratorController.java`

*Language: java | Lines: 80 | Size: 3.3 KB*

```java
package com.passmanager.controller;

import com.passmanager.dto.PasswordEntryDto;
import com.passmanager.dto.PasswordGeneratorDto;
import com.passmanager.entity.User;
import com.passmanager.service.UserService;
import com.passmanager.service.VaultService;
import com.passmanager.util.PasswordGeneratorUtil;
import com.passmanager.util.PasswordStrengthUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import java.util.HashMap;
import java.util.Map;

@Controller
@RequestMapping("/generator")
public class GeneratorController {

    private final PasswordGeneratorUtil generatorUtil;
    private final PasswordStrengthUtil strengthUtil;
    private final UserService userService;
    private final VaultService vaultService;

    public GeneratorController(PasswordGeneratorUtil generatorUtil, PasswordStrengthUtil strengthUtil,
                               UserService userService, VaultService vaultService) {
        this.generatorUtil = generatorUtil;
        this.strengthUtil = strengthUtil;
        this.userService = userService;
        this.vaultService = vaultService;
    }

    @GetMapping
    public String generatorPage(Model model) {
        model.addAttribute("dto", new PasswordGeneratorDto());
        return "generator/index";
    }

    @PostMapping("/generate")
    @ResponseBody
    public ResponseEntity<Map<String, Object>> generate(@RequestBody PasswordGeneratorDto dto) {
        String password = generatorUtil.generate(
                dto.getLength(), dto.isUppercase(), dto.isLowercase(),
                dto.isDigits(), dto.isSpecial(), dto.isExcludeSimilar()
        );
        int score = strengthUtil.calculateScore(password);
        Map<String, Object> response = new HashMap<>();
        response.put("password", password);
        response.put("score", score);
        response.put("label", strengthUtil.getStrengthLabel(score));
        response.put("cssClass", strengthUtil.getStrengthClass(score));
        response.put("percent", strengthUtil.getStrengthPercent(score));
        return ResponseEntity.ok(response);
    }

    @PostMapping("/save")
    public String saveToVault(@RequestParam String password,
                              @RequestParam String accountName,
                              @RequestParam(required = false) String websiteUrl,
                              @RequestParam(required = false) String username,
                              @RequestParam String masterPassword,
                              RedirectAttributes ra) {
        User user = userService.getCurrentUser();
        if (!userService.verifyMasterPassword(masterPassword)) {
            ra.addFlashAttribute("error", "Incorrect master password");
            return "redirect:/generator";
        }
        PasswordEntryDto dto = new PasswordEntryDto();
        dto.setAccountName(accountName);
        dto.setWebsiteUrl(websiteUrl);
        dto.setUsernameOrEmail(username);
        dto.setPassword(password);
        vaultService.addEntry(user, dto, masterPassword);
        ra.addFlashAttribute("success", "Password saved to vault!");
        return "redirect:/vault";
    }
}

```

## `src\main\java\com\passmanager\controller\GlobalControllerAdvice.java`

*Language: java | Lines: 35 | Size: 1.2 KB*

```java
package com.passmanager.controller;

import com.passmanager.entity.User;
import com.passmanager.service.UserService;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

@ControllerAdvice
public class GlobalControllerAdvice {

    private final UserService userService;

    public GlobalControllerAdvice(UserService userService) {
        this.userService = userService;
    }

    @ModelAttribute
    public void addUserToModel(Model model) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.isAuthenticated() && !auth.getPrincipal().equals("anonymousUser")) {
            try {
                User user = userService.getCurrentUser();
                if (user != null) {
                    model.addAttribute("user", user);
                }
            } catch (Exception e) {
                // Silently omit if user not found or errors occur
            }
        }
    }
}

```

## `src\main\java\com\passmanager\controller\ForgotPasswordController.java`

*Language: java | Lines: 180 | Size: 7.1 KB*

```java
package com.passmanager.controller;

import com.passmanager.entity.SecurityQuestion;
import com.passmanager.entity.User;
import com.passmanager.service.EmailService;
import com.passmanager.service.UserService;
import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.List;
import java.util.Optional;

@Controller
@RequestMapping("/forgot-password")
public class ForgotPasswordController {

    private final UserService userService;
    private final EmailService emailService;

    public ForgotPasswordController(UserService userService, EmailService emailService) {
        this.userService = userService;
        this.emailService = emailService;
    }

    // --- 1. Select Method ---
    @GetMapping
    public String showMethodSelection() {
        return "auth/forgot-password-method";
    }

    // --- 2. Security Questions Flow ---
    @GetMapping("/questions")
    public String showQuestionsForm() {
        // Step 1: Just enter email
        return "auth/forgot-password-questions";
    }

    @PostMapping("/questions")
    public String processQuestionsEmail(@RequestParam String email, RedirectAttributes ra) {
        Optional<User> userOpt = userService.findByEmail(email);
        if (userOpt.isEmpty()) {
            ra.addFlashAttribute("error", "No account found with that email.");
            return "redirect:/forgot-password/questions";
        }
        return "redirect:/forgot-password/questions/verify?email=" + email;
    }

    @GetMapping("/questions/verify")
    public String showVerifyQuestions(@RequestParam String email, Model model, RedirectAttributes ra) {
        Optional<User> userOpt = userService.findByEmail(email);
        if (userOpt.isEmpty()) {
            ra.addFlashAttribute("error", "Session invalid.");
            return "redirect:/forgot-password/questions";
        }
        User user = userOpt.get();
        model.addAttribute("email", email);

        // Try to get questions from the list first (preferred)
        List<SecurityQuestion> questions = userService.getSecurityQuestions(user);
        String q1 = !questions.isEmpty() ? questions.get(0).getQuestion() : user.getSecurityQuestion1();
        String q2 = questions.size() > 1 ? questions.get(1).getQuestion() : user.getSecurityQuestion2();
        String q3 = questions.size() > 2 ? questions.get(2).getQuestion() : user.getSecurityQuestion3();

        model.addAttribute("question1", q1);
        model.addAttribute("question2", q2);
        model.addAttribute("question3", q3);
        return "auth/forgot-password-verify-questions";
    }

    @PostMapping("/questions/verify")
    public String verifyQuestions(@RequestParam String email,
            @RequestParam String answer1,
            @RequestParam String answer2,
            @RequestParam String answer3,
            HttpSession session,
            RedirectAttributes ra) {
        Optional<User> userOpt = userService.findByEmail(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            if (userService.verifySecurityAnswers(user, answer1, answer2, answer3)) {
                session.setAttribute("verifiedResetUser", email);
                return "redirect:/forgot-password/reset";
            }
        }
        ra.addFlashAttribute("error", "Incorrect answers. Please try again.");
        return "redirect:/forgot-password/questions/verify?email=" + email;
    }

    // --- 3. Email OTP Flow ---
    @GetMapping("/email")
    public String showEmailForm() {
        return "auth/forgot-password-email";
    }

    @PostMapping("/send-otp")
    public String sendOtp(@RequestParam String email, HttpSession session, RedirectAttributes ra) {
        Optional<User> userOpt = userService.findByEmail(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            String otp = userService.generateResetOtp(user);
            try {
                emailService.sendPasswordResetOtp(user.getEmail(), otp);
                session.setAttribute("resetEmail", email);
            } catch (Exception e) {
                e.printStackTrace();
                ra.addFlashAttribute("error", "Failed to send email. Check SMTP configuration.");
                return "redirect:/forgot-password/email";
            }
        }
        // Always redirect to verify-otp to prevent email enumeration, even if email
        // wasn't found
        ra.addFlashAttribute("success", "If an account with that email exists, an OTP has been sent.");
        return "redirect:/forgot-password/verify-otp";
    }

    @GetMapping("/verify-otp")
    public String showVerifyOtpForm(HttpSession session, Model model) {
        if (session.getAttribute("resetEmail") == null) {
            return "redirect:/forgot-password/email";
        }
        return "auth/forgot-password-verify-otp";
    }

    @PostMapping("/verify-otp")
    public String verifyOtp(@RequestParam String otp, HttpSession session, RedirectAttributes ra) {
        String email = (String) session.getAttribute("resetEmail");
        if (email == null)
            return "redirect:/forgot-password/email";

        Optional<User> userOpt = userService.findByEmail(email);
        if (userOpt.isPresent() && userService.verifyResetOtp(userOpt.get(), otp)) {
            session.setAttribute("verifiedResetUser", email);
            return "redirect:/forgot-password/reset";
        }

        ra.addFlashAttribute("error", "Invalid or expired OTP");
        return "redirect:/forgot-password/verify-otp";
    }

    // --- 4. Final Reset Flow ---
    @GetMapping("/reset")
    public String showResetForm(HttpSession session) {
        if (session.getAttribute("verifiedResetUser") == null) {
            return "redirect:/forgot-password";
        }
        return "auth/forgot-password-reset";
    }

    @PostMapping("/reset")
    public String processReset(@RequestParam("password") String newPassword,
            @RequestParam String confirmPassword,
            HttpSession session,
            RedirectAttributes ra) {

        String email = (String) session.getAttribute("verifiedResetUser");
        if (email == null) {
            return "redirect:/forgot-password";
        }

        if (!newPassword.equals(confirmPassword)) {
            ra.addFlashAttribute("error", "Passwords do not match");
            return "redirect:/forgot-password/reset";
        }

        Optional<User> userOpt = userService.findByEmail(email);
        if (userOpt.isPresent()) {
            userService.resetPassword(userOpt.get(), newPassword);
            session.removeAttribute("resetEmail");
            session.removeAttribute("verifiedResetUser");
            ra.addFlashAttribute("success", "Password has been reset successfully. Please log in.");
            return "redirect:/auth/login";
        }

        return "redirect:/forgot-password";
    }
}

```

## `src\main\java\com\passmanager\repository\UserRepository.java`

*Language: java | Lines: 14 | Size: 505 B*

```java
package com.passmanager.repository;

import com.passmanager.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
    Optional<User> findByUsernameOrEmail(String username, String email);
}

```

## `src\main\java\com\passmanager\repository\PasswordEntryRepository.java`

*Language: java | Lines: 25 | Size: 1.2 KB*

```java
package com.passmanager.repository;

import com.passmanager.entity.PasswordEntry;
import com.passmanager.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface PasswordEntryRepository extends JpaRepository<PasswordEntry, Long> {
    List<PasswordEntry> findByUserOrderByCreatedAtDesc(User user);
    List<PasswordEntry> findByUserAndFavoriteTrueOrderByAccountNameAsc(User user);
    List<PasswordEntry> findByUserAndCategoryOrderByAccountNameAsc(User user, PasswordEntry.Category category);

    @Query("SELECT p FROM PasswordEntry p WHERE p.user = :user AND " +
            "(LOWER(p.accountName) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
            "LOWER(p.websiteUrl) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
            "LOWER(p.usernameOrEmail) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<PasswordEntry> searchByUser(@Param("user") User user, @Param("query") String query);

    long countByUser(User user);
    List<PasswordEntry> findByUserOrderByAccountNameAsc(User user);
    List<PasswordEntry> findByUserOrderByUpdatedAtDesc(User user);
}

```

## `src\main\java\com\passmanager\repository\SecurityQuestionRepository.java`

*Language: java | Lines: 13 | Size: 430 B*

```java
package com.passmanager.repository;

import com.passmanager.entity.SecurityQuestion;
import com.passmanager.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SecurityQuestionRepository extends JpaRepository<SecurityQuestion, Long> {
    List<SecurityQuestion> findByUser(User user);
    long countByUser(User user);
    void deleteByUser(User user);
}

```

## `src\main\java\com\passmanager\repository\VerificationCodeRepository.java`

*Language: java | Lines: 18 | Size: 819 B*

```java
package com.passmanager.repository;

import com.passmanager.entity.User;
import com.passmanager.entity.VerificationCode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

public interface VerificationCodeRepository extends JpaRepository<VerificationCode, Long> {
    Optional<VerificationCode> findByUserAndCodeAndUsedFalseAndType(User user, String code, VerificationCode.CodeType type);

    @Modifying
    @Query("DELETE FROM VerificationCode v WHERE v.user = :user AND v.type = :type")
    void deleteByUserAndType(@Param("user") User user, @Param("type") VerificationCode.CodeType type);
}

```

## `src\test\java\com\passmanager\util\EncryptionTest.java`

*Language: java | Lines: 48 | Size: 1.6 KB*

```java
package com.passmanager.util;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.springframework.test.util.ReflectionTestUtils;
import static org.junit.jupiter.api.Assertions.*;

class EncryptionTest {
    private EncryptionUtil encryptionUtil;
    private final String masterPassword = "TestMasterPassword@123";

    @BeforeEach
    void setUp() {
        encryptionUtil = new EncryptionUtil();
        ReflectionTestUtils.setField(encryptionUtil, "encryptionSecret", "TestSecretKey12345678901234567890");
    }

    @Test
    void testRoundtrip() {
        String original = "MySecretP@ssw0rd!";
        assertEquals(original, encryptionUtil.decrypt(encryptionUtil.encrypt(original, masterPassword), masterPassword));
    }

    @Test
    void testEncryptedDiffers() {
        assertNotEquals("MyPassword", encryptionUtil.encrypt("MyPassword", masterPassword));
    }

    @Test
    void testWrongPasswordFails() {
        String enc = encryptionUtil.encrypt("Secret", masterPassword);
        assertThrows(RuntimeException.class, () -> encryptionUtil.decrypt(enc, "WrongPassword123!"));
    }

    @Test
    void testSpecialChars() {
        String orig = "P@$$w0rd!#%&*";
        assertEquals(orig, encryptionUtil.decrypt(encryptionUtil.encrypt(orig, masterPassword), masterPassword));
    }

    @Test
    void testDifferentIVEachTime() {
        String enc1 = encryptionUtil.encrypt("Same", masterPassword);
        String enc2 = encryptionUtil.encrypt("Same", masterPassword);
        assertNotEquals(enc1, enc2, "Each encryption should use a different IV");
    }
}

```

## `src\test\java\com\passmanager\util\PasswordStrengthTest.java`

*Language: java | Lines: 45 | Size: 1.4 KB*

```java
package com.passmanager.util;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import static org.junit.jupiter.api.Assertions.*;

class PasswordStrengthTest {
    private PasswordStrengthUtil util;

    @BeforeEach
    void setUp() { util = new PasswordStrengthUtil(); }

    @Test
    void testWeakPassword() {
        // "abc" → only lowercase matches (score=1), no length/digit/special → score=1 ✅
        int score = util.calculateScore("abc");
        assertTrue(score <= 2, "Short simple password should score <= 2, got: " + score);
        assertEquals("Weak", util.getStrengthLabel(score));
    }

    @Test
    void testStrongPassword() {
        // Has length>=16, upper, lower, digit, special, no-repeats → score >= 6 ✅
        int score = util.calculateScore("SecurePass@2024!");
        assertTrue(score >= 6, "Complex password should score >= 6, got: " + score);
        assertNotEquals("Weak", util.getStrengthLabel(score));
    }

    @Test
    void testVeryStrongLabel() {
        assertEquals("Very Strong", util.getStrengthLabel(7));
    }

    @Test
    void testEmptyPassword() {
        assertEquals(0, util.calculateScore(""));
        assertEquals(0, util.calculateScore(null));
    }

    @Test
    void testIsWeak() {
        assertTrue(util.isWeak("abc"));
        assertFalse(util.isWeak("SecureP@ss123!Long"));
    }
}
```

## `src\test\java\com\passmanager\util\PasswordGeneratorTest.java`

*Language: java | Lines: 41 | Size: 1.1 KB*

```java
package com.passmanager.util;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class PasswordGeneratorTest {
    private PasswordGeneratorUtil util;

    @BeforeEach
    void setUp() {
        util = new PasswordGeneratorUtil();
    }

    @Test
    void generatesRequestedLength() {
        String password = util.generate(24, true, true, true, true, false);
        assertEquals(24, password.length());
    }

    @Test
    void excludesSimilarCharactersWhenRequested() {
        String password = util.generate(64, true, true, true, false, true);
        assertFalse(password.matches(".*[0O1Il].*"));
    }

    @Test
    void fallsBackToLowercaseWhenNoOptionsSelected() {
        String password = util.generate(12, false, false, false, false, false);
        assertEquals(12, password.length());
        assertTrue(password.matches("[a-z]+"));
    }

    @Test
    void includesOnlyDigitsWhenDigitsSelected() {
        String password = util.generate(16, false, false, true, false, false);
        assertTrue(password.matches("[0-9]+"));
    }
}

```

## `src\test\java\com\passmanager\service\VaultServiceTest.java`

*Language: java | Lines: 82 | Size: 2.9 KB*

```java
package com.passmanager.service;

import com.passmanager.entity.PasswordEntry;
import com.passmanager.entity.User;
import com.passmanager.repository.PasswordEntryRepository;
import com.passmanager.util.EncryptionUtil;
import com.passmanager.util.PasswordStrengthUtil;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class VaultServiceTest {

    @Mock
    private PasswordEntryRepository passwordEntryRepository;

    @Mock
    private EncryptionUtil encryptionUtil;

    private VaultService vaultService;
    private final PasswordStrengthUtil strengthUtil = new PasswordStrengthUtil();

    @BeforeEach
    void setUp() {
        vaultService = new VaultService(passwordEntryRepository, encryptionUtil, strengthUtil);
    }

    @Test
    void importsValidBackupRows() {
        when(passwordEntryRepository.save(any(PasswordEntry.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        when(encryptionUtil.encrypt(any(String.class), eq("master123")))
                .thenAnswer(invocation -> "enc:" + invocation.getArgument(0));

        String decrypted = "ACCOUNT_NAME,WEBSITE,USERNAME,PASSWORD,CATEGORY,NOTES\n" +
                "\"GitHub\",\"https://github.com\",\"ojas\",\"Secret123!\",\"WORK\",\"dev\"\n";

        when(encryptionUtil.decrypt("backup-data", "master123")).thenReturn(decrypted);

        User user = new User();
        user.setUsername("ojas");

        int imported = vaultService.importVault(user, "master123", "backup-data");

        assertEquals(1, imported);

        ArgumentCaptor<PasswordEntry> captor = ArgumentCaptor.forClass(PasswordEntry.class);
        verify(passwordEntryRepository).save(captor.capture());

        PasswordEntry saved = captor.getValue();
        assertEquals("GitHub", saved.getAccountName());
        assertEquals(PasswordEntry.Category.WORK, saved.getCategory());
        assertNotNull(saved.getPasswordStrengthScore());
    }

    @Test
    void rejectsInvalidBackupHeader() {
        when(encryptionUtil.decrypt("backup-data", "master123"))
                .thenReturn("BAD_HEADER\n");

        User user = new User();

        assertThrows(IllegalArgumentException.class,
                () -> vaultService.importVault(user, "master123", "backup-data"));

        verify(passwordEntryRepository, never()).save(any());
    }
}
```

