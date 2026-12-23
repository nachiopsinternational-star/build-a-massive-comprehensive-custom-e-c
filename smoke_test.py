#!/usr/bin/env python3

import requests
import sys

# Base URL of the application
BASE_URL = "http://localhost:3000"

# Test data
TEST_BOOK = {
    "title": "Test Book",
    "author": "Test Author",
    "price": 19.99,
    "stock": 10,
    "description": "This is a test book.",
    "genre": "Test Genre"
}

TEST_USER = {
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
}

# Test functions
def test_homepage():
    response = requests.get(f"{BASE_URL}/api/books")
    assert response.status_code == 200, f"Expected status code 200, got {response.status_code}"
    print("Homepage test passed")

def test_book_creation():
    # Create a new book
    response = requests.post(f"{BASE_URL}/api/books", json=TEST_BOOK)
    assert response.status_code == 201, f"Expected status code 201, got {response.status_code}"
    book_id = response.json()["id"]
    print("Book creation test passed")
    return book_id

def test_user_registration():
    # Register a new user
    response = requests.post(f"{BASE_URL}/api/auth/register", json=TEST_USER)
    assert response.status_code == 201, f"Expected status code 201, got {response.status_code}"
    print("User registration test passed")

# Run tests
test_homepage()
book_id = test_book_creation()
test_user_registration()

print("All smoke tests passed successfully!")
