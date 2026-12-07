#!/usr/bin/env python3
"""Inventory editable slide objects in a PowerPoint file."""

import argparse
from collections import Counter
import posixpath
from xml.etree import ElementTree
from zipfile import BadZipFile, ZipFile


def slide_parts(deck):
    """Yield slide XML parts in presentation order."""
    presentation = ElementTree.fromstring(deck.read("ppt/presentation.xml"))
    relationships = ElementTree.fromstring(
        deck.read("ppt/_rels/presentation.xml.rels")
    )
    targets = {item.attrib["Id"]: item.attrib["Target"] for item in relationships}
    for slide in presentation.findall("./{*}sldIdLst/{*}sldId"):
        relationship_id = next(
            value for key, value in slide.attrib.items() if key.endswith("}id")
        )
        target = targets[relationship_id]
        yield posixpath.normpath(posixpath.join("ppt", target)).lstrip("/")


def count_objects(slide):
    """Count native objects, including objects nested inside groups."""
    counts = Counter()
    tree = slide.find("./{*}cSld/{*}spTree")
    if tree is None:
        return counts

    for item in tree.iter():
        kind = item.tag.rsplit("}", 1)[-1]
        if kind in {"pic", "cxnSp", "grpSp"}:
            counts[kind] += 1
        elif kind == "sp":
            text = "".join(
                part.text or "" for part in item.findall("./{*}txBody//{*}t")
            ).strip()
            if text:
                counts["text"] += 1
            elif item.find("./{*}nvSpPr/{*}nvPr/{*}ph") is None:
                counts["shape"] += 1
        elif kind == "graphicFrame":
            counts["graphicFrame"] += 1
    return counts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pptx", help="Path to the saved PowerPoint file")
    args = parser.parse_args()
    try:
        with ZipFile(args.pptx) as deck:
            for number, part in enumerate(slide_parts(deck), start=1):
                slide = ElementTree.fromstring(deck.read(part))
                counts = count_objects(slide)
                print(
                    f"Slide {number} ({posixpath.basename(part)}): "
                    f"{counts['text']} text shapes, {counts['shape']} other shapes, "
                    f"{counts['cxnSp']} connectors, {counts['pic']} pictures, "
                    f"{counts['grpSp']} groups, {counts['graphicFrame']} graphic frames"
                )
                if counts["pic"] and not any(
                    counts[kind] for kind in ("text", "shape", "cxnSp", "graphicFrame")
                ):
                    print("  Picture-only content. Check for a flattened figure.")
    except (BadZipFile, OSError, KeyError, StopIteration, ElementTree.ParseError) as error:
        parser.exit(1, f"Could not inspect the PowerPoint file: {error}\n")


if __name__ == "__main__":
    main()
