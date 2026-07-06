$ErrorActionPreference = "Stop"

if (!(Test-Path ".\\ai_module\\.venv\\Scripts\\python.exe")) {
  python -m venv .\\ai_module\\.venv
}

& .\\ai_module\\.venv\\Scripts\\python.exe -m pip install -r .\\ai_module\\requirements.txt
& .\\ai_module\\.venv\\Scripts\\python.exe -m uvicorn main:app --reload --port 8000 --app-dir .\\ai_module
