# suggestion_engine_test.py

import os
import google.generativeai as genai
from dotenv import load_dotenv

# --- Securely Load API Key ---
# This line looks for a .env file and loads the variables from it
load_dotenv() 

# This line reads the specific key from the loaded environment variables
GOOGLE_API_KEY = os.getenv("GEMINI_API_KEY")

if not GOOGLE_API_KEY:
    print("🔴 Error: GEMINI_API_KEY not found.")
    print("Please create a .env file and add your key to it.")
    exit()

# Configure the Gemini API
genai.configure(api_key=GOOGLE_API_KEY)


# --- Mock Data Simulation ---
mock_prediction_data = {
  "ticker": "NVDA",
  "current_price": 200.50,
  "predicted_price_5min": 181.95,
  "confidence_score": 0.91,
  "sentiment": "Slightly Negative"
}


# --- Your Core Logic (This part remains the same) ---
def get_suggestion_from_ai(prediction_data: dict):
    prompt = f"""
    You are "BullsAI Insight", an expert financial analyst AI. Your tone is professional and data-driven. 
    You NEVER give definitive financial advice or use words like "guarantee". You only interpret the data provided.

    Based on the following real-time data, generate a concise, one or two-sentence trading insight. Start your response with "BullsAI analysis suggests...".

    Data:
    - Ticker: {prediction_data['ticker']}
    - Current Price: ${prediction_data['current_price']:.2f}
    - Predicted Price in 5 Mins: ${prediction_data['predicted_price_5min']:.2f}
    - Model Confidence: {prediction_data['confidence_score']:.0%}
    - Market Sentiment: {prediction_data['sentiment']}
    """
    
    try:
        print("Sending data to Gemini API...")
        model = genai.GenerativeModel('gemini-1.5-flash-latest')
        response = model.generate_content(prompt)
        return response.text.strip()
    except Exception as e:
        return f"An error occurred: {e}"


# --- Testing Block (This part remains the same) ---
if __name__ == "__main__":
    print("--- Running Standalone Suggestion Engine Test ---")
    generated_suggestion = get_suggestion_from_ai(mock_prediction_data)
    print("\n--- Generated Suggestion ---")
    print(generated_suggestion)
    print("--------------------------\n")