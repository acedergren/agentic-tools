"""Build a T3 draft link offline from thread.link and a prompt on stdin."""

import re
import sys
from urllib.parse import quote, unquote


def draft_link(link, prompt):
    markdown = re.fullmatch(r"\[.*\]\((t3-thread://[^()]+)\)", link)
    if markdown:
        link = markdown.group(1)
    match = re.fullmatch(r"t3-thread://v2/([\w.-]+)/([\w.:%-]+)", link, re.ASCII)
    if not match:
        raise ValueError("Expected a T3 thread link.")
    environment, thread = (unquote(part, errors="strict") for part in match.groups())
    for part in (environment, thread):
        if not re.fullmatch(r"[A-Za-z0-9_-][A-Za-z0-9_.:-]*", part):
            raise ValueError("Invalid environment or thread.")
    if not prompt.strip() or len(prompt.encode("utf-16-le")) > 16000:
        raise ValueError("Provide a prompt of up to 8,000 characters.")
    url = f"https://app.t3.codes/{quote(environment, safe='')}/{quote(thread, safe='')}"
    return f"[Open draft in T3]({url}?prompt={quote(prompt, safe='')})"


if __name__ == "__main__":
    try:
        print(draft_link(sys.stdin.readline().strip(), sys.stdin.read().strip()))
    except ValueError as error:
        sys.exit(str(error))
