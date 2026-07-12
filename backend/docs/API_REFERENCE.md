# Standard API Reference

## Standard Payload Response
All API routes adhere strictly to a uniform wrapper object:
```json
{
  "success": true,
  "message": "Optional status message",
  "data": { ... } // or [...]
}
```

## Standard Error Response
```json
{
  "success": false,
  "message": "Validation Error",
  "stack": null // Automatically suppressed in NODE_ENV=production
}
```

## Security Middlewares
- **protect**: Checks for a Bearer JWT in the Authorization header.
- **adminOnly**: Rejects the request if `req.user.role !== 'admin'`.

## Core Modules
- `/auth/*`: Login, Signup, Reset Password.
- `/business/*`: CRUD operations for businesses.
- `/services/*`: The catalog.
- `/admin/analytics/*`: Time-series data, aggregations, dashboard widgets.
- `/emails/*` & `/notifications/*`: Multi-channel communication layer.
- `/ai/*`: Human Handoff and LLM interface.
