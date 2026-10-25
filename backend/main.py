from fastapi import FastAPI
# from day2 import your_name
import day2
app = FastAPI()
@app.get("/")
def home():
    return {"message": f"Hello, {day2.your_name}! Study Sathi Backend is running!"}