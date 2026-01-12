# Discord Activity Card

A customizable SVG generator for GitHub READMEs that displays live Discord activity. It uses Lanyard for real-time updates and allows you to customize the card directly through the web.

> [!IMPORTANT]
> You must be in the [Lanyard Discord Server](https://discord.gg/lanyard) for the API to access your activity.

## Preview
| Progress Bar | Elapsed Time |
| :--- | :--- |
| ![Spotify Preview](https://discord-activity-card.vercel.app/api/status/demo?type=spotify) | ![Game Preview](https://discord-activity-card.vercel.app/api/status/demo?type=game) |

> The display automatically adjusts based on the activity. A progress bar is used for Spotify or activities with an `end` timestamp, while elapsed time `HH:MM:SS` is used for games or activities that only provide a `start` timestamp.

## Features

- **Fully Customizable:** Change every color (background, border, text, progress bars, etc.).
- **Profile Layout:** Optionally displays avatar and profile decorations.

## Getting Started

### 1. Get your Discord User ID
- Open **Discord Settings** > **Advanced** and enable **Developer Mode**.
- Right-click your profile icon or name and select **Copy User ID**.

### 2. Create and Customize your Card
> **Configure your card here: [discord-activity-card](https://discord-activity-card.vercel.app)**
- **Enter your ID:** Paste your Discord User ID into the input field.
- **Customize:** Adjust colors and toggle profile settings.
- **Add to README:** Click the `COPY MARKDOWN CODE` button and paste it into your GitHub README.

### Markdown Example

```markdown
[![Discord Activity Card](https://discord-activity-card.vercel.app/api/status/786163564205047839?small_image=true)](https://discord.com/users/786163564205047839)
```

<details>
<summary><strong>Advanced URL Parameters</strong></summary>

### Customization Options

| Parameter | Default | Description |
| :--- | :--- | :--- |
| `profile` | `false` | Show your Discord Avatar. |
| `decoration` | `false` | Show your Avatar Decoration (requires `profile=true`). |
| `small_image` | `true` | Show the small activity icon (bottom right of large image). |
| `name_type` | `username` | Display `username` or `display` (Display Name). |
| `hide_ids` | `[]` | Comma separated list of App IDs or names (e.g., `Spotify`) to ignore. |

### Color Options

> Colors should be provided as **Hex codes without the `#`**.

| Parameter | Default | Description |
| :--- | :--- | :--- |
| `bg` | `141414` | Card background color. |
| `border` | `27272a` | Card border color. |
| `title` | `ffffff` | Activity name color (e.g., "Spotify"). |
| `name_color` | `ffffff` | Username color (if Profile is enabled). |
| `text` | `b0b0b0` | Details/State text color. |
| `time` | `b0b0b0` | Timer/Timestamp text color. |
| `bar_bg` | `424242` | Progress bar background color. |
| `bar_fg` | `ffffff` | Progress bar fill color. |

### Example URL

```
https://discord-activity-card.vercel.app/api/status/786163564205047839?profile=true&decoration=true&small_image=true&name_type=display
```

</details>

## Credits

- [Lanyard](https://github.com/phineas/lanyard) for fetching live Discord activity.
- [dstn.to](https://gist.github.com/dustinrouillard/04be36180ed80db144a4857408478854) for the Application Icon fallback.