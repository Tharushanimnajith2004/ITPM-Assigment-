export type CaseType = 'positive' | 'negative' | 'ui';

export interface TestCase {
  id: string;
  name: string;
  type: CaseType;
  input: string;
  expected?: string;
}

function resolveInput(raw: string): string {
  if (raw === '(empty input)') return '';
  if (raw === '(spaces only)') return '   ';
  return raw;
}

export const testCases: TestCase[] = [
  { id: 'Pos_Fun_0001', name: 'Simple greeting conversion', type: 'positive', input: 'aayuboovan!', expected: 'ආයුබෝවන්!' },
  { id: 'Pos_Fun_0002', name: 'Daily usage simple sentence', type: 'positive', input: 'mama gedhara yanavaa', expected: 'මම ගෙදර යනවා' },
  { id: 'Pos_Fun_0003', name: 'Interrogative question', type: 'positive', input: 'oyaata kohomadha?', expected: 'ඔයාට කොහොමද?' },
  { id: 'Pos_Fun_0004', name: 'Convert an imperative command', type: 'positive', input: 'vahama enna', expected: 'වහම එන්න' },
  { id: 'Pos_Fun_0005', name: 'Positive sentence', type: 'positive', input: 'api heta enavaa', expected: 'අපි හෙට එනවා' },
  { id: 'Pos_Fun_0006', name: 'Negative sentence', type: 'positive', input: 'mama ehema karannee nae', expected: 'මම එහෙම කරන්නේ නැ' },
  { id: 'Pos_Fun_0007', name: 'Compound sentence', type: 'positive', input: 'api kaeema kanna yanavaa saha passe balamu', expected: 'අපි කෑම කන්න යනවා සහ පස්සෙ බලමු' },
  { id: 'Pos_Fun_0008', name: 'Complex sentence', type: 'positive', input: 'oyaa enavaanam mama balan innavaa', expected: 'ඔයා එනවානම් මම බලන් ඉන්නවා' },
  { id: 'Pos_Fun_0009', name: 'Polite request', type: 'positive', input: 'karuNaakaralaa mata udhavvak karanna puLuvandha?', expected: 'කරුණාකරලා මට උදව්වක් කරන්න පුළුවන්ද?' },
  { id: 'Pos_Fun_0010', name: 'Informal phrasing', type: 'positive', input: 'ehema karapan', expected: 'එහෙම කරපන්' },
  { id: 'Pos_Fun_0011', name: 'Multi-word expression', type: 'positive', input: 'kaeema kanna', expected: 'කෑම කන්න' },
  { id: 'Pos_Fun_0012', name: 'Repeated word emphasis', type: 'positive', input: 'hari hari', expected: 'හරි හරි' },
  { id: 'Pos_Fun_0013', name: 'Past tense', type: 'positive', input: 'mama iiyee gedhara giyaa', expected: 'මම ඊයේ ගෙදර ගියා' },
  { id: 'Pos_Fun_0014', name: 'Present tense', type: 'positive', input: 'mama dhaen vaeda karanavaa', expected: 'මම දැන් වැඩ කරනවා' },
  { id: 'Pos_Fun_0015', name: 'Future tense', type: 'positive', input: 'api iiLaGa sathiyee yamu', expected: 'අපි ඊළඟ සතියේ යමු' },
  { id: 'Pos_Fun_0016', name: 'Pronoun plural', type: 'positive', input: 'oyaalaa enavadha?', expected: 'ඔයාලා එනවද?' },
  { id: 'Pos_Fun_0017', name: 'Mixed English brand', type: 'positive', input: 'Zoom meeting ekak thiyennee', expected: 'Zoom meeting එකක් තියෙන්නේ' },
  { id: 'Pos_Fun_0018', name: 'Place names', type: 'positive', input: 'api Kandy valata yamudha', expected: 'අපි Kandy වලට යමුද' },
  { id: 'Pos_Fun_0019', name: 'Abbreviation', type: 'positive', input: 'mage ID eka ganna', expected: 'mage ID එක ගන්න' },
  { id: 'Pos_Fun_0020', name: 'Currency format', type: 'positive', input: 'Rs. 5000 gannavaa', expected: 'Rs. 5000 ගන්නවා' },
  { id: 'Pos_Fun_0021', name: 'Time format', type: 'positive', input: '7.30 AM enna', expected: '7.30 AM එන්න' },
  { id: 'Pos_Fun_0022', name: 'Multiple spaces', type: 'positive', input: 'mama gedhara yanavaa', expected: 'මම ගෙදර යනවා' },
  { id: 'Pos_Fun_0023', name: 'Line break input', type: 'positive', input: 'api passee kathaa karamu', expected: 'අපි පස්සේ කතා කරමු' },
  { id: 'Pos_Fun_0024', name: 'Long paragraph', type: 'positive', input: 'dhitvaa suLi kuNaatuva samaGa…', expected: '' },
  { id: 'Neg_Fun_0025', name: 'Joined words', type: 'negative', input: 'mamagedharayanavaa' },
  { id: 'Neg_Fun_0026', name: 'Missing vowels', type: 'negative', input: 'mma gdr ynva' },
  { id: 'Neg_Fun_0027', name: 'Empty input handling', type: 'negative', input: resolveInput('(empty input)') },
  { id: 'Neg_Fun_0028', name: 'Mixed English sentence', type: 'negative', input: 'complete the task before evening' },
  { id: 'Neg_Fun_0029', name: 'Numbers only', type: 'negative', input: '123456789' },
  { id: 'Neg_Fun_0030', name: 'Symbols only', type: 'negative', input: '!!@!@' },
  { id: 'Neg_Fun_0031', name: 'Random chars', type: 'negative', input: 'xqzplm' },
  { id: 'Neg_Fun_0032', name: 'Only whitespace input', type: 'negative', input: resolveInput('(spaces only)') },
  { id: 'Neg_Fun_0033', name: 'Paragraph with heavy typos', type: 'negative', input: 'mam gdhr ynn ht ekm' },
  { id: 'Neg_Fun_0034', name: 'Unsupported shorthand', type: 'negative', input: 'thx u' },
  { id: 'Pos_UI_0035', name: 'Real-time output update', type: 'ui', input: 'mama gedhara yanavaa' },
];
