import '@mcpher/gas-fakes';
import { Exports as unitExports } from '@mcpher/unit';
import is from '@sindresorhus/is';
import { wrapupTest, checkBackend } from './testassist.js';
import { initTests } from './testinit.js';
import { testFixes } from './testfixes.js';

export const testLsnDrive = (pack) => {
  if (!checkBackend('lsn')) return pack;

  const { unit, fixes } =
    pack ||
    (ScriptApp.__platform === 'lsn'
      ? { unit: unitExports.newUnit({ showErrorsOnly: true }), fixes: testFixes }
      : initTests());

  const prevPlatform = ScriptApp.__platform;
  ScriptApp.__platform = 'lsn';

  unit.section('LSN Token and Effective User', (t) => {
    const token = ScriptApp.getOAuthToken();
    t.true(is.nonEmptyString(token), 'ScriptApp.getOAuthToken() should return a token');
    t.is(token.split('.').length, 3, 'LSN token should be a JWT');

    const effectiveUser = Session.getEffectiveUser();
    const activeUser = Session.getActiveUser();
    t.is(effectiveUser.getEmail(), fixes.EMAIL, 'Effective user email should match fixes.EMAIL');
    t.is(effectiveUser.toString(), fixes.EMAIL, 'Effective user toString() should match fixes.EMAIL');
    t.is(activeUser.getEmail(), fixes.EMAIL, 'Active user email should match fixes.EMAIL');
    t.true(is.nonEmptyString(effectiveUser.getName()), 'Effective user name should be non-empty');

    const sourceToken = ScriptApp.__getSourceOAuthToken();
    t.true(is.nonEmptyString(sourceToken), 'ScriptApp.__getSourceOAuthToken() should return a token');
    t.is(sourceToken.split('.').length, 3, 'LSN source token should be a JWT');
  });

  ScriptApp.__platform = prevPlatform;

  if (!pack) {
    unit.report();
  }

  return { unit, fixes };
};

wrapupTest(testLsnDrive, false);
