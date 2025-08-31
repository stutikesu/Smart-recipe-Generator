# SmartRecipe: AI-Powered Recipe Generator

This is a Next.js application that helps users discover new recipes based on the ingredients they have on hand. It leverages the power of Google's Gemini models through Genkit to provide intelligent recipe suggestions and to detect ingredients from an uploaded image.

## Features

- **Ingredient-Based Recipe Suggestions**: Enter a list of ingredients you have, and the AI will generate a list of creative recipes you can make.
- **Image-to-Ingredient Detection**: Simply upload a photo of your ingredients, and the AI will automatically identify them and populate the ingredients list for you.
- **Dietary Preferences**: Filter recipe suggestions based on dietary needs like vegetarian, vegan, or gluten-free.
- **Responsive Design**: A clean, modern, and responsive user interface built with ShadCN UI and Tailwind CSS.

## Technical Approach

The application is built with a modern web stack, focusing on a great developer and user experience.

- **Frontend**:
  - **Next.js**: The application uses the Next.js App Router for server-centric routing and rendering.
  - **React & TypeScript**: The UI is built with React components written in TypeScript for type safety and maintainability.
  - **ShadCN UI & Tailwind CSS**: Components are styled using the highly-customizable ShadCN UI library, which is built on top of Tailwind CSS.
  - **Client-Side State Management**: React hooks (`useState`) are used for managing the application's state, such as the list of recipes, loading states, and form inputs.

- **Backend (AI Functionality)**:
  - **Genkit**: All AI-powered features are implemented using Genkit, a framework for building production-ready AI applications.
  - **Google AI (Gemini)**: The application leverages the Gemini family of models for its core AI capabilities:
    - `gemini-pro-vision`: Used in the `detectIngredientsFromImage` flow to analyze user-uploaded images and return a list of identified ingredients.
    - `gemini-pro`: Used in the `generateRecipesFromIngredients` flow to take the list of ingredients and dietary preferences to generate relevant and creative recipe ideas.
  - **Server Actions**: The Next.js frontend communicates with the Genkit flows through Server Actions, providing a seamless and secure way to call server-side logic from client components without creating separate API endpoints.

## How to Run This Project

To get this project up and running on your local machine, follow these steps.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or higher)
- `npm` or your preferred package manager
- A Google AI API Key. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).

### 1. Clone the Repository

First, clone the project repository to your local machine.

### 2. Install Dependencies

Navigate into the project directory and install the required packages.

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root of the project. This file will hold your API key. Add your Google AI API key to it:

```
GEMINI_API_KEY=YOUR_API_KEY_HERE
```

### 4. Run the Development Server

Now you can start the Next.js development server.

```bash
npm run dev
```

The application will be running at `http://localhost:9002`.

### 5. (Optional) Run the Genkit Inspector

Genkit comes with a developer UI that allows you to inspect and debug your AI flows. To run it, open a new terminal window and run:

```bash
npm run genkit:dev
```

This will start the Genkit inspector, typically at `http://localhost:4000`. You can visit this URL to see a trace of each AI flow as it runs.
