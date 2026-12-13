import assert from 'node:assert/strict';

export async function checkMultiTeams({ evaluate, wait, click, go, bodyHas, resize, assertFits, pass }) {
  async function create(name) {
    await go('team/create');
    await wait('!!document.querySelector("input[name=name]")');
    await evaluate(`(() => { document.querySelector('input[name=name]').value=${JSON.stringify(name)}; document.querySelector('input[name=coachSelf]').checked=true; document.querySelector('form').requestSubmit(); })()`);
    await wait(bodyHas(name));
    await wait("location.hash.startsWith('#team/view/')");
    return evaluate('location.hash.slice(1).split("/")[2]');
  }
  const first = await create('Varsity Hawks');
  await click('Add Team'); await wait('!!document.querySelector("input[name=name]")');
  assert.equal(await evaluate('document.querySelector("input[name=name]").value'), '');
  const second = await create('JV Hawks');
  assert.notEqual(first, second);
  await click('All My Teams'); await wait(bodyHas('Coach Team Manager'));
  await wait(bodyHas('Varsity Hawks')); await wait(bodyHas('JV Hawks'));
  assert.ok(await evaluate("document.body.textContent.includes('You manage 2 of your 2 teams')"));
  assert.equal(await evaluate("[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()==='Manage Team').length"), 2);
  for (const width of [320, 390, 1440]) { await resize(width, 900); await assertFits('Multiple teams '+width); }
  await go(`team/manage/${second}`); await wait('!!document.querySelector("input[name=name]")');
  assert.equal(await evaluate('document.querySelector("input[name=name]").value'), 'JV Hawks');
  await evaluate("document.querySelector('input[name=name]').value='JV Eagles'; document.querySelector('form').requestSubmit()");
  await wait(bodyHas('JV Eagles')); await wait(bodyHas('Varsity Hawks'));
  await go(`team/view/${first}`); await wait(bodyHas('Varsity Hawks'));
  assert.equal(await evaluate("document.querySelector('.team-header h1').textContent"), 'Varsity Hawks');
  await go(`team/manage/${second}`); await wait('!!document.querySelector("input[name=name]")');
  await click('Delete Team'); await wait('!!document.querySelector("dialog[open]")'); await click('Delete Team Permanently');
  await wait(bodyHas('Coach Team Manager')); assert.equal(await evaluate("document.body.textContent.includes('JV Eagles')"), false);
  await wait(bodyHas('Varsity Hawks'));
  await go(`team/view/${second}`); await wait(bodyHas('Team unavailable'));
  await click('All My Teams'); await wait(bodyHas('Varsity Hawks'));
  await go('team/join'); await wait('!!document.querySelector("input[name=code]")'); await click('Cancel');
  await wait(bodyHas('Coach Team Manager'));
  await resize(390, 844);
  pass('Multiple teams can be created, listed, managed and deleted independently; stale team links are safe; manager fits mobile');
}
