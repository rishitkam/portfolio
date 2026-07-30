#!/usr/bin/env python3
"""Remove the background from a portrait using Apple's Vision framework.

    python3 scripts/cutout.py public/me/original.jpg public/me/cutout.png

Talks to Vision through pyobjc rather than compiled Swift: the Command Line
Tools SDK ships a CoreAudio header that fails to build, and Vision imports it
transitively, so `swift scripts/cutout.swift` dies before it starts. pyobjc
binds the same on-device model at runtime and sidesteps the whole problem.

No model download, no network, no third-party segmentation library.
"""

import sys
from pathlib import Path

try:
    import Quartz
    import Vision
    from Foundation import NSURL
except ModuleNotFoundError:  # pragma: no cover - guidance only
    sys.exit(
        "pyobjc is missing. Install it with:\n"
        "  python3 -m pip install pyobjc-framework-Vision pyobjc-framework-Quartz"
    )


def main() -> int:
    if len(sys.argv) < 3:
        return _fail("usage: cutout.py <input> <output.png>")

    src = Path(sys.argv[1]).resolve()
    dst = Path(sys.argv[2]).resolve()

    if not src.exists():
        return _fail(f"no such file: {src}")

    image = Quartz.CIImage.imageWithContentsOfURL_(
        NSURL.fileURLWithPath_(str(src))
    )
    if image is None:
        return _fail(f"could not read {src}")

    handler = Vision.VNImageRequestHandler.alloc().initWithCIImage_options_(
        image, {}
    )
    request = Vision.VNGenerateForegroundInstanceMaskRequest.alloc().init()

    ok, err = handler.performRequests_error_([request], None)
    if not ok:
        return _fail(f"vision request failed: {err}")

    results = request.results()
    if not results:
        return _fail("no foreground subject found")

    observation = results[0]
    instances = observation.allInstances()
    if not instances:
        return _fail("no foreground subject found")

    # Lift every detected instance so a subject holding something stays whole.
    masked, err = observation.generateMaskedImageOfInstances_fromRequestHandler_croppedToInstancesExtent_error_(
        instances, handler, True, None
    )
    if masked is None:
        return _fail(f"could not generate masked image: {err}")

    ci = Quartz.CIImage.imageWithCVPixelBuffer_(masked)
    context = Quartz.CIContext.context()
    colorspace = Quartz.CGColorSpaceCreateWithName(Quartz.kCGColorSpaceSRGB)

    png = context.PNGRepresentationOfImage_format_colorSpace_options_(
        ci, Quartz.kCIFormatRGBA8, colorspace, {}
    )
    if png is None:
        return _fail("could not encode png")

    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_bytes(bytes(png))

    extent = ci.extent()
    print(
        f"wrote {dst} — {int(extent.size.width)}x{int(extent.size.height)}, "
        f"{len(instances)} instance(s)"
    )
    return 0


def _fail(message: str) -> int:
    print(message, file=sys.stderr)
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
