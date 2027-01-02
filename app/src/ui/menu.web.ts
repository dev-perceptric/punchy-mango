import type { MenuItem } from './menu';

// Only for looking at screens in a browser, which has no menu of the iPhone's. It looks a little like it.
export function openMenu(items: MenuItem[], title?: string) {
  const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const back = document.createElement('div');
  back.style.cssText = 'position:fixed;inset:0;z-index:99;background:color-mix(in srgb,black 25%,transparent);display:flex;flex-direction:column;justify-content:flex-end;padding:0 10px 34px;gap:8px;font:400 19px system-ui';
  const box = document.createElement('div');
  const look = `border-radius:16px;overflow:hidden;background:${isDark ? 'black' : 'white'};background:light-dark(white,rgb(44 44 46));color-scheme:${isDark ? 'dark' : 'light'};color:${isDark ? 'white' : 'black'}`;
  box.style.cssText = look;
  const add = (to: HTMLElement, words: string, onPress: () => void, more = '') => {
    const button = document.createElement('button');
    button.textContent = words;
    button.style.cssText = `all:unset;box-sizing:border-box;display:block;width:100%;padding:17px;text-align:center;cursor:pointer;border-top:1px solid color-mix(in srgb,gray 30%,transparent);${more}`;
    button.onclick = () => { back.remove(); onPress(); };
    to.append(button);
  };
  if (title) {
    const about = document.createElement('div');
    about.textContent = title;
    about.style.cssText = 'padding:13px;text-align:center;font-size:14px;color:gray';
    box.append(about);
  }
  items.forEach((item) => add(box, item.title, item.onPress, item.danger ? 'color:crimson' : ''));
  const cancel = document.createElement('div');
  cancel.style.cssText = look;
  add(cancel, 'Cancel', () => {}, 'font-weight:600');
  back.append(box, cancel);
  back.onclick = (event) => { if (event.target === back) back.remove(); };
  document.body.append(back);
}
