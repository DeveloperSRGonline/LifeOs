import { Module } from '../types';

export const SYLLABUS_DATA: Module[] = [
  {
    id: 'mod-1',
    moduleNumber: 1,
    title: 'Internet Architecture & Web Fundamentals',
    subtitle: 'How the web works, networking protocols, HTTP/S, proxies, and setup',
    iconName: 'Globe',
    badge: 'Core Foundations',
    estimatedHours: 25,
    sections: [
      {
        id: 'sec-1-1',
        title: '1. How the Internet Works',
        topics: [
          {
            id: 'top-1-1-1',
            title: 'Web Evolution & Networking Mechanics',
            tasks: [
              { id: 't-1-1-1-1', title: 'History of the Web (Web 1.0 → Web 2.0 → Web 3.0)', tags: ['Web', 'History'] },
              { id: 't-1-1-1-2', title: 'Computer communication mechanics & global data transmission', tags: ['Networking'] },
              { id: 't-1-1-1-3', title: 'Domain Names, IP Addresses (IPv4/IPv6), MAC Addresses, and Routing', tags: ['DNS', 'IP'] },
              { id: 't-1-1-1-4', title: 'How ISP and DNS work together to deliver data globally', tags: ['ISP', 'DNS'] },
            ],
          },
        ],
      },
      {
        id: 'sec-1-2',
        title: '2. Client-Server Architecture',
        topics: [
          {
            id: 'top-1-2-1',
            title: 'HTTP Lifecycle & Hosting Mechanics',
            tasks: [
              { id: 't-1-2-1-1', title: 'The Client-Server Model (Browser vs Hosting Server)', tags: ['Client-Server'] },
              { id: 't-1-2-1-2', title: 'The complete HTTP Request–Response Lifecycle under the hood', tags: ['HTTP', 'Lifecycle'] },
              { id: 't-1-2-1-3', title: 'Front-End vs Back-End engineering responsibilities & boundaries', tags: ['Architecture'] },
              { id: 't-1-2-1-4', title: 'Static Websites vs Dynamic Websites & Web Hosting mechanics', tags: ['Hosting'] },
            ],
          },
        ],
      },
      {
        id: 'sec-1-3',
        title: '3. Internet Protocols',
        topics: [
          {
            id: 'top-1-3-1',
            title: 'TCP vs UDP Deep Dive',
            tasks: [
              { id: 't-1-3-1-1', title: 'Understanding TCP protocol and dominance in web architecture', tags: ['TCP'] },
              { id: 't-1-3-1-2', title: 'Establishing connections via TCP Three-Way Handshake (SYN, SYN-ACK, ACK)', tags: ['TCP', 'Handshake'] },
              { id: 't-1-3-1-3', title: 'Understanding UDP protocol and fast connection mechanisms', tags: ['UDP'] },
              { id: 't-1-3-1-4', title: 'Key trade-offs & architectural differences between TCP and UDP', tags: ['Networking'] },
            ],
          },
        ],
      },
      {
        id: 'sec-1-4',
        title: '4. HTTP & HTTPS Security Deep Dive',
        topics: [
          {
            id: 'top-1-4-1',
            title: 'Protocols, Encryption & Proxies',
            tasks: [
              { id: 't-1-4-1-1', title: 'Understanding HTTP versions (HTTP/1.1, HTTP/2, HTTP/3)', tags: ['HTTP'] },
              { id: 't-1-4-1-2', title: 'HTTP Status Codes breakdown (1XX, 2XX, 3XX, 404, 200, 500, 422, 403)', tags: ['Status Codes'] },
              { id: 't-1-4-1-3', title: 'HTTPS Data protection, SSL/TLS Encryption & certificates', tags: ['Security', 'SSL'] },
              { id: 't-1-4-1-4', title: 'Forward Proxies vs Reverse Proxies & VPN tunneling mechanics', tags: ['Proxy', 'VPN'] },
            ],
          },
        ],
      },
      {
        id: 'sec-1-5',
        title: '5. Machine Setup & Dev Environment',
        topics: [
          {
            id: 'top-1-5-1',
            title: 'Tooling & Initial App Deployment',
            tasks: [
              { id: 't-1-5-1-1', title: 'Installing VS Code with extensions & DevTools configuration', tags: ['VSCode'] },
              { id: 't-1-5-1-2', title: 'Managing files, folders, and clean project structure', tags: ['Workflow'] },
              { id: 't-1-5-1-3', title: 'Serving first web application: "Namaste Duniya"', tags: ['Setup'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mod-2',
    moduleNumber: 2,
    title: 'Semantic HTML5 & Browser Mechanics',
    subtitle: 'DOM rendering, reflow/repaint, accessibility, SEO, forms & semantic markup',
    iconName: 'Code',
    badge: 'Web Standard',
    estimatedHours: 20,
    sections: [
      {
        id: 'sec-2-1',
        title: '1. Semantic HTML & Browser Rendering Engine',
        topics: [
          {
            id: 'top-2-1-1',
            title: 'Browser Mechanics & Layout Engine',
            tasks: [
              { id: 't-2-1-1-1', title: 'Browser Rendering Mechanics: HTML Parsing → CSSOM Tree → Render Tree → Layout → Paint', tags: ['DOM', 'Engine'] },
              { id: 't-2-1-1-2', title: 'Understanding Reflow & Repaint — avoiding layout thrashing', tags: ['Performance'] },
              { id: 't-2-1-1-3', title: 'Semantic Tags: header, main, section, article, aside, footer', tags: ['HTML5'] },
              { id: 't-2-1-1-4', title: 'SEO Impact & Accessibility (a11y) ARIA roles & keyboard navigation', tags: ['a11y', 'SEO'] },
              { id: 't-2-1-1-5', title: 'Heading Hierarchy (h1-h6), Lists (ol/ul), and Responsive Images', tags: ['Markup'] },
              { id: 't-2-1-1-6', title: 'Links & Navigation Flow (rel="noopener noreferrer")', tags: ['Security'] },
              { id: 't-2-1-1-7', title: 'Form Structure: Modern input types & client-side validation', tags: ['Forms'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mod-3',
    moduleNumber: 3,
    title: 'CSS3, SASS, Modern Frameworks & Motion Design',
    subtitle: 'Specificity, Flexbox, Grid, SASS, TailwindCSS, Bootstrap, and keyframe animations',
    iconName: 'Palette',
    badge: 'Styling Mastery',
    estimatedHours: 40,
    sections: [
      {
        id: 'sec-3-1',
        title: '1. CSS Core Fundamentals & Box Model',
        topics: [
          {
            id: 'top-3-1-1',
            title: 'Cascade, Specificity & Custom Properties',
            tasks: [
              { id: 't-3-1-1-1', title: 'CSS Selectors, Specificity & Cascade calculation scores', tags: ['CSS'] },
              { id: 't-3-1-1-2', title: 'Box Model Deep Dive: content, padding, border, margin (box-sizing: border-box)', tags: ['Box Model'] },
              { id: 't-3-1-1-3', title: 'Units: Absolute (px) vs Relative (rem, em, %, vw, vh)', tags: ['CSS Units'] },
              { id: 't-3-1-1-4', title: 'Modern CSS Functions: clamp(), min(), max() for fluid typography', tags: ['Fluid CSS'] },
              { id: 't-3-1-1-5', title: 'CSS Custom Properties (Variables) & Design Tokens', tags: ['Tokens'] },
            ],
          },
        ],
      },
      {
        id: 'sec-3-2',
        title: '2. Working with SASS / SCSS',
        topics: [
          {
            id: 'top-3-2-1',
            title: 'SASS Architecture & Directives',
            tasks: [
              { id: 't-3-2-1-1', title: 'Variables, Nesting, Mixins, Functions, and Operators in SCSS', tags: ['SASS'] },
              { id: 't-3-2-1-2', title: 'Partials & Imports (@use, @forward) & Extends (@extend)', tags: ['SASS Architecture'] },
              { id: 't-3-2-1-3', title: 'Control Directives (@if, @for, @each) & Color Functions', tags: ['SASS Advanced'] },
            ],
          },
        ],
      },
      {
        id: 'sec-3-3',
        title: '3. CSS Layout Mastery & Grid',
        topics: [
          {
            id: 'top-3-3-1',
            title: 'Flexbox, Grid & Stacking Context',
            tasks: [
              { id: 't-3-3-1-1', title: 'Flexbox Deep Dive: Main/cross axis, alignment, distribution', tags: ['Flexbox'] },
              { id: 't-3-3-1-2', title: 'CSS Grid: 2D Layout control, grid-template-areas, auto-fit, auto-fill, minmax()', tags: ['CSS Grid'] },
              { id: 't-3-3-1-3', title: 'Positioning (relative, absolute, fixed, sticky) & z-index stacking context', tags: ['Positioning'] },
              { id: 't-3-3-1-4', title: 'Container Queries for component-driven responsive design', tags: ['Container Queries'] },
            ],
          },
        ],
      },
      {
        id: 'sec-3-4',
        title: '4. Responsive Design & Frameworks',
        topics: [
          {
            id: 'top-3-4-1',
            title: 'TailwindCSS, Bootstrap & Mobile-First',
            tasks: [
              { id: 't-3-4-1-1', title: 'Mobile-First strategy, media queries, and fluid typography', tags: ['Responsive'] },
              { id: 't-3-4-1-2', title: 'TailwindCSS setup, utility classes, dark mode, and custom themes', tags: ['TailwindCSS'] },
              { id: 't-3-4-1-3', title: 'Bootstrap grid system (container, row, col) and components', tags: ['Bootstrap'] },
              { id: 't-3-4-1-4', title: 'Trade-offs: Utility-First vs Component-Based styling paradigms', tags: ['Architecture'] },
            ],
          },
        ],
      },
      {
        id: 'sec-3-5',
        title: '5. CSS Animations & BEM Architecture',
        topics: [
          {
            id: 'top-3-5-1',
            title: 'Keyframes, Transforms & BEM',
            tasks: [
              { id: 't-3-5-1-1', title: 'Transitions, timing functions (cubic-bezier) & 2D/3D Transforms', tags: ['Animation'] },
              { id: 't-3-5-1-2', title: 'Keyframe Animations (@keyframes) & compositing performance (will-change)', tags: ['Performance'] },
              { id: 't-3-5-1-3', title: 'BEM Naming Convention (Block Element Modifier) & Folder Architecture', tags: ['BEM'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mod-4',
    moduleNumber: 4,
    title: 'JavaScript (ES6+), TypeScript & Web APIs',
    subtitle: 'Scope, closures, DOM, events, async event loop, promises & TypeScript generics',
    iconName: 'Cpu',
    badge: 'Core Language',
    estimatedHours: 60,
    sections: [
      {
        id: 'sec-4-1',
        title: '1. Fundamentals & Operator Mechanics',
        topics: [
          {
            id: 'top-4-1-1',
            title: 'Engine Runtime, Variables & Data Types',
            tasks: [
              { id: 't-4-1-1-1', title: 'JS Engine Runtime (Browser vs Node.js) & script tags (async vs defer)', tags: ['JS Engine'] },
              { id: 't-4-1-1-2', title: 'Variables: var, let, const, scope, hoisting, and clean naming', tags: ['Variables'] },
              { id: 't-4-1-1-3', title: 'Primitives vs Non-Primitives (Objects, Arrays, Functions)', tags: ['Types'] },
              { id: 't-4-1-1-4', title: 'Operators, Type Coercion, Truthy/Falsy values & equality traps', tags: ['Operators'] },
            ],
          },
        ],
      },
      {
        id: 'sec-4-2',
        title: '2. Control Flow, Functions & Closures',
        topics: [
          {
            id: 'top-4-2-1',
            title: 'Control Patterns & Lexical Scope',
            tasks: [
              { id: 't-4-2-1-1', title: 'Conditionals, switch, ternary & iteration loops (for, while, do-while)', tags: ['Control Flow'] },
              { id: 't-4-2-1-2', title: 'Pattern Printing Practice: Star, pyramid, inverted, V, and X patterns', tags: ['Logic'] },
              { id: 't-4-2-1-3', title: 'Function Declarations vs Expressions, Arrow functions, Rest params (...args)', tags: ['Functions'] },
              { id: 't-4-2-1-4', title: 'Lexical Scope, Closures, Pure Functions, and Recursion base cases', tags: ['Closures'] },
            ],
          },
        ],
      },
      {
        id: 'sec-4-3',
        title: '3. Arrays & Objects Methods Deep Dive',
        topics: [
          {
            id: 'top-4-3-1',
            title: 'Functional Operations & Object Manipulation',
            tasks: [
              { id: 't-4-3-1-1', title: 'Array Methods: map, filter, reduce, forEach, some, every, slice, splice, sort, flatMap', tags: ['Array Methods'] },
              { id: 't-4-3-1-2', title: 'Objects, Dot/Bracket notation, Optional Chaining (?.) & for...in loops', tags: ['Objects'] },
              { id: 't-4-3-1-3', title: 'Static Object Methods: Object.entries, assign, freeze, seal, fromEntries, keys, values', tags: ['Object Methods'] },
            ],
          },
        ],
      },
      {
        id: 'sec-4-4',
        title: '4. DOM, Events & Web APIs',
        topics: [
          {
            id: 'top-4-4-1',
            title: 'DOM Tree Traversal & Event Bubbling',
            tasks: [
              { id: 't-4-4-1-1', title: 'Selecting & Traversing DOM Elements (querySelector, querySelectorAll, parentNode)', tags: ['DOM'] },
              { id: 't-4-4-1-2', title: 'Manipulating Elements: innerHTML, textContent, style, classList, createElement', tags: ['DOM Manipulation'] },
              { id: 't-4-4-1-3', title: 'Event Propagation, Capturing, Event Bubbling & Delegation', tags: ['Events'] },
              { id: 't-4-4-1-4', title: 'Web Storage (LocalStorage, SessionStorage, Cookies) & Fetch API / Geolocation', tags: ['Web APIs'] },
            ],
          },
        ],
      },
      {
        id: 'sec-4-5',
        title: '5. Asynchronous JavaScript & TypeScript',
        topics: [
          {
            id: 'top-4-5-1',
            title: 'Event Loop, Promises & TypeScript System',
            tasks: [
              { id: 't-4-5-1-1', title: 'Event Loop, Call Stack, Microtask vs Task Queue mechanics', tags: ['Event Loop'] },
              { id: 't-4-5-1-2', title: 'Promises (all, allSettled, race, any) & async/await with try...catch', tags: ['Async'] },
              { id: 't-4-5-1-3', title: 'TypeScript Primitives, Interfaces vs Types, Union (|) & Intersection (&)', tags: ['TypeScript'] },
              { id: 't-4-5-1-4', title: 'TypeScript Generics, Generic Constraints, and tsconfig.json setup', tags: ['TS Generics'] },
              { id: 't-4-5-1-5', title: 'Throttling & Debouncing implementation for high-frequency events', tags: ['UI Patterns'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mod-5',
    moduleNumber: 5,
    title: 'Front-End Architecture: React 19 & Next.js Framework',
    subtitle: 'Virtual DOM, Fiber, Hooks, Redux Toolkit, React 19, App Router, SSR/SSG/ISR & Server Actions',
    iconName: 'Layers',
    badge: 'Framework Core',
    estimatedHours: 70,
    sections: [
      {
        id: 'sec-5-1',
        title: '1. React Core Architecture & Component Mechanics',
        topics: [
          {
            id: 'top-5-1-1',
            title: 'Fiber Engine, Props & Reconciliation',
            tasks: [
              { id: 't-5-1-1-1', title: 'Declarative UI, Virtual DOM, Fiber Architecture, Reconciliation & Diffing', tags: ['React Core'] },
              { id: 't-5-1-1-2', title: 'Functional Components, Props, Unidirectional data flow & children prop', tags: ['Components'] },
              { id: 't-5-1-1-3', title: 'Dynamic Rendering & unique keys importance during Reconciliation', tags: ['Reconciliation'] },
            ],
          },
        ],
      },
      {
        id: 'sec-5-2',
        title: '2. State Management & Hooks Deep Dive',
        topics: [
          {
            id: 'top-5-2-1',
            title: 'useState, useEffect, Custom Hooks',
            tasks: [
              { id: 't-5-2-1-1', title: 'useState, state re-rendering lifecycle & automatic batching updates', tags: ['State'] },
              { id: 't-5-2-1-2', title: 'useEffect Hook: Dependency array behaviors, cleanup functions & API fetching', tags: ['Effects'] },
              { id: 't-5-2-1-3', title: 'Synthetic Events, Controlled vs Uncontrolled inputs with useRef', tags: ['Events'] },
              { id: 't-5-2-1-4', title: 'Hooks Deep Dive: useContext, useRef, useCallback, useMemo, and Custom Hooks', tags: ['Hooks'] },
            ],
          },
        ],
      },
      {
        id: 'sec-5-3',
        title: '3. React 19 Features & Routing',
        topics: [
          {
            id: 'top-5-3-1',
            title: 'Suspense, Server Components & React 19',
            tasks: [
              { id: 't-5-3-1-1', title: 'React Suspense & Server Components vs Client Components ("use client")', tags: ['React 19'] },
              { id: 't-5-3-1-2', title: 'React 19 Actions: useActionState, useFormStatus, useOptimistic & use() Hook', tags: ['React 19'] },
              { id: 't-5-3-1-3', title: 'Client Routing with React Router v6+: Nested routes, Outlet, useParams, useNavigate', tags: ['Routing'] },
            ],
          },
        ],
      },
      {
        id: 'sec-5-4',
        title: '4. Server State, Global State & Validation',
        topics: [
          {
            id: 'top-5-4-1',
            title: 'TanStack Query, Redux Toolkit & Zod',
            tasks: [
              { id: 't-5-4-1-1', title: 'TanStack Query (React Query): useQuery, useMutation, smart caching', tags: ['React Query'] },
              { id: 't-5-4-1-2', title: 'Context API, Zustand & Redux Toolkit (RTK): Slices, Thunks, useSelector, useDispatch', tags: ['Redux'] },
              { id: 't-5-4-1-3', title: 'React Hook Form + Zod strict schema validation', tags: ['Validation'] },
              { id: 't-5-4-1-4', title: 'Performance: React.memo, Code Splitting (React.lazy), and Lighthouse audits', tags: ['Performance'] },
            ],
          },
        ],
      },
      {
        id: 'sec-5-5',
        title: '5. Next.js App Router & Full-Stack Data Handling',
        topics: [
          {
            id: 'top-5-5-1',
            title: 'App Router, SSR/SSG/ISR & Server Actions',
            tasks: [
              { id: 't-5-5-1-1', title: 'Next.js App Router File Routing (page, layout, template, loading, error, not-found)', tags: ['Next.js'] },
              { id: 't-5-5-1-2', title: 'Route Groups, Dynamic Routes, Middleware & Next Image Optimization', tags: ['Next.js'] },
              { id: 't-5-5-1-3', title: 'Rendering Strategies: Server-Side Rendering (SSR), SSG & ISR revalidation', tags: ['Rendering'] },
              { id: 't-5-5-1-4', title: 'Route Handlers (api/route.ts) & Server Actions ("use server") for DB mutations', tags: ['Server Actions'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mod-6',
    moduleNumber: 6,
    title: 'Node.js, Express, Databases (SQL & NoSQL) & Backend Systems',
    subtitle: 'Node runtime, Express MVC, PostgreSQL/Prisma, MongoDB/Mongoose, JWT, Redis & Socket.io',
    iconName: 'Server',
    badge: 'Backend & DB',
    estimatedHours: 80,
    sections: [
      {
        id: 'sec-6-1',
        title: '1. Node.js Core & Native HTTP Server',
        topics: [
          {
            id: 'top-6-1-1',
            title: 'V8, Libuv & Native Server',
            tasks: [
              { id: 't-6-1-1-1', title: 'Node.js Core Architecture: V8 Engine, C++ bindings, Libuv event loop', tags: ['Node.js'] },
              { id: 't-6-1-1-2', title: 'Creating HTTP server from scratch with http.createServer(), req/res objects', tags: ['HTTP Server'] },
              { id: 't-6-1-1-3', title: 'Monolithic vs Microservices vs Serverless & MVC/Layered Architecture', tags: ['Architecture'] },
            ],
          },
        ],
      },
      {
        id: 'sec-6-2',
        title: '2. Express.js & Middleware Mechanics',
        topics: [
          {
            id: 'top-6-2-1',
            title: 'Routing, Middlewares & File Uploads',
            tasks: [
              { id: 't-6-2-1-1', title: 'Express Routing, express.Router, req.query, req.params & static assets', tags: ['Express'] },
              { id: 't-6-2-1-2', title: 'Middleware: Built-in, Third-party (cors, helmet, morgan), and Error Handlers', tags: ['Middleware'] },
              { id: 't-6-2-1-3', title: 'EJS Template Engine: Syntax, loops, conditionals, partial views', tags: ['EJS'] },
              { id: 't-6-2-1-4', title: 'File Uploads with Multer & Cloud Processing with Cloudinary / ImageKit', tags: ['Storage'] },
            ],
          },
        ],
      },
      {
        id: 'sec-6-3',
        title: '3. Relational Databases & SQL (PostgreSQL & Supabase)',
        topics: [
          {
            id: 'top-6-3-1',
            title: 'SQL Mastery, Joins, Window Functions & ORMs',
            tasks: [
              { id: 't-6-3-1-1', title: 'Relational Schemas, Primary/Foreign Keys & Supabase/Neon setup', tags: ['PostgreSQL'] },
              { id: 't-6-3-1-2', title: 'SQL Queries: SELECT, WHERE, INNER/LEFT/RIGHT/FULL JOINs & Aggregations', tags: ['SQL'] },
              { id: 't-6-3-1-3', title: 'Advanced SQL: Window Functions (ROW_NUMBER, RANK, OVER), CTEs & Transactions', tags: ['Advanced SQL'] },
              { id: 't-6-3-1-4', title: 'Connecting PostgreSQL to Node with Prisma / Drizzle ORM', tags: ['ORM'] },
            ],
          },
        ],
      },
      {
        id: 'sec-6-4',
        title: '4. Document Databases — MongoDB & Aggregation',
        topics: [
          {
            id: 'top-6-4-1',
            title: 'MongoDB Atlas, Mongoose & Pipelines',
            tasks: [
              { id: 't-6-4-1-1', title: 'MongoDB Atlas setup, Collections, Documents & Mongoose ODM schemas', tags: ['MongoDB'] },
              { id: 't-6-4-1-2', title: 'Modeling Data Relations (1-1, 1-N, N-N) & Mongoose populate()', tags: ['Mongoose'] },
              { id: 't-6-4-1-3', title: 'Aggregation Pipelines ($match, $group, $project, $sort, $lookup, $facet)', tags: ['Aggregation'] },
            ],
          },
        ],
      },
      {
        id: 'sec-6-5',
        title: '5. Auth, Caching, WebSockets & Payments',
        topics: [
          {
            id: 'top-6-5-1',
            title: 'JWT, Redis, Socket.io & Stripe',
            tasks: [
              { id: 't-6-5-1-1', title: 'Password Hashing (bcrypt), JWT Access/Refresh tokens & Cookie security', tags: ['Auth'] },
              { id: 't-6-5-1-2', title: 'In-Memory Caching with Redis (ioredis), Pub/Sub & Session Storage', tags: ['Redis'] },
              { id: 't-6-5-1-3', title: 'Real-Time WebSockets with Socket.io: Events, Rooms, Namespaces & Auth', tags: ['Socket.io'] },
              { id: 't-6-5-1-4', title: 'Stripe / Razorpay Payments Integration & Webhook signature processing', tags: ['Payments'] },
              { id: 't-6-5-1-5', title: 'Testing (Jest, Supertest, Playwright) & Logging (Winston, Pino, Morgan)', tags: ['Testing'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mod-7',
    moduleNumber: 7,
    title: 'Generative AI Engineering & Agentic Frameworks',
    subtitle: 'LLM Mechanics, Prompt Engineering, Zod Schema Enforcement, RAG, Vectors & Multi-Agent Loops',
    iconName: 'Sparkles',
    badge: 'Gen AI Specialist',
    estimatedHours: 65,
    sections: [
      {
        id: 'sec-7-1',
        title: '1. How LLMs Work & Calling APIs',
        topics: [
          {
            id: 'top-7-1-1',
            title: 'Transformers, Tokens & Temperature',
            tasks: [
              { id: 't-7-1-1-1', title: 'Decoder-only Transformer architectures, BPE Tokenization & Context Windows', tags: ['LLM Core'] },
              { id: 't-7-1-1-2', title: 'Sampling Parameters: Temperature, Top_P, Top_K, Frequency/Presence Penalty', tags: ['Parameters'] },
              { id: 't-7-1-1-3', title: 'Message Roles (system, user, assistant) & Token Budgeting / Cost Optimization', tags: ['API Usage'] },
              { id: 't-7-1-1-4', title: 'API Resilience: Handling 429 Rate Limits, Exponential Backoff & Jitter', tags: ['Resilience'] },
            ],
          },
        ],
      },
      {
        id: 'sec-7-2',
        title: '2. Prompt Engineering & Structured Output',
        topics: [
          {
            id: 'top-7-2-1',
            title: 'CoT, Few-Shot, Zod Enforcement',
            tasks: [
              { id: 't-7-2-1-1', title: 'Few-Shot Prompting, Chain-of-Thought (CoT) reasoning & instructions', tags: ['Prompting'] },
              { id: 't-7-2-1-2', title: 'Structured Output: Zod Schema Definition & Validation retry loop pattern', tags: ['Structured Output'] },
              { id: 't-7-2-1-3', title: 'Function Calling & Tool Usage Cycle: JSON schema tool definitions', tags: ['Function Calling'] },
              { id: 't-7-7-1-4', title: 'Streaming Tokens via Server-Sent Events (SSE) & Progressive UI rendering', tags: ['Streaming'] },
            ],
          },
        ],
      },
      {
        id: 'sec-7-3',
        title: '3. Vector Databases & RAG Architecture',
        topics: [
          {
            id: 'top-7-3-1',
            title: 'Embeddings, Chunking & Pinecone/pgvector',
            tasks: [
              { id: 't-7-3-1-1', title: 'Vector Embeddings, Cosine Similarity, Dot Product & Chunking Strategies', tags: ['Embeddings'] },
              { id: 't-7-3-1-2', title: 'Vector DB Integration: Pinecone / Weaviate / pgvector ANN searches', tags: ['Vector DB'] },
              { id: 't-7-3-1-3', title: 'RAG Pipeline: Query -> Vectorization -> Chunk Retrieval -> Context Injection -> LLM', tags: ['RAG'] },
              { id: 't-7-3-1-4', title: 'AI Observability & Tracing with LangSmith / Helicone', tags: ['Observability'] },
            ],
          },
        ],
      },
      {
        id: 'sec-7-4',
        title: '4. AI Agents & LangChain Framework',
        topics: [
          {
            id: 'top-7-4-1',
            title: 'Planner-Executor, Router & LCEL',
            tasks: [
              { id: 't-7-4-1-1', title: 'Autonomous Agent Loops: Planner -> Executor, Researcher -> Writer, Critic -> Refiner', tags: ['Agents'] },
              { id: 't-7-4-1-2', title: 'Multi-Agent Orchestration trade-offs: Latency, cost, cascading failures', tags: ['Multi-Agent'] },
              { id: 't-7-4-1-3', title: 'LangChain Framework: LCEL Pipe (|) syntax, PromptTemplates, AgentExecutors', tags: ['LangChain'] },
              { id: 't-7-4-1-4', title: 'Engineering WITH AI: Mastering Cursor, GitHub Copilot & Claude Code', tags: ['AI Tools'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mod-8',
    moduleNumber: 8,
    title: 'DevOps, Cloud Infrastructure, Microservices & Web3',
    subtitle: 'Linux, Docker, AWS EC2/ECS/Fargate, GitHub Actions CI/CD, RabbitMQ, Microservices & Web3',
    iconName: 'Cloud',
    badge: 'Infrastructure',
    estimatedHours: 65,
    sections: [
      {
        id: 'sec-8-1',
        title: '1. Linux Administration & Docker Containers',
        topics: [
          {
            id: 'top-8-1-1',
            title: 'Linux Shell, Dockerfile & Docker Compose',
            tasks: [
              { id: 't-8-1-1-1', title: 'Linux Administration: SSH keys, permissions (chmod/chown), process management (PM2)', tags: ['Linux'] },
              { id: 't-8-1-1-2', title: 'Docker Fundamentals: Images, Containers, multi-stage Dockerfiles, .dockerignore', tags: ['Docker'] },
              { id: 't-8-1-1-3', title: 'Docker Compose: Multi-container setups (Node API + MongoDB + Redis)', tags: ['Docker Compose'] },
            ],
          },
        ],
      },
      {
        id: 'sec-8-2',
        title: '2. AWS Infrastructure, Networking & CDNs',
        topics: [
          {
            id: 'top-8-2-1',
            title: 'EC2, Security Groups, ALB & CloudFront',
            tasks: [
              { id: 't-8-2-1-1', title: 'AWS EC2 provisioning, Elastic Block Store (EBS) & Security Groups rules', tags: ['AWS EC2'] },
              { id: 't-8-2-1-2', title: 'Elastic Load Balancers (ALB) health checks & AWS CloudFront CDN caching', tags: ['AWS Networking'] },
              { id: 't-8-2-1-3', title: 'CI/CD Pipelines with GitHub Actions (.github/workflows/deploy.yml)', tags: ['CI/CD'] },
            ],
          },
        ],
      },
      {
        id: 'sec-8-3',
        title: '3. Scalability, Queues & Microservices',
        topics: [
          {
            id: 'top-8-3-1',
            title: 'Message Queues, Microservices & ECS',
            tasks: [
              { id: 't-8-3-1-1', title: 'Horizontal vs Vertical Scaling, Stateless Backends & Sticky Sessions', tags: ['Scalability'] },
              { id: 't-8-3-1-2', title: 'Message Queues: RabbitMQ / Redis Pub/Sub, Idempotency & Dead Letter Queues (DLQ)', tags: ['Queues'] },
              { id: 't-8-3-1-3', title: 'Microservices, Domain-Driven Design (DDD), API Gateway & Circuit Breakers', tags: ['Microservices'] },
              { id: 't-8-3-1-4', title: 'AWS ECR, ECS & Serverless AWS Fargate container deployment', tags: ['AWS ECS'] },
              { id: 't-8-3-1-5', title: 'Pillars of Observability: Prometheus, Grafana, OpenTelemetry & Sentry', tags: ['Observability'] },
              { id: 't-8-3-1-6', title: 'Web3 & Blockchain Fundamentals: Smart Contracts (Solidity), EVM & DApps', tags: ['Web3'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mod-9',
    moduleNumber: 9,
    title: 'Web Security Engine (Secure by Design)',
    subtitle: 'OWASP Top 10, SQLi/NoSQLi, XSS, CSRF, Clickjacking, Security Headers & Dependency Auditing',
    iconName: 'Shield',
    badge: 'Security Focus',
    estimatedHours: 35,
    sections: [
      {
        id: 'sec-9-1',
        title: '1. OWASP Top 10 & Injection Attacks',
        topics: [
          {
            id: 'top-9-1-1',
            title: 'SQLi, NoSQLi & Input Sanitization',
            tasks: [
              { id: 't-9-1-1-1', title: 'Security by Design mindset & OWASP Top 10 vulnerabilities map', tags: ['OWASP'] },
              { id: 't-9-1-1-2', title: 'SQL Injection (SQLi) & Parameterized Queries / Prepared Statements mitigation', tags: ['SQLi'] },
              { id: 't-9-1-1-3', title: 'NoSQL Operator Injection & Zod schema validation defence', tags: ['NoSQLi'] },
            ],
          },
        ],
      },
      {
        id: 'sec-9-2',
        title: '2. XSS, CSRF, Clickjacking & Headers',
        topics: [
          {
            id: 'top-9-2-1',
            title: 'CSP, SameSite, Cookies & CORS',
            tasks: [
              { id: 't-9-2-1-1', title: 'Cross-Site Scripting (XSS): Stored, Reflected, DOM-based & DOMPurify / CSP', tags: ['XSS'] },
              { id: 't-9-2-1-2', title: 'CSRF Attacks & Anti-CSRF Tokens with SameSite=Strict/Lax cookies', tags: ['CSRF'] },
              { id: 't-9-2-1-3', title: 'Clickjacking & X-Frame-Options: DENY / CSP frame-ancestors', tags: ['Clickjacking'] },
              { id: 't-9-2-1-4', title: 'CORS Mechanics: Preflight OPTIONS requests & credential security', tags: ['CORS'] },
              { id: 't-9-2-1-5', title: 'SSRF, Path Traversal, Malicious File Uploads & npm audit scanners (Snyk)', tags: ['Sec Ops'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mod-10',
    moduleNumber: 10,
    title: 'System Design (LLD & HLD)',
    subtitle: 'OOP, SOLID, Design Patterns, Parking Lot/Uber LLD, HLD Rate Limiter, TinyURL, Chat & Video Streaming',
    iconName: 'Grid',
    badge: 'Architecture',
    estimatedHours: 85,
    sections: [
      {
        id: 'sec-10-1',
        title: 'Part A: Low-Level Design (LLD) & Design Patterns',
        topics: [
          {
            id: 'top-10-1-1',
            title: 'OOP, SOLID & Machine Coding',
            tasks: [
              { id: 't-10-1-1-1', title: 'OOP Principles: Encapsulation, Inheritance, Polymorphism, Composition', tags: ['OOP'] },
              { id: 't-10-1-1-2', title: 'SOLID Principles (Single Responsibility, Open/Closed, Liskov, Interface, Dependency)', tags: ['SOLID'] },
              { id: 't-10-1-1-3', title: 'Design Patterns: Creational (Singleton/Factory/Builder), Structural (Adapter/Decorator), Behavioral (Observer/Strategy)', tags: ['Design Patterns'] },
              { id: 't-10-1-1-4', title: 'Machine Coding LLD: Design a Parking Lot System', tags: ['LLD Project'] },
              { id: 't-10-1-1-5', title: 'Machine Coding LLD: Design BookMyShow & Splitwise', tags: ['LLD Project'] },
              { id: 't-10-1-1-6', title: 'Machine Coding LLD: Design Uber / Ola & Elevator Control System', tags: ['LLD Project'] },
            ],
          },
        ],
      },
      {
        id: 'sec-10-2',
        title: 'Part B: High-Level Design (HLD) & Distributed Systems',
        topics: [
          {
            id: 'top-10-2-1',
            title: '4-Step HLD Framework, CAP Theorem & Sharding',
            tasks: [
              { id: 't-10-2-1-1', title: '4-Step HLD Framework & Capacity Estimations (QPS, Bandwidth, Storage)', tags: ['HLD'] },
              { id: 't-10-2-1-2', title: 'Database Scaling: Sharding, Consistent Hashing & CAP/PACELC Theorem', tags: ['Sharding'] },
              { id: 't-10-2-1-3', title: 'Caching Strategies (Cache-Aside, Write-Through) & Eviction (LRU/LFU)', tags: ['Caching'] },
              { id: 't-10-2-1-4', title: 'Distributed Rate Limiting Algorithms (Token Bucket, Leaky Bucket, Sliding Window)', tags: ['Rate Limiting'] },
            ],
          },
        ],
      },
      {
        id: 'sec-10-3',
        title: 'Part B: Real-World HLD System Case Studies',
        topics: [
          {
            id: 'top-10-3-1',
            title: 'Real-World Scale Architectures',
            tasks: [
              { id: 't-10-3-1-1', title: 'HLD Case Study: Design TinyURL Shortener', tags: ['Case Study'] },
              { id: 't-10-3-1-2', title: 'HLD Case Study: Design WhatsApp-Scale Real-Time Chat System', tags: ['Case Study'] },
              { id: 't-10-3-1-3', title: 'HLD Case Study: Design Twitter/X News Feed System', tags: ['Case Study'] },
              { id: 't-10-3-1-4', title: 'HLD Case Study: Design YouTube / Netflix Video Streaming Platform', tags: ['Case Study'] },
              { id: 't-10-3-1-5', title: 'HLD Case Study: Design Uber Ride-Hailing Platform & DoorDash Food Delivery', tags: ['Case Study'] },
              { id: 't-10-3-1-6', title: 'HLD Case Study: Design E-Commerce Flash Sale & Google Drive Storage', tags: ['Case Study'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mod-11',
    moduleNumber: 11,
    title: 'Data Structures & Algorithms (Language Agnostic)',
    subtitle: 'Complexity, Arrays, Sorting, Binary Search, Linked Lists, Trees, Graphs & Dynamic Programming',
    iconName: 'Binary',
    badge: 'Problem Solving',
    estimatedHours: 120,
    sections: [
      {
        id: 'sec-11-1',
        title: '1. Arrays, Matrix, Binary Search & Complexity',
        topics: [
          {
            id: 'top-11-1-1',
            title: 'Searching, Sorting & Asymptotics',
            tasks: [
              { id: 't-11-1-1-1', title: 'Time/Space Complexity Analysis: Big-O, Omega, Theta & Time Limit Exceeded (TLE)', tags: ['Complexity'] },
              { id: 't-11-1-1-2', title: '2D Matrices: Traversal, Transposition & 90-degree in-place rotation', tags: ['Matrices'] },
              { id: 't-11-1-1-3', title: 'Binary Search: Iterative/Recursive, Rotated Sorted Array & BS on Answer', tags: ['Binary Search'] },
              { id: 't-11-1-1-4', title: 'Sorting Algos: Bubble, Selection, Insertion, Merge, Quick & Cyclic Sort', tags: ['Sorting'] },
            ],
          },
        ],
      },
      {
        id: 'sec-11-2',
        title: '2. Advanced Array Patterns & Strings',
        topics: [
          {
            id: 'top-11-2-1',
            title: 'Two Pointers, Sliding Window & Kadane',
            tasks: [
              { id: 't-11-2-1-1', title: 'Two Pointer Technique, Prefix Sum & Kadane Maximum Subarray Algorithm', tags: ['Arrays'] },
              { id: 't-11-2-1-2', title: 'Boyer-Moore Majority Vote & Sliding Window (Fixed vs Variable)', tags: ['Sliding Window'] },
              { id: 't-11-2-1-3', title: 'Strings: Anagrams, Palindromes, Substrings & Longest Common Prefix', tags: ['Strings'] },
              { id: 't-11-2-1-4', title: 'Math for DSA: GCD/LCM Euclidean, Sieve of Eratosthenes & Fast Exponentiation', tags: ['Math'] },
            ],
          },
        ],
      },
      {
        id: 'sec-11-3',
        title: '3. Linked Lists, Stacks, Queues & Recursion',
        topics: [
          {
            id: 'top-11-3-1',
            title: 'Monotonic Stack, Backtracking & Linked Lists',
            tasks: [
              { id: 't-11-3-1-1', title: 'Linked Lists: Singly, Doubly, Floyd Cycle Detection & Reverse K-Group', tags: ['Linked Lists'] },
              { id: 't-11-3-1-2', title: 'Stacks & Queues: Array/List implementation & Deque', tags: ['Stacks/Queues'] },
              { id: 't-11-3-1-3', title: 'Monotonic Stack Patterns: Next Greater Element & Histogram Rectangle', tags: ['Monotonic Stack'] },
              { id: 't-11-3-1-4', title: 'Recursion & Backtracking: N-Queens, Sudoku Solver, Word Search', tags: ['Backtracking'] },
            ],
          },
        ],
      },
      {
        id: 'sec-11-4',
        title: '4. Trees, Heaps, Graphs & Dynamic Programming',
        topics: [
          {
            id: 'top-11-4-1',
            title: 'DFS/BFS, Dijkstra, DP & Trie',
            tasks: [
              { id: 't-11-4-1-1', title: 'Binary Trees: Inorder/Preorder/Postorder, Level Order BFS & LCA', tags: ['Trees'] },
              { id: 't-11-4-1-2', title: 'Binary Search Trees (BST): Insert, Delete, Floor/Ceil, Successor', tags: ['BST'] },
              { id: 't-11-4-1-3', title: 'Binary Heaps & Priority Queues: Heapify, K-th Largest, Merge K Lists', tags: ['Heaps'] },
              { id: 't-11-4-1-4', title: 'Graphs: BFS/DFS, Cycle Detection, Topological Sort (Kahn), Dijkstra, MST', tags: ['Graphs'] },
              { id: 't-11-4-1-5', title: 'Dynamic Programming: Memoization vs Tabulation, 1D DP, 0/1 Knapsack, LCS', tags: ['Dynamic Programming'] },
              { id: 't-11-4-1-6', title: 'Trie (Prefix Tree): Insert, Search, startsWith & Max XOR Pair', tags: ['Trie'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mod-12',
    moduleNumber: 12,
    title: 'Quantitative Aptitude, Logical & Verbal Reasoning',
    subtitle: 'Percentages, SI/CI, Speed/Work/Time, Probability, Blood Relations, Syllogisms & Para Jumbles',
    iconName: 'Calculator',
    badge: 'Aptitude & Logic',
    estimatedHours: 40,
    sections: [
      {
        id: 'sec-12-1',
        title: 'Part A: Quantitative Aptitude',
        topics: [
          {
            id: 'top-12-1-1',
            title: 'Arithmetic, Speed, Time & Probability',
            tasks: [
              { id: 't-12-1-1-1', title: 'Percentages, Profit & Loss, Simple & Compound Interest (SI/CI)', tags: ['Arithmetic'] },
              { id: 't-12-1-1-2', title: 'Ratios, Number System, Divisibility Rules, HCF/LCM & Averages', tags: ['Numbers'] },
              { id: 't-12-1-1-3', title: 'Work & Time, Pipes & Cisterns, Speed Distance Time, Trains, Boats & Streams', tags: ['Speed & Work'] },
              { id: 't-12-1-1-4', title: 'Permutations & Combinations (P&C), Probability, AP/GP Progressions', tags: ['Probability'] },
              { id: 't-12-1-1-5', title: 'Calendars (Odd Days) & Clocks Angle formulas', tags: ['Clocks & Calendar'] },
            ],
          },
        ],
      },
      {
        id: 'sec-12-2',
        title: 'Part B: Logical & Verbal Reasoning',
        topics: [
          {
            id: 'top-12-2-1',
            title: 'Reasoning & Verbal Proficiency',
            tasks: [
              { id: 't-12-2-1-1', title: 'Directions Sense, Blood Relations & Family Trees', tags: ['Logical'] },
              { id: 't-12-2-1-2', title: 'Syllogism (Venn diagrams) & Seating Arrangements (Linear/Circular)', tags: ['Reasoning'] },
              { id: 't-12-2-1-3', title: 'Para Jumbles, Error Identification & Sentence Improvement', tags: ['Verbal'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mod-13',
    moduleNumber: 13,
    title: 'Computer Science Foundations (OS & DBMS)',
    subtitle: 'Kernel/User Space, Threads/CPU Scheduling, Paging, Mutex/Deadlocks, Normalization & ACID',
    iconName: 'Database',
    badge: 'CS Fundamentals',
    estimatedHours: 45,
    sections: [
      {
        id: 'sec-13-1',
        title: 'Part A: Operating Systems (OS)',
        topics: [
          {
            id: 'top-13-1-1',
            title: 'Processes, Memory & Synchronization',
            tasks: [
              { id: 't-13-1-1-1', title: 'Kernel vs User Space, System Calls & PCB Process State Lifecycle', tags: ['OS Core'] },
              { id: 't-13-1-1-2', title: 'CPU Scheduling: Preemptive/Non-Preemptive (FCFS, SJF, SRTF, Round Robin)', tags: ['Scheduling'] },
              { id: 't-13-1-1-3', title: 'Memory Management: Paging, TLB, Page Faults, Virtual Memory & LRU Page Replacement', tags: ['Memory'] },
              { id: 't-13-1-1-4', title: 'Concurrency: Race Conditions, Mutex, Semaphores & Deadlock Conditions/Banker Algo', tags: ['Concurrency'] },
            ],
          },
        ],
      },
      {
        id: 'sec-13-2',
        title: 'Part B: Database Management Systems (DBMS)',
        topics: [
          {
            id: 'top-13-2-1',
            title: 'ER Diagrams, Normalization & ACID Transactions',
            tasks: [
              { id: 't-13-2-1-1', title: 'ER Diagrams, Cardinalities & Relational Algebra (Selection, Projection, Joins)', tags: ['DBMS'] },
              { id: 't-13-2-1-2', title: 'Database Normalization: 1NF, 2NF, 3NF & Boyce-Codd Normal Form (BCNF)', tags: ['Normalization'] },
              { id: 't-13-2-1-3', title: 'ACID Guarantees, Isolation Levels & Concurrency Control (2PL, OCC)', tags: ['Transactions'] },
              { id: 't-13-2-1-4', title: 'B-Trees / B+ Trees Indexing & Cost-based Query Optimization', tags: ['Indexing'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mod-14',
    moduleNumber: 14,
    title: 'Production Capstone Products',
    subtitle: 'Forge Cursor-style AI Code Editor, ChatGPT Context Memory/Vision Engine, Lovable AI Web Generator',
    iconName: 'Rocket',
    badge: 'Capstone Engineering',
    estimatedHours: 90,
    sections: [
      {
        id: 'sec-14-1',
        title: 'Project 1 — Forge: Production AI Code Editor (Cursor-Style)',
        topics: [
          {
            id: 'top-14-1-1',
            title: 'Monaco, Agentic Loops & Diff View',
            tasks: [
              { id: 't-14-1-1-1', title: 'Account & Workspace Engine with Monaco Code Editor & Dynamic File Tree', tags: ['Forge Capstone'] },
              { id: 't-14-1-1-2', title: 'AI Chat Sidebar with streaming context engine & token budgeting indicator', tags: ['Forge Capstone'] },
              { id: 't-14-1-1-3', title: 'Inline AI Edits with visual Diff view (Accept/Reject controls)', tags: ['Forge Capstone'] },
              { id: 't-14-1-1-4', title: 'Agentic Mode: Step-by-step tool execution loop for multi-file edits', tags: ['Forge Capstone'] },
            ],
          },
        ],
      },
      {
        id: 'sec-14-2',
        title: 'Project 2 — ChatGPT: Intelligent Context & Memory System',
        topics: [
          {
            id: 'top-14-2-1',
            title: 'Memory Vectors, Vision OCR & Web Search',
            tasks: [
              { id: 't-14-2-1-1', title: 'Long-term user fact extraction & vector database memory persistence engine', tags: ['ChatGPT Capstone'] },
              { id: 't-14-2-1-2', title: 'Multimodal Vision Analysis & OCR for diagrams and code snippets', tags: ['ChatGPT Capstone'] },
              { id: 't-14-2-1-3', title: 'Real-Time Web Search Tool integration with markdown source citations', tags: ['ChatGPT Capstone'] },
            ],
          },
        ],
      },
      {
        id: 'sec-14-3',
        title: 'Project 3 — Lovable AI & Pixxo: AI App Generation & Asset Engine',
        topics: [
          {
            id: 'top-14-3-1',
            title: 'Prompt-to-Web Sandbox & Media Transformations',
            tasks: [
              { id: 't-14-3-1-1', title: 'Prompt-to-web-app generation workflow with live sandbox preview rendering', tags: ['Lovable Capstone'] },
              { id: 't-14-3-1-2', title: 'Pixxo Cloud Media Engine: URL dynamic transformations & watermarking', tags: ['Pixxo Capstone'] },
            ],
          },
        ],
      },
    ],
  },
];
