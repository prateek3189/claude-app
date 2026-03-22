let articles = [
  {
    id: 1,
    title: "JavaScript",
    slug: "javascript",
    summary: "JavaScript is a lightweight, interpreted, object-oriented language with first-class functions, most known as the scripting language for Web pages.",
    content: `JavaScript (often abbreviated as JS) is a programming language and core technology of the World Wide Web, alongside HTML and CSS. As of 2023, 98.7% of websites use JavaScript on the client side for webpage behavior, often incorporating third-party libraries.

## History

JavaScript was created in 1995 by Brendan Eich while he was an engineer at Netscape. It was originally developed under the name Mocha, then renamed to LiveScript, and finally to JavaScript. Despite the similarity in name, JavaScript has very little to do with Java.

## Features

JavaScript is a multi-paradigm language supporting event-driven, functional, and imperative programming styles. It has dynamic typing, prototype-based object-orientation, and first-class functions.

### Key Characteristics

- **Dynamic typing**: Variable types are checked at runtime
- **Prototype-based**: Objects inherit directly from other objects
- **First-class functions**: Functions can be passed as arguments and returned
- **Event-driven**: Supports asynchronous programming with callbacks and promises

## Usage

JavaScript runs in the browser (client-side) and on servers via Node.js. It is used for web development, mobile apps, desktop apps, and more.`,
    categories: ["Programming Languages", "Web Technologies"],
    lastEdited: new Date("2024-01-15").toISOString(),
    views: 1423,
  },
  {
    id: 2,
    title: "React",
    slug: "react",
    summary: "React is a free and open-source front-end JavaScript library for building user interfaces based on components.",
    content: `React (also known as React.js or ReactJS) is a free and open-source front-end JavaScript library for building user interfaces based on components. It is maintained by Meta (formerly Facebook) and a community of individual developers and companies.

## Overview

React can be used to develop single-page, mobile, or server-rendered applications with frameworks like Next.js. Because React is only concerned with the user interface and rendering components to the DOM, React applications often rely on libraries for routing and other client-side functionality.

## History

React was created by Jordan Walke, a software engineer at Facebook, who released an early prototype of React called "FaxJS". It was first deployed on Facebook's News Feed in 2011 and later on Instagram in 2012. It was open-sourced at JSConf US in May 2013.

## Core Concepts

### Components

React code is made of entities called components. Components can be rendered to a particular element in the DOM using the React DOM library.

### JSX

JSX (JavaScript XML) is an extension to the JavaScript language syntax. Similar in appearance to HTML, JSX provides a way to structure component rendering using syntax familiar to many developers.

### Virtual DOM

React creates an in-memory data structure cache, computes the resulting differences, and then updates the browser's displayed DOM efficiently.

## Ecosystem

React has a rich ecosystem including:

- **React Router**: For navigation
- **Redux / Zustand**: For state management
- **Next.js**: For server-side rendering
- **React Native**: For mobile development`,
    categories: ["JavaScript Libraries", "Web Technologies", "Front-end"],
    lastEdited: new Date("2024-02-01").toISOString(),
    views: 2105,
  },
  {
    id: 3,
    title: "Node.js",
    slug: "nodejs",
    summary: "Node.js is a cross-platform, open-source JavaScript runtime environment that can run on Windows, Linux, Unix, macOS, and more.",
    content: `Node.js is a cross-platform, open-source JavaScript runtime environment that can run on Windows, Linux, Unix, macOS, and more. Node.js runs on the V8 JavaScript engine and executes JavaScript code outside a web browser.

## Overview

Node.js lets developers use JavaScript to write command line tools and for server-side scripting. The ability to run JavaScript code on the server is often used to produce dynamic web page content before the page is sent to the user's web browser.

## History

Node.js was written by Ryan Dahl in 2009, about 13 years after the introduction of the first server-side JavaScript environment, Netscape's LiveWire Pro Web. The initial release supported only Linux and macOS.

## Architecture

Node.js uses an event-driven, non-blocking I/O model that makes it lightweight and efficient, perfect for data-intensive real-time applications that run across distributed devices.

### Event Loop

Node.js operates on a single-thread event loop using non-blocking I/O calls, allowing it to support tens of thousands of concurrent connections without incurring the cost of thread context switching.

### NPM

Node Package Manager (npm) is the world's largest software registry. npm consists of:
- The website for discovering packages
- The CLI tool for interacting with npm
- The registry, a large public database of JavaScript code

## Use Cases

- **Web servers and APIs**: Express.js and Fastify
- **Real-time applications**: Chat apps, collaborative tools
- **Command-line tools**: Build tools, scripts
- **Microservices**: Lightweight service architecture`,
    categories: ["JavaScript", "Server-side", "Runtime Environments"],
    lastEdited: new Date("2024-01-28").toISOString(),
    views: 1876,
  },
  {
    id: 4,
    title: "World Wide Web",
    slug: "world-wide-web",
    summary: "The World Wide Web (WWW or simply the Web) is an information system enabling documents and other web resources to be accessed over the Internet.",
    content: `The World Wide Web (WWW or simply the Web) is an information system enabling documents and other web resources to be accessed over the Internet. Documents and downloadable media are made available to the network through web servers and can be accessed by programs such as web browsers.

## Overview

Servers and resources on the World Wide Web are identified and located through character strings called uniform resource locators (URLs). The original and still very common document type is a web page formatted in Hypertext Markup Language (HTML).

## History

English scientist Tim Berners-Lee invented the World Wide Web in 1989 while working at CERN. On 30 April 1993, CERN announced that the World Wide Web would be free to anyone, with no fees due.

## How It Works

### HTTP

The Hypertext Transfer Protocol (HTTP) is the foundation of data communication on the Web. It defines how messages are formatted and transmitted, and what actions web servers and browsers should take in response to various commands.

### HTML

Hypertext Markup Language (HTML) is the standard markup language for creating web pages. HTML describes the structure of a web page semantically and originally included cues for the appearance of the document.

### URLs

A Uniform Resource Locator (URL) is a reference to a web resource that specifies its location on a computer network and a mechanism for retrieving it.

## Impact

The Web has become central to human experience, changing how people communicate, shop, access information, and do business. As of 2022, there are over 1.9 billion websites on the World Wide Web.`,
    categories: ["Internet", "Technology", "History"],
    lastEdited: new Date("2024-01-10").toISOString(),
    views: 3241,
  },
];

let nextId = 5;

function getAllArticles() {
  return articles.map(({ id, title, slug, summary, categories, lastEdited, views }) => ({
    id, title, slug, summary, categories, lastEdited, views,
  }));
}

function getArticleBySlug(slug) {
  return articles.find((a) => a.slug === slug) || null;
}

function getArticleById(id) {
  return articles.find((a) => a.id === id) || null;
}

function searchArticles(query) {
  const q = query.toLowerCase();
  return articles
    .filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q) ||
        a.categories.some((c) => c.toLowerCase().includes(q))
    )
    .map(({ id, title, slug, summary, categories, lastEdited, views }) => ({
      id, title, slug, summary, categories, lastEdited, views,
    }));
}

function createArticle({ title, summary, content, categories }) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
  const article = {
    id: nextId++,
    title,
    slug,
    summary,
    content,
    categories: categories || [],
    lastEdited: new Date().toISOString(),
    views: 0,
  };
  articles.push(article);
  return article;
}

function updateArticle(id, { title, summary, content, categories }) {
  const idx = articles.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  articles[idx] = {
    ...articles[idx],
    title: title ?? articles[idx].title,
    summary: summary ?? articles[idx].summary,
    content: content ?? articles[idx].content,
    categories: categories ?? articles[idx].categories,
    lastEdited: new Date().toISOString(),
  };
  return articles[idx];
}

function deleteArticle(id) {
  const idx = articles.findIndex((a) => a.id === id);
  if (idx === -1) return false;
  articles.splice(idx, 1);
  return true;
}

function incrementViews(slug) {
  const article = articles.find((a) => a.slug === slug);
  if (article) article.views++;
}

module.exports = {
  getAllArticles,
  getArticleBySlug,
  getArticleById,
  searchArticles,
  createArticle,
  updateArticle,
  deleteArticle,
  incrementViews,
};
