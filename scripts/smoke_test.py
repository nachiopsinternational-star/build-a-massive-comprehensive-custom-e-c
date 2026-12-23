import subprocess
import sys
import os

def run_command(command, cwd=None):
    print(f"Running: {command} in {cwd or os.getcwd()}")
    result = subprocess.run(command, shell=True, cwd=cwd, capture_output=True, text=True)
    if result.stdout:
        print(result.stdout)
    if result.stderr:
        print(result.stderr, file=sys.stderr)
    return result.returncode

def main():
    # Run backend tests
    backend_dir = "backend"
    if not os.path.exists(backend_dir):
        print("Backend directory not found")
        sys.exit(1)
    
    # Install dependencies if needed (simplified, assuming installed for smoke test)
    # run_command("npm install", cwd=backend_dir)
    
    backend_result = run_command("npm test", cwd=backend_dir)
    if backend_result != 0:
        print("Backend tests failed")
        sys.exit(1)

    # Run frontend tests
    frontend_dir = "frontend"
    if not os.path.exists(frontend_dir):
        print("Frontend directory not found")
        sys.exit(1)

    # run_command("npm install", cwd=frontend_dir)
    frontend_result = run_command("npm test -- --watchAll=false", cwd=frontend_dir)
    if frontend_result != 0:
        print("Frontend tests failed")
        sys.exit(1)

    print("All smoke tests passed")

if __name__ == "__main__":
    main()
