---
name: Web Application Testing
description: "Toolkit for interacting with and testing local web applications using Playwright."
tags:
  - Testing
  - Playwright
  - Automation
  - QA
  - Python
---

# Web Application Testing

Toolkit for testing local web applications through native Python Playwright scripts with server lifecycle management.

## Key Components

### Server Management

The `with_server.py` utility manages server startup and lifecycle:

```bash
# Single server
python scripts/with_server.py \
  --server "npm run dev" --port 3000 \
  -- python your_test.py

# Multiple servers
python scripts/with_server.py \
  --server "cd backend && python server.py" --port 3000 \
  --server "cd frontend && npm run dev" --port 5173 \
  -- python your_automation.py
```

## Core Workflow

### Decision Tree Approach

1. **Static HTML?** → Inspect directly
2. **Dynamic App?** → Verify server status, then reconnaissance-then-action

### For Dynamic Applications

**CRITICAL: Wait for JS to execute**

```python
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.goto("http://localhost:3000")
    
    # Wait for JavaScript to fully execute
    page.wait_for_load_state('networkidle')
    
    # Now safe to inspect DOM
    content = page.content()
    browser.close()
```

## Test Patterns

### Basic Page Testing

```python
def test_homepage():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto("http://localhost:3000")
        
        # Check title
        assert "My App" in page.title()
        
        # Check element exists
        assert page.locator("h1").is_visible()
        
        browser.close()
```

### Form Interaction

```python
def test_login_form():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto("http://localhost:3000/login")
        
        # Fill form
        page.fill('input[name="email"]', 'test@example.com')
        page.fill('input[name="password"]', 'password123')
        
        # Submit
        page.click('button[type="submit"]')
        
        # Wait for navigation
        page.wait_for_url("**/dashboard")
        
        browser.close()
```

### API Testing

```python
def test_api_endpoint():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        context = browser.new_context()
        page = context.new_page()
        
        # Intercept API response
        with page.expect_response("**/api/users") as response_info:
            page.goto("http://localhost:3000/users")
        
        response = response_info.value
        assert response.status == 200
        
        browser.close()
```

## Selector Best Practices

**Prefer descriptive selectors:**

```python
# Good - semantic selectors
page.click('text=Submit')
page.click('role=button[name="Login"]')
page.fill('#email-input', 'test@example.com')

# Avoid - brittle selectors
page.click('.btn-primary')  # Class might change
page.click('div > div > button')  # Structure might change
```

## Best Practices

1. **Always close browsers** after execution
2. **Use `sync_playwright()`** for synchronous operations
3. **Wait for network idle** before DOM inspection
4. **Use descriptive selectors** (text=, role=, CSS, IDs)
5. **Handle timeouts gracefully** with try/except
6. **Capture screenshots** on failure for debugging

```python
try:
    page.click('button#submit', timeout=5000)
except TimeoutError:
    page.screenshot(path='error_screenshot.png')
    raise
```
