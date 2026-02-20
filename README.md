# Fundraising Platform

## Overview

This project is a multi-tenant fundraising platform built with Next.js
(App Router). It enables organizations or individuals ("clients") to
create, manage, and monitor fundraising campaigns through a centralized
web application.

The platform owner maintains the technical infrastructure, while clients
independently operate their fundraising activities within the system.

------------------------------------------------------------------------

## Core Concept

The system follows a platform-as-a-service model:

### Platform Owner

Responsible for:

-   Maintaining the application and infrastructure
-   System reliability, security, and performance
-   Technical updates and monitoring

The owner does not directly run campaigns, but provides the platform.

### Clients (Tenants)

Can:

-   Create and manage fundraising campaigns
-   Track donations and campaign progress
-   Manage their workspace and settings

Each client operates within an isolated logical environment.

------------------------------------------------------------------------

## Key Features

-   Multi-Tenant Architecture Supports multiple clients using a shared
    application instance.

-   Fundraising Campaign Management Clients can create, edit, and
    monitor campaigns.

-   Donation Tracking Records and organizes contributions per campaign.

-   Role Separation Distinct areas for public users, clients, and
    platform owner.

-   Internationalization (i18n) Supports multiple languages via
    locale-based routing.

-   Integrated Backend API routes, server actions, and business logic
    live inside the same Next.js application.

------------------------------------------------------------------------

## Technology Stack

-   Framework: Next.js (App Router)
-   Language: TypeScript
-   Styling: Tailwind CSS (optional)
-   Runtime: Node.js / Edge where applicable
-   Backend: Route Handlers + Server Actions
-   Validation: Zod (recommended)
-   Database: (Project-specific, e.g., Prisma + PostgreSQL)

------------------------------------------------------------------------

## Project Structure

```text
.
├─ src/
│  ├─ app/
│  │  ├─ [locale]/                         # i18n segment (en, sw, fr, ...)
│  │  │  ├─ (public)/                      # public pages
│  │  │  │  ├─ layout.tsx
│  │  │  │  ├─ page.tsx                    # landing
│  │  │  │  ├─ campaigns/
│  │  │  │  │  ├─ page.tsx                 # browse campaigns
│  │  │  │  │  └─ [slug]/page.tsx          # campaign public page
│  │  │  │  └─ donate/[campaignId]/page.tsx
│  │  │  │
│  │  │  ├─ (auth)/                        # auth routes
│  │  │  │  ├─ login/page.tsx
│  │  │  │  └─ register/page.tsx
│  │  │  │
│  │  │  ├─ (client)/                      # client (tenant) dashboard
│  │  │  │  ├─ layout.tsx                  # sidebar/topnav for clients
│  │  │  │  ├─ dashboard/page.tsx
│  │  │  │  ├─ campaigns/
│  │  │  │  │  ├─ page.tsx
│  │  │  │  │  ├─ new/page.tsx
│  │  │  │  │  └─ [id]/edit/page.tsx
│  │  │  │  ├─ donations/page.tsx
│  │  │  │  ├─ reports/page.tsx
│  │  │  │  └─ settings/page.tsx
│  │  │  │
│  │  │  ├─ (owner)/                       # platform owner/admin area
│  │  │  │  ├─ layout.tsx
│  │  │  │  ├─ admin/page.tsx
│  │  │  │  ├─ tenants/page.tsx
│  │  │  │  ├─ billing/page.tsx
│  │  │  │  └─ system/page.tsx
│  │  │  │
│  │  │  ├─ not-found.tsx
│  │  │  └─ layout.tsx                     # locale layout
│  │  │
│  │  ├─ api/                              # backend endpoints
│  │  │  ├─ health/route.ts
│  │  │  ├─ webhooks/payments/route.ts
│  │  │  └─ public/campaigns/[slug]/route.ts
│  │  │
│  │  ├─ layout.tsx                        # root layout
│  │  └─ globals.css
│  │
│  ├─ features/                            # business domains
│  │  ├─ campaigns/
│  │  ├─ donations/
│  │  ├─ tenants/
│  │  ├─ users/
│  │  ├─ auth/
│  │  └─ payments/
│  │
│  ├─ server/                              # server-only infrastructure
│  │  ├─ db/
│  │  ├─ auth/
│  │  ├─ tenancy/
│  │  ├─ payments/
│  │  └─ observability/
│  │
│  ├─ i18n/
│  ├─ messages/
│  ├─ components/
│  ├─ lib/
│  └─ types/
│
├─ public/
├─ prisma/
├─ middleware.ts
├─ next.config.ts
├─ package.json
└─ tsconfig.json
```


------------------------------------------------------------------------

## Multi-Tenant Design

The platform is designed to allow multiple clients to operate
independently.

Tenant resolution may be based on:

-   Subdomains
-   Custom domains
-   Route parameters or headers

All tenant-specific logic is centralized in the server layer.

------------------------------------------------------------------------

## Internationalization

Language support is implemented using a locale-based routing strategy:

/en/... /fr/... /sw/...

Translation resources are stored in structured message files.

------------------------------------------------------------------------

## Responsibilities

### Platform Owner

-   System uptime and maintenance
-   Security and performance
-   Infrastructure management

### Clients

-   Campaign content and validity
-   Fundraising operations
-   Donor interactions

------------------------------------------------------------------------

## Intended Use

This platform is intended for organizations, communities, or individuals
who need a ready-made solution for managing fundraising campaigns
without developing custom software.

------------------------------------------------------------------------

## Development

Install dependencies:

npm install

Run development server:

npm run dev

Build for production:

npm run build

Start production server:

npm start

------------------------------------------------------------------------

## Notes

This repository contains both frontend and backend logic within a single
Next.js application. Server-only code must remain isolated from client
bundles.
