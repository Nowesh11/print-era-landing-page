# Videos

| File | Use |
| --- | --- |
| `print-era-at-work-1080.mp4` | Showreel in the About section ("See us at work"), desktop. H.264, 1920×1080, 30 fps, no audio. |
| `print-era-at-work-720.mp4` | Same, for phones (`max-width: 767px`). |
| `print-era-at-work-poster.jpg` | Poster frame (Golden Buddha & Peacocks), also the VideoObject thumbnail. |

Re-encoded from the client's 4K original (`images/copy_….MOV`, 103 MB, kept out of git because GitHub refuses files over 100 MB):

```bash
ffmpeg -i in.MOV -an -vf "scale=1920:-2,fps=30" -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart print-era-at-work-1080.mp4
ffmpeg -i in.MOV -an -vf "scale=1280:-2,fps=30" -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart print-era-at-work-720.mp4
```

The hero still has no background video (docs/OPEN-ITEMS.md #3).
