// Words of the demo/trial form, in each language the site has a page in.
import { INTERESTS, STUDENT_RANGES } from '../leads'

export const EN = {
  name: ['Your name', 'Enter your name'],
  mobile: ['Mobile number', 'Enter your mobile number'],
  instituteName: ['Institute name', 'Enter your institute name'],
  city: ['City', 'Enter your city'],
  studentRange: ['Number of students', 'Choose the number of students'],
  badMobile: 'Enter a valid 10-digit mobile number',
  choose: 'Choose',
  ranges: Object.fromEntries(STUDENT_RANGES),
  submit: (interest) => INTERESTS[interest].button ?? 'Send my request',
  sending: 'Sending…',
  thanks: (name) => `Thank you, ${name}.`,
  received: (interest, mobile) => `We have your request for ${INTERESTS[interest].ask} and will contact you on ${mobile}.`,
  quicker: 'Want a quicker reply? Send us the message on WhatsApp.',
  whatsapp: 'Continue on WhatsApp',
  failed: ['We couldn’t send the form. ', 'Send your details on WhatsApp', ' or try again.'],
  note: ['No payment needed. We will call or WhatsApp you about your request. See our ', 'privacy policy', '.'],
  message: (f, interest) => `Hello, I am ${f.name} from ${f.instituteName}, ${f.city} (${f.studentRange} students). I would like ${INTERESTS[interest].ask}. My number is ${f.mobile}.`,
}

export const MR = {
  name: ['तुमचे नाव', 'तुमचे नाव लिहा'],
  mobile: ['मोबाइल नंबर', 'तुमचा मोबाइल नंबर लिहा'],
  instituteName: ['क्लासचे नाव', 'तुमच्या क्लासचे नाव लिहा'],
  city: ['शहर किंवा गाव', 'शहराचे किंवा गावाचे नाव लिहा'],
  studentRange: ['विद्यार्थी संख्या', 'विद्यार्थी संख्या निवडा'],
  badMobile: 'बरोबर 10 अंकी मोबाइल नंबर लिहा',
  choose: 'निवडा',
  ranges: { '1-100': '100 पर्यंत', '101-500': '101 ते 500', '501-2000': '501 ते 2,000', '2000+': '2,000 पेक्षा जास्त' },
  submit: () => 'मोफत डेमो बुक करा',
  sending: 'पाठवत आहे…',
  thanks: (name) => `धन्यवाद, ${name}.`,
  received: (_, mobile) => `तुमची डेमोची विनंती मिळाली. आम्ही ${mobile} या नंबरवर संपर्क करू.`,
  quicker: 'लवकर उत्तर हवे आहे? हाच मेसेज WhatsApp वर पाठवा.',
  whatsapp: 'WhatsApp वर पुढे जा',
  failed: ['फॉर्म पाठवता आला नाही. ', 'तुमची माहिती WhatsApp वर पाठवा', ' किंवा पुन्हा प्रयत्न करा.'],
  note: ['पैसे भरण्याची गरज नाही. तुमच्या विनंतीबद्दल आम्ही फोन किंवा WhatsApp करू. आमचे ', 'गोपनीयता धोरण', ' (इंग्रजीत) वाचा.'],
  message: (f) => `नमस्कार, मी ${f.name}, ${f.instituteName}, ${f.city} (${f.studentRange} विद्यार्थी). मला मोफत डेमो हवा आहे. माझा नंबर ${f.mobile} आहे.`,
}
