"""Static check: identify upstream DB definitions missing from the public repo.
Does not connect to any database and must never inspect or contain student data.
"""
import json,re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
js="\n".join(p.read_text() for p in (ROOT/"src").rglob("*.js"))
sql="\n".join(p.read_text() for p in (ROOT/"supabase").glob("*.sql") if "zurueck" not in p.name)
def names(pattern,text):return set(re.findall(pattern,text,flags=re.I))
tables=names(r"""\.from\(\s*["']([^"']+)""",js)
rpcs=names(r"""\.rpc\(\s*["']([^"']+)""",js)
defined_tables=names(r"create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?(\w+)",sql)
defined_rpcs=names(r"create\s+or\s+replace\s+function\s+(?:public\.)?(\w+)",sql)
required_sql_tables={"abschluesse","sicherungen","kampf_kind","kampf_forderung","kampf_regel","kaempfe"}
result={"client_tables":len(tables),"client_rpc":len(rpcs),
        "missing_client_tables":sorted(tables-defined_tables),
        "missing_client_rpc":sorted(rpcs-defined_rpcs),
        "missing_sql_dependency_tables":sorted(required_sql_tables-defined_tables)}
print(json.dumps(result,ensure_ascii=False,indent=2))
# Guard against accidently deploying an incomplete clone as a live system.
if any(result[k] for k in ("missing_client_tables","missing_client_rpc","missing_sql_dependency_tables")):
    raise SystemExit(2)
