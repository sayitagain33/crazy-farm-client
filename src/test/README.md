# Tests

This directory contains all test files for the frontend.

## Structure

```
src/test/
├── setup.js              # Test setup and global mocks
├── api/
│   └── request.test.js   # API request tests
├── hooks/
│   └── usePagination.test.js
├── context/
│   └── AuthContext.test.jsx
└── components/
    ├── ToastContext.test.jsx
    ├── Pagination.test.jsx
    └── PlotItem.test.jsx
```

## Setup

Dependencies should already be installed. If not:

```bash
npm install
```

## Running Tests

### Run all tests

```bash
npm test
```

### Run tests in watch mode

```bash
npm run test:watch
```

### Run with UI

```bash
npm run test:ui
```

### Run with coverage

```bash
npm run test:coverage
```

### Run specific test file

```bash
npm test -- src/test/api/request.test.js
```

## Test Commands

- `npm test` - Run tests once
- `npm run test:watch` - Watch mode
- `npm run test:ui` - Open Vitest UI
- `npm run test:coverage` - Generate coverage report

## Writing Tests

### Hook Test Example

```javascript
import { renderHook, act } from '@testing-library/react'
import { useHook } from '@/hooks/useHook'

test('should update state', () => {
  const { result } = renderHook(() => useHook())
  
  act(() => {
    result.current.update()
  })
  
  expect(result.current.value).toBe(expected)
})
```

### Component Test Example

```javascript
import { render, screen } from '@testing-library/react'
import Component from '@/components/Component'

test('should render', () => {
  render(<Component />)
  expect(screen.getByText('Hello')).toBeInTheDocument()
})
```

### API Test Example

```javascript
import { describe, it, expect, vi } from 'vitest'

vi.mock('@/api/request', () => ({
  apiCall: vi.fn()
}))

test('should call API', async () => {
  const { apiCall } = await import('@/api/request')
  apiCall.mockResolvedValue({ data: 'test' })
  
  const result = await apiCall()
  expect(result.data).toBe('test')
})
```

## Coverage

Coverage reports are generated in `coverage/` directory when running with coverage.
Open `coverage/index.html` in browser to view detailed coverage.

## Mocking

Global mocks are configured in `setup.js`:

- `window.matchMedia`
- `localStorage`
- `window.location`
- `fetch`
- CSS modules
