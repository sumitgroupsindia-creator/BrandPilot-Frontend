# BrandPilot Editor Format Draft

This file defines the first draft of BrandPilot's editable poster template format.

## Template JSON

```json
{
  "version": 1,
  "id": "sample-template-001",
  "title": "Festival Business Poster",
  "ratio": "square",
  "canvas": {
    "width": 1080,
    "height": 1080,
    "backgroundColor": "#FFFFFF"
  },
  "assets": {
    "images": [],
    "fonts": [],
    "stickers": []
  },
  "layers": []
}
```

## Layer Types

Supported MVP layer types:

- `image`
- `text`
- `sticker`
- `shape`
- `business_logo`
- `business_text`

## Common Layer Fields

```json
{
  "id": "layer-1",
  "type": "text",
  "x": 100,
  "y": 100,
  "width": 500,
  "height": 120,
  "rotation": 0,
  "opacity": 1,
  "locked": false,
  "visible": true
}
```

## Business Placeholders

Use placeholders to auto-fill user business details:

- `{{business.name}}`
- `{{business.phone}}`
- `{{business.email}}`
- `{{business.website}}`
- `{{business.address}}`
- `{{business.logo}}`

## Export Targets

- Square: 1080 x 1080
- Portrait: 1080 x 1350
- Story: 1080 x 1920
- Landscape: 1920 x 1080
