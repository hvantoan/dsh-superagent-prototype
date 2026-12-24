# Wireframe JSON schema

## Top level

| field | required | description |
| --- | --- | --- |
| `device` | yes | `mobile`, `web`, or `desktop` |
| `title` | no | preview title, default `Wireframe` |
| `screens` | yes | non-empty array of screens |

## Screen

| field | required | description |
| --- | --- | --- |
| `name` | no | label above the device |
| `width`, `height` | no | override the device size in px |
| `background` | no | CSS color, default `#ffffff` |
| `elements` | yes | array of elements, drawn in order |

## Element

Every element needs `type`, `x`, `y`, `w`, `h` (numbers in px, relative to the screen's top-left corner).

| type | extra fields |
| --- | --- |
| `box` | `fill` (`#f3f4f6`), `stroke` (`#9ca3af`), `strokeWidth` (`1`, `0` removes the border), `radius` (`4`), `dashed` (`false`) |
| `text` | `text` (string), `size` (`14`), `weight` (`400`; 100–900 or `"bold"`), `color` (`#111827`), `align` (`left` \| `center` \| `right`), `valign` (`top` \| `middle` \| `bottom`) |
| `button` | `text` (`Button`), `variant` (`primary` \| `secondary`), `size` (`14`), `radius` (`6`) |
| `input` | `placeholder` (or `text`), `size` (`14`), `radius` (`6`) |
| `image` | `label` (optional), `radius` (`4`) — placeholder with a diagonal cross |
| `divider` | `stroke` (`#9ca3af`); `h` is ignored (set `1`) |

Colors accept hex, `rgb()`/`hsl()`, or a CSS keyword.

## Example

```json
{
  "device": "mobile",
  "title": "TaskFlow",
  "screens": [
    {
      "name": "Login",
      "elements": [
        { "type": "box", "x": 0, "y": 0, "w": 390, "h": 844, "fill": "#ffffff", "strokeWidth": 0, "radius": 0 },
        { "type": "text", "x": 24, "y": 80, "w": 342, "h": 36, "text": "TaskFlow", "size": 28, "weight": 700, "align": "center" },
        { "type": "input", "x": 24, "y": 200, "w": 342, "h": 48, "placeholder": "Email" },
        { "type": "button", "x": 24, "y": 280, "w": 342, "h": 48, "text": "Sign in" }
      ]
    }
  ]
}
```
