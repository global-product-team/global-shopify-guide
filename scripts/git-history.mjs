/**
 * 빌드 전에 Git 기록을 전부 받아 둡니다 (수정일 자동 계산용, src/lib/gitdates.ts).
 * Cloudflare Pages 같은 배포 환경은 최근 커밋만 받아 오는(shallow) 경우가 있어서,
 * 그 상태면 나머지 기록을 받아 옵니다. 로컬이나 Git이 없는 폴더에서는 아무것도 하지 않습니다.
 */
import { execFileSync } from 'node:child_process';
const git = (...a) => execFileSync('git', a, { stdio: 'pipe' }).toString().trim();
try {
  if (git('rev-parse', '--is-shallow-repository') === 'true') {
    console.log('[git-history] 전체 Git 기록을 받아 옵니다…');
    git('fetch', '--unshallow', '--quiet');
  }
} catch {
  console.log('[git-history] Git 기록을 쓸 수 없어 머리말의 updated 값만 사용합니다.');
}
