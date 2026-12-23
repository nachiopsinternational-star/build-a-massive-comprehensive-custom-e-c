import subprocess
import sys
import os

def run_command(cmd, cwd=None):
    print(f"Running: {cmd} in {cwd or os.getcwd()}")
    result = subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True)
    if result.stdout:
        print(result.stdout)
    if result.stderr:
        print(result.stderr, file=sys.stderr)
    return result.returncode

def main():
    # Run backend tests
    backend_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'backend')
    if not os.path.exists(backend_dir):
        print("Backend directory not found")
        sys.exit(1)
    
    # Install backend dependencies if needed
    if not os.path.exists(os.path.join(backend_dir, 'node_modules')):
        run_command('npm install', cwd=backend_dir)
    
    # Run backend tests
    backend_result = run_command('npm test', cwd=backend_dir)
    if backend_result != 0:
        print("Backend tests failed")
        sys.exit(backend_result)
    
    # Run frontend tests
    frontend_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'frontend')
    if not os.path.exists(frontend_dir):
        print("Frontend directory not found")
        sys.exit(1)
    
    # Install frontend dependencies if needed
    if not os.path.exists(os.path.join(frontend_dir, 'node_modules')):
        run_command('npm install', cwd=frontend_dir)
    
    # Run frontend tests
    frontend_result = run_command('npm test -- --watchAll=false', cwd=frontend_dir)
    if frontend_result != 0:
        print("Frontend tests failed")
        sys.exit(frontend_result)
    
    print("All smoke tests passed")

if __name__ == '__main__':
    main()
