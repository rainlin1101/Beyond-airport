const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const project = __dirname;
function git(args, cwd = project) {
  return execFileSync('git', args, {cwd, encoding:'utf8'}).trim();
}
for (const args of [['source/validate.cjs'], ['source/build.cjs', '../dist']]) {
  execFileSync(process.execPath, args, {cwd:project, stdio:'inherit'});
}
git(['fetch', 'origin', 'refs/heads/gh-pages']);
const parent = git(['rev-parse', 'FETCH_HEAD']);
const work = fs.mkdtempSync(path.join(os.tmpdir(),'beyond-publish-'));
git(['worktree','add','--detach',work,parent]);
try {
  fs.copyFileSync(path.join(project,'dist','index.html'),path.join(work,'index.html'));
  fs.writeFileSync(path.join(work,'.nojekyll'),'');
  git(['add','--','index.html','.nojekyll'],work);
  if (git(['diff','--cached','--name-only'],work)) {
    git(['commit','-m','Update Beyond the Airport website'],work);
    git(['push','origin','HEAD:refs/heads/gh-pages'],work);
    console.log('gh-pages を更新しました。公開サイトのビルド状況を確認してください。');
  } else {
    console.log('公開ブランチと同じ内容です。');
  }
} finally {
  git(['worktree','remove',work]);
}
