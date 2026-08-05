# 🚀 @hyperdev.in/kit

A production-ready toolkit for **Node.js** and **Express.js** applications.

Simplify your backend development with powerful utilities for API responses, logging, validation, async error handling, and environment variable management.

---

## ✨ Features

- ✅ **Response Handler** – 11 standardized API response helpers
- ✅ **Logger** – Beautiful colored logs with emojis
- ✅ **Async Handler** – Wrapper for Express async middleware
- ✅ **Validator** – 12+ built-in validation utilities
- ✅ **Environment** – Type-safe environment variable management

---

## 📦 Installation

```bash
npm install @hyperdev.in/kit
```

or

```bash
yarn add @hyperdev.in/kit
```

or

```bash
pnpm add @hyperdev.in/kit
```

---

## 🚀 Quick Start

```javascript
const { response, logger } = require("@hyperdev.in/kit");

// Response Helper
console.log(
  response.success({
    id: 1,
    name: "John",
  })
);

// Logger
logger.success("Package installed successfully!");
```

---

## 📚 Included Utilities

| Utility | Description |
|---------|-------------|
| 📦 Response | Standardized API responses |
| 📝 Logger | Colored console logging |
| ⚡ Async Handler | Express async wrapper |
| ✅ Validator | Common validation helpers |
| 🌍 Environment | Type-safe env management |

---

## 🤝 Contributing

Contributions are welcome!

If you'd like to improve this package, feel free to:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 🙏 Acknowledgments

Built with ❤️ by **HyperDev**

**Lead Developer:** Nitish Prajapati

---

## ⭐ Support

If you find this package useful, please consider giving it a **Star** on GitHub.

It helps the project grow and motivates future updates.

---

Made with ❤️ for the Node.js community.