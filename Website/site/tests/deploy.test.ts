// Tests for scripts/deploy.sh. Each test runs the script in a throwaway git
// repository with a local bare "origin", and with npm, rsync and curl replaced
// by stubs on PATH, so nothing is installed, uploaded or fetched from the network.
import {spawnSync} from 'node:child_process'
import {chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join, resolve} from 'node:path'
import {afterEach, beforeEach, describe, expect, it} from 'vitest'

const script = resolve(__dirname, '../../../scripts/deploy.sh')
const goodEnv = 'DEPLOY_SSH_USER=tester\nDEPLOY_SSH_HOST=host.invalid\nDEPLOY_REMOTE_PATH=~/breakfastinthemorning.com\n'
// Written with \r\n escapes; the curl stub expands them with printf %b.
const okHeaders = 'HTTP/2 200\\r\\ncontent-type: text/html\\r\\nx-robots-tag: noindex, nofollow\\r\\n\\r\\n'

let tmp: string
let repo: string
let stubs: string
let log: string

function git(...args: string[]) {
  const r = spawnSync('git', ['-c', 'commit.gpgsign=false', '-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', ...args], {cwd: repo, encoding: 'utf8'})
  if (r.status !== 0) throw new Error(`git ${args.join(' ')}: ${r.stderr}`)
  return r.stdout.trim()
}

function stub(name: string, body: string) {
  const file = join(stubs, name)
  writeFileSync(file, `#!/usr/bin/env bash\necho "${name} $*" >> "${log}"\n${body}\n`)
  chmodSync(file, 0o755)
}

function run(opts: {input?: string; env?: Record<string, string>} = {}) {
  const env: Record<string, string | undefined> = {...process.env, PATH: `${stubs}:${process.env.PATH}`, ...opts.env}
  if (!opts.env || !('SITE_INDEXING' in opts.env)) delete env.SITE_INDEXING
  const r = spawnSync('bash', [join(repo, 'scripts/deploy.sh')], {cwd: repo, encoding: 'utf8', input: opts.input ?? '', env})
  return {status: r.status, out: r.stdout + r.stderr, calls: existsSync(log) ? readFileSync(log, 'utf8') : ''}
}

function writeDist(htaccess = true) {
  const dist = join(repo, 'Website/site/dist')
  mkdirSync(dist, {recursive: true})
  writeFileSync(join(dist, 'index.html'), '<!doctype html>')
  if (htaccess) writeFileSync(join(dist, '.htaccess'), 'Header always set X-Robots-Tag "noindex, nofollow"\n')
  mkdirSync(join(repo, 'Website/site/dist-indexing'), {recursive: true})
}

beforeEach(() => {
  tmp = mkdtempSync(join(tmpdir(), 'deploy-test-'))
  repo = join(tmp, 'repo')
  stubs = join(tmp, 'stubs')
  log = join(tmp, 'calls.log')
  mkdirSync(join(repo, 'scripts'), {recursive: true})
  mkdirSync(join(repo, 'Website/site'), {recursive: true})
  mkdirSync(stubs)
  copyFileSync(script, join(repo, 'scripts/deploy.sh'))
  writeFileSync(join(repo, 'Website/site/package.json'), '{}\n')
  writeFileSync(join(repo, '.gitignore'), 'dist/\ndist-indexing/\n.deploy.env\n')
  spawnSync('git', ['init', '-q', join(tmp, 'origin.git'), '--bare'])
  git('init', '-q')
  git('symbolic-ref', 'HEAD', 'refs/heads/main')
  git('add', '.')
  git('commit', '-q', '-m', 'init')
  git('remote', 'add', 'origin', join(tmp, 'origin.git'))
  git('push', '-q', 'origin', 'main')
  stub('npm', 'if [ "$*" = "${STUB_NPM_FAIL:-}" ]; then exit 1; fi')
  stub('rsync', '')
  stub('curl', `printf '%b' "\${STUB_CURL_HEADERS:-${okHeaders}}"`)
})

afterEach(() => {
  rmSync(tmp, {recursive: true, force: true})
})

describe('scripts/deploy.sh', () => {
  it('passes bash -n and has --help', () => {
    expect(spawnSync('bash', ['-n', script]).status).toBe(0)
    const r = spawnSync('bash', [script, '--help'], {encoding: 'utf8'})
    expect(r.status).toBe(0)
    expect(r.stdout).toContain('Usage: scripts/deploy.sh')
    expect(r.stdout).toContain('last folder must be the site\'s hostname')
    expect(r.stdout).toContain('Website/site/public/ has ignored or untracked files')
    expect(r.stdout).toContain(".dh-diag file are never deleted")
  })

  it('disables globbing and never passes symlink-copying or --no-OPTION flags to rsync', () => {
    const src = readFileSync(script, 'utf8')
    expect(src).toMatch(/^set -f$/m)
    expect(src).not.toContain('--no-links')
    expect(src).not.toMatch(/rsync_opts=\(-a/)
  })

  it('refuses without .deploy.env', () => {
    const r = run()
    expect(r.status).not.toBe(0)
    expect(r.out).toContain('missing .deploy.env')
    expect(r.calls).toBe('')
  })

  it('refuses the placeholder values from .deploy.env.example', () => {
    copyFileSync(resolve(__dirname, '../../../.deploy.env.example'), join(repo, '.deploy.env'))
    const r = run()
    expect(r.status).not.toBe(0)
    expect(r.out).toContain('placeholder values')
  })

  it('refuses unknown keys and unsafe user or host values', () => {
    for (const env of [`${goodEnv}EXTRA=1\n`, goodEnv.replace('tester', 'te ster'), goodEnv.replace('host.invalid', '-oProxyCommand=x'), goodEnv.replace('tester', 'a;rm')]) {
      writeFileSync(join(repo, '.deploy.env'), env)
      const r = run()
      expect(r.status, env).not.toBe(0)
      expect(r.calls, env).toBe('')
    }
  })

  it('refuses dangerous remote paths', () => {
    for (const p of ['', '/', '//', '~', '~/', '/home', '~/../other', '/home/user/../x', 'relative/dir', '~/a b', '~/./', '/home//x', '$HOME/x',
      '/home/user', '/home/user/', '~/.ssh', '~/Maildir', '~/other-site.com', '~/-rf', '~/.hidden/breakfastinthemorning.com',
      '/breakfastinthemorning.com', '/home/breakfastinthemorning.com', '~/breakfastinthemorning.com/-x']) {
      writeFileSync(join(repo, '.deploy.env'), goodEnv.replace('~/breakfastinthemorning.com', p))
      const r = run()
      expect(r.status, p).not.toBe(0)
      expect(r.out, p).toContain('DEPLOY_REMOTE_PATH')
      expect(r.calls, p).toBe('')
    }
  })

  it('refuses the placeholder remote path ~/example.com', () => {
    writeFileSync(join(repo, '.deploy.env'), goodEnv.replace('~/breakfastinthemorning.com', '~/example.com'))
    const r = run()
    expect(r.status).not.toBe(0)
    expect(r.out).toContain('placeholder ~/example.com')
    expect(r.calls).toBe('')
  })

  it('accepts remote paths ending in the site hostname, case-insensitively', () => {
    const cases: [string, string, string][] = [
      ['~/breakfastinthemorning.com', '', 'breakfastinthemorning.com/'],
      ['~/BreakfastInTheMorning.com/', '', 'BreakfastInTheMorning.com/'],
      ['/home/someone/breakfastinthemorning.com', '', '/home/someone/breakfastinthemorning.com/'],
      ['~/other-site.com', 'DEPLOY_SITE_URL=https://Other-Site.com/\n', 'other-site.com/'],
    ]
    for (const [p, extra, dest] of cases) {
      writeFileSync(join(repo, '.deploy.env'), goodEnv.replace('~/breakfastinthemorning.com', p) + extra)
      writeDist()
      const r = run({input: 'no\n'})
      expect(r.out, p).not.toContain('DEPLOY_REMOTE_PATH')
      expect(r.out, p).toContain('aborted')
      expect(r.calls, p).toContain(`tester@host.invalid:${dest}`)
    }
  })

  it('refuses ignored files in Website/site/public before building or uploading', () => {
    writeFileSync(join(repo, '.deploy.env'), goodEnv)
    writeFileSync(join(repo, '.gitignore'), 'dist/\ndist-indexing/\n.deploy.env\n.env\n')
    mkdirSync(join(repo, 'Website/site/public'), {recursive: true})
    writeFileSync(join(repo, 'Website/site/public/robots.txt'), 'User-agent: *\n')
    git('add', '.')
    git('commit', '-q', '-m', 'public')
    git('push', '-q', 'origin', 'main')
    writeFileSync(join(repo, 'Website/site/public/.env'), 'SECRET=x\n')
    writeDist()
    const r = run({input: 'yes\n'})
    expect(r.status).not.toBe(0)
    expect(r.out).toContain('Website/site/public has ignored or untracked files')
    expect(r.out).toContain('Website/site/public/.env')
    expect(r.calls).toBe('')
  })

  it('refuses when not on main', () => {
    writeFileSync(join(repo, '.deploy.env'), goodEnv)
    git('checkout', '-q', '-b', 'feature')
    const r = run()
    expect(r.status).not.toBe(0)
    expect(r.out).toContain("on 'feature', not main")
    expect(r.calls).toBe('')
  })

  it('refuses with a dirty working tree', () => {
    writeFileSync(join(repo, '.deploy.env'), goodEnv)
    writeFileSync(join(repo, 'untracked.txt'), 'x')
    const r = run()
    expect(r.status).not.toBe(0)
    expect(r.out).toContain('uncommitted or untracked changes')
    expect(r.calls).toBe('')
  })

  it('refuses when main differs from origin/main', () => {
    writeFileSync(join(repo, '.deploy.env'), goodEnv)
    writeFileSync(join(repo, 'new.txt'), 'x')
    git('add', '.')
    git('commit', '-q', '-m', 'local only')
    const r = run()
    expect(r.status).not.toBe(0)
    expect(r.out).toContain('not the same as origin/main')
    expect(r.calls).toBe('')
  })

  it('stops when the type check fails, before any upload', () => {
    writeFileSync(join(repo, '.deploy.env'), goodEnv)
    writeDist()
    const r = run({env: {STUB_NPM_FAIL: 'run check'}})
    expect(r.status).not.toBe(0)
    expect(r.out).toContain('nothing was uploaded')
    expect(r.calls).toBe('npm ci\nnpm run check\n')
  })

  it('refuses without dist/index.html, or without dist/.htaccess while indexing is off', () => {
    writeFileSync(join(repo, '.deploy.env'), goodEnv)
    let r = run()
    expect(r.out).toContain('index.html is missing')
    writeDist(false)
    r = run()
    expect(r.status).not.toBe(0)
    expect(r.out).toContain('.htaccess is missing')
    expect(r.calls).not.toContain('rsync')
  })

  it('aborts after the dry run unless the answer is yes', () => {
    writeFileSync(join(repo, '.deploy.env'), goodEnv)
    writeDist()
    const r = run({input: 'no\n'})
    expect(r.status).not.toBe(0)
    expect(r.out).toContain('aborted')
    const rsyncCalls = r.calls.split('\n').filter((l) => l.startsWith('rsync'))
    expect(rsyncCalls).toHaveLength(1)
    expect(rsyncCalls[0]).toContain('--dry-run')
    expect(r.calls).not.toContain('curl')
  })

  it('uploads only dist/ with --delete, keeps .well-known/ and .dh-diag, and checks the live headers', () => {
    writeFileSync(join(repo, '.deploy.env'), `${goodEnv}DEPLOY_SSH_PORT=2222\n`)
    writeDist()
    const r = run({input: 'yes\n'})
    expect(r.out).toContain('OK: HTTP 200 and X-Robots-Tag: noindex')
    expect(r.out).toContain('(except .well-known/ and .dh-diag)?')
    expect(r.status).toBe(0)
    const rsyncCalls = r.calls.split('\n').filter((l) => l.startsWith('rsync'))
    expect(rsyncCalls).toEqual([
      'rsync -rtvz --delete --exclude=.well-known/ --exclude=/.dh-diag --exclude=.env* --exclude=.DS_Store --exclude=*.map -e ssh -p 2222 --dry-run Website/site/dist/ tester@host.invalid:breakfastinthemorning.com/',
      'rsync -rtvz --delete --exclude=.well-known/ --exclude=/.dh-diag --exclude=.env* --exclude=.DS_Store --exclude=*.map -e ssh -p 2222 Website/site/dist/ tester@host.invalid:breakfastinthemorning.com/',
    ])
    expect(r.calls).not.toContain('dist-indexing')
    expect(r.calls).toContain('curl -sSI --max-time 30 https://breakfastinthemorning.com/')
  })

  it('fails the post-deploy check without a 200 or without the noindex header', () => {
    writeFileSync(join(repo, '.deploy.env'), goodEnv)
    writeDist()
    let r = run({input: 'y\n', env: {STUB_CURL_HEADERS: 'HTTP/1.1 200 Connection established\\r\\n\\r\\nHTTP/2 404\\r\\nx-robots-tag: noindex\\r\\n'}})
    expect(r.status).not.toBe(0)
    expect(r.out).toContain('returned HTTP 404')
    r = run({input: 'y\n', env: {STUB_CURL_HEADERS: 'HTTP/2 200\\r\\ncontent-type: text/html\\r\\n'}})
    expect(r.status).not.toBe(0)
    expect(r.out).toContain('does not send X-Robots-Tag: noindex')
  })

  it('with SITE_INDEXING=true, requires no .htaccess and no noindex header', () => {
    writeFileSync(join(repo, '.deploy.env'), goodEnv)
    writeDist()
    let r = run({input: 'y\n', env: {SITE_INDEXING: 'true'}})
    expect(r.out).toContain('.htaccess exists although SITE_INDEXING is true')
    rmSync(join(repo, 'Website/site/dist/.htaccess'))
    r = run({input: 'y\n', env: {SITE_INDEXING: 'true'}})
    expect(r.status).not.toBe(0)
    expect(r.out).toContain('still sends X-Robots-Tag: noindex')
    r = run({input: 'y\n', env: {SITE_INDEXING: 'true', STUB_CURL_HEADERS: 'HTTP/2 200\\r\\n'}})
    expect(r.out).toContain('no noindex header (SITE_INDEXING is true)')
    expect(r.status).toBe(0)
  })
})
