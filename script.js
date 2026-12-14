// Home page only: drag through a 50-minute session and see what the phone and
// watch do. The colour steps are the app's own (Color.sessionUrgency).
const TOTAL = 50;
const $ = (id) => document.getElementById(id);
const mix = (a, b, t) => a + (b - a) * t;

function urgency(left) {
  const t = left / (TOTAL / 2);
  if (t >= 1) return '#1d9e75';
  const hue = t > 0.6 ? mix(55, 161, (t - 0.6) / 0.4) : t > 0.3 ? mix(30, 55, (t - 0.3) / 0.3) : mix(0, 30, t / 0.3);
  const s = t > 0.6 ? mix(0.85, 0.82, (t - 0.6) / 0.4) : 0.85;
  const v = t > 0.6 ? mix(0.8, 0.62, (t - 0.6) / 0.4) : 0.8;
  const l = v * (1 - s / 2);                       // HSB, as the app has it, to CSS HSL
  return `hsl(${hue} ${((v - l) / Math.min(l, 1 - l)) * 100}% ${l * 100}%)`;
}

// The last thing your wrist told you at this point in the session
function moment(left) {
  if (left === 0) return [3, 'Three taps when time is up'];
  if (left <= 5) return [2, 'Two taps at 5 minutes left'];
  if (left <= TOTAL / 2) return [1, 'One tap at the halfway point'];
  return [1, 'One tap when the session starts'];
}

function show() {
  const left = TOTAL - Number($('scrub').value);
  const [taps, words] = moment(left);
  $('demo').style.setProperty('--now', urgency(left));
  $('left').textContent = left;
  $('unit').textContent = left === 1 ? 'minute left' : 'minutes left';
  $('wrist').textContent = `${left}:00`;
  $('ring').style.strokeDasharray = `${left / TOTAL} 1`;
  $('ring').style.strokeLinecap = left ? 'round' : 'butt';
  $('taps').innerHTML = '<i></i>'.repeat(taps);
  $('words').textContent = words;
  $('scrub').setAttribute('aria-valuetext', `${left} minutes left. ${words}.`);
}
$('scrub').addEventListener('input', show);
show();
