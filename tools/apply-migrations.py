import json, os, sys, pathlib, urllib.request

KEY_PATH = os.environ.get('SAMOT_KEY_FILE', r'D:\Docs\key.txt')
PROJECT = os.environ.get('SUPABASE_PROJECT_REF', 'noskgnbkghuyiremujcl')
MIGRATIONS_DIR = pathlib.Path(__file__).resolve().parents[1] / 'supabase'

def load_token():
    for line in pathlib.Path(KEY_PATH).read_text(encoding='utf-8').splitlines():
        line=line.strip()
        if line.startswith('sbp_'):
            return line.split()[0]
    raise SystemExit('sbp_ token not found in key file')

def run_sql(token, sql):
    url=f'https://api.supabase.com/v1/projects/{PROJECT}/database/query'
    req=urllib.request.Request(url, data=json.dumps({'query':sql}).encode(), method='POST',
        headers={'Authorization': f'Bearer {token}', 'Content-Type':'application/json', 'User-Agent':'samot-migrations'})
    with urllib.request.urlopen(req, timeout=120) as resp:
        return resp.status, resp.read().decode()

def main():
    token = load_token()
    files = sorted(MIGRATIONS_DIR.glob('migration-v*.sql'))
    if not files:
        print('No migrations found in', MIGRATIONS_DIR)
        return
    # apply only selected or all
    only = sys.argv[1:]  # e.g. v31
    for f in files:
        if only and not any(x in f.name for x in only):
            continue
        sql=f.read_text(encoding='utf-8')
        print('Applying', f.name, '...')
        try:
            status, body = run_sql(token, sql)
            print(' OK', status)
        except urllib.error.HTTPError as e:
            body=e.read().decode()
            print(' ERROR', e.code)
            print(body[:800])
            raise SystemExit(1)
    print('Done.')

if __name__ == '__main__':
    main()
