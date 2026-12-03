// The walkthrough reuses one lab node; these source-topic cues select its visible state.
function guideLab(lab, id, beat, index) {
  if (!lab || !beat) return;
  const heading = String(beat.h || "").toLowerCase();
  const text = String(beat.t || "").replace(/<[^>]+>/g, "").toLowerCase();
  const buttons = [...lab.querySelectorAll('.vcontrols button')];
  const choose = (label) => {
    const button = buttons.find(b => b.textContent.trim().toLowerCase() === label.toLowerCase());
    if (!button) return false;
    button.click();
    lab.dataset.guidedState = label;
    return true;
  };
  const range = (label, value) => {
    const input = [...lab.querySelectorAll('input[type="range"]')].find(x => x.getAttribute('aria-label')?.toLowerCase() === label.toLowerCase());
    if (!input || value < +input.min || value > +input.max) return false;
    input.value = String(value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    lab.dataset.guidedState = `${label}: ${value}`;
    return true;
  };
  const customScene = (body, state) => {
    const scene=lab.querySelector('.vscene');
    if (!scene) return;
    scene.innerHTML=`<svg viewBox="0 0 360 180" role="img" aria-label="${state}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">${body}</svg>`;
    lab.dataset.guidedState=state;
  };
  const caption=(x,y,value,size=13)=>`<text x="${x}" y="${y}" fill="#eee8df" text-anchor="middle" font-size="${size}">${value}</text>`;
  lab.dataset.guidedBeat = String(index);
  if(!lab.dataset.guidedState)lab.dataset.guidedState=buttons.find(b=>b.getAttribute('aria-pressed')==='true')?.textContent.trim() || 'Explore';
  if (id==='pillars' && /three meanings/.test(heading)) {
    choose('Space');
    customScene(`<rect x="8" y="16" width="106" height="128" rx="8" fill="#233d45"/><rect x="126" y="16" width="106" height="128" rx="8" fill="#233d45"/><rect x="244" y="16" width="106" height="128" rx="8" fill="#233d45"/><path d="M28 94V56L65 38L95 57V94L59 112Z M28 56L59 75L95 57M59 75V112" fill="none" stroke="#6bd8c1" stroke-width="2"/><rect x="139" y="50" width="80" height="52" fill="#6bd8c1"/><rect x="259" y="42" width="26" height="60" fill="none" stroke="#f4b24a" stroke-width="3"/><rect x="297" y="63" width="40" height="30" fill="none" stroke="#f4b24a" stroke-width="3"/>${caption(61,162,'Physical scene',12)}${caption(179,162,'Screen image',12)}${caption(297,162,'Screen shape',12)}`, 'Three meanings of space');
    return;
  }
  if (id==='hero' && /story about change|three large stages/.test(heading)) {
    customScene([['Departure','Leave the familiar'],['Initiation','Face challenges'],['Return','Come back changed']].map(([title,detail],i)=>`<rect x="${9+i*118}" y="34" width="106" height="106" rx="10" fill="#233d45" stroke="#f4b24a"/>${caption(62+i*118,76,title,14)}${caption(62+i*118,104,detail,10)}`).join(''), "Campbell's three stages");
    return;
  }
  if (Number.isInteger(beat.labMode) && buttons[beat.labMode]) {
    choose(buttons[beat.labMode].textContent.trim());
    return;
  }
  switch (id) {
    case 'pillars':
      if (/space/.test(heading)) choose('Space');
      else if (/shape/.test(heading)) choose('Shape');
      else if (/light|tone|edges/.test(heading)) choose('Tone');
      else if (/line/.test(heading)) choose('Line');
      else if (/movement/.test(heading)) choose('Movement');
      else if (/rhythm/.test(heading)) choose('Rhythm');
      else if (/color/.test(heading)) choose('Color');
      break;
    case 'contrast-affinity':
      if (/similar|quiet|affinity/.test(heading)) choose('Similar button');
      else if (/difference|change one|contrast|page|cause/.test(heading)) choose('Distinct button');
      break;
    case 'linear-motif':
      if (/mind|closure|imaginary/.test(heading)) {
        choose('Horizontal');
        customScene(`<circle cx="75" cy="130" r="13" fill="#6bd8c1"/><circle cx="180" cy="58" r="13" fill="#6bd8c1"/><circle cx="285" cy="130" r="13" fill="#f4b24a"/><path d="M75 130L180 58L285 130" stroke="#ffffff66" stroke-width="3" stroke-dasharray="6 6" fill="none"/>${caption(180,166,'Your eye connects the separate points')}`, 'Imaginary lines and closure');
      } else if (/tilt|steer|composition|result/.test(heading)) choose('Diagonal');
      else if (/order|rhythm|details|influence|mind|subject/.test(heading)) choose('Horizontal');
      break;
    case 'color': {
      const palettes = [
        [/warm hues/, 5, 82, 50], [/yellow and green/, 55, 82, 54],
        [/blue and purple|telehealth/, 220, 70, 54], [/pink and brown/, 330, 64, 65],
        [/white and black/, 220, 0, 95],
      ];
      const palette = palettes.find(([pattern]) => pattern.test(heading));
      if (palette) {
        range('Hue', palette[1]); range('Saturation', palette[2]); range('Brightness', palette[3]);
        lab.dataset.guidedState = `Hue ${palette[1]}, saturation ${palette[2]}, brightness ${palette[3]}`;
        const groups=[
          [/warm hues/, [['Red','#d94940','Energy / passion'],['Orange','#e99532','Warmth / fun']]],
          [/yellow and green/, [['Yellow','#c8aa26','Joy / attention'],['Green','#2c9f6e','Health / nature']]],
          [/blue and purple/, [['Blue','#3864bc','Trust / calm'],['Purple','#864bac','Luxury / romance']]],
          [/pink and brown/, [['Pink','#c976a7','Optimism / innocence'],['Brown','#805b3a','Earthy / restrained']]],
          [/white and black/, [['White','#e7e7e3','Clean / pure'],['Black','#101114','Luxury / mystery']]],
        ];
        const group=groups.find(([pattern])=>pattern.test(heading));
        if(group) customScene(group[1].map(([name,color,meaning],i)=>`<rect x="${15+i*175}" y="16" width="155" height="100" rx="10" fill="${color}" stroke="#ffffff55"/>${caption(92+i*175,137,name,15)}${caption(92+i*175,160,meaning,12)}`).join(''), 'Swain hue associations');
      } else if (/brightness|finish/.test(heading)) range('Brightness', 78);
      else if (/saturation/.test(heading)) range('Saturation', 12);
      else if (/hue/.test(heading)) range('Hue', 220);
      break;
    }
    case 'color-story':
      if (/neighbor|analogous/.test(heading)) choose('Analogous');
      else if (/opposite|complementary|tension|product|focus/.test(heading)) choose('Complementary');
      else if (/world|whole story|character|scene|transform/.test(heading)) choose('Story shift');
      break;
    case 'movement':
      if (/camera|closer/.test(heading)) choose('Camera push');
      else if (/conflict|problem/.test(heading)) choose('Conflicting');
      else if (/match|affinity|resolution|changed/.test(heading)) choose('Same direction');
      break;
    case 'rhythm':
      if (/tempo|pace|fast/.test(heading)) choose('Fast tempo');
      else if (/break|interrupt/.test(heading)) choose('Broken pattern');
      else if (/repetition|steady|establish|pattern/.test(heading)) choose('Regular pattern');
      break;
    case 'funnel':
      if (/hero|top of/.test(heading)) choose('Hero');
      else if (/first ask/.test(heading)) choose('CTA 1');
      else if (/surprise/.test(heading)) choose('Surprise');
      else if (/picture life/.test(heading)) choose('Use case');
      else if (/finish/.test(heading)) choose('CTA 2');
      else if (/benefit/.test(heading)) choose('Benefits');
      else if (/mission/.test(heading)) choose('Mission');
      break;
    case 'persona': {
      // Each stage answers a different persona-design question, using the worked examples in these beats.
      const panel=(x,y,w,h,title,line)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="#233d45" stroke="#ffffff35"/>${caption(x+w/2,y+24,title,13)}${line?caption(x+w/2,y+45,line,11):''}`;
      const arrow=(x,y,length=35)=>`<path d="M${x} ${y}h${length}m-7-5 7 5-7 5" fill="none" stroke="#f4b24a" stroke-width="2"/>`;
      const face=(x,y,color='#6bd8c1')=>`<circle cx="${x}" cy="${y}" r="10" fill="${color}"/><path d="M${x-15} ${y+29}q0-25 15-25t15 25" fill="${color}"/>`;
      let art='',state='Persona as a useful model';
      if (/who is this for/.test(heading)) {
        state='Real users become a persona';
        art=face(40,58)+face(87,58)+face(134,58)+arrow(165,77,35)+panel(215,35,132,85,'User model','Shared needs');
      } else if (/more than an age/.test(heading)) {
        state='Build a persona profile';
        art=face(45,45)+caption(45,103,'Maya',14)+panel(86,15,260,67,'Context: group trips','Goal: organize a fair split')+panel(86,95,260,67,'Pain: chasing payments','Behavior: organizes the group');
      } else if (/find real patterns/.test(heading)) {
        state='Research becomes grouped patterns';
        art=panel(8,17,145,65,'Observed behavior','Organizes shared trips')+panel(8,98,145,65,'Observed need','Collect shares fairly')+arrow(165,89,30)+panel(207,47,145,85,'Shared pattern','Group organizer');
      } else if (/why a specific/.test(heading)) {
        state='A specific need guides the feature';
        art=panel(8,30,150,85,'Everyone','No clear priority')+panel(200,30,150,85,'Trip organizer','Track unpaid shares')+caption(180,153,'Specific needs make feature choices clearer',12);
      } else if (/keep models distinct/.test(heading)) {
        state='Compare distinct user types';
        art=panel(8,32,166,95,'Maya: trip organizer','Pain: chasing payments')+panel(186,32,166,95,'Restaurant manager','Pain: checkout delays')+caption(180,157,'Different goals, not just different names',12);
      } else if (/primary and secondary/.test(heading)) {
        state='Primary before secondary';
        art=`<rect x="8" y="18" width="218" height="134" rx="12" fill="#294e49" stroke="#f4b24a" stroke-width="2"/>${caption(117,48,'PRIMARY',15)}${caption(117,78,'Main design target',13)}${caption(117,105,'Protect these needs first',12)}`+panel(242,49,110,86,'SECONDARY','Extra needs');
      } else if (/apply it to a decision/.test(heading)) {
        state='Pain becomes the product promise';
        art=panel(8,30,150,95,'Maya organizes trips','Chasing payments')+arrow(167,78,25)+panel(203,30,149,95,'Lead with this','Organize the group');
      } else if (/four research lenses/.test(heading)) {
        state='Four research lenses';
        art=panel(8,8,166,74,'Activities','What people do')+panel(186,8,166,74,'Motivations','Why they do it')+panel(8,97,166,74,'Aptitudes','Learning capacity')+panel(186,97,166,74,'Skills','Current abilities');
      } else if (/connect context/.test(heading)) {
        state='Context changes the required experience';
        art=panel(8,13,166,70,'Student between classes','Little time')+panel(186,13,166,70,'Remote professional','Different setting')+panel(8,99,166,70,'Design response','Nearby / fast booking')+panel(186,99,166,70,'Design response','Fits remote workflow');
      } else if (/whether the persona is useful/.test(heading)) {
        state='Test whether the persona changes a decision';
        art=panel(8,35,150,90,'Goal or pain','What matters to Maya?')+arrow(166,78,29)+panel(207,35,145,90,'Design decision','Feature / message');
      } else if (/same person throughout/.test(heading)) {
        state='One customer connects product and story';
        art=face(180,40,'#f4b24a')+caption(180,99,'Maya remains the customer',14)+panel(8,117,166,55,'Product decision','')+panel(186,117,166,55,'Hero of the story','');
      }
      customScene(art,state);
      const note=lab.querySelector('.vnote');
      if(note)note.textContent='Practice examples show how context, goals, and pain guide a concrete design choice.';
      break;
    }
    case 'hero':
      if (/changed life|success/.test(heading)) choose('Success');
      else if (/obstacle|pictures/.test(heading)) choose('Challenge');
      else if (/solution working/.test(heading)) choose('Action');
      else if (/start with/.test(heading)) choose('Hero');
      else if (/marketing/.test(heading)) choose('Guide');
      break;
    case 'media':
      if (/owned/.test(heading)) choose('Brand website');
      else if (/earned|someone shares/.test(heading)) choose('Friend shares');
      else if (/paid|kpi|roas|claim/.test(heading)) choose('Buy an ad');
      else if (/together|journey/.test(heading)) choose('Friend shares');
      break;
    case 'fb-ad':
      if (/speaking/.test(heading)) choose('Page name');
      else if (/headline/.test(heading)) choose('Headline');
      else if (/description/.test(heading)) choose('Description');
      else if (/visual|image|reading order/.test(heading)) choose('Image');
      else if (/promise/.test(heading)) choose('CTA');
      break;
    case 'funnel-stages':
      if (/top/.test(heading)) choose('Never heard');
      else if (/middle|trust/.test(heading)) choose('Visited site');
      else if (/bottom|action|signal/.test(heading)) choose('Left checkout');
      break;
    case 'super-ads':
      if (/first|hook/.test(heading)) choose('Hook');
      else if (/why this|reason/.test(heading)) choose('Add reason');
      else if (/next step|three|stop after|example|inspect/.test(heading)) choose('Add offer');
      break;
    case 'audiences':
      if (/lookalike|precision|similar/.test(heading)) choose('Lookalike');
      else if (/custom|known/.test(heading)) choose('Custom');
      else if (/core|filters|interest|location|targeting|tiny/.test(heading)) choose('Core');
      break;
    case 'zero-budget':
      if (/create something/.test(heading)) choose('Content');
      else if (/dream|relationship|invite|creators/.test(heading)) choose('Creator');
      else if (/where your people/.test(heading)) choose('Community');
      else if (/source worked|experiment/.test(heading)) choose('Organic social');
      break;
    case 'ctr':
      // The lab has a 100-impression denominator. Do not copy counts from differently sized examples.
      if (/tiers|benchmark/.test(heading)) range('Clicks', 3);
      else if (/what to change|message/.test(heading)) range('Clicks', 0);
      break;
    case 'cvr':
      // The lab has 100 visitors; its percentages illustrate a tier, not a differently sized source calculation.
      if (/tier|strong page/.test(heading)) range('Signups', 20);
      else if (/weak/.test(heading)) range('Signups', 8);
      break;
  }
}
