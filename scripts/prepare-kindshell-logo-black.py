from pathlib import Path
from PIL import Image

source = Path(r"C:\Users\chira\AppData\Local\Temp\codex-clipboard-2c7a65eb-dc3d-484f-8980-5d6a9c2604a1.png")
output = Path("public/kindshell-logo-black.png")
image = Image.open(source).convert("RGB")
width, height = image.size

# Retain the supplied stacked composition while replacing only its white field.
for y in range(height):
    for x in range(width):
        r, g, b = image.getpixel((x, y))
        white = min(r, g, b)
        if white >= 238:
            # Preserve soft anti-aliased edges by fading them into the dark field.
            shade = max(2, 255 - white)
            image.putpixel((x, y), (shade // 3, shade // 2, shade))

# Remove excess canvas while keeping the icon-over-wordmark arrangement intact.
cropped = image.crop((int(width * .18), int(height * .20), int(width * .82), int(height * .78)))
cropped.save(output, quality=94)
