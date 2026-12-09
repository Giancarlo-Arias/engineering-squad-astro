from pathlib import Path
import yaml
import subprocess
import tempfile
import json

root = Path(__file__).resolve().parent.parent
for path in (root / ".github/workflows").glob("*.yml"):
    yaml.safe_load(path.read_text(encoding="utf8"))
for path in (root / "plugins/engineering-squad-astro/skills/adopt/templates/github").glob("*.yml"):
    yaml.safe_load(path.read_text(encoding="utf8"))
script = (root / "plugins/engineering-squad-astro/harness/adopt.mjs").as_uri()
source = "import {ci} from " + json.dumps(script) + "; console.log(ci({components:[{name:'web',path:'.',stack:'astro',packageManager:'npm',nodeVersion:'24'}]}));"
output = subprocess.check_output(["node", "--input-type=module", "-e", source], text=True)
workflow = yaml.safe_load(output)
assert "ci-web" in workflow["jobs"]
assert workflow[True]["pull_request"]["branches"] == ["main"]
assert workflow[True]["push"]["branches"] == ["main"]
assert "workflow_dispatch" in workflow[True]
review_source = "import {claudeReview} from " + json.dumps(script) + "; console.log(claudeReview({baseBranch:'master',language:'Español'}));"
review = yaml.safe_load(subprocess.check_output(["node", "--input-type=module", "-e", review_source], text=True))
assert review[True]["pull_request"]["branches"] == ["master"]
assert "claude-review" in review["jobs"]
assert "verify.mjs --setup --component web" in output
print("Workflow YAML and generated CI passed")
