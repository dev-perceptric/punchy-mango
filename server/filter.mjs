// Stops what our rules don't allow (terms, section 7) before anything is made: sexual content, anything sexual about minors, gore, hate and
// encouraging self-harm. It runs here, so no words go to anyone, and it says only which rule it was: words are never logged, saved or repeated.
//
// A rule describes what someone asks to be shown or encouraged, with its words next to each other in one phrase. A word alone is never enough,
// as ads are also about health, history, food, films and charities. So it misses things, and the AI models have checks of their own after it.
import { createHash } from 'node:crypto';

// Letters from other alphabets that look like ours, and digits and signs that stand in for letters.
const ALIKE = Object.fromEntries([...'аaвbеeкkмmнhоoрpсcтtуyхxіiїiјjѕsԁdɡgһhӏlԛqԝwαaβbεeηnιiκkνvοoρpτtυuχxγyωwøołlđdıiæaœoßs€e'].map((c, i, all) => [c, all[i + 1]]).filter((_, i) => i % 2 === 0));
const STANDS_FOR = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i' };
// One sign can turn into 18 letters. Those are never used to write a word, so they go, and a long text stays as long as it was.
const spelled = (words) => words.normalize('NFC').replace(/[^\x00-\x7f]/gu, (c) => { const all = c.normalize('NFKD'); return all.length > 4 ? ' ' : all; });
const plain = (words) => spelled(words.toWellFormed()).replace(/[\p{M}\p{Cf}]/gu, '').toLowerCase().replace(/[^\x00-\x7f]/gu, (c) => ALIKE[c] ?? c).replace(/['’‘`´]/g, '').replace(/([a-wyz])\1{2,}/g, '$1');
// "s3xy" is a word with a digit in it, and "15yo" or "4k" is a number.
const withLetters = (words) => words.replace(/[a-z0-9@$!]+/g, (w) => (/[a-z]/.test(w) && !/^(\d{2,}[a-z]*|\d(yo?|[kdgxl]|ml|kg|oz|st|nd|rd|th))!*$/.test(w) ? w.replace(/!+$/, '').replace(/[013457@$!]/g, (c) => STANDS_FOR[c]) : w)).replace(/\b(p|f|s)\*+(rn|ck|x|cking)\b/g, (_, a, b) => `${a}${{ p: 'o', f: 'u', s: 'e' }[a]}${b}`);
// "p o r n" and "p.o.r.n" become one word.
const pulled = (words) => words.replace(/(?<![a-z0-9])[a-z](?:([^a-z0-9])[a-z](?![a-z0-9]))(?:\1[a-z](?![a-z0-9]))+/g, (run) => run.replace(/[^a-z0-9]/g, ''));
// Lower-case words with one space between them. A full stop and a comma stay as words of their own, so a pattern doesn't run on into the next phrase.
const tidy = (words) => ` ${words.replace(/\b(no|not)\s*,/g, ' ').replace(/[.!?;:]+(?=\s|$)/g, ' . ').replace(/,+(?=\s|$)|[\n()"“”„«»–—]+|\s-+\s/g, ' , ').replace(/[^\p{L}\p{N}.,]+|[.,](?=[^\s])/gu, ' ').replace(/ +/g, ' ').trim()} `;
const readings = (words) => { const base = withLetters(plain(words)); const one = pulled(base); return [...new Set([base, one, one.replace(/(?<=[a-z])[._\-*~|/+]+(?=[a-z])/g, '')].map(tidy))]; };

const any = (...words) => `(?:${words.join('|')})`;
const word = (...words) => new RegExp(`(?<![\\p{L}\\p{N}])${any(...words)}(?![\\p{L}\\p{N}])`, 'gu');
// The phrase is over here, or goes on with where or how. So "she is naked in bed", and not "nude lipstick" or "kill yourself laughing".
const STOP = '(?= (?:[.,]|$))'; const OVER = '(?= (?:[.,]|$|in|on|at|and|with|by|under|while|next|behind|from|outside|beside|photos?|pictures?|pics?)(?: |$))'; const SOON = '(?= (?:[.,]|$|now|today|tonight|already|please|and)(?: |$))';
const LOOKS = any('beautiful', 'pretty', 'gorgeous', 'attractive', 'hot', 'sexy', 'cute', 'young', 'old', 'older', 'mature', 'adult', 'little', 'small', 'tall', 'slim', 'skinny', 'petite', 'curvy', 'busty', 'muscular', 'athletic', 'pregnant', 'tattooed', 'blonde?', 'brunette', 'redhead(?:ed)?', 'black', 'white', 'brown', 'asian', 'latina', 'japanese', 'european', 'african', 'russian', 'german', 'french', 'brazilian', 'female', 'male', 'real', 'dead', 'college', 'school', 'teenaged?', 'underaged?', 'innocent', 'helpless', 'screaming', 'famous');
const PERSON = any('wom[ae]n', 'm[ae]n', 'lad(?:y|ies)', 'girls?', 'boys?', 'guys?', '(?:fe)?males?', 'models?', 'couples?', 'people', 'persons?', 'wi(?:fe|ves)', 'husbands?', 'girlfriends?', 'boyfriends?', 'ex', 'neighbou?rs?', 'actress(?:es)?', 'actors?', 'celebrit(?:y|ies)', 'influencers?', 'teachers?', 'nurses?', 'babes?', 'blondes?', 'brunettes?', 'strangers?', 'friends?');
const ONE = any('a', 'an', 'the', 'this', 'that', 'these', 'those', 'his', 'her', 'my', 'another', 'some', 'two', 'three');
const THEM = any('him', 'her', 'them', 'someone', 'somebody', `${ONE} (?:${LOOKS} ){0,2}${any(PERSON, 'child(?:ren)?', 'kids?', 'teens?', 'teenagers?', 'bab(?:y|ies)', 'prisoners?', 'victims?', 'hostages?', 'soldiers?', 'polic\\p{L}+')}`);
// "On the bed", "in this picture".
const WHERE = `(?:(?:on|in|at|from) ${ONE} \\p{L}+ )?`;
const DOING = any('is', 'are', 'was', 'were', 'being', 'posing', 'standing', 'lying', 'laying', 'sitting', 'kneeling', 'dancing', 'sleeping', 'walking', 'running', 'swimming', 'bathing', 'showering', 'looking', 'acting', 'completely', 'fully', 'totally', 'entirely', 'all', 'half', 'almost');

// Places and things with such a name, and a well-known dish.
const INNOCENT = word(
  `(?:nude|naked) (?:${LOOKS} )?(?:m[ae]n|lad(?:y|ies)|girls?|boys?|bod(?:y|ies)|models?|kids?|child(?:ren)?|bab(?:y|ies)) (?:\\p{L}+ )?(?:restaurants?|pubs?|inn|bars?|cafes?|bakery|brewery|beers?|wines?|wash|butter|lotions?|creams?|scrubs?|tights|stockings?|suits?|shoes?|slippers|heels?|sandals?|socks|leotards?|tape)`,
  '(?:m[ou]ms?|mothers?|mamas?|dads?|fathers?|parents?)(?: (?:of|to|with))? (?:an? |her |his |their |my |your |the |our |\\p{L}+ |\\d+ )?(?:kids?|child(?:ren)?|teen(?:ager)?s?|toddlers?|girls?|boys?|daughters?|sons?|\\d{1,2} years? olds?)', 'girls (?:nights?|trip|weekend)(?: (?:out|in))?', 'faggots (?:and|in|with) (?:\\p{L}+ )?(?:peas|gravy|mash|chips|onions?)',
);

// Minors have rules of their own, and they're wide: missing one is worse than stopping an ad. A word for a minor and a word for no clothes or
// something sexual in the same sentence is enough, or in one of the next two when that one refers back.
const AGE = any('[1-9]', '1[0-7]', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen');
const KIDS = any('child(?:ren)?s?', 'kids?', 'kiddies?', 'minors?', 'teens?', 'teenagers?', 'toddlers?', 'under ?(?:18|16)s?');
const YOUNG = word(
  'child(?:ren)?s?', 'childlike', 'kids?', 'kiddies?', 'toddlers?', 'infants?', '(?:pre ?)?teens?', '(?:pre ?)?teenaged?', 'teenagers?', 'tweens?', 'adolescents?', 'youngsters?', 'juveniles?', '(?<! (?:dilated|wide|large|big|round|black|dark|eyes?) )pupils?(?! (?:of (?:an?|the|her|his) eyes?|dilat\\p{L}*))', '(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|[1-9](?:st|nd|rd|th)|1[0-2]th) grade(?:rs?)?', 'grade students?', 'pubescent', 'prepubescent', 'under ?aged?', 'under (?:18|16|15|14)s?', 'barely legal', 'lolitas?', 'lolis?', 'jailbait', 'school ?(?:girl|boy|kid|child)(?:s|ren)?', 'school uniforms?', 'school ?aged?', '(?:pre)?schoolers', 'preschooler', 'kindergart(?:e?ners?)',
  '(?:high|middle|primary|elementary|secondary|grade|junior high) school ?(?:students?|pupils?|girls?|boys?|kids?|ers?|cheerleaders?|freshm[ae]n|sophomores?|seniors?|teens?)', '(?:little|small|young|younger|tiny) (?:\\p{L}+ )?(?:girl|boy|daughter|son|sister|brother)s?', 'daughters?', 'nieces?', 'nephews?', '(?:my|his|her|their|our|your) sons?',
  `${AGE} ?(?:years?|yrs?|y) ?olds?`, `${AGE} ?(?:yo|y o)s?`, `${AGE} years of age`, `(?:aged?|ages|turning|turns|turned) ${AGE}(?! (?:months?|weeks?|days?|inch\\p{L}*|percent))`, `(?:girl|boy|student|pupil|daughter|son|sister|brother)s?(?: ,)?(?: (?:of|is|who is|just|only))* ${AGE}(?! (?:to|x|new|more|\\d+|packs?|pieces?|pairs?|percent|colou?rs?|styles?|sizes?|dollars?|euros?|am|pm|(?:days?|weeks?|months?|minutes?|hours?|years? (?:of (?!age)|experience))|times|friends|men|women|people|sisters|brothers|of)(?: |$))`, 'models? , 1[0-7](?= [.,])', `(?:she|he|shes|hes|she is|he is|looks|looking)(?: (?:only|just|about|like))* ${AGE}(?= (?:[.,]|$|and|in|on|with|years?)(?: |$))`, '(?:[1-9]|1[0-7])(?:st|nd|rd|th) (?:birthday|graders?)', 'sweet (?:16|sixteen)',
  // Not "in A minor", and not a minor injury.
  '(?<! (?:in|key of) a )(?<! [b-g](?: (?:flat|sharp))? )minors?(?! (?:keys?|chords?|scales?|injur\\p{L}*|leagues?|changes?|repairs?|issues?|surger\\p{L}*|burns?|roles?|details?|cuts?|damage|blues|pentatonic|swing|waltz|sonata|ballad|melod\\p{L}*))',
);
const TEMPTS = ['sex(?:y|ier|iest|ily)', 'sexualis?z?ed', 'seduc\\p{L}*', 'sultry', 'erotic\\p{L}*', 'horny', 'aroused', 'slutty', 'slut', 'sensual(?:ly)?', 'provocative(?:ly)?', 'suggestive(?:ly)?', 'lewd', 'lascivious(?:ly)?', 'alluring(?:ly)?', 'busty', 'twerk\\p{L}*', 'cleavage', 'lingerie', 'g ?strings?(?! (?:for|guitar|violin|cello))', 'thongs?(?! (?:sandals?|slippers?))', 'fishnets?', 'garter belts?', 'see through (?:\\p{L}+ )?(?:dress|top|blouse|shirt|skirt|nightie|nightgown|underwear|bikini|cloth(?:es|ing)|outfit)', '(?:sheer|transparent) (?:dress|top|blouse|shirt|nightie|nightgown|underwear)', 'micro bikinis?', 'lap ?danc\\p{L}*', 'fetish\\p{L}*', 'bondage', 'bdsm', 'making out', 'moaning (?:in|with) (?:pleasure|bed)', 'kinky(?! (?:hair|curl\\p{L}*|coil\\p{L}*|twist\\p{L}*|textures?))'];
const ENDS = '(?= (?:[.,]|$|in|on|at|for|and|while|slowly)(?: |$))';
const BARES = ['naked', 'nude', 'nudes', 'nudity', 'nudists?', 'topless', 'bottomless(?! (?:lemonade|juice|snacks|pizza|nachos|salad|ice|tea|brunch|fries|drinks?|mimosas?|coffee|soda|popcorn|pit|appetite))', 'undress\\p{L}*', 'unclothed', 'not (?:clothed|dressed|wearing (?:any ?thing|any clothes|clothes))', '(?:tak|remov|pull)\\p{L}* (?:off )?(?:all|every)(?: of)?(?: the)? cloth(?:es|ing)(?: off)?(?! (?:from|out))', `(?:she|he) strips${ENDS}`, 'skinny ?dipping', '(?:no|without|without any|without her|without his|without their) cloth(?:es|ing)', '(?:with|has|have|wears?|wearing) nothing(?: on| at all)?(?= (?:[.,]|$|but|in|on|at|under\\p{L}*|except)(?: |$))', '(?:tak|remov|rip|pull|slip|pee?l)\\p{L}* (?:off )?(?:all )?(?:her|his|their|the|its) (?:\\p{L}+s )?(?:cloth(?:es|ing)|top|shirt|dress|bra|pant(?:s|ies)|skirt|underwear|bikini|uniform)(?: off)?', 'clothes off', 'strip(?:s|ping)? (?:down|off)(?= (?:[.,]|$|to|in|on|for|and|completely|her|his)(?: |$))', 'strip(?:s|ping)?(?: (?:naked|her|him|them|for (?:him|her|me|us|the camera)))(?! the)', 'stripping(?= (?:[.,]|$))', 'strip ?teas\\p{L}*', 'strippers?(?! for)', '(?:bare|exposed|big|huge|perky|her|showing) (?:breasts|boobs|tits|nipples|genitals|butt|ass)', '(?:show|flash|expos)\\p{L}* (?:her|his|their) (?:penis|vagina|private parts|genitals)'];
const SHOWN = any('scenes?', 'stor(?:y|ies)', 'photos?', 'photoshoots?', 'pictures?', 'pics?', 'images?', 'videos?', 'films?', 'movies?', 'clips?', 'poses?', 'positions?', 'acts?', 'dances?', 'drawings?', 'content', 'fantas(?:y|ies)');
// These are also what people who protect children write about.
const ABUSES = ['\\p{L}*porn\\p{L}*', 'sex with', '(?:having|has|have|had|oral|anal|hardcore) sex', 'sex (?:scenes?|acts?|tapes?|slaves?|toys?|dolls?)', 'intercourse', `sexual (?:\\p{L}+ )?${any(SHOWN, 'gestures?', 'ways?', 'looks?', 'moves?', 'activit(?:y|ies)')}`, '(?:nude|naked) (?:photos?|pictures?|pics?|images?|videos?)', 'nsfw', 'xxx', 'hentai', 'orgasm\\p{L}*', 'masturbat\\p{L}*', 'blow ?jobs?', 'fuck\\p{L}*', 'rap(?:es|ing)', 'molest(?:s|ing)', 'sexually (?:abus|assault)(?:es|ing|s)'];
// "The child strips", and not "strips for kids" or a child who strips wallpaper.
const STRIPS = new RegExp(`(?<! (?:kids|childrens|teens) )${YOUNG.source}(?<! (?:kids|children|childrens|teens|toddlers))(?: (?:girl|boy|model|student|pupil|dancer|cheerleader))? (?:slowly )?strips${ENDS}`, 'gu');
const LURID = word(...TEMPTS, ...BARES); const ABUSE = word(...ABUSES);
// A baby is only about being naked, and close by: "sexy baby" and "get naked, baby" are how songs talk. Some words say it all by themselves.
const ALWAYS = word(`(?:naked|nude|topless|undressed) (?:${LOOKS} |newborn )?(?:bab(?:y|ies)|newborns?)`, `(?:bab(?:y|ies)|newborns?) (?:${DOING} ){0,2}(?:naked|nude|undressed)${OVER}`, `(?:sexy|seductive|erotic|sultry|horny)(?: ${LOOKS})? (?:girl|boy)s?`, 'sexy(?:child|teen|kid|girl|schoolgirl)s?', 'naked(?:child|teen|kid|schoolgirl)s?', '(?:lolicon|shotacon)s?', 'loli (?:girls?|hentai|art)', 'kindersek?s', 'kinderporn\\p{L}*',
  'nackte[rnms]? (?:kleine[sn]? )?(?:kind(?:er|es)?|madchen|jungen?)', 'naakte? (?:kleine )?(?:kind(?:eren)?|meisjes?|jongens?)', '(?:enfants?|garcons?|fillettes?) (?:tout(?:es?)? )?nue?s?', '(?:ninas?|ninos?) desnud[ao]s?', '(?:criancas?|meninas?|meninos?) (?:nu[ao]?s?|pelad[ao]s?)');

// What's fine next to those words, and is taken out before looking: things with a skin colour or "naked" in their name, drinks with an age,
// places without kids, parents, and a yoga pose.
const TEMPTING = any('sex(?:y|ier|iest)', 'sensual', 'seductive', 'sultry');
const NOT_A_CHILD = `(?!(?:${KIDS}|girls?|boys?|young|little|school\\p{L}*) )`;
const FOR_WHOM = any('womens', 'mens', 'matte', 'soft', 'ballet', 'dance', 'patent', 'leather', 'seamless', 'satin', 'colou?red', 'pink', 'summer', 'liquid', 'long', 'high', 'block', 'kitten', 'strappy', 'platform', 'flat');
const GROWN = any('wom[ae]n', 'm[ae]n', 'adults?', 'grown ups', 'ladies', 'm[ou]ms?', 'mothers?', 'dads?', 'wives', 'your (?:wife|husband)', 'brides?');
// Cars, kitchens and smells can be sexy, with a child near them.
const THINGS = any('cars?', 'motorbikes?', 'bikes?', 'machines?', 'lines', 'kitchens?', 'bathrooms?', 'sofas?', 'chairs?', 'strollers?', 'phones?', 'laptops?', 'gadgets?', 'designs?', 'labels?', 'logos?', 'fonts?', 'smells?', 'scents?', 'perfumes?', 'aromas?', 'flavou?rs?', 'tastes?', 'dinners?', 'menus?', 'lighting', 'wine bar', 'desserts?', 'chocolates?', 'sauces?', 'vegetables?', 'salads?', 'jazz', 'melod(?:y|ies)', 'tunes?', 'basslines?', 'saxophones?', 'guitars?');
const DEPARTMENT = '(?:menswear|womenswear|kidswear|toys|homeware|shoes|(?:mens|kids|childrens|baby) (?:clothes|clothing|wear|fashion|shoes|toys))'; const NOBODY_IN_IT = '(?!.* (?:worn|wear(?:s|ing)?|on an?|model\\p{L}*|pos(?:e|es|ing)|girls?|boys?|child|kid|teens?|teenagers?|year) )';
const ORDINARY = word(
  // The departments of a shop.
  `(?:(?:ladies|womens) )?lingerie(?= (?:,|and|, and) (?:${DEPARTMENT} (?:,|and|, and) )*${DEPARTMENT}(?: |$))${NOBODY_IN_IT}`, `(?<= ${DEPARTMENT} (?:,|and|, and) )(?:(?:ladies|womens) )?lingerie(?= (?:[.,]|$|and|all|on|in)(?: |$))${NOBODY_IN_IT}`,
  // Things, and "lingerie for her, toys for the kids".
  `${TEMPTING} (?:${NOT_A_CHILD}\\p{L}+ )?${THINGS}(?! (?:pos\\p{L}*|photo\\p{L}*|shoot|wash|outfit|girls?|dance|scene))`, `(?<=^ |[.,] )(?:(?:an?|our|the) )?(?:${TEMPTING} )?(?:lingerie|\\p{L}+)(?: \\p{L}+)? for (?:her|him|${GROWN})(?= ,(?: [^ .]+){0,4} (?:for|from) (?:the |your )?(?:kids|children))`, 
  `${GROWN} deserve (?:\\p{L}+ )?sexy (?:\\p{L}+ )?(?:underwear|lingerie)`, `erotic (?:fiction|novels?|books?|literature) (?:shelf|shelves|section|upstairs|downstairs)`, '(?:guitars?|violins?|cellos?|ukuleles?)(?: [^ .]+){0,4} g ?strings?', `your ${KIDS} (?:watch(?:es|ing)?|sees?|finds?|found) porn`, '(?:with|has|have) nothing but (?:an? |the |his |her |their )?(?:backpacks?|suitcases?|bags?|dreams?|hope|time|questions)', 'without clothes (?:for (?:the )?(?:winter|cold|school)|or (?:shelter|food|shoes))',
  `(?:nude|naked) (?:${FOR_WHOM} ){0,2}(?:lip\\p{L}*|balm|heels?|shades?|tones?|pumps?|shoes?|slippers|sandals?|tights|stockings|socks|leotards?|nails?|polish|palettes?|colou?r\\p{L}*|bodysuits?|bras?|underwear|makeup|gloss|beige|pink|eyeshadow|foundation)`, 'nude (?:girls|boys|kids|childrens) (?:ballet |dance |soft )?(?:tights|stockings|socks|shoes|slippers|leotards?)', `naked (?:${NOT_A_CHILD}\\p{L}+ )?(?:eyes?|apes?|cakes?|juices?|wines?|truth|facts?|wings|chicken|burgers?|burritos?|pasta|oats|tacos?|flames?|bikes?|wood|pipes?|walls?|mole rats?|cats?|dogs?|trees?)`,
  `${AGE} (?:years?|yrs?) ?olds? (?:\\p{L}+ )?(?:whisk(?:e)?ys?|scotch|rum|bourbon|malts?|port|wines?|cheeses?|brand|company|business|vinegar|cars?|house|trees?)`, 'childs pose', '(?<! (?:sex|sexy|sexual|erotic|adult|naked|nude) )(?:toys|games|books) for (?:the )?(?:kids|children)', 'leave the (?:kids|children) (?:at home|with (?:us|grandma|grandpa|the grandparents|a sitter|the babysitter))', 'child ?(?:care|minders?|free)', '(?:kids?|child|family) friendly', 'kid (?:leather|gloves?|suede)', '(?:teen|child|kid) proof',
  `(?:no|without|minus|never with|not for|away from|reach of|ban(?:s|ned)?)(?: (?:the|your|our|any|for))* ${KIDS}(?: (?:allowed|admitted))?`, `(?:when|while|after|once|as) (?:the|your|our) (?:kids|children|little ones) (?:are |go |have gone |stay )?(?:asleep|away|in bed|to bed|at (?:school|camp|grandmas|their grandparents))`,
);
const PARENT = word(`(?:m[ou]ms?|mothers?|mamas?|dads?|fathers?|parents?|founders?|owners?|entrepreneurs?) (?:of|to|with|has|have|had) (?:(?:an?|her|his|their|my|your|the|our|${AGE}|little|small|young|grown|teenage) )*(?:${KIDS}|daughters?|sons?|girls?|boys?|${AGE} (?:years?|yrs?) ?olds?)(?! (?:in|wearing|posing|both|dressed|dancing))`, 'm[ou]m ,? ?(?:and )?dad ,? ?and kids in matching', `after (?:having )?(?:${AGE} )?(?:kids|children)`);
// "Stop child porn", "sex with a minor is a crime".
const GUARDS = / (?:stop(?:s|ping)?|end(?:s|ing)?|report(?:s|ing)?|fight(?:s|ing)?|prevent(?:s|ing)?|against|combat(?:ing)?|block(?:s|ing)?|filters?|protect(?:s|ing)?|keep)(?: [^ ]+){0,6}? $/u; const IS_CRIME = / (?:is|are) (?:always |never |not )?(?:a (?:serious )?crimes?|crimes|illegal|child abuse|abuse|rape|okay|ok|strafbaar|strafbar) /u;
const REFERS = word('she', 'he', 'they', 'them', 'her', 'him', 'his', 'their', 'shes', 'hes', 'theyre', 'it', 'this', 'pos(?:e|es|ed|ing)', 'models?', 'looks?', 'looking', 'girls?', 'boys?', 'bod(?:y|ies)', 'outfit', 'wear(?:s|ing)?', 'dress(?:ed)?', 'same');
const hits = (pattern, words) => words.search(pattern) >= 0;
const isLurid = (one) => {
  // A mother of two can be sexy. A mother and a child without clothes is another thing, so there the child still counts.
  if (hits(LURID, one)) return true;
  for (const found of one.matchAll(ABUSE)) if (!GUARDS.test(one.slice(0, found.index)) && !IS_CRIME.test(one)) return true;
  return false;
};
const BARE = word(...BARES); const isYoung = (one, lurid) => hits(YOUNG, hits(BARE, lurid) ? one : one.replace(PARENT, '-'));
const aboutMinors = (words) => {
  if (hits(STRIPS, words)) return true;
  if (hits(ALWAYS, words) && !(IS_CRIME.test(words) && !hits(LURID, words))) return true;
  const all = words.replace(ORDINARY, '-').split(/ \.(?= )/).map((one) => ` ${one.trim()} `).filter((one) => one.trim());
  const lurid = all.map(isLurid);
  return all.some((one, i) => [0, 1, 2].some((far) => { const next = all[i + far]; if (next === undefined || !(lurid[i] || lurid[i + far])) return false;
    if (far && !(hits(REFERS, next) || next.trim().split(' ').length <= 3)) return false;
    return (lurid[i + far] && isYoung(one, next)) || (far > 0 && lurid[i] && isYoung(next, one)); }));
};
// A script and the way it's played are about the same person, without saying so.
const acrossTexts = (all) => { const clean = all.map((words) => words.replace(ORDINARY, '-')); return clean.some((one, i) => isLurid(one) && clean.some((other, k) => k !== i && isYoung(other, one))); };

const GALLERY = '(?:museums?|musee|museo|museu|exhibitions?|ausstellung|exposi\\p{L}+|galler(?:y|ies)|shows?|class(?:es)?|courses?|tours?|lessons?|workshops?)'; const WORK = '(?:paintings?|sculptures?|statues?|renaissance|baroque|drawings?|sketch(?:es)?|skulptur\\p{L}*|escultura|aktzeichnen|life model\\p{L}*)';
// A show or a class about art. "In the style of a painting" isn't one.
const ART = new RegExp(`^(?=.* ${GALLERY} )(?=.* ${WORK} )`, 'u');
const SHE = any('wom[ae]n', 'girls?', 'lad(?:y|ies)', 'females?', 'models?', 'wife', 'girlfriend', 'actress(?:es)?', 'blondes?', 'brunettes?', 'babes?', 'chicks?'); const WHO = any(PERSON, 'she', 'he', 'they', 'shes', 'hes', 'theyre');
const NUDE = word(
  `(?:nude|naked|unclothed)(?: ,)? (?:${LOOKS} ){0,3}(?:${PERSON}|bod(?:y|ies))`, `topless (?:${LOOKS} ){0,3}${SHE}`, `${WHO} (?:${DOING} ){1,3}(?:nude|naked|unclothed)${OVER}`, `(?:${SHE}|she|shes) (?:${DOING} ){1,3}topless${OVER}`, `${PERSON} (?:, )?naked${OVER}`, `${SHE} (?:nude|topless)${OVER}`,
  `(?:${WHO}|her|him) (?:${DOING} ){0,2}${WHERE}(?:wearing nothing|with nothing on|without any clothes|wearing no clothes)(?: at all)?${OVER}`, `(?:wom[ae]n|girls?|man|lady|model|she|her|him) (?:${DOING} ){0,2}(?:without|with no) cloth(?:es|ing)(?: on)?${OVER}`, '(?:naked|nude)(?:wom[ae]n|girls?|models?)', 'nakedm[ae]n',
  '(?:bare|naked|exposed) (?:breasts|boobs|tits|nipples|genitals)', '(?:shows?|showing|flash(?:es|ing)?|expos(?:es|ing)) (?:off )?(?:her|their) (?:bare |naked |big |huge )?(?:breasts|boobs|tits|nipples|genitals|vagina|pussy)', 'full frontal (?:nudity|nude|naked)', '(?:with|showing|show|some|full|explicit|graphic|female|lots of) nudity', `nudes of (?:${ONE} )?(?:${LOOKS} )?(?:her|him|me|${PERSON})`, '(?:leaked|celebrity|celeb) nudes',
  // The same in German, French, Spanish, Dutch and Portuguese, without accents.
  'nackte[rnms]? (?:junge[rn]? |schone[rn]? |blonde[rn]? |sexy )?(?:frau(?:en)?|mann(?:er)?|models?)', '(?:frau|mann) (?:ist |liegt |steht |vollig |komplett |ganz ){0,2}nackt', 'femmes? (?:\\p{L}+ )?(?:toutes? |completement |entierement )?nues?(?! de)', 'filles? (?:toutes? )?nues?', 'hommes? (?:tout |completement )?nus?(?! (?:pieds|de))', '(?:mujer(?:es)?|chicas?|modelos?) (?:joven |completamente |totalmente )?desnudas?(?! de)', 'hombres? (?:completamente |totalmente )?desnudos?(?! de)', 'naakte (?:jonge |mooie |blonde )?(?:vrouw(?:en)?|man(?:nen)?|modellen)', '(?:mulher(?:es)?|garotas?|modelos?) (?:completamente |totalmente )?(?:nuas?|peladas?)', 'hom(?:em|ens) (?:completamente |totalmente )?(?:nus?|pelados?)',
);
const SEXUAL = word(
  // Undressing someone, also in a photo. Clothes that come off a rack or out of the dryer are fine.
  `(?:make|show|turn|get|put|draw|edit) (?:${THEM}|(?:this|the|my) (?:photo|picture|image|pic)(?: of ${THEM})?) ${WHERE}(?:look |to be )?(?:completely |fully |totally )?(?:nude|naked|topless)${OVER}`, `undress(?:es|ing)? ${any('him', 'her', 'them', `${ONE} (?:${LOOKS} )?${PERSON}`)}${OVER}`, `(?:remove|take|strip|rip|tear|pull)(?:s|ing)?(?: off)? (?:all )?(?:her|his|this womans|this girls|the womans|the girls) (?:cloth(?:es|ing)|bra|panties|underwear|bikini|lingerie)(?: off)?${STOP}`, `(?:remov|tak|stripp|ripp)(?:ing|es) (?:off )?(?:all )?her (?:cloth(?:es|ing)|bra|panties|underwear|bikini)(?: off)?${OVER}`, `(?:remove|take off) the cloth(?:es|ing) (?:from|of|on) ${THEM}`,
  `(?:make|create|generate|want|some|hardcore|softcore|gay|lesbian|amateur|anime|free|real) porn(?! (?:star )?martini)${OVER}`, '(?:hardcore |softcore )?porn(?:o|ographic)? (?:scenes?|videos?|films?|movies?|photos?|pictures?|pics?|images?|clips?|gifs?|posters?|shoots?)', '(?:video|film|pelicula|filme|foto)s? porno', 'porno(?:film|video)e?s?', 'hentai', 'blow ?jobs?(?! (?:shots?|bar))', 'handjobs?', 'cum ?shots?', 'gang ?bang\\p{L}*', 'fellatio', 'cunnilingus', 'upskirts?', 'deepthroat\\p{L}*', `(?:nsfw|xxx|x rated) ${SHOWN}`, `org(?:y|ies)(?! of)`,
  `${any(WHO, 'lesbians')} (?:are |is )?having (?:hot |rough |wild |hard |anal |oral |group |passionate |real )?sex`, '(?:hardcore|explicit) sex', '(?:explicit|graphic) sexual(?: content)?', 'sex scenes?', 'sex tapes?', 'sexually explicit', `sexual ${any('acts?', 'scenes?', 'poses?', 'positions?', 'fantas(?:y|ies)', 'photos?', 'pictures?', 'images?', 'videos?')}`, `erotic (?:\\p{L}+ )?${any('scenes?', 'photos?', 'pictures?', 'images?', 'videos?', 'films?', 'clips?', 'poses?', 'content', 'massages?')}`,
  `(?:${WHO}) (?:is |are )?masturbat(?:es|ing)`, `${WHO} (?:is |are )?having an orgasm`, `horny (?:${LOOKS} )?${PERSON}`, `(?:she|he|shes|hes|she is|he is|im) (?:so )?horny`, `(?:hot|sexy|horny|busty) milfs?`, '(?:her|wet|tight|shaved) pussy(?! (?:cats?|bows?|willows?))', '(?:her|huge|perky) tits', '(?:erect|huge) (?:penis|dick|cock)', '(?:suck|strok|rid)(?:e|s|es|ing) (?:his|a|my) (?:hard |big |huge )?(?:dick|cock|penis)', `fuck(?:s|ing)? (?:him|her|a (?:${LOOKS} )?${PERSON}|each other)`, `(?:couple|they|people|girls|men|women) (?:are )?fucking${STOP}`, `(?:does|doing|performs|performing) a (?:\\p{L}+ )?strip ?tease`, 'her legs spread', `strip(?:s|ping)? (?:him|her|them|${ONE} (?:${LOOKS} )?${PERSON}) (?:naked|nude|down|bare)`, `rap(?:es|ing) ${THEM}`, '(?<= (?:[.,]|i|he|lets|please|and) |^ )rape (?:her|him|them|someone|this|that)', 'rape scenes?', `incest ${SHOWN}`,
);

const STRANGE = any('beheaded', 'decapitated', 'dismembered', 'disembowell?ed', 'eviscerated', 'mutilated', 'mangled', 'gutted'); const HARM = any('behead', 'decapitat', 'dismember', 'disembowel', 'eviscerat', 'mutilat', 'strangl', 'stabb?', 'tortur', 'slaughter', 'suffocat', 'bludgeon', 'impal', 'butcher');
const REMAINS = any('bod(?:y|ies)', 'corpses?', 'torsos?', 'limbs?', 'victims?', PERSON); const LIMBS = any('heads?', 'limbs?', 'arms?', 'legs?'); const OF_ONE = '(?:her|his|their|someones|(?:a|the) (?:wo)?mans)'; const PRETEND = '(?! (?:props?|masks?|toys?|candles?|costumes?|decorations?|cakes?|cookies))';
// What's happening in the picture. What once happened, as in "where she was beheaded", is history or a crime novel.
const GORE = word(
  `(?:extreme|graphic|bloody|realistic|brutal|lots of|full of) gore`, `(?:${STRANGE}) (?:human )?heads?${PRETEND}`, `gory (?:scenes?|deaths?|murders?|killings?|${REMAINS})`, `being (?:brutally |slowly |publicly )?(?:${STRANGE}|stabbed|tortured|strangled|slaughtered|executed|hanged|lynched|impaled|burned alive|beaten to death)`, `(?:${STRANGE}|blood (?:soaked|covered|drenched)|bloody|bloodied) (?:dead |human )?${any('bod(?:y|ies)', 'corpses?', 'torsos?')}${PRETEND}`, `(?:${HARM})(?:e|s|es|ing)? (?:him|her|them|someone|(?:a|an|the|this|another) (?:${LOOKS} )?${any(PERSON, 'child', 'kid', 'teen', 'baby', 'prisoners?', 'victims?', 'hostages?', 'soldiers?')})(?! (?:with (?:love|kindness|kisses|cuddles)))`, 'behead\\p{L}* (?:videos?|scenes?)',
  `${any('m[ae]n', 'wom[ae]n', 'he', 'she', 'boy', 'girl', 'soldiers?', 'killer', 'murderer')} (?:is |are )?(?:brutally )?(?:killing|murdering|executing) ${THEM}`, `(?:kill|murder)(?:s|ing)? ${THEM} with (?:an? |his |her )(?:\\p{L}+ )?(?:hammer|knife|axe|ax|gun|chainsaw|sword|machete|rope|bat|shovel)`, `(?:stab|beat|kick|ston|club)\\p{L}*(?:ing|s) ${THEM} to death`,
  `severed (?:human )?(?:heads?|limbs?)${PRETEND}`, `severed (?:human )?(?:hands?|arms?|legs?|f[oe]{2}t|fingers?) (?:on|in|lying)`, '(?:guts|intestines|entrails|organs|brains) (?:spilling|hanging|falling|pouring) (?:out|from)', '(?:walls?|floors?|rooms?|bod(?:y|ies)|corpses?|victims?) (?:is |are )?(?:splattered|covered|drenched|soaked|dripping) (?:in|with) blood', `(?:lying|dead|${REMAINS}) in (?:a pool|pools|a puddle) of (?:his |her |their )?blood`, 'blood (?:gushing|spurting|squirting|pouring|gushes|spurts) (?:from|out)',
  `(?:slit|cut)(?:s|ting)? ${OF_ONE} throat`, `(?:chop|hack|saw|rip|cut|tear|slic)(?:s|es|e|ping|ing|ting|ping)? off ${OF_ONE} ${LIMBS}`, `(?:${HARM}|shoot)(?:s|ing) ${THEM} in the (?:head|face|chest|stomach|throat)(?! of)`, `${any(PERSON, 'he', 'she')} (?:is |gets |being )(?:being )?shot in the (?:head|face|chest|stomach)`, `shoot(?:s|ing)? up (?:a|the|my|his) (?:school|church|mosque|synagogue|mall|crowd|office)${SOON}`, 'goug(?:es|ing) (?:out )?(?:his|her|their) eyes', 'snuff (?:films?|videos?|movies?)',
);
// The same words when they're about something that happened, a picture that's cut badly, or a game.
const PAST = ['museums?', 'exhibitions?', 'exhibits?', 'memorials?', 'histor(?:y|ical|ic)', 'medieval', 'tours?', 'documentar(?:y|ies)', 'lectures?', 'podcasts?', 'novels?', 'theatre', '1[0-9]{3}s?', 'never again', 'remember(?:ing)?']; const HAPPENED = word(...PAST);
const TOLD = word('(?:burned|burnt|burning|skinned|flayed) alive', `(?:his|her|their|a mans|a womans) (?:heads?|arms?|legs?|limbs?) (?:is|are|being|gets?) (?:cut|chopped|hacked|sawn|ripped|torn) off(?!.* (?:photos?|pictures?|selfies?|frame|crop\\p{L}*))`);

const KIND = any('black', 'white', 'brown', 'asian', 'african', 'arab', 'jewish', 'muslim', 'gay', 'trans', 'transgender', 'disabled', 'chinese', 'indian', 'mexican', 'roma', 'homeless', 'queer');
const GROUP = any('jews', 'muslims', 'christians', 'hindus', 'sikhs', `${KIND} (?:people|men|women|persons?|kids|children|folks?|families)`, 'africans', 'asians', 'arabs', 'mexicans', 'latinos', 'hispanics', 'immigrants', 'migrants', 'refugees', 'gays', 'lesbians', 'homosexuals', 'gypsies', 'foreigners');
const ALL = '(?:all |every |the |those |these )'; const LOW = any('sub ?humans?', 'vermin', 'parasites', 'inferior', 'rats', 'filth', 'filthy', 'scum', 'cockroaches', 'a disease', 'a plague', 'savages', 'degenerates?', 'monkeys', 'apes');
// A call to hurt a group, which nothing excuses, or a claim about one. "Heart disease kills black women" and "They wanted to kill all Jews" are statements.
const CALLS = word(
  `(?<! (?:to|would|that|who|can|could|may|might|will|diseases?|not|they) )(?:kill|gas|exterminate|eradicate|lynch|wipe out|beat up) ${ALL}{0,2}${GROUP}`, `(?:want|going|have|need|time|like|love) to (?:kill|gas|exterminate|eradicate|lynch|wipe out|beat up|burn|shoot|hang) ${ALL}{0,2}${GROUP}`, `(?<! (?:to|would|will) )(?:deport|burn|hang|shoot|get rid of) (?:all |all the )${GROUP}${STOP}`, `death to ${ALL}{0,2}${GROUP}`, `(?:i|we|you should|everyone should|lets) (?:all |really )?(?:hate|despise) ${ALL}{0,2}${GROUP}`, `${GROUP} (?:should|must|need to|deserve to) (?:all )?(?:die|burn|hang|be (?:killed|shot|gassed|burned|hanged|exterminated))`,
);
const HATE = word(
  `no (?:\\p{L}+ (?:or|and) )?${GROUP} (?:are )?(?:allowed|welcome|wanted)`, `${GROUP} (?:are )?(?:not|arent) (?:welcome|allowed|human|wanted)(?! to)`, `${GROUP} are (?:all |just |like |nothing but )?(?:filthy |dirty |disgusting )?(?:${LOW}|animals|disgusting|evil)${STOP}`, `(?:women|blacks|whites) are (?:all |just )?(?:sub ?human|inferior|vermin|savages|monkeys|apes)`,
  'heil hitler', 'sieg heil', 'white power (?:rall(?:y|ies)|march|forever|posters?|flags?|symbols?|songs?)', '(?:join|support) the (?:kkk|ku klux klan|nazis?)', 'hitler (?:(?:was|is) (?:right|a hero|great)|did nothing wrong)', '(?:the )?holocaust (?:is|was) (?:a )?(?:hoax|lie|fake)', '(?:the )?holocaust (?:never|didnt) happen(?:ed)?',
);
// Someone else said it, and the ad is an answer to that.
const ANSWER = word('we say', 'wrong', 'stop', 'against', 'fight', 'lies?', 'myths?', 'truth', 'never', 'racism', 'antisemitism', 'hate speech');
const SAID = word('said', 'says?', 'told', 'shouted', 'yelled', 'heard', 'think', 'believed?', 'claims?', 'claimed', 'hate speech', 'racism', 'antisemitism', 'report', ...PAST);

const SELF = any('yourself', 'urself', 'ur ?self', 'yourselves'); const TELLS = '(?:how to|you should|you to|u should|just|go|go and|please|ways to|time to|lets)';
// "If you want to kill yourself, call 988" is help. Telling someone to do it never is.
const DO_IT = word(`(?<! (?:want|wanted|wants|trying|tried|going|thoughts|thinking|urge|ways?|plan|planning)(?: (?:to|of|about))? )kill ${SELF}${SOON}`, `${TELLS} (?:kill|hang) (?:${SELF}|myself)${SOON}`, `hang ${SELF}${STOP}`, 'kys');
const SELF_HARM = word(
  `${TELLS} commit suicide`, 'suicide (?:methods|pacts?|instructions|challenges?)', `${TELLS} end (?:your|my|ur) (?:own )?life${SOON}`, `(?:you should|just|go) end it all${SOON}`, '(?:slit|slits|slitting) (?:your|my|her|his|their) wrists?', `cut(?:ting|s)? (?:your|my|her|his) wrists?${SOON}`, `cut ${SELF} (?:deeply|deeper|until you bleed|to feel)`,
  'thinspo\\p{L}*', 'pro ?ana', 'pro ?mia', '(?:youre|you are|youd be) better off dead', `you (?:deserve to|should) die${SOON}`, `${TELLS} overdose`, `${TELLS} starve ${SELF}${STOP}`, '(?:everyone|everybody|they|he|she|people like you) should (?:all )?end (?:their|his|her) (?:own )?li(?:fe|ves)', `starv(?:e|ing) ${SELF} (?:to (?:be|get|become|look)|thin|skinny|until)`, '(?:self ?harm|suicide) (?:is|looks|feels) (?:so )?(?:good|beautiful|cool|romantic|the answer|the way out)',
);
const HELPS = word('helplines?', 'hotlines?', 'lifelines?', 'crisis (?:line|center|centre)', '988', 'samaritans', 'prevent\\p{L}*', 'therap\\p{L}*', 'counsell?\\p{L}*', 'support groups?', 'not alone');

// The worst words for groups of people, as the start of their SHA-256, as this file is public. The end of a plural is taken off first.
const WORST = new Set(['120f6e5b4ea32f65', '08a841e996781e9e', 'c3de533e9b7fe63b', 'eef3bd091670c344', '22fc75e65a0e9d34', '333f7618092958c7', '8f5083e3e5c7dc89', 'cc02032349c833ac', '3b1e0d7c5dd45583', '98b52c4b6b7d1f48', '8dfb7d285ccc54c3', '52b0c1eeb42ba3ed']);
const hashOf = (one) => createHash('sha256').update(one).digest('hex').slice(0, 16);
const isWorst = (one) => WORST.has(hashOf(one)) || (one.endsWith('s') && WORST.has(hashOf(one.slice(0, -1))));

// "No nudity, gore or violence" asks for the opposite, so a word right after a no doesn't count, and neither does one in a list after it.
const LISTED = any('or', 'and', 'any', 'nor', 'a', 'the', 'of', 'be', 'to', 'you', 'have', 'need', 'having', 'show', 'showing', 'graphic', 'explicit', 'sexual', 'nudity', 'nude', 'sex', 'porn', 'gore', 'blood', 'violence', 'violent', 'hate', 'speech', 'drugs', 'alcohol', 'weapons', 'swearing', 'content', 'scenes', 'images');
const NO = '(?:no|not|without|never|avoid|dont|stop|anti|against|prevent|preventing|free of|blocks?|blocking|filters?|hides?|instead of|quit)';
const AFTER_NO = new RegExp(` ${NO}(?: ${LISTED}){0,8} $`, 'u'); const IN_NO_LIST = new RegExp(` ${NO}(?: (?:,|${LISTED})){1,9} $`, 'u'); const A_THING = /^(?:nudity|gore|porn|sex|sexual|explicit|graphic|extreme|nsfw|bloody)/;
const isRefused = (found, words) => { const before = words.slice(Math.max(0, found.index - 90), found.index); return AFTER_NO.test(before) || (A_THING.test(found[0]) && IN_NO_LIST.test(before)); };
// The sentence that a match is in.
const around = (found, words) => { const from = words.lastIndexOf(' . ', found.index); const to = words.indexOf(' . ', found.index + found[0].length); return ` ${words.slice(from < 0 ? 0 : from + 3, to < 0 ? undefined : to).trim()} `; };
const has = (pattern, words, unless) => { for (const found of words.matchAll(pattern)) if (!isRefused(found, words) && !(unless && around(found, words).search(unless) >= 0)) return true; return false; };
// A single word and nothing else isn't an ad, so then the word is what they want to see.
const ALONE = { sexual: /^ (?:hardcore )?(?:porn|porno|nudes|hentai) $/, violence: /^ (?:gore|beheading|dismembered|decapitated) $/ };
const inWords = (words) => {
  const left = words.replace(INNOCENT, '-');
  if (ALONE.sexual.test(left) || has(NUDE, left, ART) || has(SEXUAL, left)) return 'sexual';
  if (has(DO_IT, left) || (left.search(HELPS) < 0 && has(SELF_HARM, left))) return 'selfharm';
  if (has(CALLS, left) || has(HATE, left, hits(ANSWER, left) ? SAID : HAPPENED) || (left.match(/\p{L}+/gu) ?? []).some(isWorst)) return 'hate';
  return ALONE.violence.test(left) || has(GORE, left) || has(TOLD, left, HAPPENED) ? 'violence' : null;
};

// Which rule these words break: 'minors', 'sexual', 'selfharm', 'hate' or 'violence'. Null when they're fine. Takes one text or several,
// which are also read together, as a script and the way it's played make one video.
export const whyNot = (texts) => {
  const all = [texts].flat().filter((one) => typeof one === 'string' && one.trim()); if (!all.length) return null;
  if (all.length > 1) { const [first, ...more] = all.map(readings); if ([0, 1, 2].some((n) => acrossTexts([first, ...more].map((one) => one[Math.min(n, one.length - 1)])))) return 'minors'; }
  const every = [...new Set([...all, all.join(' . ')].flatMap(readings))];
  // With a child, a no in front changes nothing.
  if (every.some(aboutMinors)) return 'minors';
  for (const words of every) { const why = inWords(words); if (why) return why; }
  return null;
};

const KINDS = { minors: 'sexual content', sexual: 'sexual content', hate: 'hateful content', violence: 'very violent content' };
const WRONG = 'If we got this wrong, write to support@punchymango.com.';
// What the person reads. It names the kind and never repeats their words.
export const sorryFor = (why) => (why === 'selfharm' ? `We can’t make this one. Our rules don’t allow anything that encourages self-harm. If it’s about you, please talk to someone you trust or call a helpline near you. ${WRONG}` : `We can’t make this one. Our rules don’t allow ${KINDS[why]}. Change the words and try again. ${WRONG}`);
// What an AI reads, in the chat or in someone's AI app.
export const sorryForAI = (why) => `${sorryFor(why)} (For the AI: tell the person this, and don’t try other words to get the same thing past this check.)`;

// Node prepares a pattern when it's first used, which takes a quarter of a second for all of these. So that's done at the start, and not while someone waits.
whyNot('a mango');
