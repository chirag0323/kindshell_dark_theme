from pathlib import Path
from PIL import Image

source = Path(r"C:\Users\chira\AppData\Local\Temp\codex-clipboard-00155d04-55b5-4d95-a59c-d2ca1c6f10c3.jpg")
output = Path("public/kindshell-glass-logo.png")
image = Image.open(source).convert("RGBA")
width, height = image.size

def make_transparent(crop_box):
    cropped = image.crop(crop_box)
    pixels = cropped.load()
    for y in range(cropped.height):
        for x in range(cropped.width):
            r, g, b, _ = pixels[x, y]
            # Remove the original near-white backing while retaining soft edges.
            whiteness = min(r, g, b)
            alpha = 0 if whiteness >= 250 else min(255, max(0, (250 - whiteness) * 9))
            pixels[x, y] = (r, g, b, alpha)
    bounds = cropped.getbbox()
    return cropped.crop(bounds) if bounds else cropped

icon = make_transparent((int(width * .33), int(height * .25), int(width * .69), int(height * .59)))
wordmark = make_transparent((int(width * .20), int(height * .59), int(width * .82), int(height * .71)))

icon_height = 58
icon = icon.resize((round(icon.width * icon_height / icon.height), icon_height), Image.Resampling.LANCZOS)
word_height = 34
wordmark = wordmark.resize((round(wordmark.width * word_height / wordmark.height), word_height), Image.Resampling.LANCZOS)

canvas = Image.new("RGBA", (icon.width + 12 + wordmark.width, 66), (0, 0, 0, 0))
canvas.alpha_composite(icon, (0, 4))
canvas.alpha_composite(wordmark, (icon.width + 12, 16))
canvas.save(output)
