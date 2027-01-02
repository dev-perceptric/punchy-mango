import { change } from '../test/phone';
import { canSpend, partsOf, problemOf, shortOf } from './changeWords';

test('the platform comes off the front, and only a real one', () => {
  expect(partsOf('Meta: Pause the ad “Sale: now”')).toEqual({ platform: 'Meta', words: 'Pause the ad “Sale: now”' });
  expect(partsOf('Note: nothing')).toEqual({ platform: null, words: 'Note: nothing' });
  expect(partsOf('Pause it')).toEqual({ platform: null, words: 'Pause it' });
});

describe('a change that can spend says so', () => {
  test.each([
    ['Meta: Switch on the campaign “Taco night”', true],
    ['Meta: Change the daily budget of “Taste test” from $20.00 to $30.00', true],
    ['Meta: Change the daily budget of “Taste test” from $1,200.00 to $900.00', false],
    ['Meta: Change the daily budget of “from $90.00 to $10.00” from $20.00 to $30.00', true],
    ['Meta: Change the daily budget of “Yen” from ¥3,000 to ¥20,000', true],
    ['Meta: Change the daily budget of “Odd” from some to more', true],
    ['Meta: Pause the ad “Switch on the campaign”', false],
    ['Meta: Make the campaign “Mango”, paused, at $20.00 a day', false],
    ['Meta: Add the ad “Mango”, paused, to “Tacos”', false],
    ['Meta: Make the lead form “Mango”, asking email. It links to https://shop.example', false],
    ['Meta: Send “Mango” to https://shop.example', false],
    ['Meta: Rewrite “Mango”: Hot', false],
    ['Meta: Something this app doesn’t know yet', true],
  ])('%s', (text, spends) => expect(canSpend({ text })).toBe(spends));
  test('the server’s own word comes first', () => {
    expect(canSpend({ text: 'Meta: Pause it', costs: true })).toBe(true);
    expect(canSpend({ text: 'Meta: Switch it on', costs: false })).toBe(false);
  });
});

describe('why it didn’t go', () => {
  const problem = (words: string | null, more = {}) => problemOf(change('a', undefined, { problem: words, ...more }));
  test('the server’s words stay as they are', () => {
    expect(problem('This changed on the ad platform since it was suggested. Look again, then approve it.')).toEqual({ words: 'This changed on the ad platform since it was suggested. Look again, then approve it.' });
    expect(problem(null)).toEqual({ words: '' });
  });
  test('E31: past the daily limit, without the web address', () => {
    expect(problem('That could spend $60.00 a day in Hot sauce, and your limit is $50.00. You can change the limit at https://punchymango.com/ads.')).toEqual({ words: 'That could spend $60.00 a day in Hot sauce, and your limit is $50.00.', fix: 'limit' });
    expect(problem('That could spend $60.00 a day in shop.com, and your limit is $50.00. You can change the limit at https://punchymango.com/ads.')).toEqual({ words: 'That could go past your daily limit.', fix: 'limit' });
  });
  test('E17: an ad account that isn’t there any more', () => {
    expect(problem('No connected ad account has that id. List the ad accounts first.')).toEqual({ words: 'That ad account isn’t connected any more. Connect it again.', fix: 'connect' });
    expect(problem('That ad account isn’t letting us in. Connect it again.')).toMatchObject({ fix: 'connect' });
  });
  test('words with a web address never show', () => {
    expect(problem('Hot sauce isn’t one of the 1 ad account in use on your Free plan. Choose which ones to use at https://punchymango.com/ads.')).toEqual({ words: 'This one can’t be sent right now.' });
    expect(problem('Policy, see www.meta.com/help', { status: 'failed' })).toEqual({ words: 'The ad platform turned it down.' });
    expect(problem('See www.meta.com/help', { status: 'unknown' })).toEqual({ words: 'Check it on Meta.' });
  });
  test('one that may have worked always says where to look', () => expect(problem(null, { status: 'unknown' })).toEqual({ words: 'Check it on Meta.' }));
});

test('a short name for VoiceOver', () => {
  expect(shortOf('Meta: Pause the ad “Old banner”')).toBe('pause the ad Old banner');
  expect(shortOf(`Meta: ${'x'.repeat(3000)}`).length).toBeLessThan(110);
});
