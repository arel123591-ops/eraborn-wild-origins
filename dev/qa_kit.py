"""Moved: the one QA bot is ../qa_kit.py. This forwards to it, so old commands never run an outdated copy."""
import os, runpy
runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "qa_kit.py"), run_name="__main__")
