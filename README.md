
## 🪷 **RUVA — India’s First AI Fashion Stylist**

**Style Your Soul with AI Intelligence**

RUVA is an India-first AI-powered personal stylist that blends cultural fashion wisdom with modern machine learning.
From sarees to streetwear, AR try-ons to smart wardrobes — RUVA brings the future of Indian fashion to everyone.

🔗 **Live Demo:** [https://airuva.vercel.app/](https://airuva.vercel.app/)
🧠 Built with **Next.js, TypeScript, Tailwind, AI Models, and AR styling tech**

---

## 🌸 **Table of Contents**

* [About RUVA](#about-ruva)
* [Features](#features)
* [Tech Stack](#tech-stack)
* [Project Structure](#project-structure)
* [Installation](#installation)
* [Environment Variables](#environment-variables)
* [Running Locally](#running-locally)
* [Build & Deployment](#build--deployment)
* [Screenshots](#screenshots)
* [Future Roadmap](#future-roadmap)
* [Contributing](#contributing)
* [License](#license)

---

## 🪷 **About RUVA**

RUVA is an intelligent styling companion built for the diverse and vibrant world of Indian fashion.
The app provides **personalized outfit recommendations, virtual try-on AR previews, and smart wardrobe management** — powered entirely by advanced AI models.

Whether you're dressing for a festival, a wedding, or a casual day out — RUVA helps you look your best.

---

## ✨ **Core Features**

### 👗 **AI-Powered Styling**

* Outfit suggestions based on body type, skin tone & preferences
* Occasion-aware looks (festivals, weddings, office, casual)
* Trend detection based on regional styles

### 🧕 **Virtual Try-On (AR)**

* Try sarees, kurtas, lehengas, western wear via AR
* Realistic fabric drape simulation
* Skin-tone adaptive lighting

### 🧳 **Smart Wardrobe**

* Upload & organize your outfits
* AI auto-tags clothes
* Smart outfit pairing suggestions
* Analytics: “Most worn”, “Unworn”, festive picks

### 🇮🇳 **India-First Design**

* Multilingual support
* Festive mode (Diwali, Pongal, Holi, Eid, etc.)
* Region-based fashion recommendations

---

## 🧰 **Tech Stack**

| Category             | Tools                                                |
| -------------------- | ---------------------------------------------------- |
| **Frontend**         | Next.js • TypeScript • React Server Components       |
| **Styling**          | Tailwind CSS • Styled Components (if used)           |
| **AI/ML**            | Custom Vision Models • Style Prediction Models       |
| **AR/3D**            | WebAR APIs / Custom Try-On System                    |
| **Deployment**       | Vercel                                               |
| **State Management** | Zustand / Context API (based on your repo structure) |

---

## 📁 **Project Structure**

```
airuva/
│
├── app/                 # Pages & routes
├── components/          # UI components
├── hooks/               # Custom hooks
├── lib/                 # Utilities & helpers
├── public/              # Assets, images
├── styles/              # Global styles
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

---

## ⚙️ **Installation**

```bash
git clone https://github.com/vallabhatech/airuva.git
cd airuva
npm install
# or
pnpm install
```

---

## 🔑 **Environment Variables**

Create a `.env.local` file in the root:

```
NEXT_PUBLIC_API_URL=<Your API Endpoint>
AI_MODEL_KEY=<Optional if using custom AI>
CLOUD_STORAGE=<Image storage key>
AR_SERVICE_KEY=<If using AR/Try-On API>
```

*(Add only the variables your project actually uses)*

---

## 🏃 **Running Locally**

Start the development server:

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```

---

## 🚀 **Build & Deployment**

To create a production build:

```bash
npm run build
npm start
```

Deploy on **Vercel**:

```bash
vercel
```

The app is already live at:
🔗 [https://airuva.vercel.app/](https://airuva.vercel.app/)

---

## 🖼️ **Screenshots**

> *Add screenshots of your homepage, styling page, virtual try-on, wardrobe, etc.*

Example placeholders:

* 🏠 **Homepage**
* 👗 **AI Styling**
* 🧕 **Virtual Try-On**
* 📊 **Smart Wardrobe**

---

## 🛣️ **Future Roadmap**

* [ ] Add voice-based styling assistant
* [ ] Add men’s traditional wear AR
* [ ] Add personal stylist chat
* [ ] Add shopping integration with Indian boutiques
* [ ] Skin-tone auto-detection from selfie
* [ ] Regional-language content expansion

---

## 🤝 **Contributing**

Contributions are welcome!
Feel free to open issues or pull requests.

---

## 📜 **License**

MIT License © 2024 RUVA
Built with ❤️ in India.

