// Illustration plate d’une ado. viewBox de base : 0 0 200 200.
export function avatarArt(kind = 'good', uid = 'av') {
  const blush = kind === 'good' ? 0.35 : kind === 'mid' ? 0.65 : 1;
  const bad = kind === 'bad';
  return '' +
    // cheveux longs à l’arrière
    '<path d="M48 91C45 42 69 20 100 20s55 22 52 71c-1 32 7 55 10 79-4 15-22 20-34 12H72c-12 8-30 3-34-12 4-24 11-47 10-79z" fill="#d9b566"/>' +
    // chandail à capuchon brun et bretelles roses
    '<path d="M35 200v-12c0-25 24-39 47-43h36c23 4 47 18 47 43v12z" fill="#5e3d2e"/>' +
    '<path d="M72 143c-13 8-12 25 28 34 40-9 41-26 28-34z" fill="#4b3025"/>' +
    '<path d="M53 158c-5 11-7 25-7 42h14c0-20 3-34 8-45zM147 158c5 11 7 25 7 42h-14c0-20-3-34-8-45z" fill="#e9a0b3"/>' +
    '<path d="M87 132h26v25c-7 10-19 10-26 0z" fill="#e8b991"/>' +
    '<path d="M89 166l-2 22M111 166l2 22" stroke="#f3e6d2" stroke-width="3" stroke-linecap="round"/>' +
    // oreilles et visage
    '<ellipse cx="56" cy="98" rx="9" ry="13" fill="#f1c5a0"/><ellipse cx="144" cy="98" rx="9" ry="13" fill="#f1c5a0"/>' +
    '<path d="M57 83c0-34 19-50 43-50s43 16 43 50v20c0 31-21 50-43 50S57 134 57 103z" fill="#f6d3b1"/>' +
    // rougeurs
    '<g class="blush" opacity="' + blush + '"><ellipse cx="73" cy="116" rx="12" ry="7" fill="#e36560"/><ellipse cx="127" cy="116" rx="12" ry="7" fill="#e36560"/>' +
      (kind === 'good' ? '' : '<ellipse cx="100" cy="65" rx="' + (bad ? 18 : 10) + '" ry="' + (bad ? 7 : 4) + '" fill="#e36560" opacity=".7"/>') + '</g>' +
    // frange
    '<path d="M54 103c-7-19-6-43 6-58 10-14 24-21 41-21 34 0 51 24 46 57l-3 25-7-13-3-35c-5 12-17 19-27 16 4-5 5-8 5-11-10 14-25 18-36 15 5-4 7-7 8-10-9 10-17 13-22 14l-3 33z" fill="#ebca82"/>' +
    '<path d="M60 115c-1 23-4 38-9 51M140 115c1 23 4 38 9 51" fill="none" stroke="#ebca82" stroke-width="15" stroke-linecap="round"/>' +
    '<path d="M72 39c15-10 36-12 52-3M66 51c6-7 12-10 17-12" fill="none" stroke="#f7e2ad" stroke-width="4" stroke-linecap="round"/>' +
    // sourcils et yeux
    '<path d="' + (bad ? 'M71 77l17-4M112 73l17 4' : 'M71 76c5-4 11-4 16-1M113 75c5-3 11-3 16 1') + '" fill="none" stroke="#aa7c43" stroke-width="3.2" stroke-linecap="round"/>' +
    '<ellipse cx="80" cy="94" rx="10" ry="11" fill="#fffdf8"/><ellipse cx="120" cy="94" rx="10" ry="11" fill="#fffdf8"/>' +
    '<ellipse cx="80" cy="94.5" rx="6.5" ry="8" fill="#3e86c5"/><ellipse cx="120" cy="94.5" rx="6.5" ry="8" fill="#3e86c5"/>' +
    '<ellipse cx="80" cy="95" rx="3.2" ry="4.8" fill="#302b2c"/><ellipse cx="120" cy="95" rx="3.2" ry="4.8" fill="#302b2c"/>' +
    '<circle cx="82" cy="91.5" r="2" fill="#fff"/><circle cx="122" cy="91.5" r="2" fill="#fff"/>' +
    // lunettes rondes
    '<g fill="#ffffff" fill-opacity=".08" stroke="#604636" stroke-width="3.4"><circle cx="80" cy="94" r="16.5"/><circle cx="120" cy="94" r="16.5"/>' +
    '<path d="M96.5 93c2-3 5-3 7 0M63.5 92l-7-2M136.5 92l7-2" fill="none" stroke-linecap="round"/></g>' +
    '<path d="M100 99c-1 5-3 8-3 10 2 2 5 2 7 0" fill="none" stroke="#d6a17e" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>' +
    (bad
      ? '<path d="M88 136c6-8 18-8 24 0" fill="none" stroke="#593c30" stroke-width="3.8" stroke-linecap="round"/>'
      : kind === 'mid'
        ? '<path d="M90 133c6 3 14 3 20-1" fill="none" stroke="#593c30" stroke-width="3.8" stroke-linecap="round"/>'
        : '<path d="M85 128c9 3 21 3 30 0 0 12-7 17-15 17s-15-5-15-17z" fill="#fffdf8" stroke="#593c30" stroke-width="3.2" stroke-linejoin="round"/>');
}
