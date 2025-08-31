Smart Recipe Generator

Smart Recipe Generator is a web application powered by generative AI that creates personalized recipes based on the ingredients you already have. Just snap a picture of your ingredients, and the app will identify them and generate a unique recipe tailored to your needs.

🚀 How It Works

Upload an Image – Take or upload a photo of your ingredients (from your fridge, kitchen counter, etc.).

AI Ingredient Detection – A vision-language model analyzes the image and extracts a list of recognizable ingredients.

Choose Dietary Preferences – Optionally filter results with dietary tags like Vegetarian, Vegan, Gluten-Free, etc.

Recipe Generation – Using the ingredients and preferences, the AI generates:

A creative recipe name

A detailed ingredient list

Step-by-step cooking instructions

View & Rate – The generated recipe is displayed in a clean, readable format. Users can rate recipes, and ratings are saved locally in the browser for future reference.

✨ Key Features

Image-to-Ingredient Recognition – AI automatically detects food items from uploaded photos.

Custom Recipe Creation – Generates unique recipes customized to available ingredients and dietary preferences.

Modern UI – Responsive and interactive interface built with Next.js and ShadCN UI.

Recipe Rating System – Users can rate recipes, with ratings stored in local storage for persistence.

🛠 Tech Stack

Framework: Next.js (App Router)

UI: React + Tailwind CSS + ShadCN UI

AI Models: Google Gemini (via Firebase Genkit)

Icons: Lucide React

⚡ Getting Started

To run the project locally, ensure you have Node.js and npm installed. A valid Google AI API key is required.

1. Clone the Repository
git clone https://github.com/your-username/smart-recipe-generator.git
cd smart-recipe-generator

2. Install Dependencies
npm install

3. Configure Environment Variables

Create a .env file in the project root and add your API key:

GEMINI_API_KEY=your_google_ai_api_key_here

4. Run the Development Server
npm run dev


This will start the application at: http://localhost:9002

Open the link in your browser to explore the Smart Recipe Generator 🎉
