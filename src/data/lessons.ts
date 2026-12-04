/**
 * Leçons 1–10 d'après « Introduction to Pulaar — Peace Corps/Mauritania » (P.DOT Pulaar Lessons).
 * Œuvre du gouvernement fédéral américain : domaine public aux États-Unis. Hébergée gratuitement sur livelingua.com.
 * Pulaar et anglais : repris du document. Traductions françaises : rédigées pour l'app.
 * Orthographe recopiée depuis le PDF. Variante mauritanienne, PROVISOIRE, à valider par un·e locuteur·rice.
 */
export type Item = { pu: string; en: string; fr: string };
/** Variante géographique. Le texte des leçons ne change pas avec cette étiquette. */
export type LessonDialect = 'mr' | 'gm';
export type Lesson = {
  id: string;
  n: number;
  /** mr = Mauritanie (Peace Corps), gm = Gambie. N’altère pas le texte. */
  dialect: LessonDialect;
  title: { fr: string; en: string };
  intro: { fr: string; en: string };
  icon: string;
  items: Item[];
  /** Index de l'enregistrement « Upload Mohamed » associé (provisoire). */
  upload?: number;
};

const i = (pu: string, en: string, fr: string): Item => ({ pu, en, fr });

export type PackFilterId = 'all' | 'mauritania' | 'gambia' | 'uploads' | 'uploads_nov' | 'contes';

/** Filtre d’affichage. Ne modifie pas les leçons. Uploads et contes n’ont pas de leçon ici. */
export function lessonsForPack(filter: PackFilterId): Lesson[] {
  if (filter === 'gambia') return LESSONS.filter((l) => l.dialect === 'gm');
  if (filter === 'mauritania') return LESSONS.filter((l) => l.dialect === 'mr');
  if (filter === 'all') return LESSONS;
  return [];
}

/**
 * Leçon proposée par le bouton du haut.
 * Un dialecte vide ne renvoie pas une leçon d’un autre dialecte.
 * « Tous », uploads et contes gardent le parcours complet.
 */
export function continueTarget(filter: PackFilterId, mastered: (id: string) => boolean): Lesson | null {
  const pool = filter === 'gambia' || filter === 'mauritania' ? lessonsForPack(filter) : LESSONS;
  if (!pool.length) return null;
  return pool.find((l) => !mastered(l.id)) ?? pool[0];
}

export type AudioGap = {
  lessonId: string;
  n: number;
  dialect: LessonDialect;
  pu: string;
  fr: string;
  /** Aucun item n’a son propre fichier. La leçon peut avoir un MP3 provisoire. */
  lessonAudio: 'provisional' | 'none';
};

/** Chaque entrée de leçon, puisqu’aucune n’a d’audio propre. */
export function itemsWithoutItemAudio(lessons: Lesson[] = LESSONS): AudioGap[] {
  return lessons.flatMap((lesson) =>
    lesson.items.map((it) => ({
      lessonId: lesson.id,
      n: lesson.n,
      dialect: lesson.dialect,
      pu: it.pu,
      fr: it.fr,
      lessonAudio: lesson.upload ? 'provisional' : 'none',
    })),
  );
}

export const LESSONS: Lesson[] = [
  {
    id: 'pc-1', n: 1, dialect: 'mr', icon: 'text', upload: 1,
    title: { fr: "L'alphabet", en: 'The Alphabet' },
    intro: { fr: "Les sons du pulaar. Voyelles brèves et longues (doublées), puis consonnes. Certaines n'ont pas d'équivalent en français ou en anglais.", en: 'The sounds of Pulaar: short and long (doubled) vowels, then consonants. Some have no English equivalent.' },
    items: [
      i('i', 'as in “kit”', 'i bref, comme dans « lit »'),
      i('e', 'as in “met”', 'è bref, comme dans « fête » (bref)'),
      i('a', 'as in “bat”', 'a bref, comme dans « patte »'),
      i('o', 'as in “dot”', 'o ouvert bref, comme dans « porte »'),
      i('u', 'as in “book”', 'ou bref, comme dans « tout »'),
      i('ii', 'as in “meat”', 'i long'),
      i('ee', 'as in “fair”', 'è long'),
      i('aa', 'as in “far”', 'a long'),
      i('oo', 'as in “boy”', 'o long'),
      i('uu', 'as in “food”', 'ou long'),
      i('b', 'as in “bad”', 'b comme dans « bal »'),
      i('ɓ', 'no equivalent', "b implosif (sans équivalent) : l'air est aspiré vers l'intérieur"),
      i('c', 'as in “chair”', 'tch comme dans « tchèque »'),
      i('d', 'as in “door”', 'd comme dans « dos »'),
      i('ɗ', 'no equivalent', 'd implosif (sans équivalent)'),
      i('f', 'as in “father”', 'f comme dans « feu »'),
      i('g', 'as in “good”', 'g dur comme dans « gare »'),
      i('h', 'as in “hard”', 'h aspiré (soufflé)'),
      i('j', 'as in “job”', 'dj comme dans « djembé »'),
      i('k', 'as in “kit”', 'k comme dans « kilo »'),
      i('l', 'as in “like”', 'l comme dans « lune »'),
      i('m', 'as in “mother”', 'm comme dans « mère »'),
      i('n', 'as in “noon”', 'n comme dans « nuit »'),
      i('ñ', 'no equivalent', 'gn comme dans « agneau »'),
      i('ŋ', 'as in “sing”', 'ng final comme dans « parking »'),
      i('p', 'as in “part”', 'p comme dans « pain »'),
      i('r', 'as in “rice”', 'r roulé'),
      i('s', 'as in “sit”', 's comme dans « sel »'),
      i('t', 'as in “talk”', 't comme dans « tôt »'),
      i('w', 'as in “word”', 'w comme dans « oui »'),
      i('y', 'as in “you”', 'y comme dans « yoga »'),
      i('ƴ', 'no equivalent', 'y glottalisé (sans équivalent)'),
      i('mb', 'no equivalent', 'm+b prénasalisé, en un seul son'),
      i('nd', 'no equivalent', 'n+d prénasalisé, en un seul son'),
      i('ng', 'no equivalent', 'n+g prénasalisé, en un seul son'),
      i('nj', 'no equivalent', 'n+dj prénasalisé, en un seul son'),
    ],
  },
  {
    id: 'pc-2', n: 2, dialect: 'mr', icon: 'people', upload: 2,
    title: { fr: 'Vocabulaire 1 : personnes et famille', en: 'Vocabulary 1' },
    intro: { fr: 'Pronoms, famille et moments de la journée.', en: 'Pronouns, family and times of day.' },
    items: [
      i('Mi', 'I', 'Je / moi'),
      i('A', 'You', 'Tu / toi'),
      i('O', 'He or She', 'Il / elle'),
      i('En', 'We (including the person to whom we speak)', 'Nous (inclusif : toi compris)'),
      i('Min', 'We (excluding the person to whom we speak)', 'Nous (exclusif : sans toi)'),
      i('On', 'You (plural)', 'Vous'),
      i('Ɓe', 'They', 'Ils / elles'),
      i('Debbo', 'A woman', 'Une femme'),
      i('Rewɓe', 'Women', 'Des femmes'),
      i('Gorko', 'A man', 'Un homme'),
      i('Worɓe', 'Men', 'Des hommes'),
      i('Mboomri', 'A girl', 'Une fille'),
      i('Boomi', 'Girls', 'Des filles'),
      i('Suka gorko', 'A boy', 'Un garçon'),
      i('Sukaaɓe worɓe', 'Boys', 'Des garçons'),
      i('Cukalel', 'A child', 'Un enfant'),
      i('Sukaaɓe', 'Children', 'Des enfants'),
      i('Ɓesngu', 'A family', 'Une famille'),
      i('Yumiraaɗo', 'Mother', 'Mère'),
      i('Baabiraaɗo', 'Father', 'Père'),
      i('Jom suudu', 'Wife', 'Épouse'),
      i('Jom galle', 'Husband', 'Mari (chef de famille)'),
      i('Mawniraaɗo debbo', 'Elder sister', 'Grande sœur'),
      i('Miñiraaɗo debbo', 'Younger sister', 'Petite sœur'),
      i('Mawniraaɗo gorko', 'Elder brother', 'Grand frère'),
      i('Miñiraaɗo gorko', 'Younger brother', 'Petit frère'),
      i('Subaka', 'Morning', 'Matin'),
      i('Naange-hoore', 'Noon', 'Midi'),
      i('Kikiiɗe', 'Afternoon', 'Après-midi'),
      i('Jamma', 'Night', 'Nuit'),
      i('Kacitaari', 'Breakfast', 'Petit-déjeuner'),
      i('Bottaari', 'Lunch', 'Déjeuner'),
      i('Hiraande', 'Dinner', 'Dîner'),
    ],
  },
  {
    id: 'pc-3', n: 3, dialect: 'mr', icon: 'hand-left', upload: 3,
    title: { fr: 'Salutations', en: 'Greetings' },
    intro: { fr: "Les salutations sont essentielles : on prend des nouvelles de la personne, de sa famille et de son travail.", en: 'Greetings are essential: ask about the person, their family and their work.' },
    items: [
      i('Assalaa Maaleykum', 'Peace be upon you (any time of day)', 'Que la paix soit sur vous (à toute heure)'),
      i('Maaleykum Salaam', 'And on you, too (reply)', 'Et sur vous aussi (réponse)'),
      i('Jam waali', 'Good morning', 'Bonjour (le matin)'),
      i('Jam ñalli', 'Good afternoon', "Bon après-midi"),
      i('Jam hiiri', 'Good evening', 'Bonsoir'),
      i('On ngoni e jam?', 'Are you in peace?', 'Êtes-vous en paix ?'),
      i('Jam tan', 'Peace only', 'La paix seulement'),
      i('No mbaɗ-ɗaa?', 'How are you?', 'Comment vas-tu ?'),
      i('Ko mawɗum', 'I am fine', 'Je vais bien'),
      i('No besngu maa waɗi?', 'How is the family?', 'Comment va ta famille ?'),
      i('Eɓe e jam', 'They are fine', 'Ils vont bien'),
      i('No mbaɗ-ɗaa e liggeey?', 'How is the work?', 'Comment va le travail ?'),
      i('No mbaɗ-ɗaa e tampere?', 'How are you with tiredness?', 'Et la fatigue ?'),
      i('No Mary waɗi?', 'How is Mary?', 'Comment va Mary ?'),
      i('Omo e jam', 'Mary is fine (she is in peace)', 'Elle va bien (elle est en paix)'),
      i('No sukaaɓe maa mbaɗi?', 'How are your children?', 'Comment vont tes enfants ?'),
      i('Bismilla!', 'Welcome!', 'Bienvenue !'),
      i('Mba!', 'Thank you!', 'Merci !'),
    ],
  },
  {
    id: 'pc-4', n: 4, dialect: 'mr', icon: 'calculator', upload: 4,
    title: { fr: 'Les nombres de 1 à 20', en: 'Numbers 1 to 20' },
    intro: { fr: 'On compte de 1 à 5, puis « 5 + 1 » (jee-), et à partir de 10 « dix et… » (sappo e …).', en: 'Count 1–5, then “5 + n” (jee-), then “ten and…” (sappo e …).' },
    items: [
      i('Goo', 'One', 'Un'),
      i('Ɗiɗi', 'Two', 'Deux'),
      i('Tati', 'Three', 'Trois'),
      i('Nayi', 'Four', 'Quatre'),
      i('Joyi', 'Five', 'Cinq'),
      i('Jeegom', 'Six', 'Six'),
      i('Jeeɗiɗi', 'Seven', 'Sept'),
      i('Jeetati', 'Eight', 'Huit'),
      i('Jeenayi', 'Nine', 'Neuf'),
      i('Sappo', 'Ten', 'Dix'),
      i('Sappo e goo', 'Eleven', 'Onze'),
      i('Sappo e ɗiɗi', 'Twelve', 'Douze'),
      i('Sappo e tati', 'Thirteen', 'Treize'),
      i('Sappo e nayi', 'Fourteen', 'Quatorze'),
      i('Sappo e joyi', 'Fifteen', 'Quinze'),
      i('Sappo e jeegom', 'Sixteen', 'Seize'),
      i('Sappo e jeeɗiɗi', 'Seventeen', 'Dix-sept'),
      i('Sappo e jeetati', 'Eighteen', 'Dix-huit'),
      i('Sappo e jeenayi', 'Nineteen', 'Dix-neuf'),
      i('Noogaas', 'Twenty', 'Vingt'),
    ],
  },
  {
    id: 'pc-5', n: 5, dialect: 'mr', icon: 'cube', upload: 5,
    title: { fr: 'Vocabulaire 2 : objets courants', en: 'Vocabulary 2 (Common Objects)' },
    intro: { fr: "Les objets de la maison, de l'école et de la table.", en: 'Objects at home, at school and at the table.' },
    items: [
      i('Taabal', 'A table', 'Une table'),
      i('Siis', 'A chair', 'Une chaise'),
      i('Damal', 'A door', 'Une porte'),
      i('Falanteere', 'A window', 'Une fenêtre'),
      i('Bindirgal', 'A pen', 'Un stylo'),
      i('Kiriyoŋ', 'A pencil', 'Un crayon'),
      i('Kayee', 'A notebook', 'Un cahier'),
      i('Deftere', 'A book', 'Un livre'),
      i('Sakkoos', 'A bag', 'Un sac'),
      i('Keree', 'Chalk', 'Une craie'),
      i('Tabloo', 'Chalk board', 'Un tableau noir'),
      i('Palaat', 'A plate', 'Une assiette'),
      i('Kuddu', 'A spoon', 'Une cuillère'),
      i('Laɓi', 'A knife', 'Un couteau'),
      i('Pitirgal', 'A broom', 'Un balai'),
      i('Ndaɗudi', 'A bed', 'Un lit'),
      i('Mbajju', 'A blanket', 'Une couverture'),
      i('Darap', 'A bed sheet', 'Un drap'),
      i('Leeso', 'A mat', 'Une natte'),
      i('Comci', 'Clothes', 'Des vêtements'),
      i('Simis', 'A shirt', 'Une chemise'),
      i('Tuuba', 'Pants', 'Un pantalon'),
      i('Paɗe', 'Shoes', 'Des chaussures'),
      i('Welo', 'Bike', 'Un vélo'),
      i('Lone', 'Eye glasses', 'Des lunettes'),
      i('Ndiyam', 'Water', 'De l’eau'),
      i('Ataaye', 'Tea', 'Du thé'),
      i('Kafe', 'Coffee', 'Du café'),
      i('Kosam', 'Milk', 'Du lait'),
      i('Suukara', 'Sugar', 'Du sucre'),
      i('Lamɗam', 'Salt', 'Du sel'),
      i('Maaro', 'Rice', 'Du riz'),
      i('Liingu', 'Fish', 'Du poisson'),
      i('Teew', 'Meat', 'De la viande'),
    ],
  },
  {
    id: 'pc-6', n: 6, dialect: 'mr', icon: 'location', upload: 6,
    title: { fr: 'Vocabulaire 3 : les lieux', en: 'Vocabulary 3 (Names of Places)' },
    intro: { fr: 'Les lieux du village et de la ville.', en: 'Places in the village and in town.' },
    items: [
      i('Ekkol', 'School', 'École'),
      i('Kalaas', 'Classroom', 'Salle de classe'),
      i('Taarodde', 'Toilet', 'Toilettes'),
      i('Defnirde', 'Kitchen', 'Cuisine'),
      i('Caali', 'Hangar (straw roof you sit under)', 'Abri (toit de paille sous lequel on s’assoit)'),
      i('Galle', 'House', 'Maison / concession'),
      i('Suudu', 'Room', 'Chambre / case'),
      i('Tilliisa', 'Tent', 'Tente'),
      i('Dispaaseer', 'Dispensary', 'Dispensaire'),
      i('Jeere', 'Market', 'Marché'),
      i('Bitik', 'Shop', 'Boutique'),
      i('Biro', 'Office', 'Bureau'),
      i('Maayo', 'River', 'Fleuve'),
      i('Woyndu', 'A well', 'Un puits'),
      i('Pompe', 'Pump', 'Pompe'),
      i('Sardiŋe', 'Garden', 'Jardin'),
      i('Ngesa', 'Field', 'Champ'),
      i('Nokku liggorɗo', 'Working place', 'Lieu de travail'),
      i('Jamaa', 'Mosque', 'Mosquée'),
      i('Baŋke', 'Bank', 'Banque'),
      i('Gaaraas', 'Bus station', 'Gare routière'),
      i('Boowal laaɗe diwooje', 'Airport', 'Aéroport'),
    ],
  },
  {
    id: 'pc-7', n: 7, dialect: 'mr', icon: 'calendar', upload: 7,
    title: { fr: 'Jours de la semaine et le temps', en: 'Days of the Week and Time' },
    intro: { fr: '« … fof » signifie « chaque … ».', en: '“… fof” means “every …”.' },
    items: [
      i('Altine', 'Monday', 'Lundi'),
      i('Talaata', 'Tuesday', 'Mardi'),
      i('Alarba', 'Wednesday', 'Mercredi'),
      i('Alkamisa', 'Thursday', 'Jeudi'),
      i('Aljumaa', 'Friday', 'Vendredi'),
      i('Aset', 'Saturday', 'Samedi'),
      i('Alet', 'Sunday', 'Dimanche'),
      i('Ñalawma fof', 'Every day', 'Chaque jour'),
      i('Subaka fof', 'Every morning', 'Chaque matin'),
      i('Kikiiɗe fof', 'Every afternoon', 'Chaque après-midi'),
      i('Jamma fof', 'Every night', 'Chaque nuit'),
      i('Altine fof', 'Every Monday', 'Chaque lundi'),
      i('Aljumaa fof', 'Every Friday', 'Chaque vendredi'),
      i('Ñalawma', 'Day', 'Jour'),
      i('Yontere', 'Week', 'Semaine'),
      i('Lewru', 'Month', 'Mois'),
      i('Hitaande', 'Year', 'Année'),
      i('Yontere fof', 'Every week', 'Chaque semaine'),
      i('Lewru fof', 'Every month', 'Chaque mois'),
      i('Hitaande fof', 'Every year', 'Chaque année'),
    ],
  },
  {
    id: 'pc-8', n: 8, dialect: 'mr', icon: 'person', upload: 8,
    title: { fr: 'Se présenter, présenter quelqu’un', en: 'Introducing Self/Someone' },
    intro: { fr: 'Nom, prénom, origine et profession.', en: 'Name, last name, origin and profession.' },
    items: [
      i('Mbiyetee-mi ko Kalidou', 'My name is Kalidou', 'Je m’appelle Kalidou'),
      i('Yettoode am ko Sall', 'My last name is Sall', 'Mon nom de famille est Sall'),
      i('Hol no mbiyete-ɗaa?', 'What’s your name?', 'Comment t’appelles-tu ?'),
      i('Hol yettoode maa?', 'What’s your last name?', 'Quel est ton nom de famille ?'),
      i('Njeyaa-mi ko Moritani', 'I am from Mauritania', 'Je viens de Mauritanie'),
      i('Jom suudu am jeyaa ko Moritani', 'My wife is from Mauritania', 'Mon épouse vient de Mauritanie'),
      i('Holto njeye-ɗaa?', 'Where are you from?', 'D’où viens-tu ?'),
      i('Holto jom suudu maa jeyaa?', 'Where is your wife from?', 'D’où vient ton épouse ?'),
      i('Holto o jeyaa?', 'Where is he/she from?', 'D’où vient-il / elle ?'),
      i('Innde makko ko John', 'His name is John', 'Il s’appelle John'),
      i('Yettoode makko ko Hogan', 'His last name is Hogan', 'Son nom de famille est Hogan'),
      i('John jeyaaka Moritani. O jeyaa ko Amerik', 'John is not from Mauritania. He is from America', 'John ne vient pas de Mauritanie. Il vient d’Amérique'),
      i('Njeye-ɗaa ko Amerik?', 'Are you from America?', 'Viens-tu d’Amérique ?'),
      i('Alaa, mi jeyaaka Amerik', 'No, I am not from America', 'Non, je ne viens pas d’Amérique'),
      i('Njeye-ɗaa ko Moritani?', 'Are you from Mauritania?', 'Viens-tu de Mauritanie ?'),
      i('Eey, njeyaa-mi ko Moritani', 'Yes, I am from Mauritania', 'Oui, je viens de Mauritanie'),
      i('Ko mi jaŋnginoowo', 'I am a teacher', 'Je suis enseignant·e'),
      i('Jom suudu am wonaa jaŋnginoowo', 'My wife is not a teacher', 'Mon épouse n’est pas enseignante'),
      i('John ko wolonteer', 'John is a volunteer', 'John est volontaire'),
      i('Jom suudu makko wonaa wolonteer', 'His wife is not a volunteer', 'Son épouse n’est pas volontaire'),
      i('Jom suudu John ko doktoor', 'John’s wife is a doctor', 'L’épouse de John est médecin'),
    ],
  },
  {
    id: 'pc-9', n: 9, dialect: 'mr', icon: 'hand-right',
    title: { fr: 'Prendre congé', en: 'Leave-taking Expressions' },
    intro: { fr: 'Pour se quitter « en paix » (e jam).', en: 'Parting “in peace” (e jam).' },
    items: [
      i('Ngonen e jam!', 'Good-bye!', 'Au revoir !'),
      i('Njiiden e jam!', 'See you!', 'À bientôt !'),
      i('Ñallen e jam', 'Have a good day', 'Bonne journée'),
      i('Mbaalen e jam', 'Have a good night', 'Bonne nuit'),
      i('Yo Alla rokku-en waalde e jam', 'May we have a good night', 'Que Dieu nous accorde une bonne nuit'),
      i('Yo jam ɓooy', 'Stay in peace', 'Reste en paix'),
      i('Aamin!', 'Amen!', 'Amen !'),
      i('Haa jaŋngo subaka', 'See you in the morning', 'À demain matin'),
      i('Haa kikiiɗe', 'See you in the afternoon', 'À cet après-midi'),
      i('Hedde naange-hoore', 'See you around noon', 'Vers midi'),
      i('Haa jamma', 'See you in the evening', 'À ce soir'),
      i('Haa jaŋngo', 'See you tomorrow', 'À demain'),
      i('Ɗo e ɓooyde', 'See you soon', 'À bientôt'),
      i('Ɗo e yeeso', 'See you later', 'À plus tard'),
    ],
  },
  {
    id: 'pc-10', n: 10, dialect: 'mr', icon: 'chatbubbles',
    title: { fr: 'Expressions et phrases utiles', en: 'Useful Expressions & Phrases' },
    intro: { fr: 'États, météo, déplacements et négation (-aani, -ataa).', en: 'Feelings, weather, going places and negation (-aani, -ataa).' },
    items: [
      i('Mi tampii', 'I am tired', 'Je suis fatigué·e'),
      i('Mi ŋoŋii', 'I am sleepy', 'J’ai sommeil'),
      i('Mi heyɗi', 'I am hungry', 'J’ai faim'),
      i('Mi heyɗaani', 'I am not hungry', 'Je n’ai pas faim'),
      i('Mi ɗomɗii', 'I am thirsty', 'J’ai soif'),
      i('Mi ɗomɗaani', 'I am not thirsty', 'Je n’ai pas soif'),
      i('Ina wuli', 'It’s hot', 'Il fait chaud'),
      i('Wulaani', 'It’s not hot', 'Il ne fait pas chaud'),
      i('Ina jaangi', 'It’s cold', 'Il fait froid'),
      i('Jaangaani', 'It’s not cold', 'Il ne fait pas froid'),
      i('Yaafo-mi', 'Excuse me', 'Excuse-moi'),
      i('A yaafaama', 'You are excused', 'Tu es excusé·e'),
      i('Holto paaɗa?', 'Where are you going?', 'Où vas-tu ?'),
      i('Paa-mi ko galle', 'I am going home', 'Je rentre à la maison'),
      i('Paa-mi ko ekkol', 'I am going to school', 'Je vais à l’école'),
      i('John nana yaha jeere', 'John is going to the market', 'John va au marché'),
      i('Omo na yaha jeere', 'He is going to the shop', 'Il va au marché / à la boutique'),
      i('Mi yahaani biro', 'I’m not going to the office', 'Je ne vais pas au bureau'),
      i('Aɗa nana Pulaar?', 'Do you speak Pulaar?', 'Parles-tu pulaar ?'),
      i('Eey mbeɗe nana Pulaar seeɗa', 'Yes, I speak Pulaar a little bit', 'Oui, je parle un peu pulaar'),
      i('John nanataa Pulaar', 'John doesn’t speak Pulaar', 'John ne parle pas pulaar'),
      i('Mi yiɗa Farayse', 'I don’t like French', 'Je n’aime pas le français'),
      i('Mi yiɗaa kafe', 'I don’t like coffee', 'Je n’aime pas le café'),
      i('Jennifer ina yiɗi Pulaar', 'Jennifer likes Pulaar', 'Jennifer aime le pulaar'),
      i('Mbeɗe jaŋnga', 'I study', 'J’étudie'),
      i('Mbeɗe ñaama', 'I eat', 'Je mange'),
      i('Mbeɗe liggo', 'I work', 'Je travaille'),
      i('O jaŋngataa', 'He doesn’t study', 'Il n’étudie pas'),
      i('O ñaamataa', 'He doesn’t eat', 'Il ne mange pas'),
      i('Ɓe liggotaako', 'They don’t work', 'Ils ne travaillent pas'),
      i('Mbeɗe ɗaano seeɗa', 'I am having some sleep', 'Je dors un peu'),
      i('Mi liggotaako jooni', 'I don’t work now', 'Je ne travaille pas maintenant'),
      i('Mbeɗe yiɗi fooftaade', 'I want to rest', 'Je veux me reposer'),
    ],
  },
];

export const findLesson = (id: string) => LESSONS.find((l) => l.id === id);
export const TOTAL_ITEMS = LESSONS.reduce((n, l) => n + l.items.length, 0);

export const SOURCE = {
  title: 'Introduction to Pulaar — Peace Corps/Mauritania (P.DOT Pulaar Lessons, 16 p.)',
  license: { fr: 'Document du Peace Corps (gouvernement des États-Unis), domaine public aux États-Unis. Hébergé gratuitement sur livelingua.com.', en: 'U.S. Peace Corps document (U.S. Government work), public domain in the U.S. Hosted for free on livelingua.com.' },
  url: 'https://www.livelingua.com/',
};
