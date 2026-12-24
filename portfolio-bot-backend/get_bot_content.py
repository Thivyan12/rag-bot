import time
from fastapi import HTTPException
from google.genai import types

def generate_gemini_content_with_retry(
    gemini_client,
    model_name,
    contents,
    system_instruction,
    temperature,
    max_retries=3
):
    for attempt in range(max_retries):
        try:
            response = gemini_client.models.generate_content(
                model=model_name,
                contents=contents,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    temperature=temperature
                )
            )
            return response.text.strip()

        except Exception as e:
            error_msg = str(e).upper()

            if "429" in error_msg or "RESOURCE_EXHAUSTED" in error_msg:
                wait_time = 14
                print(
                    f"[GEMINI WARNING] Quota Exceeded ({attempt+1}/{max_retries})"
                )
                time.sleep(wait_time)

            elif "503" in error_msg or "UNAVAILABLE" in error_msg:
                wait_time = (attempt + 1) * 2
                time.sleep(wait_time)

            else:
                raise e

    raise HTTPException(
        status_code=429,
        detail="Rate limit exceeded. Please try again."
    )