# Type-Safe Config & Validation Helper

This project contains a function `readConfig` this function allows user to pass in dirty objects and it returns a clean readonly version. This was designed with API's in mind and it helps get rid of undefined and null from a property.

### 🌟 Key Features

- **Clean Objects/API:** Reconstruct an object and remove undefined and null from the properties and return a readonly object
- **Usable Utilities:** Export types utilities that can be used independently if the `readConfig` function does not suit your use

### 🛠️ Tech Stack

- **Language:** [Typescript](https://www.typescriptlang.org/)

### 🚀 Getting Started

Follow these steps to set up type-safe config

#### 1. Prerequisites

- [Node.js](https://nodejs.org.ng) (V18 or newer)
- [pnpm](https://pnpm.io/installation)

#### 2. Install Dependencies

install necessary packages.

```bash
pnpm install
```

#### 3. Run the Application

For you to be able to run the programme, you need to create a `playground.ts` file inside the `src` folder and import the function you need from `./index.ts`
After completing the above then proceed to running:

```bash
pnpm run dev
```
