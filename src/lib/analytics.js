const rawId = process.env.NEXT_PUBLIC_YM_ID || '';
export const YM_ID = /^\d+$/.test(rawId) ? rawId : '';

// Идентификаторы целей. Такие же нужно создать в Метрике: Цели → «JavaScript-событие».
export const GOALS = {
  formSubmit: 'form_submit',
  telegramClick: 'telegram_click',
  pitchOpen: 'pitch_open',
  videoPlay: 'video_play',
  langSwitch: 'lang_switch',
};

// Ставит ту же очередь-заглушку, что и официальный сниппет, чтобы события до загрузки tag.js не терялись.
function getYm() {
  if (!YM_ID || typeof window === 'undefined') return null;
  if (!window.ym) {
    window.ym = function ym() {
      (window.ym.a = window.ym.a || []).push(arguments);
    };
    window.ym.l = Date.now();
  }
  return window.ym;
}

export function reachGoal(goal, params) {
  getYm()?.(Number(YM_ID), 'reachGoal', goal, params);
}

export function trackHit(url, referer) {
  getYm()?.(Number(YM_ID), 'hit', url, { referer });
}
