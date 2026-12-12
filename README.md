# Too Good To Go Astana — Back End

A marketplace where cafés, bakeries and shops in Astana sell their unsold food at the end of the day
as discounted "surprise bags". This repository is the back end of the project for the course
**Web Technologies 2 (Back End)** at Astana IT University. Assignment 1 is a server written with
Node.js core modules only (`http`, `fs`, `path`), without Express.

## Team

| Name | Group |
|------|-------|
| Yernaz Amangeldin | IT-2507 |
| Meiyrzhan Zhubanazar | IT-2507 |
| Amir Oshanbay | IT-2507 |

## Install and run

Requirements: Node.js 24 or 26 (LTS).

```bash
git clone <repo-url>
cd TooGoodToGo-Backend
npm start
```

Open http://localhost:3000. Stop the server with `Ctrl+C`.
For development, `npm run dev` restarts the server when a file changes (`node --watch`).

No `npm install` is needed: the project uses only built-in Node.js modules.

## Routes

| Method | Path | Response |
|--------|------|----------|
| GET | `/` | Home: project name, description, team, planned features (`views/index.html`) |
| GET | `/about` | About the team and the project (`views/about.html`) |
| GET | `/contact` | Team emails and GitHub links (`views/contact.html`) |
| GET | `/style.css` | Shared stylesheet (`public/style.css`, `text/css`) |
| GET | any other path | 404 page (`views/404.html`) with status 404 |
| not GET | any path | 405 Method Not Allowed |

If a page file cannot be read, the server answers with status 500.
Every request is logged to the console as `METHOD URL`.

## Project structure

```
TooGoodToGo-Backend/
├── public/
│   └── style.css
├── views/
│   ├── index.html
│   ├── about.html
│   ├── contact.html
│   └── 404.html
├── server.js
├── package.json
└── README.md
```

## Use of AI tools

We used Claude (Anthropic) to explain Node.js core modules and HTTP status codes, to review our
routing code and to help write this README. All code was read, tested and adapted by the team,
and each member can explain and change their part.
