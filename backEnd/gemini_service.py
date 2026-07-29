import os
from dotenv import load_dotenv
from google import genai
from PIL import Image

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def analyze_receipt(image_path: str):

    image = Image.open(image_path)

    prompt = """
    You are an AI receipt assistant.

    Read this receipt image and return JSON only.

    Extract:
    - store
    - date
    - total
    - currency
    - items
    - categories

    Example:

    {
      "store": "Costco",
      "total": 50.20,
      "currency": "USD",
      "categories": [
        "Groceries"
      ],
      "items": [
        {
          "name": "Milk",
          "price": 4.20
        }
      ]
    }
    """

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=[
            prompt,
            image
        ]
    )

    return response.text