Taakulo Platform
====================

Overview
--------

This project is a **multi-tenant fundraising platform** built with **Next.js (App Router)**.It enables organizations or individuals (“clients”) to create, manage, and monitor fundraising campaigns through a centralized web application.

The platform owner maintains the technical infrastructure, while clients independently operate their fundraising activities within the system.

Core Concept
------------

The system follows a **platform-as-a-service model**:

### Platform Owner

Responsible for:

*   Maintaining the application and infrastructure

*   System reliability, security, and performance

*   Technical updates and monitoring


The owner does **not directly run campaigns**, but provides the platform.

### Clients (Tenants)

Can:

*   Create and manage fundraising campaigns

*   Track donations and campaign progress

*   Manage their workspace and settings


Each client operates within an isolated logical environment.

Key Features
------------

*   **Multi-Tenant Architecture**Supports multiple clients using a shared application instance.

*   **Fundraising Campaign Management**Clients can create, edit, and monitor campaigns.

*   **Donation Tracking**Records and organizes contributions per campaign.

*   **Role Separation**Distinct areas for public users, clients, and platform owner.

*   **Internationalization (i18n)**Supports multiple languages via locale-based routing.

*   **Integrated Backend**API routes, server actions, and business logic live inside the same Next.js application.


Technology Stack
----------------

*   **Framework:** Next.js (App Router)

*   **Language:** TypeScript

*   **Styling:** Tailwind CSS (optional)

*   **Runtime:** Node.js / Edge where applicable

*   **Backend:** Route Handlers + Server Actions

*   **Validation:** Zod (recommended)

*   **Database:** (Project-specific, e.g., Prisma + PostgreSQL)


Project Structure
-----------------

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   src/  ├─ app/  │  ├─ [locale]/                # Language segment (en, fr, sw, etc.)  │  │  ├─ (public)/             # Public pages  │  │  ├─ (auth)/               # Authentication pages  │  │  ├─ (client)/             # Client dashboard  │  │  └─ (owner)/              # Platform owner/admin area  │  ├─ api/                     # Backend route handlers  │  └─ layout.tsx  │  ├─ features/                   # Business domains (campaigns, donations, etc.)  ├─ server/                     # Server-only logic (DB, auth, tenancy)  ├─ components/                 # Shared UI components  ├─ i18n/                       # Localization configuration  ├─ messages/                   # Translation files  └─ lib/                        # Shared utilities   `

Multi-Tenant Design
-------------------

The platform is designed to allow multiple clients to operate independently.

Tenant resolution may be based on:

*   Subdomains

*   Custom domains

*   Route parameters or headers


All tenant-specific logic is centralized in the server layer.

Internationalization
--------------------

Language support is implemented using a locale-based routing strategy:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   /en/...  /fr/...  /sw/...   `

Translation resources are stored in structured message files.

Responsibilities
----------------

### Platform Owner

*   System uptime and maintenance

*   Security and performance

*   Infrastructure management


### Clients

*   Campaign content and validity

*   Fundraising operations

*   Donor interactions


Intended Use
------------

This platform is intended for organizations, communities, or individuals who need a ready-made solution for managing fundraising campaigns without developing custom software.

Development
-----------

Install dependencies:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   npm install   `

Run development server:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   npm run dev   `

Build for production:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   npm run build   `

Start production server:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   npm start   `

Notes
-----

This repository contains both **frontend and backend logic** within a single Next.js application.Server-only code must remain isolated from client bundles.