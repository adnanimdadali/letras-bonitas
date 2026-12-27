// Motor de estilos Unicode compartido por el conversor y el abecedario.
const A = 'abcdefghijklmnopqrstuvwxyz';
const U = A.toUpperCase();

const rng = (up, lo, ex = {}, dig) => (s) =>
  [...s].map((c) => {
    if (ex[c]) return ex[c];
    const o = c.charCodeAt(0);
    if (o >= 65 && o <= 90 && up) return String.fromCodePoint(up + o - 65);
    if (o >= 97 && o <= 122 && lo) return String.fromCodePoint(lo + o - 97);
    if (o >= 48 && o <= 57 && dig) return String.fromCodePoint(dig + o - 48);
    return c;
  }).join('');

const tab = (src, dst) => {
  const m = {};
  const d = [...dst];
  [...src].forEach((c, i) => (m[c] = d[i]));
  return (s) => [...s].map((c) => m[c] ?? c).join('');
};

const comb = (mark) => (s) => [...s].map((c) => (c === ' ' ? c : c + mark)).join('');
const join = (sym) => (s) => [...s.replace(/ /g, '')].join(sym);

const scriptEx = { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' };
const frakEx = { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' };
const dblEx = { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' };

const scriptBold = rng(0x1d4d0, 0x1d4ea);
const scriptThin = rng(0x1d49c, 0x1d4b6, scriptEx);
const frakBold = rng(0x1d56c, 0x1d586);
const small = tab(A + U, 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'.repeat(2));
const sup = tab(A + U + '0123456789', 'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ⁰¹²³⁴⁵⁶⁷⁸⁹');
const fancy = tab(A + U, 'αв¢∂єƒgнιנкℓмησρqяѕтυνωχуz'.repeat(2));
const jap = tab(A + U, 'ﾑ乃ᄃりｲｷムんﾉﾌズﾚﾶ刀のｱゐ尺丂ｲひ√Wﾒﾘ乙'.repeat(2));
const flip = tab(A + U + '.,!?¡¿()', 'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz∀ꓭƆᗡƎℲ⅁HIſꓘ˥WNOԀΌᴚS⊥∩ΛMX⅄Z˙\'¡¿!?)(');
const circ = (s) => [...s].map((c) => /[A-Z]/.test(c) ? String.fromCodePoint(0x24b6 + c.charCodeAt(0) - 65)
  : /[a-z]/.test(c) ? String.fromCodePoint(0x24d0 + c.charCodeAt(0) - 97)
  : /[1-9]/.test(c) ? String.fromCodePoint(0x2460 + c.charCodeAt(0) - 49) : c === '0' ? '⓪' : c).join('');
const box = (base) => (s) => [...s.toUpperCase()].map((c) => (/[A-Z]/.test(c) ? String.fromCodePoint(base + c.charCodeAt(0) - 65) : c)).join('');
const paren = (s) => [...s.toLowerCase()].map((c) => (/[a-z]/.test(c) ? String.fromCodePoint(0x249c + c.charCodeAt(0) - 97) : c)).join('');
const wide = (s) => [...s].map((c) => (c === ' ' ? '　' : c >= '!' && c <= '~' ? String.fromCharCode(c.charCodeAt(0) + 0xfee0) : c)).join('');

// [nombre, categoría, función, apto para abecedario]
export const STYLES = [
  ['Cursiva negrita', 'cursivas', scriptBold, true],
  ['Cursiva fina', 'cursivas', scriptThin, true],
  ['Gótica', 'goticas', rng(0x1d504, 0x1d51e, frakEx), true],
  ['Gótica negrita', 'goticas', frakBold, true],
  ['Negrita', 'negritas', rng(0x1d400, 0x1d41a, {}, 0x1d7ce), true],
  ['Negrita sin serif', 'negritas', rng(0x1d5d4, 0x1d5ee, {}, 0x1d7ec), true],
  ['Cursiva elegante', 'elegantes', rng(0x1d434, 0x1d44e, { h: 'ℎ' }), true],
  ['Negrita cursiva', 'negritas', rng(0x1d468, 0x1d482), true],
  ['Sin serif cursiva', 'elegantes', rng(0x1d608, 0x1d622), true],
  ['Sin serif negrita cursiva', 'negritas', rng(0x1d63c, 0x1d656), true],
  ['Doble trazo', 'negritas', rng(0x1d538, 0x1d552, dblEx, 0x1d7d8), true],
  ['Máquina de escribir', 'elegantes', rng(0x1d670, 0x1d68a, {}, 0x1d7f6), true],
  ['Sin serif', 'elegantes', rng(0x1d5a0, 0x1d5ba, {}, 0x1d7e2), true],
  ['Burbuja', 'burbuja', circ, true],
  ['Burbuja negra', 'burbuja', box(0x1f150), true],
  ['Cuadros', 'raras', box(0x1f130), true],
  ['Cuadros negros', 'raras', box(0x1f170), true],
  ['Entre paréntesis', 'raras', paren, true],
  ['Aesthetic espaciada', 'aesthetic', wide, true],
  ['Versalitas', 'pequenas', small, true],
  ['Superíndice', 'pequenas', sup, true],
  ['Espaciada', 'aesthetic', (s) => [...s].join(' '), false],
  ['Fancy', 'raras', fancy, true],
  ['Estilo japonés', 'raras', jap, true],
  ['De cabeza', 'raras', (s) => [...flip(s)].reverse().join(''), false],
  ['Tachada', 'raras', comb('\u0336'), false],
  ['Subrayada', 'raras', comb('\u0332'), false],
  ['Doble subrayado', 'raras', comb('\u0333'), false],
  ['Con diagonal', 'raras', comb('\u0338'), false],
  ['Glitch', 'raras', comb('\u0337\u0334'), false],
  ['Con corazones', 'decoradas', join('♥'), false],
  ['Con estrellas', 'decoradas', join('★'), false],
  ['Con puntitos', 'decoradas', join('・'), false],
  ['Cursiva con destellos', 'decoradas', (s) => '✧･ﾟ: ' + scriptBold(s) + ' :･ﾟ✧', false],
  ['Gótica con cruces', 'decoradas', (s) => '✠ ' + frakBold(s) + ' ✠', false],
  ['Nick gamer', 'decoradas', (s) => '꧁༺' + scriptBold(s) + '༻꧂', false],
  ['Kawaii', 'decoradas', (s) => '(｡♥‿♥｡) ' + scriptThin(s), false],
];

export const FILTERS = [
  ['todos', 'Todos'], ['cursivas', 'Cursivas'], ['negritas', 'Negritas'], ['goticas', 'Góticas'],
  ['burbuja', 'Burbuja'], ['aesthetic', 'Aesthetic'], ['pequenas', 'Pequeñas'], ['elegantes', 'Elegantes'],
  ['raras', 'Raras'], ['decoradas', 'Decoradas'],
];

let toastTimer;
export function toast(msg = '¡Copiado!') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1400);
}

export async function copyText(text, btn) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
    ta.remove();
  }
  if (ok) {
    toast();
    if (btn && btn.dataset.label !== undefined) {
      btn.textContent = '¡Listo!';
      btn.classList.add('ok');
      setTimeout(() => { btn.textContent = btn.dataset.label; btn.classList.remove('ok'); }, 1200);
    }
  } else {
    toast('Mantén presionado el texto para copiarlo');
  }
}

export const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
